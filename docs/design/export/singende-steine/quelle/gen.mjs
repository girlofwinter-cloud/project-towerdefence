// Die singenden Steine: Generator (Rahmen-px, Kachel 40, Feld ab 50,50). Mal-Helfer angelehnt an strasse-der-riesen/v1/quelle/lib.mjs.
import fs from 'fs';
export const D = new URL('../', import.meta.url).pathname;
export const T = 40, OX = 50, OY = 50;
const tc = (c, r) => [OX + T * c + 20, OY + T * r + 20];
const INK = '#2b1a10';
const f = (n) => (Math.round(n * 10) / 10).toString();
let seed = 11;
const R = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const rr = (a, b) => a + (b - a) * R();
const pick = (a) => a[Math.floor(R() * a.length)];
class S {
  o = [];
  add(s) { this.o.push(s); return this; }
  a(fill, p) { let s = ` fill="${fill || 'none'}"`; if (p.stroke) s += ` stroke="${p.stroke}" stroke-width="${p.sw ?? 2.4}" stroke-linejoin="round" stroke-linecap="round"`; if (p.op !== undefined) s += ` opacity="${p.op}"`; return s; }
  path(d, fill, p = {}) { if (p.stroke === undefined && !p.no && fill) p = { stroke: INK, ...p }; return this.add(`<path d="${d}"${this.a(fill, p)}/>`); }
  line(d, stroke, sw = 2, p = {}) { return this.add(`<path d="${d}"${this.a(null, { stroke, sw, ...p })}/>`); }
  ell(x, y, rx, ry, fill, p = {}) { return this.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"${this.a(fill, p)}/>`); }
  circ(x, y, r, fill, p = {}) { return this.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"${this.a(fill, p)}/>`); }
  shadow(x, y, rx, ry, op = 0.26) { return this.ell(x, y, rx, ry, '#23421f', { op }); }
  toString() { return this.o.join('\n'); }
}
function smooth(pts) {
  const n = pts.length, P = (i) => pts[(i + n) % n];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) { const a = P(i - 1), b = P(i), c = P(i + 1), e = P(i + 2);
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return d + 'Z';
}
const blob = (x, y, rx, ry, n = 9, j = 0.14) => smooth(Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, k = 1 + (R() - 0.5) * 2 * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }));
function cloud(x, y, rx, ry, n = 10) { // welliger Umriss (Laub, Moos)
  const p = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [x + Math.cos(a) * rx * rr(.9, 1.05), y + Math.sin(a) * ry * rr(.9, 1.05)]; });
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; d += `Q${f(x + (mx - x) * 1.34)} ${f(y + (my - y) * 1.34)} ${f(b[0])} ${f(b[1])}`; }
  return d + 'Z';
}

// ---------- Weg ----------
const WEG = JSON.parse(fs.readFileSync(D + 'quelle/weg.json'));
const PTS = WEG.waypoints.map(([c, r]) => tc(c, r)); PTS[0] = [-340, 150]; PTS[PTS.length - 1] = [750, -14];
export function sample() {
  const out = []; const RAD = 22; let prev = PTS[0];
  const seg = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.max(1, Math.round(L / 9)); for (let i = 0; i < n; i++) out.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); };
  for (let i = 1; i < PTS.length - 1; i++) {
    const p = PTS[i];
    const u = (q) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) / L * RAD, p[1] + (q[1] - p[1]) / L * RAD]; };
    const s = u(PTS[i - 1]), e = u(PTS[i + 1]); seg(prev, s);
    for (let k = 0; k < 6; k++) { const t = k / 6, m = 1 - t; out.push([m * m * s[0] + 2 * m * t * p[0] + t * t * e[0], m * m * s[1] + 2 * m * t * p[1] + t * t * e[1]]); }
    prev = e;
  }
  seg(prev, PTS.at(-1)); out.push(PTS.at(-1)); return out;
}
let CL = [];
function side(off, jit, sgn) { let j = 0; return CL.map((p, i) => { const a = CL[Math.max(0, i - 1)], b = CL[Math.min(CL.length - 1, i + 1)]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; j = j * 0.55 + (R() - 0.5) * jit; const o = (off + j) * sgn; return [p[0] - (b[1] - a[1]) / L * o, p[1] + (b[0] - a[0]) / L * o]; }); }
const band = (w, jit) => 'M' + [...side(w, jit, 1), ...side(w, jit, -1).reverse()].map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';

// ---------- Kleinzeug ----------
function tuft(s, x, y, c = '#5d8f3a', k = 1) { s.line(`M${f(x - 5 * k)} ${f(y - 5 * k)}Q${f(x - 2 * k)} ${f(y - 2 * k)} ${f(x - 1)} ${f(y)}Q${f(x)} ${f(y - 6 * k)} ${f(x + 1)} ${f(y - 9 * k)}M${f(x + 1)} ${f(y)}Q${f(x + 2 * k)} ${f(y - 4 * k)} ${f(x + 6 * k)} ${f(y - 6 * k)}`, c, 1.8); }
function flower(s, x, y, col, r = 2.6) { for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + x; s.circ(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .72, col, { stroke: INK, sw: .7 }); } s.circ(x, y, r * .6, '#f2b632'); }
function petal(s, x, y, col, a, k = 1) { const c = Math.cos(a) * 5 * k, d = Math.sin(a) * 5 * k; s.path(`M${f(x - c)} ${f(y - d)}Q${f(x - d * .7)} ${f(y + c * .7)} ${f(x + c)} ${f(y + d)}Q${f(x + d * .5)} ${f(y - c * .5)} ${f(x - c)} ${f(y - d)}Z`, col, { no: true }); }
const PETALS = ['#fff6ee', '#ffd9e2', '#ffc2d4', '#fff0c4'];
function tree(s, x, y, k = 1, kind = 'rosa') {
  const pal = { rosa: ['#d9748f', '#f3a3b8', '#ffd3df'], weiss: ['#c9cfae', '#eef0dc', '#fffdf4'], gruen: ['#4f8a3a', '#6fae46', '#a7d465'], gold: ['#c99a2e', '#efc14b', '#ffe596'] }[kind];
  s.shadow(x + 6 * k, y, 34 * k, 10 * k);
  s.path(`M${f(x - 8 * k)} ${f(y)}Q${f(x - 3 * k)} ${f(y - 18 * k)} ${f(x - 6 * k)} ${f(y - 44 * k)}L${f(x + 5 * k)} ${f(y - 46 * k)}Q${f(x + 3 * k)} ${f(y - 16 * k)} ${f(x + 10 * k)} ${f(y)}Q${f(x + 2 * k)} ${f(y - 4 * k)} ${f(x - 8 * k)} ${f(y)}Z`, '#8a5c3a');
  s.path(cloud(x, y - 56 * k, 36 * k, 27 * k, 11), pal[0]);
  s.path(cloud(x - 5 * k, y - 61 * k, 28 * k, 20 * k, 9), pal[1], { no: true });
  s.path(cloud(x - 10 * k, y - 68 * k, 14 * k, 10 * k, 7), pal[2], { no: true });
  for (let i = 0; i < 9; i++) flower(s, x + rr(-28, 28) * k, y - 56 * k + rr(-19, 17) * k, pick(PETALS), 2.2 * k);
}
function bush(s, x, y, k = 1, col = '#5f9b40') { s.shadow(x + 3, y, 22 * k, 6 * k); s.path(cloud(x, y - 11 * k, 20 * k, 13 * k, 9), col); s.path(cloud(x - 5 * k, y - 15 * k, 10 * k, 7 * k, 7), '#8cc055', { no: true }); for (let i = 0; i < 6; i++) flower(s, x + rr(-15, 15) * k, y - 12 * k + rr(-8, 7) * k, pick(PETALS), 2 * k); }
function rock(s, x, y, rx, ry, col = '#9fb0a2') { s.shadow(x + 3, y + ry * .7, rx * 1.1, ry * .5); s.path(blob(x, y, rx, ry, 8, .16), col); s.path(blob(x - rx * .2, y - ry * .32, rx * .55, ry * .38, 7, .2), '#c8d5c2', { no: true }); s.path(blob(x - rx * .1, y - ry * .7, rx * .6, ry * .24, 7, .3), '#77ab45', { sw: 1.4 }); }
// Runen als relative Pfade um (0,0)
const RUNE = [
  [['M', -6, 6], ['Q', -10, -6, 1, -8], ['Q', 10, -8, 8, 1], ['Q', 6, 8, -1, 5], ['Q', -4, 2, 0, -1]],
  [['M', 0, 9], ['L', 0, -9], ['M', -7, -2], ['L', 0, -9], ['L', 7, -2], ['M', -5, 5], ['L', 0, 1], ['L', 5, 5]],
  [['M', -5, -6], ['L', -5, -3], ['M', 5, -6], ['L', 5, -3], ['M', -8, 2], ['Q', 0, 11, 8, 2]],
  [['M', -9, -4], ['Q', -5, -9, 0, -4], ['Q', 5, 1, 9, -4], ['M', -9, 5], ['Q', -5, 0, 0, 5], ['Q', 5, 10, 9, 5]],
  [['M', -8, -7], ['L', 8, -7], ['L', -6, 0], ['L', 7, 0], ['L', -8, 8], ['L', 8, 8]],
  [['M', 4, -9], ['Q', -9, -5, -6, 4], ['Q', -2, 11, 8, 6], ['Q', 0, 5, -1, -1], ['Q', -1, -6, 4, -9], ['M', 7, -3], ['L', 8, -3]],
  [['M', -4, 0], ['Q', -4, -4, 0, -4], ['Q', 4, -4, 4, 0], ['Q', 4, 4, 0, 4], ['Q', -4, 4, -4, 0], ['M', 0, -10], ['L', 0, -7], ['M', 0, 7], ['L', 0, 10], ['M', -10, 0], ['L', -7, 0], ['M', 7, 0], ['L', 10, 0], ['M', -7, -7], ['L', -5, -5], ['M', 7, 7], ['L', 5, 5], ['M', 7, -7], ['L', 5, -5], ['M', -7, 7], ['L', -5, 5]],
];
const rune = (s, i, x, y, col, sw, k = 1) => s.line(RUNE[i].map(([c, ...n]) => c + n.map((v, j) => f((j % 2 ? y : x) + v * k)).join(' ')).join(''), col, sw);

