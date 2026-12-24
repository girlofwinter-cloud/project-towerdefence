// Versunkene Hallen V2 "Die Mondwache". Rahmen-px: Kachel 40, Feld ab (50,50), Bild viewBox -340 -10 1580 680.
import fs from 'fs';
const D = new URL('../', import.meta.url).pathname;
const K = '#2b1a10';
export const C = {
  deep: '#0f3a57', deep2: '#14506a', mid: '#1b7486', glow: '#2fc3bb', glowL: '#8ff0dc', foam: '#dcfff4',
  g1: '#718c9c', g2: '#809daa', g3: '#637b8d', gJ: '#4d657a', gL: '#9dbcc2', cliff: '#4f6474', cliffD: '#374a5c',
  p: '#eadfc2', pL: '#f8f0d8', pD: '#c9b58c', pE: '#8d7a62',
  m: '#e6e2d8', mL: '#fbf8ee', mD: '#aaa6bb', mS: '#82809c',
  gold: '#f2c14e', goldL: '#ffe8a0', goldD: '#b98425', cu: '#c9562f', cuL: '#ee8a5c', cuD: '#8a3420',
  teal: '#3f8f8e', moss: '#5f8a72', mossL: '#8cb58a', sky: '#f6cf7c', skyL: '#ffe7ab', skyD: '#e39a5c',
};
let seed = 41; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const R = (a, b) => a + (b - a) * rnd();
const f = (n) => Math.round(n * 10) / 10;
const at = (o) => { let s = ''; for (const [k, v] of Object.entries(o)) if (v !== undefined) s += ` ${k}="${v}"`; return s; };
const st = (sw, stroke = K) => (sw ? { stroke, 'stroke-width': sw, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' } : {});
const P = (d, fill = 'none', sw = 0, o = {}) => `<path d="${d}"${at({ fill, ...st(sw), ...o })}/>`;
const L = (d, stroke, sw, o = {}) => `<path d="${d}"${at({ fill: 'none', stroke, 'stroke-width': sw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o })}/>`;
const E = (x, y, rx, ry, fill, sw = 0, o = {}) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"${at({ fill, ...st(sw), ...o })}/>`;
const Ci = (x, y, r, fill, sw = 0, o = {}) => E(x, y, r, r, fill, sw, o);
const poly = (pts) => 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z';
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
const wave = (x, y, w, c = C.glowL, op = 0.6, sw = 2) => L(`M${f(x)} ${f(y)}q${f(w / 4)} -4 ${f(w / 2)} 0t${f(w / 2)} 0`, c, sw, { opacity: op });
const star = (x, y, r, c = C.foam, op = 1) => P(`M${f(x)} ${f(y - r)}Q${f(x + r * .14)} ${f(y - r * .14)} ${f(x + r * .7)} ${f(y)}Q${f(x + r * .14)} ${f(y + r * .14)} ${f(x)} ${f(y + r)}Q${f(x - r * .14)} ${f(y + r * .14)} ${f(x - r * .7)} ${f(y)}Q${f(x - r * .14)} ${f(y - r * .14)} ${f(x)} ${f(y - r)}Z`, c, 0, { opacity: op });

// ---------- Saeule (Fuss x,y) ----------
function column(x, y, h, w = 24, o = {}) {
  const hw = w / 2, t = y - h; let s = '';
  if (!o.noShadow) s += E(x + 6, y + 1, hw * 1.7, hw * .55, '#10293f', 0, { opacity: .38 });
  s += P(`M${x - hw} ${y - 7}Q${x - hw * .82} ${(y + t) / 2} ${x - hw * .8} ${t + 8}L${x + hw * .8} ${t + 8}Q${x + hw * .82} ${(y + t) / 2} ${x + hw} ${y - 7}Z`, C.m, 2.4);
  s += P(`M${x + hw * .2} ${y - 9}L${x + hw * .2} ${t + 10}L${x + hw * .72} ${t + 10}L${x + hw * .9} ${y - 9}Z`, C.mD);
  for (const k of [-.45, -.1]) s += L(`M${f(x + hw * k)} ${y - 11}L${f(x + hw * k * .9)} ${t + 14}`, k < -.2 ? C.mL : C.mD, Math.max(1.4, w * .09));
  s += P(`M${x - hw - 5} ${y}L${x - hw - 3} ${y - 7}Q${x} ${y - 10} ${x + hw + 3} ${y - 7}L${x + hw + 5} ${y}Q${x} ${y + 3} ${x - hw - 5} ${y}Z`, C.m, 2.4);
  if (o.broken) s += P(`M${x - hw * .8} ${t + 9}L${x - hw * .6} ${t - 2}L${x - hw * .1} ${t + 4}L${x + hw * .3} ${t - 6}L${x + hw * .8} ${t + 9}Z`, C.mL, 2.4);
  else {
    s += P(`M${x - hw * .9} ${t + 10}L${x - hw - 1} ${t + 3}L${x + hw + 1} ${t + 3}L${x + hw * .9} ${t + 10}Z`, C.gold, 2);
    s += P(`M${x - hw - 6} ${t + 3}L${x - hw - 5} ${t - 5}Q${x} ${t - 8} ${x + hw + 5} ${t - 5}L${x + hw + 6} ${t + 3}Q${x} ${t + 5} ${x - hw - 6} ${t + 3}Z`, C.mL, 2.4);
    for (const d of [-1, 1]) s += Ci(x + d * (hw + 1), t + 3, Math.max(3, w * .15), C.m, 1.8) + Ci(x + d * (hw + 1), t + 3, 1.2, K);
  }
  return s;
}
// versunkene Teile: nur unter Wasser sichtbar (blass, ohne Kontur)
function sunkColumn(x, y, h, w, a = 0) {
  const dx = Math.sin(a) * h, dy = -Math.cos(a) * h, nx = Math.cos(a) * w / 2, ny = Math.sin(a) * w / 2;
  let s = P(poly([[x - nx, y - ny], [x + nx, y + ny], [x + dx + nx * .8, y + dy + ny * .8], [x + dx - nx * .8, y + dy - ny * .8]]), '#4fb6b6', 0, { opacity: .3 });
  s += L(`M${f(x - nx * .4)} ${f(y - ny * .4)}L${f(x + dx - nx * .35)} ${f(y + dy - ny * .35)}`, C.glowL, w * .1, { opacity: .25 });
  s += E(x + dx, y + dy, w * .72, w * .28, '#6fd0c8', 0, { opacity: .38 }) + E(x + dx, y + dy - 2, w * .5, w * .16, C.glowL, 0, { opacity: .22 });
  return s;
}
function sunkTemple(x, y, w) {
  let s = P(poly([[x - w / 2, y], [x, y - w * .28], [x + w / 2, y]]), '#4fb6b6', 0, { opacity: .3 });
  s += P(poly([[x - w * .34, y - 5], [x, y - w * .19], [x + w * .34, y - 5]]), '#14506a', 0, { opacity: .4 });
  s += P(poly([[x - w / 2, y + 2], [x + w / 2, y + 2], [x + w / 2 - 3, y + 9], [x - w / 2 + 3, y + 9]]), '#6fd0c8', 0, { opacity: .32 });
  for (let i = 0; i < 4; i++) s += P(`M${f(x - w * .4 + i * w * .26)} ${y + 11}h${f(w * .07)}l2 ${f(w * .3)}h-${f(w * .1)}Z`, '#4fb6b6', 0, { opacity: .28 });
  return s;
}
// schwebende Quellschale mit Fall (Motiv des Inselbilds)
function fallBowl(x, y, len, s = 1) {
  let o = halo(x, y + len, 52 * s, 20 * s, C.glowL, .14);
  o += P(`M${x - 15 * s} ${y + 4}Q${x - 12 * s} ${y + len * .55} ${x - 23 * s} ${y + len}L${x + 23 * s} ${y + len}Q${x + 11 * s} ${y + len * .5} ${x + 14 * s} ${y + 4}Z`, '#48c7c1', 2.4);
  o += P(`M${x - 11 * s} ${y + 8}Q${x - 8 * s} ${y + len * .55} ${x - 18 * s} ${y + len - 2}L${x - 5 * s} ${y + len - 2}Q${x} ${y + len * .5} ${x - 1} ${y + 8}Z`, '#baf7dd');
  for (const d of [-7, 4, 10]) o += L(`M${x + d * s} ${y + 14}q2 ${len * .25} -1 ${len * .5}`, C.foam, 2.4);
  for (let i = 0; i < 7; i++) o += E(x + (i - 3) * 8.5 * s, y + len + R(-3, 3), R(7, 11) * s, R(4, 7) * s, C.foam, 1.6);
  o += P(`M${x - 36 * s} ${y}Q${x - 30 * s} ${y + 17 * s} ${x} ${y + 18 * s}Q${x + 30 * s} ${y + 17 * s} ${x + 36 * s} ${y}Z`, C.teal, 2.8);
  o += E(x, y, 36 * s, 9 * s, C.gold, 2.8) + E(x, y, 29 * s, 5.5 * s, '#64dcd0', 2);
  o += L(`M${x - 26 * s} ${y + 8 * s}q10 6 22 6`, C.glowL, 2) + star(x + 16 * s, y - 12 * s, 7 * s);
  return o;
}
// Thron (Fuss x,y), mit oder ohne Gott
function throne(x, y, k, col, god) {
  let s = E(x + 2, y + 1, 9 * k, 3 * k, '#10293f', 0, { opacity: .3 });
  s += P(`M${x - 8 * k} ${y}L${x - 9 * k} ${y - 22 * k}Q${x} ${y - 34 * k} ${x + 9 * k} ${y - 22 * k}L${x + 8 * k} ${y}Z`, C.m, 1.8);
  s += P(`M${x - 5 * k} ${y - 10 * k}L${x - 5 * k} ${y - 21 * k}Q${x} ${y - 28 * k} ${x + 5 * k} ${y - 21 * k}L${x + 5 * k} ${y - 10 * k}Z`, god ? col : C.mS, 1.2);
  s += P(`M${x - 10 * k} ${y - 9 * k}L${x + 10 * k} ${y - 9 * k}L${x + 9 * k} ${y - 3 * k}L${x - 9 * k} ${y - 3 * k}Z`, C.gold, 1.6);
  if (god) s += Ci(x, y - 20 * k, 4 * k, C.mL, 1.4) + P(`M${x - 5 * k} ${y - 9 * k}Q${x} ${y - 21 * k} ${x + 5 * k} ${y - 9 * k}Z`, col, 1.2);
  return s;
}
export const GODS = ['#5fa8a0', '#d0724a', '#9fd8ea', '#9a86c8', '#e8b84a', '#7fae6a'];

// ---------- Wege ----------
const T = (c, r) => [70 + 40 * c, 70 + 40 * r];
export const WPA = [[-1, 6], [3, 6], [3, 2], [8, 2], [8, 4], [12, 4], [12, 2], [15, 2], [15, 6], [20, 6]];
export const WPB = [[-1, 6], [3, 6], [3, 11], [8, 11], [8, 9], [12, 9], [12, 11], [15, 11], [15, 6], [20, 6]];
function roundPts(wp, rad = 18) {
  const out = [wp[0]];
  for (let i = 1; i < wp.length - 1; i++) {
    const a = wp[i - 1], b = wp[i], c = wp[i + 1];
    const u = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    const i1 = u(b, a), o1 = u(b, c);
    for (let k = 0; k <= 4; k++) { const t = k / 4, m = 1 - t; const p0 = [b[0] + i1[0] * rad, b[1] + i1[1] * rad], p2 = [b[0] + o1[0] * rad, b[1] + o1[1] * rad]; out.push([m * m * p0[0] + 2 * m * t * b[0] + t * t * p2[0], m * m * p0[1] + 2 * m * t * b[1] + t * t * p2[1]]); }
  }
  out.push(wp.at(-1)); return out;
}
function densify(pts, step = 13) {
  const out = [];
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(l / step));
    for (let k = i > 1 ? 1 : 0; k <= n; k++) out.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n, (bx - ax) / l, (by - ay) / l]);
  }
  return out;
}
const SPINE = [WPA, WPB].map((wp) => {
  const p = wp.map(([c, r]) => T(c, r)); p[0] = [-350, 310]; p[p.length - 1] = [935, 310];
  return densify(roundPts(p));
});
const pathDist = (x, y) => Math.min(...SPINE.flat().map((p) => Math.hypot(p[0] - x, p[1] - y)));
export const STEG = SPINE.map((pts) => { const q = pts.filter((p) => p[0] >= 189 && p[0] <= 671).reverse(); return { d: 'M' + q.map((p) => `${f(p[0])} ${f(p[1])}`).join('L'), len: q.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - q[i][0], p[1] - q[i][1]), 0), pts: q }; });
function ribbon(pts, half, jit, sd) {
  const side = (s) => pts.map((p, i) => { const w = half + Math.sin(i * .83 + sd + s) * jit + Math.sin(i * .31 + s * 2) * jit; return [p[0] - p[3] * w * s, p[1] + p[2] * w * s]; });
  return smooth([...side(1), ...side(-1).reverse()]);
}
function paths() {
  let s = '';
  for (const pts of SPINE) s += P(ribbon(pts, 23, 1.6, 1), '#1d3346', 0, { opacity: .42 });
  for (const pts of SPINE) s += P(ribbon(pts, 19.5, 1.5, 2), C.pE, 2.6);
  for (const pts of SPINE) s += P(ribbon(pts, 16.5, 1.3, 3), C.pD);
  for (const pts of SPINE) s += P(ribbon(pts, 13, 1.6, 4), C.p);
  // unregelmaessige Platten, Kiesel, Spuren
  for (const [j, pts] of SPINE.entries()) pts.forEach((p, i) => {
    if (j === 1 && p[1] <= 311) return;
    if (i % 2 === 0) s += P(blob(p[0] + R(-6, 6), p[1] + R(-6, 6), R(4.5, 8), R(3.5, 6), 6, .25), rnd() < .5 ? C.pL : '#ddcda8', 0, { opacity: .8 });
    if (i % 3 === 1) s += E(p[0] + R(-10, 10), p[1] + R(-10, 10), R(1, 2.2), R(.8, 1.6), C.pE, 0, { opacity: .7 });
    if (i % 5 === 2) { const q = [p[0] + R(-5, 5), p[1] + R(-5, 5)]; s += L(`M${f(q[0])} ${f(q[1])}l${f(R(-4, 4))} ${f(R(2, 5))}l${f(R(1, 5))} ${f(R(-1, 3))}`, C.pE, 1.1, { opacity: .6 }); }
  });
  // Einlagen am Stegrand: oben Gold, unten Kupfer (welche Schale trifft welchen Steg)
  SPINE.forEach((pts, j) => pts.forEach((p, i) => {
    const inOwn = p[0] > 190 && p[0] < 645 && (j ? p[1] > 318 : p[1] < 302);
    if (!inOwn || i % 4 !== 0) return;
    const side = (i / 4) % 2 ? 1 : -1, x = p[0] - p[3] * 17 * side, y = p[1] + p[2] * 17 * side;
    s += P(`M${f(x)} ${f(y - 5.5)}L${f(x + 5)} ${f(y)}L${f(x)} ${f(y + 5.5)}L${f(x - 5)} ${f(y)}Z`, j ? C.cu : C.gold, 1.6) + Ci(x - 1, y - 1.5, 1.3, j ? C.cuL : C.goldL);
  }));
  return s;
}

