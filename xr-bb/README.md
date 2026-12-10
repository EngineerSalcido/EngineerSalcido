# IE Showdown VR (Quest build)

A walkable WebXR hall for the Meta Quest 3 browser. Source is in `web/`. The built page is this folder, so GitHub Pages can serve it at `/EngineerSalcido/xr-bb/` with relative asset paths.

The first view is the Academy opener on a large screen. Play starts the existing opener recording. Turn around and walk through the orange door into the hall: Academy, Podcast, Quiz, Simulator, and an exit to ieshowdown.com.

## Desktop

Right-drag looks around. WASD walks. Q and E snap-turn. Click a panel to use it. Click the floor to teleport. The buttons along the bottom jump to a station. Keys 1–7 do the same.

Enter VR calls the headset session from that button. If the browser has no immersive VR, the page stays in desktop mode.

## Measured on this build

Software WebGL, 1440×900, after the first frames. `renderer.info` with frustum culling, no shadows:

| View | Draw calls | Triangles |
| --- | ---: | ---: |
| Hall, looking down the aisle | 24 | 860 |
| A station panel | 10–11 | about 670 |

Initial download, one font request, avatar included, opener audio and videos not included: about **1.12 MB** (HTML, CSS, JS, Inter Bold, avatar, favicon). The opener mp3 is about 1.9 MB and loads on Play. Lesson and podcast videos stream from ieshowdown.com when a title is chosen.

Lighting is one hemisphere plus one directional light. Shadow maps are off. Quest builds also turn off MSAA and set fixed foveation to 1.

## Develop

```bash
cd xr-bb
npm install
npm run dev
npm run build   # writes index.html and assets/ here
npm test        # Playwright smoke test against the build
```

Run `npm run build` after source changes so the Pages copy stays current.

## Quest 3 test checklist

Use the Quest Browser, not a WebXR app. The site must be HTTPS (GitHub Pages is).

1. Open `/EngineerSalcido/xr-bb/`. The first view is the opener screen, with Play opener and Enter VR visible. Text on the screen is large enough to read without leaning in.
2. Tap **Play opener**. The diagram advances with the narration, and the sound comes from the screen. Pause and play again.
3. Tap **Enter VR** and accept the immersive session. You should be facing the same screen.
4. Point a controller ray at **Play opener** and **Turn to the hall**. The trigger selects. With controllers set down, the hand ray does the same on a pinch.
5. Hold the grip to show the orange floor marker, then release to teleport. The marker only sticks on the walkable floor.
6. Left stick walks. Right stick snap-turns about 45 degrees and waits for the stick to come back to center. Edges darken while you move (comfort vignette). The exit panel can turn that off.
7. With only hands, the pad at the lower left of the view steps and turns. Pinch the floor, away from a panel, to teleport.
8. Turn to the orange door and walk into the hall. Arturo is on the right. The aisle runs to Academy (left), Podcast (right), Quiz, Simulator, and Exit.
9. At Academy, change shop and play a lesson. The video should start only after that selection, from ieshowdown.com. Confirm the title matches the Academy.
10. At Podcast, only episodes 32, 33, 34, and 35 are listed. Play one and confirm picture and sound. Episodes 1–31 are omitted because their mp4 files are missing.
11. At Quiz, answer a round. The question and the explanation after it are from an Academy lesson, and the lesson title is on the panel.
12. Open the simulator and the site exit. Both go to ieshowdown.com (`/sim/` and `/`).
13. Walk the aisle while a video plays and listen for the level dropping as you leave the screen.

## Not checked in a headset

This build was exercised in desktop Chrome (software WebGL) and a Playwright smoke test. A Quest 3 still has to confirm frame rate at 72 or 90 Hz, hand-tracking pinch, whether inline video is allowed after Enter VR, how the comfort vignette feels, and spatial audio in the headset. If a video stays paused after a pinch, press Play opener before Enter VR so the browser unlocks audio in that tap.
