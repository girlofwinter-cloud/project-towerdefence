// Akt III "Drei Tore, eine Prophezeiung". Rahmen-px: Kachel 40, Feld ab (50,50), Bild viewBox -340 -10 1580 680.
// Grosse Idee: Das Orakel steht auf EINEM schlafenden Riesenhund. Drei Koepfe an den Toren, Pranken, Ruecken und Schwanz
// brechen aus dem Boden; drei Ketten laufen zur Quelle und ziehen beim Schliessen das Maul zu.
import fs from 'fs';
import { flatten } from './flatten.mjs';
const D = new URL('../', import.meta.url).pathname;
const K = '#2b1a10';
export const C = {
  g: '#c4704a', gL: '#d58a58', gD: '#ae5a42', gS: '#94453c', seat: '#dca073', seatL: '#efc095', seatD: '#a05a48',
  w: '#8a3550', wD: '#672443', wDD: '#4a1a38', wL: '#a84a5c',
  p: '#f1dcab', pL: '#fbedc6', pD: '#d8b780', pE: '#8d5f4a',
  s: '#b09aa6', sL: '#d9c7c4', sLL: '#f0e2d6', sD: '#7d6480', sDD: '#58435f',
  m: '#eee0cc', mL: '#fff6e4', mD: '#c3a9a0',
  q: '#2fc3bb', qL: '#8ff0dc', qLL: '#dcfff4', qD: '#14707c',
  gold: '#f2c14e', goldL: '#ffe8a0', goldD: '#b97a25', ember: '#ff8a2a', red: '#b5323c', redL: '#e0564c',
  cy: '#3d3a4f', cyL: '#57556a', ol: '#6f6a3c', olL: '#98904f', maw: '#3a0f22', tongue: '#c8455a', tongueL: '#e86d74',
  smoke: '#e9dcec',
};
let seed = 77; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const R = (a, b) => a + (b - a) * rnd();
const f = (n) => Math.round(n * 10) / 10;
const at = (o) => { let s = ''; for (const [k, v] of Object.entries(o)) if (v !== undefined) s += ` ${k}="${v}"`; return s; };
const st = (sw, stroke = K) => (sw ? { stroke, 'stroke-width': sw, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' } : {});
const P = (d, fill = 'none', sw = 0, o = {}) => `<path d="${d}"${at({ fill, ...st(sw), ...o })}/>`;
const L = (d, stroke, sw, o = {}) => `<path d="${d}"${at({ fill: 'none', stroke, 'stroke-width': sw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o })}/>`;
const E = (x, y, rx, ry, fill, sw = 0, o = {}) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"${at({ fill, ...st(sw), ...o })}/>`;
const Ci = (x, y, r, fill, sw = 0, o = {}) => E(x, y, r, r, fill, sw, o);
function smooth(pts, closed = true) {
  const n = pts.length, Q = (i) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = Q(i - 1), b = Q(i), c = Q(i + 1), e = Q(i + 2);
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
const blob = (x, y, rx, ry, n = 9, j = 0.14) => smooth(Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, k = 1 + R(-j, j); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }));
const halo = (x, y, rx, ry, c, op = 0.1) => [1, 0.72, 0.46].map((k) => E(x, y, rx * k, ry * k, c, 0, { opacity: op })).join('');
const star = (x, y, r, c = C.qLL, op = 1) => P(`M${f(x)} ${f(y - r)}Q${f(x + r * .14)} ${f(y - r * .14)} ${f(x + r * .7)} ${f(y)}Q${f(x + r * .14)} ${f(y + r * .14)} ${f(x)} ${f(y + r)}Q${f(x - r * .14)} ${f(y + r * .14)} ${f(x - r * .7)} ${f(y)}Q${f(x - r * .14)} ${f(y - r * .14)} ${f(x)} ${f(y - r)}Z`, c, 0, { opacity: op });
const shadow = (x, y, rx, ry, op = .34) => E(x, y, rx, ry, '#3a0f22', 0, { opacity: op });
const GLYPH = ['M-4 -5L4 -5L0 0L4 5M-4 5L0 0', 'M0 -6L0 6M0 -3L5 -6M0 2L-5 -1', 'M-4 4Q0 -9 4 4M-2 0L2 0', 'M-4 -5L4 5M4 -5L-4 5M0 -6L0 -2', 'M-3 -5Q6 -2 -3 1Q6 3 -2 6'];
export const glyph = (x, y, k, col, sw = 2, op = 1) => `<g transform="translate(${f(x)} ${f(y)})">${L(GLYPH[k % 5], col, sw, { opacity: op })}</g>`;

// ---------- Kacheln und Wege ----------
export const T = (c, r) => [70 + 40 * c, 70 + 40 * r];
const WPJ = [[10, 6], [10, 8], [4, 8], [4, 12], [15, 12], [15, 9], [13, 9]];
export const BRANCH = {
  links: [[0, 2], [3, 2], [3, 6], [10, 6]],
  oben: [[10, 1], [7, 1], [7, 4], [10, 4], [10, 6]],
  rechts: [[19, 2], [16, 2], [16, 6], [10, 6]],
};
export const ROUTES = {
  links: [[-1, 2], ...BRANCH.links.slice(1), ...WPJ.slice(1)],
  oben: [[10, -1], [10, 1], ...BRANCH.oben.slice(1), ...WPJ.slice(1)],
  rechts: [[20, 2], ...BRANCH.rechts.slice(1), ...WPJ.slice(1)],
};
export const pathTiles = (() => {
  const s = new Set();
  for (const wp of Object.values(ROUTES)) for (let i = 1; i < wp.length; i++) {
    let [c, r] = wp[i - 1]; const [c1, r1] = wp[i];
    for (;;) { if (c >= 0 && c < 20 && r >= 0 && r < 14) s.add(c + ',' + r); if (c === c1 && r === r1) break; c += Math.sign(c1 - c); r += Math.sign(r1 - r); }
  }
  return s;
})();
function roundPts(wp, rad = 17) {
  const out = [wp[0]];
  for (let i = 1; i < wp.length - 1; i++) {
    const a = wp[i - 1], b = wp[i], c = wp[i + 1];
    const u = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    const i1 = u(b, a), o1 = u(b, c);
    for (let k = 0; k <= 4; k++) { const t = k / 4, m = 1 - t; const p0 = [b[0] + i1[0] * rad, b[1] + i1[1] * rad], p2 = [b[0] + o1[0] * rad, b[1] + o1[1] * rad]; out.push([m * m * p0[0] + 2 * m * t * b[0] + t * t * p2[0], m * m * p0[1] + 2 * m * t * b[1] + t * t * p2[1]]); }
  }
  out.push(wp.at(-1)); return out;
}
function densify(pts, step = 12) {
  const out = [];
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay); if (l < .5) continue;
    const n = Math.max(1, Math.round(l / step));
    for (let k = out.length ? 1 : 0; k <= n; k++) out.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n, (bx - ax) / l, (by - ay) / l]);
  }
  return out;
}
const px = (wp) => wp.map(([c, r]) => T(c, r));
function spineOf(name, wp) {
  const p = px(wp); p[0] = { links: [30, 150], oben: [470, 100], rechts: [870, 150] }[name]; p[p.length - 1] = [568, 430];
  return densify(roundPts(p));
}
export const SPINE = Object.fromEntries(Object.entries(ROUTES).map(([k, v]) => [k, spineOf(k, v)]));
export const ASTE = Object.fromEntries(Object.entries(BRANCH).map(([k, wp]) => {
  const p = px(wp); if (k === 'links') p[0] = [50, 150]; if (k === 'rechts') p[0] = [850, 150];
  const e = p.at(-1); p[p.length - 1] = [e[0] + (k === 'links' ? -24 : k === 'rechts' ? 24 : 0), e[1] - (k === 'oben' ? 24 : 0)];
  return [k, 'M' + roundPts(p).map((q) => `${f(q[0])} ${f(q[1])}`).join('L')];
}));
function ribbon(pts, half, jit, sd) {
  const side = (s) => pts.map((p, i) => { const w = half + Math.sin(i * .83 + sd + s) * jit + Math.sin(i * .31 + s * 2) * jit; return [p[0] - p[3] * w * s, p[1] + p[2] * w * s]; });
  return smooth([...side(1), ...side(-1).reverse()]);
}
function paths() {
  let s = ''; const all = Object.values(SPINE);
  for (const pts of all) s += P(ribbon(pts, 24.5, 1.6, 1), '#4a1a38', 0, { opacity: .35 });
  for (const pts of all) s += P(ribbon(pts, 19.8, 1.4, 2), C.pD, 5);
  for (const pts of all) s += P(ribbon(pts, 19.8, 1.4, 2), C.pD);
  for (const pts of all) s += P(ribbon(pts, 15.5, 1.5, 4), C.p);
  const seen = [];
  for (const pts of all) pts.forEach((p, i) => {
    if (seen.some((q) => Math.abs(q[0] - p[0]) < 7 && Math.abs(q[1] - p[1]) < 7)) return; seen.push(p);
    if (i % 2 === 0) s += P(blob(p[0] + R(-6, 6), p[1] + R(-6, 6), R(4.5, 8.5), R(3.2, 6), 6, .25), rnd() < .55 ? C.pL : '#e3c690', 0, { opacity: .85 });
    if (i % 3 === 1) s += E(p[0] + R(-11, 11), p[1] + R(-11, 11), R(1.2, 2.6), R(1, 2), C.pE, 0, { opacity: .65 });
    if (i % 5 === 2) { const nx = -p[3], ny = p[2]; for (const d of [-1, 1]) { const x = p[0] + nx * 5 * d + p[2] * 5 * d, y = p[1] + ny * 5 * d + p[3] * 5 * d; s += E(x, y, p[2] ? 3.4 : 2.2, p[2] ? 2.2 : 3.4, '#c29a6a', 0, { opacity: .75 }); } }
  });
  return s;
}

