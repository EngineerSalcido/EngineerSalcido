# IE Showdown VR — asset provenance (u12)

U12 is the pile-gate-fix + machines + ceiling + rollout pass on
u11-slice. **No new external assets were generated, downloaded, or
embedded for u12 — no media generator was used, so there are no new
prompts to record.** Everything u12 adds is procedural: canvas paint
composited into the existing belt and station-housing canvases at
build time, and geometry built from materials already in the scene
(scrap hopper, mound core, machine detail, ceiling trusses/duct/
pipes/glow discs/skylights, conduit, bollards). Sections 1–6 below
apply unchanged.

---

# Provenance record through u11-slice

U11 is a spawn-view realism slice on u10e-opener. Its only new
external assets are two original AI-generated factory photographs
(section 6 below; verbatim prompts in
`xr/assets-u11/GENERATION-MANIFEST.md`) and one locally assembled
composite of them. Everything else the slice adds is procedural
canvas work generated in code at build time (floor wear composited
into the existing u10 grime canvas, painted floor markings, denser
dust) or geometry built from materials already in the scene
(bollards, conduit, cable tray). No other assets were added,
removed, or regenerated; sections 1–5 below apply unchanged.

---

# Provenance record through u10e-opener

U10e is a castings-pile pass on u10d-opener, scoped to the pile
before Station 3: the only new assets are five original procedural
die-cast part archetypes and one procedural PBR atlas (colour +
packed ORM + bump) generated in code (see the u10e bullet in
section 5). No external assets were added, removed, or regenerated,
and no media generator was used; everything else below applies
unchanged. (U10d was the rack/pallet/carton texture pass on
u10c-opener, itself the rack-geometry pass on u10b-opener.)

Scope: the image assets embedded in the VR pages, plus the libraries and
media they load. Every entry below states the tool, date, and prompt or
source where a record exists. Where no record was found, the entry says
**NOT RECORDED / UNVERIFIED** — nothing here is reconstructed from memory
or guessed.

Dates are Pacific (America/Los_Angeles) unless marked UTC. File timestamps
are the generation-sidecar / output timestamps recorded at build time.

## 1. Lobby greeting avatar (Arturo cutout)

- **What:** full-body waving-host cutout in the Lobby, 623×1536 WebP,
  shown on a 1.82 m yaw-billboard plane with a text greeting bubble.
  No synthesized voice; the greeting is text only.
- **Tool:** `media.image_gen` (model, version, seed, and settings were
  not exposed by the tool and are NOT RECORDED).
- **When:** generated 2026-12-09 (output timestamp 2026-12-10 02:27 UTC).
- **Source references:** two reference photos of Arturo, supplied by
  Arturo on 2026-12-09, used as identity references for the generation.
  The original photos are **not** included in the VR pages, and no EXIF
  from them is embedded.
- **Prompt (verbatim, as recorded in the build manifest):**

  > The first image supplies the identity of the person shown. The second
  > image supplies the identity of the person shown. You can do it better
  >
  > Context:
  > - This is a full-body virtual avatar asset for the IE Showdown VR Lobby greeting visitors.
  > - Show the entire person standing, facing the camera, smiling and waving with one hand, with both feet visible.
  > - Navy blazer, white open-collar shirt, dark trousers, dark shoes.
  > - Plain solid bright green background only, for clean background removal.
  > - No text, logos, cars, sunglasses, hat, or other people.

  No separate negative prompt; exclusions were in the Context block.
- **Processing:** generated at 1152×2176 on a green background, then
  chroma-keyed, despilled, tight-cropped, resized to 623×1536, and
  encoded as WebP (quality 84) with a local Python/Pillow script.
  Embedded in the page as a data URI; no separate image file is served.
- **Status:** AI-generated likeness of Arturo from his own supplied
  references. Public use of the likeness is Arturo's decision.
