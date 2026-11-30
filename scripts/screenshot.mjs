// Screenshot a component page of the gallery.
// Usage: node scripts/screenshot.mjs <port> "<Page name>" <out.png> [--modes mode=dark,scheme=inverted]
import { chromium } from 'playwright-core';
const [port, pageName, out = '/tmp/ods-shot.png', , modesArg] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.goto(`http://localhost:${port}/?view=components&page=${encodeURIComponent(pageName)}`);
await page.waitForSelector('.gallery-main');
if (modesArg) await page.evaluate((m) => { const el = document.querySelector('.gallery-main'); for (const kv of m.split(',')) { const [k, v] = kv.split('='); el.setAttribute(`data-ods-${k}`, v); } }, modesArg);
await page.waitForTimeout(300);
const main = await page.$('.gallery-main');
await main.screenshot({ path: out });
console.log(`saved ${out}${errors.length ? `\nconsole errors:\n- ${errors.join('\n- ')}` : ''}`);
await browser.close();
