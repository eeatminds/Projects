# Rankyaan reels

Text-led 9:16 Instagram reels for Rankyaan, rendered from code.

- `reels.json` holds each reel's scenes (on-screen sentences, timings) and its Instagram caption.
- `template.html` is the animation; `render.mjs` captures it frame by frame; `music.py` synthesises the music bed.
- Finished videos are in `out/`.

Render one reel (needs Node with Playwright, Python with numpy, and ffmpeg):

```bash
export NODE_PATH=$(npm root -g)
node render.mjs tasa-106-leads
python3 music.py tasa-106-leads
ffmpeg -y -i work/tasa-106-leads.silent.mp4 -i work/tasa-106-leads.wav -c:v copy -af "loudnorm=I=-16:TP=-1.5:LRA=11" -c:a aac -b:a 192k -shortest out/rankyaan-tasa-106-leads.mp4
```

`node render.mjs <id> --stills` writes one review frame per scene to `work/`.
