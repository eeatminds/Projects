# Naveen Tiles – tile laying process video

Explainer video built from the "Tile Laying Process Guide" deck: 12 steps in four stages, the six site quality checks, and a closing card. About 2 min 55 s, with voiceover.

- `naveen-tiles-laying-process-16x9.mp4` – landscape (YouTube, showroom screen, WhatsApp)
- `naveen-tiles-laying-process-9x16.mp4` – vertical (Reels, Shorts, Status)

## Rebuilding

`src/web/` is a page that draws any moment of the video (`renderAt(seconds)`); `src/scripts/` turns it into a video.

1. `tts.py <voice>` – voiceover per scene from `script.json` (Kokoro model files go in `tts/`).
2. `timeline.py` – scene timings from the audio, writes `web/timeline.js` and `out/voice.wav`.
3. `render.js <land|port> <frames dir> 30 4` – captures frames with Playwright.
4. Encode the frames with `out/voice.wav` using ffmpeg.

The scripts expect to be run from a folder that holds `scripts/`, `web/`, `tts/` and `out/`.

## Notes

- Photos are the ones in the deck, upscaled 3x. The deck has no slide or photo for step 03, so the video reuses the step 01 photo there and the step 03 wording is drawn from the deck's overview ("Inspect • set out • level").
- `src/web/illus.js` holds drawn animations for each step. They are not used in the current cut.