// ---------- Ketten (flach im Boden, laufen unter den Wegen durch) ----------
export const CHAINS = {
  links: [[512, 446], [430, 392], [330, 372], [232, 352], [150, 300], [104, 246], [80, 222]],
  oben: [[528, 432], [556, 374], [606, 318], [596, 250], [560, 196], [516, 150], [496, 140]],
  rechts: [[550, 446], [630, 402], [700, 366], [756, 318], [792, 270], [818, 224]],
};
const chainPath = (k) => smooth(CHAINS[k], false);
function chains() {
  let s = '';
  for (const k of Object.keys(CHAINS)) {
    const d = chainPath(k);
    s += L(d, '#4a1a38', 13, { opacity: .3 });
    const pts = densify(CHAINS[k], 13);
    pts.forEach((p, i) => {
      const a = Math.atan2(p[3], p[2]) * 180 / Math.PI, w = i % 2 ? 6.5 : 9.5, h = i % 2 ? 2.2 : 6;
      s += `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(a)})">` + E(0, 0, w, h, 'none', 0, { stroke: K, 'stroke-width': 5.6 }) + E(0, 0, w, h, 'none', 0, { stroke: i % 4 === 0 ? C.gold : C.goldD, 'stroke-width': 2.8 }) + '</g>';
    });
  }
  return s;
}

