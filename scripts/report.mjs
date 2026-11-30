// Combines reports/parity-static.json + reports/parity-runtime.json into reports/parity-report.md
import fs from 'node:fs';
const s = JSON.parse(fs.readFileSync('reports/parity-static.json', 'utf8'));
const r = fs.existsSync('reports/parity-runtime.json') ? JSON.parse(fs.readFileSync('reports/parity-runtime.json', 'utf8')) : null;
const mark = (ok) => (ok ? '✅' : '❌');
const rows = [
  ['A', 'Live Figma fingerprint ⇄ `tokens/figma-variables.json`', !s.problems.A.length, `${s.stats.A?.variables ?? '–'} variables, ${s.stats.A?.collections ?? '–'} collections, per-200-variable FNV hashes`],
  ['B', '`figma-variables.json` ⇄ `src/tokens/tokens.css` (parsed back)', !s.problems.B.length, `${s.stats.B.cssVariables} CSS variables, ${s.stats.B.valuesChecked} variable×mode values (alias target or raw value)`],
  ['C', '`figma-variables.json` ⇄ `src/tokens/tokens.ts`', !s.problems.C.length, `${s.stats.C.publicTokens} public tokens, ${s.stats.C.keyMap}-entry key map, all mode collections`],
  ['D', 'Chrome computed CSS ⇄ Figma mode resolution', r ? r.ok : false, r ? `${r.scenarios} mode scenarios (incl. nested overrides) × ${r.variables} variables = ${r.compared} values, ${r.mismatches} mismatches` : 'not run'],
];
const md = `# ODS token parity report

Generated ${new Date().toISOString()} by \`npm run verify\`.

| | Check | Result | Coverage |
|---|---|---|---|
${rows.map(([k, n, ok, c]) => `| ${k} | ${n} | ${mark(ok)} | ${c} |`).join('\n')}

${['A', 'B', 'C'].map((k) => (s.problems[k].length ? `## Problems [${k}]\n\n${s.problems[k].map((p) => `- ${p}`).join('\n')}\n` : '')).join('')}${r && r.mismatches ? `## Runtime mismatches (sample)\n\n${r.samples.map((x) => `- ${x.scenario} \`${x.key}\`: expected \`${x.expected}\`, got \`${x.computed}\``).join('\n')}\n` : ''}
`;
fs.writeFileSync('reports/parity-report.md', md);
console.log('wrote reports/parity-report.md');
