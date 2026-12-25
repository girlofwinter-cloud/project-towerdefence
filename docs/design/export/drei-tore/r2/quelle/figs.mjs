// Bewegliche Figuren (Ursprung = Ankerpunkt) und Lagen/Positionen
import { S, C, INK, sm, poly, flat, ink, ln, hauch, taper, stern4, f1, rng, rr } from './lib.mjs';
import { CL } from './weg.mjs';
import { QUELLE } from './scene.mjs';
const F = {}; const fig = (n, fn) => { const s = new S(); fn(s); F[n] = s.toString(); };
fig('glanz', (s) => { s.circ(0, 0, 8, C.goldL, { op: .22 }); flat(s, stern4(0, 0, 9), C.goldL); flat(s, stern4(0, 0, 4.5), C.hLL); });
fig('glanz-blau', (s) => { s.circ(0, 0, 8, C.q, { op: .25 }); flat(s, stern4(0, 0, 9), C.qL); flat(s, stern4(0, 0, 4), '#ffffff'); });
fig('punkt', (s) => { s.circ(0, 0, 6, C.q, { op: .25 }); s.circ(0, 0, 2.6, C.qLL); });
fig('funke', (s) => { s.circ(0, 0, 6, C.ember, { op: .25 }); s.circ(0, 0, 3, C.emberL); s.circ(0, 0, 1.4, C.emberC); });
fig('flamme', (s) => { for (const [w, h, col] of [[9, 22, C.ember], [6, 15, C.emberL], [3, 8, C.emberC]]) flat(s, `M0 ${-h}Q${w * .2} ${-h * .6} ${w} -5Q${w * .8} 1 0 1Q${-w * .8} 1 ${-w} -5Q${-w * .6} ${-h * .4} 0 ${-h}Z`, col); });
for (const [n, col, seed] of [['nebel-a', '#f6e6ee', 3], ['nebel-b', '#e9dcf2', 9], ['nebel-c', '#dff3ee', 15]]) fig(n, (s) => { const q = rng(seed); for (let i = 0; i < 7; i++) hauch(s, -100 + i * 33 + rr(q, -10, 10), rr(q, -7, 7), rr(q, 34, 58), rr(q, 10, 19), col, .2, 6); });
fig('still', (s) => { hauch(s, 0, 0, 32, 25, '#8a7fb0', .34, 7); hauch(s, 3, -4, 20, 14, '#e6def4', .26, 6); });
fig('rauch', (s) => { for (const [x, y, r] of [[0, 0, 18], [-14, 6, 12], [14, 4, 13], [2, -12, 12]]) hauch(s, x, y, r, r * .85, '#f1fbf8', .75, 4); });
fig('wolke-bild', (s) => { // Rauchbild, in dem die Gegner der Welle stehen
  for (const [x, y, rx, ry] of [[0, 0, 86, 38], [-58, 8, 40, 28], [58, 8, 42, 28], [-22, -22, 40, 28], [30, -20, 36, 26]]) hauch(s, x, y, rx * 1.12, ry * 1.15, C.qL, .35, 4);
  for (const [x, y, rx, ry] of [[0, 0, 80, 32], [-56, 8, 32, 22], [56, 8, 34, 22], [-22, -20, 32, 22], [30, -18, 28, 20]]) s.ell(x, y, rx, ry, '#eefaf6', { op: .7 }); });
fig('welle', (s) => { s.ell(0, 0, 40, 30, 'none', { stroke: C.qLL, sw: 2.6 }); s.ell(0, 0, 44, 33, 'none', { stroke: C.q, sw: 5, op: .35 }); });
fig('stoss', (s) => { s.ell(0, 0, 100, 76, 'none', { stroke: C.q, sw: 14, op: .28 }); s.ell(0, 0, 100, 76, 'none', { stroke: C.qL, sw: 5, op: .75 }); s.ell(0, 0, 100, 76, 'none', { stroke: '#fff6d8', sw: 1.8 }); });
fig('lichtbogen', (s) => { // der tuerkise Bogen ueber der Quelle (Weltkarte)
  for (const [w, col, op] of [[13, C.q, .2], [6, C.q, .65], [2, C.qLL, .95]]) s.line('M-22 6C-22 -36 -6 -58 0 -62C6 -58 22 -36 22 6', col, w, { op });
  flat(s, stern4(0, -64, 13), C.goldL); flat(s, stern4(0, -64, 6), C.hLL); });