// ---------- Bauteile ----------
function cypress(x, y, h = 70, w = 22) {
  let s = shadow(x + 8, y, w * .8, w * .26);
  s += P(`M${x - 3} ${y}L${x + 3} ${y}L${x + 2} ${y - 9}L${x - 2} ${y - 9}Z`, C.pE, 2);
  s += P(`M${x} ${y - h}C${f(x + w * .25)} ${f(y - h * .85)} ${f(x + w * .62)} ${f(y - h * .45)} ${f(x + w * .45)} ${f(y - h * .2)}Q${f(x + w * .3)} ${y - 4} ${x} ${y - 5}Q${f(x - w * .3)} ${y - 4} ${f(x - w * .45)} ${f(y - h * .2)}C${f(x - w * .62)} ${f(y - h * .45)} ${f(x - w * .25)} ${f(y - h * .85)} ${x} ${y - h}Z`, C.cy, 2.6);
  s += P(`M${x - 1} ${f(y - h * .9)}C${f(x - w * .28)} ${f(y - h * .72)} ${f(x - w * .4)} ${f(y - h * .4)} ${f(x - w * .24)} ${f(y - h * .18)}Q${f(x - w * .12)} ${f(y - h * .45)} ${x - 1} ${f(y - h * .9)}Z`, C.cyL);
  s += L(`M${f(x - w * .2)} ${f(y - h * .66)}q4 4 9 1M${f(x - w * .28)} ${f(y - h * .38)}q6 5 13 1`, C.wL, 1.6, { opacity: .6 });
  return s;
}
function olive(x, y, k = 1) {
  let s = shadow(x + 6, y, 24 * k, 7 * k);
  s += P(`M${x - 6 * k} ${y}Q${x - 2 * k} ${y - 11 * k} ${x - 7 * k} ${y - 22 * k}L${x} ${y - 18 * k}L${x + 7 * k} ${y - 25 * k}Q${x + 2 * k} ${y - 12 * k} ${x + 6 * k} ${y}Z`, C.pE, 2.4);
  for (const [dx, dy, r] of [[-13, -30, 13], [13, -32, 13], [0, -44, 15], [-3, -34, 13]]) s += P(blob(x + dx * k, y + dy * k, r * k, r * .8 * k, 9, .12), C.ol, 2.4);
  for (let i = 0; i < 9; i++) s += P(blob(x + R(-18, 16) * k, y + R(-50, -30) * k, 4 * k, 2.4 * k, 5, .2), C.olL);
  return s;
}
function column(x, y, h, w = 20, o = {}) {
  const hw = w / 2, t = y - h; let s = shadow(x + 7, y + 1, hw * 1.8, hw * .55);
  s += P(`M${x - hw} ${y - 6}Q${x - hw * .85} ${(y + t) / 2} ${x - hw * .8} ${t + 8}L${x + hw * .8} ${t + 8}Q${x + hw * .85} ${(y + t) / 2} ${x + hw} ${y - 6}Z`, C.m, 2.4);
  s += P(`M${x + hw * .15} ${y - 8}L${x + hw * .2} ${t + 10}L${x + hw * .72} ${t + 10}L${x + hw * .9} ${y - 8}Z`, C.mD);
  for (const k of [-.45, -.08]) s += L(`M${f(x + hw * k)} ${y - 10}L${f(x + hw * k * .9)} ${t + 13}`, C.mD, 1.6);
  s += P(`M${x - hw - 5} ${y}L${x - hw - 3} ${y - 7}Q${x} ${y - 10} ${x + hw + 3} ${y - 7}L${x + hw + 5} ${y}Q${x} ${y + 3} ${x - hw - 5} ${y}Z`, C.mL, 2.4);
  if (o.broken) s += P(`M${x - hw * .8} ${t + 10}L${x - hw * .65} ${t - 1}L${x - hw * .1} ${t + 5}L${x + hw * .35} ${t - 6}L${x + hw * .8} ${t + 10}Z`, C.mL, 2.4);
  else {
    s += P(`M${x - hw - 6} ${t + 8}L${x - hw - 5} ${t}Q${x} ${t - 4} ${x + hw + 5} ${t}L${x + hw + 6} ${t + 8}Q${x} ${t + 11} ${x - hw - 6} ${t + 8}Z`, C.mL, 2.4);
    for (const d of [-1, 1]) s += Ci(x + d * (hw + 2), t + 9, 4, C.m, 1.8) + Ci(x + d * (hw + 2), t + 9, 1.2, K);
    if (o.band) s += P(`M${x - hw * .8} ${t + 16}L${x + hw * .8} ${t + 16}L${x + hw * .82} ${t + 23}L${x - hw * .82} ${t + 23}Z`, C.red, 1.8);
  }
  return s;
}
function stele(x, y, w, h, k = 0) {
  let s = shadow(x + 7, y + 1, w * .75, w * .2);
  s += P(`M${x - w / 2} ${y - 2}L${f(x - w / 2 + 2)} ${y - h + 8}Q${x} ${y - h - 9} ${f(x + w / 2 - 1)} ${y - h + 6}L${x + w / 2} ${y - 2}Q${x} ${y + 3} ${x - w / 2} ${y - 2}Z`, C.s, 2.8);
  s += P(`M${f(x + w * .2)} ${y - 3}L${f(x + w * .2)} ${y - h + 2}Q${f(x + w * .4)} ${y - h + 4} ${f(x + w / 2 - 3)} ${y - h + 9}L${f(x + w / 2 - 2)} ${y - 4}Z`, C.sD);
  s += L(`M${f(x - w / 2 + 5)} ${y - 6}L${f(x - w / 2 + 6)} ${y - h + 9}Q${x - 4} ${y - h - 2} ${x} ${y - h - 3}`, C.sLL, 2);
  for (let i = 0; i < Math.floor((h - 18) / 13); i++) for (let j = -1; j <= 1; j += 2) s += glyph(x + j * w * .18 - 2, y - h + 17 + i * 13, k + i * 2 + j + 3, C.qD, 2.2);
  return s;
}
function tripod(x, y, k = 1) {
  let s = shadow(x + 3, y + 1, 17 * k, 5 * k);
  const legs = `M${x - 12 * k} ${y}L${x - 5 * k} ${y - 22 * k}M${x + 12 * k} ${y}L${x + 5 * k} ${y - 22 * k}M${x} ${y - 3}L${x} ${y - 22 * k}`;
  s += L(legs, K, 6 * k) + L(legs, C.goldD, 2.6 * k);
  s += P(`M${x - 17 * k} ${y - 29 * k}Q${x - 13 * k} ${y - 17 * k} ${x} ${y - 17 * k}Q${x + 13 * k} ${y - 17 * k} ${x + 17 * k} ${y - 29 * k}Z`, C.gold, 2.4);
  s += E(x, y - 29 * k, 17 * k, 4.6 * k, C.goldD, 2.4) + E(x, y - 29 * k, 12 * k, 2.8 * k, C.ember, 0);
  return s;
}
function amphora(x, y, k = 1, c = '#d9713f') {
  let s = shadow(x + 3, y, 9 * k, 3 * k);
  s += P(`M${x - 3 * k} ${y}C${x - 14 * k} ${y - 8 * k} ${x - 9 * k} ${y - 19 * k} ${x - 3 * k} ${y - 20 * k}L${x - 4 * k} ${y - 25 * k}L${x + 4 * k} ${y - 25 * k}L${x + 3 * k} ${y - 20 * k}C${x + 9 * k} ${y - 19 * k} ${x + 14 * k} ${y - 8 * k} ${x + 3 * k} ${y}Z`, c, 2);
  s += L(`M${x - 4 * k} ${y - 24 * k}Q${x - 12 * k} ${y - 22 * k} ${x - 7 * k} ${y - 16 * k}M${x + 4 * k} ${y - 24 * k}Q${x + 12 * k} ${y - 22 * k} ${x + 7 * k} ${y - 16 * k}`, K, 2);
  s += L(`M${x - 8 * k} ${y - 11 * k}l${4 * k} ${-3 * k}l${4 * k} ${3 * k}l${4 * k} ${-3 * k}l${4 * k} ${3 * k}`, C.wD, 1.8);
  return s;
}
function spectator(x, y, k = 1, lean = 0) {
  let s = shadow(x + 5 * k, y + 1, 25 * k, 7 * k);
  s += P(`M${x - 21 * k} ${y}L${x - 19 * k} ${y - 36 * k}Q${x} ${y - 40 * k} ${x + 19 * k} ${y - 36 * k}L${x + 21 * k} ${y}Q${x} ${y + 3} ${x - 21 * k} ${y}Z`, C.seatD, 2.6);
  s += P(`M${x - 14 * k} ${y - 5 * k}Q${x - 14 * k} ${y - 30 * k} ${x - 8 * k + lean} ${y - 46 * k}Q${x + lean} ${y - 52 * k} ${x + 8 * k + lean} ${y - 46 * k}Q${x + 14 * k} ${y - 30 * k} ${x + 15 * k} ${y - 5 * k}Z`, C.m, 2.6);
  s += P(`M${x + 2 * k} ${y - 7 * k}Q${x + 3 * k} ${y - 28 * k} ${x + 8 * k + lean} ${y - 43 * k}Q${x + 12 * k} ${y - 30 * k} ${x + 13 * k} ${y - 7 * k}Z`, C.mD);
  s += L(`M${x - 11 * k} ${y - 29 * k}Q${x} ${y - 16 * k} ${x + 11 * k} ${y - 14 * k}M${x - 8 * k} ${y - 5 * k}q2 ${-9 * k} 7 ${-14 * k}`, C.seatD, 2);
  s += P(`M${x - 11 * k} ${y - 12 * k}Q${x} ${y - 7 * k} ${x + 11 * k} ${y - 12 * k}L${x + 11 * k} ${y - 7 * k}Q${x} ${y - 3 * k} ${x - 11 * k} ${y - 7 * k}Z`, C.sLL, 2);
  const hx = x + lean * 1.3, hy = y - 57 * k;
  s += P(`M${hx - 9 * k} ${hy}C${hx - 10 * k} ${hy - 13 * k} ${hx + 10 * k} ${hy - 13 * k} ${hx + 9 * k} ${hy}C${hx + 9 * k} ${hy + 13 * k} ${hx - 9 * k} ${hy + 13 * k} ${hx - 9 * k} ${hy}Z`, C.mL, 2.6);
  s += P(`M${hx - 10 * k} ${hy - 2 * k}C${hx - 12 * k} ${hy - 17 * k} ${hx + 12 * k} ${hy - 17 * k} ${hx + 10 * k} ${hy - 2 * k}Q${hx} ${hy - 9 * k} ${hx - 10 * k} ${hy - 2 * k}Z`, C.m, 2.2);
  s += L(`M${hx - 5 * k} ${hy + 1}q2 2 4 0M${hx + 2 * k} ${hy + 1}q2 2 4 0`, K, 1.6);
  return s;
}
function arc(cx, cy, r, a0, a1, th, fill, sw = 2.4, o = {}) {
  const pt = (rr, a) => [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .72];
  const n = Math.max(3, Math.round((a1 - a0) * r / 40));
  const outer = [], inner = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; outer.push(pt(r + th + R(-1.5, 1.5), a)); inner.unshift(pt(r + R(-1.5, 1.5), a)); }
  return P(smooth(outer, false) + 'L' + smooth(inner, false).slice(1) + 'Z', fill, sw, o);
}
function theatre(x, y, w, h, dir) {
  let s = P(`M${x + 1} ${y + 8}Q${x + w / 2} ${y - 2} ${x + w - 1} ${y + 6}L${x + w - 2} ${y + h - 4}Q${x + w / 2} ${y + h + 3} ${x + 2} ${y + h - 4}Z`, C.seatD, 3);
  for (let i = 0; i < 4; i++) {
    const hh = (h - 14) / 4, yy = y + 8 + i * hh, b = 8 * dir;
    s += P(`M${x + 3} ${yy + (dir > 0 ? 0 : -b)}Q${x + w / 2} ${yy + 1} ${x + w - 3} ${yy + (dir > 0 ? b : 0)}L${x + w - 4} ${yy + hh - 4 + (dir > 0 ? b : 0)}Q${x + w / 2} ${yy + hh - 3} ${x + 4} ${yy + hh - 4 + (dir > 0 ? 0 : -b)}Z`, i % 2 ? C.seat : C.seatL, 2);
  }
  return s;
}
function tent(x, y, k, c1, c2) {
  let s = shadow(x + 6, y + 1, 30 * k, 7 * k);
  s += P(`M${x - 30 * k} ${y}Q${x - 14 * k} ${y - 18 * k} ${x} ${y - 38 * k}Q${x + 14 * k} ${y - 18 * k} ${x + 30 * k} ${y}Q${x} ${y + 3} ${x - 30 * k} ${y}Z`, c1, 2.6);
  s += P(`M${x} ${y - 36 * k}Q${x + 9 * k} ${y - 18 * k} ${x + 14 * k} ${y}L${x + 28 * k} ${y - 1}Q${x + 13 * k} ${y - 18 * k} ${x} ${y - 36 * k}Z`, c2);
  s += P(`M${x - 9 * k} ${y}Q${x - 2 * k} ${y - 12 * k} ${x} ${y - 24 * k}Q${x + 3 * k} ${y - 12 * k} ${x + 9 * k} ${y}Z`, C.maw, 2);
  s += L(`M${x} ${y - 37 * k}v${-9 * k}`, K, 2) + P(`M${x} ${y - 46 * k}l${13 * k} ${3 * k}l${-13 * k} ${4 * k}Z`, C.q, 1.6);
  return s;
}
function pilgrim(x, y, col, k = 1) {
  return shadow(x + 3, y, 8 * k, 2.6 * k) + P(`M${x - 8 * k} ${y}Q${x - 6 * k} ${y - 16 * k} ${x} ${y - 17 * k}Q${x + 6 * k} ${y - 16 * k} ${x + 8 * k} ${y}Z`, col, 2)
    + Ci(x, y - 20 * k, 6 * k, '#f0c296', 2) + P(`M${x - 7 * k} ${y - 19 * k}Q${x} ${y - 33 * k} ${x + 7 * k} ${y - 19 * k}Q${x} ${y - 24 * k} ${x - 7 * k} ${y - 19 * k}Z`, col, 2);
}
function raven(x, y, k = 1, flip = 1) {
  const q = (d) => d;
  let s = shadow(x + 2, y + 1, 8 * k, 2.4 * k, .25) + `<g transform="translate(${x} ${y}) scale(${k})">`;
  const m = (d) => flip < 0 ? d.replace(/([MLQ ])(-?[\d.]+) (-?[\d.]+)/g, (a, c, px2, py) => `${c}${-px2} ${py}`) : q(d);
  s += L(m('M-2 -3L-2 1M3 -3L3 1'), K, 1.6);
  s += P(m('M-13 -3Q-10 -12 0 -13Q8 -14 8 -9Q7 -2 -3 -3L-14 1Z'), '#2f2440', 1.8);
  s += Ci(flip * 7, -13, 4.6, '#2f2440', 1.8) + P(m('M10 -14L17 -12L10 -10Z'), C.gold, 1.2) + Ci(flip * 8, -14, 1.2, C.qLL);
  s += P(m('M-8 -8Q-2 -12 4 -8Q-2 -5 -11 -3Z'), '#4b3d66');
  return s + '</g>';
}
function rock(x, y, k = 1) {
  return shadow(x + 4, y + 2, 15 * k, 4 * k) + P(`M${x - 14 * k} ${y}L${x - 11 * k} ${y - 11 * k}L${x - 2 * k} ${y - 16 * k}L${x + 10 * k} ${y - 12 * k}L${x + 15 * k} ${y}Q${x} ${y + 4} ${x - 14 * k} ${y}Z`, C.sD, 2.4) + P(`M${x - 10 * k} ${y - 10 * k}L${x - 2 * k} ${y - 14 * k}L${x} ${y - 8 * k}L${x - 9 * k} ${y - 2 * k}Z`, C.s);
}
const rubble = (x, y, n, rx, ry) => Array.from({ length: n }, () => { const a = R(0, 6.28); return P(blob(x + Math.cos(a) * rx, y + Math.sin(a) * ry, R(3, 7), R(2, 4.5), 5, .3), rnd() < .5 ? C.sD : C.seatD, 1.6); }).join('');