// ---------- Boden und Ufer ----------
// Insel: Feld plus Rand; Buchten = Wasserkacheln, Kerben unter den Waechtern, links Landzunge, rechts Tempelterrasse
export const ISLE = [
  [-350, 286], [-240, 290], [-130, 282], [-40, 284], [6, 268], [30, 232], [34, 180], [40, 136],
  [66, 131], [110, 134], [132, 131], [168, 124], [176, 90], [172, 52], [186, 40],
  [240, 36], [320, 40], [398, 37], [406, 66], [410, 120], [430, 130], [470, 133], [510, 130], [532, 118], [535, 62], [546, 38],
  [620, 41], [690, 37], [724, 42], [730, 90], [728, 150], [738, 168], [800, 170], [880, 164], [980, 172], [1100, 166], [1260, 170],
  [1260, 492], [1100, 496], [980, 486], [880, 494], [800, 488], [738, 492], [726, 510], [730, 580], [720, 620],
  [640, 624], [546, 621], [536, 598], [532, 542], [510, 530], [470, 527], [430, 530], [408, 544], [404, 598], [394, 622],
  [300, 620], [186, 622], [172, 608], [176, 572], [168, 536], [132, 529], [110, 527], [66, 530], [40, 525],
  [34, 470], [30, 420], [8, 356], [-40, 336], [-130, 340], [-240, 330], [-350, 336]];