- **u10-opener reuse (P2-6):** the same existing avatar WebP is also
  shown on a lit framed monitor/stand at the board's left in the
  Academy opener during the "I'm Arturo" lines (14.6–21.173 s), in
  both opener copies (`xr/index.html` now embeds the asset twice:
  lobby host + opener monitor; `xr/academy-opener/index.html` once).
  No new generation; upper-body crop via texture repeat/offset only.

## 2. Lobby houseplant cutouts — REMOVED in u10-opener

- **What:** three potted-houseplant cutouts (fiddle-leaf fig 427×1024,
  monstera 752×951, snake plant 351×1024, all WebP), placed eight times
  around the Lobby on crossed planes.
- **Tool:** `media.image_gen` (model, version, seed, and settings were
  not exposed by the tool and are NOT RECORDED).
- **When:** generated 2026-12-09 (output timestamp 2026-12-10 03:05 UTC).
- **Source inputs:** none — generated from text only, no reference photo.
- **Prompt (verbatim, as recorded in the build manifest):**

  > Start with the plants
  >
  > Context:
  > - This is a realistic plant asset sheet for the IE Showdown VR Lobby.
  > - Show three separate potted indoor plants side by side with clear space between them: a tall leafy plant, a broad-leaf plant, and an upright snake plant.
  > - Each plant is complete from leaves to pot base, front view, in a matte charcoal planter.
  > - Plain solid bright magenta background only, for clean background removal.
  > - No people, text, logos, furniture, floor, or shadows outside the planters.

  No separate negative prompt; exclusions were in the Context block.
- **Processing:** generated as one 1792×1344 sheet on a magenta
  background, sliced into the three species, chroma-keyed, despilled,
  tight-cropped, resized (height cap 1024), and encoded as WebP
  (quality 82) with a local Python/Pillow script. Embedded in the page
  as data URIs.
- **Status:** AI-generated houseplants. These are not photos of any real
  plant or factory. **Removed in u10-opener (P2-7):** the three cutouts
  and their placement/sway code were deleted from `xr/index.html` and
  replaced at the same 8 placements with generic procedural props
  (bollard-crate, drum, tool-cabinet, pallet-crates) built in code —
  no image generator, prompt, or seed. This section is kept as the
  historical record of the removed assets.

## 3. Castings hall backdrop image

- **What:** a photoreal factory-hall image used as the parallax backdrop
  at both ends of the hall in the Castings scene (and as that page's
  start-screen background). The copy embedded in the local Castings page
  is 1920×1280 WebP; the 2026-12-09 audit measured the deployed copy at
  1919×1279.
- **Tool:** **NOT RECORDED / UNVERIFIED.** No generation manifest,
  prompt, or sidecar for this image was found in the project records
  searched for u9. It looks AI-generated, but that is an appearance
  judgment, not a record.
- **When:** **NOT RECORDED.** The earliest local artifact containing it
  is the Castings page itself (file timestamp 2026-12-06 Pacific /
  2026-12-07 06:06 UTC); that dates the page, not the image.
- **Prompt / source:** **NOT RECORDED / UNVERIFIED.** No prompt, source
  photo, stock license, or generator name is on record. No logos are
  visible in the image as audited.
- **Action needed:** confirm the generator/source and prompt, or replace
  the image with one whose provenance is recorded, before treating this
  asset as cleared.

## 4. Opener film/poster frames

- **What:** the photoreal factory stills and poster frames shown in the
  Academy opener (queue, stopwatch, workstation, bottleneck, and related
  beats), embedded in the opener page.
- **Tool:** `media.generate_image` / `media.generate_video` (model, seed,
  sampler, and settings were not exposed by the tool and are
  NOT RECORDED), per the opener visuals manifest.
- **When:** recorded in the opener visuals manifest; exact per-frame
  generation dates are NOT RECORDED in that manifest.
