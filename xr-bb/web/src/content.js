/** Real copy and URLs. Quiz and lesson facts are loaded from Academy data, not written here. */

export const SITE = 'https://ieshowdown.com';
export const ACADEMY_DATA = 'https://ieshowdown.com/academy/data.json';
export const ACADEMY_ROOT = 'https://ieshowdown.com/academy/';
export const SIM_URL = 'https://ieshowdown.com/sim/';

export const OPENER_DUR = 95.28;

/** Beat sheet from the existing Academy opener (xr/). */
export const BEATS = [
  { t: 0, name: 'The queue' },
  { t: 6.84, name: 'Buried vs. waiting' },
  { t: 14.6, name: 'IE Showdown Academy' },
  { t: 21.173, name: 'Time · Flow · Stuck' },
  { t: 24.76, name: 'Start with time — the stopwatch' },
  { t: 29.36, name: 'Working · Waiting · Extra steps' },
  { t: 32.96, name: 'The spread workstation' },
  { t: 37.04, name: 'Watch the flow' },
  { t: 42.48, name: 'The bottleneck' },
  { t: 48.24, name: 'A bigger pile' },
  { t: 51.28, name: '1 part / minute' },
  { t: 55.44, name: 'The cost math' },
  { t: 61.44, name: 'Small seconds. Real cost.' },
  { t: 63.707, name: 'Measure · Find · Fix · Measure again' },
  { t: 72.24, name: 'The neat station' },
  { t: 77.44, name: 'Start with time' },
  { t: 82.4, name: 'Next: Stopwatch Time Study' },
  { t: 87.12, name: 'End card' },
];

/** Captions are the opener narration, timed to the existing audio. */
export const CUES = [
  [0, 3.4, 'Busy isn’t the same as productive.'],
  [3.4, 6.84, 'The busiest station on the floor is often the one slowing everything down.'],
  [6.84, 11, 'You’ve seen it: one station buried in parts, the next one waiting,'],
  [11, 14.6, 'and everybody working hard while the line still falls behind.'],
  [14.6, 17.6, 'I’m Arturo, and this is IE Showdown Academy.'],
  [17.6, 21.173, 'As an industrial engineer, I don’t just look at machines.'],
  [21.173, 24.76, 'I look at time, flow, and where work gets stuck.'],
  [24.76, 29.36, 'Start with time. Put a stopwatch on one cycle, and the seconds tell a story:'],
  [29.36, 32.96, 'hands working, hands waiting, steps that add nothing.'],
  [32.96, 37.04, 'I’m not timing people to rush them. I’m looking for the waste around them.'],
  [37.04, 42.48, 'Then watch the flow. Parts pile up before a slow station, while the next station sits empty.'],
  [42.48, 46.2, 'That pile is a clue. The slowest step, the bottleneck,'],
  [46.2, 48.24, 'sets the pace for the whole line.'],
  [48.24, 51.28, 'Speed up everything else, and you just build a bigger pile.'],
  [51.28, 55.44, 'And that pace is money. Say a line should make one part a minute.'],
  [55.44, 61.44, 'Add just six seconds at the bottleneck, and across an eight-hour shift, that’s about forty-four parts never made.'],
  [61.44, 63.707, 'Small seconds, real cost.'],
  [63.707, 68.2, 'So my job is simple to say and hard to do: measure honestly, find the bottleneck,'],
  [68.2, 72.24, 'fix the system around the people, then measure again.'],
  [72.24, 77.44, 'A better layout. Work balanced between stations. A standard everyone can follow.'],
  [77.44, 82.4, 'That’s industrial engineering. We start where every fix starts: with time.'],
  [82.4, 87.12, 'Next, in Stopwatch Time Study, I’ll show you how to time a cycle the right way.'],
];

/**
 * Podcast files checked 2026-12-10.
 * Episodes 1–12 have pages but no mp4 (Spotify only). 13–31 are absent.
 * ep01.mp4 and ep1.mp4 return 404. These four return HTTP 200, video/mp4.
 */
export const PODCASTS = [
  {
    n: 35,
    title: 'Closing the Loop: When Quality Inspection Fixes the Process',
    date: 'Dec 4, 2026',
    dur: '9:19',
    src: 'https://ieshowdown.com/podcast/video/ep35.mp4',
  },
  {
    n: 34,
    title: 'The Order of Things',
    date: 'Nov 25, 2026',
    dur: '8:31',
    src: 'https://ieshowdown.com/podcast/video/ep34.mp4',
  },
  {
    n: 33,
    title: "Line Balancing Isn't a One-Time Job Anymore",
    date: 'Nov 21, 2026',
    dur: '8:51',
    src: 'https://ieshowdown.com/podcast/video/ep33.mp4',
  },
  {
    n: 32,
    title: 'Where AI Actually Earns Its Keep',
    date: 'Nov 21, 2026',
    dur: '4:28',
    src: 'https://ieshowdown.com/podcast/video/ep32.mp4',
  },
];

export const SHOP_SHORT = {
  casting: 'Casting',
  stamping: 'Stamping',
  ie: 'IE',
  ai: 'AI',
  biw: 'Body',
  mw: 'Machine',
  ga: 'Assembly',
  tocs: 'TOC',
};

export function beatAt(t) {
  let i = 0;
  for (let k = 0; k < BEATS.length; k++) if (t >= BEATS[k].t) i = k;
  return i;
}

export function cueAt(t) {
  for (let i = 0; i < CUES.length; i++) {
    if (t >= CUES[i][0] && t < CUES[i][1]) return CUES[i][2];
  }
  return '';
}

export function absAsset(src) {
  const u = String(src || '');
  if (/^https?:\/\//.test(u)) return u;
  return ACADEMY_ROOT + u.replace(/^\.?\//, '');
}
