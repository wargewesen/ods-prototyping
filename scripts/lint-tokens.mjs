// Enforces "components use ONLY the existing ODS variables":
//  ✗ declaring any CSS custom property (--x: …) in component/icon CSS or TSX
//  ✗ referencing a var(--…) that does not exist in src/tokens/tokens.css
//  ✗ hardcoded colours (#hex, rgb(), hsl(), named colours) in component CSS
//  ⚠ hardcoded px lengths (reported; use a token when one exists)
// Usage: node scripts/lint-tokens.mjs [paths…]   (default: src/components src/icons)
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const tokens = new Set([...fs.readFileSync(path.join(ROOT, 'src/tokens/tokens.css'), 'utf8').matchAll(/(--ods-[a-z0-9-]+)\s*:/g)].map((m) => m[1]).filter((n) => !n.startsWith('--ods--') && !n.includes('__')));
const targets = process.argv.slice(2).length ? process.argv.slice(2) : ['src/components', 'src/icons', 'src/flows'];
const files = [];
const walk = (p) => { const s = fs.statSync(p); if (s.isDirectory()) fs.readdirSync(p).forEach((f) => walk(path.join(p, f))); else if (/\.(css|tsx?)$/.test(p) && !/\.demo\.tsx$/.test(p)) files.push(p); };
targets.forEach((t) => fs.existsSync(path.resolve(ROOT, t)) && walk(path.resolve(ROOT, t)));
const errors = []; const warnings = [];
for (const f of files) {
  const rel = path.relative(ROOT, f); const src = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const lines = src.split('\n');
  lines.forEach((line, i) => {
    const at = `${rel}:${i + 1}`;
    for (const m of line.matchAll(/(?<![\w(,-])(--[a-zA-Z0-9_-]+)\s*:/g)) errors.push(`${at} declares custom property ${m[1]} – use an existing --ods-* token instead`);
    for (const m of line.matchAll(/['"`]--[a-zA-Z0-9_-]+['"`]\s*:/g)) errors.push(`${at} sets custom property ${m[0]} via style – not allowed`);
    for (const m of line.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)/g)) if (!tokens.has(m[1])) errors.push(`${at} unknown variable ${m[1]}`);
    if (f.endsWith('.css')) {
      const decl = line.replace(/var\([^)]*\)/g, '');
      // check declaration VALUES only (so `white-space: nowrap` is fine, `color: white` is not)
      const values = [...decl.matchAll(/(?:^|[{;\s])[a-z-]+\s*:\s*([^;{}]*)/g)].map((m) => m[1]);
      const namedHit = values.some((v) => /(?<![\w-])(white|black|red|green|blue|gray|grey|orange|yellow|purple|pink)(?![\w-])/.test(v));
      if (/#[0-9a-fA-F]{3,8}\b|\b(rgba?|hsla?)\(/.test(decl) || namedHit) errors.push(`${at} hardcoded colour: ${line.trim()}`);
      const px = decl.match(/(?<![\w.-])(?!0px)\d+(\.\d+)?px/g); if (px) warnings.push(`${at} hardcoded ${px.join(', ')}`);
    }
  });
}
for (const w of warnings) console.log('⚠ ' + w);
for (const e of errors) console.log('✗ ' + e);
console.log(`${errors.length ? '✗' : '✓'} lint:tokens – ${files.length} files, ${errors.length} errors, ${warnings.length} px warnings (${tokens.size} tokens available)`);
process.exit(errors.length ? 1 : 0);
