# RNS College of Nursing: Meta ad creatives

Poster-style admission ads and a Reel for the Pan-India Admissions Plan (2027 intake). Everything is built from the college's own photos (`../assets/img/`, from rnsnursingcollege.com) and real students cut out of those photos (`../assets/cutouts/`). No AI-generated people.

- `out/en/`: static ads, English. `<concept>_fd` 1080×1350, `_sq` 1080×1080, `_st` 1080×1920
- `out/en/video/`: `reel_9x16.mp4` and `reel_4x5.mp4` (23.4 s, H.264 + AAC music) plus frame contact sheets
- `music.py` → `music.wav`: original 92.3 BPM instrumental synthesised in Python (numpy/scipy). One bar = 2.6 s = one Reel scene. `reel.mjs` muxes it in
- `out/overview_*.jpg`: review sheets
- `copy-en.md`: ad text per creative, target states, timing, and a pre-launch checklist
- `creatives.html`: static templates. Preview one with `creatives.html?id=bsc&size=fd`
- `reel.html`: Reel timeline. Preview it playing with `reel.html?fmt=v&play=1`
- `render.mjs`: renders all statics (`node render.mjs`, or `node render.mjs bsc neet`). Flags overflow, a clipped phone number and Story CTAs in the unsafe zone
- `reel.mjs`: renders the Reel frame by frame and encodes it with FFmpeg (`node reel.mjs`, or `node reel.mjs v`)

The phone number is the `PHONE` constant at the top of the script in `creatives.html` and `reel.html`.
Cutouts were made with rembg (`u2net_human_seg` / `isnet-general-use`) from crops of `laboratory/lab3`, `lab5`, `lab7` and the alumni testimonial photo.
