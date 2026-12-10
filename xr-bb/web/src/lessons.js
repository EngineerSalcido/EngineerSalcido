import fallback from './data/lessons.json';
import { ACADEMY_DATA, PODCASTS, absAsset } from './content.js';

function normalize(raw) {
  const videos = (raw.videos || []).map((v) => ({
    id: v.id,
    title: v.title,
    shop: v.shop || 'casting',
    duration: Number(v.duration) || 0,
    src: absAsset(v.src),
    summary: v.summary || '',
    formula: v.formula || '',
    quiz: (v.quiz || []).map((q) => ({
      q: q.q,
      o: q.o || [],
      a: q.a,
      why: q.why || '',
      lessonId: v.id,
      lessonTitle: v.title,
      shop: v.shop || 'casting',
    })),
  }));
  const shops = (raw.shops || []).map((s) => ({
    id: s.id,
    name: s.name,
    count: videos.filter((v) => v.shop === s.id).length,
  }));
  const questions = [];
  for (const v of videos) for (const q of v.quiz) questions.push(q);
  return { shops, videos, questions, source: raw.source || 'bundle' };
}

export async function loadLessons() {
  const bundled = normalize({ ...fallback, source: 'bundle' });
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch(ACADEMY_DATA, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return bundled;
    const live = await res.json();
    if (!live || !Array.isArray(live.videos) || live.videos.length < 10) return bundled;
    const data = normalize(live);
    data.source = 'live';
    return data;
  } catch {
    return bundled;
  }
}

/** Drop any episode whose media is not HTTP 200. Keep the verified list if the check cannot run. */
export async function verifyPodcasts(list = PODCASTS) {
  const checks = await Promise.all(list.map(async (ep) => {
    try {
      const res = await fetch(ep.src, { method: 'HEAD' });
      return res.ok;
    } catch {
      return true;
    }
  }));
  const kept = list.filter((_, i) => checks[i]);
  return kept.length ? kept : list.slice();
}
