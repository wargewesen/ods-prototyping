// Reassembles the chunked Figma export into .figma-snapshot/variables.compact.json.
// Inputs: .figma-snapshot/chunks/*.json (one use_figma result each), or any
// files passed as arguments (JSON results or a Claude Code transcript .jsonl).
import fs from 'node:fs';
import path from 'node:path';
import LZ from 'lz-string';
const files = process.argv.slice(2).length ? process.argv.slice(2)
  : fs.readdirSync('.figma-snapshot/chunks').map((f) => path.join('.figma-snapshot/chunks', f));
const chunks = {};
const take = (s) => { try { const o = JSON.parse(s); if (o && o.ODSCHUNK !== undefined && o.data) chunks[o.ODSCHUNK] = o; } catch {} };
const walk = (v) => { if (typeof v === 'string') { if (v.startsWith('{"ODSCHUNK"')) take(v); } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  if (f.endsWith('.jsonl')) { for (const line of text.split('\n')) if (line.includes('ODSCHUNK')) { try { walk(JSON.parse(line)); } catch {} } }
  else take(text.trim());
}
const ks = Object.keys(chunks).map(Number).sort((a, b) => a - b);
if (!ks.length) throw new Error('no chunks found');
const { chunks: n, len } = chunks[ks[0]];
if (ks.length !== n || ks.some((k, i) => k !== i)) throw new Error(`expected chunks 0..${n - 1}, got ${ks}`);
const payload = ks.map((k) => chunks[k].data).join('');
if (payload.length !== len) throw new Error(`length ${payload.length} ≠ ${len}`);
const json = LZ.decompressFromBase64(payload); const d = JSON.parse(json);
fs.writeFileSync('.figma-snapshot/variables.compact.json', JSON.stringify(d));
if (d.format === 2 && fs.existsSync('.figma-snapshot/alias-flags.json')) fs.rmSync('.figma-snapshot/alias-flags.json'); // not needed for format 2
console.log(`assembled ${n} chunks → ${d.collections.length} collections, ${d.ids.length} variables`);
