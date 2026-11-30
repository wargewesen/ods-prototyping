// Converts the compact Figma export (.figma-snapshot/variables.compact.json)
// into the canonical, human-readable tokens/figma-variables.json.
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync('.figma-snapshot/variables.compact.json', 'utf8'));
const flagsRaw = fs.existsSync('.figma-snapshot/alias-flags.json')
  ? JSON.parse(fs.readFileSync('.figma-snapshot/alias-flags.json', 'utf8')) : null;
const unrle = s => s.split(',').filter(Boolean).map(t => t[0].repeat(+t.slice(1))).join('');
const TYPES = { C: 'COLOR', F: 'FLOAT', S: 'STRING', B: 'BOOLEAN' };
// global index -> {collection, name, id}
const ref = []; d.collections.forEach(c => c.vars.forEach(r => ref.push({ collection: c.name, name: r[0] })));
d.ids.forEach((id, i) => (ref[i].id = id));
const collections = d.collections.map(c => {
  const flags = flagsRaw ? unrle(flagsRaw[c.name]) : null; let k = 0;
  const variables = c.vars.map((r, vi) => {
    const [name, t, s, ...vals] = r; const values = {};
    c.modes.forEach(([, modeName], mi) => {
      const v = vals[mi]; const isAlias = Array.isArray(v) || (flags ? flags[k] === 'a' : false); k++;
      if (isAlias) { const t2 = ref[Array.isArray(v) ? v[0] : v]; values[modeName] = { alias: `${t2.collection}/${t2.name}`, id: t2.id }; }
      else if (v && typeof v === 'object' && v.ext) values[modeName] = { alias: null, externalId: v.ext };
      else values[modeName] = TYPES[t] === 'COLOR' ? '#' + v : v;
    });
    const gi = ref.findIndex(x => x.collection === c.name && x.name === name);
    const meta = d.meta[gi] || {};
    return { name, id: ref[gi].id, type: TYPES[t], scopes: d.scopes[s], ...(meta.d ? { description: meta.d } : {}), ...(meta.cs ? { codeSyntax: meta.cs } : {}), ...(meta.h ? { hiddenFromPublishing: true } : {}), values };
  });
  if (flags && k !== flags.length) throw new Error(`flag count mismatch in ${c.name}: ${k} vs ${flags.length}`);
  return { name: c.name, id: c.id, hiddenFromPublishing: c.hidden, defaultMode: c.modes.find(m => m[0] === c.def)[1], modes: c.modes.map(m => m[1]), variables };
});
const out = { source: { fileKey: d.fileKey, file: '--- ODS OneID Foundation', exportedAt: new Date().toISOString().slice(0, 10) }, collections };
fs.mkdirSync('tokens', { recursive: true });
fs.writeFileSync('tokens/figma-variables.json', JSON.stringify(out, null, 2) + '\n');
console.log('collections', collections.length, 'variables', collections.reduce((a, c) => a + c.variables.length, 0));