// ---------- Der Riesenhund unter dem Boden ----------
// Pranke, blickt nach rechts; Ursprung = Kachelecke links oben ihres 2x2-Blocks (80x80), ragt links aus dem Feld
function paw() {
  let s = P(blob(14, 48, 76, 36, 12, .1), C.gS, 0, { opacity: .7 });
  s += shadow(20, 68, 70, 13, .4);
  s += P('M-86 14Q-40 -2 4 10Q34 6 52 20Q76 24 78 44Q80 60 64 66Q58 76 40 70Q30 78 14 72Q-4 78 -20 70Q-52 74 -90 64Z', C.s, 3.4);
  s += P('M-86 50Q-40 58 -10 56Q30 62 72 54Q66 66 62 66Q56 74 40 68Q30 76 14 70Q-4 76 -20 68Q-52 72 -88 62Z', C.sD);
  s += P('M-78 18Q-36 4 6 16Q28 12 46 22Q22 20 4 25Q-34 16 -78 30Z', C.sLL);
  // Zehen
  for (const [x, y] of [[50, 24], [58, 42], [46, 58]]) {
    s += P(`M${x - 18} ${y - 8}Q${x + 4} ${y - 14} ${x + 18} ${y - 2}Q${x + 20} ${y + 9} ${x + 4} ${y + 10}Q${x - 10} ${y + 11} ${x - 18} ${y + 6}`, C.sL, 2.8);
    s += P(`M${x + 16} ${y}Q${x + 29} ${y - 1} ${x + 31} ${y + 11}Q${x + 23} ${y + 6} ${x + 14} ${y + 8}Z`, C.sDD, 2.4);
  }
  s += L('M-60 22l12 10l-4 12l10 9M-18 14l4 12l12 5', C.sDD, 2.2) + L('M-46 46q10 5 24 2M-8 40q8 4 18 1', C.sD, 3);
  s += P(blob(-30, 24, 13, 6, 7, .3), C.olL, 1.6) + P(blob(-66, 42, 10, 6, 7, .3), C.ol, 1.6) + P(blob(10, 20, 6, 3, 6, .3), C.olL, 1.2);
  // Armreif mit Runen
  s += P('M-58 6Q-42 36 -54 72L-38 72Q-26 36 -42 4Z', C.gold, 2.8) + glyph(-48, 26, 1, C.wD, 2.4) + glyph(-46, 48, 3, C.wD, 2.4);
  s += rubble(34, 40, 6, 52, 34);
  return s;
}
// Ruecken: Huegel aus Steinfell mit Wirbelkamm, Pilgerzelt und Leiter. Ursprung = Mitte (570,190), 160x120
function back() {
  let s = P(blob(0, 14, 92, 52, 14, .08), C.gS, 0, { opacity: .75 }) + shadow(6, 46, 84, 18, .42);
  s += P('M-80 34C-84 8 -62 -26 -34 -36C-16 -50 22 -52 40 -38C66 -34 82 -6 78 30Q76 46 62 48Q46 58 30 50Q10 60 -12 52Q-30 62 -46 52Q-72 56 -80 34Z', C.s, 3.6);
  s += P('M-74 36C-52 46 -20 38 10 42C40 46 66 36 76 20Q78 44 62 46Q46 56 30 48Q10 58 -12 50Q-30 60 -46 50Q-70 52 -74 36Z', C.sD);
  s += P('M-66 0C-52 -26 -26 -36 -14 -40C-32 -24 -46 -8 -52 14Z', C.sL);
  // Fellwellen
  for (const [x, y, n] of [[-58, 18, 4], [-36, 34, 5], [26, 30, 4], [46, 8, 3], [-44, -6, 2], [14, 12, 3]]) for (let i = 0; i < n; i++) s += L(`M${x + i * 11} ${y + (i % 2) * 3}q6 3 7 11`, i % 3 ? C.sD : C.sDD, 2.4);
  // Schulterblaetter
  s += L('M-56 10Q-40 -18 -12 -8M22 -6Q50 -18 62 14', C.sDD, 2.8) + L('M-54 7Q-40 -20 -14 -11M24 -9Q48 -20 60 8', C.sL, 2);
  // Wirbelkamm
  for (const [x, y, k] of [[-28, 24, .8], [-16, 4, 1], [-2, -18, 1.15], [14, -34, 1.05], [33, -38, .85]]) s += shadow(x + 6, y + 2, 11 * k, 4 * k, .35) + P(`M${x - 11 * k} ${y}Q${x - 6 * k} ${y - 14 * k} ${x + 5 * k} ${y - 24 * k}Q${x + 6 * k} ${y - 10 * k} ${x + 11 * k} ${y - 1}Q${x} ${y + 5} ${x - 11 * k} ${y}Z`, C.sDD, 2.8) + L(`M${x - 6 * k} ${y - 3}Q${x - 3 * k} ${y - 13 * k} ${x + 3 * k} ${y - 19 * k}`, C.sL, 2);
  // Pilger, die nicht wissen, worauf sie zelten
  s += tent(46, 8, .62, C.red, C.wD) + pilgrim(63, 26, '#2f7f86', .62);
  s += P('M-48 -10q-4 -2 -2 -7q5 -5 11 0q2 5 -2 7Z', C.goldD, 1.6) + Ci(-45, -19, 3, C.ember) + pilgrim(-58, -2, C.gold, .6);
  // Leiter
  s += L('M58 50L46 18M68 47L56 15', K, 4) + L('M58 50L46 18M68 47L56 15', C.goldD, 1.8) + [0, 1, 2, 3].map((i) => L(`M${55.5 - i * 3} ${43 - i * 8}l10 -3`, K, 2.4)).join('');
  s += P(blob(-20, -28, 13, 7, 7, .3), C.olL, 1.6) + P(blob(-70, 24, 9, 5, 6, .3), C.ol, 1.4) + P(blob(70, 36, 8, 5, 6, .3), C.ol, 1.4);
  for (const [x, y] of [[-24, -32], [-14, -27], [-66, 22]]) s += Ci(x, y, 2.2, C.redL, 1);
  s += rubble(0, 20, 9, 86, 40);
  return s;
}
// Schwanz: Wurzel (Ursprung) bricht aus dem Boden, Spitze nach rechts. Block [6..9,10..11]
function tailRoot() { return P(blob(2, 6, 34, 18, 10, .12), C.gS, 0, { opacity: .85 }) + rubble(0, 6, 8, 30, 15) + P(blob(0, 4, 21, 12, 9, .12), C.maw, 2.6); }
function tail() {
  let s = shadow(70, 18, 72, 10, .36);
  const d = 'M-14 4C-12 -28 20 -30 46 -14C72 2 94 6 108 -12C116 -24 128 -28 138 -24C130 -12 136 -4 126 8C106 34 68 34 40 16C24 6 16 6 15 12Z';
  s += P(d, C.s, 3.4);
  s += P('M-6 -6C0 -24 22 -24 44 -10C70 8 94 10 112 -12C108 16 72 22 44 4C26 -10 6 -14 -6 -6Z', C.sL);
  s += P('M15 12C17 7 24 6 40 16C68 34 106 34 126 8C112 24 74 30 44 12C32 4 20 2 15 12Z', C.sD);
  for (const [x, y] of [[8, -20], [28, -17], [50, -3], [74, 8], [96, 6]]) s += L(`M${x} ${y}q9 2 11 11`, C.sDD, 2.4);
  s += P('M116 -16C118 -34 134 -42 146 -38C140 -32 142 -28 150 -26C142 -18 146 -12 138 -4C132 2 124 -4 116 -16Z', C.sDD, 2.8) + P('M126 -20Q130 -32 140 -34Q134 -24 138 -14Q130 -12 126 -20Z', C.wL);
  s += P('M30 -21Q46 -14 42 6L52 9Q58 -10 40 -22Z', C.gold, 2.4) + glyph(45, -7, 4, C.wD, 2);
  return s;
}
// Welpe, der die Pose des schlaefrigen Kopfes nachmacht (zweiter Blick)
function puppy(x, y) {
  return shadow(x + 2, y + 6, 15, 4) + P(`M${x - 13} ${y + 5}Q${x - 15} ${y - 9} ${x} ${y - 8}Q${x + 14} ${y - 8} ${x + 13} ${y + 4}Q${x} ${y + 9} ${x - 13} ${y + 5}Z`, '#d89a5c', 2.2)
    + L(`M${x - 12} ${y + 2}Q${x - 19} ${y - 2} ${x - 15} ${y - 8}`, K, 5) + L(`M${x - 12} ${y + 2}Q${x - 19} ${y - 2} ${x - 15} ${y - 8}`, '#d89a5c', 2)
    + Ci(x + 9, y - 3, 7.5, '#e8b374', 2.2) + P(`M${x + 4} ${y - 9}Q${x - 2} ${y - 8} ${x + 1} ${y + 1}Q${x + 6} ${y - 2} ${x + 7} ${y - 8}Z`, '#8a4a30', 1.8)
    + L(`M${x + 9} ${y - 4}q2.5 1.8 5 0`, K, 1.4) + Ci(x + 16, y - 1, 1.8, K);
}

