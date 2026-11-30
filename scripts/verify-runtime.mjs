// Runtime parity check – loads src/tokens/tokens.css in headless Chrome and
// compares the browser's computed value of every variable against the value
// Figma's mode semantics produce (scripts/lib/tokens-model.mjs#makeResolver).
//
// Scenarios: default · every mode of every collection · seeded random nested
// trees where modes are set (and overridden) on different ancestors.
// Writes reports/parity-runtime.json; exits 1 on any mismatch.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { ROOT, loadVariables, makeResolver, cssVar, modeAttr, slug, cssLiteral } from './lib/tokens-model.mjs';

const model = loadVariables();
const { resolve } = makeResolver(model);
const keys = model.collections.flatMap((c) => c.variables.map((v) => ({ key: `${c.name}/${v.name}`, css: cssVar(v.name) })));
const multi = model.collections.filter((c) => c.modes.length > 1);

// seeded RNG for reproducible random scenarios
let seed = Number(process.env.SEED || 20261130);
const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
const pick = (a) => a[Math.floor(rnd() * a.length)];

const scenarios = [{ name: 'default', chain: [{}] }];
for (const c of multi) for (const m of c.modes) scenarios.push({ name: `${c.name}=${m}`, chain: [{ [c.name]: m }] });
const RANDOM = Number(process.env.RANDOM_SCENARIOS || 30);
for (let i = 0; i < RANDOM; i++) {
  const depth = 2 + Math.floor(rnd() * 4); const chain = [];
  for (let d = 0; d < depth; d++) { const lvl = {}; const n = 1 + Math.floor(rnd() * 3); for (let j = 0; j < n; j++) { const c = pick(multi); lvl[c.name] = pick(c.modes); } chain.push(lvl); }
  scenarios.push({ name: `nested#${i + 1}`, chain });
}

const effective = (chain) => Object.assign({}, ...chain);
// Value equality, not spelling: minifiers may shorten #ffffff -> #fff, #00000066 -> #0006.
const norm = (s) => s.toLowerCase().replace(/^#([0-9a-f]{3,4})$/, (_, h) => '#' + [...h].map((c) => c + c).join('')).replace(/^#([0-9a-f]{6})ff$/, '#$1');
const expectedFor = (sel) => keys.map(({ key }) => { const r = resolve(key, sel); return cssLiteral(r.value, r.type, r.source.split('/').slice(1).join('/')); });

const cssFile = process.env.CSS_FILE || path.join(ROOT, 'src/tokens/tokens.css');
const css = fs.readFileSync(cssFile, 'utf8');
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome', headless: true });
const page = await browser.newPage();
await page.setContent('<!doctype html><html><body><div id="host"></div></body></html>');
await page.addStyleTag({ content: css });

const results = []; let mismatches = 0; let compared = 0; const samples = [];
const t0 = Date.now();
for (const s of scenarios) {
  const attrs = s.chain.map((lvl) => Object.fromEntries(Object.entries(lvl).map(([c, m]) => [modeAttr(c), slug(m)])));
  const got = await page.evaluate(({ attrs, names }) => {
    const host = document.getElementById('host'); host.innerHTML = '';
    let el = host; for (const a of attrs) { const d = document.createElement('div'); for (const [k, v] of Object.entries(a)) d.setAttribute(k, v); el.appendChild(d); el = d; }
    const cs = getComputedStyle(el); return names.map((n) => cs.getPropertyValue(n).trim());
  }, { attrs, names: keys.map((k) => k.css) });
  const want = expectedFor(effective(s.chain));
  let bad = 0;
  for (let i = 0; i < keys.length; i++) { compared++; if (norm(got[i]) !== norm(want[i])) { bad++; if (samples.length < 25) samples.push({ scenario: s.name, key: keys[i].key, css: keys[i].css, expected: want[i], computed: got[i] }); } }
  mismatches += bad; results.push({ scenario: s.name, chain: s.chain, mismatches: bad });
}
const ms = Date.now() - t0;
await browser.close();

const ok = mismatches === 0;
fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'reports/parity-runtime.json'), JSON.stringify({ ok, scenarios: scenarios.length, variables: keys.length, compared, mismatches, ms, samples, results }, null, 2) + '\n');
console.log(`${ok ? '✓' : '✗'} [D] Chrome computed CSS ⇄ Figma mode resolution  {"scenarios":${scenarios.length},"variables":${keys.length},"compared":${compared},"mismatches":${mismatches},"ms":${ms}}`);
samples.slice(0, 10).forEach((x) => console.log(`    - ${x.scenario} ${x.key}: expected ${x.expected} got ${JSON.stringify(x.computed)}`));
process.exit(ok ? 0 : 1);