const inPoly = (poly_, x, y) => { let c = false; for (let i = 0, j = poly_.length - 1; i < poly_.length; j = i++) { const [a, b] = poly_[i], [d, e] = poly_[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
const MIRROR = [[294, 296], [330, 288], [410, 291], [490, 288], [528, 297], [533, 330], [527, 364], [488, 372], [410, 368], [332, 372], [292, 363], [287, 330]];
const freeGround = (x, y, m = 0) => inPoly(ISLE, x, y) && pathDist(x, y) > 24 + m && !inPoly(MIRROR, x, y) && !(x > 762 && y > 170 && y < 490);

function water() {
  let s = P('M-340 -10H1240V670H-340Z', C.deep);
  s += P(smooth([[-340, 60], [-120, 20], [90, -10], [400, 6], [640, -10], [900, 40], [1240, 10], [1240, -10], [-340, -10]]), C.deep2);
  // Lichtbaender in der Tiefe
  for (let i = 0; i < 26; i++) s += E(R(-330, 1230), R(0, 660), R(40, 110), R(10, 26), C.deep2, 0, { opacity: .8 });
  // versunkene Hallen unter Wasser
  s += sunkTemple(-214, 122, 170) + sunkTemple(1112, 556, 176) + sunkTemple(-160, 456, 104) + sunkTemple(1010, 70, 96);
  for (const [x, y, h, w, a] of [[-308, 250, 120, 34, .12], [-122, 242, 84, 26, -.2], [-70, 130, 70, 22, .08], [-270, 520, 130, 36, 1.3], [-60, 640, 92, 30, -1.1], [-318, 660, 150, 34, .18], [-20, 100, 56, 18, -.9], [770, 120, 66, 22, .5], [925, 640, 100, 28, -.15], [1190, 140, 110, 32, -.3], [840, 672, 90, 26, .2], [760, 560, 50, 18, 1.2], [220, 668, 40, 16, 1.4]]) s += sunkColumn(x, y, h, w, a);
  // leuchtendes Flachwasser um die Insel
  for (const [w, c, op] of [[52, C.mid, .55], [30, C.glow, .42], [15, C.glow, .85], [7, C.glowL, .9]]) s += L(smooth(ISLE), c, w, { opacity: op });
  for (let i = 0; i < 90; i++) { const x = R(-330, 1210), y = R(2, 660); if (!inPoly(ISLE, x, y) && !inPoly(ISLE, x + 18, y)) s += wave(x, y, R(14, 34), C.glowL, R(.2, .55), 1.6); }
  for (let i = 0; i < 46; i++) { const x = R(-330, 1230), y = R(0, 660); if (!inPoly(ISLE, x, y)) s += star(x, y, R(2, 5), C.foam, R(.4, .9)); }
  return s;
}
function ground() {
  const d = smooth(ISLE);
  // Sockelkante (Hoehe der Insel) leicht nach unten versetzt
  const low = smooth(ISLE.map(([x, y]) => [x, y + 9]));
  let s = P(low, C.cliffD, 3) + P(smooth(ISLE.map(([x, y]) => [x, y + 4])), C.cliff);
  s += P(d, C.g1);
  // grosse, schiefe Steinplatten
  for (let gy = 36, row = 0; gy < 640; gy += 46, row++) for (let gx = -350 + (row % 2) * 33; gx < 1250; gx += 66) {
    const x = gx + R(-7, 7), y = gy + R(-5, 5), w = R(52, 62), h = R(36, 42);
    const c = [[x, y + R(-3, 3)], [x + w * .5, y + R(-3, 2)], [x + w, y + R(-3, 3)], [x + w + R(-3, 3), y + h * .5], [x + w, y + h + R(-3, 3)], [x + w * .45, y + h + R(-2, 3)], [x + R(-3, 3), y + h]];
    if (!c.every((p) => inPoly(ISLE, p[0], p[1]))) continue;
    const col = [C.g1, C.g2, C.g2, C.g3][Math.floor(rnd() * 4)];
    s += P(smooth(c.map((p) => p)), col, 1.4, { stroke: C.gJ });
    s += L(`M${f(x + 7)} ${f(y + 5)}Q${f(x + w * .5)} ${f(y + 2)} ${f(x + w - 9)} ${f(y + 5)}`, C.gL, 1.8, { opacity: .7 });
  }
  // Mosaikreste (flach, nur Boden)
  for (const [x, y, r] of [[270, 196, 32], [270, 430, 32], [670, 448, 27], [670, 170, 24], [470, 184, 17], [470, 484, 17]]) {
    s += Ci(x, y, r, '#9db4b6', 2, { stroke: '#56707c', opacity: .75 }) + Ci(x, y, r * .68, 'none', 0, { stroke: '#c9a75e', 'stroke-width': 2.4, opacity: .7 });
    for (let i = 0; i < 8; i++) { const a = i * .785; s += P(poly([[x + Math.cos(a - .14) * r * .3, y + Math.sin(a - .14) * r * .3], [x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62], [x + Math.cos(a + .14) * r * .3, y + Math.sin(a + .14) * r * .3]]), i % 2 ? '#4f8791' : '#c9a75e', 0, { opacity: .75 }); }
    s += Ci(x, y, r * .2, '#4f8791', 0, { opacity: .8 });
  }
  // Moos, Seegras, Muscheln, Pfuetzen mit Leuchtglanz
  for (let i = 0; i < 70; i++) { const x = R(-330, 1200), y = R(40, 620); if (!freeGround(x, y, 4)) continue; s += P(blob(x, y, R(6, 17), R(3, 8), 7, .35), C.moss, 0, { opacity: .7 }) + E(x - 3, y - 1, 4, 1.8, C.mossL, 0, { opacity: .8 }); }
  for (let i = 0; i < 120; i++) { const x = R(-330, 1200), y = R(46, 618); if (!freeGround(x, y)) continue; s += L(`M${f(x)} ${f(y)}q-2 -5 -5 -7M${f(x)} ${f(y)}q1 -6 0 -10M${f(x)} ${f(y)}q3 -4 6 -6`, rnd() < .5 ? '#4a7a68' : C.mossL, 1.7); }
  for (let i = 0; i < 24; i++) { const x = R(40, 760), y = R(46, 610); if (!freeGround(x, y, 6)) continue; s += E(x, y, R(7, 12), R(3, 5), '#3a8f99', 1.4, { stroke: C.gJ }) + L(`M${f(x - 5)} ${f(y - 1)}q4 -2 9 0`, C.glowL, 1.6); }
  for (let i = 0; i < 26; i++) { const x = R(-60, 760), y = R(46, 614); if (!freeGround(x, y, 4)) continue; s += P(`M${f(x - 4)} ${f(y)}q4 -7 8 0Z`, '#d8cfc4', 1.2) + L(`M${f(x)} ${f(y)}v-3`, K, .8); }
  s += L(d, C.gL, 3, { opacity: .85 }) + L(smooth(ISLE), K, 2.6);
  return s;
}
// Wasserkacheln: Ecken (Buchten) und Waechterkerben bekommen Seerosen, Mond, Truemmer
function bays() {
  let s = '';
  // Mond in der Bucht links oben
  s += halo(88, 86, 50, 34, C.foam, .09) + Ci(92, 84, 21, '#f3f2d6', 0, { opacity: .95 }) + Ci(84, 79, 5, '#d5d8c2') + Ci(99, 91, 3.4, '#d5d8c2') + Ci(96, 74, 2.2, '#d5d8c2');
  for (const [y, w] of [[78, 30], [89, 52], [99, 34], [108, 18]]) s += L(`M${92 - w / 2} ${y}h${w}`, C.mid, 2.2, { opacity: .85 });
  for (const [x, y] of [[752, 74], [804, 96], [834, 60], [776, 122], [826, 142]]) s += star(x, y, R(4, 7), C.goldL);
  s += sunkColumn(792, 150, 52, 20, .35) + sunkColumn(78, 604, 46, 18, -.4) + sunkTemple(806, 556, 70);
  for (const [x, y, k] of [[140, 100, 1], [62, 116, .7], [152, 76, .6], [118, 560, 1], [70, 596, .8], [150, 596, .65], [760, 160, .9], [830, 112, .7], [752, 522, .9], [836, 600, .8], [828, 510, .55]]) {
    s += P(`M${x} ${y}L${x + 13 * k} ${y - 4 * k}A${13 * k} ${7 * k} 0 1 1 ${x + 11 * k} ${y - 6 * k}Z`, C.moss, 1.6);
    s += L(`M${x} ${y}l${-8 * k} ${-2 * k}M${x} ${y}l${-4 * k} ${4 * k}`, C.mossL, 1.2);
  }
  return s;
}
// ---------- Spiegelbild (Kacheln 6..11 x 6..7): dort ist ewiger Tag, der Tempel heil, sechs Throne ----------
export function mirrorArt() {
  let s = P(smooth(MIRROR), C.sky);
  s += P('M296 298Q410 290 524 298L527 316Q410 308 293 316Z', C.skyL) + P('M293 348Q360 340 410 346T527 347L524 363Q410 369 296 362Z', C.skyD, 0, { opacity: .75 });
  s += halo(410, 303, 46, 20, '#fff7c8', .35);
  // Giebel mit Medaillon
  s += P('M326 314L410 293L494 314Z', C.mL, 1.8, { stroke: '#8a5a2a' }) + P('M346 312L410 297L474 312Z', C.teal) + Ci(410, 306, 5, C.gold, 1.4, { stroke: '#8a5a2a' });
  s += P('M322 313H498L495 319H325Z', C.gold, 1.4, { stroke: '#8a5a2a' });
  for (const x of [309, 335, 485, 511]) { s += P(`M${x - 4} 320h8l1 36h-10Z`, C.mL, 1.3, { stroke: '#8a5a2a' }) + P(`M${x + 1} 321h3l1 34h-3Z`, '#d8b98c') + P(`M${x - 7} 317h14v4h-14Z`, C.mL, 1.2, { stroke: '#8a5a2a' }); }
  // sechs Throne, alle besetzt
  [352, 375, 398, 422, 445, 468].forEach((x, i) => { s += halo(x, 338, 12, 14, '#fff6bd', .28) + throne(x, 355, i === 5 ? 1.04 : .98, GODS[i], true); });
  s += P('M320 355H500L507 362H313Z', C.mL, 1.3, { stroke: '#8a5a2a' });
  for (const [x, y, w] of [[316, 331, 16], [486, 345, 26], [330, 366, 40], [420, 367, 54], [498, 327, 18], [360, 295, 20]]) s += wave(x, y, w, '#fffdf0', .8, 1.6);
  s += star(312, 302, 6, '#fffdf0') + star(508, 303, 5, '#fffdf0');
  return s;
}
function basin() {
  const big = smooth(MIRROR);
  let s = [[34, .07], [24, .1], [18, .14]].map(([w, op]) => L(smooth(MIRROR), '#ffe7a8', w, { opacity: op })).join('');
  s += L(smooth(MIRROR.map(([x, y]) => [x, y + 4])), '#22384a', 14, { opacity: .5 });
  s += P(big, C.deep2) + L(big, K, 14) + L(big, C.m, 9.5) + L(smooth(MIRROR.map(([x, y]) => [x, y - 1.5])), C.mL, 3);
  for (const [i, [x, y]] of MIRROR.entries()) s += i % 3 === 0 ? Ci(x, y, 5.5, C.gold, 1.8) + Ci(x - 1.5, y - 1.5, 1.6, C.goldL) : L(`M${x} ${y - 5}l1 9`, K, 1.4);
  return s;
}
// ---------- Tempel rechts ----------
function temple() {
  let s = '';
  // Terrasse (Mauerdicke unten, Platten), links davor Stufen auf den Kacheln 18..19
  s += P('M858 180Q940 170 1240 178L1240 478Q1000 488 858 478Z', '#9796b0', 2.8);
  for (let y = 196; y < 470; y += 38) for (let x = 866 + ((y / 38) % 2 | 0) * 24; x < 1230; x += 56) s += P(`M${x} ${y}q24 -2 48 0l1 28q-25 2 -49 0Z`, rnd() < .5 ? '#a5a4ba' : '#8d8ca7', 1.2, { stroke: C.mD });
  s += P('M858 478Q1000 488 1240 478L1240 508Q1000 518 858 506Z', C.mS, 2.6);
  for (let x = 866; x < 1220; x += 36) s += P(`M${x} 486q12 -2 24 0v18q-12 2 -24 0Z`, '#5d5b7a', 1.6);
  s += L('M862 184Q940 174 1236 182', C.mL, 3);
  // Teppich zum Tor (Weg verschwindet im Tempel)
  s += P('M862 292L906 290L906 332L862 328Z', '#4a8a92', 2.2) + P('M862 297L906 296L906 326L862 323Z', '#67aaa8') ;
  // Tor mit Giebel (Weg laeuft hinein)
  s += P('M892 344V268Q920 236 948 268V344Z', '#14344c', 2.6) + halo(920, 312, 24, 36, C.gold, .2);
  s += column(884, 348, 102, 17) + column(956, 348, 102, 17);
  s += P('M864 247L920 208L976 247Z', C.mL, 2.8) + P('M882 242L920 218L958 242Z', C.teal, 1.8) + Ci(920, 234, 8, C.gold, 2) + star(920, 234, 6, C.foam);
  s += P('M866 246H974L971 255H869Z', C.gold, 2.2);
  // fuenf Throne auf dem Stufenpodest, der sechste Sockel ist leer
  s += P('M854 174Q925 166 996 172L999 184Q925 190 851 186Z', '#cbc9d1', 2.4) + P('M855 184Q925 190 999 184L999 192Q925 198 855 192Z', C.mS, 2);
  s += P('M866 144Q925 138 988 144L991 172Q925 178 863 172Z', C.mL, 2.6);
  [904, 922, 940, 958, 976].forEach((x, i) => { s += throne(x, 169, .95, GODS[i], true); });
  s += halo(874, 164, 22, 14, '#b9a3ff', .3) + P('M861 160L887 160L884 173Q874 177 864 173Z', C.mD, 2.4) + E(874, 160, 13, 5, C.mL, 2.2) + E(874, 160, 7, 2.4, '#b9a3ff', 1.2);
  // Riesensaeulen, laufen oben aus dem Bild
  s += column(1036, 250, 290, 54) + column(1146, 214, 260, 46) + column(1038, 476, 118, 48, { broken: true });
  s += P(blob(1100, 452, 30, 16, 8, .25), C.mD, 2.4) + P(blob(1122, 440, 16, 10, 7, .25), C.m, 2) + column(1188, 466, 150, 40);
  // Kohlebecken
  for (const [x, y] of [[868, 278], [868, 388], [976, 372]]) s += halo(x, y - 14, 30, 26, C.gold, .16) + P(`M${x - 4} ${y}l1 -10h6l1 10Z`, C.goldD, 1.8) + P(`M${x - 11} ${y - 18}q11 16 22 0Z`, C.gold, 2.2) + E(x, y - 18, 11, 3, C.goldD, 1.8);
  return s;
}
// Landzunge links: Torsaeulen, Reisendenzelte (Massstab)
function causeway() {
  let s = column(-28, 290, 92, 24) + E(-20, 412, 30, 9, C.glow, 0, { opacity: .55 }) + column(-20, 412, 64, 24, { broken: true, noShadow: true }) + wave(-46, 412, 52, C.foam, .9, 2.4);
  s += column(-196, 292, 40, 22, { broken: true }) + column(-262, 334, 70, 22);
  for (const [x, y, c] of [[-112, 291, '#c0503c'], [-84, 289, C.gold]]) s += E(x + 2, y, 14, 4, '#10293f', 0, { opacity: .35 }) + P(`M${x - 12} ${y}L${x - 1} ${y - 20}L${x + 13} ${y}Z`, c, 2) + P(`M${x - 4} ${y}L${x - 1} ${y - 13}L${x + 4} ${y}Z`, K) + L(`M${x - 1} ${y - 20}v-6`, K, 1.6);
  return s;
}
// gestuerzter Riesenkopf im Wasser (der sechste, schlaeft)
function sleeper() {
  const x = -80, y = 556;
  let s = halo(x + 4, y + 30, 126, 34, C.glowL, .1);
  s += P(`M${x - 86} ${y + 26}C${x - 100} ${y - 22} ${x - 52} ${y - 66} ${x + 6} ${y - 62}C${x + 58} ${y - 60} ${x + 90} ${y - 22} ${x + 84} ${y + 26}Q${x} ${y + 48} ${x - 86} ${y + 26}Z`, C.mD, 3);
  s += P(`M${x - 66} ${y + 28}C${x - 76} ${y - 6} ${x - 50} ${y - 36} ${x + 2} ${y - 34}C${x + 44} ${y - 34} ${x + 64} ${y - 6} ${x + 60} ${y + 30}Q${x} ${y + 42} ${x - 66} ${y + 28}Z`, C.m, 2.6);
  for (let i = 0; i < 11; i++) { const a = 3.3 + i * .29, cx = x + Math.cos(a) * 74, cy = y - 4 + Math.sin(a) * 50; s += Ci(cx, cy, 11, i % 2 ? C.mD : C.m, 2) + L(`M${f(cx - 4)} ${f(cy)}q4 -6 8 -1`, C.mS, 1.8); }
  s += L(`M${x - 46} ${y - 6}q16 10 32 0M${x + 10} ${y - 6}q16 10 32 0`, K, 3) + L(`M${x - 48} ${y - 19}q18 -7 34 0M${x + 10} ${y - 19}q18 -7 34 0`, C.mS, 2.6);
  s += P(`M${x - 4} ${y - 10}Q${x - 14} ${y + 16} ${x - 6} ${y + 19}Q${x + 4} ${y + 22} ${x + 10} ${y + 17}`, 'none', 2.4);
  s += L(`M${x - 58} ${y - 30}l12 8 -3 10 9 6`, K, 1.8);
  s += P(`M${x - 108} ${y + 30}Q${x - 70} ${y + 20} ${x - 30} ${y + 30}T${x + 50} ${y + 29}T${x + 108} ${y + 32}Q${x + 60} ${y + 58} ${x} ${y + 54}T${x - 108} ${y + 30}Z`, C.mid, 0, { opacity: .86 });
  for (const [dx, w] of [[-90, 50], [-24, 64], [52, 48]]) s += wave(x + dx, y + 31, w, C.foam, .85, 2.2);
  return s;
}
// Sockelwasser unter den Waechtern (in der Szene, Koepfe sind eigene Figuren)
function guardBase(y, col) {
  let s = halo(470, y, 70, 26, C.glowL, .16);
  s += E(470, y, 62, 17, C.mid) + E(470, y, 52, 13, C.glow, 0, { opacity: .7 });
  return s;
}

// eingeritzte Rune (skaliert eingerechnet, ruht unter dem Leuchten)
const at2 = (d, x, y, k) => L(d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, a, b) => `${f(x + a * k)} ${f(y + b * k)}`), '#2f5864', 3.4 * k + .6, { opacity: .85 });
// ---------- Bauten am Eingang (Mensch 24.12.): 18 gesperrte Kacheln links, Spalte 0..2 ----------
// Eigener Zufalls-Seed und als letzte Ebene gemalt, damit sich am Rest der Szene nichts verschiebt.
// Mondschrein: Kacheln [0..2, 4..5] = x 50..170, y 210..290. Unterkante bleibt über dem Eingangsweg (y < 290).
function shrine() {
  let s = P('M55 234L170 230L170 289L56 289Z', '#10293f', 0, { opacity: .4 });
  // Podest mit Stufenfront, füllt alle sechs Kacheln
  s += P('M52 224Q108 215 167 221L168 272Q110 276 53 273Z', '#cfcdd6', 2.8) + L('M57 227Q108 219 163 224', C.mL, 2.6);
  for (const d of ['M54 246L167 243', 'M126 221L127 273', 'M146 243L146 273']) s += L(d, C.mD, 1.6);
  s += P('M53 272Q110 276 168 271L167 286Q110 290 54 287Z', C.mS, 2.6) + L('M56 278Q110 282 165 277', C.mL, 2) + L('M56 283Q110 287 165 282', '#5d5b7a', 1.6);
  // Zellawand mit leuchtendem Tor und Mondzeichen
  s += P('M59 219H123V264H59Z', C.mD, 2.4) + P('M80 264V238Q91 222 102 238V264Z', '#14344c', 2.2) + halo(91, 246, 13, 18, C.glowL, .34) + P('M94 236a10 10 0 1 0 2 17a13 13 0 0 1 -2 -17Z', '#c9fff2', 1.6) + star(86, 256, 3.5, '#eafff8');
  for (const x of [64, 77, 106, 119]) s += column(x, 270, 41, 11, { noShadow: true });
  // Gebälk und Giebel, rechts abgebrochen
  s += P('M54 214L127 214L123 218L129 222L125 224H54Z', C.mL, 2.4) + P('M56 218H122V222H56Z', C.gold, 1.4);
  s += P('M52 214L91 195L115 207L110 209L117 214Z', C.mL, 2.8) + P('M67 210.5L91 199L107 207L103 210.5Z', C.teal, 1.6) + Ci(90, 206, 3.6, C.gold, 1.4);
  // rechts: Säulenstümpfe, herabgestürztes Giebelstück und Trommel
  s += column(157, 243, 24, 13, { broken: true }) + column(138, 262, 30, 14, { broken: true });
  s += P('M143 268L166 251L167 270Z', C.mL, 2.4) + P('M150 266L163 256L163.5 267Z', C.teal, 1.4);
  s += P('M112 265h20q5 6 0 13h-20Z', C.m, 2.2) + E(112, 271.5, 4.5, 6.5, C.mL, 2) + L('M121 266v11', C.mD, 2);
  for (const [x, y, rx, ry] of [[133, 228, 7, 5], [143, 236, 4, 3], [58, 268, 5, 4], [160, 278, 6, 4]]) s += P(blob(x, y, rx, ry, 7, .25), C.m, 1.8);
  s += L('M129 252l8 4 -2 6', K, 1.4) + star(130, 214, 4, C.foam, .9);
  return s;
}
// Einbruch in die versunkene Halle: Kacheln [0..2, 7..10] = x 50..170, y 330..490. Oberkante unter dem Eingangsweg (y > 330).
const BREACH = [[55, 339], [80, 334], [108, 339], [138, 333], [164, 339], [167, 366], [162, 398], [167, 436], [164, 476], [142, 486], [112, 481], [82, 487], [56, 479], [53, 450], [58, 418], [52, 384]];
function breach() {
  const inner = BREACH.map(([x, y]) => [x + (x < 80 ? 4 : x > 140 ? -4 : 0), y < 345 ? y + 10 : y > 470 ? y - 3 : y]);
  const d = smooth(BREACH), w = smooth(inner);
  let s = L(d, C.gL, 6) + P(d, C.cliffD, 2.6);
  s += P(w, C.deep) + L(w, C.glow, 5, { opacity: .7 }) + L(w, C.glowL, 1.6, { opacity: .9 });
  // Bruchfugen der Wand und in der Tiefe liegende Säule
  for (const [x, y] of [[72, 337], [96, 339], [124, 338], [150, 337]]) s += L(`M${x} ${y}l2 8`, '#22384a', 2);
  s += sunkColumn(62, 462, 34, 14, .7) + sunkColumn(152, 452, 40, 13, -.35);
  const ring = (x, y, rx) => E(x, y, rx, rx * .32, C.mid, 0, { opacity: .9 }) + E(x, y, rx * .8, rx * .22, C.glow, 0, { opacity: .6 }) + wave(x - rx, y + 3, rx * 2, C.foam, .95, 2.2);
  // oben: zwei Säulenstümpfe und das hineingestürzte Giebelfeld
  s += ring(72, 392, 16) + column(72, 390, 42, 17, { broken: true, noShadow: true }) + wave(58, 392, 28, C.foam, .95, 2.4);
  s += ring(98, 372, 11) + column(98, 370, 18, 12, { broken: true, noShadow: true }) + wave(89, 372, 18, C.foam, .95, 2.2);
  s += ring(137, 394, 28);
  s += P('M110 388L130 346L165 394Z', C.mL, 2.8) + P('M120 384L131 361L151 387Z', C.teal, 1.8) + Ci(133, 377, 6, C.gold, 1.8) + L('M113 388L131 351', C.gold, 3) + L('M142 363l-6 9 5 5', K, 1.4);
  s += P('M106 392Q122 384 138 392T168 392Q154 402 137 400T106 392Z', C.mid, 0, { opacity: .85 }) + wave(108, 393, 26, C.foam, .95, 2.4) + wave(138, 394, 26, C.foam, .95, 2.4);
  // unten: Steinfaust mit goldenem Dreizack ragt aus der Tiefe
  s += ring(106, 473, 34);
  const fork = 'M106 474V412M89 408Q88 431 106 431Q124 431 123 408';
  s += L(fork, K, 9) + L(fork, C.gold, 4.6) + L('M104.5 470V415', C.goldL, 1.4);
  for (const [x, y] of [[89, 410], [106, 412], [123, 410]]) s += P(`M${x - 6} ${y}L${x} ${y - 13}L${x + 6} ${y}L${x} ${y - 3}Z`, C.gold, 2);
  s += P('M91 474Q95 463 92 455L120 452Q121 465 125 474Z', C.m, 2.8) + P('M112 455L120 452Q121 465 125 474L113 474Q117 464 112 455Z', C.mD);
  s += P('M90 458Q84 448 88 438Q100 433 116 436Q123 446 120 457Q105 464 90 458Z', C.m, 2.8);
  for (const y of [439, 446, 453]) s += P(`M97 ${y}Q110 ${y - 3} 121 ${y}Q125 ${y + 3} 121 ${y + 6}Q110 ${y + 4} 97 ${y + 7}Q93 ${y + 3} 97 ${y}Z`, C.mL, 2);
  s += P('M88 440Q96 436 104 442Q108 448 103 450Q96 446 89 450Z', C.m, 2.2) + L('M92 474h30', C.gold, 3.4);
  s += P('M84 474Q96 468 108 474T132 473Q122 482 108 481T84 474Z', C.mid, 0, { opacity: .85 }) + wave(80, 475, 28, C.foam, .95, 2.4) + wave(108, 476, 28, C.foam, .95, 2.4);
  // Seerosen, Trümmer, Lichter auf dem Wasser
  for (const [x, y, k] of [[68, 423, 1], [149, 428, .9], [66, 452, .7], [151, 470, .8]]) s += P(`M${x} ${y}L${x + 12 * k} ${f(y - 4 * k)}A${12 * k} ${f(6.5 * k)} 0 1 1 ${x + 10 * k} ${f(y - 6 * k)}Z`, C.moss, 1.6) + L(`M${x} ${y}l${f(-7 * k)} ${f(-2 * k)}`, C.mossL, 1.2);
  s += P(blob(143, 447, 10, 6, 8, .25), C.m, 2) + wave(131, 453, 24, C.foam, .9, 2) + P(blob(75, 404, 8, 5, 7, .25), C.mD, 2) + wave(65, 409, 20, C.foam, .9, 2);
  s += star(148, 414, 4.5) + star(68, 470, 4) + star(130, 350, 3.5, C.foam, .8) + wave(70, 354, 24, C.glowL, .7) + wave(118, 420, 22, C.glowL, .6);
  // abgebrochene Bodenplatten am Rand
  for (const q of ['M52 340L74 334L70 347L57 352Z', 'M146 334L168 338L167 355L155 347Z', 'M54 468L68 474L76 488L55 485Z', 'M168 462L153 480L152 488L168 485Z']) s += P(q, C.g2, 2);
  return s;
}
// Freigegebene Bauplätze rechts (Mensch 24.12., Ausgleich): Spalte 18..19, Zeile 4..5 und 7..8. Früher zwei Runenschreine,
// jetzt flacher Steinboden mit Mosaik, Moos und Gras wie auf den übrigen Bauplätzen.
function forecourt() {
  let s = '';
  for (const [x, y, r] of [[810, 250, 25], [810, 370, 25]]) {
    s += Ci(x, y, r, '#9db4b6', 2, { stroke: '#56707c', opacity: .75 }) + Ci(x, y, r * .68, 'none', 0, { stroke: '#c9a75e', 'stroke-width': 2.4, opacity: .7 });
    for (let i = 0; i < 8; i++) { const a = i * .785; s += P(poly([[x + Math.cos(a - .14) * r * .3, y + Math.sin(a - .14) * r * .3], [x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62], [x + Math.cos(a + .14) * r * .3, y + Math.sin(a + .14) * r * .3]]), i % 2 ? '#4f8791' : '#c9a75e', 0, { opacity: .75 }); }
    s += Ci(x, y, r * .2, '#4f8791', 0, { opacity: .8 });
  }
  for (const [x, y, rx] of [[780, 222, 12], [842, 280, 8], [782, 396, 9], [838, 344, 13]]) s += P(blob(x, y, rx, rx * .45, 7, .35), C.moss, 0, { opacity: .7 }) + E(x - 3, y - 1, 4, 1.8, C.mossL, 0, { opacity: .8 });
  for (const [x, y] of [[835, 226], [778, 278], [790, 345], [844, 398], [824, 214], [800, 401]]) s += L(`M${x} ${y}q-2 -5 -5 -7M${x} ${y}q1 -6 0 -10M${x} ${y}q3 -4 6 -6`, C.mossL, 1.7);
  return s;
}
function entrance() {
  const keep = seed; seed = 512;
  const s = shrine() + breach() + forecourt();
  seed = keep;
  return s;
}
export function scene() {
  seed = 41;
  let s = water() + ground() + bays();
  s += guardBase(62, C.gold) + guardBase(636, C.cu);
  s += basin();
  for (const [n, x, y, k] of POS.rune) s += at2(RUNEN[+n.slice(5) - 1], x, y, k);
  s += paths() + temple() + causeway() + sleeper();
  s += fallBowl(-92, 64, 108, 1.05) + fallBowl(-270, 136, 82, .8) + fallBowl(1104, 40, 120, .9);
  // schwimmende Lotus-Lichter (Sockel; Flamme ist animiert)
  for (const [x, y] of LANTERNS) s += E(x, y + 5, 15, 5, C.glowL, 0, { opacity: .3 }) + [-9, -4, 4, 9].map((d) => P(`M${x} ${y + 5}Q${x + d * 1.5} ${y + 2} ${x + d * 1.2} ${y - 6}Q${x + d * .3} ${y - 2} ${x} ${y + 5}Z`, '#f0b7c6', 1.4)).join('') + E(x, y + 4, 8, 3, C.moss, 1.4);
  s += entrance();
  return s;
}
export const LANTERNS = [[58, 72], [166, 114], [62, 560], [146, 540], [746, 108], [824, 176], [748, 596], [820, 528], [-6, 232], [8, 440], [-196, 420], [370, 644], [560, 10], [344, 12], [930, 540], [-236, 260]];

// ---------- Figuren ----------
// Waechter oben (Ursprung 470,112 = Wasserlinie): Gesicht nach vorn, goldene Schale auf dem Kopf
function headTop(open) {
  let s = '';
  // Haar und Ohren
  s += P('M-46 2C-60 -18 -56 -56 -34 -68Q0 -80 34 -68C56 -56 60 -18 46 2Q30 10 24 -4L-24 -4Q-30 10 -46 2Z', C.mD, 3);
  for (const [x, y] of [[-46, -12], [-48, -30], [-43, -47], [46, -12], [48, -30], [43, -47]]) s += Ci(x, y, 9, C.m, 2) + L(`M${x - 4} ${y}q4 -6 8 0`, C.mS, 1.6);
  // Gesicht
  s += P('M-35 -52Q0 -68 35 -52C40 -24 36 -2 22 6Q0 14 -22 6C-36 -2 -40 -24 -35 -52Z', C.m, 3);
  s += P('M14 -55Q36 -48 35 -52C40 -24 36 -2 22 6Q14 9 8 10C26 -8 28 -30 14 -55Z', C.mD);
  s += L('M-27 -48Q-8 -56 6 -54', C.mL, 4);
  // Stirnreif
  s += P('M-37 -54Q0 -70 37 -54L36 -46Q0 -61 -36 -46Z', C.gold, 2.2) + Ci(0, -58, 4.5, '#64dcd0', 1.8);
  // Brauen, Augen, Nase, Mund
  s += L('M-26 -38q10 -5 19 -3M7 -41q10 -2 19 3', K, 2.8);
  s += L('M-4 -34Q-8 -18 -8 -14Q0 -8 8 -14', K, 2.2) + L('M-2 -34L-3 -20', C.mL, 3);
  if (open) {
    for (const x of [-16, 16]) s += halo(x, -29, 17, 12, C.glowL, .3) + P(`M${x - 10} -29Q${x} -38 ${x + 10} -29Q${x} -22 ${x - 10} -29Z`, '#eafff8', 2.2) + Ci(x, -29, 4.2, '#19b7b0', 1.4) + Ci(x - 1.4, -30.4, 1.3, '#ffffff');
  } else s += L('M-26 -29q10 7 19 0M7 -29q10 7 19 0', K, 2.8);
  s += L('M-11 -5q11 5 22 0', K, 2.6) + L('M-7 1q7 3 14 0', C.mS, 2);
  s += L('M20 -24l6 9 -4 6 5 7', C.mS, 1.4);
  s += waterline(C.foam);
  return s;
}
const waterline = () => P('M-60 2Q-40 -5 -20 2T20 2T60 1Q50 16 0 17T-60 2Z', C.mid, 0, { opacity: .82 }) + wave(-58, 2, 44, C.foam, .95, 2.4) + wave(-8, 4, 40, C.foam, .95, 2.4) + wave(30, 1, 30, C.foam, .95, 2.4);
// Waechterin unten (Ursprung 470,604): Gesicht nach vorn, Zoepfe, Kupferschale auf dem Kopf; sie schleudert das Wasser nach oben
function headBottom(open) {
  let s = '';
  s += P('M-40 -8C-50 -40 -36 -62 -14 -66Q0 -70 14 -66C36 -62 50 -40 40 -8Q28 2 20 -10L-20 -10Q-28 2 -40 -8Z', C.mD, 3);
  // Zoepfe ins Wasser
  for (const d of [-1, 1]) for (let i = 0; i < 4; i++) { const x = d * (37 + i * 5), y = -30 + i * 10; s += E(x, y, 9.5 - i * .5, 8, i % 2 ? C.mD : C.m, 2) + L(`M${x - 5} ${y - 2}q5 6 10 0`, C.mS, 1.6); }
  s += P('M-31 -48Q0 -62 31 -48C35 -26 28 -6 16 2Q0 11 -16 2C-28 -6 -35 -26 -31 -48Z', C.m, 3);
  s += P('M12 -52Q32 -44 31 -48C35 -26 28 -6 16 2Q10 5 6 6C24 -10 26 -30 12 -52Z', C.mD);
  s += P('M-31 -45Q-12 -44 0 -57Q12 -44 31 -45Q24 -64 0 -64Q-24 -64 -31 -45Z', C.mL, 2) + L('M-22 -54q10 0 17 -6M22 -54q-10 0 -17 -6', C.mS, 1.6);
  s += P('M-33 -46Q-18 -50 0 -60Q18 -50 33 -46L32 -40Q14 -44 0 -53Q-14 -44 -32 -40Z', C.cu, 2) + Ci(0, -54, 4.2, '#64dcd0', 1.8);
  s += L('M-22 -36q8 -4 16 -1M6 -37q8 -3 16 1', K, 2.2);
  s += L('M-2 -33Q-5 -19 -6 -16Q0 -12 6 -16', K, 2);
  if (open) for (const x of [-14, 14]) s += halo(x, -28, 16, 11, C.glowL, .3) + P(`M${x - 9} -28Q${x} -37 ${x + 9} -28Q${x} -21 ${x - 9} -28Z`, '#eafff8', 2.2) + Ci(x, -28, 4, '#19b7b0', 1.4) + Ci(x - 1.3, -29.4, 1.3, '#ffffff');
  else s += L('M-23 -28q9 7 17 0M6 -28q9 7 17 0', K, 2.6) + L('M-21 -25l-3 3M21 -25l3 3', K, 1.6);
  s += P('M-9 -7Q-4 -11 0 -8Q4 -11 9 -7Q0 2 -9 -7Z', C.cu, 1.8) + L('M-8 -7q8 3 16 0', K, 1.4);
  s += Ci(-30, -18, 4, C.cu, 1.6) + Ci(30, -18, 4, C.cu, 1.6);
  s += waterline();
  return s;
}
const sc9 = (b) => `<g transform="scale(0.9)">${b}</g>`;

// ---------- Haende und Schalen (Aufbau wie Variante 1, quelle/riesen.mjs; Ursprung = Mitte des Schalenrands) ----------
const RX = 55, RY = 21;
const TRIM = { oben: [C.gold, C.goldL], unten: [C.cu, C.cuL] };
function koerper(k, shade) {
  const [t, tl] = TRIM[k]; let s = '';
  if (shade) s += E(-4, 46, 46, 9, '#10293f', 0, { opacity: .38 });
  s += P('M-18 36Q-20 44 -26 47H26Q20 44 18 36Z', C.mS, 2.6);
  s += P(`M${-RX - 2} 0Q${-RX + 2} 32 -20 38Q0 42 20 38Q${RX - 2} 32 ${RX + 2} 0Q0 ${RY + 6} ${-RX - 2} 0Z`, C.m, 3);
  s += P(`M${RX - 2} 8Q${RX - 10} 30 20 36Q10 39 0 39Q30 30 ${RX - 2} 8Z`, C.mD) + P(`M${-RX + 4} 9Q${-RX + 10} 26 -30 33Q-36 22 -38 17Z`, C.mL);
  s += P(`M${-RX + 1} 14Q0 ${RY + 20} ${RX - 1} 14L${RX - 4} 23Q0 ${RY + 29} ${-RX + 4} 23Z`, t, 2.2) + L(`M${-RX + 8} 22Q0 ${RY + 20} ${RX - 8} 22`, tl, 2.2);
  s += E(0, 0, RX + 3, RY + 2, t, 3) + E(0, 0, RX - 4, RY - 3.5, '#14506a', 2.2) + E(0, 4, RX - 8, RY - 8, '#0f3a57');
  s += L(`M${-RX + 1} -3Q-30 ${-RY} 0 ${-RY}Q30 ${-RY} ${RX - 1} -3`, tl, 2.4);
  return s;
}
function hand(sg, y = 0) {
  const X = (v) => f(sg * v), Y = (v) => f(v + y);
  let s = P(`M${X(52)} ${Y(30)}Q${X(72)} ${Y(30)} ${X(72)} ${Y(12)}Q${X(71)} ${Y(-2)} ${X(60)} ${Y(-6)}L${X(50)} ${Y(-6)}Q${X(62)} ${Y(10)} ${X(46)} ${Y(22)}Z`, C.mL, 2.6);
  for (const [a, b, c, d] of [[58, -7, 42, -3], [63, 1, 45, 6], [65, 10, 46, 15], [62, 19, 44, 23]]) s += P(`M${X(a)} ${Y(b)}Q${X(a + 4)} ${Y(b + 4)} ${X(a)} ${Y(b + 8)}L${X(c)} ${Y(d + 8)}Q${X(c - 7)} ${Y(d + 5)} ${X(c)} ${Y(d)}Z`, C.m, 2.2) + L(`M${X(c)} ${Y(d + 6)}L${X((a + c) / 2)} ${Y((b + d) / 2 + 7)}`, C.mD, 1.6);
  return s;
}
function vorn(k) { const t = TRIM[k][0]; return L(`M${-RX + 2} 4Q-30 ${RY - 1} 0 ${RY}Q30 ${RY - 1} ${RX - 2} 4`, t, 5) + L(`M${-RX + 2} 7Q-30 ${RY + 3} 0 ${RY + 3}Q30 ${RY + 3} ${RX - 2} 7`, K, 2.2) + hand(-1) + hand(1); }
function kipp(k) {
  const [t, tl] = TRIM[k], low = k === 'unten'; let s = '';
  if (!low) {
    s += P(`M${-RX - 2} 2Q${-RX + 6} 30 -18 36Q0 40 18 36Q${RX - 6} 30 ${RX + 2} 2Q0 -18 ${-RX - 2} 2Z`, C.m, 3) + E(0, 10, RX + 3, 30, t, 3) + E(0, 9, RX - 5, 23, '#2fc3bb', 2.2);
    s += P('M-30 14Q0 30 30 14Q18 36 14 44Q0 50 -14 44Q-18 36 -30 14Z', '#8ff0dc', 2.6) + L('M-8 26Q-6 36 -7 44M6 24Q8 34 7 43', C.foam, 3) + L('M-40 -2Q-20 -14 6 -13', tl, 3);
  } else {
    s += P(`M${-RX - 2} -4Q${-RX + 4} 34 -20 40Q0 44 20 40Q${RX - 4} 34 ${RX + 2} -4Q0 14 ${-RX - 2} -4Z`, C.m, 3) + P(`M${-RX + 1} 14Q0 ${RY + 20} ${RX - 1} 14L${RX - 4} 23Q0 ${RY + 29} ${-RX + 4} 23Z`, t, 2.2);
    for (const x of [-30, -10, 10, 30]) s += Ci(x, 31 - x * x * .006, 3.6, tl, 1.4);
    s += E(0, -8, RX + 3, 13, t, 3) + E(0, -8, RX - 5, 8, '#2fc3bb', 2.2) + P('M-24 -12Q-14 -26 0 -28Q14 -26 24 -12Q10 -4 0 -5Q-10 -4 -24 -12Z', '#8ff0dc', 2.6) + L('M-8 -10Q-7 -18 -4 -24M7 -10Q6 -18 4 -23', C.foam, 3);
  }
  return s + hand(-1, low ? -4 : 3) + hand(1, low ? -4 : 3);
}
// Arme (absolute Rahmen-px): steigen neben dem Kopf aus der Lagune und enden im Handgelenk
function arm(p0, c, p1, w0, w1, trim) {
  const pts = Array.from({ length: 13 }, (_, i) => { const t = i / 12, m = 1 - t; const x = m * m * p0[0] + 2 * m * t * c[0] + t * t * p1[0], y = m * m * p0[1] + 2 * m * t * c[1] + t * t * p1[1]; const dx = 2 * m * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]), dy = 2 * m * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]), l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * t) / 2; return [x, y, -dy / l * w, dx / l * w]; });
  let s = P(smooth([...pts.map((p) => [p[0] + p[2], p[1] + p[3]]), ...pts.map((p) => [p[0] - p[2], p[1] - p[3]]).reverse()]), C.m, 3);
  s += L('M' + pts.slice(1, 11).map((p) => `${f(p[0] + p[2] * .42)} ${f(p[1] + p[3] * .42)}`).join('L'), C.mD, w1 * .3) + L('M' + pts.slice(1, 11).map((p) => `${f(p[0] - p[2] * .45)} ${f(p[1] - p[3] * .45)}`).join('L'), C.mL, w1 * .18);
  const q = pts[8]; const band = `M${f(q[0] + q[2])} ${f(q[1] + q[3])}L${f(q[0] - q[2])} ${f(q[1] - q[3])}`;
  return s + L(band, K, 10) + L(band, trim, 5.5) + E(p0[0], p0[1], w0 * .6, w0 * .22, C.glow, 0, { opacity: .55 }) + wave(p0[0] - w0 * .65, p0[1], w0 * 1.3, C.foam, .95, 2.4);
}
export const BOWLY = { oben: 84, unten: 548 };
const sc = (b, s_ = .9) => `<g transform="scale(${s_})">${b}</g>`;
const ARMS = { oben: () => [-1, 1].map((d) => arm([470 + d * 56, 56], [470 + d * 100, 94], [470 + d * 57, 108], 26, 19, C.gold)).join(''), unten: () => [-1, 1].map((d) => arm([470 + d * 62, 638], [470 + d * 94, 576], [470 + d * 57, 570], 27, 19, C.cu)).join('') };
// Guss: Ursprung = Ausguss, waechst zum Ziel (d = Richtung)
function guss(d, Ln) {
  const Q = (t, x) => `${f(x)} ${f(d * Ln * t)}`;
  let s = P(`M${Q(0, -12)}C${Q(.35, -9)} ${Q(.65, -20)} ${Q(.96, -19)}Q${Q(1.02, 0)} ${Q(.96, 19)}C${Q(.65, 20)} ${Q(.35, 9)} ${Q(0, 12)}Z`, '#2fc3bb', 3);
  s += P(`M${Q(.04, -6)}C${Q(.4, -4)} ${Q(.6, -12)} ${Q(.92, -10)}L${Q(.92, -2)}C${Q(.6, -4)} ${Q(.4, 2)} ${Q(.04, 1)}Z`, '#bffcec') + L(`M${Q(.1, 5)}C${Q(.4, 4)} ${Q(.6, 10)} ${Q(.86, 11)}`, '#ffffff', 2.8);
  for (const [x, t, r] of [[-26, .95, 9], [-13, 1.02, 11], [4, 1.04, 12], [19, .99, 10], [28, .92, 7]]) s += Ci(x, d * Ln * t, r, C.foam, 2, { stroke: '#1b7486' });
  return s;
}
const RUNEN = ['M-10 -9L-3 -15L9 -8L4 -1L-5 -3L-6 10L0 14L10 6M-11 0L-10 3', 'M-12 5Q-4 -1 -9 -12Q6 -16 11 -4L4 10L0 4M-6 10L-5 12', 'M-12 -4Q-4 -18 9 -9L3 -4L11 7Q0 15 -7 8L-5 1', 'M-11 -7L0 -14L10 -10L6 2L-2 -2L-7 11L7 9', 'M-9 -12Q9 -12 11 2L1 12L-9 5L-2 0L3 3', 'M-12 -9L-4 -14L11 -6L8 9L0 5L1 -3L-9 3L-6 12'];
const nebel = (rx, ry, sd) => { let st_ = seed; seed = sd * 97 + 5; let s = ''; for (let i = 0; i < 11; i++) { const u = i / 10 - .5, x = u * rx * 1.7 + R(-rx, rx) * .12, y = Math.sin(i * 1.7 + sd) * ry * .34, w = rx * (.36 - Math.abs(u) * .3), h = ry * (.62 - Math.abs(u) * .5); for (const k of [1.25, .9, .55]) s += P(blob(x, y, w * k, h * k, 9, .28), '#bdeee6', 0, { opacity: .058 }); } for (let i = 0; i < 3; i++) s += P(`M${f(-rx * (.75 - i * .2))} ${f(-ry * .2 + i * ry * .22)}q${f(rx * .3)} ${f(-ry * .35)} ${f(rx * .62)} 0t${f(rx * .5)} -1q${f(-rx * .3)} ${f(ry * .22)} ${f(-rx * .6)} ${f(ry * .1)}t${f(-rx * .52)} 1Z`, '#d9faf3', 0, { opacity: .11 }); seed = st_; return s; };