// ---------- Boden ----------
function ground() {
  let s = `<rect x="-340" y="-10" width="1580" height="680" fill="${C.g}"/>`;
  for (let i = 0; i < 150; i++) s += P(blob(R(-340, 1240), R(-10, 670), R(22, 75), R(12, 38), 8, .25), [C.gL, C.gD, C.gL, '#bd6448'][i % 4], 0, { opacity: f(R(.25, .5)) });
  for (const [r, th] of [[92, 15], [146, 17], [208, 18], [276, 19], [352, 20], [436, 21]]) {
    let a = -Math.PI - .12;
    while (a < .12) { const len = R(.32, .66) * 200 / r + .12; s += arc(530, 455, r, a, Math.min(.14, a + len), th, rnd() < .5 ? C.seat : '#d3926a', 1.6, { opacity: .48, stroke: C.seatD }); a += len + 7 / r; }
  }
  const lpts = [[-345, -15], [-60, -15], [-36, 60], [-64, 150], [-30, 240], [2, 300], [-28, 390], [10, 470], [-22, 560], [8, 675], [-345, 675]];
  const rpts = [[1245, -15], [960, -15], [936, 70], [966, 160], [926, 250], [900, 320], [930, 400], [892, 480], [922, 560], [894, 675], [1245, 675]];
  for (const pts of [lpts, rpts]) s += P(smooth(pts), C.w, 3);
  for (let i = 0; i < 70; i++) { const left = i % 2; const x = left ? R(-330, -70) : R(975, 1230); s += P(blob(x, R(0, 660), R(20, 60), R(10, 30), 8, .25), [C.wD, C.wL, C.wD][i % 3], 0, { opacity: .55 }); }
  const clear = (x, y) => Object.values(SPINE).every((sp) => sp.every((p) => Math.abs(p[0] - x) > 24 || Math.abs(p[1] - y) > 24));
  for (let i = 0; i < 640; i++) {
    const x = R(-335, 1235), y = R(0, 662); if (!clear(x, y)) continue;
    const k = i % 6, rimX = x < -20 || x > 915;
    if (k < 3) s += L(`M${f(x - 5)} ${f(y - 4)}Q${f(x - 2)} ${f(y - 2)} ${f(x)} ${f(y + 1)}Q${f(x)} ${f(y - 5)} ${f(x + 1)} ${f(y - 8)}M${f(x)} ${f(y + 1)}Q${f(x + 2)} ${f(y - 2)} ${f(x + 6)} ${f(y - 4)}`, rimX ? C.wDD : ['#7d7040', C.gS, '#e3a063'][k], 1.9);
    else if (k === 3) s += E(x, y, R(2, 4), R(1.5, 2.8), rnd() < .5 ? C.sL : C.gS, 1.1);
    else if (k === 4) s += Ci(x, y, R(1.3, 2.4), rimX ? C.redL : '#ffd08a', 0, { opacity: .9 });
    else s += E(x, y, R(5, 10), R(2, 3.5), C.gS, 0, { opacity: .45 });
  }
  return s;
}
// ---------- Quelle (Becken 2x2 an [11..12, 9..10], Mitte 530,450) ----------
function spring() {
  let s = halo(530, 452, 76, 58, C.qL, .09);
  s += shadow(538, 478, 50, 20);
  s += P('M485 448C485 416 575 416 575 448L573 468C566 492 494 492 487 468Z', C.sD, 3);
  s += E(530, 447, 45, 31, C.m, 3) + E(530, 448, 36, 23.5, C.qD, 2.6) + E(530, 450, 33, 20, C.q) + E(524, 447, 22, 11, C.qL, 0, { opacity: .85 }) + E(520, 445, 9, 4, C.qLL);
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .2; s += L(`M${f(530 + Math.cos(a) * 37)} ${f(448 + Math.sin(a) * 25)}L${f(530 + Math.cos(a) * 44)} ${f(447 + Math.sin(a) * 30.5)}`, C.seatD, 2); }
  for (const [i, x] of [500, 515, 530, 545, 560].entries()) s += glyph(x, 479 - Math.abs(x - 530) * .14, i, C.qLL, 2);
  // drei Kettenringe am Becken
  for (const [x, y] of [[510, 446], [530, 432], [552, 446]]) s += Ci(x, y, 6.5, 'none', 0, { stroke: K, 'stroke-width': 6 }) + Ci(x, y, 6.5, 'none', 0, { stroke: C.gold, 'stroke-width': 3 });
  s += star(548, 437, 7) + star(510, 456, 5);
  return s;
}

// ---------- Hindernisse ----------
const rect = (c0, r0, w, h) => Array.from({ length: w * h }, (_, i) => [c0 + i % w, r0 + Math.floor(i / w)]);
export const GROUPS = [
  ['Zerberuskopf links (schlaefrig)', [...rect(0, 0, 2, 2), ...rect(0, 3, 2, 2)]],
  ['Zerberuskopf oben (wachsam)', [[9, 0], [11, 0], [11, 1], [9, 2], [10, 2], [10, 3]]],
  ['Zerberuskopf rechts (muerrisch)', [...rect(18, 0, 2, 2), ...rect(18, 3, 2, 2)]],
  ['Pranke links', rect(0, 6, 2, 2)],
  ['Pranke rechts', rect(18, 6, 2, 2)],
  ['Ruecken des Hundes', [...rect(11, 2, 4, 2), [12, 4], [13, 4]]],
  ['Schwanz des Hundes', rect(6, 10, 4, 2)],
  ['Zypresse und Opferschale am linken Tor', [[2, 0], [3, 0], [2, 3], [2, 4]]],
  ['Runentafel links', [[4, 2], [4, 3]]],
  ['Opfersaeulen am rechten Tor', [[17, 0], [17, 1], [17, 3], [17, 4]]],
  ['Runentafel rechts', [[15, 3], [15, 4]]],
  ['Saeule und Tafeln am oberen Tor', [[6, 1], [6, 2], [7, 0], [8, 0]]],
  ['Schrein des fuenften Zuschauers', rect(12, 0, 2, 2)],
  ['Quelle (Ziel)', rect(11, 9, 2, 2)],
  ['Zuschauerrang unten links', rect(0, 10, 2, 2)],
  ['Zuschauerrang unten rechts', rect(18, 10, 2, 2)],
];
function obstaclesArt() {
  const items = []; const add = (y, s) => items.push([y, s]);
  add(88, cypress(131, 88, 74, 28) + cypress(160, 80, 60, 24) + rock(184, 87, .8));
  add(208, tripod(152, 208, 1.05)); add(248, amphora(140, 248, 1.1) + amphora(163, 246, .85, '#b8503c') + Ci(151, 245, 4, C.gold, 1.6));
  add(208, stele(230, 208, 36, 72, 1) + amphora(214, 212, .6));
  add(88, column(770, 86, 76, 20, { band: 1 }));
  add(208, tripod(750, 208, 1.05)); add(248, column(748, 248, 30, 16, { broken: 1 }) + amphora(764, 247, .75));
  add(208, stele(670, 208, 36, 72, 3));
  add(168, column(310, 168, 84, 19, { band: 1 }));
  add(90, stele(350, 88, 32, 46, 0) + stele(387, 86, 30, 54, 2));
  add(130, (() => {
    let s = P('M531 128L534 100Q570 90 606 100L609 128Q570 134 531 128Z', C.seatD, 2.8) + P('M536 118Q570 110 604 118L606 127Q570 132 534 127Z', C.seatL, 2);
    s += column(544, 116, 62, 12) + column(596, 116, 62, 12);
    s += P('M532 55Q570 26 608 55L605 60Q570 52 535 60Z', C.m, 2.8) + P('M548 49Q570 36 592 49Q570 44 548 49Z', C.red, 1.8) + Ci(570, 43, 4, C.gold, 1.6);
    return s + spectator(570, 120, .98);
  })());
  // Zuschauerraenge unten: je zwei
  for (const [x0, dir] of [[50, 1], [770, -1]]) add(530, theatre(x0, 450, 80, 80, dir) + spectator(x0 + 22, 500 + (dir > 0 ? 0 : 14), .72, 3 * dir) + spectator(x0 + 58, 500 + (dir > 0 ? 14 : 0), .72, 3 * dir));
  return items.sort((a, b) => a[0] - b[0]).map((i) => i[1]).join('');
}