fig('staub', (s) => { for (const [x, y, r] of [[0, 0, 15], [-18, 5, 10], [17, 4, 11], [-6, -10, 9], [9, -9, 8]]) { s.ell(x, y, r, r * .8, '#e9d8c0', { op: .85 }); s.ell(x - 2, y - 2, r * .6, r * .45, C.hLL, { op: .8 }); } for (const [x, y] of [[-30, 8], [29, -4], [4, 14]]) s.ell(x, y, 3.4, 2.6, C.hD, { stroke: INK, sw: 1.4 }); });
// Siegel = das Zeichen des Orakels von der Weltkarte (Goldring, Petrol, helle Spirale)
const zeichen = (s, ring, feld, strich) => { s.circ(0, 3, 18, C.shade, { op: .3 }); s.circ(0, 0, 17.5, ring, { stroke: INK, sw: 2.8 }); s.circ(0, 0, 12.5, feld, { stroke: INK, sw: 1.8 }); s.line('M-7 -3C-2 -10 8 -8 8 -1M8 -1C5 2 2 5 -1 8L-7 3L-1 0L2 3', strich, 2.6, {}); s.circ(-7, 4, 1.8, strich); };
fig('siegel', (s) => zeichen(s, C.gold, C.qD, '#fff3d2'));
fig('siegel-leer', (s) => zeichen(s, C.crS, '#5f5468', C.crD));
fig('siegel-ring', (s) => { s.circ(0, 0, 23, 'none', { stroke: C.q, sw: 8, op: .3 }); s.circ(0, 0, 23, 'none', { stroke: C.qLL, sw: 2.4 }); for (const [x, y] of [[0, -27], [27, 0], [0, 27], [-27, 0]]) flat(s, stern4(x, y, 5), C.qLL); });
export const FIG = F;
// ---------- Lagen ----------
const bez = (p0, p1, p2, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, m = 1 - t; const w = Math.sin(t * Math.PI * 3) * 11 * Math.sin(t * Math.PI); return [m * m * p0[0] + 2 * m * t * p1[0] + t * t * p2[0] + w, m * m * p0[1] + 2 * m * t * p1[1] + t * t * p2[1] + w * .4]; });
export const MAUL = { links: [64, 150], oben: [470, 100], rechts: [836, 150] };
const faden = {
  links: bez([QUELLE.x - 34, QUELLE.y - 24], [260, 250], [MAUL.links[0], MAUL.links[1] + 6]),
  oben: bez([QUELLE.x - 6, QUELLE.y - 38], [556, 250], [MAUL.oben[0] + 8, MAUL.oben[1] + 6]),
  rechts: bez([QUELLE.x + 34, QUELLE.y - 24], [760, 320], [MAUL.rechts[0], MAUL.rechts[1] + 6]),
};
// Weg-Ast eines Tors: vom Maul bis zur Vereinigung [10,6]
const AST = Object.fromEntries(['links', 'oben', 'rechts'].map((k) => { const l = CL[k]; const end = l.findIndex((p) => Math.hypot(p[0] - 470, p[1] - 310) < 12); const out = []; let d = 0; for (let i = 1; i < end; i++) { d += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); if (d > 13) { d = 0; if (l[i][0] > 60 && l[i][0] < 840 && l[i][1] > 112) out.push([Math.round(l[i][0]), Math.round(l[i][1])]); } } return [k, out]; }));
export const POS = {
  quelle: [QUELLE.x, QUELLE.y], maul: MAUL, siegel: { links: [116, 194], oben: [406, 68], rechts: [784, 194] },
  faeden: Object.fromEntries(Object.entries(faden).map(([k, l]) => [k, l.filter((_, i) => i % 2 === 0).map((p) => p.map(Math.round))])),
  aeste: AST,
  flammen: [[190, 100], [710, 100]],
  wolke: [500, 392],
  nebel: [['nebel-a', -90, 300, 1.1], ['nebel-b', 990, 300, 1.2], ['nebel-c', 590, 500, .9], ['nebel-b', 190, 566, 1], ['nebel-a', 640, 636, 1.2], ['nebel-b', 360, 66, .7], ['nebel-a', 600, 70, .7], ['nebel-c', 320, 410, .8], ['nebel-a', 760, 380, .8], ['nebel-b', -220, 580, 1.3], ['nebel-a', 1090, 590, 1.3]],
  glanz: (() => { const q = rng(616), out = [];
    // Bahnen: drei Stuecke auf den Sitzstufen
    for (const [r, a0, a1, n] of [[412, 196, 226, 7], [338, 300, 338, 7], [486, 326, 352, 5]]) for (let i = 0; i < n; i++) { const a = (a0 + (a1 - a0) * (i + q() * .6) / n) * Math.PI / 180, k = .4 + .6 * Math.sin(Math.PI * (i + .5) / n); out.push([Math.round(470 + Math.cos(a) * r + rr(q, -4, 4)), Math.round(500 + Math.sin(a) * r * .76 + rr(q, -4, 4)), i % 3 ? 'glanz' : 'glanz-blau', Math.round(k * 80) / 100]); }
    // Gruppen: Quelle und Sternbild
    for (const [x, y, k] of [[470, 414, .7], [486, 394, .45], [586, 420, .6], [598, 444, .35], [474, 492, .5], [572, 498, .8]]) out.push([x, y, 'glanz-blau', k]);
    for (const [x, y, k] of [[156, 13, .9], [228, 7, .9], [300, 5, .9], [640, 7, .8], [744, 11, .9], [662, 5, .6], [-180, 20, .8], [1060, 22, .8]]) out.push([x, y, 'glanz', k]);
    return out; })(),
  motten: (() => { const q = rng(88), out = []; for (const [cx, cy, n] of [[120, 270, 5], [800, 300, 5], [628, 486, 5], [300, 500, 4], [-190, 420, 5], [1090, 430, 5], [30, 590, 3]]) for (let i = 0; i < n; i++) out.push([Math.round(cx + rr(q, -40, 40)), Math.round(cy + rr(q, -26, 26))]); return out; })(),
};
