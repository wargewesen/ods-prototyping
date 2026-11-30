// Run inside Figma via the Figma MCP `use_figma` tool (read-only).
// Produces a canonical fingerprint of every local variable, which
// scripts/verify-tokens.mjs compares against tokens/figma-variables.json.
// Save the returned JSON to .figma-snapshot/figma-fingerprint.json.
//
// Canonical line per variable (fields joined by \u001f):
//   collection, name, type, scopes, hidden, description, then "<mode>=<value>" per mode
//   value: alias -> "@<targetCollection>/<targetName>", color -> #rrggbb[aa], else JSON.
const BLOCK = 200;
const fnv = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(16).padStart(8, '0'); };
const hx = (x) => Math.round(x * 255).toString(16).padStart(2, '0');
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const all = await figma.variables.getLocalVariablesAsync();
const byId = new Map(all.map((v) => [v.id, v]));
const colName = new Map(cols.map((c) => [c.id, c.name]));
const out = { fileKey: figma.fileKey, total: all.length, collections: [] };
for (const c of cols) {
  const lines = [];
  for (const id of c.variableIds) {
    const v = byId.get(id);
    const parts = [c.name, v.name, v.resolvedType, v.scopes.join(','), v.hiddenFromPublishing ? '1' : '0', v.description || ''];
    for (const m of c.modes) {
      const x = v.valuesByMode[m.modeId];
      let s;
      if (x && typeof x === 'object' && x.type === 'VARIABLE_ALIAS') { const t = byId.get(x.id) || (await figma.variables.getVariableByIdAsync(x.id)); s = '@' + (t ? colName.get(t.variableCollectionId) + '/' + t.name : 'EXTERNAL:' + x.id); }
      else if (v.resolvedType === 'COLOR') s = '#' + hx(x.r) + hx(x.g) + hx(x.b) + (x.a === 1 ? '' : hx(x.a));
      else s = JSON.stringify(x);
      parts.push(m.name + '=' + s);
    }
    lines.push(parts.join('\u001f'));
  }
  const blocks = []; for (let i = 0; i < lines.length; i += BLOCK) blocks.push(fnv(lines.slice(i, i + BLOCK).join('\n')));
  out.collections.push({ name: c.name, defaultMode: c.modes.find((m) => m.modeId === c.defaultModeId).name, modes: c.modes.map((m) => m.name), count: lines.length, hash: fnv(lines.join('\n')), blocks });
}
return out;
