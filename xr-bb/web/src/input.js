import * as THREE from 'three';
import { VIEWS, inside } from './world.js';
import { COL, FONT, buttonAt, makePanel, paint, roundRect } from './gfx.js';

const EYE = 1.62;
const SNAP = Math.PI / 4;
const UP = new THREE.Vector3(0, 1, 0);

function wrap(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function makeRay() {
  const geom = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0, -8),
  ]);
  const line = new THREE.Line(geom, new THREE.LineBasicMaterial({ color: 0xff6e14 }));
  line.frustumCulled = false;
  return line;
}

function makeVignette() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 36, 128, 128, 128);
  grd.addColorStop(0, 'rgba(0,0,0,0)');
  grd.addColorStop(0.42, 'rgba(0,0,0,0)');
  grd.addColorStop(1, 'rgba(0,0,0,0.94)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.3, 2.3),
    new THREE.MeshBasicMaterial({
      map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, opacity: 0,
    }),
  );
  mesh.position.set(0, 0, -0.42);
  mesh.renderOrder = 1000;
  mesh.visible = false;
  return mesh;
}

function makeHandPad() {
  const mesh = makePanel(512, 320, 0.46, 0.29);
  mesh.position.set(-0.32, -0.32, -0.62);
  const ctx = mesh.userData.ctx;
  const W = 512;
  const H = 320;
  const buttons = [];
  const cells = [
    ['pad-turn-left', 16, 16, 'TURN L'],
    ['pad-forward', 176, 16, 'FORWARD'],
    ['pad-turn-right', 336, 16, 'TURN R'],
    ['pad-back', 176, 168, 'BACK'],
  ];
  ctx.fillStyle = 'rgba(16,19,24,0.92)';
  ctx.fillRect(0, 0, W, H);
  for (const [id, x, y, label] of cells) {
    buttons.push({ id, u: x / W, v: y / H, w: 160 / W, h: 136 / H });
    ctx.fillStyle = '#222830';
    ctx.strokeStyle = COL.orange;
    ctx.lineWidth = 6;
    roundRect(ctx, x, y, 160, 136, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = COL.ink;
    ctx.font = `700 28px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + 80, y + 68);
  }
  mesh.userData.buttons = buttons;
  paint(mesh);
  mesh.visible = false;
  return mesh;
}

export function bindInput(bus) {
  const { renderer, scene, camera, rig, player } = bus;
  const canvas = renderer.domElement;
  const raycaster = new THREE.Raycaster();
  raycaster.far = 16;
  const ndc = new THREE.Vector2();
  const forward = new THREE.Vector3();
  const right = new THREE.Vector3();
  const origin = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const head = new THREE.Vector3();
  const keys = new Set();
  let snapLatch = false;
  let look = false;
  let lx = 0;
  let ly = 0;

  const q = new THREE.Quaternion();
  const p = new THREE.Vector3();
  const axis = new THREE.Vector3(0, 1, 0);

  function applyPose() {
    if (renderer.xr.isPresenting && bus.baseSpace) {
      rig.position.set(0, 0, 0);
      rig.rotation.set(0, 0, 0);
      rig.updateMatrixWorld(true);
      q.setFromAxisAngle(axis, player.yaw);
      q.invert();
      p.set(player.x, 0, player.z).applyQuaternion(q).multiplyScalar(-1);
      const transform = new XRRigidTransform(
        { x: p.x, y: 0, z: p.z },
        { x: q.x, y: q.y, z: q.z, w: q.w },
      );
      renderer.xr.setReferenceSpace(bus.baseSpace.getOffsetReferenceSpace(transform));
    } else {
      rig.position.set(player.x, 0, player.z);
      rig.rotation.set(0, player.yaw, 0);
      camera.position.set(0, EYE, 0);
      camera.rotation.set(player.pitch, 0, 0);
      rig.updateMatrixWorld(true);
    }
  }

  function tryStep(dx, dz) {
    const nx = player.x + dx;
    const nz = player.z + dz;
    if (inside(nx, nz)) {
      player.x = nx;
      player.z = nz;
    } else if (inside(nx, player.z)) {
      player.x = nx;
    } else if (inside(player.x, nz)) {
      player.z = nz;
    } else {
      return false;
    }
    applyPose();
    return true;
  }

  function teleport(point) {
    if (!point || !inside(point.x, point.z)) return;
    player.x = point.x;
    player.z = point.z;
    applyPose();
    if (bus.comfort) bus.vignette = Math.max(bus.vignette, 0.82);
    bus.setStatus('Teleported');
  }

  function snap(dir) {
    player.yaw = wrap(player.yaw + dir * SNAP);
    applyPose();
    if (bus.comfort) bus.vignette = Math.max(bus.vignette, 0.72);
  }

  bus.applyPose = applyPose;
  bus.faceHall = () => {
    const euler = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ');
    player.yaw = wrap(0 - euler.y);
    applyPose();
    if (bus.comfort) bus.vignette = Math.max(bus.vignette, 0.6);
  };
  bus.goto = (name) => {
    const view = VIEWS[name];
    if (!view) return;
    player.x = view.x;
    player.z = view.z;
    player.yaw = view.yaw;
    player.pitch = view.pitch;
    bus.mode = name;
    applyPose();
    if (bus.comfort) bus.vignette = 0.42;
    bus.setStatus(labelFor(name));
    document.querySelectorAll('[data-zone]').forEach((el) => {
      el.classList.toggle('on', el.dataset.zone === name);
    });
  };

  const marker = new THREE.Mesh(
    new THREE.CircleGeometry(0.32, 24).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0xff6e14, transparent: true, opacity: 0.9, depthWrite: false }),
  );
  marker.position.y = 0.035;
  marker.visible = false;
  scene.add(marker);

  const controllers = [0, 1].map((index) => {
    const controller = renderer.xr.getController(index);
    controller.add(makeRay());
    controller.addEventListener('connected', (event) => {
      controller.userData.input = event.data;
      controller.visible = true;
    });
    controller.addEventListener('disconnected', () => {
      controller.userData.input = null;
      controller.visible = false;
    });
    controller.addEventListener('selectend', () => onSelectEnd(controller));
    controller.addEventListener('squeezestart', () => { controller.userData.squeezing = true; });
    controller.addEventListener('squeezeend', () => onSqueezeEnd(controller));
    scene.add(controller);
    return controller;
  });

  const vignette = makeVignette();
  camera.add(vignette);
  const handPad = makeHandPad();
  camera.add(handPad);
  bus.interactives.push(handPad);

  renderer.xr.addEventListener('sessionstart', () => {
    bus.presenting = true;
    bus.baseSpace = renderer.xr.getReferenceSpace();
    applyPose();
    bus.setPresenting(true);
  });
  renderer.xr.addEventListener('sessionend', () => {
    bus.presenting = false;
    bus.baseSpace = null;
    applyPose();
    bus.setPresenting(false);
  });

  window.addEventListener('keydown', (e) => {
    keys.add(e.code);
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    const jump = {
      Digit1: 'opener', Digit2: 'hall', Digit3: 'academy', Digit4: 'podcast',
      Digit5: 'quiz', Digit6: 'sim', Digit7: 'exit',
    };
    if (jump[e.code]) bus.goto(jump[e.code]);
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button === 2 || e.button === 1) {
      look = true;
      lx = e.clientX;
      ly = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (look && !renderer.xr.isPresenting) {
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      lx = e.clientX;
      ly = e.clientY;
      player.yaw -= dx * 0.0042;
      player.pitch = Math.max(-1.05, Math.min(0.7, player.pitch - dy * 0.0032));
      applyPose();
    }
    if (!renderer.xr.isPresenting) updateHover(castPointer(e));
  });
  canvas.addEventListener('pointerup', (e) => {
    if (e.button === 2 || e.button === 1) look = false;
    if (e.button === 0 && !look && !renderer.xr.isPresenting) onPointerClick(e);
  });
  canvas.addEventListener('pointercancel', () => { look = false; });

  function setPointer(event) {
    const rect = canvas.getBoundingClientRect();
    ndc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function castPointer(event, list = bus.interactives) {
    setPointer(event);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(list, false);
    return hits[0] || null;
  }

  function castObject(object, list) {
    origin.setFromMatrixPosition(object.matrixWorld);
    direction.set(0, 0, -1).transformDirection(object.matrixWorld);
    raycaster.set(origin, direction);
    const hits = raycaster.intersectObjects(list, false);
    return hits[0] || null;
  }

  function updateHover(hit) {
    let id = '';
    if (hit && hit.object.userData.kind === 'panel') {
      const button = buttonAt(hit.object, hit.uv);
      if (button) id = button.id;
    }
    if (id !== bus.hoverId) {
      bus.hoverId = id;
      bus.screens.redraw('opener');
      bus.screens.redraw('academy');
      bus.screens.redraw('podcast');
      bus.screens.redraw('quiz');
      bus.screens.redraw('sim');
      bus.screens.redraw('exit');
    }
  }

  function onPointerClick(event) {
    bus.screens.unlock();
    const panelHit = castPointer(event, bus.interactives);
    if (panelHit && panelHit.object.userData.kind === 'panel') {
      const button = buttonAt(panelHit.object, panelHit.uv);
      if (button) {
        if (!handlePad(button.id)) bus.screens.onButton(button.id);
        return;
      }
    }
    const floorHit = castPointer(event, bus.floors);
    if (floorHit && floorHit.object.userData.floor) teleport(floorHit.point);
  }

  function handlePad(id) {
    if (id === 'pad-forward') { stepView(1, 0, 0.55); return true; }
    if (id === 'pad-back') { stepView(-0.7, 0, 0.45); return true; }
    if (id === 'pad-turn-left') { snap(-1); return true; }
    if (id === 'pad-turn-right') { snap(1); return true; }
    return false;
  }

  function stepView(forwardScale, strafe, meters) {
    aimDirection();
    tryStep(forward.x * forwardScale * meters + right.x * strafe * meters, forward.z * forwardScale * meters + right.z * strafe * meters);
  }

  function aimDirection() {
    camera.getWorldDirection(forward);
    forward.y = 0;
    if (forward.lengthSq() < 1e-6) {
      forward.set(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
    } else {
      forward.normalize();
    }
    right.crossVectors(forward, UP).normalize();
  }

  function onSelectEnd(controller) {
    const panelHit = castObject(controller, bus.interactives);
    const input = controller.userData.input;
    const isHand = !!(input && input.hand);
    if (panelHit && panelHit.object.userData.kind === 'panel') {
      const button = buttonAt(panelHit.object, panelHit.uv);
      if (button) {
        bus.screens.unlock();
        if (!handlePad(button.id)) bus.screens.onButton(button.id);
        return;
      }
    }
    if (isHand) {
      const floorHit = castObject(controller, bus.floors);
      if (floorHit && floorHit.object.userData.floor) teleport(floorHit.point);
    }
  }

  function onSqueezeEnd(controller) {
    controller.userData.squeezing = false;
    const floorHit = castObject(controller, bus.floors);
    marker.visible = false;
    if (floorHit && floorHit.object.userData.floor) teleport(floorHit.point);
  }

  function update(dt) {
    const presenting = renderer.xr.isPresenting;
    let speed = 0;
    aimDirection();

    if (!presenting) {
      let ix = 0;
      let iz = 0;
      if (keys.has('KeyW') || keys.has('ArrowUp')) iz -= 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) iz += 1;
      if (keys.has('KeyA')) ix -= 1;
      if (keys.has('KeyD')) ix += 1;
      if (keys.has('KeyQ')) { snap(-1); keys.delete('KeyQ'); }
      if (keys.has('KeyE')) { snap(1); keys.delete('KeyE'); }
      if (ix || iz) {
        const len = Math.hypot(ix, iz);
        ix /= len;
        iz /= len;
        const rate = keys.has('ShiftLeft') || keys.has('ShiftRight') ? 0.9 : 1.7;
        const mx = forward.x * -iz + right.x * ix;
        const mz = forward.z * -iz + right.z * ix;
        tryStep(mx * rate * dt, mz * rate * dt);
        speed = rate;
      }
    } else {
      const session = renderer.xr.getSession();
      let hand = false;
      if (session) {
        for (const source of session.inputSources) {
          if (source.hand) hand = true;
          const pad = source.gamepad;
          if (!pad || source.hand) continue;
          const ax = pad.axes || [];
          let x = ax[2] || 0;
          let y = ax[3] || 0;
          if (Math.hypot(ax[0] || 0, ax[1] || 0) > Math.hypot(x, y)) {
            x = ax[0] || 0;
            y = ax[1] || 0;
          }
          if (Math.abs(x) < 0.18) x = 0;
          if (Math.abs(y) < 0.18) y = 0;
          if (source.handedness === 'left' && (x || y)) {
            const rate = 1.7;
            const mx = forward.x * -y + right.x * x;
            const mz = forward.z * -y + right.z * x;
            tryStep(mx * rate * dt, mz * rate * dt);
            speed = Math.max(speed, rate * Math.hypot(x, y));
          }
          if (source.handedness === 'right') {
            if (x > 0.65 && !snapLatch) { snap(1); snapLatch = true; }
            else if (x < -0.65 && !snapLatch) { snap(-1); snapLatch = true; }
            else if (Math.abs(x) < 0.3) snapLatch = false;
          }
        }
      }
      handPad.visible = hand;
      let aiming = null;
      for (const controller of controllers) {
        if (!controller.userData.squeezing) continue;
        aiming = controller;
      }
      if (aiming) {
        const floorHit = castObject(aiming, bus.floors);
        if (floorHit && floorHit.object.userData.floor && inside(floorHit.point.x, floorHit.point.z)) {
          marker.visible = true;
          marker.position.set(floorHit.point.x, 0.035, floorHit.point.z);
        } else {
          marker.visible = false;
        }
      } else {
        marker.visible = false;
      }
      const lookHit = controllers.map((controller) => castObject(controller, bus.interactives)).find(Boolean);
      if (lookHit) updateHover(lookHit);
    }

    bus.speed = speed;
    if (bus.comfort && speed > 0.4) bus.vignette = Math.max(bus.vignette, Math.min(0.62, speed * 0.22));
    bus.vignette = Math.max(0, bus.vignette - dt * (speed > 0.4 ? 0.35 : 1.5));
    vignette.material.opacity = bus.comfort ? bus.vignette : 0;
    vignette.visible = bus.comfort && bus.vignette > 0.03;

    const info = renderer.info.render;
    bus.stats.calls = info.calls;
    bus.stats.triangles = info.triangles;
  }

  applyPose();
  bus.inputUpdate = update;
}

function labelFor(name) {
  return {
    opener: 'Academy opener',
    hall: 'Factory hall',
    academy: 'Academy',
    podcast: 'Podcast',
    quiz: 'Quiz',
    sim: 'Simulator',
    exit: 'Exit',
  }[name] || name;
}