// ---------- Die sieben Steine (Ursprung = Fussmitte) ----------
export const STONES = [
  { name: 'Die Alte', tile: [3, 3], col: '#718c7c', light: '#9db59c', dark: '#536a60', fy: -58, ry: -26, h: 94, d: 'M-22 0Q-25 -40 -21 -70Q-19 -90 -3 -92Q18 -95 21 -74Q26 -40 22 0Q0 6 -22 0Z' },
  { name: 'Der Lange', tile: [8, 1], col: '#587f98', light: '#86aec2', dark: '#3c5d76', fy: -72, ry: -28, h: 116, d: 'M-18 0L-15 -92L-1 -118L14 -95L18 0Q0 5 -18 0Z' },
  { name: 'Das Kind', tile: [4, 8], col: '#8fafa4', light: '#bfd8c8', dark: '#678880', fy: -54, ry: -14, h: 76, d: 'M-19 -46Q-22 -76 1 -76Q22 -76 21 -48Q21 -30 8 -27Q22 -20 20 0Q0 5 -20 0Q-23 -20 -8 -27Q-19 -30 -19 -46Z' },
  { name: 'Die Zwillinge', tile: [7, 7], col: '#737fa4', light: '#9fabcb', dark: '#555f82', fy: -60, ry: -22, h: 100, d: 'M-21 0L-22 -74Q-19 -96 -10 -98Q-1 -92 0 -68Q3 -88 12 -90Q22 -86 22 -64L21 0Q0 5 -21 0Z' },
  { name: 'Der Brummbaer', tile: [11, 6], col: '#517478', light: '#7a9d99', dark: '#38555c', fy: -54, ry: -20, h: 86, d: 'M-23 0L-23 -62Q-24 -82 -10 -83Q0 -88 12 -83Q25 -82 23 -62L23 0Q0 6 -23 0Z' },
  { name: 'Die Traeumerin', tile: [15, 6], col: '#8a86ad', light: '#b5b0d0', dark: '#645f88', fy: -56, ry: -24, h: 110, d: 'M-20 0Q-24 -48 -18 -72Q-10 -108 26 -108Q6 -96 12 -78Q21 -68 20 -44L20 0Q0 5 -20 0Z' },
  { name: 'Der Schalk', tile: [15, 11], col: '#4f9086', light: '#80bcaa', dark: '#336a66', fy: -50, ry: -20, h: 102, d: 'M-20 0L-18 -52Q-25 -76 -10 -92Q4 -108 18 -94Q27 -82 18 -66L22 0Q0 5 -20 0Z' },
];
STONES.forEach((t, i) => { t.i = i; t.x = OX + T * t.tile[0] + 20; t.base = OY + T * t.tile[1] + 76; t.cx = t.x; t.cy = OY + T * (t.tile[1] + 1); });
function face(s, i, ox, oy, sing) {
  const fy = oy;
  const M = (x, y) => `${f(ox + x)} ${f(y)}`;
  const eye = (x, y) => sing ? s.line(`M${M(x - 4, y + 1)}Q${M(x, y - 5)} ${M(x + 4, y + 1)}`, INK, 2.4) : s.line(`M${M(x - 4, y - 1)}Q${M(x, y + 3)} ${M(x + 4, y - 1)}`, INK, 2.2);
  const mouth = (x, y, rx, ry) => { if (sing) { s.ell(ox + x, y + 1, rx, ry, '#4a2420', { stroke: INK, sw: 2 }); s.ell(ox + x, y + 1 + ry * .45, rx * .6, ry * .42, '#e88a80'); } else s.line(`M${M(x - rx, y)}Q${M(x, y + 3)} ${M(x + rx, y)}`, INK, 2); };
  const cheek = (x, y) => { if (sing) s.ell(ox + x, y, 3.4, 2.2, '#ff9a8a', { op: .8 }); };
  if (i === 0) { eye(-8, fy); eye(8, fy); s.line(`M${M(-15, fy - 7)}Q${M(-9, fy - 12)} ${M(-3, fy - 7)}M${M(3, fy - 7)}Q${M(9, fy - 12)} ${M(15, fy - 7)}`, '#e8efd8', 3.6); mouth(0, fy + 13, 5.5, 6); s.line(`M${M(-17, fy + 6)}L${M(-13, fy + 9)}M${M(17, fy + 6)}L${M(13, fy + 9)}`, '#3f5648', 1.3); cheek(-13, fy + 7); cheek(13, fy + 7); }
  if (i === 1) { eye(-6, fy); eye(6, fy); s.path(`M${M(-1, fy - 2)}Q${M(-3, fy + 9)} ${M(-5, fy + 14)}Q${M(0, fy + 18)} ${M(4, fy + 13)}Q${M(2, fy + 6)} ${M(2, fy - 2)}Z`, '#86aec2', { sw: 1.6 }); mouth(0, fy + 26, 4.5, 6); cheek(-10, fy + 9); cheek(10, fy + 9); }
  if (i === 2) { eye(-8, fy); eye(8, fy); s.circ(ox - 13, fy + 7, 3, '#e8a090', { op: .8 }); s.circ(ox + 13, fy + 7, 3, '#e8a090', { op: .8 }); mouth(0, fy + 11, 4.5, 5.5); s.line(`M${M(-3, fy - 22)}Q${M(-1, fy - 31)} ${M(6, fy - 28)}M${M(0, fy - 24)}Q${M(-5, fy - 28)} ${M(-9, fy - 24)}`, '#5d8f3a', 2.4); }
  if (i === 3) { eye(-15, fy - 10); eye(-6, fy - 9); mouth(-10, fy + 2, 4, 4.5); eye(7, fy + 1); eye(16, fy); mouth(11, fy + 12, 3.8, 4.2); cheek(-18, fy - 1); cheek(19, fy + 8); }
  if (i === 4) { eye(-9, fy - 5); eye(9, fy - 5); s.line(`M${M(-17, fy - 14)}L${M(-4, fy - 9)}M${M(17, fy - 14)}L${M(4, fy - 9)}`, INK, 3); s.ell(ox, fy + 2, 5.5, 4.5, '#8aa89e', { stroke: INK, sw: 1.8 }); mouth(0, fy + 17, 7, 6); s.path(`M${M(0, fy + 6)}Q${M(-8, fy + 3)} ${M(-18, fy + 17)}Q${M(-9, fy + 14)} ${M(-7, fy + 16)}Q${M(-4, fy + 9)} ${M(0, fy + 11)}Q${M(4, fy + 9)} ${M(7, fy + 16)}Q${M(9, fy + 14)} ${M(18, fy + 17)}Q${M(8, fy + 3)} ${M(0, fy + 6)}Z`, '#77ab45', { sw: 1.6 }); }
  if (i === 5) { for (const x of [-9, 7]) { eye(x, fy); s.line(`M${M(x - 4, fy)}L${M(x - 7, fy - 2)}M${M(x + 4, fy)}L${M(x + 7, fy - 2)}`, INK, 1.5); } mouth(-1, fy + 13, 4, 5.5); cheek(-14, fy + 8); cheek(12, fy + 8); }
  if (i === 6) { eye(-8, fy); s.circ(ox + 8, fy - 1, 4.2, '#fffbe8', { stroke: INK, sw: 1.8 }); s.circ(ox + 9, fy - 1, 2, INK); s.line(`M${M(3, fy - 9)}Q${M(9, fy - 13)} ${M(14, fy - 8)}`, INK, 2); if (sing) mouth(1, fy + 13, 6, 6); else s.line(`M${M(-7, fy + 11)}Q${M(2, fy + 17)} ${M(11, fy + 8)}`, INK, 2.2); cheek(-13, fy + 8); cheek(14, fy + 7); }
}
const moved = (d, ox, oy) => d.replace(/(-?\d+) (-?\d+)/g, (m, a, b) => `${f(+a + ox)} ${f(+b + oy)}`);
function stoneBody(s, t) {
  const ox = t.x, oy = t.base;
  s.shadow(ox + 7, oy + 1, 30, 9, .32);
  s.path(moved(t.d, ox, oy), t.col, { sw: 3.2 });
  const top = t.i === 2 ? .5 : .7;
  s.path(`M${ox - 17} ${oy - 4}Q${ox - 20} ${f(oy - t.h * .4)} ${ox - 15} ${f(oy - t.h * top)}L${ox - 9} ${f(oy - t.h * top - 3)}Q${ox - 14} ${f(oy - t.h * .4)} ${ox - 11} ${oy - 4}Z`, t.light, { no: true });
  s.path(`M${ox + 18} ${oy - 3}Q${ox + 20} ${f(oy - t.h * .35)} ${ox + 17} ${f(oy - t.h * .55)}L${ox + 12} ${f(oy - t.h * .48)}Q${ox + 14} ${f(oy - t.h * .3)} ${ox + 10} ${oy - 2}Z`, t.dark, { no: true });
  if (t.i === 6) { s.ell(ox + 1, oy - 80, 8, 9, '#86bb50', { stroke: INK, sw: 2.6 }); s.line(`M${ox - 4} ${oy - 75}Q${ox + 1} ${oy - 69} ${ox + 6} ${oy - 75}`, '#cfe89a', 1.6); }
  const gy = oy + t.ry;
  s.line(`M${ox - 17} ${gy - 13}L${ox} ${gy - 10}L${ox + 17} ${gy - 15}`, '#f2c14e', 3);
  s.line(`M${ox - 18} ${Math.min(oy - 7, gy + 14)}L${ox} ${Math.min(oy - 3, gy + 19)}L${ox + 18} ${Math.min(oy - 9, gy + 12)}`, '#f2c14e', 3);
  rune(s, t.i, ox, gy + 2, '#b9d4c4', 2.6);
  if (t.i === 0) s.path(moved('M-21 -72Q-19 -94 -3 -93Q18 -96 21 -76Q14 -82 10 -76Q4 -86 -3 -79Q-9 -87 -13 -76Q-17 -78 -21 -72Z', ox, oy), '#eef2dc', { sw: 2 });
  if (t.i === 3) s.line(moved('M0 -68L-2 -52L2 -42', ox, oy), t.dark, 2);
  if (t.i === 5) s.circ(ox + 17, oy - 108, 4.5, '#ffe596', { stroke: INK, sw: 1.6 });
  face(s, t.i, ox, oy + t.fy, false);
  s.path(cloud(ox - 16, oy - 2, 10, 6, 7), '#6ba23f', { sw: 1.6 }); s.path(cloud(ox + 17, oy, 8, 5, 6), '#86bb50', { sw: 1.6 });
  flower(s, ox - 20, oy - 5, '#fff6ee', 2.4); flower(s, ox + 20, oy - 4, '#ffc2d4', 2.2);
}

