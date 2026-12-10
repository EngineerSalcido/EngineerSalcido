import * as THREE from 'three';
import fontUrl from './fonts/Inter-Bold.ttf?url';

export const COL = {
  bg: '#101318',
  panel: '#171B21',
  panel2: '#222830',
  ink: '#F4F1EA',
  mut: '#D5DBE2',
  dim: '#9AA3AD',
  orange: '#FF6E14',
  yellow: '#E6C15A',
  green: '#1F8A4C',
  greenInk: '#D8FFE8',
  red: '#8E2E28',
  redInk: '#FFE4E0',
  line: '#3C4450',
};

export const FONT = 'IEShowdown, Inter, sans-serif';

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function wrapText(ctx, text, maxW) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function makePanel(pixelW, pixelH, worldW, worldH) {
  const canvas = document.createElement('canvas');
  canvas.width = pixelW;
  canvas.height = pixelH;
  const ctx = canvas.getContext('2d', { alpha: false });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, fog: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(worldW, worldH), mat);
  mesh.userData.kind = 'panel';
  mesh.userData.canvas = canvas;
  mesh.userData.ctx = ctx;
  mesh.userData.tex = tex;
  mesh.userData.buttons = [];
  return mesh;
}

export function paint(mesh) {
  mesh.userData.tex.needsUpdate = true;
}

/** uv is bottom-left origin. Buttons are top-left normalized. */
export function buttonAt(mesh, uv) {
  if (!uv) return null;
  const x = uv.x;
  const y = 1 - uv.y;
  const buttons = mesh.userData.buttons || [];
  for (let i = 0; i < buttons.length; i++) {
    const b = buttons[i];
    if (x >= b.u && x <= b.u + b.w && y >= b.v && y <= b.v + b.h) return b;
  }
  return null;
}

export function loadImageTexture(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const tex = new THREE.Texture(img);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      tex.anisotropy = 4;
      resolve(tex);
    };
    img.onerror = () => reject(new Error('image failed'));
    img.src = url;
  });
}

export async function loadFont() {
  try {
    const face = new FontFace('IEShowdown', `url(${fontUrl})`, { weight: '700', style: 'normal' });
    await face.load();
    document.fonts.add(face);
  } catch {
    /* system sans is the fallback */
  }
}

export function boxGeom(w, h, d, x, y, z, ry = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (ry) g.rotateY(ry);
  g.translate(x, y, z);
  return g;
}

export function mergeBox(list, w, h, d, x, y, z, ry = 0) {
  list.push(boxGeom(w, h, d, x, y, z, ry));
}
