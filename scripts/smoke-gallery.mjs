// Visits every component page in the gallery and reports runtime errors,
// failed requests, empty demos and missing icons.
// Usage: node scripts/smoke-gallery.mjs [port]   (starts nothing – run `npx vite --port <port>` first)
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const port = process.argv[2] || '5199';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const demos = [];
const walk = (p) => fs.readdirSync(p, { withFileTypes: true }).forEach((d) => { const f = path.join(p, d.name); if (d.isDirectory()) walk(f); else if (d.name.endsWith('.demo.tsx')) demos.push(f); });
walk(path.join(root, 'src/components'));
const pages = demos.map((f) => ({ file: path.relative(root, f), page: /page:\s*['"]([^'"]+)['"]/.exec(fs.readFileSync(f, 'utf8'))?.[1] })).filter((p) => p.page);

const browser = await chromium.launch({ channel: 'chrome' });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const results = [];
for (const p of pages) {
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(`console: ${m.text().slice(0, 200)}`); if (m.type() === 'warning' && /OdsIcon/.test(m.text())) errors.push(`icon: ${m.text()}`); });
  page.on('requestfailed', (r) => errors.push(`requestfailed: ${r.url()}`));
  page.on('response', (r) => { if (r.status() >= 400 && !r.url().endsWith('/favicon.ico')) errors.push(`http ${r.status()}: ${r.url()}`); });
  await page.goto(`http://localhost:${port}/?view=components&page=${encodeURIComponent(p.page)}`);
  await page.waitForSelector('.gallery-main', { timeout: 15000 }).catch(() => errors.push('gallery did not render'));
  await page.waitForTimeout(400);
  const info = await page.evaluate((name) => {
    const main = document.querySelector('.gallery-main');
    if (!main || main.getAttribute('data-page') !== name) return { wrongPage: main?.getAttribute('data-page') };
    const canvases = [...main.querySelectorAll('.gallery-canvas')];
    return { demos: canvases.length, empty: canvases.filter((c) => c.getBoundingClientRect().height < 30 || !c.children.length).length, nodes: main.querySelectorAll('*').length };
  }, p.page);
  if (info.wrongPage !== undefined) errors.push(`page name mismatch (rendered "${info.wrongPage}")`);
  if (info.empty) errors.push(`${info.empty}/${info.demos} demo canvases look empty`);
  results.push({ ...p, ...info, errors });
  await page.close();
}
await browser.close();
const bad = results.filter((r) => r.errors.length);
for (const r of bad) { console.log(`✗ ${r.page}  (${r.file})`); r.errors.slice(0, 6).forEach((e) => console.log(`    - ${e}`)); }
console.log(`${bad.length ? '✗' : '✓'} smoke: ${results.length} pages, ${bad.length} with problems, ${results.reduce((a, r) => a + (r.demos || 0), 0)} demo blocks`);
fs.mkdirSync(path.join(root, 'reports'), { recursive: true });
fs.writeFileSync(path.join(root, 'reports/gallery-smoke.json'), JSON.stringify(results, null, 2) + '\n');
process.exit(bad.length ? 1 : 0);