// ---------- Hindernisse ----------
const rect = (c, r, w, h) => Array.from({ length: w * h }, (_, i) => [c + i % w, r + Math.floor(i / w)]);
export const HIND = {
  'Urbaum (Wurzelriese)': rect(0, 0, 5, 2),
  'Bluetenstrauch am Eingang': [[5, 0], [5, 1]],
  'Wurzelknoten': [[0, 3], [1, 3], [0, 4]],
  'Bluetenfelsen am Eingang': [[4, 3], [5, 3]],
  'Anemors Riesenleier': rect(10, 0, 4, 3),
  'Torsteine am Ausgang': [[16, 0], [16, 1], [18, 0], [18, 1]],
  'Trommelpilze': rect(0, 8, 2, 2),
  'Klopfbrunnen': rect(5, 9, 2, 2),
  'Die Uralte Schildkroete': [...rect(10, 11, 3, 3), [13, 12], [13, 13]],
  'Ur-Saenger (gefallener Riesenstein)': rect(18, 9, 2, 4),
  'Liederteich': rect(0, 12, 2, 2),
  'Sieben singende Steine': STONES.flatMap((t) => [t.tile, [t.tile[0], t.tile[1] + 1]]),
};

// ---------- Szene ----------
function scene() {
  const s = new S(); seed = 7; CL = sample();
  s.add('<rect x="-340" y="-10" width="1580" height="680" fill="#8fbe52"/>');
  for (let i = 0; i < 70; i++) s.path(blob(rr(-340, 1240), rr(-10, 670), rr(50, 130), rr(30, 70), 10, .25), pick(['#a2cc5c', '#82b24a', '#98c656', '#b4d468']), { no: true, op: .75 });
  for (let i = 0; i < 26; i++) { const x = rr(-300, 1200), y = rr(0, 640), r = rr(30, 80); s.path(blob(x, y, r, r * .55, 9, .2), '#ffe27a', { no: true, op: .22 }); }
  for (let i = 0; i < 60; i++) { const x = rr(-330, 1230), y = rr(0, 660), col = pick(PETALS); for (let k = 0; k < 6; k++) s.circ(x + rr(-22, 22), y + rr(-11, 11), rr(1.2, 2.3), col); }
  for (let i = 0; i < 430; i++) tuft(s, rr(-335, 1235), rr(5, 665), pick(['#5d8f3a', '#6a9c40', '#c9e27c']), rr(.7, 1.1));
  for (let i = 0; i < 80; i++) flower(s, rr(-330, 1230), rr(0, 660), pick(PETALS), rr(1.7, 2.4));
  for (let i = 0; i < 70; i++) s.ell(rr(-330, 1230), rr(0, 660), rr(2, 4), rr(1.5, 2.6), '#c9d3b8', { stroke: '#5c6b4c', sw: 1 });
  for (const t of STONES) { s.path(blob(t.x, t.base - 6, 38, 17, 11, .1), '#c2c98a', { no: true, op: .85 });
    for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283 + t.i; s.path(blob(t.x + Math.cos(a) * 33, t.base - 5 + Math.sin(a) * 15, 6, 4, 6, .2), '#d9dcb8', { stroke: '#6d7652', sw: 1.2 }); } }
  // Liederteich und Bach, laeuft links aus dem Bild
  s.path('M-340 612Q-230 588 -150 604Q-80 620 -30 570Q0 532 60 534Q122 532 130 572Q132 606 90 610Q40 614 20 624Q-40 660 -120 644Q-220 628 -340 660Z', '#56bcae', { sw: 3 });
  s.path('M-340 624Q-230 602 -150 617Q-70 630 -24 582Q4 548 60 548Q108 548 114 574Q114 596 82 596Q30 598 8 614Q-40 646 -120 630Q-220 612 -340 646Z', '#7fd6c6', { no: true });
  for (const [x, y] of [[76, 568], [44, 590], [100, 590], [-40, 610], [-190, 622]]) { s.path(`M${x} ${y}L${x + 11} ${y - 2}Q${x + 9} ${y - 9} ${x} ${y - 9}Q${x - 12} ${y - 7} ${x - 11} ${y}Q${x - 6} ${y + 6} ${x + 8} ${y + 4}Z`, '#5f9b40', { sw: 1.6 }); flower(s, x - 2, y - 3, '#ffd9e2', 3); }
  for (const [x, y] of [[58, 537], [128, 588], [112, 606], [-60, 568], [-160, 600]]) rock(s, x, y, 11, 7);
  for (let x = -330; x < 1240; x += rr(36, 54)) { if ((x > -20 && x < 300) || (x > 420 && x < 640) || (x > 670 && x < 830)) continue; tree(s, x, rr(30, 44), rr(.55, .72), pick(['gruen', 'gruen', 'weiss', 'rosa'])); }
  // Liedspur: kleine Trittsteine zeigen, wohin das Lied wandert (liegt unter dem Weg)
  for (let i = 0; i < 6; i++) { const a = STONES[i], b = STONES[i + 1]; const ax = a.x, ay = a.base - 4, bx = b.x, by = b.base - 4; const L = Math.hypot(bx - ax, by - ay); const mx = (ax + bx) / 2 - (by - ay) * .14, my = (ay + by) / 2 + (bx - ax) * .14;
    for (let d = 42; d < L - 30; d += 19) { const t = d / L, m = 1 - t; const x = m * m * ax + 2 * m * t * mx + t * t * bx, y = m * m * ay + 2 * m * t * my + t * t * by; s.path(blob(x + rr(-2, 2), y + rr(-2, 2), 4.6, 3.2, 6, .2), '#e4e6c4', { stroke: '#6d7652', sw: 1.2 }); if (R() < .25) flower(s, x + rr(-8, 8), y + rr(-7, 7), pick(PETALS), 2); } }
  // Weg
  seed = 21;
  s.path(band(23, 4), '#a8b45c', { no: true, op: .8 });
  s.path(band(19, 3.2), '#c58c52', { stroke: INK, sw: 3.6 });
  s.path(band(15, 3), '#dbac6c', { no: true });
  s.path(band(8, 4), '#e8c184', { no: true });
  for (let i = 3; i < CL.length - 2; i += 2) { const [x, y] = CL[i];
    s.ell(x + rr(-13, 13), y + rr(-13, 13), rr(1.6, 3.4), rr(1.2, 2.2), pick(['#a9713f', '#f4d8a2', '#b98350']));
    if (R() < .22) petal(s, x + rr(-13, 13), y + rr(-13, 13), pick(PETALS), rr(0, 6), .8);
    if (R() < .06) s.path(blob(x + rr(-7, 7), y + rr(-7, 7), rr(6, 11), rr(4, 7), 7, .3), '#c9955a', { no: true, op: .7 }); }
  for (let i = 4; i < CL.length - 3; i += 3) { const a = CL[i - 1], b = CL[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const sg = R() < .5 ? 1 : -1; const x = CL[i][0] - (b[1] - a[1]) / L * 22 * sg, y = CL[i][1] + (b[0] - a[0]) / L * 22 * sg; if (R() < .7) tuft(s, x, y + 3, '#548838', .9); else flower(s, x, y, pick(PETALS), 2.2); }
  objects(s);
  return s.toString();
}
function objects(s) {
  seed = 33;
  const list = [];
  const put = (y, fn) => list.push([y, fn]);
  // Rand links
  for (const [x, y, k, kind] of [[-300, 110, 1.3, 'gruen'], [-215, 92, 1.1, 'rosa'], [-285, 260, 1.5, 'rosa'], [-170, 300, 1.15, 'gruen'], [-70, 268, 1.25, 'weiss'], [-300, 420, 1.2, 'gold'], [-190, 440, 1.6, 'gruen'], [-55, 400, 1.3, 'rosa'], [-300, 560, 1.45, 'weiss'], [-90, 520, 1.1, 'gruen'], [-10, 340, .9, 'gold'], [-150, 560, .85, 'rosa']]) put(y, () => tree(s, x, y, k, kind));
  for (const [x, y] of [[-240, 150], [-120, 340], [-230, 350], [-20, 470], [10, 290], [-245, 500], [-130, 470], [30, 652], [180, 662], [330, 654], [650, 657], [-10, 510], [760, 660]]) put(y, () => bush(s, x, y, rr(.9, 1.25)));
  for (const [x, y, rx] of [[-100, 345, 22], [-260, 340, 16], [15, 385, 13], [260, 648, 18], [450, 652, 13], [600, 648, 20]]) put(y, () => rock(s, x, y, rx, rx * .62));
  // Rand rechts: Pilgerlager, Opferstein, kleiner Steinkreis
  for (const [x, y, k, kind] of [[905, 90, 1.15, 'rosa'], [985, 130, 1.45, 'gruen'], [1100, 100, 1.2, 'weiss'], [1200, 170, 1.55, 'rosa'], [1140, 280, 1.2, 'gruen'], [905, 210, .9, 'gold'], [1190, 430, 1.4, 'weiss'], [1080, 560, 1.5, 'rosa'], [1190, 640, 1.3, 'gruen'], [960, 660, 1.05, 'gold'], [880, 652, .8, 'gruen']]) put(y, () => tree(s, x, y, k, kind));
  const tent = (x, y, k) => put(y, () => { s.shadow(x + 6, y, 36 * k, 9 * k); s.path(`M${x - 32 * k} ${y}Q${x - 14 * k} ${y - 20 * k} ${x} ${y - 46 * k}Q${x + 16 * k} ${y - 18 * k} ${x + 34 * k} ${y}Q${x} ${y + 7 * k} ${x - 32 * k} ${y}Z`, '#c8553f', { sw: 3 }); s.path(`M${x - 14 * k} ${y + 1}Q${x - 6 * k} ${y - 20 * k} ${x} ${y - 46 * k}Q${x + 7 * k} ${y - 20 * k} ${x + 14 * k} ${y + 1}Z`, '#f6e2bd'); s.path(`M${x - 6 * k} ${y + 2}L${x} ${y - 24 * k}L${x + 6 * k} ${y + 2}Z`, '#4a2a22'); s.line(`M${x} ${f(y - 46 * k)}L${x} ${f(y - 46 * k - 11)}`, INK, 3); s.path(`M${x + 1} ${f(y - 46 * k - 11)}L${x + 15} ${f(y - 46 * k - 7)}L${x + 1} ${f(y - 46 * k - 2)}Z`, '#f2c14e', { sw: 1.6 }); });
  tent(935, 300, 1.1); tent(1010, 345, .9);
  for (const [x, y, h] of [[1000, 455, 46], [1040, 430, 58], [1085, 445, 50], [1100, 485, 36], [995, 495, 32]]) put(y, () => { s.shadow(x + 4, y, 17, 5); s.path(`M${x - 11} ${y}L${x - 12} ${y - h + 8}Q${x - 6} ${y - h - 4} ${x + 6} ${y - h}L${x + 12} ${y - h + 10}L${x + 11} ${y}Q${x} ${y + 4} ${x - 11} ${y}Z`, '#63878a', { sw: 2.8 }); s.line(`M${x - 8} ${y - h + 12}L${x} ${y - h + 15}L${x + 8} ${y - h + 11}`, '#f2c14e', 2.2); rune(s, (x + h) % 7, x, y - h / 2 + 4, '#e9f5b8', 2.2, .7); });
  put(375, () => { s.shadow(902, 376, 26, 7); s.path('M884 374L888 358L918 357L922 374Z', '#cfd6c0'); s.path('M879 358Q901 349 926 357Q903 366 879 358Z', '#e6ead6'); s.path('M892 351Q901 361 912 351Z', '#f2c14e', { sw: 1.8 }); for (const x of [896, 903, 909]) flower(s, x, 349, pick(PETALS), 2.8); });
  for (const [x, y] of [[880, 160], [960, 210], [1070, 250], [875, 470], [1150, 520], [890, 590], [1020, 600], [1210, 340], [1060, 190]]) put(y, () => bush(s, x, y, rr(.9, 1.2)));
  for (const [x, y, rx] of [[870, 260, 14], [1060, 390, 20], [1220, 560, 24], [870, 540, 10]]) put(y, () => rock(s, x, y, rx, rx * .62));
  // Eingang: Bluetenfelsen und Lupinen
  put(208, () => { rock(s, 232, 194, 22, 17); rock(s, 268, 196, 21, 14, '#8da39a'); bush(s, 252, 209, .75); rune(s, 3, 231, 193, '#e9f5b8', 2.2, .7); for (let i = 0; i < 9; i++) flower(s, rr(214, 288), rr(197, 207), pick(PETALS), 2.6); });
  put(127, () => { s.shadow(272, 124, 22, 7); bush(s, 270, 126, 1); for (const [x, y, h, c] of [[258, 116, 46, '#b58ad8'], [270, 108, 56, '#f3a3b8'], [282, 118, 40, '#ffe596']]) { s.line(`M${x} ${y}Q${x + 3} ${y - h / 2} ${x} ${y - h}`, '#4f7a30', 2.6); for (let k = 0; k < 7; k++) s.ell(x + (k % 2 ? 4 : -4) * (1 - k / 9), y - h + 4 + k * 5, 4.6 - (6 - k) * .35, 3.6, c, { stroke: INK, sw: 1.1 }); } });
  put(168, () => leier(s));
  const giant = (x, y, lean, i) => put(y, () => { s.shadow(x + 6, y, 27, 9, .32);
    s.path(`M${x - 19} ${y}L${x - 17 + lean * .5} ${y - 80}Q${x - 14 + lean} ${y - 124} ${x + 2 + lean} ${y - 128}Q${x + 18 + lean} ${y - 122} ${x + 17 + lean * .7} ${y - 90}L${x + 19} ${y}Q${x} ${y + 6} ${x - 19} ${y}Z`, '#5d8086', { sw: 3.4 });
    s.path(`M${x - 14} ${y - 6}L${x - 12 + lean * .6} ${y - 98}L${x - 5 + lean * .6} ${y - 108}L${x - 7} ${y - 6}Z`, '#86aaa2', { no: true });
    s.line(`M${x - 14 + lean * .7} ${y - 90}L${x + lean * .7} ${y - 84}L${x + 15 + lean * .6} ${y - 93}`, '#f2c14e', 3.4); s.line(`M${x - 17} ${y - 30}L${x} ${y - 23}L${x + 17} ${y - 33}`, '#f2c14e', 3.4);
    rune(s, i, x + lean * .4, y - 58, '#e9f5b8', 3.2, 1.25); s.path(cloud(x - 13, y - 3, 11, 7, 7), '#6ba23f', { sw: 1.6 }); s.path(cloud(x + 14, y - 1, 9, 5, 6), '#86bb50', { sw: 1.6 }); flower(s, x - 18, y - 6, '#fff6ee', 2.6); });
  giant(708, 126, 6, 1); giant(792, 126, -6, 5);
  put(12, () => { s.line('M714 6Q750 26 788 6', INK, 1.8); for (const [c, x] of [['#c8553f', 724], ['#f2c14e', 737], ['#fff6ee', 750], ['#f3a3b8', 763], ['#c8553f', 775]]) { const y = 6 + 10 * (1 - ((x - 750) / 38) ** 2); s.path(`M${x - 5} ${f(y)}L${x + 5} ${f(y)}L${x} ${f(y + 12)}Z`, c, { sw: 1.4 }); } });
  // Wurzelknoten
  const root = (d, w) => { s.line(d, INK, w + 6); s.line(d, '#8a5c3a', w); s.line(d, '#a9774a', Math.max(2, w * .35)); };
  put(130, () => root('M58 108Q42 112 40 128', 15));
  put(209, () => { s.shadow(92, 214, 42, 12); root('M38 176Q38 196 68 204', 17); root('M70 186Q96 172 108 190Q114 204 126 206', 13); root('M62 196Q70 222 58 236Q54 246 64 248', 12); rock(s, 98, 200, 15, 11); bush(s, 66, 208, .8); for (const [x, y] of [[84, 207], [112, 208], [74, 242]]) { s.line(`M${x} ${y}L${x} ${y - 7}`, '#f6e2bd', 3.5); s.path(`M${x - 8} ${y - 6}Q${x} ${y - 17} ${x + 8} ${y - 6}Q${x} ${y - 3} ${x - 8} ${y - 6}Z`, '#e0684f', { sw: 1.6 }); s.circ(x - 2, y - 10, 1.4, '#fff6ee'); } });
  // Trommelpilze: Moosbett (die Huete sind Figuren und huepfen)
  put(372, () => { s.path(blob(90, 432, 44, 20, 12, .12), '#5f9b40', { sw: 2.4 }); s.path(blob(86, 428, 30, 12, 10, .2), '#8cc055', { no: true }); });
  put(452, () => { for (const [x, y] of [[56, 440], [124, 438], [92, 448], [112, 446]]) { s.line(`M${x} ${y}L${x} ${y - 8}`, INK, 7); s.line(`M${x} ${y}L${x} ${y - 8}`, '#f6e2bd', 3.5); s.path(`M${x - 8} ${y - 7}Q${x} ${y - 20} ${x + 8} ${y - 7}Q${x} ${y - 3} ${x - 8} ${y - 7}Z`, '#f2a63c', { sw: 1.8 }); } for (let i = 0; i < 9; i++) flower(s, rr(54, 128), rr(444, 450), pick(PETALS), 2.3); });
  // Klopfbrunnen
  put(486, () => brunnen(s));
  // Uralte Schildkroete
  put(606, () => kroete(s));
  // Ur-Saenger
  put(575, () => {
    s.shadow(874, 566, 118, 30, .32);
    s.path('M775 560Q766 500 779 450Q796 383 852 376Q920 368 958 420Q996 472 974 530Q960 570 900 576Q820 584 775 560Z', '#688a89', { sw: 4.5 });
    s.path('M785 540Q778 478 796 440Q815 394 860 388Q830 410 816 450Q800 500 808 552Q792 550 785 540Z', '#90b2a6', { no: true });
    s.path('M968 522Q960 560 906 570Q860 576 830 568Q900 560 930 530Q960 500 966 462Q984 494 968 522Z', '#4a6a70', { no: true });
    s.line('M792 434Q858 398 948 432', '#f2c14e', 6); s.line('M786 548Q870 570 962 534', '#f2c14e', 5);
    rune(s, 0, 866, 414, INK, 8, 1.4); rune(s, 0, 866, 414, '#e9f5b8', 4, 1.4);
    s.line('M806 462Q826 478 848 463', INK, 5); s.line('M886 461Q908 476 930 458', INK, 5);
    s.line('M802 450Q826 436 850 450M882 447Q910 432 936 444', '#c3d8c4', 7);
    s.path('M862 466Q858 492 848 506Q864 518 882 505Q872 492 873 466Z', '#7d9e98', { sw: 3 });
    s.ell(867, 534, 15, 12, '#3f2a2a', { stroke: INK, sw: 3 }); s.ell(867, 540, 9, 5, '#c97a70');
    s.ell(814, 498, 11, 7, '#e8a090', { op: .55 }); s.ell(922, 494, 11, 7, '#e8a090', { op: .55 });
    s.line('M934 400L918 420L930 434M786 500L802 508L798 522', '#3b5258', 2.6);
    s.path(cloud(826, 383, 30, 13, 9), '#6ba23f', { sw: 2.2 }); s.path(cloud(924, 390, 26, 14, 9), '#86bb50', { sw: 2.2 }); s.path(cloud(968, 455, 14, 20, 8), '#6ba23f', { sw: 2.2 });
    bush(s, 790, 570, 1.15); bush(s, 956, 576, 1.3); rock(s, 830, 576, 17, 11); rock(s, 1000, 548, 20, 13); tree(s, 978, 410, .8, 'weiss');
    for (let i = 0; i < 26; i++) flower(s, rr(780, 990), rr(566, 592), pick(PETALS), rr(2, 3.2));
    for (let i = 0; i < 8; i++) flower(s, rr(808, 940), rr(372, 396), pick(PETALS), 2.6); });
  put(131, () => urbaum(s, root));
  for (const t of STONES) put(t.base, () => stoneBody(s, t));
  list.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn());
}
// Anemors Riesenleier: Panzer-Klangkasten, zwei Hoerner, Joch, sieben Saiten
export const SAITEN = Array.from({ length: 7 }, (_, i) => ({ x0: 500 + i * 10, y0: 15, x1: 506 + i * 8, y1: 136 }));
function leier(s) {
  seed = 71;
  s.shadow(538, 164, 96, 16, .3);
  s.path(blob(530, 158, 80, 15, 14, .08), '#d9dcb8', { sw: 2.4 }); s.path(blob(530, 155, 62, 9, 12, .1), '#eef0d2', { no: true });
  const arm = (d, w) => { s.line(d, INK, w + 7); s.line(d, '#c98f35', w); s.line(d, '#f2c14e', w * .55); s.line(d, '#ffe596', w * .16); };
  arm('M488 132Q448 108 462 66Q478 34 476 16Q474 -4 456 -2', 17); arm('M572 132Q612 108 598 66Q582 34 584 16Q586 -4 604 -2', 17);
  s.path('M466 6Q530 -6 594 6L593 20Q530 9 467 20Z', '#a9672f', { sw: 3.4 }); s.line('M474 10Q530 0 586 10', '#d9995a', 2.6);
  for (const x of [466, 594]) s.circ(x, 13, 7, '#f2c14e', { stroke: INK, sw: 3 });
  // Klangkasten
  s.path('M470 120Q474 162 530 165Q586 162 590 120Q566 102 530 103Q494 102 470 120Z', '#b9772f', { sw: 4 });
  s.path('M482 122Q490 150 530 153Q570 150 578 122Q560 112 530 113Q500 112 482 122Z', '#dfa24e', { sw: 2.4 });
  s.line('M504 116L510 150M556 116L550 150M486 134Q530 142 574 134', '#7a4a22', 2.2);
  s.ell(530, 128, 13, 9, '#4a2a18', { stroke: INK, sw: 2.6 }); s.line('M521 128Q530 134 539 128', '#f2c14e', 1.6);
  s.path('M496 138Q530 146 564 138L562 145Q530 154 498 145Z', '#8a5326', { sw: 2.4 });
  for (const w of SAITEN) { s.line(`M${w.x0} ${w.y0}L${w.x1} ${w.y1 + 6}`, '#6b4a1e', 3.2); s.line(`M${w.x0} ${w.y0}L${w.x1} ${w.y1 + 6}`, '#fff6cc', 1.4); s.circ(w.x0, w.y0 - 1, 2.6, '#f2c14e', { stroke: INK, sw: 1.4 }); }
  // Efeu und Blueten an den Hoernern
  for (const [x, y] of [[464, 82], [469, 58], [478, 98], [594, 92], [592, 46], [474, 30]]) { s.path(cloud(x, y, 8, 6, 7), '#6ba23f', { sw: 1.6 }); flower(s, x + 2, y - 2, pick(PETALS), 3); }
  bush(s, 466, 168, .85); bush(s, 594, 168, .95); rock(s, 448, 156, 8, 6); for (let i = 0; i < 16; i++) flower(s, rr(458, 602), rr(158, 170), pick(PETALS), rr(2, 3));
}
function brunnen(s) {
  seed = 81;
  s.shadow(296, 478, 46, 14, .32);
  s.path('M250 446Q250 474 270 482Q290 490 312 482Q332 474 330 446Z', '#9fae9c', { sw: 3.6 });
  s.line('M252 462Q290 480 328 462M266 452L264 472M290 461L291 484M316 453L318 474', '#5c6b58', 2);
  s.ell(290, 445, 41, 21, '#c8d3bd', { stroke: INK, sw: 3.4 }); s.ell(290, 446, 29, 13.5, '#2e2016', { stroke: INK, sw: 2.6 });
  s.ell(290, 450, 21, 8, '#ffb02e', { op: .85 }); s.ell(290, 452, 11, 4.5, '#fff0a0');
  for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 + .3; s.line(`M${f(290 + Math.cos(a) * 30)} ${f(445 + Math.sin(a) * 14.5)}L${f(290 + Math.cos(a) * 39)} ${f(445 + Math.sin(a) * 20)}`, '#5c6b58', 1.8); }
  s.line('M270 482L276 470L270 462M312 482L306 468', INK, 2);
  s.path(cloud(256, 472, 12, 9, 8), '#6ba23f', { sw: 1.8 }); s.path(cloud(326, 476, 10, 8, 7), '#86bb50', { sw: 1.8 });
  for (const [x, y] of [[250, 484], [262, 487], [320, 486], [332, 466]]) flower(s, x, y, pick(PETALS), 2.6);
}
function kroete(s) {
  seed = 91;
  s.shadow(520, 598, 96, 16, .34);
  const skin = '#93a85c', skinD = '#6e8442';
  const fuss = (x, y) => { s.path(`M${x - 17} ${y}Q${x - 18} ${y - 22} ${x} ${y - 24}Q${x + 18} ${y - 22} ${x + 17} ${y}Q${x} ${y + 9} ${x - 17} ${y}Z`, skin, { sw: 3.2 }); for (const d of [-9, 0, 9]) s.ell(x + d, y + 1, 3.2, 3.8, '#e8e2b8', { stroke: INK, sw: 1.4 }); };
  fuss(468, 596); fuss(548, 598);
  s.path('M556 552Q576 530 600 538Q616 546 612 566Q606 584 586 582Q566 578 552 576Z', skin, { sw: 3.6 });
  s.line('M583 556Q590 561 598 556', INK, 2.8); s.line('M578 570Q592 578 606 566', INK, 2.4); s.circ(607, 556, 1.4, INK); s.ell(580, 565, 4, 2.6, '#e88a70', { op: .6 }); s.line('M566 546Q570 538 580 539M592 548Q596 544 602 547', skinD, 2.4);
  // Panzer
  s.path('M448 578Q446 522 486 502Q514 488 542 504Q574 526 570 576Q540 596 508 596Q472 596 448 578Z', '#8a6a42', { sw: 4.5 });
  s.path('M457 566Q458 526 490 510Q506 503 520 505Q488 520 480 546Q474 566 478 584Q464 578 457 566Z', '#ab8a58', { no: true });
  for (const [x, y, rx, ry] of [[510, 540, 22, 18], [472, 556, 13, 16], [551, 552, 13, 17], [508, 576, 22, 12], [489, 514, 13, 10], [534, 516, 15, 11]]) { s.path(blob(x, y, rx, ry, 6, .08), '#9d7c4c', { sw: 2.6 }); s.path(blob(x, y, rx * .5, ry * .5, 6, .1), '#c0a06a', { stroke: '#6b4a2a', sw: 1.6 }); }
  s.line('M446 578Q478 598 510 598Q544 598 571 576', '#d9b978', 5);
  // Garten auf dem Ruecken
  s.path(cloud(506, 505, 40, 13, 13), '#6ba23f', { sw: 2.6 }); s.path(cloud(500, 501, 24, 7, 9), '#8cc055', { no: true });
  tree(s, 492, 506, .66, 'rosa'); tuft(s, 522, 508); tuft(s, 470, 514);
  for (let i = 0; i < 10; i++) flower(s, rr(472, 540), rr(499, 512), pick(PETALS), 2.4);
  // Der achte Stein: winzig, singt mit
  s.path('M524 505Q522 488 531 486Q541 486 539 505Q532 508 524 505Z', '#8fbcb0', { sw: 2.2 });
  s.line('M526 494L529 492M537 494L534 492', INK, 1.4); s.ell(531.5, 499, 2.2, 2.8, '#4a2420', { stroke: INK, sw: 1 });
  s.line('M525 488Q531 485 538 488', '#f2c14e', 1.8);
  for (let i = 0; i < 14; i++) flower(s, rr(446, 600), rr(596, 608), pick(PETALS), rr(2, 2.8));
}
function urbaum(s, root) {
  seed = 55;
  s.shadow(110, 122, 140, 18, .3);
  root('M70 96Q20 110 -30 100Q-80 92 -130 116', 24); root('M62 112Q34 130 6 126Q-22 124 -40 134', 15); root('M160 100Q200 112 226 108Q242 112 250 122', 17);
  s.path('M44 126Q70 108 72 72Q74 30 48 -10L170 -10Q152 30 156 74Q160 108 196 122Q172 120 158 128Q146 116 128 128Q112 118 92 129Q80 116 44 126Z', '#8a5c3a', { sw: 4.5 });
  s.path('M84 118Q90 70 82 30Q76 10 66 -8L90 -8Q102 30 100 70Q100 100 96 120Z', '#b07e4e', { no: true });
  s.path('M140 118Q138 76 144 40Q148 12 160 -8L167 -8Q152 30 156 74Q158 100 178 116Z', '#6a4228', { no: true });
  s.line('M112 124Q108 112 114 104M76 60Q82 68 78 80M150 92Q145 102 151 112', '#5a3520', 2.6);
  s.line('M88 68Q99 77 108 67M124 67Q134 76 144 66', INK, 3.6); s.line('M86 59Q98 50 110 58M122 57Q134 48 146 56', '#c9975e', 4.5);
  s.path('M113 66Q108 84 104 90Q116 98 126 89Q120 80 119 66Z', '#a9774a', { sw: 2.4 }); s.line('M100 102Q116 112 134 100', INK, 3.4);
  s.ell(88, 86, 8, 5, '#e88a70', { op: .5 }); s.ell(144, 84, 8, 5, '#e88a70', { op: .5 });
  const cl = [[-250, -6, 80, 46], [-150, 2, 84, 50], [-55, 0, 80, 50], [25, -12, 72, 46], [115, -30, 90, 56], [198, -8, 66, 44], [240, 14, 30, 26], [-8, 32, 40, 26], [54, 12, 44, 28], [184, 24, 44, 28], [-98, 34, 46, 24], [-205, 36, 40, 24]];
  for (const [x, y, rx, ry] of cl) s.path(cloud(x, y, rx, ry, 13), '#4f8a3a', { sw: 3.4 });
  for (const [x, y, rx, ry] of cl) s.path(cloud(x - rx * .1, y - ry * .16, rx * .76, ry * .7, 11), '#6fae46', { no: true });
  for (const [x, y, rx, ry] of cl) { s.path(cloud(x - rx * .28, y - ry * .2, rx * .36, ry * .34, 8), '#f3a3b8', { sw: 1.6 }); s.path(cloud(x + rx * .34, y + ry * .2, rx * .26, ry * .25, 7), '#fff0f0', { sw: 1.6 }); for (let k = 0; k < 14; k++) { const a = rr(0, 6.28), m = Math.sqrt(R()); flower(s, x + Math.cos(a) * rx * .85 * m, y + Math.sin(a) * ry * .82 * m, pick(PETALS), rr(2, 3.4)); } }
  for (const [x, y] of [[40, 126], [186, 125], [-28, 110], [222, 126], [66, 128], [156, 128]]) { flower(s, x, y, pick(PETALS), 3.2); tuft(s, x + 7, y + 2); }
}