// ---------- Rand ----------
function rim() {
  const items = []; const add = (y, s) => items.push([y, s]);
  const spots = [[-300, 90], [-268, 120], [-236, 70], [-310, 300], [-282, 340], [-200, 130], [-150, 60], [-118, 84], [-305, 560], [-270, 610], [-232, 580], [-190, 640], [-100, 650], [-64, 610], [-36, 352], [-240, 420],
    [1200, 100], [1166, 70], [1130, 120], [1206, 320], [1172, 372], [1100, 56], [1062, 90], [1204, 560], [1160, 620], [1122, 590], [1030, 650], [964, 640], [940, 362], [1140, 420]];
  spots.forEach(([x, y], i) => add(y, cypress(x, y, 62 + (i * 17) % 34, 24 + (i * 5) % 8)));
  for (const [x, y, k] of [[-185, 250, 1.1], [-92, 390, .9], [-245, 500, 1.2], [1085, 250, 1.1], [990, 400, .9], [1145, 505, 1.2], [-70, 130, .8], [965, 112, .8]]) add(y, olive(x, y, k));
  for (const [cx, dir] of [[-170, 1], [1070, -1]]) {
    let s = shadow(cx, 318, 122, 20, .25);
    for (let i = 3; i >= 0; i--) s += arc(cx, 330, 40 + i * 25, Math.PI * 1.02, Math.PI * 1.98, 25, i % 2 ? C.seat : C.seatL, 2.8);
    for (let i = 0; i < 14; i++) { const a = Math.PI * (1.08 + .84 * rnd()), r = R(48, 130); s += L(`M${f(cx + Math.cos(a) * r)} ${f(330 + Math.sin(a) * r * .72)}v6`, C.seatD, 1.8); }
    s += spectator(cx - 52, 262, 1.15, 2 * dir) + spectator(cx + 8, 240, 1.15) + spectator(cx + 64, 266, 1.15, -3);
    add(332, s);
  }
  add(470, tent(-150, 470, 1.25, C.red, C.wD)); add(496, tent(-90, 498, .95, C.gold, C.goldD)); add(512, pilgrim(-122, 510, '#2f7f86') + pilgrim(-52, 515, '#6b4b8c'));
  add(470, tent(1040, 466, 1.2, '#2f7f86', '#1d5964')); add(498, tent(980, 500, .95, C.red, C.wD)); add(514, pilgrim(1010, 514, C.gold) + pilgrim(948, 500, '#6b4b8c'));
  add(540, tripod(-40, 540, 1.2) + tripod(940, 544, 1.2));
  add(210, column(-92, 210, 130, 30, { band: 1 }) + column(994, 204, 130, 30, { band: 1 })); add(216, column(1036, 214, 56, 28, { broken: 1 }) + column(-138, 218, 50, 28, { broken: 1 }));
  add(580, stele(-132, 580, 44, 80, 2) + stele(1076, 590, 44, 86, 4));
  for (const [x, y, k] of [[-10, 596, .9], [14, 606, .7], [900, 590, .9], [-60, 40, 1], [928, 40, 1], [-210, 210, 1.3], [1120, 210, 1.3], [-30, 270, .9], [912, 270, .9]]) add(y, amphora(x, y, k) + amphora(x + 19 * k, y - 3, k * .75, '#b8503c'));
  for (const [x, y, k] of [[-216, 660, 1.5], [1100, 660, 1.4], [-320, 210, 1.3], [1216, 210, 1.3], [-24, 448, .9], [930, 440, .9], [190, 638, .9], [610, 640, 1], [760, 634, .7]]) add(y, rock(x, y, k));
  add(646, column(120, 646, 16, 22, { broken: 1 }) + amphora(146, 645, .8) + amphora(304, 642, .9, '#b8503c') + amphora(322, 646, .7));
  add(650, pilgrim(420, 648, C.red) + pilgrim(442, 650, '#2f7f86') + tripod(478, 650, .85));
  add(652, stele(680, 650, 26, 34, 1) + column(840, 652, 18, 22, { broken: 1 }) + olive(34, 652, .85));
  add(40, stele(210, 40, 28, 36, 4) + amphora(236, 40, .7) + column(660, 40, 22, 20, { broken: 1 }) + amphora(690, 38, .7, '#b8503c'));
  add(672, cypress(560, 672, 46, 20) + cypress(880, 660, 58, 24)); add(36, cypress(130, 30, 44, 20) + cypress(724, 30, 44, 20) + cypress(880, 44, 60, 24) + cypress(24, 40, 56, 22));
  add(700, raven(-92, 80, 1.2) + raven(994, 74, 1.2, -1) + raven(350, 40, 1) + raven(310, 82, .9, -1) + raven(230, 135, 1, 1) + raven(670, 135, 1, -1) + raven(-150, 440, 1) + raven(680, 618, 1, -1));
  return items.sort((a, b) => a[0] - b[0]).map((i) => i[1]).join('');
}

// ---------- Zerberuskoepfe ----------
const hairs = (pts, col = C.sD, sw = 2.4) => pts.map(([x, y, dx = 9, dy = 6]) => L(`M${x} ${y}q${dx * .7} ${dy * .2} ${dx} ${dy}`, col, sw)).join('');
function sideBack() {
  let s = P(blob(-60, 98, 92, 24, 12, .14), C.gS, 0, { opacity: .8 }) + shadow(-22, 106, 96, 16, .4);
  s += P('M-132 108C-140 60 -138 0 -118 -46L-52 -50L-20 -18L-30 20L-8 64L-20 108Q-76 120 -132 108Z', C.sD, 3.4);
  s += P('M-124 100C-130 60 -128 18 -112 -20Q-92 40 -60 100Z', C.sDD);
  s += hairs([[-118, 40, 16, 14], [-108, 66, 16, 14], [-92, 86, 16, 12], [-72, 58, 16, 14]], C.s, 3);
  // Halsband mit Kettenring
  s += P('M-134 66Q-76 94 -12 74L-14 90Q-76 112 -134 84Z', C.red, 3) + [-112, -86, -60, -36].map((x, i) => Ci(x, 82 + [0, 6, 6, 2][i], 4, C.gold, 1.8)).join('') + Ci(30, 76, 10, 'none', 0, { stroke: K, 'stroke-width': 8 }) + Ci(30, 76, 10, 'none', 0, { stroke: C.gold, 'stroke-width': 4 }) + L('M-14 82Q6 86 21 78', K, 8) + L('M-14 82Q6 86 21 78', C.gold, 4);
  s += P('M-72 -30Q-24 -46 36 -30L40 0L36 30Q-30 46 -74 24Q-90 -4 -72 -30Z', C.maw, 3);
  s += E(-36, 2, 32, 17, '#5c1530') + E(-24, 4, 18, 10, C.ember, 0, { opacity: .55 }) + E(-20, 5, 9, 5, C.goldL, 0, { opacity: .6 });
  return s;
}
function sideLower(m) {
  let s = P('M-86 20Q-44 30 0 24L52 23Q68 26 64 40Q52 60 14 64Q-34 76 -80 62Q-96 42 -86 20Z', C.s, 3.4);
  s += P('M-84 44Q-48 62 -4 56Q28 54 56 42Q46 58 14 61Q-34 73 -78 59Z', C.sD);
  s += L('M-70 28Q-30 37 0 31L46 30', C.sL, 3);
  s += m === 'schlaefrig' ? P('M-20 23Q22 16 50 24Q70 30 66 48Q62 58 54 50Q52 36 30 32Q2 32 -20 23Z', C.tongue, 2.6) + L('M4 24Q34 23 52 32Q60 38 60 46', C.tongueL, 3) : P('M-30 24Q6 15 40 23Q14 30 -30 24Z', C.tongue, 2);
  s += m === 'muerrisch' ? P('M30 26Q34 6 42 -3Q46 12 48 26Z', C.mL, 2.4) + P('M12 27L17 13L23 27Z', C.mL, 2) : P('M36 25L42 8L49 24Z', C.mL, 2.4) + P('M14 26L19 14L24 26Z', C.mL, 2);
  return s + P('M-8 26L-4 16L2 26Z', C.mL, 1.8);
}
function sideUpper(m) {
  let s = m === 'schlaefrig' ? P('M-84 -84Q-118 -112 -136 -82Q-124 -62 -96 -68Z', C.sD, 3) : P('M-86 -86L-98 -128Q-72 -122 -54 -98Z', C.sD, 3);
  s += P('M-112 -10C-124 -62 -92 -102 -48 -102Q-20 -102 -6 -76Q16 -62 46 -62Q76 -62 76 -40Q74 -23 56 -21L-4 -21Q-34 -20 -52 -30Q-70 -10 -80 12Q-90 0 -96 10Q-100 -4 -112 -10Z', C.s, 3.6);
  s += P('M-108 -14C-116 -48 -100 -80 -72 -92Q-92 -56 -84 -20Q-96 -6 -108 -14Z', C.sD);
  s += P('M-72 -90Q-44 -104 -20 -90Q-8 -74 12 -62Q40 -57 66 -55Q56 -63 40 -62Q14 -62 -6 -76Q-20 -100 -48 -99Q-62 -99 -72 -90Z', C.sLL);
  s += P('M-50 -34Q-14 -26 58 -28Q68 -30 72 -36Q70 -23 56 -22L-4 -22Q-32 -21 -50 -34Z', C.sL);
  s += hairs([[-104, -20, 13, 10], [-92, -10, 11, 12], [-78, -26, 14, 8], [-96, -40, 12, 6]]);
  s += P('M56 -60Q80 -62 80 -46Q76 -36 64 -38Q52 -44 56 -60Z', C.sDD, 2.8) + E(70, -48, 3.4, 4.2, K) + L('M62 -56q7 -3 12 1', C.sL, 2);
  s += P('M38 -21L44 -5L51 -21Z', C.mL, 2.4) + P('M18 -21L23 -10L29 -21Z', C.mL, 2) + P('M-4 -21L1 -11L7 -21Z', C.mL, 1.8);
  s += L('M-48 -30Q-36 -20 -6 -21L58 -21', K, 3.2);
  s += P('M-62 -66Q-44 -90 -18 -70Q-24 -50 -44 -50Q-60 -52 -62 -66Z', C.sDD, 2.6);
  if (m === 'muerrisch') s += P('M-70 -90Q-40 -86 -6 -62Q-10 -56 -18 -60Q-40 -76 -68 -78Z', C.sD, 3) + L('M20 -56q6 6 3 13M32 -57q6 6 3 13M44 -56q5 5 3 10', C.sDD, 2.4);
  else s += P('M-70 -74Q-48 -96 -12 -78Q-12 -70 -20 -72Q-42 -84 -68 -68Z', C.sL, 2.8);
  if (m === 'schlaefrig') s += P('M-70 -96Q-108 -102 -122 -60Q-124 -42 -110 -40Q-96 -62 -72 -66Q-58 -78 -70 -96Z', C.s, 3.4) + P('M-76 -88Q-102 -86 -112 -56Q-98 -72 -76 -74Z', C.wL);
  else s += P('M-58 -96Q-56 -130 -30 -136Q-32 -122 -14 -110Q-24 -112 -28 -90Z', C.s, 3.4) + P('M-52 -98Q-50 -118 -38 -126Q-40 -108 -36 -96Z', C.wL);
  s += L('M-92 -66l8 9l-3 10l7 7', C.sDD, 2) + L('M26 -44l6 6l8 -1', C.sD, 1.8);
  s += P(blob(-78, -86, 9, 4.5, 6, .3), C.olL, 1.4) + P(blob(-100, -32, 6, 3.5, 6, .3), C.olL, 1.2);
  return s;
}
function sideEye(m, on) {
  if (!on) return L('M-58 -66Q-40 -54 -22 -66', K, 3.4) + L('M-50 -60l-2 5M-40 -59v6M-30 -61l2 5', K, 2);
  let s = halo(-40, -66, 25, 18, C.ember, .14);
  if (m === 'schlaefrig') s += P('M-57 -64Q-40 -78 -23 -66Q-38 -54 -57 -64Z', C.gold, 2.4) + Ci(-36, -64, 4, K) + P('M-58 -64Q-42 -82 -21 -67Q-40 -66 -58 -64Z', C.sD, 2.4) + Ci(-37.5, -65, 1.4, C.qLL);
  else s += P('M-56 -70Q-40 -70 -22 -61Q-30 -52 -44 -54Q-54 -57 -56 -70Z', C.gold, 2.4) + E(-36, -61, 3, 5, K) + Ci(-38, -63, 1.4, C.goldL);
  return s;
}
function frontBack() {
  let s = P(blob(2, 40, 88, 22, 12, .14), C.gS, 0, { opacity: .7 }) + shadow(4, 46, 74, 12, .4);
  s += P('M-48 -100Q-70 -92 -64 -76L-78 -68Q-66 -60 -72 -48L-60 -30L0 -20L60 -30L72 -48Q66 -60 78 -68L64 -76Q70 -92 48 -100Q0 -116 -48 -100Z', C.sDD, 3.2);
  s += P('M-46 -30L-32 -16L30 -16L44 -8L48 16Q70 24 64 42Q40 52 26 40L26 2L-34 -6L-52 -26Z', C.sD, 3.2);
  s += P('M-64 -30Q-40 -12 -30 -10L-30 2Q-48 -2 -66 -18ZM64 -30Q40 -12 30 -10L30 2Q48 -2 66 -18Z', C.red, 2.4) + Ci(-48, -13, 3.4, C.gold, 1.6) + Ci(48, -13, 3.4, C.gold, 1.6);
  s += P('M-31 -18Q0 -30 31 -18L34 14Q28 38 0 40Q-28 38 -34 14Z', C.maw, 3);
  s += E(0, 2, 22, 17, '#5c1530') + E(0, 6, 13, 9, C.ember, 0, { opacity: .5 }) + E(0, 7, 6, 4.5, C.goldL, 0, { opacity: .6 });
  return s;
}
function frontLower() {
  let s = P('M-34 24Q-38 34 -26 42Q0 56 28 42Q40 34 34 6Q28 4 26 14Q22 30 0 31Q-18 32 -24 24Z', C.s, 3.2);
  s += L('M-24 38Q0 49 24 38', C.sD, 4);
  return s + P('M16 30L22 15L27 27Z', C.mL, 2.2) + P('M-20 31L-17 22L-11 33Z', C.mL, 2) + P('M2 32L6 24L10 32Z', C.mL, 1.6);
}
function frontUpper() {
  let s = '';
  for (const d of [-1, 1]) s += P(`M${d * 24} -74Q${d * 36} -112 ${d * 58} -116Q${d * 64} -88 ${d * 52} -52Z`, C.s, 3.4) + P(`M${d * 33} -75Q${d * 41} -99 ${d * 53} -106Q${d * 55} -86 ${d * 48} -63Z`, C.wL);
  s += P('M0 -92C38 -92 60 -74 60 -46Q60 -38 74 -32L58 -32L64 -27L42 -28Q30 -24 26 -10Q16 -20 0 -20Q-16 -20 -26 -10Q-30 -24 -42 -28L-64 -27L-58 -32L-74 -32Q-60 -38 -60 -46C-60 -74 -38 -92 0 -92Z', C.s, 3.6);
  s += P('M-52 -40Q-58 -74 -30 -84Q-46 -60 -40 -28Z', C.sL) + P('M52 -40Q58 -74 30 -84Q46 -60 40 -28Z', C.sD) + P('M-6 -90Q0 -92 6 -90L8 -48Q0 -44 -8 -48Z', C.sLL);
  s += P('M-22 -36Q-20 -54 0 -54Q20 -54 22 -36Q28 -16 16 -11Q8 -8 0 -16Q-8 -8 -16 -11Q-28 -16 -22 -36Z', C.sL, 3);
  s += P('M-12 -42Q0 -50 12 -42Q10 -30 0 -28Q-10 -30 -12 -42Z', C.sDD, 2.6) + L('M-6 -42q5 -3 10 0', C.sL, 2) + L('M0 -28v10', K, 2.6);
  s += Ci(-12, -22, 1.4, K) + Ci(-16, -26, 1.4, K) + Ci(12, -22, 1.4, K) + Ci(16, -26, 1.4, K);
  s += P('M-22 -12L-18 4L-12 -13Z', C.mL, 2.4) + P('M22 -12L18 4L12 -13Z', C.mL, 2.4) + P('M-8 -16L-5 -8L-2 -16Z', C.mL, 1.6) + P('M2 -16L5 -8L8 -16Z', C.mL, 1.6);
  for (const d of [-1, 1]) s += P(`M${d * 9} -60Q${d * 18} -82 ${d * 46} -68Q${d * 44} -46 ${d * 26} -46Q${d * 12} -48 ${d * 9} -60Z`, C.sDD, 2.6) + P(`M${d * 5} -66Q${d * 20} -92 ${d * 52} -76Q${d * 50} -68 ${d * 42} -72Q${d * 24} -80 ${d * 10} -61Z`, C.sL, 2.8);
  return s + L('M-34 -86l6 8l-4 8', C.sDD, 2) + P(blob(34, -84, 9, 4.5, 6, .3), C.olL, 1.4) + P('M-10 -80L0 -90L10 -80L0 -70Z', C.gold, 2.4) + Ci(0, -80, 3.6, C.q, 1.4);
}
function frontEye(on) {
  let s = '';
  for (const d of [-1, 1]) {
    if (!on) s += L(`M${d * 14} -60Q${d * 26} -50 ${d * 40} -61`, K, 3.4) + L(`M${d * 20} -55l${d * -2} 5M${d * 32} -55l${d * 2} 5`, K, 2);
    else s += halo(d * 27, -60, 18, 15, C.ember, .15) + E(d * 27, -60, 12, 10, C.gold, 2.4) + E(d * 26, -59, 3.6, 7.4, K) + Ci(d * 23, -63, 2.2, C.qLL);
  }
  return s;
}

