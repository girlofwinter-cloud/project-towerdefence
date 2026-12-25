// Die Pruefung der Fuenf: statische Szene (ohne Goetter, die sind Figuren mit Zustand).
import fs from 'fs';
import { S, INK, f1, rng, rr, smooth, blob, star, spiral, cloud, bolt, T, OX, OY } from './lib.mjs';
import { PATH, HINDERNISSE, NAMES, FARBE, WP } from './layout.mjs';
const OUT = new URL('../', import.meta.url).pathname;
const s = new S(); const R = rng(2412);
const GOLD = '#f2c14e', GOLDD = '#b9842a', GOLDL = '#ffe59a';
const M = { l: '#fbf6ea', m: '#eee4d0', d: '#d6c6a8', s: '#b4a084', line: '#cdbb9a' };
const poly = (p) => 'M' + p.map((q) => `${f1(q[0])} ${f1(q[1])}`).join('L') + 'Z';
const jag = (pts, amp, step, seed) => { const q = rng(seed); const o = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.max(1, Math.round(L / step)); const nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L; for (let k = 0; k < n; k++) { const t = k / n, j = k ? (q() - 0.5) * 2 * amp : 0; o.push([a[0] + (b[0] - a[0]) * t + nx * j, a[1] + (b[1] - a[1]) * t + ny * j]); } } return o; };
const inBlocked = (x, y, m = 4) => HINDERNISSE.some((h) => h.kacheln.some(([c, r]) => x > OX + c * T - m && x < OX + c * T + T + m && y > OY + r * T - m && y < OY + r * T + T + m));
const nearPath = (x, y, m = 30) => [...PATH].some((k) => { const [c, r] = k.split(',').map(Number); return Math.abs(x - (70 + c * 40)) < m && Math.abs(y - (70 + r * 40)) < m; });

// ---- 1 Himmel und Wolkenmeer ----
s.f('M-700 -320H1600V1000H-700Z', '#8ecbee');
s.f('M-700 -320H1600V90Q900 40 450 80Q0 118 -700 60Z', '#79bbe9');
s.f('M-700 330Q-200 290 100 350T900 340T1600 330V1000H-700Z', '#a9d9f3');
s.f('M-700 520Q-300 480 0 540T700 530T1600 500V1000H-700Z', '#c6e7f8');
// ferne Gipfel mit kleinen Heiligtuemern
function gipfel(x, y, w, h) {
  s.p(`M${x - w} ${y}Q${x - w * 0.7} ${y - h * 0.3} ${x - w * 0.45} ${y - h * 0.62}L${x - w * 0.3} ${y - h * 0.58}L${x - w * 0.05} ${y - h}L${x + w * 0.2} ${y - h * 0.72}L${x + w * 0.36} ${y - h * 0.76}Q${x + w * 0.66} ${y - h * 0.34} ${x + w} ${y}Z`, '#d9d6e4', 1.6, 0.95);
  s.f(`M${x - w * 0.05} ${y - h}L${x + w * 0.2} ${y - h * 0.72}L${x + w * 0.36} ${y - h * 0.76}Q${x + w * 0.66} ${y - h * 0.34} ${x + w} ${y}L${x + w * 0.2} ${y}L${x + w * 0.1} ${y - h * 0.5}Z`, '#b4b2cc', 0.85);
  s.f(`M${x - w * 0.2} ${y - h * 0.78}L${x - w * 0.05} ${y - h}L${x + w * 0.14} ${y - h * 0.79}L${x + w * 0.02} ${y - h * 0.84}Z`, '#ffffff');
}
function heiligtum(x, y, k) {
  s.p(`M${x - 17 * k} ${y}H${x + 17 * k}v${-3 * k}H${x - 17 * k}Z`, M.m, 1.2);
  for (const dx of [-12, -4, 4, 12]) s.p(`M${x + (dx - 2) * k} ${y - 3 * k}h${4 * k}v${-17 * k}h${-4 * k}Z`, M.l, 1.1);
  s.p(`M${x - 18 * k} ${y - 20 * k}H${x + 18 * k}L${x} ${y - 31 * k}Z`, M.m, 1.3); s.c(x, y - 24 * k, 2.2 * k, GOLD, 0.8);
}
gipfel(-215, 260, 130, 230); gipfel(1140, 225, 140, 215); gipfel(-120, 480, 90, 150); gipfel(1050, 480, 80, 140); gipfel(250, 62, 110, 90); gipfel(900, 60, 90, 70);
heiligtum(-196, 92, 1.1); heiligtum(1128, 68, 1.2);
for (const [x, y, w, h] of [[-250, 280, 120, 36], [-90, 140, 70, 24], [1130, 250, 130, 40], [990, 170, 66, 22], [-260, 520, 130, 40], [1150, 520, 120, 38], [180, 36, 80, 24], [330, 20, 60, 18], [780, 66, 50, 14]]) cloud(s, x, y, w, h, 0.95);

