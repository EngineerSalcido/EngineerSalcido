# IE Showdown VR u9 — Quest 3 test checklist

For Arturo, on the Quest 3. Work top to bottom; note the step number
whenever something fails, looks wrong, or feels uncomfortable.

**Before you start:** u9 is files-only right now — nothing has been
pushed or published. This test needs the build placed on a top-level
HTTPS address that you approve first (WebXR only runs on HTTPS). Once
that hosted copy exists, open that address in Quest Browser. Do not
publish anything just to run this test.

Suggested setup: seated or standing in a clear space, controllers in
hand, Wi-Fi on (Academy and Podcast stream from ieshowdown.com).

## 1. Entry — one Enter VR

- [ ] Page loads on the flat Quest Browser screen without an error box.
- [ ] There is one clear **Enter VR** button. Tap it once.
- [ ] You land inside VR (not stuck on a black screen, not kicked back
      to the browser).
- [ ] If entry fails, the message is plain English and tells you what
      to do — note the exact wording.

## 2. Opener first

- [ ] The first thing you see in VR is the Academy opener (conveyor,
      queue/pile story), not the Lobby.
- [ ] Narration audio starts and stays in sync with the captions and
      the conveyor action.
- [ ] Wrist watches (queue/WIP and output) are readable when you raise
      your wrists.
- [ ] The 4 meme posters are visible without turning fully around.

## 3. Skip / Lobby

- [ ] A clear **Skip to Lobby** (or LOBBY door) is findable during the
      opener. Use it.
- [ ] You arrive in the Lobby hall facing the greeting avatar and the
      zone portals.
- [ ] Re-entering the opener later (if offered) still works.

## 4. Moving in the hall

- [ ] **Teleport:** aim at the floor, release/confirm — you land where
      you aimed, facing the same way.
- [ ] **Smooth move:** left thumbstick walks you around the hall;
      you stop at walls/props instead of passing through them.
- [ ] **Snap turn:** right thumbstick turns you in clean steps
      (no smooth spinning).
- [ ] Comfort: no nausea, no judder while moving. Note which movement
      type felt best.

## 5. Controllers and hands

- [ ] Controller rays point where you aim; trigger selects buttons and
      portals.
- [ ] Put the controllers down (or set hand tracking on): pinch to
      select a button.
- [ ] Pinch-teleport: pinch-aim at the floor and confirm — you move
      there.
- [ ] Pick the controllers back up; control returns without a restart.

## 6. Avatar greeting

- [ ] The Arturo avatar faces you as you walk around him (billboard
      turns, feet stay planted, no green fringe around the cutout).
- [ ] His greeting bubble cycles lines and is readable at arm's length
      plus a step back.
- [ ] Approaching/pointing at him triggers a greeting response.

## 7. Each station

Visit every portal, then return with **Back to Lobby** each time:

- [ ] **Quiz:** start a tier, answer 3 questions, score/feedback shows,
      text is readable.
- [ ] **Academy:** open one lesson — the real lesson video plays with
      sound, picture is sharp enough, pause/back works.
- [ ] **Podcast:** episodes **32, 33, 34, and 35** each start playing
      (give each ~10 seconds). No dead episodes are listed.
- [ ] **Simulator:** start a shift, work the stations, trigger/answer
      an andon, finish or exit cleanly.
- [ ] **360 Factory:** enter, look all around, teleport between
      stations, exit cleanly.

## 8. Podcast continuity

- [ ] Start a podcast episode, go Back to Lobby — it keeps playing.
- [ ] Enter another zone (e.g. Quiz) — it keeps playing.
- [ ] Pause/resume from the controller shortcut; volume is sane
      against zone audio (opener narration should not fight it).

## 9. Text readability

- [ ] Lobby signs and portal labels readable from ~3 m.
- [ ] Academy lesson list and Podcast episode list readable without
      leaning in; nothing clipped off the board edges.
- [ ] Buttons big enough to hit first try with the ray.

## 10. Performance and comfort

- [ ] Head turns are smooth everywhere, especially the Lobby (the
      heaviest scene) — no stutter, no double-image shimmer.
- [ ] 10 minutes in: still comfortable, no eye strain from brightness.
- [ ] Note any spot where frame rate visibly drops (which zone, what
      you were looking at).

## 11. Exit

- [ ] The exit control is labeled **EXIT VR** only while you are
      actually in VR.
- [ ] Exiting returns you to the flat page, which now offers
      **Enter VR** again (not EXIT VR).
- [ ] Re-enter once more — second entry works without reloading.

## 12. Debug readout

- [ ] Open the hosted address with `?debug` added at the end.
- [ ] The overlay shows XR session state plus fps / draw calls.
- [ ] Note the fps and draw-call numbers in the Lobby and in one other
      zone — send those numbers back exactly as shown.

## What to report back

1. Any step number that failed, with what you saw instead.
2. The `?debug` fps / draw-call numbers (Lobby + one zone).
3. Movement verdict: teleport vs smooth, snap turn feel, comfort.
4. Readability verdict: smallest text you could comfortably read.
5. Podcast: did 32–35 all play, and did playback survive zone changes?
6. Anything that looked fake, clipped, floating, or out of place —
   zone + where you were standing.
