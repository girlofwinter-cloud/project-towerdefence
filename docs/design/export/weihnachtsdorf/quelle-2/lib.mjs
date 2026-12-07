import { PROPS, propPalette, moveElements } from '/Users/yuki/towerdefence-weihnacht/src/props.js';
export const INK = '#2b1a10';
export const f = (n) => Math.round(n * 10) / 10;
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const C = {
  g0: '#3c4b7e', gL: '#4b5d95', gD: '#33406e', gHi: '#7d92c8', glit: '#d6e4ff',
  path: '#b69c78', pathL: '#cdb690', pathD: '#8f7858', pathLine: '#e3d2ae',
  wall: '#b5473a', wallL: '#d2634f', wallD: '#8a3329', log: '#7a2a22', cream: '#f0e2c0', creamD: '#cdb98f',
  turf: '#4f7a4a', turfL: '#6a9a58', turfD: '#365a3a', sn: '#eaf1fc', snD: '#b3c4e6',
  gold: '#ffe27a', goldD: '#f2c14e', red: '#d6483a', redD: '#a8362d', wood: '#6b4524', woodL: '#8a5326', woodD: '#4a2f18',
  straw: '#e0b95a', strawL: '#f3d887', strawD: '#b88a38', kraft: '#c9a06a', kraftD: '#9c7442',
  ice: '#1f4a5e', iceM: '#2a6a78', iceL: '#3b8a92', aG: '#59e0a0', aT: '#3fc8c0', aV: '#b46bd8', aP: '#e56fa8',
  birch: '#eef0f6', birchD: '#b9bfd2', lilac: '#bfa6dc', lilacL: '#d9c8ee', lilacD: '#9a82bd',
  teal: '#2f6f5f',
};
export class Scene {
  constructor() { this.out = []; this.lights = { fenster: [], ketten: [], laternen: [], kamine: [], kerzen: [] }; }
  add(s) { this.out.push(s); return this; }
  path(d, fill, o = {}) {
    const { stroke = null, sw = 2.5, op, join = 'round', cap = 'round', dash } = o;
    return this.add(`<path d="${d}"${fill ? ` fill="${fill}"` : ' fill="none"'}${stroke ? ` stroke="${stroke}" stroke-width="${f(sw)}" stroke-linejoin="${join}" stroke-linecap="${cap}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}${op !== undefined ? ` opacity="${op}"` : ''}/>`);
  }
  ell(cx, cy, rx, ry, fill, o = {}) { const { stroke, sw = 2.5, op } = o; return this.add(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${f(sw)}"` : ''}${op !== undefined ? ` opacity="${op}"` : ''}/>`); }
  circ(cx, cy, r, fill, o = {}) { const { stroke, sw = 2.5, op } = o; return this.add(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${f(sw)}"` : ''}${op !== undefined ? ` opacity="${op}"` : ''}/>`); }
  rect(x, y, w, h, rx, fill, o = {}) { const { stroke, sw = 2.5, op } = o; return this.add(`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${rx ? ` rx="${f(rx)}"` : ''} fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${f(sw)}" stroke-linejoin="round"` : ''}${op !== undefined ? ` opacity="${op}"` : ''}/>`); }
}
// Lokales Koordinatensystem (Fußpunkt, Drehung in Grad, Maßstab)
export class Frame {
  constructor(x, y, rot = 0, s = 1) { this.x = x; this.y = y; this.c = Math.cos(rot * Math.PI / 180); this.sn = Math.sin(rot * Math.PI / 180); this.s = s; }
  p([u, v]) { return [this.x + this.s * (u * this.c - v * this.sn), this.y + this.s * (u * this.sn + v * this.c)]; }
}
export const poly = (fr, pts) => pts.map((q, i) => { const [x, y] = fr.p(q); return `${i ? 'L' : 'M'}${f(x)} ${f(y)}`; }).join('') + 'Z';
export const line = (fr, pts) => pts.map((q, i) => { const [x, y] = fr.p(q); return `${i ? 'L' : 'M'}${f(x)} ${f(y)}`; }).join('');
// Catmull-Rom -> Bezier (weiche Formen)
export function smooth(pts, closed = true, t = 1) {
  const n = pts.length; let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const g = (i) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6 * t)} ${f(p1[1] + (p2[1] - p0[1]) / 6 * t)} ${f(p2[0] - (p3[0] - p1[0]) / 6 * t)} ${f(p2[1] - (p3[1] - p1[1]) / 6 * t)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
export function blobPts(cx, cy, rx, ry, n, wob, r) { const a0 = r() * 6.28; return Array.from({ length: n }, (_, i) => { const a = a0 + i / n * 6.2832; const k = 1 + (r() - 0.5) * 2 * wob; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; }); }
export const heart = (x, y, s) => `M${f(x)} ${f(y + s * 0.55)}C${f(x - s * 1.0)} ${f(y - s * 0.05)} ${f(x - s * 0.7)} ${f(y - s * 0.9)} ${f(x)} ${f(y - s * 0.35)}C${f(x + s * 0.7)} ${f(y - s * 0.9)} ${f(x + s * 1.0)} ${f(y - s * 0.05)} ${f(x)} ${f(y + s * 0.55)}Z`;
export const star5 = (x, y, R, r = R * 0.45, rot = -90) => { let d = ''; for (let i = 0; i < 10; i++) { const a = (rot + i * 36) * Math.PI / 180, rr = i % 2 ? r : R; d += `${i ? 'L' : 'M'}${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr)}`; } return d + 'Z'; };
export const glint = (x, y, R) => `M${f(x)} ${f(y - R)}Q${f(x)} ${f(y)} ${f(x + R)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + R)}Q${f(x)} ${f(y)} ${f(x - R)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - R)}Z`;
export const tileX = (c) => 50 + 40 * c; export const tileY = (r) => 50 + 40 * r;
export const tc = ([c, r]) => [tileX(c) + 20, tileY(r) + 20];
// Index-Teile (tanne@schnee, laterne, fels@schnee) im Nacht-Farbsatz
const ICE = { pine: ['#285f52', '#2f6f5f', '#3d8270', '#9fd0c0'], rock: ['#8aa6bd', '#c9d8e6'] };
export function prop(name, x, y, scale = 1, { variant = null, mode = 'nacht', pal = {} } = {}) {
  const p = { ...propPalette(mode, variant), ...(name === 'tanne' ? { pine: ICE.pine, trunk: ['#6b4524', '#7a4d27'] } : {}), ...(name === 'fels' ? { rock: ICE.rock } : {}), ...pal };
  const svg = PROPS[name].shape.svg(p); const [fx, fy] = PROPS[name].foot;
  return moveElements(svg, x - fx * scale, y - fy * scale, scale);
}
