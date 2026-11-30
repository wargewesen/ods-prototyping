// Validates every Code Connect template (src/components/**/*.figma.ts):
//   1. format      – parserless .figma.ts, figma.code template, url/source/component header, unique id
//   2. coverage    – every Figma property (figma/properties.json) is mapped or explicitly documented
//   3. execution   – runs each template with a mock Figma runtime for the default instance and for every
//                    VARIANT option / BOOLEAN flip / TEXT (incl. quotes) and checks the output is clean
//   4. type safety – compiles every produced snippet as TSX against the real components (TypeScript checker)
// Writes reports/code-connect-verify.json; exits 1 on any failure.
import fs from 'node:fs';
import path from 'node:path';
import ts from 'ts5';

const map = JSON.parse(fs.readFileSync('figma/component-map.json', 'utf8'));
const figmaProps = JSON.parse(fs.readFileSync('figma/properties.json', 'utf8'));
const problems = []; const snippets = [];

// ── mock Figma template runtime ───────────────────────────────────────────
const CODE = Symbol('code');
const render = (v) => {
  if (v === undefined) return '\u0001undefined\u0001';
  if (v === null || v === false || v === '') return '';
  if (typeof v === 'string' || typeof v === 'number') return String(v);
  if (v === true) return 'true';
  if (Array.isArray(v)) return v.map(render).join('');
  if (v[CODE]) return v.parts.map(render).join('');
  if (v.type === 'SLOT') return '<span data-slot />';
  if (v.type === 'TEXT_SECTION') return v.value;
  return '\u0001[object]\u0001';
};
const mkFigma = (defs, overrides) => {
  const val = (name) => (name in overrides ? overrides[name] : defs.find((d) => d.name === name)?.default);
  // Figma resolves properties by name; reading by key ("Label#2644:0") silently yields nothing in production
const known = (name) => { if (!defs.some((d) => d.name === name)) throw new Error(`template reads unknown property "${name}"${/#\d+:\d+$/.test(name) ? ' (use the property NAME, not its #id key)' : ''}`); };
  // like Figma: .name is the original layer name, symbolId identifies the swapped component (Close)
  const swap = { type: 'INSTANCE', name: 'Happy Person', symbolId: '64511:22580', executeTemplate: () => ({ example: code`<span data-instance />`, metadata: {} }), hasCodeConnect: () => true, codeConnectId: () => null };
  const instance = {
    getString: (k) => { known(k); return { type: 'TEXT_SECTION', value: String(val(k) ?? '') }; },
    getBoolean: (k, m) => { known(k); const b = !!val(k); return m ? m[b] : b; },
    getEnum: (k, m) => { known(k); const v = val(k); if (!(v in m)) throw new Error(`getEnum("${k}") has no mapping for option "${v}"`); return m[v]; },
    getInstanceSwap: (k) => { known(k); return swap; },
    getSlot: (k) => { known(k); return [{ type: 'SLOT' }]; },
    getPropertyValue: (k) => { known(k); return val(k); },
    findInstance: () => ({ type: 'ERROR' }), findText: () => ({ type: 'ERROR' }), findConnectedInstance: () => ({ type: 'ERROR' }),
    findConnectedInstances: () => [], findLayers: () => [],
  };
  return { selectedInstance: instance, code, properties: { children: () => [] } };
};
function code(strings, ...vals) { const parts = []; strings.forEach((s, i) => { parts.push(s); if (i < vals.length) parts.push(vals[i]); }); return { [CODE]: true, parts }; }

