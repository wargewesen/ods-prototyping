// Generates a parserless Code Connect template (<Component>.figma.ts) for every
// Figma set in figma/component-map.json, next to the component it maps to.
//
// Inputs (all generated from live sources, nothing hand-maintained):
//   figma/component-map.json   Figma set  -> code component       (scripts/figma-component-map.mjs)
//   figma/properties.json      Figma component property definitions (live read via use_figma)
//   reports/code-props.json    real props + defaults of each component (scripts/code-props.mjs, TS checker)
//
// Mapping follows docs/COMPONENTS.md: Figma "Show Left Icon" -> showLeftIcon, Variant options -> kebab-case,
// True/False variants -> booleans, State -> CSS (omitted), icon swaps -> OdsIconName, slots -> ReactNode.
// Figma's template runtime looks properties up by NAME ("Label"), not by key ("Label#2644:0").
// Only props that exist on the component are emitted; everything else is reported (reports/code-connect.json).
import fs from 'node:fs';
import path from 'node:path';

const IMPORT_FROM = '@ods/components';
const map = JSON.parse(fs.readFileSync('figma/component-map.json', 'utf8'));
const figmaProps = JSON.parse(fs.readFileSync('figma/properties.json', 'utf8'));
const codeProps = JSON.parse(fs.readFileSync('reports/code-props.json', 'utf8'));
// Swapped icons: the runtime handle's .name is the ORIGINAL layer name ("Happy Person"), so the icon is
// resolved from handle.symbolId via figma/icon-symbols.json (local ids of the ODS icon library components).
const ICONS = Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync('figma/icon-symbols.json', 'utf8'))).map(([id, v]) => [id, v.icon]));
const ICON_TABLE = `const ICONS: Record<string, string> = ${JSON.stringify(ICONS)}`;

