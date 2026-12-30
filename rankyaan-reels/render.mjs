// Renders one reel (visuals in scenes.js, spoken lines in scripts.json; run tts.py first): node render.mjs <reel-id> [--stills]
// Frames are captured deterministically (seek(t) per frame) and piped to ffmpeg.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); // resolved through NODE_PATH when installed globally
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const id = process.argv[2];
const stills = process.argv.includes('--stills');
const FPS = 30;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto('file://' + path.join(dir, 'template.html'));
await page.evaluate(() => document.fonts.ready);
page.on('pageerror', (e) => console.error('PAGE ERROR', e.message));
const lines = JSON.parse(fs.readFileSync(path.join(dir, 'scripts.json'), 'utf8'))[id].lines.map((l) => (typeof l === 'string' ? l : l.text));
const timing = JSON.parse(fs.readFileSync(path.join(dir, 'work', id + '.vo.json'), 'utf8')); // from tts.py
const info = await page.evaluate(([i, l, t]) => window.setup(i, l, t), [id, lines, timing]);
fs.mkdirSync(path.join(dir, 'work'), { recursive: true });
fs.writeFileSync(path.join(dir, 'work', id + '.timing.json'), JSON.stringify(info));

if (stills) {
  // Three frames per scene (early, middle, late), for review.
  for (let i = 0; i < info.starts.length; i++) {
    const end = i + 1 < info.starts.length ? info.starts[i + 1] : info.total;
    for (const [k, f] of [0.3, 0.62, 0.93].entries()) {
      await page.evaluate((t) => window.seek(t), info.starts[i] + (end - info.starts[i]) * f);
      await page.screenshot({ path: path.join(dir, 'work', `${id}-s${String(i + 1).padStart(2, '0')}${'abc'[k]}.jpg`), type: 'jpeg', quality: 80 });
    }
  }
} else {
  const silent = path.join(dir, 'work', id + '.silent.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), silent], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.round(info.total * FPS);
  for (let f = 0; f < n; f++) {
    await page.evaluate((t) => window.seek(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
}
await browser.close();
console.log('RESULT: ' + JSON.stringify({ status: 'succeeded', id, total: info.total, stills }));
