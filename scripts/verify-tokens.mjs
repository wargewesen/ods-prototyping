// Static parity check – proves the variables match 1:1 across every layer:
//   [A] Live Figma fingerprint (.figma-snapshot/figma-fingerprint.json)  ⇄  tokens/figma-variables.json
//   [B] tokens/figma-variables.json  ⇄  src/tokens/tokens.css  (parsed back: every variable × mode, alias target or raw value)
//   [C] tokens/figma-variables.json  ⇄  src/tokens/tokens.ts   (public tokens + full key map + modes)
// Writes reports/parity-static.json; exits 1 on any mismatch.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadVariables, cssVar, helperVar, toggleVar, modeAttr, floatUnit, slug, sameF32 } from './lib/tokens-model.mjs';

const model = loadVariables();
const problems = { A: [], B: [], C: [] };
const stats = {};
const keyOf = (c, v) => `${c.name}/${v.name}`;
const byKey = new Map(); model.collections.forEach((c) => c.variables.forEach((v) => byKey.set(keyOf(c, v), { c, v })));

// ── [A] Figma fingerprint ─────────────────────────────────────────────────
const fpPath = path.join(ROOT, '.figma-snapshot/figma-fingerprint.json');
const fnv = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(16).padStart(8, '0'); };
const canon = (c, v) => {
  const parts = [c.name, v.name, v.type, v.scopes.join(','), v.hiddenFromPublishing ? '1' : '0', v.description || ''];
  for (const m of c.modes) { const x = v.values[m]; parts.push(m + '=' + (x && typeof x === 'object' ? '@' + x.alias : v.type === 'COLOR' ? x : JSON.stringify(x))); }
  return parts.join('\u001f');
};
if (!fs.existsSync(fpPath)) problems.A.push('missing .figma-snapshot/figma-fingerprint.json (run scripts/figma/fingerprint.js in Figma)');
else {
  const fp = JSON.parse(fs.readFileSync(fpPath, 'utf8'));
  if (fp.fileKey !== model.source.fileKey) problems.A.push(`fileKey ${fp.fileKey} ≠ ${model.source.fileKey}`);
  const total = model.collections.reduce((a, c) => a + c.variables.length, 0);
  if (fp.total !== total) problems.A.push(`variable count Figma ${fp.total} ≠ code ${total}`);
  if (fp.collections.map((c) => c.name).join('|') !== model.collections.map((c) => c.name).join('|')) problems.A.push('collection list/order differs');
  for (const f of fp.collections) {
    const c = model.collections.find((x) => x.name === f.name); if (!c) { problems.A.push(`collection ${f.name} missing in code`); continue; }
    if (f.modes.join('|') !== c.modes.join('|')) problems.A.push(`${f.name}: modes differ`);
    if (f.defaultMode !== c.defaultMode) problems.A.push(`${f.name}: default mode ${f.defaultMode} ≠ ${c.defaultMode}`);
    if (f.count !== c.variables.length) problems.A.push(`${f.name}: count ${f.count} ≠ ${c.variables.length}`);
    const lines = c.variables.map((v) => canon(c, v));
    if (fnv(lines.join('\n')) !== f.hash) {
      f.blocks.forEach((h, i) => { if (fnv(lines.slice(i * 200, i * 200 + 200).join('\n')) !== h) problems.A.push(`${f.name}: variables ${i * 200}–${i * 200 + 199} differ from Figma`); });
    }
  }
  stats.A = { collections: fp.collections.length, variables: fp.total };
}