const camel = (s) => s.replace(/\*/g, '').trim().split(/[^A-Za-z0-9]+/).filter(Boolean).map((w, i) => (i === 0 ? w[0].toLowerCase() + w.slice(1) : w[0].toUpperCase() + w.slice(1))).join('');
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9+]/g, '');
const kebab = (s) => String(s).trim().toLowerCase().replace(/\s*\+\s*/g, '-').replace(/[^a-z0-9+]+/g, '-').replace(/^-|-$/g, '');
const isBoolVariant = (opts) => opts && opts.length === 2 && opts.every((o) => /^(true|false)$/i.test(o));
const unquote = (t) => (t == null ? undefined : t.replace(/^['"`](.*)['"`]$/, '$1'));
const jsStr = (s) => JSON.stringify(s);

function findCodeProp(cp, figmaName) {
  const want = camel(figmaName);
  if (cp[want]) return want;
  const n = norm(want);
  return Object.keys(cp).find((k) => norm(k) === n) || null;
}

const report = [];
const useCount = new Map(); map.components.forEach((m) => useCount.set(m.code.name, (useCount.get(m.code.name) || 0) + 1));
const fileFor = (m) => path.join(path.dirname(m.code.file), useCount.get(m.code.name) > 1 ? `${m.code.name}.${m.figma.nodeId.replace(':', '-')}.figma.ts` : `${m.code.name}.figma.ts`);
const idFor = (m, base) => (useCount.get(m.code.name) > 1 ? `${base}-${m.figma.nodeId.replace(':', '-')}` : base);
let written = 0;
for (const m of map.components) {
  const override = path.join('scripts/code-connect-overrides', `${m.code.name}.figma.ts`);
  if (fs.existsSync(override)) { // hand-written template for components whose API is data-driven
    const file = path.join(path.dirname(m.code.file), `${m.code.name}.figma.ts`);
    const src = fs.readFileSync(override, 'utf8');
    fs.writeFileSync(file, src);
    const keys = [...src.matchAll(/instance\.get\w+\('([^']+)'/g)].map((x) => x[1].replace(/#[^#]*$/, ''));
    const fpo = figmaProps[m.figma.nodeId] || [];
    report.push({ figma: m.figma.name, nodeId: m.figma.nodeId, code: m.code.name, file, id: /id: '([^']+)'/.exec(src)[1], override: true, used: fpo.filter((p) => keys.includes(p.name)).map((p) => p.name), omitted: fpo.filter((p) => !keys.includes(p.name)).map((p) => ({ prop: p.name, reason: p.name === 'State' ? 'interaction state – CSS' : (new RegExp('not mapped: "' + p.name.trim()).test(src) ? 'documented in override' : 'not referenced in override') })) });
    written++; continue;
  }
  const fp = figmaProps[m.figma.nodeId] || [];
  const cp = codeProps[m.code.name] || {};
  const lines = []; // template body statements
  let usesIcons = false;
  const attrs = []; // figma.code fragments for attributes
  const used = []; const omitted = [];
  const showFor = new Map(); // swap/slot name -> boolean figma prop gating it
  for (const p of fp) if (p.type === 'BOOLEAN' && /^show /i.test(p.name)) showFor.set(norm(p.name.replace(/^show /i, '')), p);
  let v = 0; const varName = (base) => `${camel(base) || 'p'}${v++ ? v : ''}`;

  for (const p of fp) {
    if (p.name === 'State') { omitted.push({ prop: p.name, reason: 'interaction state – CSS (:hover/:active/:focus-visible)' }); continue; }
    const prop = findCodeProp(cp, p.name);
    const c = prop && cp[prop];
    if (!c) { omitted.push({ prop: p.name, reason: 'no corresponding prop on the code component' }); continue; }
    const id = varName(prop);
    const codeDefault = unquote(c.default);

    if (p.type === 'VARIANT' && isBoolVariant(p.options) && c.kind === 'boolean') {
      const t = p.options.find((o) => /^true$/i.test(o)); const f = p.options.find((o) => /^false$/i.test(o));
      lines.push(`const ${id} = instance.getEnum(${jsStr(p.name)}, { ${jsStr(t)}: true, ${jsStr(f)}: false })`);
      const def = codeDefault === 'true';
      attrs.push(def ? `\${${id} ? '' : ' ${prop}={false}'}` : `\${${id} ? ' ${prop}' : ''}`);
      used.push(p.name); continue;
    }
    if (p.type === 'VARIANT') {
      const pairs = []; const bad = [];
      for (const o of p.options) {
        let val;
        if (c.kind === 'enum') {
          const hit = (c.values || []).find((x) => norm(x) === norm(o)) ?? (c.values || []).find((x) => norm(x) === norm(kebab(o)));
          if (hit !== undefined) val = { s: hit };
          else if ((c.numbers || []).includes(Number(o)) || (c.acceptsNumber && /^\d+(\.\d+)?$/.test(o.replace(/\s*%$/, '')))) val = { n: Number(o.replace(/\s*%$/, '')) };
          else if (c.acceptsString) val = { s: kebab(o) };
        } else if (c.kind === 'string' || c.kind === 'node') val = { s: kebab(o) };
        else if (c.kind === 'number' && /^\d+(\.\d+)?\s*%?$/.test(o)) val = { n: Number(o.replace(/\s*%$/, '')) };
        if (!val) { bad.push(o); continue; }
        pairs.push([o, val]);
      }
      if (bad.length) omitted.push({ prop: p.name, reason: `options without a code value: ${bad.join(', ')}` });
      if (!pairs.length) continue;
      lines.push(`const ${id} = instance.getEnum(${jsStr(p.name)}, { ${pairs.map(([o, val]) => `${jsStr(o)}: ${val.n !== undefined ? val.n : jsStr(val.s)}`).join(', ')} })`);
      const defVal = codeDefault;
      const isNum = pairs.some(([, val]) => val.n !== undefined);
      const emit = isNum ? `\` ${prop}={\${${id}}}\`` : `\` ${prop}="\${${id}}"\``;
      attrs.push(`\${${id} !== undefined && String(${id}) !== ${jsStr(defVal ?? '\u0000')} ? ${emit} : ''}`);
      used.push(p.name); continue;
    }
    if (p.type === 'BOOLEAN') {
      if (c.kind !== 'boolean') { omitted.push({ prop: p.name, reason: `code prop ${prop} is ${c.kind}, not boolean` }); continue; }
      lines.push(`const ${id} = instance.getBoolean(${jsStr(p.name)})`);
      const def = codeDefault === undefined ? !!p.default : codeDefault === 'true';
      attrs.push(def ? `\${${id} ? '' : ' ${prop}={false}'}` : `\${${id} ? ' ${prop}' : ''}`);
      used.push(p.name); continue;
    }
    if (p.type === 'TEXT') {
      if (!['node', 'string', 'number', 'enum'].includes(c.kind)) { omitted.push({ prop: p.name, reason: `code prop ${prop} is ${c.kind}` }); continue; }
      lines.push(`const ${id} = instance.getString(${jsStr(p.name)})`);
      // getString() returns a text *section* in Figma's runtime – always interpolate it inside figma.code
      if (c.kind === 'number') attrs.push(`\${${id} !== undefined ? figma.code\` ${prop}={Number("\${${id}}")}\` : ''}`);
      else attrs.push(`\${${id} !== undefined && String(${id}) !== ${jsStr(codeDefault ?? '\u0000')} ? figma.code\` ${prop}="\${${id}}"\` : ''}`);
      used.push(p.name); continue;
    }
    const gate = showFor.get(norm(p.name)) || (/icon/i.test(p.name) ? fp.find((b) => b.type === 'BOOLEAN' && /icon/i.test(b.name) && !/^show /i.test(b.name)) : null);
    const gateExpr = gate ? `instance.getBoolean(${jsStr(gate.name)})` : 'true';
    if (p.type === 'INSTANCE_SWAP') {
      if (c.kind === 'string' || c.kind === 'enum') { // icon name (OdsIconName)
        lines.push(`const ${id}Swap = instance.getInstanceSwap(${jsStr(p.name)})`); // icon name: no show-gate (Left/Right/Icon Only all use it); default is filtered below
        usesIcons = true;
        lines.push(`const ${id} = ${id}Swap && ${id}Swap.type === 'INSTANCE' ? (ICONS[${id}Swap.symbolId] || ${id}Swap.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')) : undefined`);
        attrs.push(`\${${id} && ${id} !== ${jsStr(codeDefault ?? '\u0000')} ? \` ${prop}="\${${id}}"\` : ''}`);
        used.push(p.name); continue;
      }
      if (c.kind === 'node') {
        lines.push(`const ${id}Swap = ${gateExpr} ? instance.getInstanceSwap(${jsStr(p.name)}) : null`);
        lines.push(`const ${id} = ${id}Swap && ${id}Swap.type === 'INSTANCE' ? ${id}Swap.executeTemplate().example : undefined`);
        attrs.push(`\${${id} ? figma.code\` ${prop}={\${${id}}}\` : ''}`);
        used.push(p.name); continue;
      }
      omitted.push({ prop: p.name, reason: `code prop ${prop} is ${c.kind}` }); continue;
    }
    if (p.type === 'SLOT') {
      if (c.kind !== 'node') { omitted.push({ prop: p.name, reason: `code prop ${prop} is ${c.kind}` }); continue; }
      lines.push(`const ${id} = ${gateExpr} ? instance.getSlot(${jsStr(p.name)}) : undefined`);
      attrs.push(`\${${id} ? figma.code\` ${prop}={<>\${${id}}</>}\` : ''}`);
      used.push(p.name); continue;
    }
    omitted.push({ prop: p.name, reason: `unsupported property type ${p.type}` });
  }

  for (const [prop, c] of Object.entries(cp)) {
    if (c.optional || c.own === false || used.some((u) => findCodeProp(cp, u) === prop)) continue;
    if (c.kind === 'string') attrs.push(` ${prop}=${jsStr(m.figma.name.replace(/^\[[^\]]+\]\s*/, '').replace(/^ODS /, ''))}`);
    else if (c.kind === 'number') attrs.push(` ${prop}={0}`);
    else if (c.kind === 'node') attrs.push(` ${prop}="${prop}"`);
    else omitted.push({ prop: `(required) ${prop}`, reason: `required ${c.kind} prop – needs a hand-written override` });
  }
  const name = m.code.name;
  const idSlug = name.replace(/^Ods/, 'ods').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  const file = fileFor(m);
  const src = `// url=https://www.figma.com/design/${map.fileKey}/--ODS-OneID-Web-Components?node-id=${m.figma.nodeId.replace(':', '-')}
// source=${m.code.file}
// component=${name}
// GENERATED by scripts/gen-code-connect.mjs – Figma "${m.figma.name}" (${m.figma.page}) → ${name}
${omitted.length ? omitted.map((o) => `// not mapped: "${o.prop}" – ${o.reason}`).join('\n') + '\n' : ''}import figma from 'figma'
const instance = figma.selectedInstance
${usesIcons ? ICON_TABLE + '\n' : ''}
${lines.join('\n')}

export default {
  example: figma.code\`<${name}${attrs.join('')} />\`,
  imports: ['import { ${name} } from "${IMPORT_FROM}"'],
  id: '${idFor(m, idSlug)}',
  metadata: { nestable: true },
}
`;
  fs.writeFileSync(file, src);
  written++;
  report.push({ figma: m.figma.name, nodeId: m.figma.nodeId, code: name, file, id: idFor(m, idSlug), used, omitted });
}
// ── versioned templates (src/components/versions.json): a vN override reuses the v1 template of the
//    same Figma node and only swaps source + import, so both versions map the same properties.
const versions = JSON.parse(fs.readFileSync('src/components/versions.json', 'utf8')).versions;
for (const [ver, def] of Object.entries(versions)) {
  for (const [name, o] of Object.entries(def.overrides || {})) {
    const base = report.find((r) => r.code === name && r.nodeId === o.figmaNodeId);
    if (!base) throw new Error(`versions.json: no v1 template for ${name} (${o.figmaNodeId})`);
    const file = path.join(path.dirname(o.source), `${name}.figma.ts`);
    const src = fs.readFileSync(base.file, 'utf8')
      .replace(/^\/\/ source=.*$/m, `// source=${o.source}`)
      .replace(/^(\/\/ GENERATED by scripts\/gen-code-connect\.mjs – .*)$/m, `$1 · ${ver} (${o.change}) – Code Connect label "${def.codeConnectLabel}"`)
      .replace(`from "${IMPORT_FROM}"`, `from "${def.import}"`)
      .replace(/id: '([^']+)'/, `id: '$1-${ver}'`);
    fs.writeFileSync(file, src);
    report.push({ ...base, file, id: `${base.id}-${ver}`, version: ver, label: def.codeConnectLabel });
    written++;
  }
}
fs.writeFileSync('reports/code-connect.json', JSON.stringify(report, null, 1) + '\n');
const totalProps = report.reduce((a, r) => a + r.used.length + r.omitted.length, 0);
const stateOmitted = report.reduce((a, r) => a + r.omitted.filter((o) => o.prop === 'State').length, 0);
const realOmitted = report.flatMap((r) => r.omitted.filter((o) => o.prop !== 'State').map((o) => `${r.code}: "${o.prop}" – ${o.reason}`));
console.log(`code connect: ${written} templates, ${totalProps} Figma properties → ${report.reduce((a, r) => a + r.used.length, 0)} mapped, ${stateOmitted} State (CSS), ${realOmitted.length} without a code prop`);
if (process.argv.includes('--verbose')) realOmitted.forEach((o) => console.log('  · ' + o));