// ---- 2 Der Marmorberg ----
const RAND = [[24, 46], [150, 30], [262, 44], [380, 26], [452, 40], [660, 40], [690, 52], [800, 50], [868, 62], [906, 150], [882, 250], [928, 340], [896, 430], [922, 520], [884, 632], [700, 648], [520, 634], [330, 650], [198, 636], [104, 644], [16, 626], [-32, 540], [0, 450], [-46, 370], [-14, 270], [-40, 190], [8, 110]];
const edge = jag(RAND, 6, 34, 77);
// Felswand darunter
const wall = edge.map(([x, y]) => [x + (x - 450) * 0.035, y + 34]);
s.p(poly(wall), '#b9a48c', 2.6, 1);
for (let i = 0; i < edge.length; i += 2) { const [x, y] = edge[i]; if (y < 90) continue; s.f(`M${f1(x - 7)} ${f1(y + 6)}L${f1(x + 5)} ${f1(y + 8)}L${f1(x + (x - 450) * 0.035 - 2)} ${f1(y + 33)}L${f1(x + (x - 450) * 0.035 - 11)} ${f1(y + 30)}Z`, '#9a8272', 0.75); }
s.p(poly(edge.map(([x, y]) => [x + (x - 450) * 0.012, y + 12])), '#d8c4a6', 2);
s.p(poly(edge), M.m, 3);
s.l(smooth(edge.map(([x, y]) => [x - (x - 450) * 0.018, y - (y - 340) * 0.018])), M.l, 5);
// weiche Flecken, Adern, Fugen
const patch = (cx, cy, rx, ry, col, op) => s.f(blob(cx, cy, rx, ry, 11, 0.22, R), col, op);
for (const [x, y, rx, ry, c] of [[120, 120, 90, 50, M.l], [330, 130, 120, 60, M.l], [500, 250, 100, 60, '#f6eddc'], [780, 130, 80, 70, M.l], [330, 330, 100, 70, '#e6dac4'], [820, 400, 70, 90, '#f6eddc'], [330, 600, 110, 40, '#e6dac4'], [560, 560, 90, 60, M.l], [760, 250, 70, 50, '#e6dac4'], [60, 420, 60, 50, M.l]]) patch(x, y, rx, ry, c, 0.75);
for (let i = 0; i < 46; i++) { const x = rr(R, 40, 860), y = rr(R, 60, 620); if (inBlocked(x, y)) continue; const a = rr(R, -0.5, 0.9), L = rr(R, 20, 58); s.l(`M${f1(x)} ${f1(y)}q${f1(L * 0.3)} ${f1(L * a * 0.1 - 5)} ${f1(L * 0.55)} ${f1(L * a * 0.3)}t${f1(L * 0.45)} ${f1(L * a * 0.3 + 3)}`, M.line, rr(R, 0.9, 1.8), 0.8); }
// Hoehenstufen: flache Gelaendekanten (Aufstieg), bebaubar
function stufe(pts) { const d = smooth(pts, false); const down = smooth(pts.map(([x, y]) => [x, y + 7]), false); s.l(down, '#c4b090', 9, 0.75); s.l(d, '#a89274', 1.8); s.l(smooth(pts.map(([x, y]) => [x, y - 4]), false), '#fffaf0', 4); }
stufe([[-20, 420], [60, 398], [200, 418], [320, 392], [420, 396]]); stufe([[520, 410], [620, 386], [760, 396], [900, 380]]); stufe([[240, 196], [330, 180], [460, 196], [620, 178], [760, 188], [900, 170]]);

