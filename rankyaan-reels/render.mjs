// Renders one reel from reels.json: node render.mjs <reel-id> [--stills]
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
const reel = JSON.parse(fs.readFileSync(path.join(dir, 'reels.json'), 'utf8'))[id];
if (!reel) throw new Error('unknown reel ' + id);
const FPS = 30;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto('file://' + path.join(dir, 'template.html'));
await page.evaluate(() => document.fonts.ready);
const info = await page.evaluate((s) => window.setup(s), reel.scenes);
fs.mkdirSync(path.join(dir, 'work'), { recursive: true });
fs.writeFileSync(path.join(dir, 'work', id + '.timing.json'), JSON.stringify(info));

if (stills) {
  // One frame near the end of each scene, for review.
  for (let i = 0; i < info.starts.length; i++) {
    const end = i + 1 < info.starts.length ? info.starts[i + 1] : info.total;
    await page.evaluate((t) => window.seek(t), end - 0.35);
    await page.screenshot({ path: path.join(dir, 'work', `${id}-s${i + 1}.jpg`), type: 'jpeg', quality: 80 });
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
