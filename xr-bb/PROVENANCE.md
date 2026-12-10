# Provenance

Everything in this folder is either original to this project, reused from the owner's existing `xr/` build in this same repository, or an open-license font. No plant photographs. No third-party 3D scans.

## Original

- Hall, theater, conveyor, AGV, andon lights, columns, and screens are procedural geometry written for this project. No downloaded models.
- Floor, belt, vignette, and panel textures are drawn in canvas at runtime.
- The opener picture is an original diagram film. It follows the beat sheet and captions already in `xr/` and plays the existing opener audio. There is no opener mp4 on ieshowdown.com.

## Reused from this repository

- `web/public/avatar.webp` is the greeting cutout embedded in `xr/index.html` (the build note there calls it a generated likeness from the owner's references, chroma-keyed, with no synthesized voice). Extracted, not regenerated.
- `web/public/audio/academy-opener.mp3` is a copy of `xr/academy-opener/academy-opener-audio.mp3`. Same recording. No new voice and no TTS.

## Font

- Inter Bold, by The Inter Project Authors. SIL Open Font License 1.1. License text: `web/public/fonts/OFL.txt` (copied to `fonts/OFL.txt` in the build). Source: https://github.com/rsms/inter

## Code

- three.js 0.170.0, MIT. https://github.com/mrdoob/three.js
- Vite 6, MIT.
- Playwright, Apache-2.0, dev dependency only. Not shipped to the page.

## Live content (not bundled as media)

- Academy lessons, summaries, formulas, and quiz items are loaded from https://ieshowdown.com/academy/data.json. A slim copy of that catalog is saved in `web/src/data/lessons.json` so the page still has the real questions if the fetch fails.
- Lesson videos stream from `https://ieshowdown.com/academy/` plus the `src` in that catalog. They are not stored here.
- Podcast videos that returned HTTP 200 on 10 Dec 2026: episodes 32, 33, 34, and 35 at `https://ieshowdown.com/podcast/video/epNN.mp4`. Episodes 1–12 have pages and Spotify links but no mp4. Episodes 13–31 are not published. `ep01.mp4` and `ep1.mp4` return 404.
- Simulator: https://ieshowdown.com/sim/
- Site home: https://ieshowdown.com/