// ---- 3 Plaetze der Goetter (flach, bebaubar) ----
const platz = (cx, cy, rx, ry, col, ring, seed) => { const q = rng(seed); s.f(blob(cx, cy, rx + 9, ry + 8, 18, 0.07, rng(seed)), '#d5c3a0'); s.f(blob(cx, cy, rx + 3, ry + 3, 18, 0.07, rng(seed)), ring); s.f(blob(cx, cy, rx - 4, ry - 4, 18, 0.07, rng(seed)), col); return q; };
let q;
// Windwiese
q = platz(232, 535, 150, 92, '#bcd896', '#a3c67e', 4);
for (let i = 0; i < 9; i++) s.f(blob(rr(q, 120, 340), rr(q, 470, 590), rr(q, 20, 40), rr(q, 10, 20), 9, 0.3, q), i % 2 ? '#cbe3a6' : '#a9cb85', 0.8);
for (const [x, y, r] of [[128, 505, 16], [318, 470, 20], [332, 575, 17], [142, 600, 12], [318, 530, 10]]) s.l(spiral(x, y, r, 1, 1.6), '#eaf7d8', 2.2);
for (let i = 0; i < 80; i++) { const x = rr(q, 96, 372), y = rr(q, 456, 614); if (inBlocked(x, y) || nearPath(x, y, 22)) continue; if (q() < 0.6) s.l(`M${f1(x)} ${f1(y)}q1 -6 6 -9M${f1(x + 4)} ${f1(y)}q2 -4 8 -5`, '#6f9c52', 1.5); else { const c = q() < 0.5 ? '#ffffff' : q() < 0.5 ? '#f3a7c0' : '#ffd95a'; s.c(x, y, 2.6, c, 0.9); s.c(x, y, 1, '#c98a22'); } }
// Schmiede
q = platz(430, 494, 92, 92, '#d9ab8e', '#b5816a', 9);
for (let y = 412; y < 580; y += 19) for (let x = 350 + ((y / 19) % 2) * 12; x < 510; x += 26) { if (Math.hypot((x - 430) / 84, (y - 494) / 82) > 1 || nearPath(x, y, 24)) continue; s.p(poly(jag([[x - 11, y - 7], [x + 11, y - 8], [x + 12, y + 8], [x - 12, y + 7]], 1.6, 9, x + y)), ['#e2b79a', '#cf9d83', '#d8aa8c'][Math.floor(q() * 3)], 1, 0.95); }
const glutriss = (d) => { s.l(d, '#8a3a1c', 5); s.l(d, '#ff8a26', 2.6); s.l(d, '#ffe08a', 0.9); };
glutriss('M362 442l14 8l-4 12l13 6'); glutriss('M486 436l-10 13l8 9l-6 14'); glutriss('M398 556l16 -7l6 9l17 -3'); glutriss('M490 532l-4 14l10 9');
// Eisgarten
q = platz(726, 522, 128, 98, '#d9eefb', '#b4d8f0', 5);
for (let i = 0; i < 7; i++) s.f(blob(rr(q, 620, 830), rr(q, 450, 590), rr(q, 22, 40), rr(q, 12, 20), 9, 0.25, q), i % 2 ? '#f2faff' : '#c4e2f6', 0.85);
s.p(blob(778, 524, 40, 26, 12, 0.14, rng(8)), '#8fc8ee', 2); s.l('M752 516q12 -8 30 -6M790 536q10 -2 15 -9', '#ffffff', 2.6); s.l('M760 530l14 -8l6 9l15 -4M774 522l-3 -12', '#e8f7ff', 1.2);
for (const [x, y, h] of [[608, 588, 15], [820, 470, 22], [832, 478, 14], [806, 582, 18], [590, 452, 12], [740, 596, 13], [846, 558, 16]]) { s.e(x, y + 1, 9, 3, '#8fb8d8', 0, 0.6); s.p(`M${x - 6} ${y}L${x - 1} ${y - h}L${x + 3} ${y - h * 0.5}L${x + 7} ${y - h * 0.8}L${x + 8} ${y}Z`, '#e8f8ff', 1.4); s.f(`M${x} ${y - h + 3}L${x + 2} ${y - 2}L${x - 4} ${y - 2}Z`, '#8fc8ee'); }
for (let i = 0; i < 34; i++) { const x = rr(q, 600, 846), y = rr(q, 440, 604); if (inBlocked(x, y) || nearPath(x, y, 24)) continue; s.l(`M${f1(x - 3)} ${f1(y)}h6M${f1(x - 1.5)} ${f1(y - 2.6)}l3 5.2M${f1(x + 1.5)} ${f1(y - 2.6)}l-3 5.2`, '#7fb4dc', 1); }
// Mondhof
q = platz(622, 308, 150, 58, '#ded5f0', '#bfb0e0', 14);
for (let k = 0; k < 3; k++) s.l(`M${f1(622 - 130 + k * 26)} 308A${130 - k * 26} ${50 - k * 10} 0 0 0 ${f1(622 + 130 - k * 26)} 308`, k % 2 ? '#f7f3ff' : '#b7a6da', 2.2);
for (const [x, y] of [[500, 300], [540, 340], [520, 276], [728, 296], [750, 330], [706, 352]]) { s.c(x, y, 9, '#f4f0ff', 1.2, 0.95, '#8c7cb4'); s.f(`M${x + 2} ${y - 7}C${x - 9} ${y - 7} ${x - 9} ${y + 7} ${x + 2} ${y + 7}C${x - 3} ${y + 3} ${x - 3} ${y - 3} ${x + 2} ${y - 7}Z`, '#8a74ac'); }
// Gewitterfels
q = platz(160, 256, 132, 104, '#c3c6d6', '#a5a9bf', 21);
for (let i = 0; i < 10; i++) s.f(blob(rr(q, 60, 270), rr(q, 170, 340), rr(q, 18, 38), rr(q, 10, 20), 8, 0.35, q), i % 2 ? '#d2d4e2' : '#aeb1c6', 0.8);
for (const d of ['M42 250l20 6l6 14l16 3', 'M214 176l10 16l18 2l8 14', 'M222 300l18 12l-2 14l14 10', 'M96 342l20 -6l12 10', 'M80 180l-14 12l4 14']) { s.l(d, '#6c6a86', 2.6); s.l(d, '#eef0fa', 0.9); }
for (const [x, y] of [[245, 236], [60, 300], [250, 346], [224, 156]]) { s.e(x, y + 4, 9, 3.4, '#5f5d78', 0, 0.4); s.p(bolt(x, y - 4, 0.55), '#e7d68a', 1.2, 0.9); }