const compile = (src) => {
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
    .replace(/^\s*import figma from ['"]figma['"];?\s*$/m, '')
    .replace(/export default/, 'return');
  return new Function('figma', js);
};

// ── 1–3 per template ─────────────────────────────────────────────────────
const ids = new Map();
const useCount = new Map(); map.components.forEach((m) => useCount.set(m.code.name, (useCount.get(m.code.name) || 0) + 1));
let runs = 0;
const versions = JSON.parse(fs.readFileSync('src/components/versions.json', 'utf8')).versions;
const entries = [...map.components];
for (const [ver, def] of Object.entries(versions)) for (const [name, o] of Object.entries(def.overrides || {})) {
  const base = map.components.find((c) => c.code.name === name && c.figma.nodeId === o.figmaNodeId);
  entries.push({ ...base, code: { ...base.code, file: o.source }, version: ver, expectImport: def.import });
}
for (const m of entries) {
  const file = path.join(path.dirname(m.code.file), useCount.get(m.code.name) > 1 && !m.version ? `${m.code.name}.${m.figma.nodeId.replace(':', '-')}.figma.ts` : `${m.code.name}.figma.ts`);
  if (!fs.existsSync(file)) { problems.push(`${m.code.name}: missing ${file}`); continue; }
  const src = fs.readFileSync(file, 'utf8');
  if (!/^\/\/ url=https:\/\/www\.figma\.com\/design\/[^?]+\?node-id=/.test(src)) problems.push(`${file}: missing url header`);
  if (!src.includes(`node-id=${m.figma.nodeId.replace(':', '-')}`)) problems.push(`${file}: url does not point to ${m.figma.nodeId}`);
  if (!src.includes(`// component=${m.code.name}`) || !src.includes(`// source=${m.code.file}`)) problems.push(`${file}: source/component header mismatch`);
  if (/figma\.connect\(/.test(src)) problems.push(`${file}: uses parser-based figma.connect()`);
  if (!/figma\.code`/.test(src)) problems.push(`${file}: no figma.code template`);
  const id = /id: '([^']+)'/.exec(src)?.[1];
  if (!id) problems.push(`${file}: no id`); else if (ids.has(id)) problems.push(`${file}: duplicate id ${id} (also ${ids.get(id)})`); else ids.set(id, file);

  const defs = figmaProps[m.figma.nodeId] || [];
  // coverage: every Figma prop is read by the template or documented as not mapped (State is CSS)
  for (const d of defs) {
    const read = src.includes(JSON.stringify(d.name)) || src.includes(`'${d.name}'`);
    const documented = src.includes(`not mapped: "${d.name}"`) || src.includes(`not mapped: "${d.name.trim()}"`);
    if (!read && !documented && d.name !== 'State') problems.push(`${m.code.name}: Figma property "${d.name}" neither mapped nor documented`);
  }
  let fn;
  try { fn = compile(src); } catch (e) { problems.push(`${file}: does not compile – ${e.message}`); continue; }
  // scenarios: defaults + each variant option + each boolean flipped + text with special chars
  const scenarios = [{ name: 'default', o: {} }];
  for (const d of defs) {
    if (d.name === 'State') continue;
    if (d.type === 'VARIANT') for (const opt of d.options) if (opt !== d.default) scenarios.push({ name: `${d.name}=${opt}`, o: { [d.name]: opt } });
    if (d.type === 'BOOLEAN') scenarios.push({ name: `${d.name}=${!d.default}`, o: { [d.name]: !d.default } });
    if (d.type === 'TEXT') scenarios.push({ name: `${d.name}=changed`, o: { [d.name]: 'Changed text 42' } });
  }
  for (const s of scenarios) {
    runs++;
    let out;
    try { out = fn(mkFigma(defs, s.o)); } catch (e) { problems.push(`${m.code.name} [${s.name}]: template threw – ${e.message}`); continue; }
    const text = render(out.example).replace(/\s+/g, ' ').trim();
    if (text.includes('\u0001') || text.includes('[object Object]')) problems.push(`${m.code.name} [${s.name}]: output contains ${text.includes('undefined') ? 'undefined' : '[object Object]'} → ${text.slice(0, 160)}`);
    if (!out.imports?.some((i) => i.includes(`{ ${m.code.name} }`))) problems.push(`${m.code.name}: imports do not include the component`);
    if (m.expectImport && !out.imports?.some((i) => i.includes(`"${m.expectImport}"`))) problems.push(`${m.code.name} ${m.version}: must import from ${m.expectImport}`);
    snippets.push({ comp: m.code.name, key: m.version ? `${m.code.name}.${m.version}` : m.code.name, imp: /from "([^"]+)"/.exec(out.imports?.[0] || '')?.[1] || '@ods/components', scenario: m.version ? `${m.version}: ${s.name}` : s.name, text: text.replace(/\u0001/g, '') });
  }
}

// the swapped icon must resolve via symbolId, not the layer name
const btn = snippets.find((x) => x.comp === 'OdsButton' && x.scenario === 'default');
if (!btn || !btn.text.includes('buttonIcon="close"')) problems.push(`OdsButton: swapped icon not resolved from symbolId → ${btn?.text}`);

// ── 4. type-check every produced snippet against the real components ─────
const dir = 'reports/.code-connect-snippets';
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const byComp = new Map(); snippets.forEach((s) => (byComp.get(s.key) || byComp.set(s.key, []).get(s.key)).push(s));
const lineOwner = new Map();
for (const [key, list] of byComp) {
  const f = path.join(dir, `${key}.tsx`);
  const lines = [`import { ${list[0].comp} } from '${list[0].imp}';`, `export const snippets = [`];
  list.forEach((s) => { lineOwner.set(`${f}:${lines.length + 1}`, s); lines.push(`  (${s.text}),`); });
  lines.push('];');
  fs.writeFileSync(f, lines.join('\n') + '\n');
}
const cfg = ts.parseJsonConfigFileContent(ts.readConfigFile('tsconfig.json', ts.sys.readFile).config, ts.sys, process.cwd());
const program = ts.createProgram(fs.readdirSync(dir).map((f) => path.join(dir, f)), { ...cfg.options, noEmit: true, baseUrl: '.' });
let typeErrors = 0;
for (const d of ts.getPreEmitDiagnostics(program)) {
  if (!d.file || !d.file.fileName.includes('.code-connect-snippets')) continue;
  const { line } = d.file.getLineAndCharacterOfPosition(d.start);
  const owner = lineOwner.get(`${path.relative(process.cwd(), d.file.fileName)}:${line + 1}`);
  typeErrors++;
  if (typeErrors <= 400) problems.push(`${owner ? `${owner.comp} [${owner.scenario}]` : d.file.fileName}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ').slice(0, 220)}${owner ? `\n      ${owner.text.slice(0, 200)}` : ''}`);
}

const ok = problems.length === 0;
fs.writeFileSync('reports/code-connect-verify.json', JSON.stringify({ ok, templates: entries.length, scenarios: runs, snippets: snippets.length, typeErrors, problems }, null, 2) + '\n');
problems.slice(0, 60).forEach((p) => console.log('✗ ' + p));
if (problems.length > 60) console.log(`  … ${problems.length - 60} more (reports/code-connect-verify.json)`);
console.log(`${ok ? '✓' : '✗'} code connect: ${entries.length} templates, ${runs} executed scenarios, ${snippets.length} snippets type-checked, ${typeErrors} type errors, ${problems.length} problems`);
process.exit(ok ? 0 : 1);