// ---------- Figuren (bewegt / Zustaende) ----------
function figures() {
  const F = {}; const mk = (n, fn) => { const s = new S(); seed = 3 + n.length * 7; fn(s); F[n] = s.toString(); };
  for (const t of STONES) {
    mk(`stein-${t.i + 1}-singt`, (s) => {
      s.line(moved(t.d, 0, 0), '#fff2a0', 7, { op: .55 }); s.line(moved(t.d, 0, 0), INK, 3.2);
      // Gesichtsfeld in Steinfarbe, darauf das singende Gesicht
      s.ell(0, t.fy + (t.i === 1 ? 12 : 6), t.i === 1 ? 12.5 : 19, t.i === 1 ? 22 : 17, t.col);
      face(s, t.i, 0, t.fy, true);
      s.ell(0, t.ry + 2, 17, 14, '#fff7a8', { op: .4 });
      rune(s, t.i, 0, t.ry + 2, INK, 6); rune(s, t.i, 0, t.ry + 2, '#fffbc8', 3.2);
    });
    mk(`stein-${t.i + 1}-glimm`, (s) => { s.ell(0, t.ry + 2, 15, 14, '#fff7a8', { op: .3 }); rune(s, t.i, 0, t.ry + 2, '#fff2a0', 3.2); });
  }
  mk('fest-band', (s) => { s.path('M-24 -6Q0 4 24 -6L24 3Q0 14 -24 3Z', '#c8553f', { sw: 2.4 }); s.line('M-19 0Q0 8 19 0', '#ffe08a', 1.8); s.circ(0, 6, 7, '#f2c14e', { stroke: INK, sw: 2.2 }); s.circ(0, 6, 3, '#fff0b0'); s.path('M-5 11L-9 23L-3 19L0 24L1 12Z', '#c8553f', { sw: 1.6 }); });
  mk('fest-siegel', (s) => { s.path('M0 -16L13 0L0 16L-13 0Z', '#f2c14e', { sw: 3 }); s.path('M0 -10L8 0L0 10L-8 0Z', '#fff0b0', { sw: 1.4 }); s.line('M-3 -1L-3 -4Q0 -9 3 -4L3 -1', INK, 2); s.path('M-5 -1L5 -1L5 7L-5 7Z', '#8a5a1e', { sw: 1.4 }); });
  mk('kreis', (s) => { s.circ(0, 0, 104, '#fff2a0', { op: .1 }); for (let k = 0; k < 48; k++) { const a = k / 48 * 6.283; s.circ(Math.cos(a) * 104, Math.sin(a) * 104, k % 4 ? 2.2 : 3.6, k % 4 ? '#fff6c0' : '#ffd84a', k % 4 ? {} : { stroke: '#7a5a10', sw: 1 }); } });
  mk('kreis-fest', (s) => { s.circ(0, 0, 104, '#ffd84a', { op: .1 }); s.circ(0, 0, 104, null, { stroke: '#7a5418', sw: 5 }); s.circ(0, 0, 104, null, { stroke: '#ffd84a', sw: 2.6 }); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; const x = Math.cos(a) * 104, y = Math.sin(a) * 104; s.path(`M${f(x)} ${f(y - 7)}L${f(x + 5)} ${f(y)}L${f(x)} ${f(y + 7)}L${f(x - 5)} ${f(y)}Z`, '#f2c14e', { sw: 1.6 }); } });
  mk('klangring', (s) => { s.circ(0, 0, 100, null, { stroke: '#fff8d0', sw: 3.6 }); s.circ(0, 0, 90, null, { stroke: '#f3a3b8', sw: 2 }); });
  mk('turm-schein', (s) => { s.ell(0, 0, 21, 9, '#ffe27a', { op: .5 }); s.ell(0, 0, 18, 7.5, null, { stroke: '#fff6c0', sw: 2.4 }); });
  const note = (c, two) => (s) => { if (two) { s.line('M-6 6L-6 -8L9 -11L9 3', INK, 4.6); s.line('M-6 6L-6 -8L9 -11L9 3', c, 2); s.ell(-9, 6, 4.6, 3.6, c, { stroke: INK, sw: 1.6 }); s.ell(6, 3, 4.6, 3.6, c, { stroke: INK, sw: 1.6 }); } else { s.line('M2 6L2 -10Q10 -8 9 -2', INK, 4.6); s.line('M2 6L2 -10Q10 -8 9 -2', c, 2); s.ell(-1.5, 6, 4.8, 3.7, c, { stroke: INK, sw: 1.6 }); } };
  mk('note-a', note('#ffe27a')); mk('note-b', note('#fff6ee', true)); mk('note-c', note('#ffc2d4'));
  mk('lied-funke', (s) => { s.circ(0, 0, 9, '#fff7a8', { op: .45 }); s.path('M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z', '#fffbd8', { stroke: '#c99a2e', sw: 1.2 }); });
  [['a', '#fff6ee'], ['b', '#ffc2d4'], ['c', '#ffe27a']].forEach(([n, c]) => mk('blumen-' + n, (s) => { for (const [x, h] of [[-9, 11], [0, 17], [9, 12], [-3, 8], [13, 7]]) { s.line(`M${x * .5} 0Q${x * .8} ${-h * .5} ${x} ${-h}`, '#3f6f2c', 1.8); flower(s, x, -h, c, 3.3); } tuft(s, 0, 1, '#4f7f34', 1.2); }));
  mk('blueten-blatt', (s) => petal(s, 0, 0, '#ffd9e2', .6, 1.3)); mk('blatt-weiss', (s) => petal(s, 0, 0, '#fff6ee', -.4, 1.2));
  for (const [n, c, d] of [['falter-a', '#f2a63c', '#ffe27a'], ['falter-b', '#6fb6e0', '#d6f2ff']]) mk(n, (s) => { s.path('M0 0Q-13 -12 -11 -1Q-13 9 0 2Z', c, { sw: 1.6 }); s.path('M0 0Q13 -12 11 -1Q13 9 0 2Z', c, { sw: 1.6 }); s.circ(-6, -2, 2, d); s.circ(6, -2, 2, d); s.line('M0 -4L0 5', INK, 2.6); });
  mk('lichtfleck', (s) => { s.ell(0, 0, 30, 15, '#fff2a0', { op: .2 }); s.ell(4, -2, 16, 8, '#fff8c8', { op: .28 }); });
  mk('klangspiel', (s) => { s.line('M0 0L0 12', INK, 1.6); s.path('M-13 12L13 12L10 17L-10 17Z', '#8a5c3a', { sw: 1.8 }); for (const [x, h] of [[-9, 18], [-3, 25], [3, 21], [9, 15]]) { s.line(`M${x} 17L${x} 23`, INK, 1.2); s.path(`M${x - 2.4} 23L${x + 2.4} 23L${x + 2.4} ${23 + h}L${x - 2.4} ${23 + h}Z`, '#f2c14e', { sw: 1.4 }); } });
  mk('band-rot', (s) => s.path('M-2 0Q8 14 2 26Q-2 36 6 44L-1 41L-6 47Q-9 34 -4 25Q2 13 -5 2Z', '#e0684f', { sw: 1.6 }));
  mk('band-weiss', (s) => s.path('M-2 0Q8 14 2 26Q-2 36 6 44L-1 41L-6 47Q-9 34 -4 25Q2 13 -5 2Z', '#fff6ee', { sw: 1.6 }));
  mk('wasserring', (s) => s.ell(0, 0, 14, 6, null, { stroke: '#e9fffa', sw: 2 }));
  // Leier: schwingende Saite, Vogel
  mk('saite-schwing', (s) => { s.line('M0 -60Q8 0 0 60', '#fff8d0', 2.2, { op: .9 }); s.line('M0 -60Q-8 0 0 60', '#fff8d0', 2.2, { op: .5 }); });
  for (const [n, c, b] of [['vogel-blau', '#5a9fd0', '#d6f2ff'], ['vogel-rot', '#e0684f', '#ffe0c0'], ['vogel-gold', '#f2b632', '#fff0b0']]) mk(n, (s) => { s.path('M-7 -6Q-4 -15 4 -13Q10 -10 8 -3Q4 3 -3 1L-13 3L-8 -2Z', c, { sw: 1.8 }); s.path('M-1 -5Q3 0 7 -4Q4 2 -2 0Z', b, { no: true }); s.circ(3.5, -9, 1.5, INK); s.path('M8 -10L13 -8L8 -6Z', '#ffb02e', { sw: 1.2 }); s.line('M-2 1L-2 4M2 1L2 4', INK, 1.2); });
  // Trommelpilze (Ursprung Stielfuss), drei Groessen
  for (const [n, w, h, c] of [['pilz-gross', 30, 46, '#e0684f'], ['pilz-mittel', 23, 34, '#f2a63c'], ['pilz-klein', 17, 24, '#c96a9a']]) mk(n, (s) => {
    s.shadow(4, 1, w * .7, 6);
    s.path(`M${-w * .32} 0Q${-w * .18} ${-h * .5} ${-w * .26} ${-h}L${w * .26} ${-h}Q${w * .18} ${-h * .5} ${w * .34} 0Q0 5 ${-w * .32} 0Z`, '#f6e2bd', { sw: 3 });
    s.path(`M${-w} ${-h}Q${-w * .9} ${-h - w * .85} 0 ${-h - w * .9}Q${w * .9} ${-h - w * .85} ${w} ${-h}Q0 ${-h + w * .32} ${-w} ${-h}Z`, c, { sw: 3.4 });
    s.ell(0, -h - w * .52, w * .62, w * .28, '#f6e2bd', { stroke: INK, sw: 2.2 }); s.ell(0, -h - w * .52, w * .34, w * .14, '#fff6e0');
    for (const [x, y] of [[-.72, -.2], [.72, -.22], [-.4, -.05], [.34, -.04]]) s.circ(x * w, -h + y * w, w * .09, '#fff6ee');
    s.line(`M${-w * .16} ${-h * .5}Q${-w * .08} ${-h * .44} 0 ${-h * .5}M${w * .06} ${-h * .5}Q${w * .12} ${-h * .44} ${w * .2} ${-h * .5}`, INK, 1.8); });
  mk('brunnen-deckel', (s) => { s.ell(0, 3, 27, 11, '#7d8a74', { stroke: INK, sw: 3 }); s.ell(0, 0, 27, 11, '#c8d3bd', { stroke: INK, sw: 3 }); s.line('M-8 -8L-2 -1L-7 5M-2 -1L14 3', INK, 1.8); s.path(cloud(14, -4, 8, 4, 7), '#6ba23f', { sw: 1.4 }); });
  mk('klopf', (s) => { for (const [x, y, r] of [[-30, 0, 3.4], [-19, 6, 2.4], [22, 5, 3], [31, -2, 2.4], [6, 9, 2]]) s.circ(x, y, r, '#e6e8c8', { stroke: INK, sw: 1.2 }); s.line('M-28 9Q-36 10 -41 3M28 10Q37 11 42 3', '#fff8d8', 2.6); });
  mk('klopf-welle', (s) => { s.ell(0, 0, 46, 22, null, { stroke: '#ffd86a', sw: 3 }); s.ell(0, 0, 34, 16, null, { stroke: '#fff0b0', sw: 2 }); });
  mk('kroete-augen', (s) => { s.circ(0, 0, 6, '#fffbe8', { stroke: INK, sw: 2.2 }); s.circ(1.5, .5, 3, INK); s.circ(2.5, -.8, 1, '#ffffff'); });
  mk('seufzer', (s) => { s.circ(0, 0, 4, '#fffdf4', { stroke: INK, sw: 1.2 }); s.circ(8, -5, 6, '#fffdf4', { stroke: INK, sw: 1.2 }); });
  return F;
}
export const POS = {
  steine: STONES.map((t) => ({ nr: t.i + 1, name: t.name, x: t.x, y: t.base, mitte: [t.cx, t.cy], rune: t.ry, kopf: t.base - t.h, kacheln: [t.tile, [t.tile[0], t.tile[1] + 1]] })),
  blumen: [['a', 70, 92], ['b', 345, 118], ['c', 420, 75], ['a', 436, 186], ['b', 650, 96], ['c', 690, 196], ['b', 72, 290], ['a', 190, 270], ['c', 350, 320], ['a', 248, 394], ['b', 350, 560], ['c', 180, 590], ['a', 520, 300], ['b', 650, 560], ['c', 700, 596], ['a', 826, 330], ['b', 682, 418], ['c', 96, 330], ['b', 510, 440], ['a', 635, 180], ['b', 790, 230], ['a', 360, 185], ['c', 830, 200], ['a', -110, 290], ['b', -30, 560], ['c', 900, 130], ['a', 940, 420], ['b', 1120, 380], ['c', -200, 390], ['a', 300, 640], ['b', 720, 650]].map(([n, x, y]) => ['blumen-' + n, x, y]),
  pilze: [['pilz-mittel', 66, 408], ['pilz-gross', 104, 428], ['pilz-klein', 70, 442]],
  deckel: [['brunnen-deckel', 301, 431]], brunnenlicht: [290, 448],
  saiten: SAITEN.map((w) => [(w.x0 + w.x1) / 2, (w.y0 + w.y1) / 2]),
  voegel: [['vogel-blau', 501.5, 40], ['vogel-rot', 523, 56], ['vogel-gold', 543, 34], ['vogel-blau', 561, 66], ['vogel-rot', 570, -3]],
  kroeteAugen: [[590, 556]], seufzer: [[615, 536]],
  fall: [[40, 60], [130, 70], [210, 40], [280, 90], [486, 40], [600, 50], [-120, 60], [-230, 100], [910, 80], [1100, 120], [720, 40], [380, 30], [460, 200], [650, 30], [990, 300], [-60, 300]],
  falter: [['falter-a', 200, 350], ['falter-b', 505, 290], ['falter-a', 660, 355], ['falter-b', -100, 200], ['falter-a', 940, 250], ['falter-b', 330, 560]],
  licht: [[180, 440], [350, 210], [520, 230], [680, 300], [400, 560], [830, 260], [-80, 180], [990, 520], [680, 560], [640, 90]],
  klangspiel: [['klangspiel', -14, 44], ['klangspiel', 224, 38], ['klangspiel', 985, 82]],
  baender: [['band-rot', 6, 52], ['band-weiss', 198, 42], ['band-rot', 178, 50], ['band-weiss', 456, 2], ['band-rot', 603, 2], ['band-rot', 1180, 110], ['band-weiss', -190, 40]],
  wasser: [[60, 572], [96, 560], [-70, 606], [-250, 630]],
};
export const MOTION = {
  takt: { bpm: 72, schlagS: 0.8333 },
  blumen: { periodeSchlaege: 2, winkelGrad: 9, drehpunkt: 'Figur-Ursprung', phaseSchlaege: 'x/160' },
  klangring: { periodeSchlaege: 3, ringe: 2, skalaVon: 0.18, skalaBis: 1.04, deckkraftVon: 0.95, deckkraftBis: 0 },
  kreis: { radiusPx: 104, radiusKacheln: 2.6, mitte: 'positions.steine[i].mitte', pulsSchlaege: 2, deckkraftVon: 0.7, deckkraftBis: 1 },
  noten: { jeStein: 3, periodeS: 2.6, hubPx: 46, seitePx: 16, start: 'Steinkopf' },
  singt: { hubPx: 2, periodeSchlaege: 1 },
  glimm: { periodeS: 2.4, deckkraftVon: 0.15, deckkraftBis: 0.9 },
  fest: { siegelHubPx: 4, siegelPeriodeS: 1.6, siegelUeberKopfPx: 18, bandUnterRunePx: 22 },
  lied: { dauerS: 1.4, funken: 9, versatzS: 0.07, bogenHubPx: 70 },
  turmschein: { periodeSchlaege: 2, deckkraftVon: 0.6, deckkraftBis: 1, versatzY: 13, ebene: 'unter dem Turm' },
  pilze: { periodeSchlaege: 1, stauchungY: 0.88, dehnungX: 1.07, phaseSchlaege: [0, 0.5, 0.25] },
  deckel: { periodeSchlaege: 8, dauerS: 0.6, hubPx: 14, kippGrad: 14 },
  klopfen: { periodeSchlaege: 8, dauerS: 0.7, hubPx: 7, orte: 'Brunnen (klopf-welle) und alle sieben Steinfuesse (klopf)' },
  saiten: { periodeSchlaege: 7, dauerS: 0.6, reihum: true },
  voegel: { huepfPeriodeSchlaege: 8, hubPx: 12, hinweis: 'fliegen beim Klopfen kurz auf' },
  kroete: { augenPeriodeS: 11, augenOffenS: 2.2, seufzerPeriodeS: 7 },
  fall: { periodeS: 7, hubPx: 150, driftPx: 60, drehGrad: 360 },
  falter: { periodeS: 9, radiusX: 34, radiusY: 18, fluegelS: 0.28, fluegelSkalaXmin: 0.3 },
  licht: { periodeS: 8, deckkraftVon: 0.15, deckkraftBis: 1, driftPx: 14 },
  klangspiel: { periodeSchlaege: 4, winkelGrad: 8 }, baender: { periodeSchlaege: 3, winkelGrad: 13 },
  wasser: { periodeS: 3.2, skalaVon: 0.3, skalaBis: 1.8 },
  reduzierteBewegung: 'alles steht; Kreise, Siegel und helle Runen bleiben sichtbar; Ringe, Noten, Fall entfallen',
};
const svg = (body, vb, w, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">\n${body}\n</svg>\n`;
if (process.argv[1].endsWith('gen.mjs')) {
  const sc = scene(), F = figures();
  fs.writeFileSync(D + 'singende-steine-scene.svg', svg(sc, '-340 -10 1580 680', 1580, 680));
  fs.mkdirSync(D + 'figures', { recursive: true });
  for (const [n, b] of Object.entries(F)) fs.writeFileSync(D + `figures/${n}.svg`, svg(b, '-120 -140 240 280', 240, 280));
  fs.writeFileSync(D + 'singende-steine-positions.json', JSON.stringify(POS, null, 1));
  fs.writeFileSync(D + 'singende-steine-motion.json', JSON.stringify(MOTION, null, 1));
  const path = new Set(); const WP = WEG.waypoints;
  for (let i = 1; i < WP.length; i++) { let [c, r] = WP[i - 1]; const [c1, r1] = WP[i]; for (;;) { if (c >= 0 && c < 20 && r >= 0 && r < 14) path.add(c + ',' + r); if (c === c1 && r === r1) break; c += Math.sign(c1 - c); r += Math.sign(r1 - r); } }
  const all = Object.values(HIND).flat().map((t) => t.join(','));
  const err = all.filter((k) => path.has(k)), dup = all.length - new Set(all).size, frei = 280 - path.size - new Set(all).size;
  fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ gruppen: HIND, wegkacheln: path.size, gesperrt: all.length, freieBauplaetze: frei }, null, 1));
  console.log({ weg: path.size, gesperrt: all.length, frei, aufWeg: err, dup, kB: Math.round(sc.length / 1024) });
}
