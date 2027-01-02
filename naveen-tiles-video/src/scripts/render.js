const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const [mode, dir, fps0, workers0] = process.argv.slice(2); const fps = +fps0, NW = +workers0; const W = mode === 'land' ? 1920 : 1080, H = mode === 'land' ? 1080 : 1920;
  fs.mkdirSync(dir, { recursive: true }); const b = await chromium.launch();
  const p0 = await b.newPage(); await p0.goto('file://' + path.resolve(__dirname, '../web/index.html')); const total = await p0.evaluate(() => TOTAL); await p0.close();
  const N = Math.ceil(total * fps); let next = 0, errs = 0;
  await Promise.all([...Array(NW)].map(async () => { const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', e => { errs++; console.log('ERR', e.message); });
    await p.goto('file://' + path.resolve(__dirname, '../web/index.html') + '?mode=' + mode); await p.evaluate(() => document.fonts.ready);
    while (next < N) { const i = next++; await p.evaluate(async t => { renderAt(t); await Promise.all([...document.images].map(i => i.decode().catch(() => 0))); }, i / fps); await p.screenshot({ path: `${dir}/f${String(i).padStart(5, '0')}.jpg`, quality: 94 }); } }));
  console.log('frames', N, 'errors', errs); await b.close(); })();
