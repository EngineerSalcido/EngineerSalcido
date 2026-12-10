# IE Showdown VR — build 2026.12.10-u9 changes

Status: **files-only. NOT pushed, NOT committed, NOT published.**
From build 2026.12.09-u8, following the 2026-12-09 read-only audit.
First seen: Academy opener in VR, then walkable 3D factory hall
(Quiz, Academy, Podcast, Simulator, 360 Factory). Avatar greeting
host kept at 1.82 m. Existing audio only; no new voice generation.

## Must-fix 1 — Entry flow
- [x] One clear, big Enter VR button on the flat entry; duplicate
      bottom-bar/console Enter VR buttons hidden while flat.
- [x] EXIT VR label only while presenting; after a failed attempt the
      flat page still offers Enter VR.
- [x] All "Muse Library frame" / muse.ai leftover text removed from
      xr/index.html, xr/academy-opener/index.html, xr/castings/index.html
      (grep: 0 hits; also here.now 0, Tesla 0). Plain Quest Browser /
      top-level HTTPS error copy.
- [x] 404 audio path fixed: only correct
      academy-opener/academy-opener-audio.* candidates. No ep35
      preload at load; podcast media loads lazily.
- [x] `?debug` overlay: build, zone, presenting state, draw calls,
      triangles, fps proxy.

## Must-fix 2 — Performance (measured headless, renderer.info)
Draw calls before (u8) → after (u9), target <200 per primary view:
- Opener 1342 → 173 · Lobby/hall 676 → 164 · Quiz 356 → 129
- Academy 394 → 140 · Podcast 397 → 116 · Simulator 157 → 25
- 360 Factory 169 → 24 · Standalone opener 169 · Castings 162
- **<200 PASS in every primary view.**
- Lights 12 → 5 visible (simulator/factory 2). Shadows off.
  Pixel ratio capped at 1. Zone visibility: lobby/other-zone geometry
  hidden when not in that zone. Static merging, sign atlas, instancing.
- Triangles after: opener ~202k, lobby ~100k, quiz ~98k, academy ~98k,
  podcast ~96k, sim ~1k, factory ~2k.
- FPS: headless SwiftShader software-GL proxy only (~0–3 fps) — NOT a
  headset estimate. **Steady 72 fps on Quest 3 is UNVERIFIED** until
  Arturo's headset test (see QUEST-CHECKLIST.md).

## Must-fix 3 — Podcast: only playable episodes
- [x] List is episodes 32–35 only; 1–12 removed from UI. Saved
      episode 12 (or any invalid) migrates gracefully to ep.35.
- [x] URL checks 2026-12-10 (curl HEAD + range), all four:
      ep32/ep33/ep34/ep35 → HTTP 200, video/mp4, Accept-Ranges bytes,
      range request 206, CORS `*`.
      (https://ieshowdown.com/podcast/video/epNN.mp4)

## Must-fix 4 — Text and buttons
- [x] Larger board/list fonts, paging, higher contrast; button hit
      targets ≥ ~0.45 m where feasible. Academy 124 real lessons /
      8 tracks and quiz pool of 124 real questions preserved.
- [x] Desktop + emulated-XR screenshots (17, in screenshots/)
      inspected: entry, opener, hall, quiz, academy, podcast, sim,
      factory, standalone opener, castings — no error overlays.
      Emulated views are simulated FOV, not headset captures.

## Must-fix 5 — Locomotion
- [x] Teleport (including in the Lobby) + smooth movement + snap turn.
- [x] Controllers (rays/select) and hand tracking: pinch select and
      pinch-teleport with arc/target in code; emulated pinch-ray
      teleport test passed headless. Real hand tracking UNVERIFIED.

## Must-fix 6 — Profile README
- [x] README.md: LinkedIn is a `[LinkedIn](…)` text hyperlink; the
      full URL is not visible text. (Retrieved current profile README
      read-only; it already rendered as a hyperlink — content preserved,
      trailing blank lines trimmed.) No email/phone/here.now in README.

## Must-fix 7 — Provenance
- [x] PROVENANCE.md documents hall backdrop + 4 cutouts (avatar +
      3 plants): tool, date, prompt/source where recorded.
      Castings hall backdrop origin: NOT RECORDED / UNVERIFIED.
      Avatar/plant model+seed: not exposed by the tool, NOT RECORDED.

## Also
- Honest labels: "360 FACTORY — BUILT 3D (not a photo)",
  "SIMULATOR — SIMPLIFIED SHIFT".
- Verification: 31/31 headless checks pass, 0 page errors. Console:
  headless XR "no runtimes", sandbox media tunnel failures, 1 invalid
  URL. Academy lesson reached loading headless; full in-headset video
  playback not proven.

## NOT verified without a real Quest 3
Session start/re-entry, stereo fps (72 fps target), controller/hand
pinch feel, comfort, in-headset legibility, Academy video autoplay,
podcast continuity across zones, avatar/plants feel.

## Publication statement
u9 is downloadable files only. Nothing was pushed, committed, or
published; no live page changed. Hosting at a top-level HTTPS address
for the Quest test happens only with Arturo's approval.