// ---- 4 Goetterlicht: goldene Rinnen vom Platz zum Tempel (Zustand Freund: leuchten) ----
export const FAEDEN = {
  anemor: [[292, 520], [330, 450], [318, 360], [352, 250], [372, 190], [446, 150], [508, 134]],
  pyrrheus: [[466, 432], [456, 360], [478, 270], [520, 196], [530, 136]],
  chionea: [[650, 448], [580, 420], [548, 360], [536, 268], [552, 190], [550, 136]],
  selandra: [[572, 290], [576, 230], [566, 180], [568, 136]],
  brontar: [[214, 240], [268, 180], [352, 168], [440, 170], [494, 138]],
};
for (const n of NAMES) { const d = smooth(FAEDEN[n], false); s.l(d, '#a48a66', 6.4); s.l(d, '#dcc08a', 3.6); const [x, y] = FAEDEN[n][0]; s.c(x, y, 7, '#dcc08a', 1.8, 1, '#8a7050'); s.c(x, y, 3, FARBE[n][0]); }

// ---- 5 Himmelsrisse: Loecher im Berg, darunter das Wolkenmeer ----
function riss(pts, seed, extra) {
  const o = jag(pts, 3.4, 17, seed);
  s.f(poly(jag(pts.map(([x, y]) => [x, y]), 6, 20, seed + 1)), '#d5c3a0', 0.8);
  s.p(poly(o), '#8c766a', 3.4);
  const xs = o.map((p) => p[0]), ys = o.map((p) => p[1]); const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  // Wandstreifen oben, darunter der Himmel: Kanten der Kachelform einzeln einruecken
  const inset = (top, side, bot) => pts.map((p, i) => { let x = p[0], y = p[1]; for (const [u, v] of [[pts[(i + pts.length - 1) % pts.length], p], [p, pts[(i + 1) % pts.length]]]) { const dx = v[0] - u[0], dy = v[1] - u[1]; if (Math.abs(dx) > Math.abs(dy)) y += dx > 0 ? top : -bot; else x += dy > 0 ? -side : side; } return [x, y]; });
  s.p(poly(jag(inset(17, 7, 5), 1.8, 19, seed + 2)), '#5ba3df', 2);
  s.f(poly(jag(inset(30, 15, 9), 2.5, 19, seed + 3)), '#8cc8ee', 0.9);
  for (let x = x0 + 8; x < x1 - 6; x += 15) s.l(`M${f1(x)} ${f1(y0 + 6)}l${f1(rr(R, -2, 2))} ${f1(rr(R, 7, 12))}`, '#6a554c', 2);
  extra?.();
}
// Gewitterseite (oben links) mit Adlerhorst und verlorener Fluegelsandale
riss([[52, 52], [208, 52], [206, 126], [128, 128], [90, 130], [88, 166], [50, 164]], 31, () => {
  cloud(s, 90, 118, 30, 13, 0.95, 1.2); cloud(s, 170, 112, 26, 11, 0.9, 1.2); cloud(s, 68, 152, 14, 7, 0.9, 1);
  s.p('M130 112Q152 100 180 110L172 122Q154 128 138 122Z', '#a4713e', 1.8); s.l('M134 112l18 7l22 -9M140 120l26 -12M132 116l12 -5', '#6b4626', 1.6);
  s.e(146, 108, 5, 6.5, '#fff6e6', 1.2); s.e(157, 110, 4.6, 6, '#e9dcc4', 1.2);
  s.p('M164 108q8 -6 14 0q-3 6 -14 5Z', '#c98a3c', 1.3); s.p('M166 106q-8 -9 -16 -8q4 8 16 10Z', '#fffaf0', 1.1); // Hermions Sandale
});
// Himmelsfenster mit Hermion auf der Wolke
riss([[371, 292], [489, 292], [489, 331], [529, 333], [528, 369], [411, 369], [410, 331], [372, 329]], 52, () => {
  cloud(s, 508, 364, 18, 9, 0.95, 1.1); cloud(s, 392, 324, 17, 9, 0.95, 1.1);
  cloud(s, 455, 352, 38, 15, 1, 1.4);
  // Hermion liegt auf dem Bauch, Kinn in der Hand, und schreibt mit
  s.p('M436 340Q450 328 470 334L492 331Q497 336 490 338L472 343Q454 348 438 346Z', '#f7ecd6', 1.5); s.l('M446 340q12 -3 24 -2', '#e0a93a', 1.6);
  s.p('M490 331q6 -8 9 -3q-1 5 -7 6Z', '#f0bd8e', 1.1);
  s.p('M444 332q-2 -14 14 -18q-2 8 -6 12q6 -2 9 -1q-6 7 -17 7Z', '#fffaf0', 1.2);
  s.c(431, 329, 8, '#f0bd8e', 1.5); s.p('M423 328q-1 -11 10 -10q9 1 7 10q-4 -6 -9 -4q-4 3 -8 4Z', '#f4c23a', 1.3);
  s.l('M427 329q1.6 1.4 3.2 0M433 329q1.6 1.4 3.2 0', INK, 1); s.l('M429 333.6q2.4 1.8 5 0', '#8c2f2a', 1);
  s.p('M433 340l6 -4l4 4l-6 4Z', '#f0bd8e', 1.1); s.p('M412 338l17 -4l3 10l-17 4Z', '#f3e3bc', 1.3); s.l('M416 340l11 -2.6M417 343l9 -2', '#8a6a3a', 0.9); s.l('M434 344l-9 -9', '#6b4626', 1.6);
});
// Morgenseite mit Bergziege auf dem Sims
riss([[812, 372], [848, 370], [848, 488], [812, 488], [812, 448], [772, 448], [772, 410], [812, 408]], 63, () => {
  cloud(s, 826, 478, 19, 11, 0.95, 1.1); cloud(s, 800, 444, 20, 10, 0.95, 1.1); cloud(s, 834, 396, 11, 7, 0.85, 1);
  s.p('M790 432l24 -2l4 6l-30 3Z', '#b9a48c', 1.4); s.p('M796 424q10 -4 17 1l-1 7l-3 0l-1 -3l-8 0l-1 4l-3 0Z', '#fdfaf2', 1.3); s.c(815, 421, 4.6, '#fdfaf2', 1.3); s.l('M814 417q-2 -7 -8 -6M817 417q1 -6 6 -7', '#8a6a3a', 1.6); s.c(816.5, 420.5, 0.9, INK);
});

