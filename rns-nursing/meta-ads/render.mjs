// Renders every creative in creatives.html to PNG.
// Usage: node render.mjs [id ...]      (no ids = all)
// Output: out/en/<id>_<size>.png  — sq 1080x1080, fd 1080x1350 (4:5), st 1080x1920 (9:16)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(here, 'out', 'en');
fs.mkdirSync(outDir, { recursive: true });

const SIZES = { sq: [1080, 1080], fd: [1080, 1350], st: [1080, 1920] };
const page_url = pathToFileURL(path.join(here, 'creatives.html')).href;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto(page_url);
const ids = process.argv.slice(2).length ? process.argv.slice(2) : await page.evaluate(() => window.__IDS);

const problems = [];
for (const id of ids) {
  for (const [size, [w, h]] of Object.entries(SIZES)) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto(`${page_url}?id=${id}&size=${size}`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      const urls = [...document.querySelectorAll('[style*="background-image"]')]
        .map(el => getComputedStyle(el).backgroundImage.match(/url\("?(.*?)"?\)/)?.[1]).filter(Boolean);
      await Promise.all([...urls.map(u => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = u; })),
        ...[...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))]);
    });
    // Layout checks: stack content taller than the frame, clipped phone number, text running off the edge,
    // and (stories) the CTA sitting in the bottom zone Meta covers with its own UI.
    const issues = await page.evaluate(({ size }) => {
      const out = [];
      const st = document.querySelector('.stack'), sb = st.getBoundingClientRect().bottom;
      for (const c of st.children) {
        if (getComputedStyle(c).position === 'absolute') continue;
        const over = c.getBoundingClientRect().bottom - sb;
        if (over > 1) { out.push(`stack overflow ${Math.round(over)}px`); break; }
      }
      const fill = document.querySelector('.fill');
      if (fill && fill.scrollHeight > fill.clientHeight + 2) out.push(`fill overflow ${fill.scrollHeight - fill.clientHeight}px`);
      const num = document.querySelector('.cta .num b');
      if (num && num.scrollWidth > num.clientWidth + 1) out.push('phone number clipped');
      for (const el of document.querySelectorAll('.stack *')) {
        const r = el.getBoundingClientRect();
        if (r.width && (r.right > 1081 || r.left < -1) && !el.closest('.cta')) { out.push('off-edge ' + (el.className || el.tagName)); break; }
      }
      const cta = document.querySelector('.cta').getBoundingClientRect();
      if (size === 'st' && cta.bottom > 1920 - 290) out.push(`CTA in unsafe zone (bottom ${Math.round(cta.bottom)})`);
      return out;
    }, { size });
    if (issues.length) problems.push(`${id}_${size}: ${issues.join('; ')}`);
    await page.screenshot({ path: path.join(outDir, `${id}_${size}.png`), clip: { x: 0, y: 0, width: w, height: h } });
    process.stdout.write('.');
  }
}
await browser.close();
console.log(`\nrendered ${ids.length * 3} files to ${path.relative(process.cwd(), outDir)}`);
if (problems.length) { console.log('LAYOUT ISSUES:\n' + problems.join('\n')); process.exitCode = 1; }
