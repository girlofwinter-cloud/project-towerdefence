// Die Runentore: Generator. Rahmen-px (Kachel 40, Feld ab 50,50). Mal-Helfer aus strasse-der-riesen/v1 (lib.mjs).
// Leitidee: Der heilige Hainbaum ist zerrissen. Terrasse 1 traegt die Wurzel, Terrasse 2 den Stamm, Terrasse 3 die Krone.
import fs from 'fs';
import { S, smooth, blob, rng, f1, tc } from './lib.mjs';
const D = new URL('../', import.meta.url).pathname;
const r = rng(41), R = (a, b) => a + (b - a) * r(), pick = (a) => a[Math.floor(r() * a.length)];
export const C = { sky: ['#8f7fc0', '#a98fc8', '#c99ac6', '#e9a9bb', '#f6c0ae', '#ffd8b0', '#ffe9c4'],
  cl1: '#fff3ea', cl2: '#f7d3da', cl3: '#d9b4d3', cl4: '#b596c4',
  // je Terrasse: Boden, Fleck hell, Fleck dunkel, Kante, Grasbuschel dunkel/hell
  isle: [['#7fa873', '#9dc084', '#659367', '#b5d089', '#4f7a54', '#c2dc94'], ['#9c9ab0', '#b0b3c4', '#86829e', '#c9cbd8', '#5f6e78', '#cdd6c2'], ['#a3ad82', '#c4bf90', '#8b9a78', '#d8cf94', '#6e7f58', '#e6dca0']],
  rk: '#9a7590', rkL: '#b98ea0', rkD: '#70547a', rkDD: '#4f3a60',
  bk: '#8d5f4c', bkL: '#b07f62', bkD: '#66433a', wood: '#e2b98a', sap: '#ffd45e', sapL: '#fff3b8',
  pE: '#5a3a3c', pM: '#c99b7c', p: '#e8c6a2', pL: '#f6deba',
  st: '#567378', stL: '#739b95', gold: '#f2c14e', glyph: '#fff6a1', K: '#2b1a10',
  A: '#3fd68a', AL: '#c6ffd9', AD: '#14654a', B: '#38c6e8', BL: '#d6f8ff', BD: '#15587e', U: '#ff6fae', UL: '#ffd9ea', UD: '#8c2a66' };
