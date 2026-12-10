import * as THREE from 'three';
import { COL, FONT, roundRect, wrapText, makePanel, paint } from './gfx.js';
import {
  BEATS, OPENER_DUR, PODCASTS, SHOP_SHORT, SITE, SIM_URL,
  beatAt, cueAt,
} from './content.js';

const PAGE = 3;

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function addBtn(buttons, id, x, y, w, h, W, H) {
  buttons.push({ id, u: x / W, v: y / H, w: w / W, h: h / H });
}

function button(ctx, buttons, id, x, y, w, h, label, W, H, hot, opts = {}) {
  addBtn(buttons, id, x, y, w, h, W, H);
  const on = hot === id;
  ctx.fillStyle = opts.fill || (on ? '#FF6E14' : '#222830');
  ctx.strokeStyle = on ? '#FFD2B0' : '#FF6E14';
  ctx.lineWidth = on ? 8 : 5;
  roundRect(ctx, x, y, w, h, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = opts.ink || (on ? '#1A0E05' : COL.ink);
  ctx.font = `700 ${opts.size || 42}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lines = wrapText(ctx, label, w - 28);
  const lh = (opts.size || 42) * 1.15;
  const top = y + h / 2 - ((lines.length - 1) * lh) / 2;
  lines.slice(0, 2).forEach((line, i) => ctx.fillText(line, x + w / 2, top + i * lh));
}

export function buildScreens(bus) {
  const { scene } = bus;
  const base = import.meta.env.BASE_URL;
  const hot = () => bus.hoverId || '';

  const opener = makePanel(1600, 900, 4.05, 2.278);
  opener.position.set(0, 1.84, 16.42);
  opener.rotation.y = Math.PI;
  scene.add(opener);
  bus.interactives.push(opener);

  const sign = makePanel(2048, 256, 5.6, 0.7);
  sign.position.set(0, 2.85, 6.35);
  scene.add(sign);

  const bubble = makePanel(1024, 280, 1.7, 0.46);
  bubble.position.set(0, 2.12, 0);
  bus.world.host.children[1].add(bubble);

  function stationGroup(x, z, ry) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
    return g;
  }
  const academyG = stationGroup(-9.75, -2, Math.PI / 2);
  const podcastG = stationGroup(9.75, -2, -Math.PI / 2);
  const quizG = stationGroup(-5.2, -12.7, 0);
  const simG = stationGroup(5.2, -12.7, 0);
  const exitG = stationGroup(0, -14.9, 0);

  const aScreen = makePanel(720, 1280, 1.48, 2.63);
  aScreen.position.set(-1.22, 1.78, 0);
  academyG.add(aScreen);
  const aList = makePanel(1200, 1500, 2.45, 3.06);
  aList.position.set(1.14, 1.72, 0);
  academyG.add(aList);

  const pScreen = makePanel(720, 1280, 1.48, 2.63);
  pScreen.position.set(-1.22, 1.78, 0);
  podcastG.add(pScreen);
  const pList = makePanel(1200, 1400, 2.4, 2.8);
  pList.position.set(1.14, 1.68, 0);
  podcastG.add(pList);

  const quiz = makePanel(1600, 1500, 3.35, 3.14);
  quiz.position.set(0, 1.72, 0);
  quizG.add(quiz);
  const sim = makePanel(1500, 1100, 3.25, 2.38);
  sim.position.set(0, 1.6, 0);
  simG.add(sim);
  const exit = makePanel(1500, 1000, 3.3, 2.2);
  exit.position.set(0, 1.62, 0);
  exitG.add(exit);

  for (const mesh of [aList, pList, quiz, sim, exit]) bus.interactives.push(mesh);
  // Portrait screens also accept a click as play/pause once media is on them.
  for (const mesh of [aScreen, pScreen]) bus.interactives.push(mesh);

  const video = document.createElement('video');
  video.crossOrigin = 'anonymous';
  video.playsInline = true;
  video.setAttribute('playsinline', '');
  video.preload = 'none';
  const videoTex = new THREE.VideoTexture(video);
  videoTex.colorSpace = THREE.SRGBColorSpace;
  videoTex.minFilter = THREE.LinearFilter;
  videoTex.magFilter = THREE.LinearFilter;

  const openerEl = document.createElement('audio');
  openerEl.preload = 'none';
  openerEl.crossOrigin = 'anonymous';

  let openerSound = null;
  let videoSound = null;
  let openerReady = false;
  let mediaMesh = null;

  const ui = {
    lessons: null,
    shopIds: ['casting', 'stamping', 'ie', 'ai', 'biw', 'mw', 'ga', 'tocs'],
    shopIndex: 0,
    page: 0,
    currentLesson: null,
    episodes: PODCASTS.slice(),
    currentEp: null,
    quiz: null,
    bubbleLine: 0,
    playing: '',
  };

  function audioGraph() {
    if (bus.listener) return;
    bus.listener = new THREE.AudioListener();
    bus.camera.add(bus.listener);
    openerSound = new THREE.PositionalAudio(bus.listener);
    openerSound.setRefDistance(2.5);
    openerSound.setRolloffFactor(0.85);
    videoSound = new THREE.PositionalAudio(bus.listener);
    videoSound.setRefDistance(1.7);
    videoSound.setRolloffFactor(1);
    try { videoSound.setMediaElementSource(video); } catch { videoSound = null; }
  }

  function unlock() {
    audioGraph();
    const ctx = bus.listener.context;
    if (ctx.state !== 'running') ctx.resume();
  }

  function attach(sound, mesh) {
    if (!sound || !mesh) return;
    if (sound.parent) sound.parent.remove(sound);
    mesh.add(sound);
  }

  function playOpener() {
    unlock();
    if (!openerReady) {
      openerEl.src = `${base}audio/academy-opener.mp3`;
      try {
        openerSound.setMediaElementSource(openerEl);
        openerSound.setVolume(0.95);
      } catch { /* element output remains */ }
      attach(openerSound, opener);
      openerReady = true;
    }
    video.pause();
    ui.playing = 'opener';
    mediaMesh = opener;
    const p = openerEl.play();
    if (p && p.catch) p.catch(() => bus.setStatus('Tap Play opener again if the audio stays blocked.'));
    bus.setStatus('Academy opener');
    mark('opener');
  }

  function pauseOpener() {
    openerEl.pause();
    if (ui.playing === 'opener') ui.playing = '';
    mark('opener');
  }

  function showIdle(mesh, draw) {
    if (mesh.material.map !== mesh.userData.tex) {
      mesh.material.map = mesh.userData.tex;
      mesh.material.needsUpdate = true;
    }
    draw(mesh.userData.ctx, mesh.userData.canvas.width, mesh.userData.canvas.height);
    paint(mesh);
  }

  function playUrl(mesh, url, label) {
    unlock();
    openerEl.pause();
    video.pause();
    video.src = url;
    video.load();
    if (mesh.material.map !== videoTex) {
      mesh.material.map = videoTex;
      mesh.material.needsUpdate = true;
    }
    attach(videoSound, mesh);
    mediaMesh = mesh;
    const p = video.play();
    if (p && p.catch) p.catch(() => bus.setStatus('If the picture stays paused, press Play opener before Enter VR, then try again.'));
    bus.setStatus(label);
  }

  function lessonsInShop() {
    if (!ui.lessons) return [];
    const id = ui.shopIds[ui.shopIndex] || 'casting';
    return ui.lessons.videos.filter((v) => v.shop === id);
  }

  function newQuiz() {
    const pool = ui.lessons ? ui.lessons.questions.filter((q) => q.o && q.o.length >= 2 && Number.isInteger(q.a)) : [];
    const items = shuffle(pool).slice(0, 5);
    ui.quiz = { items, index: 0, picked: null, score: 0, done: items.length === 0 };
    mark('quiz');
  }

  const dirty = {
    opener: true, sign: true, bubble: true, academy: true, aScreen: true,
    podcast: true, pScreen: true, quiz: true, sim: true, exit: true,
  };
  function mark(name) { dirty[name] = true; }

  function drawOpener() {
    const ctx = opener.userData.ctx;
    const W = 1600;
    const H = 900;
    const t = openerEl.currentTime || 0;
    const beat = BEATS[beatAt(t)];
    const cue = openerEl.paused && !openerEl.currentTime
      ? 'The Academy opener plays here. Then turn around and walk into the hall.'
      : (cueAt(t) || 'Walk into the hall when you are ready.');
    const buttons = [];
    ctx.fillStyle = '#101318';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = COL.orange;
    ctx.fillRect(0, 0, W, 14);
    ctx.fillStyle = COL.ink;
    ctx.font = `700 28px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('IE SHOWDOWN ACADEMY', 48, 36);
    ctx.textAlign = 'right';
    ctx.fillStyle = COL.mut;
    const clock = `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    ctx.fillText(ui.playing === 'opener' && !openerEl.paused ? clock : 'OPENER', W - 48, 36);

    // Diagram card
    ctx.fillStyle = '#171B21';
    roundRect(ctx, 40, 100, 760, 560, 24);
    ctx.fill();
    drawDiagram(ctx, 40, 100, 760, 560, beatAt(t), t);

    ctx.textAlign = 'left';
    ctx.fillStyle = COL.orange;
    ctx.font = `700 26px ${FONT}`;
    ctx.fillText((beat && beat.name || 'THE OPENER').toUpperCase(), 840, 120);
    ctx.fillStyle = COL.ink;
    ctx.font = `700 48px ${FONT}`;
    const lines = wrapText(ctx, cue, 700);
    lines.slice(0, 6).forEach((line, i) => ctx.fillText(line, 840, 180 + i * 62));

    const prog = Math.max(0, Math.min(1, t / OPENER_DUR));
    ctx.fillStyle = '#2A3038';
    roundRect(ctx, 48, 690, W - 96, 14, 7);
    ctx.fill();
    ctx.fillStyle = COL.orange;
    roundRect(ctx, 48, 690, Math.max(14, (W - 96) * prog), 14, 7);
    ctx.fill();

    const playLabel = openerEl.paused ? 'PLAY OPENER' : 'PAUSE';
    button(ctx, buttons, 'play', 48, 730, 740, 130, playLabel, W, H, hot(), { size: 40 });
    button(ctx, buttons, 'hall', 812, 730, 740, 130, 'TURN TO THE HALL', W, H, hot(), { size: 36 });
    opener.userData.buttons = buttons;
    paint(opener);
  }

  function drawDiagram(ctx, x, y, w, h, bi) {
    const cx = x + w / 2;
    const cy = y + h / 2 + 10;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = COL.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const station = (sx, label, pile, accent) => {
      ctx.fillStyle = accent ? COL.orange : '#2C333C';
      roundRect(ctx, sx, 250, 150, 120, 12);
      ctx.fill();
      ctx.fillStyle = accent ? '#1A0E05' : COL.ink;
      ctx.font = `700 22px ${FONT}`;
      ctx.fillText(label, sx + 75, 310);
      ctx.fillStyle = accent ? '#C45100' : '#8A5A32';
      for (let i = 0; i < pile; i++) ctx.fillRect(sx + 28 + (i % 3) * 34, 200 - Math.floor(i / 3) * 28, 28, 22);
    };
    if (bi <= 1) {
      station(70, 'IN', 2, false);
      station(305, 'SLOW', 6, true);
      station(540, 'NEXT', 0, false);
      ctx.fillStyle = COL.yellow;
      ctx.fillRect(220, 300, 80, 8);
      ctx.fillRect(455, 300, 80, 8);
    } else if (bi === 2) {
      ctx.fillStyle = COL.orange;
      ctx.font = `700 42px ${FONT}`;
      ctx.fillText('IE SHOWDOWN', w / 2, h / 2 - 20);
      ctx.fillStyle = COL.ink;
      ctx.font = `700 28px ${FONT}`;
      ctx.fillText('ACADEMY', w / 2, h / 2 + 36);
    } else if (bi <= 6) {
      ctx.strokeStyle = COL.orange;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(w / 2, 250, 90, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = COL.ink;
      ctx.font = `700 32px ${FONT}`;
      ctx.fillText('TIME', w / 2, 250);
      const buckets = [['WORKING', '#3DDC97'], ['WAITING', '#E6C15A'], ['EXTRA', '#FF6E14']];
      buckets.forEach((b, i) => {
        ctx.fillStyle = b[1];
        roundRect(ctx, 80 + i * 220, 400, 190, 70, 12);
        ctx.fill();
        ctx.fillStyle = '#1A0E05';
        ctx.font = `700 22px ${FONT}`;
        ctx.fillText(b[0], 175 + i * 220, 435);
      });
    } else if (bi <= 9) {
      station(70, 'FAST', 1, false);
      station(305, 'BOTTLENECK', 7, true);
      station(540, 'EMPTY', 0, false);
      ctx.fillStyle = COL.mut;
      ctx.font = `700 22px ${FONT}`;
      ctx.fillText('The pile sits in front of the slow step.', w / 2, 470);
    } else if (bi <= 12) {
      ctx.fillStyle = COL.ink;
      ctx.font = `700 64px ${FONT}`;
      ctx.fillText('1 / min', w / 2, 220);
      ctx.fillStyle = COL.orange;
      ctx.font = `700 36px ${FONT}`;
      ctx.fillText('+ 6 seconds', w / 2, 310);
      ctx.fillStyle = COL.ink;
      ctx.font = `700 32px ${FONT}`;
      ctx.fillText('about 44 parts', w / 2, 400);
      ctx.fillStyle = COL.mut;
      ctx.font = `700 22px ${FONT}`;
      ctx.fillText('never made in an eight-hour shift', w / 2, 450);
    } else if (bi === 13) {
      ['MEASURE', 'FIND', 'FIX', 'AGAIN'].forEach((label, i) => {
        ctx.fillStyle = i === 2 ? COL.orange : '#2C333C';
        roundRect(ctx, 50 + i * 175, 240, 155, 90, 12);
        ctx.fill();
        ctx.fillStyle = i === 2 ? '#1A0E05' : COL.ink;
        ctx.font = `700 22px ${FONT}`;
        ctx.fillText(label, 127 + i * 175, 285);
      });
    } else if (bi < 17) {
      station(120, 'SPREAD', 4, false);
      station(430, 'NEAT', 1, true);
      ctx.fillStyle = COL.mut;
      ctx.font = `700 24px ${FONT}`;
      ctx.fillText('Same work. Less walking. A standard.', w / 2, 470);
    } else {
      ctx.fillStyle = COL.orange;
      ctx.font = `700 48px ${FONT}`;
      ctx.fillText('ENTER THE HALL', w / 2, h / 2 - 10);
      ctx.fillStyle = COL.ink;
      ctx.font = `700 24px ${FONT}`;
      ctx.fillText('The door is behind you.', w / 2, h / 2 + 50);
    }
    ctx.restore();
    // silence unused
    void cx; void cy;
  }

  function drawSign() {
    const ctx = sign.userData.ctx;
    const W = 2048;
    const H = 256;
    ctx.fillStyle = '#14181E';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = COL.orange;
    ctx.fillRect(0, 0, W, 12);
    ctx.fillStyle = COL.ink;
    ctx.font = `700 72px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ACADEMY    ·    PODCAST    ·    QUIZ    ·    SIMULATOR', W / 2, H / 2 + 6);
    paint(sign);
  }

  const BUBBLES = [
    'Arturo. Welcome to the hall.',
    'Academy is on your left. Podcast is on your right.',
    'The quiz uses the Academy’s own questions.',
    'The simulator opens the real line balancer.',
  ];
  function drawBubble() {
    const ctx = bubble.userData.ctx;
    const W = 1024;
    const H = 280;
    ctx.fillStyle = '#14181E';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = COL.orange;
    ctx.lineWidth = 10;
    roundRect(ctx, 8, 8, W - 16, H - 16, 28);
    ctx.stroke();
    ctx.fillStyle = COL.orange;
    ctx.font = `700 28px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('ARTURO', 40, 36);
    ctx.fillStyle = COL.ink;
    ctx.font = `700 40px ${FONT}`;
    const lines = wrapText(ctx, BUBBLES[ui.bubbleLine % BUBBLES.length], W - 80);
    lines.slice(0, 3).forEach((line, i) => ctx.fillText(line, 40, 90 + i * 52));
    paint(bubble);
  }

  function drawAcademyScreen() {
    const lesson = ui.currentLesson;
    if (ui.playing.startsWith('lesson:') && lesson) return;
    showIdle(aScreen, (ctx, W, H) => {
      ctx.fillStyle = '#101318';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = COL.orange;
      ctx.fillRect(0, 0, W, 16);
      ctx.fillStyle = COL.ink;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.font = `700 42px ${FONT}`;
      const title = lesson ? lesson.title : 'Pick a lesson';
      wrapText(ctx, title, W - 64).slice(0, 4).forEach((line, i) => ctx.fillText(line, 32, 48 + i * 52));
      ctx.fillStyle = COL.yellow;
      ctx.font = `700 28px ${FONT}`;
      const formula = lesson && lesson.formula ? lesson.formula : '124 lessons from Shop Floor Academy';
      wrapText(ctx, formula, W - 64).slice(0, 5).forEach((line, i) => ctx.fillText(line, 32, 320 + i * 40));
      ctx.fillStyle = COL.mut;
      ctx.font = `700 26px ${FONT}`;
      const sum = lesson ? lesson.summary : 'Videos stream from ieshowdown.com when you choose one. They are not downloaded up front.';
      wrapText(ctx, sum, W - 64).slice(0, 8).forEach((line, i) => ctx.fillText(line, 32, 560 + i * 38));
    });
  }

  function drawAcademyList() {
    const ctx = aList.userData.ctx;
    const W = 1200;
    const H = 1500;
    const buttons = [];
    ctx.fillStyle = '#14181E';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = COL.orange;
    ctx.fillRect(0, 0, W, 12);
    ctx.fillStyle = COL.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = `700 64px ${FONT}`;
    ctx.fillText('ACADEMY', 40, 36);
    const shopId = ui.shopIds[ui.shopIndex] || 'casting';
    const shopFull = (ui.lessons && ui.lessons.shops.find((s) => s.id === shopId)?.name) || SHOP_SHORT[shopId] || shopId;
    const shopName = SHOP_SHORT[shopId] || shopFull;
    const count = ui.lessons ? ui.lessons.videos.length : '…';
    const source = ui.lessons && ui.lessons.source === 'live' ? 'live from ieshowdown.com' : 'saved Academy catalog';
    ctx.fillStyle = COL.mut;
    ctx.font = `700 28px ${FONT}`;
    ctx.fillText(`${count} lessons · ${source}`, 40, 112);
    button(ctx, buttons, 'shop-prev', 40, 170, 180, 140, '‹', W, H, hot(), { size: 64 });
    button(ctx, buttons, 'shop-next', W - 220, 170, 180, 140, '›', W, H, hot(), { size: 64 });
    ctx.fillStyle = COL.ink;
    ctx.font = `700 42px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(shopName.toUpperCase(), W / 2, 240);

    const rows = lessonsInShop();
    const pages = Math.max(1, Math.ceil(rows.length / PAGE));
    if (ui.page >= pages) ui.page = 0;
    const slice = rows.slice(ui.page * PAGE, ui.page * PAGE + PAGE);
    slice.forEach((lesson, i) => {
      const y = 350 + i * 290;
      const mins = `${Math.floor(lesson.duration / 60)}:${String(Math.round(lesson.duration % 60)).padStart(2, '0')}`;
      const label = `${lesson.title}   ${mins}`;
      const fill = ui.currentLesson && ui.currentLesson.id === lesson.id ? '#3A2418' : '#222830';
      button(ctx, buttons, `lesson:${lesson.id}`, 40, y, W - 80, 260, label, W, H, hot(), { size: 36, fill });
    });
    if (!slice.length) {
      ctx.fillStyle = COL.mut;
      ctx.font = `700 32px ${FONT}`;
      ctx.fillText('Lessons are still loading.', W / 2, 700);
    }
    button(ctx, buttons, 'page-prev', 40, 1260, 540, 180, 'PREVIOUS', W, H, hot(), { size: 36 });
    button(ctx, buttons, 'page-next', 620, 1260, 540, 180, `NEXT  ${ui.page + 1}/${pages}`, W, H, hot(), { size: 36 });
    aList.userData.buttons = buttons;
    paint(aList);
  }

  function drawPodcastScreen() {
    const ep = ui.currentEp;
    if (ui.playing.startsWith('ep:') && ep) return;
    showIdle(pScreen, (ctx, W, H) => {
      ctx.fillStyle = '#101318';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = COL.orange;
      ctx.fillRect(0, 0, W, 16);
      ctx.fillStyle = COL.ink;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.font = `700 36px ${FONT}`;
      const title = ep ? `Episode ${ep.n}` : 'IE Showdown Podcast';
      wrapText(ctx, title, W - 64).forEach((line, i) => ctx.fillText(line, 32, 48 + i * 48));
      ctx.font = `700 32px ${FONT}`;
      const body = ep ? ep.title : 'Only episodes whose video file returns HTTP 200 are listed.';
      wrapText(ctx, body, W - 64).slice(0, 8).forEach((line, i) => ctx.fillText(line, 32, 220 + i * 46));
      ctx.fillStyle = COL.mut;
      ctx.font = `700 26px ${FONT}`;
      const note = ep ? `${ep.date} · ${ep.dur}` : 'Episodes 1–31 have no working mp4 on ieshowdown.com.';
      wrapText(ctx, note, W - 64).forEach((line, i) => ctx.fillText(line, 32, 700 + i * 40));
    });
  }

  function drawPodcastList() {
    const ctx = pList.userData.ctx;
    const W = 1200;
    const H = 1400;
    const buttons = [];
    ctx.fillStyle = '#14181E';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = COL.orange;
    ctx.fillRect(0, 0, W, 12);
    ctx.fillStyle = COL.ink;
    ctx.font = `700 60px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('PODCAST', 40, 36);
    ctx.fillStyle = COL.mut;
    ctx.font = `700 26px ${FONT}`;
    ctx.fillText(`${ui.episodes.length} episodes with a video that loads`, 40, 112);
    ui.episodes.forEach((ep, i) => {
      const y = 180 + i * 290;
      const fill = ui.currentEp && ui.currentEp.n === ep.n ? '#3A2418' : '#222830';
      // button() wraps spaces, not newlines — pass one string
      button(ctx, buttons, `ep:${ep.n}`, 40, y, W - 80, 260, `Ep ${ep.n} · ${ep.dur} — ${ep.title}`, W, H, hot(), { size: 32, fill });
    });
    pList.userData.buttons = buttons;
    paint(pList);
  }

  function drawQuiz() {
    const ctx = quiz.userData.ctx;
    const W = 1600;
    const H = 1500;
    const buttons = [];
    ctx.fillStyle = '#14181E';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = COL.orange;
    ctx.fillRect(0, 0, W, 12);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = COL.ink;
    ctx.font = `700 54px ${FONT}`;
    ctx.fillText('QUIZ', 40, 36);
    const round = ui.quiz;
    if (!round || !round.items.length) {
      ctx.fillStyle = COL.mut;
      ctx.font = `700 36px ${FONT}`;
      const note = ui.lessons ? 'This catalog has no questions yet.' : 'Loading questions from the Academy…';
      wrapText(ctx, note, W - 80).forEach((line, i) => ctx.fillText(line, 40, 180 + i * 48));
      quiz.userData.buttons = buttons;
      paint(quiz);
      return;
    }
    if (round.index >= round.items.length) {
      ctx.font = `700 64px ${FONT}`;
      ctx.fillText(`${round.score} of ${round.items.length}`, 40, 180);
      ctx.fillStyle = COL.mut;
      ctx.font = `700 32px ${FONT}`;
      wrapText(ctx, 'Same questions as the Academy lessons. The explanation is the lesson’s own.', W - 80)
        .forEach((line, i) => ctx.fillText(line, 40, 280 + i * 44));
      button(ctx, buttons, 'quiz-again', 40, 1100, W - 80, 280, 'ANOTHER 5', W, H, hot(), { size: 48 });
      quiz.userData.buttons = buttons;
      paint(quiz);
      return;
    }
    const item = round.items[round.index];
    ctx.fillStyle = COL.mut;
    ctx.font = `700 26px ${FONT}`;
    ctx.fillText(`Question ${round.index + 1} of ${round.items.length}  ·  ${item.lessonTitle}`, 40, 110);
    ctx.fillStyle = COL.ink;
    ctx.font = `700 40px ${FONT}`;
    const qLines = wrapText(ctx, item.q, W - 80).slice(0, 3);
    qLines.forEach((line, i) => ctx.fillText(line, 40, 160 + i * 50));
    item.o.forEach((opt, i) => {
      const y = 360 + i * 200;
      let fill = '#222830';
      let ink = COL.ink;
      if (round.picked !== null) {
        if (i === item.a) { fill = '#1F8A4C'; ink = '#F4F1EA'; }
        else if (i === round.picked) { fill = '#8E2E28'; ink = '#F4F1EA'; }
      }
      button(ctx, buttons, `opt:${i}`, 40, y, W - 80, 180, opt, W, H, hot(), { size: 34, fill, ink });
    });
    if (round.picked !== null) {
      ctx.fillStyle = COL.yellow;
      ctx.font = `700 28px ${FONT}`;
      wrapText(ctx, item.why, W - 80).slice(0, 2).forEach((line, i) => ctx.fillText(line, 40, 1180 + i * 36));
      button(ctx, buttons, 'quiz-next', 40, 1280, W - 80, 180, round.index + 1 >= round.items.length ? 'SEE SCORE' : 'NEXT', W, H, hot(), { size: 40 });
    }
    quiz.userData.buttons = buttons;
    paint(quiz);
  }

  function drawSim() {
    const ctx = sim.userData.ctx;
    const W = 1500;
    const H = 1100;
    const buttons = [];
    ctx.fillStyle = '#14181E';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = COL.orange;
    ctx.fillRect(0, 0, W, 12);
    ctx.fillStyle = COL.ink;
    ctx.font = `700 60px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('SIMULATOR', 48, 40);
    ctx.font = `700 34px ${FONT}`;
    wrapText(ctx, 'Free line balancing and capacity simulator. Balance the yamazumi under takt, run the shift, handle the andon.', W - 96)
      .forEach((line, i) => ctx.fillText(line, 48, 150 + i * 48));
    ctx.fillStyle = COL.mut;
    ctx.font = `700 28px ${FONT}`;
    ctx.fillText('ieshowdown.com/sim/', 48, 420);
    button(ctx, buttons, 'sim-open', 48, 520, W - 96, 240, 'OPEN THE SIMULATOR', W, H, hot(), { size: 46 });
    button(ctx, buttons, 'hall', 48, 800, W - 96, 200, 'BACK TO THE AISLE', W, H, hot(), { size: 40 });
    sim.userData.buttons = buttons;
    paint(sim);
  }

  function drawExit() {
    const ctx = exit.userData.ctx;
    const W = 1500;
    const H = 1000;
    const buttons = [];
    ctx.fillStyle = '#14181E';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = COL.orange;
    ctx.fillRect(0, 0, W, 12);
    ctx.fillStyle = COL.ink;
    ctx.font = `700 60px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('IE SHOWDOWN', 48, 40);
    ctx.fillStyle = COL.mut;
    ctx.font = `700 30px ${FONT}`;
    ctx.fillText('Leave VR the same way you came in, or open the site.', 48, 130);
    button(ctx, buttons, 'home', 48, 220, W - 96, 220, 'OPEN IESHOWDOWN.COM', W, H, hot(), { size: 42 });
    button(ctx, buttons, 'comfort', 48, 470, W - 96, 200, bus.comfort ? 'COMFORT VIGNETTE  ·  ON' : 'COMFORT VIGNETTE  ·  OFF', W, H, hot(), { size: 36 });
    button(ctx, buttons, 'hall', 48, 700, W - 96, 200, 'BACK TO THE AISLE', W, H, hot(), { size: 40 });
    exit.userData.buttons = buttons;
    paint(exit);
  }

  function paintAll() {
    if (dirty.opener) { drawOpener(); dirty.opener = false; }
    if (dirty.sign) { drawSign(); dirty.sign = false; }
    if (dirty.bubble) { drawBubble(); dirty.bubble = false; }
    if (dirty.aScreen) { drawAcademyScreen(); dirty.aScreen = false; }
    if (dirty.academy) { drawAcademyList(); dirty.academy = false; }
    if (dirty.pScreen) { drawPodcastScreen(); dirty.pScreen = false; }
    if (dirty.podcast) { drawPodcastList(); dirty.podcast = false; }
    if (dirty.quiz) { drawQuiz(); dirty.quiz = false; }
    if (dirty.sim) { drawSim(); dirty.sim = false; }
    if (dirty.exit) { drawExit(); dirty.exit = false; }
  }

  function onButton(id) {
    if (!id) return;
    if (id === 'play') {
      if (openerEl.paused) playOpener();
      else pauseOpener();
      return;
    }
    if (id === 'hall') {
      bus.faceHall();
      bus.setStatus('The hall is ahead. Walk through the orange door.');
      return;
    }
    if (id === 'shop-prev' || id === 'shop-next') {
      const n = ui.shopIds.length;
      ui.shopIndex = (ui.shopIndex + (id === 'shop-next' ? 1 : n - 1)) % n;
      ui.page = 0;
      mark('academy');
      return;
    }
    if (id === 'page-prev' || id === 'page-next') {
      const pages = Math.max(1, Math.ceil(lessonsInShop().length / PAGE));
      ui.page = (ui.page + (id === 'page-next' ? 1 : pages - 1)) % pages;
      mark('academy');
      return;
    }
    if (id.startsWith('lesson:')) {
      const lesson = ui.lessons && ui.lessons.videos.find((v) => v.id === id.slice(7));
      if (!lesson) return;
      ui.currentLesson = lesson;
      ui.playing = `lesson:${lesson.id}`;
      mark('academy');
      mark('aScreen');
      playUrl(aScreen, lesson.src, lesson.title);
      return;
    }
    if (id.startsWith('ep:')) {
      const n = Number(id.slice(3));
      const ep = ui.episodes.find((e) => e.n === n);
      if (!ep) return;
      ui.currentEp = ep;
      ui.playing = `ep:${n}`;
      mark('podcast');
      mark('pScreen');
      playUrl(pScreen, ep.src, `Episode ${ep.n}: ${ep.title}`);
      return;
    }
    if (id.startsWith('opt:')) {
      const round = ui.quiz;
      if (!round || round.picked !== null || round.done) return;
      const pick = Number(id.slice(4));
      const item = round.items[round.index];
      round.picked = pick;
      if (pick === item.a) round.score += 1;
      mark('quiz');
      return;
    }
    if (id === 'quiz-next') {
      const round = ui.quiz;
      if (!round || round.picked === null) return;
      round.index += 1;
      round.picked = null;
      if (round.index >= round.items.length) round.done = true;
      mark('quiz');
      return;
    }
    if (id === 'quiz-again') {
      newQuiz();
      return;
    }
    if (id === 'sim-open') {
      bus.setStatus('Opening ieshowdown.com/sim/');
      window.open(SIM_URL, '_blank', 'noopener');
      return;
    }
    if (id === 'home') {
      bus.setStatus('Opening ieshowdown.com');
      window.open(SITE + '/', '_blank', 'noopener');
      return;
    }
    if (id === 'comfort') {
      bus.comfort = !bus.comfort;
      try { localStorage.setItem('xr-bb-comfort', bus.comfort ? '1' : '0'); } catch { /* private mode */ }
      mark('exit');
      return;
    }
    if (id === 'screen') {
      if (video.paused) {
        unlock();
        const p = video.play();
        if (p && p.catch) p.catch(() => {});
      } else video.pause();
    }
  }

  aScreen.userData.buttons = [{ id: 'screen', u: 0, v: 0, w: 1, h: 1 }];
  pScreen.userData.buttons = [{ id: 'screen', u: 0, v: 0, w: 1, h: 1 }];

  let openerStamp = -1;
  let bubbleStamp = 0;
  function update(dt) {
    if (ui.playing === 'opener') {
      const stamp = `${beatAt(openerEl.currentTime)}:${cueAt(openerEl.currentTime)}:${Math.floor(openerEl.currentTime)}:${openerEl.paused}`;
      if (stamp !== openerStamp) {
        openerStamp = stamp;
        dirty.opener = true;
      }
      if (openerEl.ended) {
        ui.playing = '';
        dirty.opener = true;
      }
    }
    bubbleStamp += dt;
    if (bubbleStamp > 7) {
      bubbleStamp = 0;
      ui.bubbleLine += 1;
      dirty.bubble = true;
    }
    paintAll();
  }

  bus.screens = {
    update,
    onButton,
    unlock,
    playOpener,
    mark,
    setLessons(data) {
      ui.lessons = data;
      ui.shopIds = (data.shops.length ? data.shops.map((s) => s.id) : ui.shopIds);
      newQuiz();
      mark('academy');
      mark('aScreen');
      mark('quiz');
    },
    setEpisodes(list) {
      ui.episodes = list;
      mark('podcast');
      mark('pScreen');
    },
    redraw(name) { mark(name); },
  };

  paintAll();
  return bus.screens;
}
