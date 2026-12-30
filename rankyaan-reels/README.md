# Rankyaan reels

Story-format 9:16 Instagram reels for Rankyaan, rendered from code with a voiceover.

- `scripts.json`: each reel's spoken lines (one per scene) and its Instagram caption.
- `scenes.js`: the animated visual for each scene, in the same order as the lines.
- `template.html`: the player (cuts, captions, text animation).
- `tts.py`: voiceover with the open Kokoro model. `render.mjs`: frame capture. `music.py`: music bed.
- Finished videos are in `out/`.

Render one reel (needs Node with Playwright, ffmpeg, and Python with numpy, soundfile and kokoro-onnx; set `MODEL_DIR` to the folder holding `kokoro-v1.0.onnx` and `voices-v1.0.bin`):

```bash
export NODE_PATH=$(npm root -g)
python3 tts.py reply-first
node render.mjs reply-first
python3 music.py reply-first
ffmpeg -y -i work/reply-first.silent.mp4 -i work/reply-first.vo.wav -i work/reply-first.wav -filter_complex "[1:a]aresample=44100,apad[v];[2:a]volume=0.15[m];[v][m]amix=inputs=2:duration=shortest:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest out/rankyaan-reply-first.mp4
```

`node render.mjs <id> --stills` writes three review frames per scene to `work/`.

The people in the stories (Ravi, Priya, Arjun) and their numbers are examples, not client results.
