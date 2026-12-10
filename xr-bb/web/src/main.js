import * as THREE from 'three';
import { loadFont } from './gfx.js';
import { buildWorld } from './world.js';
import { buildScreens } from './screens.js';
import { bindInput } from './input.js';
import { loadLessons, verifyPodcasts } from './lessons.js';

const app = document.getElementById('app');
const statusEl = document.getElementById('status');
const vrBtn = document.getElementById('btn-vr');
const dock = document.getElementById('dock');

const renderer = new THREE.WebGLRenderer({
  antialias: !/Quest|OculusBrowser/i.test(navigator.userAgent),
  alpha: false,
  powerPreference: 'high-performance',
  stencil: false,
});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = false;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');
renderer.xr.setFoveation(1);
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.08, 80);
const rig = new THREE.Group();
rig.add(camera);
scene.add(rig);

const player = { x: 0, z: 13, yaw: Math.PI, pitch: -0.06 };
const bus = {
  scene,
  camera,
  renderer,
  rig,
  player,
  interactives: [],
  floors: [],
  mode: 'opener',
  comfort: true,
  vignette: 0,
  speed: 0,
  presenting: false,
  baseSpace: null,
  hoverId: '',
  time: 0,
  avatar: 'loading',
  listener: null,
  stats: { calls: 0, triangles: 0 },
  setStatus(text) { statusEl.textContent = text; },
  setPresenting(on) {
    document.body.classList.toggle('in-vr', on);
    vrBtn.textContent = on ? 'Exit VR' : 'Enter VR';
  },
};

try {
  bus.comfort = localStorage.getItem('xr-bb-comfort') !== '0';
} catch { /* storage blocked */ }

const clock = new THREE.Clock();
let readyResolve;
const ready = new Promise((resolve) => { readyResolve = resolve; });

function onResize() {
  if (renderer.xr.isPresenting) return;
  camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', onResize);

function enterVR() {
  bus.screens.unlock();
  if (renderer.xr.isPresenting) {
    const session = renderer.xr.getSession();
    if (session) session.end();
    return;
  }
  if (!navigator.xr || !navigator.xr.requestSession) {
    bus.setStatus('This browser has no WebXR. Desktop mode is ready.');
    return;
  }
  // play() and requestSession stay in this click. An await before them drops the gesture.
  bus.screens.playOpener();
  navigator.xr.requestSession('immersive-vr', {
    optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'],
  }).then((session) => renderer.xr.setSession(session)).catch((err) => {
    bus.setStatus(err && err.name === 'SecurityError'
      ? 'Enter VR needs a secure page.'
      : 'Enter VR was cancelled. Desktop mode stays on.');
  });
}

function boot() {
  buildWorld(bus);
  buildScreens(bus);
  bindInput(bus);
  bus.goto('opener');
  bus.vignette = 0;

  document.getElementById('btn-play').addEventListener('click', () => {
    bus.screens.playOpener();
  });
  vrBtn.addEventListener('click', () => { enterVR(); });
  dock.addEventListener('click', (event) => {
    const zone = event.target.closest('[data-zone]');
    if (!zone) return;
    bus.screens.unlock();
    bus.goto(zone.dataset.zone);
  });

  const params = new URLSearchParams(location.search);
  if (params.get('hud') === '0') document.body.classList.add('hud-off');
  const shot = params.get('shot');
  if (shot) bus.goto(shot);

  let announced = false;
  renderer.setAnimationLoop(() => {
    const dt = Math.min(0.05, clock.getDelta());
    bus.time += dt;
    if (bus.inputUpdate) bus.inputUpdate(dt);
    if (bus.world) bus.world.update(dt, camera);
    if (bus.screens) bus.screens.update(dt);
    renderer.render(scene, camera);
    bus.stats.calls = renderer.info.render.calls;
    bus.stats.triangles = renderer.info.render.triangles;
    if (!announced && bus.stats.calls > 0) {
      announced = true;
      readyResolve();
    }
  });

  bus.setStatus('Desktop mode. Right-drag to look. WASD to walk. Click the floor to teleport.');
}

const api = {
  ready,
  get mode() { return bus.mode; },
  get avatar() { return bus.avatar; },
  get comfort() { return bus.comfort; },
  stats() {
    return { calls: bus.stats.calls, triangles: bus.stats.triangles, mode: bus.mode, avatar: bus.avatar };
  },
  goto(name) { bus.goto(name); },
};
window.__XRBB = api;

loadFont().then(boot).catch(boot);

ready.then(() => {
  loadLessons().then((data) => {
    bus.screens.setLessons(data);
    bus.setStatus(data.source === 'live'
      ? `Academy catalog live · ${data.videos.length} lessons`
      : `Academy catalog saved · ${data.videos.length} lessons`);
  });
  verifyPodcasts().then((list) => {
    bus.screens.setEpisodes(list);
  });
});

if (navigator.xr && navigator.xr.isSessionSupported) {
  navigator.xr.isSessionSupported('immersive-vr').then((ok) => {
    vrBtn.hidden = false;
    vrBtn.textContent = ok ? 'Enter VR' : 'Enter VR';
    if (!ok) vrBtn.title = 'WebXR immersive session is not available in this browser';
  }).catch(() => { vrBtn.hidden = false; });
}