// ── [B] CSS round-trip ────────────────────────────────────────────────────
const css = fs.readFileSync(path.join(ROOT, 'src/tokens/tokens.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const decls = new Map(); let dupDecl = 0;
// Only declarations inside rule bodies; mode rules are single-line.
for (const m of css.matchAll(/(--[a-z0-9_-]+)\s*:\s*([^;]*);/g)) { if (decls.has(m[1]) && !m[1].startsWith('--ods--')) dupDecl++; if (!m[1].startsWith('--ods--')) decls.set(m[1], m[2].trim()); }
if (dupDecl) problems.B.push(`${dupDecl} duplicate declarations`);
const varToKey = new Map(); for (const [k, { v }] of byKey) varToKey.set(cssVar(v.name), k);

const parseLiteral = (text, v) => {
  const am = /^var\((--[a-z0-9-]+)\)$/.exec(text);
  if (am) { const k = varToKey.get(am[1]); return k ? { alias: k } : { bad: `unknown var ${am[1]}` }; }
  if (v.type === 'COLOR') return /^#[0-9a-f]{6}([0-9a-f]{2})?$/.test(text) ? text : { bad: `bad color ${text}` };
  if (v.type === 'FLOAT') { const u = floatUnit(v.name); if (u && !text.endsWith(u)) return { bad: `expected unit ${u}: ${text}` }; return Number(u ? text.slice(0, -u.length) : text); }
  if (v.type === 'STRING') { try { return JSON.parse(text); } catch { return { bad: `bad string ${text}` }; } }
  return { bad: 'unsupported type' };
};
const same = (a, b) => (a && typeof a === 'object' ? b && typeof b === 'object' && a.alias === b.alias : typeof a === 'number' ? typeof b === 'number' && sameF32(a, b) : a === b);
let checkedValues = 0;
for (const c of model.collections) {
  const def = c.defaultMode; const others = c.modes.filter((m) => m !== def);
  for (const v of c.variables) {
    const name = cssVar(v.name); const text = decls.get(name);
    if (text == null) { problems.B.push(`${keyOf(c, v)}: ${name} not declared`); continue; }
    // Rebuild mode -> text
    const texts = {};
    if (others.length && text.startsWith(`var(${helperVar(v.name, others[0])},`)) {
      let rest = text;
      for (const m of others) {
        const open = `var(${helperVar(v.name, m)}, `; if (!rest.startsWith(open)) { problems.B.push(`${name}: malformed fallback chain`); break; }
        rest = rest.slice(open.length, -1);
        const h = decls.get(helperVar(v.name, m)); const tog = `var(${toggleVar(c.name, m)}) `;
        if (!h || !h.startsWith(tog)) { problems.B.push(`${name}: helper for ${m} missing/malformed`); continue; }
        texts[m] = h.slice(tog.length);
      }
      texts[def] = rest;
    } else for (const m of c.modes) texts[m] = text;
    for (const m of c.modes) {
      checkedValues++;
      const got = parseLiteral(texts[m], v); const want = v.values[m];
      const wantN = want && typeof want === 'object' ? { alias: want.alias } : want;
      if (got && got.bad) problems.B.push(`${keyOf(c, v)} [${m}]: ${got.bad}`);
      else if (!same(wantN, got)) problems.B.push(`${keyOf(c, v)} [${m}]: Figma ${JSON.stringify(wantN)} ≠ CSS ${JSON.stringify(got)}`);
    }
  }
  if (c.modes.length > 1) for (const m of c.modes) {
    const rule = new RegExp(`\\[${modeAttr(c.name)}="${slug(m)}"\\]\\s*\\{([^}]*)\\}`).exec(css);
    if (!rule) { problems.B.push(`${c.name}: no selector for mode ${m}`); continue; }
    for (const o of others) { const on = new RegExp(`${toggleVar(c.name, o)}:\\s*;`).test(rule[1]); if (on !== (o === m)) problems.B.push(`${c.name} [${m}]: toggle ${o} wrong`); }
  }
}
const declaredTokens = [...decls.keys()].filter((n) => !n.includes('__'));
const extra = declaredTokens.filter((n) => !varToKey.has(n));
if (extra.length) problems.B.push(`${extra.length} CSS variables not in Figma, e.g. ${extra.slice(0, 3).join(', ')}`);
stats.B = { cssVariables: declaredTokens.length, valuesChecked: checkedValues };

// ── [C] TypeScript ────────────────────────────────────────────────────────
const ts = fs.readFileSync(path.join(ROOT, 'src/tokens/tokens.ts'), 'utf8');
const tokSec = ts.slice(ts.indexOf('export const tokens'), ts.indexOf('} as const;'));
const tsTokens = new Map([...tokSec.matchAll(/^\s+("(?:[^"\\]|\\.)*"): 'var\((--[a-z0-9-]+)\)',$/gm)].map((m) => [JSON.parse(m[1]), m[2]]));
const pub = model.collections.filter((c) => !c.hiddenFromPublishing).flatMap((c) => c.variables);
for (const v of pub) if (tsTokens.get(v.name) !== cssVar(v.name)) problems.C.push(`tokens["${v.name}"] missing or wrong`);
if (tsTokens.size !== pub.length) problems.C.push(`tokens has ${tsTokens.size} entries, expected ${pub.length}`);
const mapCount = [...ts.matchAll(/^\s+"[^"]+": '--ods-[a-z0-9-]+',$/gm)].length;
if (mapCount !== byKey.size) problems.C.push(`cssVarByKey has ${mapCount} entries, expected ${byKey.size}`);
for (const c of model.collections.filter((x) => x.modes.length > 1)) if (!ts.includes(`attribute: '${modeAttr(c.name)}'`)) problems.C.push(`modes missing ${c.name}`);
stats.C = { publicTokens: tsTokens.size, keyMap: mapCount };

// ── report ────────────────────────────────────────────────────────────────
const ok = Object.values(problems).every((p) => p.length === 0);
fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'reports/parity-static.json'), JSON.stringify({ ok, stats, problems }, null, 2) + '\n');
const label = { A: 'Figma live ⇄ figma-variables.json', B: 'figma-variables.json ⇄ tokens.css', C: 'figma-variables.json ⇄ tokens.ts' };
for (const k of ['A', 'B', 'C']) {
  console.log(`${problems[k].length ? '✗' : '✓'} [${k}] ${label[k]}  ${JSON.stringify(stats[k] || {})}`);
  problems[k].slice(0, 15).forEach((p) => console.log('    - ' + p));
  if (problems[k].length > 15) console.log(`    … ${problems[k].length - 15} more`);
}
process.exit(ok ? 0 : 1);
