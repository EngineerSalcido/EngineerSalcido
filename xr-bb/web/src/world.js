import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { COL, mergeBox, loadImageTexture } from './gfx.js';

const X0 = -12;
const X1 = 12;
const Z0 = -18;
const Z1 = 18;

export const VIEWS = {
  opener: { x: 0, z: 13.0, yaw: Math.PI, pitch: -0.06 },
  hall: { x: 1.35, z: 6.85, yaw: 0, pitch: -0.1 },
  academy: { x: -5.85, z: -2.0, yaw: Math.PI / 2, pitch: -0.04 },
  podcast: { x: 5.85, z: -2.0, yaw: -Math.PI / 2, pitch: -0.04 },
  quiz: { x: -5.2, z: -9.05, yaw: 0, pitch: -0.02 },
  sim: { x: 5.2, z: -9.05, yaw: 0, pitch: -0.02 },
  exit: { x: 0, z: -11.35, yaw: 0, pitch: 0 },
};

const COLUMNS = [
  [-6.15, 5.4], [6.15, 5.4],
  [-6.15, -8.0], [6.15, -8.0],
];

export function inside(x, z) {
  const hall = x >= -8.55 && x <= 8.55 && z >= -12.45 && z <= 7.9;
  const door = x >= -1.2 && x <= 1.2 && z >= 7.5 && z <= 8.45;
  const theater = x >= -4.7 && x <= 4.7 && z >= 8.0 && z <= 16.15;
  if (!(hall || door || theater)) return false;
  if (Math.abs(x) < 0.78 && z > -6.15 && z < 6.15) return false;
  for (let i = 0; i < COLUMNS.length; i++) {
    const dx = x - COLUMNS[i][0];
    const dz = z - COLUMNS[i][1];
    if (dx * dx + dz * dz < 0.42 * 0.42) return false;
  }
  return true;
}

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function floorTexture() {
  const W = 1024;
  const H = 1536;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const px = (x) => ((x - X0) / (X1 - X0)) * W;
  const pz = (z) => ((z - Z0) / (Z1 - Z0)) * H;

  g.fillStyle = '#1E2228';
  g.fillRect(0, 0, W, H);

  const rand = rng(20261210);
  for (let i = 0; i < 7000; i++) {
    const a = 8 + Math.floor(rand() * 18);
    g.fillStyle = `rgba(255,255,255,${0.012 + rand() * 0.03})`;
    g.fillRect(rand() * W, rand() * H, 2, 2);
    if (i % 4 === 0) {
      g.fillStyle = `rgba(0,0,0,${0.04 + rand() * 0.05})`;
      g.fillRect(rand() * W, rand() * H, a, 1);
    }
  }

  // Baked skylight pools
  for (const [x, z, rad] of [[0, 2, 220], [-4, -4, 140], [4, -4, 140], [0, 13.5, 120]]) {
    const grd = g.createRadialGradient(px(x), pz(z), 10, px(x), pz(z), rad);
    grd.addColorStop(0, 'rgba(255,236,214,0.16)');
    grd.addColorStop(1, 'rgba(255,236,214,0)');
    g.fillStyle = grd;
    g.beginPath();
    g.arc(px(x), pz(z), rad, 0, Math.PI * 2);
    g.fill();
  }

  // Expansion joints every 2 m
  g.strokeStyle = 'rgba(255,255,255,0.05)';
  g.lineWidth = 2;
  for (let x = -12; x <= 12; x += 2) {
    g.beginPath();
    g.moveTo(px(x), 0);
    g.lineTo(px(x), H);
    g.stroke();
  }
  for (let z = -18; z <= 18; z += 2) {
    g.beginPath();
    g.moveTo(0, pz(z));
    g.lineTo(W, pz(z));
    g.stroke();
  }

  // 5S aisle: safety yellow borders, white center ticks
  const aisle = (x0, x1, z0, z1) => {
    g.strokeStyle = '#E6C15A';
    g.lineWidth = 6;
    g.strokeRect(px(x0), pz(z1), px(x1) - px(x0), pz(z0) - pz(z1));
  };
  aisle(-2.15, 2.15, -12.2, 7.6);
  aisle(-1.15, 1.15, 7.6, 12.6);

  g.strokeStyle = 'rgba(244,241,234,0.8)';
  g.lineWidth = 3;
  g.setLineDash([14, 16]);
  g.beginPath();
  g.moveTo(px(0), pz(7.4));
  g.lineTo(px(0), pz(-12));
  g.stroke();
  g.setLineDash([]);

  // Chevrons in the theater, pointing toward the door (north, up on this texture if z grows downward)
  g.fillStyle = '#FF6E14';
  for (let i = 0; i < 4; i++) {
    const z = 15.2 - i * 0.85;
    const y = pz(z);
    const x = px(0);
    g.beginPath();
    g.moveTo(x, y - 16);
    g.lineTo(x + 18, y + 10);
    g.lineTo(x - 18, y + 10);
    g.closePath();
    g.fill();
  }

  // Zone plates
  const plate = (x, z, label) => {
    g.fillStyle = 'rgba(20,22,26,0.55)';
    const w = 150;
    const h = 36;
    g.fillRect(px(x) - w / 2, pz(z) - h / 2, w, h);
    g.fillStyle = '#F4F1EA';
    g.font = '700 22px IEShowdown, Inter, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(label, px(x), pz(z));
  };
  plate(-6.4, -2.0, 'ACADEMY');
  plate(6.4, -2.0, 'PODCAST');
  plate(-5.2, -10.6, 'QUIZ');
  plate(5.2, -10.6, 'SIMULATOR');
  plate(0, -13.6, 'EXIT');
  plate(2.5, 4.6, 'HOST');

  // Theater darker inset
  g.fillStyle = 'rgba(0,0,0,0.18)';
  g.fillRect(px(-4.7), pz(16.8), px(4.7) - px(-4.7), pz(8.05) - pz(16.8));

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function beltTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#23262c';
  g.fillRect(0, 0, 128, 256);
  g.fillStyle = '#3a4048';
  for (let y = 0; y < 256; y += 32) g.fillRect(8, y + 4, 112, 8);
  g.fillStyle = '#E6C15A';
  g.fillRect(0, 0, 6, 256);
  g.fillRect(122, 0, 6, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 6);
  tex.anisotropy = 4;
  return tex;
}