export const FIG = {
  'arme-oben': ARMS.oben(), 'arme-unten': ARMS.unten(),
  'schale-oben': sc(koerper('oben', true)), 'schale-unten': sc(koerper('unten', false)),
  'schale-oben-vorn': sc(vorn('oben')), 'schale-unten-vorn': sc(vorn('unten')),
  'schale-oben-kipp': sc(kipp('oben')), 'schale-unten-kipp': sc(kipp('unten')),
  'nebel-a': nebel(120, 30, 1), 'nebel-b': nebel(78, 22, 2), 'nebel-c': nebel(48, 15, 3),
  ...Object.fromEntries(RUNEN.map((d, i) => [`rune-${i + 1}`, halo(0, 0, 17, 17, '#7ff5e2', .2) + L(d, '#8ff7e4', 3.4) + L(d, '#f2fffb', 1.2)])),
  'geist-thron': halo(0, -22, 24, 34, '#b9a3ff', .2) + L('M0 -52V-78', '#d9ccff', 9, { opacity: .3 }) + L('M0 -52V-92', '#efe9ff', 3, { opacity: .5 }) + P('M-10 0L-12 -30Q0 -46 12 -30L10 0Z', '#cbbcff', 2, { opacity: .55, stroke: '#efe9ff' }) + P('M-13 -12H13L11 -5H-11Z', '#efe9ff', 0, { opacity: .7 }) + Ci(0, -27, 5, '#ffffff', 0, { opacity: .7 }) + star(-14, -44, 5, '#ffffff') + star(13, -54, 4, '#e2d8ff'),
  'schlaefer-augen': [-30, 30].map((x) => halo(x, 0, 20, 8, '#8ff7e4', .26) + L(`M${x - 13} -1q13 8 26 0`, '#d8fff6', 3)).join(''),
  'funke-gold': halo(0, 0, 9, 9, '#ffd45a', .3) + star(0, 0, 5, '#fff2b8') + Ci(0, 0, 1.8, '#ffffff'),
  'funke-tuerkis': halo(0, 0, 9, 9, '#5ff0dc', .3) + star(0, 0, 5, '#c9fff2') + Ci(0, 0, 1.8, '#ffffff'),
  spiegel: (() => { seed = 7; return mirrorArt(); })(),
  'kopf-oben': `<g transform="scale(0.85)">${headTop(false)}</g>`,
  'kopf-oben-wach': `<g transform="scale(0.85)">${headTop(true)}</g>`,
  'kopf-unten': sc9(headBottom(false)),
  'kopf-unten-wach': sc9(headBottom(true)),
  'schale-wasser': E(0, 0, 41, 13.5, '#2fc3bb', 1.6) + E(-3, -1, 29, 8.5, '#8ff0dc') + L('M-30 -3Q-18 -11 2 -10', '#eafff8', 2.4) + star(17, -3, 6, '#ffffff'),
  'perle-aus': P('M0 -7L6 0L0 7L-6 0Z', '#41586a', 1.8),
  'perle-oben': halo(0, 0, 9, 9, C.goldL, .2) + P('M0 -7L6 0L0 7L-6 0Z', C.goldL, 1.8) + Ci(-1.5, -2, 1.6, '#ffffff'),
  'perle-unten': halo(0, 0, 9, 9, '#ffb08a', .22) + P('M0 -7L6 0L0 7L-6 0Z', '#ff9a68', 1.8) + Ci(-1.5, -2, 1.6, '#ffffff'),
  // Zeiger (bereit): Tropfenkette zur Zielkachel, Spitze nach unten (+y)
  'zeiger-oben': L('M-11 -6L0 5L11 -6', K, 8) + L('M-11 -6L0 5L11 -6', '#ffd45a', 4.2),
  'zeiger-unten': L('M-11 -6L0 5L11 -6', K, 8) + L('M-11 -6L0 5L11 -6', '#ff8a58', 4.2),
  // Schwall-Kamm: Bug der Spuel-Front, Laufrichtung +x, quer zum Steg 34 breit
  schwall: halo(4, 0, 30, 28, C.glowL, .16) + P('M-20 -14Q4 -22 14 -12Q24 0 14 12Q4 22 -20 14Q-6 8 -8 0Q-6 -8 -20 -14Z', '#2fc3bb', 2.6) + P('M0 -15Q16 -10 17 0Q16 10 0 15Q8 7 8 0Q8 -7 0 -15Z', '#dcfff4') + [[12, -13, 6], [19, -3, 7], [17, 8, 6], [8, 15, 4.5], [4, -18, 4]].map(([x, y, r]) => Ci(x, y, r, '#eafff8', 1.8, { stroke: '#1b7486' })).join('') + [[30, -12, 2.6], [33, 5, 2], [27, 16, 2.4]].map(([x, y, r]) => Ci(x, y, r, '#dcfff4', 1.4)).join(''),
  'guss-oben': guss(1, 108), 'guss-unten': guss(-1, 92),
  flamme: halo(0, -6, 22, 18, C.gold, .2) + P('M0 -16Q7 -7 4 -2Q0 3 -4 -2Q-7 -7 0 -16Z', '#ffd45a', 1.4) + P('M0 -8Q3 -4 0 -1Q-3 -4 0 -8Z', '#fff7d0'),
  'feuer': halo(0, -6, 18, 20, C.gold, .2) + P('M-7 0Q-10 -10 -3 -13Q-3 -8 0 -8Q-3 -18 4 -24Q3 -15 8 -11Q11 -4 6 0Z', '#ff8a2a', 2) + P('M-3 0Q-5 -7 1 -12Q1 -7 4 -5Q5 -2 3 0Z', '#ffe27a'),
  schimmer: wave(-18, 0, 36, '#fffdf0', .9, 2),
  glanz: star(0, 0, 8, '#eafff8'),
  irrfunke: halo(0, 0, 9, 9, C.glowL, .34) + Ci(0, 0, 2.6, '#eafff8'),
  fall: L('M0 -10v20', '#ffffff', 3, { opacity: .9 }),
  ring: E(0, 0, 30, 9, 'none', 0, { stroke: '#bffcec', 'stroke-width': 2 }),
};
export const POS = {
  spiegel: [['spiegel', 0, 0]],
  kopf: [['kopf-oben', 470, 62], ['kopf-unten', 470, 636]],
  schalen: [['schale-oben', 470, 84], ['schale-unten', 470, 548]],
  perlen: { oben: [-32, -17, 0, 17, 32].map((x) => [470 + x, 84 + (x === 0 ? 27 : Math.abs(x) < 20 ? 25.5 : 21.5)]), unten: [-32, -17, 0, 17, 32].map((x) => [470 + x, 548 + (x === 0 ? 27 : Math.abs(x) < 20 ? 25.5 : 21.5)]) },
  guss: [['guss-oben', 470, 122], ['guss-unten', 470, 523]],
  tropfen: { oben: [[470, 148, 0], [470, 172, 0], [470, 196, 0]], unten: [[470, 514, 180], [470, 496, 180], [470, 478, 180]] },
  nebel: [['nebel-a', -220, 70], ['nebel-a', -190, 366], ['nebel-a', -120, 634], ['nebel-a', 1080, 618], ['nebel-a', 1090, 40], ['nebel-b', -40, 210], ['nebel-b', -50, 486], ['nebel-b', 250, -2], ['nebel-b', 660, 650], ['nebel-c', 100, 110], ['nebel-c', 110, 588], ['nebel-c', 790, 104], ['nebel-c', 790, 582], ['nebel-c', 470, 60], ['nebel-c', 470, 640], ['nebel-b', 300, 652], ['nebel-a', 1090, 440], ['nebel-b', 960, 500], ['nebel-b', -220, 250], ['nebel-b', 1180, 230], ['nebel-a', -250, 500]],
  rune: [[270, 196], [270, 430], [670, 448], [670, 170], [470, 184], [470, 484]].map(([x, y], i) => [`rune-${i + 1}`, x, y, .95]).concat([[330, 292], [490, 292], [330, 368], [490, 368]].map(([x, y], i) => [`rune-${i + 2}`, x, y, .5])).concat([878, 914, 950, 986, 1022, 1058].map((x, i) => [`rune-${i + 1}`, x, 496, .55])),
  geist: [['geist-thron', 874, 168]],
  schlaefer: [['schlaefer-augen', -80, 550]],
  funken: [[58, 70], [166, 112], [62, 558], [748, 594], [-6, 230], [-12, 434], [330, 300], [392, 366], [470, 290], [548, 366], [410, 40], [532, 40], [408, 600], [532, 600], [-80, 530], [868, 250], [868, 362], [976, 346], [930, 536], [-200, 420], [-92, 150], [1104, 130]],
  flamme: LANTERNS.map(([x, y]) => ['flamme', x, y + 1]),
  feuer: [[868, 260], [868, 370], [976, 354]].map(([x, y]) => ['feuer', x, y]),
  schimmer: [[318, 308], [498, 340], [360, 364], [462, 296]].map(([x, y]) => ['schimmer', x, y]),
  glanz: [[140, 66], [770, 150], [-60, 300], [308, 296], [512, 364], [920, 226], [-92, 50], [780, 590]].map(([x, y]) => ['glanz', x, y]),
  irrfunke: [[196, 150], [650, 120], [206, 440], [640, 520], [-40, 470], [760, 90], [-160, 200], [1000, 520], [378, 176], [566, 470]].map(([x, y]) => ['irrfunke', x, y]),
  fall: [[-92, 110], [-270, 180], [1104, 90]].map(([x, y]) => ['fall', x, y]),
  ring: [[470, 64], [470, 640], [-92, 172], [-270, 218], [1104, 160], [-80, 588]].map(([x, y]) => ['ring', x, y]),
};
export const VB = [-340, -10, 1580, 680];
export const wrap = (body, vb = VB) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${vb[2]}" height="${vb[3]}">\n${body}\n</svg>\n`;

