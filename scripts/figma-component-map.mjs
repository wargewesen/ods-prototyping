// Builds figma/component-map.json: every non-deprecated Figma set (figma/inventory.json,
// read from the live file) -> the code component that implements it.
// Naming rule (docs/COMPONENTS.md): strip [Sub]/[Legacy]/[Pref Cont], "ODS X Y" -> OdsXY.
import fs from 'node:fs';
const inv = JSON.parse(fs.readFileSync('figma/inventory.json', 'utf8'));
const code = JSON.parse(fs.readFileSync('reports/components.json', 'utf8')).inventory;
// Figma sets that are intentionally not separate code components
const NOT_COMPONENTS = {
  '[Sub] ODS Loading Spinner Large': 'animation frame – implemented as the CSS animation inside OdsLoadingSpinner',
  '[Sub] ODS Loading Spinner Small': 'animation frame – implemented as the CSS animation inside OdsLoadingSpinner',
  '[Sub] ODS Loading Spinner XSmall': 'animation frame – implemented as the CSS animation inside OdsLoadingSpinner',
};
const conv = (n) => 'Ods' + n.replace(/^\[(Sub|Legacy|Pref Cont)\]\s*/, '').replace(/^ODS\s+/, '').split(/[^A-Za-z0-9]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
const byName = new Map(code.map((c) => [c.name, c]));
const byLower = new Map(code.map((c) => [c.name.toLowerCase(), c]));
const map = []; const unmatched = []; const excluded = [];
for (const s of inv.sets) {
  if (NOT_COMPONENTS[s.name]) { excluded.push({ ...s, reason: NOT_COMPONENTS[s.name] }); continue; }
  const want = conv(s.name);
  const c = byName.get(want) || byLower.get(want.toLowerCase());
  if (!c) { unmatched.push({ ...s, expected: want }); continue; }
  map.push({ figma: { page: s.page, pageId: s.figmaPageId, nodeId: s.id, key: s.key, name: s.name, url: `https://www.figma.com/design/${inv.fileKey}/?node-id=${s.id.replace(':', '-')}` }, code: { name: c.name, folder: c.folder, file: `src/components/${c.folder}/${c.file}`, import: `src/components/${c.folder}`, nameDiffers: c.name !== want ? want : undefined } });
}
const mapped = new Set(map.map((m) => m.code.name));
const orphanCode = code.filter((c) => !mapped.has(c.name) && !c.internal);
fs.writeFileSync('figma/component-map.json', JSON.stringify({ fileKey: inv.fileKey, generated: new Date().toISOString(), components: map, excluded }, null, 2) + '\n');
console.log(`${unmatched.length ? '✗' : '✓'} component map: ${inv.sets.length} Figma sets → ${map.length} mapped, ${excluded.length} intentionally not components, ${unmatched.length} unmatched`);
unmatched.forEach((u) => console.log(`  ✗ Figma "${u.name}" (${u.page}) → expected ${u.expected}`));
map.filter((m) => m.code.nameDiffers).forEach((m) => console.log(`  ⚠ case differs: ${m.code.nameDiffers} → ${m.code.name}`));
console.log(`  code components without a Figma set (helpers/examples/composites): ${orphanCode.length}`);
orphanCode.forEach((c) => console.log(`    · ${c.name} (${c.folder})`));
process.exit(unmatched.length ? 1 : 0);
