// Renders reel.html frame by frame and encodes MP4s with FFmpeg, muxing music.wav (or a silent track if it is absent).
// Usage: node reel.mjs [v|f ...]   Output: out/en/video/reel_9x16.mp4 (1080x1920), reel_4x5.mp4 (1080x1350)
// Also writes a contact sheet of 1 frame per second for review: out/en/video/reel_<fmt>_frames.jpg
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import { spawn, execFileSync } from 'child_process';
import path from 'path';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(here, 'out', 'en', 'video');
fs.mkdirSync(outDir, { recursive: true });
const FPS = 30;
const FMTS = { v: { w: 1080, h: 1920, name: 'reel_9x16' }, f: { w: 1080, h: 1350, name: 'reel_4x5' } };
const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(FMTS);

const browser = await chromium.launch();
for (const key of want) {
  const { w, h, name } = FMTS[key];
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.join(here, 'reel.html')).href + `?fmt=${key}`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    const urls = [...document.querySelectorAll('[style*="background-image"]')]
      .map(el => getComputedStyle(el).backgroundImage.match(/url\("?(.*?)"?\)/)?.[1]).filter(Boolean);
    await Promise.all([...urls.map(u => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = u; })),
      ...[...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))]);
  });
  const dur = await page.evaluate(() => window.__DUR);
  const frames = Math.round(dur * FPS);
  const mp4 = path.join(outDir, `${name}.mp4`);
  const music = path.join(here, 'music.wav');   // made by music.py; silent track if it is missing
  const audioIn = fs.existsSync(music) ? ['-i', music] : ['-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000'];
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-',
    ...audioIn,
    '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
  const sheetDir = fs.mkdtempSync(path.join(outDir, '.frames-'));
  for (let i = 0; i < frames; i++) {
    await page.evaluate(t => window.seek(t), i / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % FPS === 15) fs.writeFileSync(path.join(sheetDir, `${String(i).padStart(5, '0')}.jpg`), buf);
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg exit ' + c))));
  const cols = 6, rows = Math.ceil(fs.readdirSync(sheetDir).length / cols);
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-pattern_type', 'glob', '-i', path.join(sheetDir, '*.jpg'),
    '-vf', `scale=270:-1,tile=${cols}x${rows}:padding=6:color=white`, '-frames:v', '1', path.join(outDir, `${name}_frames.jpg`)]);
  fs.rmSync(sheetDir, { recursive: true });
  await page.close();
  console.log(`${name}: ${frames} frames, ${dur}s -> ${path.relative(process.cwd(), mp4)}`);
}
await browser.close();