function buildStatic() {
  const walls = [];
  const metal = [];
  const orange = [];
  const H = 6.05;

  // Hall shell
  mergeBox(walls, 23.4, H, 0.22, 0, H / 2, -15.7);
  mergeBox(walls, 0.22, H, 23.6, -11.75, H / 2, -3.9);
  mergeBox(walls, 0.22, H, 23.6, 11.75, H / 2, -3.9);
  mergeBox(walls, 10.2, H, 0.22, -6.5, H / 2, 8.05);
  mergeBox(walls, 10.2, H, 0.22, 6.5, H / 2, 8.05);
  // Theater
  mergeBox(walls, 0.18, H, 9.0, -4.85, H / 2, 12.5);
  mergeBox(walls, 0.18, H, 9.0, 4.85, H / 2, 12.5);
  mergeBox(walls, 9.9, H, 0.18, 0, H / 2, 16.95);
  // Door posts and lintel
  mergeBox(orange, 0.16, 3.15, 0.28, -1.35, 1.55, 8.05);
  mergeBox(orange, 0.16, 3.15, 0.28, 1.35, 1.55, 8.05);
  mergeBox(orange, 2.9, 0.14, 0.28, 0, 3.15, 8.05);
  // 5S kick stripe along the hall
  mergeBox(orange, 22.6, 0.08, 0.04, 0, 0.16, -15.55);
  mergeBox(orange, 0.04, 0.08, 22.8, -11.6, 0.16, -3.9);
  mergeBox(orange, 0.04, 0.08, 22.8, 11.6, 0.16, -3.9);

  // Truss
  for (const x of [-5.4, 5.4]) mergeBox(metal, 0.14, 0.16, 22, x, 5.72, -3.6);
  for (const z of [6, 1, -4, -9, -14]) mergeBox(metal, 22, 0.1, 0.12, 0, 5.78, z);
  // Conveyor frame
  mergeBox(metal, 1.35, 0.16, 12.2, 0, 0.42, 0);
  mergeBox(metal, 0.12, 0.4, 12.2, -0.62, 0.2, 0);
  mergeBox(metal, 0.12, 0.4, 12.2, 0.62, 0.2, 0);
  for (const z of [-5.4, -2.7, 0, 2.7, 5.4]) {
    mergeBox(metal, 0.1, 0.4, 0.1, -0.55, 0.2, z);
    mergeBox(metal, 0.1, 0.4, 0.1, 0.55, 0.2, z);
  }

  const matWall = new THREE.MeshLambertMaterial({ color: 0x232830 });
  const matMetal = new THREE.MeshLambertMaterial({ color: 0x3c4450 });
  const matOrange = new THREE.MeshBasicMaterial({ color: 0xff6e14, toneMapped: false });

  const wallMesh = new THREE.Mesh(mergeGeometries(walls), matWall);
  const metalMesh = new THREE.Mesh(mergeGeometries(metal), matMetal);
  const orangeMesh = new THREE.Mesh(mergeGeometries(orange), matOrange);
  wallMesh.userData.mat = matOrange;
  return { wallMesh, metalMesh, orangeMesh, matOrange };
}