// ---------- Figuren ----------
export const FIG = {
  'kopf-links-hinten': sideBack(), 'kopf-links-unter': sideLower('schlaefrig'), 'kopf-links-ober': sideUpper('schlaefrig'), 'kopf-links-auge': sideEye('schlaefrig', true), 'kopf-links-auge-zu': sideEye('schlaefrig', false),
  'kopf-rechts-hinten': sideBack(), 'kopf-rechts-unter': sideLower('muerrisch'), 'kopf-rechts-ober': sideUpper('muerrisch'), 'kopf-rechts-auge': sideEye('muerrisch', true), 'kopf-rechts-auge-zu': sideEye('muerrisch', false),
  'kopf-oben-hinten': frontBack(), 'kopf-oben-unter': frontLower(), 'kopf-oben-ober': frontUpper(), 'kopf-oben-auge': frontEye(true), 'kopf-oben-auge-zu': frontEye(false),
  'ruecken': back(), 'schwanz': `<g transform="scale(1 1.35)">${tail()}</g>`,
  'siegel': shadow(2, 4, 17, 8) + Ci(0, 0, 16, C.gold, 3) + Ci(0, 0, 11.5, C.wD, 2) + L('M-7 -5Q0 -9 7 -5M-7 5Q0 9 7 5M-7 -5Q-3 0 -7 5M7 -5Q3 0 7 5M0 -6v12', C.goldL, 2.2),
  'siegel-leer': shadow(2, 4, 17, 8) + Ci(0, 0, 16, C.sD, 3) + Ci(0, 0, 11.5, C.sDD, 2) + L('M-6 -6L6 6M6 -6L-6 6', C.s, 3),
  'siegel-ring': Ci(0, 0, 22, 'none', 0, { stroke: C.qL, 'stroke-width': 4 }) + star(0, -23, 7) + star(20, 12, 5),
  'rauch': P('M-16 4C-28 -2 -20 -18 -8 -14C-8 -28 14 -28 14 -14C28 -14 28 6 14 6C12 16 -8 16 -16 4Z', C.smoke, 0, { opacity: .55 }) + P('M-10 0C-14 -10 0 -18 6 -10C16 -12 16 2 8 2C4 8 -6 8 -10 0Z', '#ffffff', 0, { opacity: .35 }),
  'rauch-tuerkis': P('M-13 3C-22 -2 -16 -14 -6 -11C-6 -22 11 -22 11 -11C22 -11 22 5 11 5C9 13 -7 13 -13 3Z', C.qL, 0, { opacity: .5 }) + E(0, -4, 7, 5, C.qLL, 0, { opacity: .45 }),
  'glut': halo(0, 0, 8, 8, C.ember, .25) + P('M0 -5Q4 0 0 4Q-4 0 0 -5Z', C.goldL),
  'flamme': halo(0, -8, 20, 18, C.ember, .14) + P('M-9 0Q-12 -10 -4 -16Q-4 -9 0 -8Q-3 -18 4 -26Q4 -16 9 -13Q14 -5 8 0Q0 4 -9 0Z', C.ember, 2) + P('M-4 0Q-6 -7 0 -12Q1 -7 4 -7Q7 -3 4 0Q0 2 -4 0Z', C.goldL),
  'welle': E(0, 0, 20, 12, 'none', 0, { stroke: C.qLL, 'stroke-width': 2, opacity: .9 }),
  'funke': star(0, 0, 7),
  'blatt': P('M-6 0Q0 -5 7 -1Q0 4 -6 0Z', C.olL, 1.4),
  'rabe-flug': P('M-18 -3Q-9 -12 -2 -3Q0 -6 2 -3Q9 -12 18 -3Q9 -5 3 3Q0 6 -3 3Q-9 -5 -18 -3Z', '#2f2440', 1.6),
  'runenschein': halo(0, 0, 14, 14, C.q, .2) + glyph(0, 0, 0, C.qLL, 2.6),
  'staub': E(0, 0, 12, 8, C.sLL, 0, { opacity: .7 }) + E(10, 2, 8, 6, C.sL, 0, { opacity: .7 }) + E(-10, 3, 7, 5, C.sL, 0, { opacity: .6 }),
  'traum': L('M-5 -5h9l-9 10h9', C.qLL, 2.6),
  'kettenlicht': Ci(0, 0, 9, C.qL, 0, { opacity: .35 }) + Ci(0, 0, 4.5, C.qLL),
};
for (const k of Object.keys(FIG)) if (k.startsWith('kopf-oben')) FIG[k] = `<g transform="scale(0.88)">${FIG[k]}</g>`;
const ghostBase = P('M-30 8C-40 -6 -32 -26 -16 -24C-14 -38 16 -38 18 -24C34 -26 40 -4 28 6C32 18 8 22 0 16C-10 24 -28 20 -30 8Z', C.smoke, 0, { opacity: .86 }) + E(0, -6, 23, 18, '#ffffff', 0, { opacity: .5 });
const G = '#4a2450';
FIG['bild-hoplit'] = ghostBase + P('M-9 9L-7 -6Q-10 -20 1 -22Q12 -21 10 -7L12 9Z', G) + L('M1 -22q8 -9 -8 -9', G, 4) + Ci(-10, 1, 8, G) + L('M13 10L16 -22', G, 2.6) + Ci(-2, -12, 1.6, C.qLL) + Ci(5, -12, 1.6, C.qLL);
FIG['bild-zentaur'] = ghostBase + P('M-18 2Q-6 -6 8 -2L10 -14Q13 -23 19 -18Q22 -10 15 -4L17 11L12 11L9 4L-9 5L-13 11L-18 11Z', G) + L('M-17 2q-7 2 -6 9', G, 3) + Ci(16, -14, 1.6, C.qLL);
FIG['bild-zyklop'] = ghostBase + P('M-16 10L-13 -8Q-12 -22 0 -23Q14 -22 13 -8L17 10Z', G) + Ci(0, -11, 5, C.qLL) + Ci(1, -11, 2, G) + L('M13 -4L23 -16', G, 5);