// ---- 6 Weg: ausgetretener Stufenpfad in Ockerstein, ohne Mittellinie ----
const P = WP.map(([c, r]) => [OX + c * T + 20, OY + r * T + 20]); P[0] = [P[0][0], 646];
P[P.length - 1] = [462, P[P.length - 1][1]];
const line = [P[0]];
for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], b = P[i], c = P[i + 1]; const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]); const p1 = [b[0] - (b[0] - a[0]) / l1 * 24, b[1] - (b[1] - a[1]) / l1 * 24], p2 = [b[0] + (c[0] - b[0]) / l2 * 24, b[1] + (c[1] - b[1]) / l2 * 24]; for (let t = 0; t <= 1.001; t += 0.125) line.push([(1 - t) ** 2 * p1[0] + 2 * (1 - t) * t * b[0] + t * t * p2[0], (1 - t) ** 2 * p1[1] + 2 * (1 - t) * t * b[1] + t * t * p2[1]]); }
line.push(P[P.length - 1]);
export const cl = [line[0]];
for (let i = 1; i < line.length; i++) { const [x0, y0] = line[i - 1], [x1, y1] = line[i]; const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 5)); for (let k = 1; k <= n; k++) cl.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]); }
const nrm = cl.map((p, i) => { const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; });
const nz = (x, y, k) => Math.sin(x * 0.047 + y * 0.031 + k) * 0.55 + Math.sin(x * 0.11 - y * 0.09 + k * 2.7) * 0.3 + Math.sin(x * 0.23 + y * 0.19 + k * 5) * 0.15;
const band = (half, amp, seed, dy = 0) => { const L = [], Rr = []; cl.forEach(([x, y], i) => { for (const [arr, sg] of [[L, 1], [Rr, -1]]) { const w = half + amp * nz(x + sg * 40, y, seed); arr.push([x + nrm[i][0] * w * sg, y + nrm[i][1] * w * sg + dy]); } }); return poly([...L, ...Rr.reverse()]); };
s.f(band(21, 2, 1, 5), '#9c846c', 0.45);
s.f(band(20.6, 1.8, 2), INK);
s.f(band(17.8, 1.8, 2), '#a9713f');
s.f(band(14.6, 2.4, 3), '#cf9b5c');
s.f(band(9, 3.4, 7), '#dcae6c');
const placed = [];
for (let i = 8; i < cl.length - 4; i += 3) { const [x, y] = cl[i], n = nrm[i]; const off = rr(R, -10, 10); const px = x + n[0] * off, py = y + n[1] * off; if (R() < 0.3 || placed.some(([u, v]) => Math.hypot(u - px, v - py) < 10)) continue; placed.push([px, py]); const w = rr(R, 3.4, 6), h = rr(R, 2.6, 4.4); s.p(poly(jag([[px - w, py - h], [px + w, py - h * 0.7], [px + w * 0.8, py + h], [px - w * 0.9, py + h * 0.8]], 1, 6, i)), R() < 0.5 ? '#e8c288' : '#d9a86a', 0.9, 0.85); }
// Stufen des Aufstiegs: kurze gebogene Trittkanten an den steilen Stuecken
for (const [x, y] of [[150, 596], [150, 566], [150, 536], [330, 484], [550, 516], [550, 486], [750, 338], [750, 308], [750, 278], [270, 178], [270, 148]]) { s.l(`M${x - 15} ${y}q15 5 30 0`, '#7a4a28', 2.6); s.l(`M${x - 14} ${y + 3.6}q14 5 28 0`, '#f3d5a0', 2); }
// Kiesel und Gras an den Raendern
for (let i = 6; i < cl.length - 6; i += 4) { const [x, y] = cl[i], n = nrm[i], sg = R() < 0.5 ? 1 : -1; const px = x + n[0] * 23 * sg, py = y + n[1] * 23 * sg; if (inBlocked(px, py, 0)) continue; if (R() < 0.4) s.l(`M${f1(px)} ${f1(py + 3)}q-2 -6 -5 -7M${f1(px)} ${f1(py + 3)}q1 -7 4 -8M${f1(px)} ${f1(py + 3)}q4 -3 7 -4`, '#9a8a3c', 1.4); else if (R() < 0.5) s.e(px, py, rr(R, 2, 3.4), rr(R, 1.4, 2.4), M.d, 1); }
// Bergblumen und Goldgras
for (let i = 0; i < 150; i++) { const x = rr(R, 20, 880), y = rr(R, 52, 626); if (inBlocked(x, y) || nearPath(x, y)) continue; const k = R(); if (k < 0.55) s.l(`M${f1(x)} ${f1(y)}q-1 -5 -5 -7M${f1(x)} ${f1(y)}q1 -6 3 -8M${f1(x)} ${f1(y)}q3 -3 7 -4`, '#b09a48', 1.3); else if (k < 0.75) { const c = R() < 0.5 ? '#6f9ee0' : '#e8b83c'; s.c(x, y, 2.1, c, 0.8); s.c(x + 5, y + 2, 1.7, c, 0.8); } else if (k < 0.88) s.p(star(x, y, 3.4), GOLDL, 0.7, 0.9); else s.e(x, y, 3.2, 2, M.d, 1, 0.9); }