const poly = (p) => 'M' + p.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L') + 'Z';
function wob(pts, step = 34, amp = 3) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length], l = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(l / step));
    for (let k = 0; k < n; k++) { const j = k ? amp : 1; out.push([ax + (bx - ax) * k / n + R(-j, j), ay + (by - ay) * k / n + R(-j, j)]); }
  }
  return out;
}
// ---------- Wege ----------
const WP = [[[-1, 10], [4, 10], [4, 6], [1, 6], [1, 2], [5, 2]], [[8, 3], [12, 3], [12, 7], [8, 7], [8, 11], [12, 11]], [[15, 2], [18, 2], [18, 6], [15, 6], [15, 10], [18, 10], [18, 14]]];
function line(wp, i) {
  const P = wp.map(([c, q]) => tc(c, q));
  if (i === 0) P[0] = [-350, P[0][1]];
  if (i === 2) P[P.length - 1] = [P.at(-1)[0], 690];
  const rad = 27, out = [P[0]];
  for (let k = 1; k < P.length - 1; k++) {
    const a = P[k - 1], b = P[k], c = P[k + 1];
    const u = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    const u1 = u(a, b), u2 = u(b, c), p1 = [b[0] - u1[0] * rad, b[1] - u1[1] * rad], p2 = [b[0] + u2[0] * rad, b[1] + u2[1] * rad];
    for (let t = 0; t <= 1.001; t += .125) out.push([(1 - t) ** 2 * p1[0] + 2 * (1 - t) * t * b[0] + t * t * p2[0], (1 - t) ** 2 * p1[1] + 2 * (1 - t) * t * b[1] + t * t * p2[1]]);
  }
  out.push(P.at(-1));
  return out;
}
export const LINES = WP.map(line);
const dense = LINES.map((pts) => { const o = []; for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(l / 12)); for (let k = i > 1 ? 1 : 0; k <= n; k++) o.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n, (bx - ax) / (l || 1), (by - ay) / (l || 1)]); } return o; });
const pathDist = (x, y) => Math.min(...dense.flat().map((p) => Math.hypot(p[0] - x, p[1] - y)));
function ribbon(pts, half, jit, sd) {
  const side = (s) => pts.map((p, i) => { const w = half + (Math.sin(i * .9 + sd + s) + Math.sin(i * .37 + s * 2)) * jit; return [p[0] - p[3] * w * s, p[1] + p[2] * w * s]; });
  return smooth([...side(1), ...side(-1).reverse()]);
}
export const WALK = LINES.map((l, i) => { const p = l.slice(); if (i === 0) p[0] = [0, p[0][1]]; if (i === 2) p[p.length - 1] = [p.at(-1)[0], 660]; return 'M' + p.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L'); });

// ---------- Terrassen (Umriss): 1 ausladend-wurzelig, 2 kantig-gebrochen, 3 rund wie eine Bluete ----------
const ISLES = [
  [[-350, 437], [-250, 441], [-160, 434], [-90, 442], [-20, 432], [30, 414], [14, 372], [40, 330], [26, 262], [42, 150], [18, 110], [56, 52], [130, 42], [210, 50], [278, 40], [294, 70], [287, 180], [297, 300], [286, 420], [296, 520], [280, 578], [228, 590], [182, 578], [140, 592], [82, 584], [40, 572], [22, 536], [34, 512], [-30, 503], [-110, 510], [-200, 500], [-350, 508]],
  [[334, 46], [396, 34], [414, 44], [496, 36], [524, 52], [606, 46], [612, 160], [602, 236], [612, 290], [605, 420], [612, 530], [604, 578], [574, 612], [500, 604], [470, 622], [416, 610], [362, 614], [328, 578], [336, 470], [326, 330], [337, 210], [327, 90]],
  [[654, 56], [700, 40], [748, 52], [790, 44], [808, 72], [802, 140], [812, 196], [846, 214], [868, 262], [856, 300], [872, 360], [854, 410], [874, 468], [852, 512], [860, 560], [828, 590], [820, 690], [762, 690], [756, 614], [712, 618], [690, 582], [656, 566], [646, 450], [660, 330], [646, 210], [658, 110]],
];
export const OUT = ISLES.map((p) => wob(p, 36, 3));
const inPoly = (poly_, x, y) => { let c = false; for (let i = 0, j = poly_.length - 1; i < poly_.length; j = i++) { const [a, b] = poly_[i], [d, e] = poly_[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
const onIsle = (x, y, m = 0) => OUT.some((p) => [[0, 0], [m, 0], [-m, 0], [0, m], [0, -m]].every(([a, b]) => inPoly(p, x + a, y + b)));

// ---------- Hindernisse ----------
const rect = (c0, c1, r0, r1) => { const o = []; for (let c = c0; c <= c1; c++) for (let q = r0; q <= r1; q++) o.push([c, q]); return o; };
export const HIND = [
  ['Abgrund Spalte 6', rect(6, 6, 0, 13)], ['Abgrund Spalte 14', rect(14, 14, 0, 13)],
  ['Abbruchkante Terrasse 1', rect(0, 5, 13, 13)], ['Abbruchkante Terrasse 2 (Wolkenangler)', [[7, 13], [13, 13]]],
  ['Abbruchkante Terrasse 3 (Orogas-Blick)', [...rect(19, 19, 0, 3), [15, 13], [19, 13]]],
  ['Wurzelklaue am Eingang', rect(0, 2, 8, 9)], ['Grosse Wurzel', rect(0, 3, 11, 12)],
  ['Hainstein-Kreis', rect(2, 3, 3, 4)], ['Priesterbogen', rect(9, 10, 0, 1)],
  ['Der hohle Stamm', rect(9, 11, 8, 10).filter(([c, q]) => !(c === 11 && q === 10))], ['Die gefallene Krone', rect(16, 18, 7, 9)],
  ['Torboegen (Kachel ueber jedem Tor)', [[5, 1], [8, 2], [12, 10], [15, 1]]],
  ['Runenstufe unter dem antippbaren Tor', [[12, 12]]],
];
export const GATES = { a_in: tc(5, 2), a_out: tc(8, 3), b_in: tc(12, 11), b_out: tc(15, 2) };

// ---------- Bausteine ----------
const GLYPH = ['M-5-12L5-4L-5 3L5 12', 'M-6-10Q9-12 2 0Q-8 8 6 11', 'M0-12V12M0-12L7-5L0 1', 'M-6-8L0-13L6-8M0-13V6M-6 12L0 6L6 12', 'M6-10Q-10-6 0 2T-5 12'];
const glyph = (s, x, y, k, i, col = C.glyph, sw = 3.2) => {
  let isY = false;
  const d = GLYPH[i % 5].replace(/([MLQTV])|(-?\d+(?:\.\d+)?)/g, (m, c, v) => { if (c) { isY = c === 'V'; return ' ' + c; } const out = f1(+v * k + (isY ? y : x)); isY = !isY; return ' ' + out; });
  s.line(d, col, Math.max(1.4, sw * k));
};
function stone(s, x, foot, w, h, gi, lean = 0) {
  const t = foot - h, hw = w / 2;
  s.shadow(x + 6, foot + 1, hw * 1.25, hw * .36, .32);
  s.path(poly([[x - hw, foot - 3], [x - hw * 1.04 + lean * .6, t + h * .22], [x - hw * .55 + lean, t + 3], [x + hw * .35 + lean, t - 2], [x + hw * 1.02 + lean * .8, t + h * .17], [x + hw * .92, foot - 4], [x + hw * .2, foot + 3]]), C.st, { sw: 2.6 });
  s.path(poly([[x - hw * .9, foot - 8], [x - hw * .93 + lean * .6, t + h * .23], [x - hw * .5 + lean, t + 6], [x + hw * .2 + lean, t + 3], [x - hw * .45 + lean, t + h * .2], [x - hw * .5, foot - 3]]), C.stL, { stroke: null });
  s.line(`M${f1(x - hw * .6 + lean)} ${f1(t + h * .2)}L${f1(x + lean)} ${f1(t + h * .1)}L${f1(x + hw * .62 + lean)} ${f1(t + h * .2)}M${f1(x - hw * .55)} ${f1(foot - h * .14)}L${f1(x)} ${f1(foot - h * .07)}L${f1(x + hw * .55)} ${f1(foot - h * .14)}`, C.gold, 2.2);
  s.ell(x + lean * .5, foot - h * .48, hw * .8, h * .26, '#64dcd0', { op: .24 });
  glyph(s, x + lean * .5, foot - h * .49, Math.min(w / 24, h / 56), gi, C.glyph, 3.6);
}
function tuft(s, x, y, col, k = 1) { s.line(`M${f1(x)} ${f1(y)}q${f1(-2 * k)} ${f1(-5 * k)} ${f1(-5 * k)} ${f1(-7 * k)}M${f1(x)} ${f1(y)}q${f1(k)} ${f1(-6 * k)} 0 ${f1(-10 * k)}M${f1(x)} ${f1(y)}q${f1(3 * k)} ${f1(-4 * k)} ${f1(6 * k)} ${f1(-6 * k)}`, col, 1.8); }
function flower(s, x, y, col) { for (let i = 0; i < 5; i++) { const a = i * 1.257; s.circ(x + Math.cos(a) * 2.6, y + Math.sin(a) * 2.2, 2, col, { nostroke: true, stroke: null }); } s.circ(x, y, 1.5, '#ffd76a', { stroke: null }); }
function puff(s, x, y, w, h, fill, stroke = null, op = 1) {
  const n = Math.max(3, Math.round(w / 34)); let d = `M${f1(x - w / 2)} ${f1(y)}`;
  for (let i = 0; i < n; i++) { const x1 = x - w / 2 + w * (i + 1) / n, xm = x - w / 2 + w * (i + .5) / n, hh = h * (.55 + .75 * Math.sin(Math.PI * (i + .5) / n)) * R(.85, 1.15); d += `C${f1(xm - w / n * .62)} ${f1(y - hh)} ${f1(xm + w / n * .62)} ${f1(y - hh)} ${f1(x1)} ${f1(y - (i < n - 1 ? h * .18 : 0))}`; }
  d += `Q${f1(x + w * .3)} ${f1(y + h * .34)} ${f1(x)} ${f1(y + h * .24)}Q${f1(x - w * .32)} ${f1(y + h * .36)} ${f1(x - w / 2)} ${f1(y)}Z`;
  s.path(d, fill, stroke ? { stroke, sw: 1.8, op } : { stroke: null, op });
}
// dicke Wurzel/Ast als Band mit Kontur und Lichtstreifen; pts = Mittellinie, w0 -> w1
function limb(s, pts, w0, w1, col = C.bk, hi = C.bkL) {
  const q = [];
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 8; k++) { const t = k / 8, p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]; const cm = (j) => .5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t * t * t); q.push([cm(0), cm(1)]); }
  q.push(pts.at(-1));
  const n = q.length, nor = q.map((p, i) => { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
  const wAt = (i) => (w0 + (w1 - w0) * i / (n - 1)) / 2 * (1 + .12 * Math.sin(i * .8));
  const L = q.map((p, i) => [p[0] + nor[i][0] * wAt(i), p[1] + nor[i][1] * wAt(i)]), Rr = q.map((p, i) => [p[0] - nor[i][0] * wAt(i), p[1] - nor[i][1] * wAt(i)]);
  s.path(poly([...L, ...Rr.reverse()]), col, { sw: 2.8 });
  s.line('M' + q.slice(2, -3).map((p, i) => `${f1(p[0] - wAt(i + 2) * .38)} ${f1(p[1] - wAt(i + 2) * .38)}`).join('L'), hi, Math.max(1.6, w0 * .17));
}

// ---------- Himmel ----------
function himmel() {
  const s = new S();
  const bands = [-10, 56, 128, 205, 290, 380, 480, 670];
  s.path('M-340-10H1240V670H-340Z', C.sky[0], { stroke: null });
  for (let i = 1; i < 7; i++) { const y = bands[i]; const pts = []; for (let x = -340; x <= 1372; x += 132) pts.push([x, y + R(-14, 14)]); s.path(smooth(pts, false) + 'L1240 670L-340 670Z', C.sky[i], { stroke: null }); }
  for (const [rr, c, op] of [[170, '#ffd9a8', .35], [112, '#ffe4b4', .5], [70, '#fff0c4', .8], [44, '#fff8dc', 1]]) s.circ(-190, 200, rr, c, { stroke: null, op });
  for (let i = 0; i < 9; i++) { const a = -1.3 + i * .32; s.path(poly([[-190, 200], [-190 + Math.cos(a) * 560, 200 + Math.sin(a) * 560], [-190 + Math.cos(a + .07) * 560, 200 + Math.sin(a + .07) * 560]]), '#fff6d8', { stroke: null, op: .16 }); }
  for (const [x, y, w] of [[-270, 120, 90], [-110, 170, 60], [-60, 76, 44], [-285, 372, 56], [940, 30, 50], [1160, 96, 80]]) {
    s.path(poly([[x - w / 2, y], [x + w / 2, y - 3], [x + w * .28, y + w * .22], [x + w * .06, y + w * .62], [x - w * .16, y + w * .3], [x - w * .34, y + w * .24]]), '#a88bb6', { stroke: '#7d649a', sw: 1.6 });
    s.path(blob(x, y - 2, w * .52, w * .1, 10, .2, r), '#9db7a0', { stroke: '#7d649a', sw: 1.6 });
    for (let k = -1; k <= 1; k++) { const hx = x + k * w * .2; s.path(poly([[hx - w * .05, y - 6], [hx - w * .03, y - 6 - w * .24], [hx + w * .01, y - 8 - w * .3], [hx + w * .05, y - 6 - w * .2], [hx + w * .05, y - 6]]), '#8b9fb2', { stroke: '#7d649a', sw: 1.4 }); }
  }
  for (const [x, y, w, h] of [[-280, 390, 150, 34], [-120, 372, 190, 30], [-10, 402, 120, 26], [310, 108, 74, 20], [630, 250, 80, 20], [318, 470, 84, 22], [920, 510, 190, 40]]) puff(s, x, y, w, h, C.cl2, null, .85);
  // Loecher im Wolkenmeer: tief unten die Welt
  for (const [x, y] of [[-210, 596], [310, 300], [630, 430], [990, 600]]) { s.path(blob(x, y, 34, 30, 11, .25, r), '#7f97b0', { stroke: null }); s.line(`M${x - 28} ${y + 6}q16-16 28-2t26 6`, '#d6ecf2', 2.6); for (let i = 0; i < 9; i++) s.circ(x + R(-20, 20), y + R(-18, 18), R(1.8, 3.4), '#66897e', { stroke: null }); }
  for (let row = 0; row < 4; row++) { const y = 520 + row * 48; for (let x = -340 + (row % 2) * 70; x < 1260; x += 150) { if (row < 3 && (Math.abs(x + 210) < 100 || Math.abs(x - 990) < 100)) continue; puff(s, x + R(-30, 30), y + R(-10, 14), R(170, 230), R(34, 48), [C.cl4, C.cl3, C.cl2, C.cl1][row], null, .95); } }
  for (const x of [310, 630]) for (const [y, w] of [[190, 56], [384, 66], [560, 90]]) puff(s, x + R(-8, 8), y + R(-20, 20), w, 18, C.cl1, null, .8);
  return s;
}

// ---------- Der schlafende Orogas ----------
function riese() {
  const s = new S(); const L = '#5f4268';
  const st = '#c3a9ae', stL = '#dcc3bd', stD = '#9d84a0', moss = '#8fae7e', mossL = '#aec793';
  s.path(smooth([[828, 690], [842, 520], [858, 420], [846, 330], [880, 268], [935, 250], [1030, 250], [1100, 292], [1150, 372], [1186, 470], [1242, 540], [1250, 690]]), stD, { stroke: L, sw: 3 });
  s.path(smooth([[880, 300], [940, 270], [1040, 278], [1088, 330], [1040, 372], [950, 390], [870, 366]]), st, { stroke: L, sw: 2 });
  for (const d of ['M870 450q50 26 108 6t96 14', 'M862 530q70 30 150 2t150 20', 'M1110 340q10 60 48 84', 'M910 600q60 18 120-6']) s.line(d, L, 2.4);
  for (const [x, y, rx] of [[1080, 300, 54], [1150, 430, 46], [892, 470, 30], [1010, 500, 70], [1190, 540, 44], [900, 290, 40]]) { s.path(blob(x, y, rx, rx * .36, 12, .2, r), moss, { stroke: L, sw: 2 }); s.path(blob(x - 6, y - 4, rx * .55, rx * .16, 9, .2, r), mossL, { stroke: null }); }
  for (const [x, y] of [[1088, 292], [1104, 302], [1072, 296], [1152, 420], [1168, 434], [1200, 532], [890, 470], [1026, 490], [1044, 500]]) s.path(`M${x - 8} ${y}Q${x - 6} ${y - 18} ${x} ${y - 24}Q${x + 6} ${y - 18} ${x + 8} ${y}Z`, '#5f8468', { stroke: L, sw: 1.8 });
  const cx = 934, cy = 160;
  for (let i = 0; i < 11; i++) { const a = -3.35 + i * .37; s.circ(cx + Math.cos(a) * 80, cy - 4 + Math.sin(a) * 78, 25, st, { stroke: L, sw: 2.6 }); s.line(`M${f1(cx + Math.cos(a) * 80 - 9)} ${f1(cy - 4 + Math.sin(a) * 78 + 4)}q2-14 14-10q8 6-1 11`, L, 2); }
  s.path(smooth([[cx - 72, cy - 40], [cx - 30, cy - 68], [cx + 36, cy - 66], [cx + 74, cy - 30], [cx + 72, cy + 36], [cx + 40, cy + 74], [cx - 40, cy + 74], [cx - 74, cy + 30]]), stL, { stroke: L, sw: 3 });
  s.path(smooth([[cx + 30, cy - 56], [cx + 72, cy - 24], [cx + 68, cy + 40], [cx + 44, cy + 62], [cx + 50, cy + 8]]), st, { stroke: null });
  s.path(`M${cx - 76} ${cy - 40}Q${cx} ${cy - 76} ${cx + 78} ${cy - 34}L${cx + 76} ${cy - 20}Q${cx} ${cy - 60} ${cx - 74} ${cy - 26}Z`, '#e0b260', { stroke: L, sw: 2.4 });
  s.line(`M${cx - 58} ${cy - 40}h8v-7h-10M${cx - 30} ${cy - 49}h8v-7h-10M${cx} ${cy - 52}h9v-7h-11M${cx + 32} ${cy - 46}h8v-6h-9`, '#8a5a2a', 2);
  for (const [dx, dy] of [[-70, -46], [-52, -62], [-28, -70], [62, -52], [76, -38]]) s.path(blob(cx + dx, cy + dy, 15, 9, 8, .25, r), '#7fa668', { stroke: L, sw: 1.8 });
  for (const [dx, dy] of [[-58, -58], [70, -48]]) { for (let i = 0; i < 5; i++) { const a = i * 1.257; s.circ(cx + dx + Math.cos(a) * 7, cy + dy + Math.sin(a) * 7, 5.5, '#fff6ee', { stroke: L, sw: 1.4 }); } s.circ(cx + dx, cy + dy, 4, '#f2c14e', { stroke: null }); }
  for (const sx of [-1, 1]) { const ex = cx + sx * 32; s.ell(ex, cy - 6, 19, 12, st, { stroke: null }); s.line(`M${ex - 15} ${cy - 6}q15 13 30 0`, L, 3.6); s.line(`M${ex - 10} ${cy + 1}l-3 6M${ex} ${cy + 3}v7M${ex + 10} ${cy + 1}l3 6`, L, 1.8); s.path(`M${ex - 22} ${cy - 18}Q${ex} ${cy - 38} ${ex + 22} ${cy - 20}Q${ex} ${cy - 26} ${ex - 22} ${cy - 18}Z`, mossL, { stroke: L, sw: 2 }); s.ell(cx + sx * 46, cy + 18, 13, 8, '#e0a0a2', { stroke: null, op: .75 }); }
  s.path(`M${cx - 8} ${cy - 4}C${cx - 12} ${cy + 16} ${cx - 26} ${cy + 22} ${cx - 16} ${cy + 33}Q${cx} ${cy + 42} ${cx + 16} ${cy + 33}C${cx + 26} ${cy + 22} ${cx + 12} ${cy + 16} ${cx + 8} ${cy - 4}`, stL, { stroke: L, sw: 2.6 });
  for (const [dx, dy, rr] of [[-58, 58, 24], [58, 58, 24], [-34, 82, 28], [34, 82, 28], [0, 94, 32], [-16, 118, 20], [20, 114, 20]]) { s.circ(cx + dx, cy + dy, rr, st, { stroke: L, sw: 2.6 }); s.line(`M${cx + dx - rr * .45} ${cy + dy + 3}q1-${rr * .6} ${rr * .6}-${rr * .45}q${rr * .35} ${rr * .25} 0 ${rr * .45}`, L, 2); }
  for (const [dx, dy] of [[-44, 70], [24, 100], [50, 68]]) s.path(blob(cx + dx, cy + dy, 15, 8, 9, .3, r), moss, { stroke: L, sw: 1.6 });
  s.path(`M${cx} ${cy + 40}Q${cx - 34} ${cy + 30} ${cx - 58} ${cy + 54}Q${cx - 30} ${cy + 66} ${cx} ${cy + 50}Q${cx + 30} ${cy + 66} ${cx + 58} ${cy + 54}Q${cx + 34} ${cy + 30} ${cx} ${cy + 40}Z`, stL, { stroke: L, sw: 2.6 });
  s.line(`M${cx - 12} ${cy + 61}q12 8 24 0`, L, 3);
  for (let i = 0; i < 4; i++) s.path(blob(882 + i * 33, 322 + i * 3, 20, 27, 10, .08, r), stL, { stroke: L, sw: 2.6 });
  return s;
}
function rieseWolken() {
  const s = new S();
  for (const [x, y, w, h] of [[910, 376, 150, 32], [1070, 392, 210, 42], [1220, 300, 120, 32], [965, 452, 170, 36]]) { puff(s, x, y + 7, w, h, C.cl3, null, .95); puff(s, x, y, w * .96, h * .9, C.cl1, null, .95); }
  puff(s, 1140, 190, 150, 28, C.cl1, null, .8); puff(s, 1030, 30, 130, 22, C.cl1, null, .75);
  return s;
}

// ---------- Welt ----------
function underside(s, o, i) {
  const bottom = [578, 608, 606][i], x0 = [42, 334, 654][i], x1 = [290, 608, 862][i];
  const shift = (d) => smooth(o.map(([x, y]) => [x, y + d]));
  s.path(shift(30), C.rkDD, { sw: 3 });
  const n = i === 2 ? 3 : 4;
  for (let k = 0; k < n; k++) {
    const w = (x1 - x0) / n, cx = x0 + w * (k + .5) + R(-12, 12), dep = [96, 80, 80][i] * (k === 1 || k === 2 ? 1 : .68);
    if (i === 2 && cx > 735 && cx < 850) continue;
    s.path(`M${f1(cx - w * .66)} ${bottom - 6}Q${f1(cx - w * .34)} ${f1(bottom + dep * .42)} ${f1(cx - w * .16)} ${f1(bottom + dep * .5)}L${f1(cx + R(-5, 5))} ${f1(bottom + dep)}L${f1(cx + w * .14)} ${f1(bottom + dep * .56)}Q${f1(cx + w * .5)} ${f1(bottom + dep * .4)} ${f1(cx + w * .66)} ${bottom - 6}Z`, C.rkD, { sw: 2.6 });
    s.path(`M${f1(cx - w * .5)} ${bottom + 4}Q${f1(cx - w * .28)} ${f1(bottom + dep * .4)} ${f1(cx - w * .1)} ${f1(bottom + dep * .46)}L${f1(cx - w * .02)} ${f1(bottom + dep * .74)}L${f1(cx - w * .02)} ${bottom + 4}Z`, C.rk, { stroke: null });
  }
  s.path(shift(17), C.rk, { sw: 2.6 });
  s.path(shift(9), C.rkL, { sw: 1.8 });
  for (let x = x0 + 14; x < x1 - 8; x += R(22, 34)) {
    if (i === 2 && x > 748 && x < 830) continue;
    let y = bottom; while (y > bottom - 40 && !inPoly(o, x, y)) y -= 4; y += 7;
    s.line(`M${f1(x)} ${f1(y + 6)}l${f1(R(-6, 6))} ${f1(R(9, 16))}l${f1(R(-4, 8))} ${f1(R(5, 10))}`, C.rkDD, 2);
    const kind = r();
    if (kind < .45) { const len = R(28, 60), bx = R(-10, 10); s.line(`M${f1(x)} ${f1(y)}q${f1(bx)} ${f1(len * .5)} ${f1(bx * .3)} ${f1(len)}`, '#4d6b4e', 3); for (let t = .3; t < 1; t += .22) { const px = x + bx * 2 * t * (1 - t) + bx * .3 * t * t, py = y + len * t; s.path(`M${f1(px)} ${f1(py)}q7-6 11 1q-6 6-11-1Z`, t > .7 ? '#e79ac0' : '#7fa668', { sw: 1.3 }); } }
    else if (kind < .75) { const len = R(22, 46); s.line(`M${f1(x)} ${f1(y)}c${f1(R(-14, 14))} ${f1(len * .3)} ${f1(R(-10, 10))} ${f1(len * .6)} ${f1(R(-12, 12))} ${f1(len)}`, '#6d4a40', 4); s.line(`M${f1(x)} ${f1(y + len * .4)}q10 8 9 18`, '#6d4a40', 2.2); }
    else if (kind < .9) { const h = R(12, 22); s.path(poly([[x - 6, y + 14], [x, y + 14 + h], [x + 6, y + 14]]), '#8ff0c8', { sw: 1.8 }); }
  }
}
function sideDrape(s) {
  for (const [x, dir, ys] of [[292, 1, [84, 214, 352, 476]], [330, -1, [130, 262, 398, 540]], [606, 1, [96, 236, 372, 500]], [653, -1, [150, 300, 444, 524]]]) for (const y of ys) {
    const len = R(34, 70), w = R(9, 20) * dir;
    s.line(`M${f1(x - 6 * dir)} ${y}q${f1(w)} ${f1(len * .25)} ${f1(w * .55)} ${f1(len)}`, r() < .5 ? '#4d6b4e' : '#6d4a40', 3.2);
    for (let t = .35; t <= 1; t += .22) { const u = 1 - t, px = x - 6 * dir + w * 2 * t * u + w * .55 * t * t, py = y + len * .5 * t * u + len * t * t; s.path(`M${f1(px)} ${f1(py)}q${5 * dir}-6 ${10 * dir} 0q${-5 * dir} 6 ${-10 * dir} 0Z`, t > .8 ? '#e79ac0' : '#7fa668', { sw: 1.2 }); }
  }
}
function waterfall(s, x, y, h, w, dir = 0) {
  s.path(blob(x - dir * 9, y - 2, w * 2.2, 8, 10, .15, r), '#86cbd8', { stroke: '#4a7a90', sw: 2 });
  const x1 = x + dir * 14;
  s.path(`M${x - w} ${y - 2}C${x1} ${y - 4} ${x1 + w} ${y + 10} ${x1 + w} ${y + 30}Q${x1 + w * 1.1} ${y + h * .6} ${x1 + w * 1.8} ${y + h}L${x1 - w * 1.8} ${y + h}Q${x1 - w * 1.1} ${y + h * .6} ${x1 - w} ${y + 30}Q${x1 - w} ${y + 8} ${x - w} ${y + 6}Z`, '#a5e2e6', { stroke: '#4a7a90', sw: 2, op: .82 });
  s.line(`M${x1 - w * .3} ${y + 16}q-2 ${h * .3}-3 ${h * .65}M${x1 + w * .5} ${y + 30}q2 ${h * .25} 3 ${h * .45}M${x - 6} ${y}q10-1 14 6`, '#ffffff', 2.6);
  puff(s, x1, y + h, w * 7, 18, C.cl1);
}
// flache, leuchtende Wurzeladern: verbinden die Terrasse mit ihrem Baumstueck
function ader(s, pts) {
  s.line(smooth(pts, false), '#5d5a4a', 6, { op: .35 }); s.line(smooth(pts, false), C.sap, 2.6, { op: .85 });
  for (let i = 1; i < pts.length; i++) { const [x, y] = pts[i]; s.line(`M${x} ${y}q${f1(R(-14, 14))} ${f1(R(-4, 12))} ${f1(R(-20, 20))} ${f1(R(8, 18))}`, C.sap, 1.6, { op: .7 }); }
}
function grass(s, o, i) {
  const [base, hell, dunkel, lip, t1, t2] = C.isle[i];
  s.path(smooth(o), lip, { sw: 3.2 });
  s.path(smooth(o.map(([x, y]) => { const b = [[170, 310], [470, 326], [756, 326]][i]; const dx = b[0] - x, dy = b[1] - y, l = Math.hypot(dx, dy) || 1; if (i === 0 && x < 34 && y > 420) return [x, y + (y < 470 ? 6 : -6)]; return [x + dx / l * 6, y + dy / l * 6]; })), base, { stroke: null });
  const inside = (x, y, m = 10) => inPoly(o, x, y) && inPoly(o, x - m, y) && inPoly(o, x + m, y) && inPoly(o, x, y - m) && inPoly(o, x, y + m);
  const bx = [[-340, 290], [330, 610], [650, 872]][i];
  const n = [1.3, 1, 1][i];
  for (let k = 0; k < 34 * n; k++) { const x = R(...bx), y = R(48, 612), rx = R(16, 44); if (inside(x, y, rx * .8)) s.path(blob(x, y, rx, rx * R(.45, .7), 10, .3, r), r() < .55 ? hell : dunkel, { stroke: null, op: .55 }); }
  if (i === 1) { // geborstene Tempelplatten des Stamm-Hains
    for (let gy = 56; gy < 600; gy += 38) for (let gx = 340 + (gy % 76 ? 22 : 0); gx < 590; gx += 46) { if (r() < .62 || !inside(gx + 20, gy + 16, 22)) continue; s.path(poly([[gx + R(0, 5), gy + R(0, 4)], [gx + R(34, 42), gy + R(-2, 4)], [gx + R(32, 40), gy + R(24, 32)], [gx + R(-2, 6), gy + R(26, 32)]]), '#bbb6cc', { stroke: '#6c6684', sw: 1.6, op: .75 }); }
  }
  for (let k = 0; k < 80 * n; k++) { const x = R(...bx), y = R(56, 606); if (inside(x, y) && pathDist(x, y) > 24) tuft(s, x, y, r() < .5 ? t1 : t2, R(.7, 1)); }
  const fl = [['#fff3ea', '#d9c2f4', '#ffe38a'], ['#d9c2f4', '#b9a4e8', '#fff3ea'], ['#f7b6d2', '#fff0f4', '#f29ac0']][i];
  for (let k = 0; k < [34, 30, 130][i]; k++) { const x = R(...bx), y = R(56, 606); if (inside(x, y) && pathDist(x, y) > 23) flower(s, x, y, pick(fl)); }
  for (let k = 0; k < 36 * n; k++) { const x = R(...bx), y = R(56, 606); if (inside(x, y) && pathDist(x, y) > 22) s.ell(x, y, R(2.4, 4.4), R(1.6, 2.8), '#cdbfce', { stroke: '#6a5470', sw: 1.2 }); }
  if (i === 2) for (let k = 0; k < 90; k++) { const x = R(...bx), y = R(56, 606); if (inside(x, y) && pathDist(x, y) > 20) s.path(`M${f1(x - 3)} ${f1(y)}q3-4 6 0q-3 4-6 0Z`, pick(['#f7b6d2', '#ffd9e6']), { stroke: null }); }
}
function mosaic(s, x, y, rr, i) {
  s.ell(x, y, rr, rr * .72, '#b7a9bd', { stroke: '#6a5470', sw: 1.8, op: .8 }); s.ell(x, y, rr * .72, rr * .5, '#9d90ac', { stroke: null, op: .8 });
  glyph(s, x, y, rr / 26, i, '#dff7e4', 2.6);
}
function weg() {
  const s = new S();
  dense.forEach((pts, i) => {
    s.path(ribbon(pts, 21.5, 1.3, i), '#3d4a48', { stroke: null, op: .42 });
    s.path(ribbon(pts, 17.5, 1.1, i + 2), C.pM, { sw: 3 });
    s.path(ribbon(pts, 13, 1.4, i + 4), C.p, { stroke: null });
    pts.forEach((p, k) => {
      if (p[0] < -330) return;
      if (k % 2 === 0) s.path(blob(p[0] + R(-5, 5), p[1] + R(-5, 5), R(4, 8.5), R(3, 6), 7, .25, r), r() < .55 ? C.pL : '#dcb594', { stroke: null });
      if (k % 3 === 1) s.ell(p[0] + R(-10, 10), p[1] + R(-10, 10), R(1.2, 2.4), R(.9, 1.7), '#9c7466', { stroke: null });
      if (k % 7 === 3) { const q = [p[0] - p[3] * 3, p[1] + p[2] * 3]; s.ell(q[0], q[1], 2.6, 1.8, '#a8806a', { stroke: null }); s.ell(q[0] + p[2] * 7 + p[3] * 5, q[1] + p[3] * 7 - p[2] * 5, 2.6, 1.8, '#a8806a', { stroke: null }); }
    });
  });
  return s;
}
function gate(s, [x, y], pair) {
  const col = pair === 'A' ? [C.A, C.AL, C.AD] : [C.B, C.BL, C.BD]; const cy = y - 20;
  s.shadow(x + 6, y + 21, 34, 9, .34);
  s.ell(x, cy, 29, 45, '#8d8fa6', { sw: 3.2 });
  s.path(`M${x - 27} ${cy - 8}C${x - 26} ${cy - 34} ${x - 14} ${cy - 43} ${x} ${cy - 43}C${x - 12} ${cy - 38} ${x - 20} ${cy - 26} ${x - 21} ${cy - 4}L${x - 22} ${cy + 24}Z`, '#b9bccd', { stroke: null });
  s.ell(x, cy, 18, 32, col[2], { sw: 2.6 });
  for (let i = 0; i < 10; i++) { const a = i * .628 + .3; s.line(`M${f1(x + Math.cos(a) * 19)} ${f1(cy + Math.sin(a) * 33.5)}L${f1(x + Math.cos(a) * 28)} ${f1(cy + Math.sin(a) * 44)}`, '#4d4a66', 2); }
  for (let i = 0; i < 6; i++) { const a = -1.571 + (i + .5) * 1.047; s.circ(x + Math.cos(a) * 23.5, cy + Math.sin(a) * 38.5, 3.2, col[1], { stroke: col[2], sw: 1.4 }); }
  for (const sx of [-1, 1]) { s.path(poly([[x + sx * 13, y + 25], [x + sx * 15, y + 6], [x + sx * 27, y + 4], [x + sx * 33, y + 23], [x + sx * 24, y + 28]]), sx < 0 ? '#a7a9bc' : '#80829a', { sw: 2.6 }); s.path(blob(x + sx * 25, y + 6, 9, 4.5, 8, .3, r), '#86ab6c', { sw: 1.4 }); }
}
// Zeichen auf dem Tor: A = Sonne (Kreis), B = Berg (Dreieck)
export function zeichen(s, x, y, pair, k = 1) {
  const col = pair === 'A' ? [C.A, C.AD] : [C.B, C.BD];
  s.path(poly([[x, y - 14 * k], [x + 14 * k, y], [x, y + 14 * k], [x - 14 * k, y]]), col[0], { sw: 2.6 * k });
  if (pair === 'A') s.circ(x, y, 5.6 * k, '#fff8d8', { stroke: col[1], sw: 2 * k }); else s.path(poly([[x, y - 7 * k], [x + 7.5 * k, y + 5 * k], [x - 7.5 * k, y + 5 * k]]), '#fff8d8', { stroke: col[1], sw: 2 * k });
}
function crown(s, x, y, rx, ry, base, light, dark) {
  s.path(blob(x, y, rx, ry, 15, .14, r), base, { sw: 3 });
  s.path(blob(x + rx * .18, y + ry * .28, rx * .7, ry * .55, 11, .18, r), dark, { stroke: null });
  s.path(blob(x - rx * .26, y - ry * .3, rx * .55, ry * .42, 11, .2, r), light, { stroke: null });
  for (let i = 0; i < rx * .6; i++) { const a = R(0, 6.28), q = Math.sqrt(r()) * .82; flower(s, x + Math.cos(a) * rx * q, y + Math.sin(a) * ry * q, pick([light, '#fff0f4', '#fff0f4'])); }
}
// Terrasse 1: Hainsteine, Wurzelklaue, grosse Wurzel
function hainkreis(s) {
  s.ell(170, 224, 40, 24, '#8d8fa6', { sw: 2.8 }); s.ell(170, 222, 31, 17, '#4f8f8a', { sw: 2 }); s.line('M148 224q22 10 46-2', '#8ff0d8', 2.4);
  stone(s, 146, 226, 17, 46, 0, -2); stone(s, 196, 226, 17, 46, 1, 2); stone(s, 170, 218, 25, 62, 3);
  stone(s, 144, 248, 11, 22, 2); stone(s, 197, 248, 11, 22, 4);
}
function klaue(s) { // [0..2, 8..9]: x 50..170, y 370..450
  s.path(blob(110, 420, 62, 30, 14, .14, r), '#66895c', { sw: 2.6 }); s.path(blob(108, 417, 50, 21, 12, .14, r), '#7a9c6a', { stroke: null });
  limb(s, [[54, 444], [56, 400], [78, 376], [108, 374], [128, 392], [126, 412]], 24, 9);
  stone(s, 110, 438, 28, 52, 0, 2);
  limb(s, [[168, 446], [170, 410], [156, 388], [132, 382], [116, 398]], 22, 8);
  limb(s, [[58, 446], [82, 434], [100, 444], [118, 440], [140, 448]], 11, 6);
  for (const [x, y] of [[62, 384], [96, 372], [158, 392], [76, 448], [150, 440]]) { s.path(blob(x, y, 11, 7, 8, .3, r), '#86ab6c', { sw: 1.8 }); }
  for (const [x, y] of [[142, 432], [152, 436], [70, 430]]) { s.path(`M${x - 6} ${y}q6-12 12 0Z`, '#f29ac0', { sw: 1.6 }); s.line(`M${x} ${y}v6`, '#fff3ea', 3); }
}
function wurzel(s) { // [0..3, 11..12]: x 50..210, y 490..570, haengt ueber die Kante
  s.shadow(132, 566, 88, 16, .3);
  limb(s, [[108, 528], [62, 540], [40, 560], [34, 600], [46, 640]], 26, 4);
  limb(s, [[134, 540], [128, 566], [108, 582], [104, 620], [116, 652]], 26, 4, C.bkD, C.bk);
  limb(s, [[160, 532], [206, 548], [224, 572], [214, 606], [226, 634]], 24, 3);
  limb(s, [[124, 530], [80, 512], [56, 500]], 28, 9);
  limb(s, [[150, 528], [188, 512], [208, 494]], 28, 8);
  // Stumpf der Wurzel mit Bruchflaeche
  s.path('M90 556C84 530 96 512 102 502L114 494L122 506L132 492L142 508L156 496L168 512C176 528 182 544 178 556Q134 572 90 556Z', C.bk, { sw: 3 });
  s.path('M97 552C94 532 102 516 110 508L112 556Z', C.bkL, { stroke: null });
  s.ell(134, 514, 30, 13, C.wood, { sw: 2.4 }); s.ell(134, 514, 19, 8, null, { stroke: C.bk, sw: 1.8 }); s.ell(134, 514, 9, 3.6, C.sap, { stroke: C.bk, sw: 1.6 });
  s.line('M118 530q-4 16 2 30M150 528q8 16 2 32M134 532v22', C.bkD, 3);
  glyph(s, 164, 540, .7, 2, C.sapL, 3.4); glyph(s, 112, 542, .7, 0, C.sapL, 3.4);
  for (const [x, y] of [[66, 552], [80, 566], [192, 560], [176, 570]]) { s.path(blob(x, y, 13, 8, 9, .3, r), '#86ab6c', { sw: 1.8 }); flower(s, x, y - 4, '#fff3ea'); }
}
// Terrasse 2: Priesterbogen und der hohle Stamm
function bogen(s) { // [9..10, 0..1]: x 410..490, y 50..130
  s.path(blob(450, 118, 44, 15, 12, .1, r), '#b4a8bc', { sw: 2.6 });
  for (const x of [424, 476]) { s.path(poly([[x - 11, 122], [x - 9, 60], [x + 9, 58], [x + 12, 122]]), '#a7a9bc', { sw: 2.8 }); s.path(poly([[x - 7, 118], [x - 6, 64], [x - 1, 63], [x - 2, 118]]), '#c4c6d6', { stroke: null }); }
  s.path('M406 62Q430 40 452 40L456 52L448 60Q430 58 414 76Z', '#a7a9bc', { sw: 2.8 }); s.path('M494 60Q484 46 466 41L470 54L464 62Q478 62 488 74Z', '#8d8fa6', { sw: 2.8 });
  s.path(poly([[456, 96], [470, 92], [474, 104], [460, 108]]), '#a7a9bc', { sw: 2.2 });
  stone(s, 450, 118, 16, 34, 4);
  s.line('M416 80q-12 12-6 30M486 82q12 10 8 28', '#4d6b4e', 3);
  for (const [x, y] of [[412, 96], [410, 110], [492, 100], [424, 62], [478, 60]]) s.path(blob(x, y, 7, 4.5, 8, .3, r), '#86ab6c', { sw: 1.4 });
}
function stamm(s) { // [9..11, 8..10] ohne (11,10): x 410..530, y 370..490
  s.shadow(478, 482, 66, 13, .34);
  limb(s, [[434, 462], [420, 474], [412, 488]], 20, 6); limb(s, [[504, 462], [522, 466], [529, 450]], 18, 6);
  s.path('M420 402C424 436 418 462 410 478Q426 476 434 486Q444 478 454 488Q466 480 480 488Q492 478 508 482Q514 468 526 458C514 448 512 426 514 402Z', C.bk, { sw: 3.2 });
  s.path('M425 406C428 438 422 460 418 472Q430 468 436 476L442 414Z', C.bkL, { stroke: null });
  s.path('M496 414C498 440 494 462 504 476Q512 462 516 456C508 444 506 428 508 408Z', C.bkD, { stroke: null });
  s.line('M436 424q-3 22-8 40M452 440v26M498 428q4 24-2 46M486 456v20', C.bkD, 2.6);
  // Bruchrand und hohles Inneres
  const zack = [[420, 402], [418, 380], [430, 392], [436, 374], [448, 388], [458, 378], [466, 392], [480, 372], [488, 388], [500, 376], [504, 392], [516, 382], [514, 404]];
  s.path(poly(zack) , C.bkL, { sw: 2.8 });
  s.ell(467, 404, 47, 17, C.wood, { sw: 2.8 }); s.ell(467, 406, 34, 12, '#4a2a38', { sw: 2.4 });
  s.ell(467, 408, 22, 7, C.sap, { stroke: null, op: .85 }); s.ell(467, 408, 10, 3.4, C.sapL, { stroke: null });
  s.line('M428 404q10 10 30 12M508 402q-8 10-22 13', C.bk, 1.8);
  // Priestertuer, Fenster, Wendeltreppe
  s.path('M455 486V458Q455 445 466 445Q477 445 477 458V486Z', C.wood, { sw: 2.6 }); s.path('M459 484V459Q459 450 466 450Q473 450 473 459V484Z', '#ffcf5a', { sw: 1.6 }); s.circ(470, 470, 1.6, C.K, { stroke: null });
  s.circ(437, 444, 6.5, '#ffcf5a', { sw: 2.2 }); s.line('M431 444h12M437 438v12', C.K, 1.4);
  for (let k = 0; k < 5; k++) s.path(poly([[482 + k * 7, 478 - k * 10], [494 + k * 7, 475 - k * 10], [494 + k * 7, 480 - k * 10], [482 + k * 7, 483 - k * 10]]), C.wood, { sw: 1.8 });
  glyph(s, 494, 442, .62, 3, C.sapL, 3.6); glyph(s, 440, 466, .5, 1, C.sapL, 3.6);
  for (const [x, y] of [[420, 480], [446, 487], [494, 486], [518, 468], [418, 398], [512, 396]]) s.path(blob(x, y, 10, 6, 8, .3, r), '#86ab6c', { sw: 1.6 });
  for (const [x, y] of [[415, 484], [500, 486]]) flower(s, x, y - 4, '#d9c2f4');
  // ein Blaettertrieb: der Stamm lebt noch
  s.line('M504 378q4-6 2-8', '#4d6b4e', 3); s.path('M506 372q10-6 14 3q-9 6-14-3Z', '#a6d06e', { sw: 1.6 });
}
// Terrasse 3: die gefallene Krone
function krone(s) { // [16..18, 7..9]: x 690..810, y 330..450
  s.shadow(756, 446, 68, 14, .32);
  limb(s, [[704, 446], [728, 418], [748, 396], [752, 370]], 26, 10);
  limb(s, [[734, 412], [710, 392], [704, 374]], 14, 7); limb(s, [[746, 400], [778, 392], [794, 374]], 15, 7); limb(s, [[738, 420], [774, 428], [802, 440]], 14, 5);
  crown(s, 716, 358, 30, 27, '#d77fa6', '#f4b4c8', '#ac5c8c'); crown(s, 779, 362, 32, 30, '#d77fa6', '#f4b4c8', '#ac5c8c');
  crown(s, 751, 352, 32, 22, '#e595b4', '#ffc9d6', '#b8658f');
  crown(s, 718, 396, 27, 23, '#b69ad8', '#dcc6f2', '#8d70b4'); crown(s, 786, 410, 26, 23, '#e595b4', '#ffc9d6', '#b8658f'); crown(s, 757, 390, 25, 20, '#c3a8e4', '#e8d6fa', '#9577be');
  s.path('M698 450L694 436L704 440L708 428L716 444L722 440L720 450Z', C.wood, { sw: 2.4 });
  crown(s, 756, 434, 20, 14, '#d77fa6', '#f4b4c8', '#ac5c8c');
  // Nest mit blauen Eiern und Wachvogel in der Krone
  s.path('M730 380q18 14 38 0q-3 14-19 15q-16-1-19-15Z', '#a07848', { sw: 2.2 }); for (const x of [741, 751, 760]) s.ell(x, 380, 4.6, 6, '#bfe8f0', { sw: 1.6 });
  s.line('M734 388l30-3M740 393l20-6', '#6d4a40', 1.8);
  s.path('M776 384q2-13 14-11q9 2 6 11l8 2q-8 10-20 6Z', '#5fa8c8', { sw: 2 }); s.path('M776 378l-7 2l7 3Z', C.gold, { sw: 1.4 }); s.circ(782, 378, 1.6, C.K, { stroke: null });
}
function angler(s) { // kleiner Moment: Kobold angelt in den Wolken, Kachel (7,13)
  const x = 352, y = 588;
  s.line(`M${x + 8} ${y - 6}Q${x + 30} ${y - 30} ${x + 42} ${y - 20}`, '#6d4a40', 2.6); s.line(`M${x + 42} ${y - 20}q3 30-2 62`, '#f7efe4', 1.2);
  s.path(`M${x + 36} ${y + 42}q8-7 16 0q-6 7-13 2l-5 4Z`, '#ffd45e', { sw: 1.5 });
  s.path(`M${x - 9} ${y + 2}Q${x - 10} ${y - 16} ${x} ${y - 16}Q${x + 10} ${y - 16} ${x + 9} ${y + 2}Z`, '#c05a6e', { sw: 2 });
  s.line(`M${x - 4} ${y + 2}l-2 13M${x + 4} ${y + 2}l3 12`, '#5a3a3c', 3.4); s.circ(x, y - 21, 7, '#f0c9a0', { sw: 2 });
  s.path(`M${x - 11} ${y - 23}Q${x} ${y - 38} ${x + 11} ${y - 23}Z`, '#d8b45a', { sw: 2 }); s.line(`M${x - 2} ${y - 21}h1M${x + 4} ${y - 21}h1`, C.K, 2);
  s.path(poly([[x - 22, y + 2], [x - 14, y - 7], [x - 9, y + 2]]), '#a4672f', { sw: 1.8 });
}
function welt() {
  const s = new S();
  waterfall(s, 262, 582, 68, 6);
  OUT.forEach((o, i) => underside(s, o, i));
  for (const [x, w, d] of [[-270, 60, 72], [-160, 80, 98], [-50, 56, 60]]) { s.path(`M${x - w / 2} 530Q${x - w * .2} ${530 + d * .4} ${x - 6} ${530 + d * .5}L${x} ${530 + d}L${x + 8} ${530 + d * .5}Q${x + w * .3} ${530 + d * .3} ${x + w / 2} 530Z`, C.rkD, { sw: 2.6 }); s.line(`M${x - 8} 536q-10 ${d * .4} 2 ${d * .8}`, '#6d4a40', 3.4); }
  s.path(smooth([[-350, 470], [-240, 470], [-120, 476], [20, 466], [30, 510], [-60, 534], [-170, 540], [-270, 528], [-350, 534]]), C.rk, { sw: 2.6 });
  sideDrape(s);
  OUT.forEach((o, i) => grass(s, o, i));
  waterfall(s, 603, 548, 100, 6, 1); waterfall(s, 858, 466, 150, 7, 1);
  for (const [x, y, rr, i] of [[250, 410, 21, 0], [252, 184, 17, 4], [410, 234, 24, 2], [570, 470, 20, 3], [730, 190, 18, 1], [730, 500, 18, 0]]) mosaic(s, x, y, rr, i);
  for (const p of [[[92, 520], [70, 468], [84, 450]], [[180, 516], [220, 440], [262, 394], [258, 300], [276, 250]], [[112, 390], [116, 330], [90, 290], [120, 252], [140, 250]], [[196, 190], [232, 120], [200, 92], [130, 96], [70, 130]]]) ader(s, p);
  for (const p of [[[440, 396], [404, 330], [410, 270], [466, 250], [470, 200], [450, 130]], [[520, 410], [574, 380], [580, 300], [590, 220], [560, 100]], [[440, 488], [420, 520], [380, 540], [362, 590]], [[500, 488], [560, 520], [574, 574]]]) ader(s, p);
  for (const p of [[[746, 340], [750, 260], [716, 220], [720, 170], [700, 100]], [[752, 444], [736, 500], [700, 520], [672, 580]], [[800, 350], [836, 290], [830, 230], [792, 200], [780, 90]]]) ader(s, p);
  s.o.push(weg().toString());
  for (const [k, p] of [['A', GATES.a_out], ['B', GATES.b_out]]) for (let i = 1; i <= 2; i++) { const x = p[0] + 22 + i * 17, y = p[1]; s.path(`M${x - 5} ${y - 8}L${x + 6} ${y}L${x - 5} ${y + 8}L${x - 1} ${y}Z`, k === 'A' ? C.A : C.B, { sw: 1.8, op: .9 }); }
  const brocken = (x, y, rx) => { s.path(poly([[x - rx, y], [x - rx * .3, y - rx * .34], [x + rx * .7, y - rx * .2], [x + rx, y + 3], [x + rx * .3, y + rx * .85], [x - rx * .2, y + rx * .5]]), C.rk, { sw: 2.6 }); s.path(blob(x, y - rx * .12, rx * .9, rx * .26, 9, .2, r), '#8fb07c', { sw: 2 }); tuft(s, x - 3, y - rx * .14, '#c2dc94'); };
  brocken(832, 168, 13); brocken(828, 96, 10); brocken(312, 590, 9);
  stone(s, 834, 130, 12, 24, 1); stone(s, 896, 588, 24, 54, 3, 5); brocken(896, 590, 28);
  stone(s, 757, 608, 13, 36, 0, -2); stone(s, 823, 588, 13, 34, 1, 2);
  // Splitter des alten Hains links draussen
  for (const [x, y, w] of [[-190, 320, 74], [-62, 252, 46]]) {
    s.path(poly([[x - w, y], [x + w, y - 4], [x + w * .6, y + w * .42], [x + w * .12, y + w * .95], [x - w * .3, y + w * .5], [x - w * .72, y + w * .36]]), C.rkD, { sw: 2.6 });
    s.path(poly([[x - w * .8, y + 4], [x - w * .2, y + 6], [x - w * .1, y + w * .7], [x - w * .34, y + w * .4]]), C.rk, { stroke: null });
    s.path(blob(x, y - 3, w * 1.04, w * .24, 16, .1, r), '#8fb07c', { sw: 2.8 });
    stone(s, x - w * .55, y - 2, w * .24, w * .7, 2, -3); stone(s, x + w * .55, y - 3, w * .24, w * .66, 4, 3); stone(s, x, y + 1, w * .34, w * 1.15, 0);
    for (let i = 0; i < 5; i++) { const lx = x + R(-.6, .6) * w, len = R(16, 40); s.line(`M${f1(lx)} ${f1(y + w * .2)}q6 ${f1(len * .5)} 0 ${f1(len)}`, '#4d6b4e', 2.4); }
  }
  // Rand auf der Wurzelzunge: Pilgerlager der Hainhueter
  stone(s, -270, 446, 22, 58, 1, -3); stone(s, -26, 444, 17, 40, 4, 2);
  limb(s, [[-200, 444], [-170, 418], [-132, 420], [-108, 444]], 16, 12); crown(s, -156, 412, 22, 14, '#d77fa6', '#f4b4c8', '#ac5c8c');
  // Runenstufe: haelt die Kachel unter dem antippbaren Tor frei von Tuermen
  s.path(blob(550, 549, 24, 14, 12, .08, r), '#b4a8bc', { sw: 2.4 }); s.path(blob(550, 546, 17, 9, 10, .08, r), '#cfc6d6', { sw: 1.6 }); zeichen(s, 550, 546, 'B', .55);
  hainkreis(s); klaue(s); wurzel(s); bogen(s); stamm(s); krone(s); angler(s);
  gate(s, GATES.a_in, 'A'); gate(s, GATES.a_out, 'A'); gate(s, GATES.b_in, 'B'); gate(s, GATES.b_out, 'B');
  zeichen(s, GATES.a_in[0], GATES.a_in[1] - 67, 'A'); zeichen(s, GATES.a_out[0], GATES.a_out[1] - 67, 'A'); zeichen(s, GATES.b_out[0], GATES.b_out[1] - 67, 'B');
  return s;
}

// ---------- bewegte Figuren (Ursprung = Ankerpunkt) ----------
const figs = {};
const fig = (n, fn) => { const s = new S(); fn(s); figs[n] = s.toString(); };
function wirbel(s, col, dir) {
  s.ell(0, 0, 17, 31, col[0], { stroke: null, op: .85 });
  s.ell(0, 0, 12, 23, col[1], { stroke: null, op: .55 });
  for (let a = 0; a < 3; a++) { let d = ''; for (let i = 0; i <= 12; i++) { const t = i / 12, ang = a * 2.094 + dir * t * 3.6; d += `${i ? 'L' : 'M'}${f1(Math.cos(ang) * 16 * t)} ${f1(Math.sin(ang) * 29 * t)}`; } s.line(d, '#ffffff', 3); }
  s.ell(0, 0, 4, 7, '#ffffff', { stroke: null });
}
fig('wirbel-a', (s) => wirbel(s, [C.A, C.AL], 1));
fig('wirbel-b', (s) => wirbel(s, [C.B, C.BL], 1));
fig('wirbel-b-um', (s) => wirbel(s, [C.U, C.UL], -1));
fig('tor-um-rand', (s) => { s.line('M0-32C10-32 18-18 18 0S10 32 0 32S-18 18-18 0S-10-32 0-32Z', C.U, 4); for (let i = 0; i < 6; i++) { const a = -1.571 + (i + .5) * 1.047; s.circ(Math.cos(a) * 23.5, Math.sin(a) * 38.5, 3.6, C.UL, { stroke: C.UD, sw: 1.6 }); } });
fig('tor-geladen', (s) => { s.line('M0-50C19-50 34-28 34 0S19 50 0 50S-34 28-34 0S-19-50 0-50Z', '#fff6a1', 4, { op: .95 }); for (const [x, y, k] of [[-34, -30, 1], [34, -14, .8], [-30, 26, .7], [28, 34, 1]]) s.path(`M${x} ${y - 9 * k}Q${x + 1} ${y - 1} ${x + 8 * k} ${y}Q${x + 1} ${y + 1} ${x} ${y + 9 * k}Q${x - 1} ${y + 1} ${x - 8 * k} ${y}Q${x - 1} ${y - 1} ${x} ${y - 9 * k}Z`, '#fffbe0', { sw: 1.2 }); });
fig('zeichen-b', (s) => zeichen(s, 0, 0, 'B', 1.1));
fig('zeichen-b-um', (s) => zeichen(s, 0, 0, 'A', 1.1));
for (let n = 0; n <= 8; n++) fig(`ladung-${n}`, (s) => { for (let i = 0; i < 8; i++) { const a = Math.PI * (1.08 - i * .166), x = Math.cos(a) * 36, y = Math.sin(a) * 13; s.path(poly([[x - 4.2, y - 2.6], [x, y - 6], [x + 4.2, y - 2.6], [x + 3.2, y + 4], [x - 3.2, y + 4]]), i < n ? '#ffe36a' : '#56546e', { sw: 1.8 }); } });
fig('kranz', (s) => { s.line('M-16 4C-20-10-8-18 0-17M16 4C20-10 8-18 0-17', '#8a6a24', 3); for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) { const x = sx * (17 - i * 3.4), y = 2 - i * 4.6 + i * i * .35; s.path(`M${f1(x)} ${f1(y)}q${sx * 8}-3 ${sx * 7}-10q${-sx * 9} 1 ${-sx * 7} 10Z`, '#ffd85e', { sw: 1.5 }); } s.path('M0-12L2.4-7L8-6.6L4-3L5.2 2.4L0-.4L-5.2 2.4L-4-3L-8-6.6L-2.4-7Z', '#fff6c4', { sw: 1.4 }); });
for (const [n, col] of [['funke-a', [C.AL, C.AD]], ['funke-b', [C.BL, C.BD]], ['funke-um', [C.UL, C.UD]], ['saft', [C.sapL, '#a8741c']]]) fig(n, (s) => { s.circ(0, 0, 6, col[0], { stroke: null, op: .4 }); s.path('M0-6Q1-1 6 0Q1 1 0 6Q-1 1-6 0Q-1-1 0-6Z', col[0], { stroke: col[1], sw: 1.2 }); });
fig('brocken', (s) => { s.path(poly([[-22, -2], [-9, -10], [13, -9], [23, 0], [8, 22], [0, 14], [-10, 18]]), C.rk, { sw: 2.6 }); s.path(poly([[-18, 0], [-4, 2], [-3, 14], [-10, 12]]), C.rkL, { stroke: null }); s.path(blob(0, -6, 21, 6, 10, .2, r), '#8fb07c', { sw: 2.2 }); tuft(s, -4, -8, '#c2dc94'); s.path(poly([[4, -8], [5, -22], [9, -26], [13, -20], [12, -8]]), C.st, { sw: 2 }); s.line('M8-20l2 4-3 4', C.glyph, 1.6); s.line('M-2 14q-4 9 2 16', '#6d4a40', 2.4); });
fig('wolke', (s) => { puff(s, 0, 4, 130, 26, C.cl3, null, .7); puff(s, 0, 0, 124, 24, C.cl1, null, .8); });
fig('blatt', (s) => { s.path('M-5 0Q-1-6 6-1Q0 5-5 0Z', '#f7b6d2', { stroke: '#a85a80', sw: 1.1 }); });
fig('vogel', (s) => { s.path('M-12 1Q-6-8 0 0Q6-8 12 1Q6-3 0 4Q-6-3-12 1Z', '#6b4a78', { sw: 1.4 }); });
fig('runenschein', (s) => { s.ell(0, 0, 11, 17, '#fff6a1', { stroke: null, op: .42 }); s.ell(0, 0, 5, 8, '#fffbe6', { stroke: null, op: .5 }); });
fig('wasserglanz', (s) => { s.line('M0-7v9M-3 6v8', '#ffffff', 2.4); });
fig('zzz', (s) => { puff(s, 0, 0, 30, 9, C.cl1, '#8a6a98'); });

const G = GATES;
export const POS = {
  _info: 'Eintrag [figur, x, y, klasse, versatzS, massstab], Rahmen-px',
  wirbel: [['wirbel-a', G.a_in[0], G.a_in[1] - 20, 'dreh', 0, 1], ['wirbel-a', G.a_out[0], G.a_out[1] - 20, 'dreh', 1.1, 1], ['wirbel-b', G.b_out[0], G.b_out[1] - 20, 'dreh', .6, 1]],
  torB: { x: G.b_in[0], y: G.b_in[1] - 20, zeichenY: G.b_in[1] - 67, ladungY: G.b_in[1] + 24, kranzY: G.b_in[1] - 92, tippflaeche: [G.b_in[0] - 34, G.b_in[1] - 82, 68, 114] },
  brocken: [['brocken', 312, 128, 'schweben', 0, .5], ['brocken', 630, 210, 'schweben', 2.2, .55], ['brocken', 312, 420, 'schweben', 3.4, .45], ['brocken', -118, 96, 'schweben', 1, 1.5], ['brocken', -300, 196, 'schweben', 2.8, 1], ['brocken', 916, 424, 'schweben', 4, .9], ['brocken', -24, 372, 'schweben', 1.7, .8], ['brocken', 1120, 70, 'schweben', 3, 1]],
  wolken: [['wolke', -240, 56, 'zieh', 0, 1], ['wolke', 90, 648, 'zieh', 11, .9], ['wolke', 468, 656, 'zieh', 23, 1.1], ['wolke', 720, 16, 'zieh', 7, .7], ['wolke', -60, 600, 'zieh', 30, 1.2], ['wolke', 940, 626, 'zieh', 17, 1.3]],
  runen: [[170, 188], [146, 204], [196, 204], [110, 414], [450, 104], [494, 442], [-190, 280], [-62, 224], [896, 562], [164, 540], [112, 542]].map(([x, y], i) => ['runenschein', x, y, 'puls', +(i * .53).toFixed(2), 1]),
  stammglut: [['runenschein', 467, 406, 'puls', 0, 1.6], ['runenschein', 134, 514, 'puls', .9, .8]],
  glanz: [[252, 608], [252, 630], [616, 580], [616, 620], [862, 510], [862, 570]].map(([x, y], i) => ['wasserglanz', x, y, 'fall', +(i * .31).toFixed(2), 1]),
  blaetter: Array.from({ length: 26 }, (_, i) => ['blatt', Math.round(-260 + i * 56 + (i % 3) * 17), Math.round(20 + (i * 137) % 480), 'wehen', +((i * .77) % 9).toFixed(2), i % 4 ? .9 : 1.2]),
  voegel: [['vogel', -150, 130, 'flug', 0, 1], ['vogel', -120, 146, 'flug', .3, .8], ['vogel', 990, 30, 'flug', 6, .7]],
  zzz: [['zzz', 868, 214, 'zzz', 0, .7], ['zzz', 868, 214, 'zzz', 1.7, .9], ['zzz', 868, 214, 'zzz', 3.4, 1.1]],
};
export const MOTION = {
  dreh: { periodeS: 3.2, art: 'Wirbel drehen in Ellipsenraum: translate(x,y) scale(1,1.8) rotate(2*pi*t/periodeS) scale(1,1/1.8); kein Clip noetig' },
  drehUmgestellt: { periodeS: 2.4, richtung: -1 }, puls: { periodeS: 2.6, deckkraft: [.15, 1] }, schweben: { periodeS: 6, hubPx: 7 },
  zieh: { periodeS: 44, wegPx: 180 }, wehen: { periodeS: 9, dx: -90, dy: 130, drehGrad: 540 }, fall: { periodeS: .9, wegPx: 18 }, flug: { periodeS: 18, wegPx: 140, hubPx: 14 },
  atem: { teil: 'riese', periodeS: 5.2, skala: [1, 1.022], drehpunkt: [960, 340], klopfRuckPx: 3 }, zzz: { periodeS: 5.2, dx: -34, dy: -52 },
  funkenSpur: { anzahlJePaar: 6, periodeS: 2.8, bogenPx: 40, figuren: { a: 'funke-a', b: 'funke-b', um: 'funke-um' } },
  saftfaden: { figur: 'saft', anzahlJeBogen: 7, periodeS: 5, bogenPx: 70, massstab: .75, ehrenrunde: { periodeS: 2, massstab: 1.2 } },
  tor: { laedtS: 18, ehrenrundeKranzPeriodeS: 1.6, kranzHubPx: 4, aufloesenS: .35, zusammensetzenS: .45, funkenJeGegner: 6, geladenPulsS: 1.1, geladenSkala: [1, 1.08] },
};
export const SPUR = {
  a: [[G.a_in[0], G.a_in[1] - 20], [G.a_out[0], G.a_out[1] - 20]], b: [[G.b_in[0], G.b_in[1] - 20], [G.b_out[0], G.b_out[1] - 20]], um: [[G.b_in[0], G.b_in[1] - 20], [G.a_out[0], G.a_out[1] - 20]],
  saft: [[[134, 514], [467, 406]], [[467, 406], [752, 352]]],
};

// ---------- schreiben ----------
const layers = { himmel: himmel(), riese: riese(), 'riese-wolken': rieseWolken(), welt: welt() };
const wrap = (b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${b}\n</svg>\n`;
fs.writeFileSync(D + 'runentore-scene.svg', wrap(Object.keys(layers).map((n) => `<g data-part="${n}">\n${layers[n]}\n</g>`).join('\n')));
for (const n of Object.keys(layers)) fs.writeFileSync(D + `quelle/ebene-${n}.svg`, wrap(layers[n].toString()));
for (const [n, b] of Object.entries(figs)) fs.writeFileSync(D + `figures/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -60 140 120" width="140" height="120" overflow="visible">\n${b}\n</svg>\n`);
fs.writeFileSync(D + 'runentore-positions.json', JSON.stringify({ ...POS, spuren: SPUR, wege: WALK }, null, 1));
fs.writeFileSync(D + 'runentore-motion.json', JSON.stringify(MOTION, null, 1));
// Pruefung Hindernisse
const pathT = new Set(); for (const wp of WP) for (let i = 1; i < wp.length; i++) { let [c, q] = wp[i - 1]; const [c1, q1] = wp[i]; const dc = Math.sign(c1 - c), dq = Math.sign(q1 - q); for (;;) { if (c >= 0 && c < 20 && q >= 0 && q < 14) pathT.add(c + ',' + q); if (c === c1 && q === q1) break; c += dc; q += dq; } }
const all = HIND.flatMap((h) => h[1].map((k) => k.join(',')));
const obs = new Set(all);
if (obs.size !== all.length) throw new Error('doppelt: ' + all.filter((k, i) => all.indexOf(k) !== i));
const clash = all.filter((k) => pathT.has(k)); if (clash.length) throw new Error('auf Weg: ' + clash);
const free = 280 - pathT.size - obs.size;
const luft = []; for (let c = 0; c < 20; c++) for (let q = 0; q < 14; q++) { const k = c + ',' + q; if (!obs.has(k) && !pathT.has(k) && !onIsle(...tc(c, q), 9)) luft.push(k); }
console.log({ weg: pathT.size, hindernisse: obs.size, frei: free, freiAberInDerLuft: luft });
fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ bauplaetze: free, wegkacheln: pathT.size, hindernisse: HIND.map(([name, kacheln]) => ({ name, kacheln })) }));