// ---------- Positionen ----------
export const POS = {
  _info: 'Rahmen-px (Kachel 40, Feld ab 50,50). Koepfe: Ursprung der Figuren; sx = -1 spiegelt (rechts).',
  koepfe: { links: { x: 50, y: 150, sx: 1, typ: 'schlaefrig', siegel: [104, 232] }, oben: { x: 470, y: 122, sx: 1, typ: 'wachsam', siegel: [470, 176] }, rechts: { x: 850, y: 150, sx: -1, typ: 'muerrisch', siegel: [796, 232] } },
  ruecken: [570, 190], schwanz: [312, 492],
  quelle: { x: 530, y: 450, rx: 33, ry: 20 },
  flammen: [[152, 178], [750, 178], [-40, 505], [940, 509], [478, 620]],
  runenschein: [[230, 162], [670, 162], [387, 52], [-132, 530], [1076, 537], [500, 479], [560, 475]],
  raben: [[-200, 40], [1100, 30]],
  blaetter: [[150, 60], [620, 40], [-80, 250], [980, 330], [340, 250]],
  traum: [96, 62],
  prophezeiung: { wolken: [[530, 386, 2], [530, 344, 2.4], [462, 326, 1.7], [598, 318, 1.7], [530, 276, 2.3]], bilder: [['bild-zyklop', 530, 284, 1.9], ['bild-hoplit', 464, 336, 1.55], ['bild-zentaur', 598, 328, 1.55]],
    faeden: { links: 'M522 436C470 340 380 250 250 236Q150 224 98 176', oben: 'M530 430C500 320 440 260 430 180Q430 140 448 122', rechts: 'M540 436C590 330 660 270 732 244Q790 220 804 178' } },
  ketten: Object.fromEntries(Object.keys(CHAINS).map((k) => [k, smooth(CHAINS[k], false)])),
  aeste: ASTE,
};
export const MOTION = {
  _info: 'Zeiten in s, Laengen in Rahmen-px. Reduzierte Bewegung: alle Werte im Ruhezustand t=0.',
  maul: { spalt: { seite: { ober: 16, unter: -18 }, oben: { ober: 12, unter: -13 } }, schliessenS: 0.45, oeffnenS: 0.7, ease: 'ease-in', staubS: 0.8 },
  ketteZiehen: { dauerS: 0.6, farbe: C.qL, breite: 5, strich: [6, 12], tempoPxS: 120, ruheAlpha: 0 },
  augen: { periodeS: 2.6, alphaMin: 0.75 },
  atmen: { periodeS: 4.2, hubPx: 2.2, schlaefrigPeriodeS: 6, hinweis: 'nur Ober-Teil der Koepfe' },
  ruecken: { periodeS: 6, skalaY: [1, 1.035], anker: [0, 46] },
  schwanz: { periodeS: 7, wedelnS: 1.2, gradAusschlag: 9, staubBeiSchliessen: true },
  siegel: { pulsS: 1.6, skala: [1, 1.18], ladenS: 1.2 },
  stillerWeg: { farbe: '#3b2446', alpha: 0.5, breite: 40, einblendenS: 0.4 },
  rauch: { anzahl: 7, steigPx: 130, periodeS: 6, seitePx: 14, skala: [0.45, 1.25], alpha: [0.85, 0] },
  wasser: { ringe: 3, periodeS: 2.4, skala: [0.35, 1.55], alpha: [0.9, 0] },
  glut: { jeMaul: 6, periodeS: 2.4, steigPx: 34, streuPx: 22 },
  flamme: { periodeS: 0.45, skalaY: [0.92, 1.14] },
  runen: { periodeS: 3.2, alpha: [0.15, 1] },
  raben: { periodeS: 17, flugPx: 620, hubPx: 26, fluegelS: 0.5 },
  blaetter: { periodeS: 7, driftPx: [90, 70], drehGrad: 540 },
  traum: { periodeS: 4, steigPx: 34 },
  prophezeiung: { dauerS: 5, aufS: 0.9, bildWippeS: 2, bildHubPx: 4, faden: { farbe: C.qL, breite: 3.5, alpha: 0.8, strich: [10, 12], tempoPxS: 40 } },
};

for (const k of Object.keys(FIG)) FIG[k] = flatten(FIG[k]);
const wrap = (inner, vb = '-340 -10 1580 680', w = 1580, h = 680) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">\n${inner}\n</svg>\n`;
export { wrap, K };

// ---------- Ausgabe ----------
if (process.argv[1]?.endsWith('gen.mjs')) {
  const g = (x, y, b, m = '') => `<g transform="translate(${x} ${y})${m}">${b}</g>`;
  // Reihenfolge: Boden, Ketten, Wege, Riesenteile, Bauten, Rand. Ruecken/Schwanz/Koepfe sind Figuren (beweglich).
  const scene = ground() + chains() + paths()
    + g(50, 290, paw()) + g(850, 290, paw(), ' scale(-1 1)')
    + g(POS.schwanz[0], POS.schwanz[1], tailRoot()) + rubble(350, 520, 9, 60, 9) + L('M392 522l18 -5', K, 8) + L('M392 522l18 -5', C.mL, 4) + Ci(391, 519, 3.4, C.mL, 1.6) + Ci(393, 525, 3.4, C.mL, 1.6) + Ci(410, 514, 3.4, C.mL, 1.6) + Ci(412, 520, 3.4, C.mL, 1.6) + puppy(836, 326) + spring() + obstaclesArt() + rim()
    + pilgrim(118, 222 + 36, '#2f7f86', .6) + P('M126 248l14 -4', 'none', 0) + L('M124 247l12 -3', K, 6) + L('M124 247l12 -3', C.mL, 3) + Ci(137, 242, 2.4, C.mL, 1.2) + Ci(138, 246, 2.4, C.mL, 1.2);
  const out = flatten(scene);
  fs.writeFileSync(D + 'drei-tore-scene.svg', wrap(out));
  fs.mkdirSync(D + 'figures', { recursive: true });
  for (const [n, s] of Object.entries(FIG)) fs.writeFileSync(D + `figures/${n}.svg`, wrap(s, '-160 -160 320 320', 320, 320));
  fs.writeFileSync(D + 'drei-tore-motion.json', JSON.stringify(MOTION, null, 1));
  fs.writeFileSync(D + 'drei-tore-positions.json', JSON.stringify(POS, null, 1));
  const blocked = new Set(GROUPS.flatMap((g) => g[1].map(String)));
  const onPath = [...blocked].filter((k) => pathTiles.has(k));
  const free = 280 - pathTiles.size - blocked.size;
  fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ gruppen: GROUPS.map(([name, kacheln]) => ({ name, kacheln })), anzahlGesperrt: blocked.size, wegkacheln: pathTiles.size, freieBauplaetze: free }, null, 1));
  console.log({ gesperrt: blocked.size, weg: pathTiles.size, frei: free, aufWeg: onPath, kb: Math.round(out.length / 1024) });
}
