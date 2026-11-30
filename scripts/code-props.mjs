// Extracts the real props of every mapped code component with the TypeScript checker
// -> reports/code-props.json  { ComponentName: { prop: { optional, kind, values?, type } } }
import fs from 'node:fs';
import path from 'node:path';
import ts from 'ts5';
const map = JSON.parse(fs.readFileSync('figma/component-map.json', 'utf8'));
const files = [...new Set(map.components.map((c) => path.resolve(c.code.file)))];
const cfg = ts.parseJsonConfigFileContent(ts.readConfigFile('tsconfig.json', ts.sys.readFile).config, ts.sys, process.cwd());
const program = ts.createProgram(files, { ...cfg.options, noEmit: true });
const checker = program.getTypeChecker();
const out = {};
const kindOf = (t) => {
  const parts = t.isUnion() ? t.types : [t];
  const lits = parts.filter((p) => p.isStringLiteral()).map((p) => p.value);
  const nums = parts.filter((p) => p.isNumberLiteral()).map((p) => p.value);
  const flags = parts.map((p) => p.flags);
  const str = checker.typeToString(t);
  if (/ReactNode|ReactElement|JSX\.Element/.test(str)) return { kind: 'node' };
  if (parts.every((p) => p.flags & (ts.TypeFlags.BooleanLiteral | ts.TypeFlags.Boolean | ts.TypeFlags.Undefined))) return { kind: 'boolean' };
  if (lits.length || nums.length) return { kind: 'enum', values: lits, numbers: nums, acceptsString: flags.some((f) => f & ts.TypeFlags.String), acceptsNumber: flags.some((f) => f & ts.TypeFlags.Number) };
  if (flags.some((f) => f & ts.TypeFlags.String)) return { kind: 'string' };
  if (flags.some((f) => f & ts.TypeFlags.Number)) return { kind: 'number' };
  if (parts.some((p) => p.getCallSignatures().length)) return { kind: 'function' };
  return { kind: 'other' };
};
for (const c of map.components) {
  const sf = program.getSourceFile(path.resolve(c.code.file));
  const sym = checker.getSymbolAtLocation(sf)?.exports?.get(c.code.name);
  if (!sym) { out[c.code.name] = { __error: 'export not found' }; continue; }
  const t = checker.getTypeOfSymbolAtLocation(sym, sf);
  const sig = t.getCallSignatures()[0];
  const param = sig?.getParameters()[0];
  if (!param) { out[c.code.name] = {}; continue; }
  const pt = checker.getTypeOfSymbolAtLocation(param, sf);
  // destructuring defaults: function X({ a = 'x', b = true }) / forwardRef(function X({...}))
  const defaults = {};
  const findFn = (n) => { if (!n) return null; if (ts.isFunctionLike(n) && n.parameters?.length) return n; let r = null; ts.forEachChild(n, (ch) => { if (!r) r = findFn(ch); }); return r; };
  const fn = findFn(sym.valueDeclaration || sym.declarations?.[0]);
  const bp = fn?.parameters?.[0]?.name;
  if (bp && ts.isObjectBindingPattern(bp)) for (const el of bp.elements) if (el.initializer) defaults[(el.propertyName || el.name).getText()] = el.initializer.getText();
  const props = {};
  for (const p of pt.getProperties()) {
    const decl = p.declarations?.[0];
    const fromDom = decl && /node_modules/.test(decl.getSourceFile().fileName);
    if (fromDom && !['children', 'disabled', 'value', 'defaultValue', 'placeholder', 'href'].includes(p.name)) continue; // keep the component's own API
    const ptype = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(p, sf));
    props[p.name] = { default: defaults[p.name], optional: !!(p.flags & ts.SymbolFlags.Optional), own: !fromDom, ...kindOf(ptype), type: checker.typeToString(ptype).slice(0, 160) };
  }
  out[c.code.name] = props;
}
fs.writeFileSync('reports/code-props.json', JSON.stringify(out, null, 1) + '\n');
const errs = Object.entries(out).filter(([, v]) => v.__error);
console.log(`code props: ${Object.keys(out).length} components, ${errs.length} errors`, errs.map(([k]) => k).join(', '));