export function buildWorld(bus) {
  const { scene } = bus;
  scene.background = new THREE.Color(0x101318);
  scene.fog = new THREE.Fog(0x101318, 16, 42);

  const hemi = new THREE.HemisphereLight(0xd7e0ea, 0x3a424c, 0.95);
  const sun = new THREE.DirectionalLight(0xfff6ea, 1.35);
  sun.position.set(-8, 14, 6);
  scene.add(hemi, sun);

  const floorTex = floorTexture();
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ map: floorTex }),
  );
  floor.userData.floor = true;
  scene.add(floor);
  bus.floors.push(floor);

  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 34).rotateX(Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x12151a }),
  );
  ceiling.position.set(0, 6.15, -1);
  scene.add(ceiling);

  const { wallMesh, metalMesh, orangeMesh, matOrange } = buildStatic();
  scene.add(wallMesh, metalMesh, orangeMesh);

  // Columns
  const colGeom = new THREE.BoxGeometry(0.42, 5.7, 0.42);
  const columns = new THREE.InstancedMesh(colGeom, new THREE.MeshLambertMaterial({ color: 0x343b46 }), COLUMNS.length);
  const dummy = new THREE.Object3D();
  COLUMNS.forEach((c, i) => {
    dummy.position.set(c[0], 2.85, c[1]);
    dummy.updateMatrix();
    columns.setMatrixAt(i, dummy.matrix);
  });
  scene.add(columns);

  // Skylights
  const skyCount = 5;
  const skylights = new THREE.InstancedMesh(
    new THREE.BoxGeometry(2.4, 0.05, 7.2),
    new THREE.MeshBasicMaterial({ color: 0xfff1dc, toneMapped: false }),
    skyCount,
  );
  [-8, -2, 4, 10, 14].forEach((z, i) => {
    dummy.position.set(0, 6.08, z > 9 ? 13.2 : z);
    dummy.scale.set(1, 1, z > 9 ? 0.55 : 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    skylights.setMatrixAt(i, dummy.matrix);
  });
  scene.add(skylights);

  // Conveyor belt
  const beltTex = beltTexture();
  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 0.05, 11.6),
    new THREE.MeshBasicMaterial({ map: beltTex, toneMapped: false }),
  );
  belt.position.set(0, 0.53, 0);
  scene.add(belt);

  const crateMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const crates = new THREE.InstancedMesh(new THREE.BoxGeometry(0.46, 0.32, 0.46), crateMat, 8);
  const crateColor = new THREE.Color();
  for (let i = 0; i < 8; i++) {
    crates.setColorAt(i, crateColor.set(i % 2 ? 0xc4a574 : 0x2f5f86));
  }
  scene.add(crates);

  // AGV
  const agvParts = [];
  mergeBox(agvParts, 1.15, 0.22, 0.7, 0, 0.2, 0);
  mergeBox(agvParts, 0.7, 0.28, 0.5, 0, 0.42, -0.02);
  mergeBox(agvParts, 0.08, 0.34, 0.08, 0, 0.7, 0.12);
  const agv = new THREE.Mesh(mergeGeometries(agvParts), new THREE.MeshLambertMaterial({ color: 0x2a313a }));
  const beacon = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.08, 0.12),
    new THREE.MeshBasicMaterial({ color: 0x3ddc97, toneMapped: false }),
  );
  beacon.position.set(0, 0.92, 0.12);
  agv.add(beacon);
  scene.add(agv);

  // Andon lenses + housings
  const andonN = 6;
  const andonPos = [
    [-9.75, -2.0], [9.75, -2.0], [-5.2, -12.2], [5.2, -12.2], [-2.2, 3.2], [2.2, -3.2],
  ];
  const housings = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.28, 0.16, 0.28),
    new THREE.MeshLambertMaterial({ color: 0x1a1e24 }),
    andonN,
  );
  const lenses = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.18, 0.1, 0.18),
    new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
    andonN,
  );
  andonPos.forEach((p, i) => {
    dummy.position.set(p[0], 5.35, p[1]);
    dummy.scale.set(1, 1, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    housings.setMatrixAt(i, dummy.matrix);
    dummy.position.y = 5.2;
    dummy.updateMatrix();
    lenses.setMatrixAt(i, dummy.matrix);
  });
  scene.add(housings, lenses);

  // Host
  const host = new THREE.Group();
  host.position.set(3.05, 0, 4.85);
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.48, 20).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }),
  );
  shadow.position.y = 0.02;
  host.add(shadow);

  const figure = new THREE.Group();
  host.add(figure);
  const fallback = new THREE.Group();
  const skin = new THREE.MeshLambertMaterial({ color: 0xc68642 });
  const cloth = new THREE.MeshLambertMaterial({ color: 0x1d3f73 });
  const shirt = new THREE.MeshLambertMaterial({ color: 0xf4f1ea });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), skin);
  head.position.y = 1.62;
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.2), cloth);
  torso.position.y = 1.28;
  const shirtM = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.36, 0.04), shirt);
  shirtM.position.set(0, 1.26, 0.1);
  const legs = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.7, 0.18), new THREE.MeshLambertMaterial({ color: 0x243044 }));
  legs.position.y = 0.4;
  fallback.add(head, torso, shirtM, legs);
  figure.add(fallback);

  const cutout = new THREE.Mesh(
    new THREE.PlaneGeometry(0.72, 1.78),
    new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.35, toneMapped: false, fog: false, side: THREE.FrontSide }),
  );
  cutout.position.y = 0.89;
  cutout.visible = false;
  figure.add(cutout);

  scene.add(host);

  const base = import.meta.env.BASE_URL;
  loadImageTexture(`${base}avatar.webp`).then((tex) => {
    cutout.material.map = tex;
    cutout.material.needsUpdate = true;
    cutout.visible = true;
    fallback.visible = false;
    bus.avatar = 'cutout';
  }).catch(() => {
    bus.avatar = 'placeholder';
  });

  const lampColor = new THREE.Color();
  const camWorld = new THREE.Vector3();

  function update(dt, camera) {
    beltTex.offset.y = (beltTex.offset.y + dt * 0.35) % 1;
    const span0 = -5.2;
    const span1 = 4.4;
    for (let i = 0; i < 8; i++) {
      const u = (i / 8 + bus.time * 0.045) % 1;
      dummy.position.set(0, 0.74, span0 + (span1 - span0) * u);
      dummy.rotation.set(0, (i % 3) * 0.15, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      crates.setMatrixAt(i, dummy.matrix);
    }
    crates.instanceMatrix.needsUpdate = true;

    const per = 2 * (6.2 + 13.2);
    let d = (bus.time * 1.15) % per;
    let ax;
    let az;
    let ay;
    if (d < 6.2) { ax = -3.1 + d; az = -6.6; ay = Math.PI / 2; }
    else if ((d -= 6.2) < 13.2) { ax = 3.1; az = -6.6 + d; ay = 0; }
    else if ((d -= 13.2) < 6.2) { ax = 3.1 - d; az = 6.6; ay = -Math.PI / 2; }
    else { d -= 6.2; ax = -3.1; az = 6.6 - d; ay = Math.PI; }
    agv.position.set(ax, 0, az);
    agv.rotation.y = ay;
    beacon.material.color.set(Math.sin(bus.time * 4) > 0 ? 0x3ddc97 : 0xffb020);

    const amber = Math.floor(bus.time * 0.12) % andonN;
    for (let i = 0; i < andonN; i++) {
      const blink = Math.sin(bus.time * 2.2 + i) > 0.92;
      lampColor.set(blink ? 0xff5a4e : i === amber ? 0xffb020 : 0x3ddc97);
      lenses.setColorAt(i, lampColor);
    }
    lenses.instanceColor.needsUpdate = true;

    matOrange.color.setHex(0xff6e14);
    matOrange.color.multiplyScalar(0.88 + Math.sin(bus.time * 2.2) * 0.12);

    if (camera) {
      camera.getWorldPosition(camWorld);
      figure.rotation.y = Math.atan2(camWorld.x - host.position.x, camWorld.z - host.position.z);
    }
  }

  bus.world = { update, host, matOrange };
  return bus.world;
}