if (process.argv[1]?.endsWith('gen.mjs')) {
  const sc = scene();
  fs.writeFileSync(D + 'hallen-v2-scene.svg', wrap(sc.replace(/></g, '>\n<')));
  const BOX = { spiegel: [286, 286, 248, 84], 'kopf-oben': [-62, -96, 124, 118], 'kopf-oben-wach': [-62, -96, 124, 118], 'kopf-unten': [-62, -96, 124, 118], 'kopf-unten-wach': [-62, -96, 124, 118], 'arme-oben': [360, 20, 220, 130], 'arme-unten': [360, 540, 220, 120], 'schale-oben': [-68, -30, 136, 80], 'schale-unten': [-68, -30, 136, 80], 'schale-oben-vorn': [-70, -16, 140, 52], 'schale-unten-vorn': [-70, -16, 140, 52], 'schale-oben-kipp': [-72, -36, 144, 92], 'schale-unten-kipp': [-72, -36, 144, 92], 'schale-wasser': [-44, -18, 88, 36], schwall: [-56, -28, 88, 56], 'guss-oben': [-40, -4, 80, 128], 'guss-unten': [-40, -106, 80, 110], 'nebel-a': [-150, -40, 300, 80], 'nebel-b': [-100, -30, 200, 60], 'nebel-c': [-60, -20, 120, 40], 'geist-thron': [-34, -96, 68, 100], 'schlaefer-augen': [-54, -12, 108, 24] };
  for (const [n, b] of Object.entries(FIG)) fs.writeFileSync(D + `figures/${n}.svg`, wrap(b, BOX[n] || [-34, -30, 68, 60]));
  fs.writeFileSync(D + 'hallen-v2-positions.json', JSON.stringify({ _info: 'Rahmen-px (Kachel 40, Feld ab 50,50). [Figur, x, y] = Ursprung der Figur.', ...POS }));
}