// ---- 7 Grosse Bauten ----
function saeule(x, y, h, w = 14) {
  s.e(x + 5, y + 2, w * 1.1, 4, '#8a7460', 0, 0.35);
  s.p(`M${x - w * 0.8} ${y}h${w * 1.6}v-6h${-w * 1.6}Z`, M.d, 1.8);
  s.p(`M${x - w / 2} ${y - 6}L${x - w * 0.42} ${y - h}L${x + w * 0.42} ${y - h}L${x + w / 2} ${y - 6}Z`, M.l, 2);
  s.f(`M${x + w * 0.12} ${y - 7}L${x + w * 0.1} ${y - h + 1}L${x + w * 0.4} ${y - h + 1}L${x + w * 0.47} ${y - 7}Z`, M.d);
  for (const dx of [-0.2, 0.04]) s.l(`M${x + w * dx} ${y - 9}L${x + w * dx * 0.85} ${y - h + 3}`, M.s, 1.1);
  s.p(`M${x - w * 0.8} ${y - h}h${w * 1.6}v-6h${-w * 1.6}Z`, GOLD, 1.8);
  for (const sx of [-1, 1]) { s.c(x + sx * w * 0.66, y - h - 1.5, 4, M.l, 1.5); s.c(x + sx * w * 0.66, y - h - 1.5, 1.3, M.s); }
}
// Windtor am Aufstieg (Kacheln 0..1 / 9..12): zwei Saeulen, Gebaelk, Windrad, Glocke, Stufenpodest
s.e(96, 566, 48, 8, '#8a7460', 0, 0.4);
s.p('M52 566L56 546L126 544L130 564Q90 572 52 566Z', M.d, 2.4); s.p('M58 548L62 534L120 532L124 546Z', M.m, 2.2);
saeule(70, 538, 92, 15); saeule(114, 534, 92, 15);
s.p('M52 438Q92 428 132 434L130 446Q92 440 54 450Z', M.l, 2.2); s.p('M55 434Q92 412 129 430Q92 422 55 434Z', '#4e8f8c', 2);
s.l('M62 443q30 -7 62 -3', GOLDD, 2);
s.l('M92 424v-6', INK, 3); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, x = 92 + Math.cos(a) * 13, y = 420 + Math.sin(a) * 13; s.p(`M92 420Q${f1(92 + Math.cos(a - 0.7) * 13)} ${f1(420 + Math.sin(a - 0.7) * 13)} ${f1(x)} ${f1(y)}Z`, k % 2 ? '#bfe0d2' : '#ffffff', 1.4); } s.c(92, 420, 3.6, GOLD, 1.5);
s.l('M92 446v14', INK, 2); s.p('M80 482Q81 462 92 460Q103 462 104 482Q92 486 80 482Z', '#c9923a', 2); s.l('M85 476q1 -9 5 -12', GOLDL, 2.2); s.c(92, 486, 3.4, GOLDD, 1.4);
for (const [x, y, c] of [[52, 448, '#e2705a'], [132, 444, '#5a94d8']]) { s.l(`M${x} ${y}v-20`, '#6b4626', 2.4); s.p(`M${x} ${y - 20}q14 -3 24 3q-9 2 -13 6q-5 -3 -11 -1Z`, c, 1.6); }
s.p('M56 560q4 -10 12 -8q2 -7 9 -3q6 2 3 11Z', '#8fae6a', 1.6);