- **Prompts (verbatim, as recorded in the opener visuals manifest):**
  - Queue still: "Original photorealistic vertical 9:16 factory still,
    dark cinematic industrial setting, warm orange practical light,
    shallow depth of field. Plain unbranded metal parts queued deep in
    open bins before one workstation, the queue filling the foreground
    and receding into shadow. No people, no faces, no logos, no readable
    text or brand marks."
  - Stopwatch still: "Original photorealistic vertical 9:16 factory
    still, dark cinematic industrial setting, warm orange practical
    light, shallow depth of field. An analog stopwatch with a plain
    tick-mark dial and no numerals beside one plain metal part on a
    workbench. No people, no faces, no logos, no readable text or brand
    marks."
  - Workstation still: "Original photorealistic vertical 9:16 factory
    still, dark cinematic industrial setting, warm orange practical
    light. Wide view of an empty workstation with parts bins and plain
    hand tools spread far apart across the bench and floor, wasted
    distance between them. No people, no faces, no logos, no readable
    text or brand marks."
  - Stopwatch/clipboard still: "Original photorealistic vertical 9:16
    factory still, dark cinematic industrial setting, warm orange
    practical light, shallow depth of field. An analog stopwatch with a
    plain tick-mark dial and no numerals beside a clipboard holding a
    blank timing grid of empty lines only, composed in the upper two
    thirds with a darker clear lower third. No people, no faces, no
    logos, no readable text, words, numbers, or brand marks."
  - Two B-roll clips (full rack / empty conveyor; parts advancing and
    queueing) were generated with matching "no people, no faces, no
    logos, no readable text or brand marks" prompts, recorded verbatim
    in the same manifest.
  - One neat-station still was reused from an earlier IE Showdown
    episode asset and warm-graded; its original generation prompt was
    not recorded beyond the file name (**NOT RECORDED**).
- **Processing:** stills upscaled and given a slow push-in; clips
  converted to 1080×1920 / 30 fps, desaturated, audio stripped;
  diagrams and text cards drawn in code (Python/Pillow + FFmpeg), so
  their text and numbers are exact.
- **Status:** AI-generated factory imagery — not real footage, not a
  real plant, no people, no logos. Small part shapes are invented.
- **Opener narration voice:** **UNVERIFIED** in the records searched for
  u9. Confirm whose voice the opener audio uses before publishing.

## 5. Everything else in the scenes

- **three.js r186** — MIT-licensed library, inlined into each page
  (license header present in the bundle). No A-Frame/Babylon.
- **Procedural geometry and canvas textures** — the hall, conveyor,
  benches, racks, portals, boards, signs, and HUD are built in code
  (boxes, planes, and canvas-drawn textures). No third-party models or
  textures.
- **u10-opener procedural additions** — floor/wall/ceiling tiles,
  floor roughness tile, grime/oil overlay, expansion joints, south
  wall, ribbed roller door, pallet-racking silhouettes, high-bay
  fixtures, procedural factory PMREM environment, generic lobby
  props, avatar monitor stand/frame, and the `?debug` panel are all
  code-generated canvas textures and geometry (seeded only by
  `Math.random()` speckle at runtime). No external generator, prompt,
  seed, or license applies.
- **u10c-opener rack system** — perforated-upright, beam-paint,
  carton-kraft, stretch-wrap and pallet-wood canvas textures plus
  all rack/pallet/load geometry are code-generated in the opener
  pages (seeded PRNG speckle/scuffs at runtime). Original generic
  industrial forms; no company shapes, logos, text, external
  generator, prompt, seed, or license applies. Lobby rack detail
  (perforation insets, connectors, clips, spacers, capacity label)
  is instanced boxes in the existing lobby furniture system.
