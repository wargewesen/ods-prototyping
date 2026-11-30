// Standards audit for src/components (see docs/COMPONENTS.md).
// Checks every page folder and every exported Ods* component, and writes
// reports/components.json (the component inventory, incl. Figma node ids).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const COMP = path.join(ROOT, 'src/components');
const problems = []; const warn = [];
const folders = [];
const walk = (dir) => {
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!d.isDirectory() || d.name === 'assets' || d.name === 'shared' || d.name.startsWith('_')) continue;
    const p = path.join(dir, d.name);
    if (fs.readdirSync(p).some((f) => f.endsWith('.demo.tsx'))) folders.push(p); else if (fs.readdirSync(p).some((f) => f.endsWith('.tsx'))) folders.push(p); else walk(p);
  }
};
walk(COMP);

const slugOf = (page) => page.replace(/^(Card|Data Viz) - /, (m) => (m.startsWith('Card') ? 'Card - ' : '')).toLowerCase().replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const inventory = [];
for (const dir of folders) {
  const rel = path.relative(COMP, dir);
  const files = fs.readdirSync(dir);
  const demos = files.filter((f) => f.endsWith('.demo.tsx'));
  if (demos.length !== 1) problems.push(`${rel}: expected exactly 1 *.demo.tsx, found ${demos.length}`);
  if (!files.includes('index.ts')) problems.push(`${rel}: missing index.ts barrel`);
  let demo = {};
  if (demos[0]) {
    const s = fs.readFileSync(path.join(dir, demos[0]), 'utf8');
    demo = { page: /page:\s*['"]([^'"]+)['"]/.exec(s)?.[1], group: /group:\s*['"]([^'"]+)['"]/.exec(s)?.[1], status: /status:\s*['"]([^'"]+)['"]/.exec(s)?.[1], figmaPageId: /figmaPageId:\s*['"]([^'"]+)['"]/.exec(s)?.[1] };
    for (const k of ['page', 'status', 'figmaPageId']) if (!demo[k]) problems.push(`${rel}: demo missing ${k}`);
    if (demo.page) {
      const expected = (demo.group ? `${demo.group === 'Cards' ? 'cards' : 'data-viz'}/` : '') + slugOf(demo.page);
      if (rel !== expected) warn.push(`${rel}: folder does not match page "${demo.page}" (expected ${expected})`);
    }
  }
  const barrel = files.includes('index.ts') ? fs.readFileSync(path.join(dir, 'index.ts'), 'utf8') : '';
  for (const f of files.filter((x) => /^Ods.*\.tsx$/.test(x) && !x.endsWith('.demo.tsx'))) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    for (const m of src.matchAll(/export (?:function (Ods[A-Za-z0-9]+)\s*\(|const (Ods[A-Za-z0-9]+)\s*=)/g)) {
      const name = m[1] || m[2];
      // JSDoc right before the function (or the props interface)
      const before = src.slice(0, m.index);
      const doc = [...before.matchAll(/\/\*\*([\s\S]*?)\*\//g)].map((d) => d[1]);
      const figmaDoc = doc.reverse().find((d) => /Figma/.test(d)) || '';
      const nodeId = /\((\d+:\d+)\)/.exec(figmaDoc)?.[1];
      const isSub = /@sub|\[Sub\]/.test(figmaDoc);
      const isInternal = /@internal/.test(doc[0] || '');
      const exported = new RegExp(`\\b${name}\\b`).test(barrel);
      if (!isInternal && !exported) warn.push(`${rel}/${f}: ${name} not exported from index.ts`);
      inventory.push({ folder: rel, file: f, name, figmaNodeId: nodeId || null, sub: isSub, internal: isInternal, page: demo.page, figmaPageId: demo.figmaPageId, status: demo.status });
    }
    // conventions inside the component file
    if (/\bstate\??\s*:\s*['"]?(standard|hovered|pressed|focused)/i.test(src)) problems.push(`${rel}/${f}: exposes a Figma "State" prop – states must be CSS (:hover/:active/:focus-visible)`);
    if (/\[Deprecated\]/.test(src)) problems.push(`${rel}/${f}: references a [Deprecated] set`);
    const cssName = f.replace(/\.tsx$/, '.css');
    if (files.includes(cssName) && !files.some((x) => /\.tsx?$/.test(x) && fs.readFileSync(path.join(dir, x), 'utf8').includes(`./${cssName}`))) warn.push(`${rel}/${f}: ${cssName} exists but is not imported`);
  }
}

const out = { folders: folders.length, components: inventory.length, problems, warnings: warn, inventory };
fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'reports/components.json'), JSON.stringify(out, null, 2) + '\n');
warn.forEach((w) => console.log('⚠ ' + w));
problems.forEach((p) => console.log('✗ ' + p));
console.log(`${problems.length ? '✗' : '✓'} audit: ${folders.length} page folders, ${inventory.length} components (${inventory.filter((i) => i.figmaNodeId).length} with Figma node id), ${problems.length} problems, ${warn.length} warnings`);
process.exit(problems.length ? 1 : 0);