// Turm der fuenf Schalen (18..19 / 1..3): Pruefungsfortschritt
s.e(812, 206, 46, 8, '#8a7460', 0, 0.4);
s.p('M772 206L778 188L842 188L848 206Q810 214 772 206Z', M.d, 2.4);
s.p('M792 190L798 118Q810 110 822 118L828 190Z', M.l, 2.4); s.f('M812 116Q818 116 822 119L827 188L814 188Z', M.d); s.l('M800 182L804 128M808 182L809 124M818 182L815 128', M.s, 1.1);
for (const [x, y] of [[786, 172], [834, 154], [786, 136], [834, 118], [810, 98]]) {
  if (x !== 810) s.p(`M810 ${y + 16}Q${x} ${y + 14} ${x} ${y + 6}L${x + 4 * Math.sign(810 - x)} ${y + 6}Q${x + 6 * Math.sign(810 - x)} ${y + 11} 810 ${y + 10}Z`, GOLDD, 1.5);
  else s.p('M806 118L808 104H812L814 118Z', GOLDD, 1.5);
  s.p(`M${x - 13} ${y - 2}Q${x - 10} ${y + 9} ${x} ${y + 9}Q${x + 10} ${y + 9} ${x + 13} ${y - 2}Z`, GOLD, 1.8); s.e(x, y - 2, 13, 3.6, '#6a5a50', 1.5);
}

// Tempel der Pruefung (10..14 / 0..1), Vorlage: Miniatur Goetterberg (tuerkise Kuppel, Giebel, goldenes Tor)
// Goetterreif hinter der Kuppel: fuenf matte Bogenstuecke
export const REIF = NAMES.map((n, i) => { const a0 = Math.PI * (1.04 + i * 0.184), a1 = a0 + Math.PI * 0.17; const P2 = (a, r) => `${f1(560 + Math.cos(a) * r * 1.42)} ${f1(74 + Math.sin(a) * r)}`; return { n, d: `M${P2(a0, 80)}A113.6 80 0 0 1 ${P2(a1, 80)}L${P2(a1, 69)}A98 69 0 0 0 ${P2(a0, 69)}Z` }; });
for (const r of REIF) { s.p(r.d, '#e8e2d2', 1.8, 0.9); }
s.e(556, 130, 108, 9, '#8a7460', 0, 0.35);
s.p('M452 128L458 112H650L662 128Q556 136 452 128Z', M.d, 2.4); s.p('M464 114L468 103H640L644 114Z', M.l, 2);
// Kuppel
s.p('M518 36C518 -8 602 -8 602 36Z', '#4f9a92', 2.6); s.f('M526 34C528 6 546 -2 558 -2C544 6 540 18 540 34Z', '#8fd3c4'); s.l('M540 34Q544 4 560 -3M560 34V-3M580 34Q576 4 560 -3', GOLD, 2.4); s.c(560, -5, 4.6, GOLD, 1.6);
// Cella + goldenes Haupttor
s.p('M488 104V52H634V104Z', '#54787c', 2.4);
s.p('M542 104V74C542 50 578 50 578 74V104Z', M.l, 2.2); s.p('M548 104V76C548 58 572 58 572 76V104Z', '#ffa83c', 1.8); s.f('M553 104V79C553 66 567 66 567 79V104Z', '#ffe27a'); s.f(star(560, 82, 17), '#fffbe0');
for (const x of [498, 522, 598, 622]) saeule(x, 104, 44, 11);
// Giebel
s.p('M484 54L488 45H634L640 54Z', M.m, 2); s.p('M482 46L560 12L640 46Z', M.l, 2.6); s.f('M500 43L560 18L622 43Z', '#4f7f86'); s.c(560, 33, 8.4, GOLD, 1.6); s.p(star(560, 33, 6), '#fff6c8', 0.8); s.l('M516 40h16M590 40h16', GOLD, 2.6);
// Seitentor zum Weg (hier endet die Strecke) mit goldenen Bannern
s.p('M448 128V86C450 66 488 66 490 86V128Z', M.l, 2.6); s.p('M455 128V90C456 75 482 75 483 90V128Z', '#7a4a28', 2); s.f('M460 126V92C462 82 476 82 478 92V126Z', '#ffc14a'); s.f('M465 126V96C466 89 472 89 473 96V126Z', '#fff0a8'); s.p(star(469, 74, 6), GOLD, 1.2);
for (const [x, sx] of [[656, 1], [494, -1]]) { if (sx > 0) { saeule(650, 112, 62, 13); s.p('M658 46q26 -2 40 12q-20 -1 -34 8Z', GOLD, 1.8); s.l('M664 52q14 0 24 5', '#fff0b0', 2); } }
// Ratsbank der Fuenf und der leere sechste Stuhl (im Rand oben rechts)
s.p('M672 44L678 34H874L880 44Q776 50 672 44Z', M.m, 2.2);
export const THRONE = NAMES.map((n, i) => ({ n, x: 694 + i * 30, y: 36 }));
for (const [i, t] of [...THRONE, { x: 862, y: 36 }].entries()) { const big = i === 5, w = big ? 13 : 10, h = big ? 34 : 27; s.p(`M${t.x - w} ${t.y}V${t.y - h + 8}Q${t.x - w} ${t.y - h} ${t.x} ${t.y - h}Q${t.x + w} ${t.y - h} ${t.x + w} ${t.y - h + 8}V${t.y}Z`, big ? '#c8ad8a' : M.l, 1.8); s.p(`M${t.x - w - 3} ${t.y}V${t.y - 10}h5V${t.y - 4}h${2 * w - 4}v-6h5v10Z`, GOLD, 1.5); if (!big) { s.c(t.x, t.y - 17, 4.4, FARBE[NAMES[i]][0], 1.4); } else s.l(`M${t.x - 7} ${t.y - 24}q7 -5 14 0`, '#8a7050', 1.6); }

