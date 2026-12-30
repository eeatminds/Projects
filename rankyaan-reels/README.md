# Rankyaan reels

Text-led 9:16 Instagram reels for Rankyaan, rendered from code.

- `scenes.js` holds each reel's scenes (text, animated visual, timing) and its Instagram caption.
- `template.html` is the player (camera, cuts, text animation); `render.mjs` captures it frame by frame; `music.py` synthesises the music bed.
- Finished videos are in `out/`.

Render one reel (needs Node with Playwright, Python with numpy, and ffmpeg):

```bash
export NODE_PATH=$(npm root -g)
node render.mjs stop-boosting
python3 music.py stop-boosting
ffmpeg -y -i work/stop-boosting.silent.mp4 -i work/stop-boosting.wav -c:v copy -af "loudnorm=I=-16:TP=-1.5:LRA=11" -c:a aac -b:a 192k -shortest out/rankyaan-stop-boosting.mp4
```

`node render.mjs <id> --stills` writes three review frames per scene to `work/`.