- **u10d-opener rack textures** — seven procedural PBR-ish sets
  generated at load in the opener pages (seeded PRNG + tileable
  value noise): blue upright paint 256x512, orange beam paint
  512x128, galvanised steel 256x256, pallet wood 512x256, carton
  kraft 512x512, stretch wrap 512x512, and a 1024x512 plastic
  atlas (ribbed tote, dark lid, printed label, packing tape). Each
  set is an sRGB colour canvas + packed ORM data canvas
  (R=AO, G=roughness, B=metalness, NoColorSpace) + bump canvas
  (NoColorSpace). Original generic industrial surfaces; labels
  carry clean bars, a barcode and handling arrows only — no
  company shapes, logos, readable fake text, external generator,
  prompt, seed, or license applies.
- **u10e-opener castings pile** — five original procedural
  die-cast aluminium archetypes (flanged housing, ribbed cover,
  toothed ring flange, gusseted L-bracket, ported manifold block)
  built from extruded/lathe/box/cylinder geometry in the opener
  pages, merged per archetype and instanced (360 parts, five draw
  calls), plus one 512px procedural PBR atlas generated at load
  (sRGB colour + packed ORM data + bump, NoColorSpace for data;
  cast / machined / dark-recess / oxidised zones addressed by
  per-component UVs and vertex colours; seeded PRNG speckle, pits,
  brushed machining lines and oxidation blotches). Generic
  industrial forms only — no company or vehicle shapes, logos,
  readable text, external generator, prompt, seed, or license
  applies.
- **Academy lesson videos** — the real lesson MP4s streamed live from
  ieshowdown.com (`https://ieshowdown.com/academy/videos/…`), 124
  lessons. Not copied into the VR pages.
- **Podcast episodes** — the real episode MP4s streamed live from
  ieshowdown.com (`https://ieshowdown.com/podcast/video/epNN.mp4`).
  Only episodes with a playable file there should be listed (see
  CHANGES-u9.md).
- **Lesson/quiz text** — titles, summaries, formulas, and quiz items
  embedded from IE Showdown Academy's own lesson data.

## 6. U11 depth-panel photographs (2026.12.18-u11-slice)

- **What:** two photoreal generic-factory photographs used as framed
  "glazed opening" depth panels on the opener walls (back-wall pair +
  one per side wall), plus `depth-back.jpg`, a 2048×768 composite of
  the two assembled locally with PIL (no new generation). Embedded as
  data URIs in both opener HTML files; sources kept in
  `xr/assets-u11/`.
- **Tool:** `media.image_gen` (model, version, seed, and settings were
  not exposed by the tool and are NOT RECORDED). No negative prompt
  field exists in the tool; none was sent. Text-to-image, no source
  inputs.
- **When:** generated 2026-12-18 (Pacific).
- **Prompts (verbatim):** recorded in
  `xr/assets-u11/GENERATION-MANIFEST.md` (assets `depth-left` and
  `depth-right`).
- **Content checks:** each image was visually inspected before
  embedding — original generic factory only; no Tesla, no real plant
  photos, no logos, no faces, no readable text (only tiny unreadable
  HMI screen graphics in `depth-left`). Raw WebP outputs and the
  tool's JSON sidecars are kept in `xr/assets-u11/` as sources.
- **Downscale:** 1792×1344 WebP → 1024×768 JPEG q72 per photo
  (`depth-left.jpg` 137,111 B; `depth-right.jpg` 142,011 B);
  composite `depth-back.jpg` 278,532 B is the only one embedded.

## Gaps summary

| Asset | Gap |
|---|---|
| Avatar cutout | Model/seed/settings not exposed by the tool (NOT RECORDED) |
| Plant cutouts (removed in u10) | Model/seed/settings not exposed by the tool (NOT RECORDED) |
| Castings hall backdrop | Tool, date, prompt, and source all NOT RECORDED / UNVERIFIED |
| Opener frames | Model/seed/settings NOT RECORDED; one reused still's original prompt NOT RECORDED; per-frame dates NOT RECORDED |
| Opener narration voice | UNVERIFIED |
| U11 depth-panel photos | Model/seed/settings not exposed by the tool (NOT RECORDED); verbatim prompts recorded in `xr/assets-u11/GENERATION-MANIFEST.md` |