// ---- 8 Rand: Wasserfaelle, Ruinen, Zypressen, Wolkenkante ----
function fall(x, y, w, h) { s.p(`M${x - w / 2} ${y}Q${x} ${y - 6} ${x + w / 2} ${y}L${x + w * 0.7} ${y + h}H${x - w * 0.7}Z`, '#bfeaf8', 1.8); for (let k = -2; k <= 2; k++) s.l(`M${x + k * w * 0.17} ${y + 4}q${k} ${h * 0.5} ${k * 3} ${h - 6}`, '#ffffff', 2.4); cloud(s, x, y + h + 14, w * 1.5, 18, 1, 1.4); }
fall(904, 344, 26, 130); fall(-36, 372, 24, 120);
s.p(blob(890, 336, 26, 12, 10, 0.15, rng(3)), '#8fd3ea', 2); s.p(blob(-22, 366, 24, 11, 10, 0.15, rng(5)), '#8fd3ea', 2);
function zypresse(x, y, h) { s.e(x + 7, y + 1, h * 0.2, 4, '#8a7460', 0, 0.35); s.p(`M${x - 2} ${y}h4v-6h-4Z`, '#7a5030', 1.2); s.p(`M${x} ${y - h}C${x + h * 0.1} ${y - h * 0.8} ${x + h * 0.2} ${y - h * 0.45} ${x + h * 0.15} ${y - 10}Q${x} ${y} ${x - h * 0.15} ${y - 10}C${x - h * 0.2} ${y - h * 0.45} ${x - h * 0.1} ${y - h * 0.8} ${x} ${y - h}Z`, '#4f7a48', 2); s.l(`M${x - 3} ${y - h * 0.72}q-4 ${h * 0.14} -3 ${h * 0.3}M${x + 2} ${y - h * 0.5}q4 ${h * 0.1} 3 ${h * 0.22}`, '#7ea660', 2); }
for (const [x, y, h] of [[12, 218, 56], [-10, 232, 40], [884, 292, 48], [866, 118, 40], [876, 560, 52], [894, 584, 36], [14, 606, 44], [330, 44, 30], [350, 50, 22], [424, 44, 34]]) zypresse(x, y, h);
saeule(880, 224, 54, 13); s.p('M866 236q10 -8 24 -2l4 10l-26 2Z', M.l, 1.8); saeule(20, 334, 40, 12); saeule(-4, 530, 62, 13);
s.p('M856 596l36 -8l6 12l-36 9Z', M.l, 2); s.l('M866 597l24 -5M868 603l24 -6', M.s, 1.2);
// Zeichen am Aufstieg: Treppe in die Wolken unter dem Berg
for (let i = 0; i < 4; i++) s.p(`M${122 - i * 4} ${646 + i * 11}h${56 + i * 8}l3 8h${-62 - i * 8}Z`, i % 2 ? M.l : M.m, 1.8);
for (const x of [122, 178]) { saeule(x, 638, 26, 9); }
for (const [x, y, w, h] of [[30, 668, 80, 30], [-215, 268, 120, 30], [1140, 232, 130, 30], [-120, 486, 90, 24], [1050, 486, 80, 24], [250, 56, 60, 14], [236, 684, 60, 22], [250, 680, 100, 28], [430, 672, 80, 24], [640, 682, 120, 30], [860, 664, 100, 34], [-120, 650, 110, 36], [1010, 640, 110, 36], [-70, 424, 40, 16], [955, 300, 46, 18], [-58, 64, 60, 22]]) cloud(s, x, y, w, h, 0.98);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${s.toString()}\n</svg>\n`;
fs.writeFileSync(OUT + 'pruefung-der-fuenf-scene.svg', svg);
const obs = HINDERNISSE.flatMap((h) => h.kacheln.map((k) => k.join(',')));
if (new Set(obs).size !== obs.length) throw new Error('Hindernis doppelt');
if (obs.some((k) => PATH.has(k))) throw new Error('Hindernis auf dem Weg: ' + obs.filter((k) => PATH.has(k)));
const info = { wegkacheln: PATH.size, gesperrt: obs.length, freie_bauplaetze: 280 - PATH.size - obs.length };
fs.writeFileSync(OUT + 'hindernisse.json', JSON.stringify({ ...info, gruppen: HINDERNISSE, alle: HINDERNISSE.flatMap((h) => h.kacheln) }));
console.log(info, 'bytes', svg.length);
