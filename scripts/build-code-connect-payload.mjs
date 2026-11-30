// Compiles every .figma.ts template to the plain-JS form Figma executes and writes
// reports/code-connect-payload.json: [{ nodeId, componentName, source, label, template, templateDataJson }]
// (the shape of the Figma MCP tool send_code_connect_mappings / add_code_connect_map).
import fs from 'node:fs';
import path from 'node:path';
import ts from 'ts5';
import { transform } from 'esbuild-wasm';
const REPO = 'https://github.com/wargewesen/ods-prototyping/blob/main';
const map = JSON.parse(fs.readFileSync('figma/component-map.json', 'utf8'));
const useCount = new Map(); map.components.forEach((m) => useCount.set(m.code.name, (useCount.get(m.code.name) || 0) + 1));
const out = [];
for (const m of map.components) {
  const file = path.join(path.dirname(m.code.file), useCount.get(m.code.name) > 1 ? `${m.code.name}.${m.figma.nodeId.replace(':', '-')}.figma.ts` : `${m.code.name}.figma.ts`);
  const src = fs.readFileSync(file, 'utf8');
  const imports = [...src.matchAll(/imports: \[([^\]]*)\]/g)].flatMap((x) => [...x[1].matchAll(/'([^']+)'/g)].map((y) => y[1]));
  let js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020, removeComments: true } }).outputText
    .replace(/^\s*import figma from ['"]figma['"];?\s*$/m, "const figma = require('figma')");
  js = (await transform(js, { minifyWhitespace: true, minifySyntax: false, minifyIdentifiers: false, format: 'esm', target: 'es2020' })).code.trim()
    .replace(/var stdin_default=/, 'export default ').replace(/;?export\{stdin_default as default\};?$/, '');
  if (!/export default \{/.test(js)) throw new Error(`${file}: export default not restored`);
  out.push({ nodeId: m.figma.nodeId, componentName: m.code.name, source: `${REPO}/${m.code.file}`, label: 'React', template: js, templateDataJson: JSON.stringify({ isParserless: true, nestable: true, imports }) });
}
fs.writeFileSync('reports/code-connect-payload.json', JSON.stringify(out, null, 1) + '\n');
const sizes = out.map((o) => o.template.length);
console.log(`payload: ${out.length} mappings, template bytes total ${sizes.reduce((a, b) => a + b, 0)}, max ${Math.max(...sizes)}, avg ${Math.round(sizes.reduce((a, b) => a + b, 0) / out.length)}`);
