import fs from 'fs';
import { C, S, smooth, blob, rng, rr, f1, tc, T, OX, OY } from './lib.mjs';
import { lines, band, distToPath } from './weg.mjs';
import * as O from './objekte.mjs';
import * as R0 from './rand.mjs';
import { koloss, fusslager } from './koloss.mjs';
import { details, ziege } from './details.mjs';
import { shift } from './shift.mjs';
const OUT = new URL('../', import.meta.url).pathname;
const VB = [-340, -10, 1580, 680];
const J = JSON.parse(fs.readFileSync(new URL('../giants-v1.json', import.meta.url)));
const OBST = J.hindernisse.flatMap((n) => n.kacheln);
const s = new S(); const R = rng(4711);
const NO = { stroke: null, nostroke: true };
const { flat } = O;
const onObst = (x, y, m = 6) => OBST.some(([c, r]) => x > OX + c * T - m && x < OX + c * T + T + m && y > OY + r * T - m && y < OY + r * T + T + m);
const inField = (x, y) => x > OX && x < OX + 800 && y > OY && y < OY + 560;
const far = (x, y, m) => distToPath(x, y) > m;

// ---- 1 Boden: warme Spaetsommerwiese ----
s.rect(-700, -320, 2300, 1320, null, C.ground, NO);
const patch = (cx, cy, rx, ry, col, op) => flat(s, blob(cx, cy, rx, ry, 11, 0.2, R), col, op);
patch(-190, 120, 280, 180, C.meadow, 0.55); patch(-220, 560, 300, 160, C.meadow, 0.62); patch(1110, 560, 280, 180, C.meadow, 0.6); patch(1130, 80, 250, 150, C.meadow, 0.5);
patch(120, 80, 190, 110, C.meadowL, 0.5); patch(330, 220, 170, 110, C.groundL, 0.55); patch(720, 130, 210, 120, C.groundL, 0.6); patch(620, 470, 230, 130, C.meadowL, 0.45);
patch(260, 560, 220, 90, C.meadow, 0.4); patch(780, 560, 190, 100, C.meadow, 0.45); patch(470, 640, 380, 70, C.meadowL, 0.5); patch(470, 20, 400, 56, C.meadow, 0.45);
patch(640, 250, 150, 110, C.groundLL, 0.45); patch(190, 180, 110, 80, C.groundLL, 0.45); patch(560, 500, 100, 70, C.groundD, 0.28); patch(350, 470, 130, 70, C.groundD, 0.22);
// Spaete Sonne oben rechts (flache Stufen, nur im Rand) und kurze Lichtstreifen
for (const [r, o] of [[300, 0.12], [215, 0.16], [140, 0.22]]) s.circ(1215, -40, r, '#ffc456', { op: o });
s.circ(1215, -40, 72, '#ffe08a', NO); s.circ(1215, -40, 50, '#fff0b8', NO);
// Hangkanten / Terrassen aus Marmor (flach) im Rand
for (const [x0, y0, x1, y1, b] of [[-340, 232, -200, 214, -14], [-340, 500 - 26, -180, 460, 10], [1100, 260, 1240, 232, -12], [1080, 520, 1240, 500, 14], [-200, 36, -40, 22, -8]]) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + b;
  flat(s, `M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}L${x1 - 8} ${y1 + 14}Q${cx} ${cy + 16} ${x0 - 8} ${y0 + 14}Z`, C.shade, 0.22);
  s.line(`M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`, C.groundLL, 4); s.line(`M${x0} ${y0 - 2}Q${cx} ${cy - 2} ${x1} ${y1 - 2}`, C.groundD, 1.8);
}
// Mosaikreste (flach, bebaubar): Ringe aus Steinchen
function mosaik(cx, cy, w, h, seed) {
  const q = rng(seed); const g = 6.2;
  const x0 = cx - w / 2, y0 = cy - h / 2, nx = Math.round(w / g), ny = Math.round(h / g);
  flat(s, blob(cx, cy, w * 0.62, h * 0.66, 12, 0.12, q), C.groundD, 0.3);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const u = (i + 0.5) / nx * 2 - 1, v = (j + 0.5) / ny * 2 - 1;
    if (Math.hypot(u, v) > 1.18 + q() * 0.14 || q() < 0.06) continue; // abgebrochene Ecken und Luecken
    const rand = i === 1 || j === 1 || i === nx - 2 || j === ny - 2, aussen = i === 0 || j === 0 || i === nx - 1 || j === ny - 1;
    const d = Math.abs(u) * w / h + Math.abs(v);
    const col = aussen ? '#efe0bb' : rand ? ((i + j) % 2 ? '#9b5445' : '#b86a4c') : d < 0.62 ? '#4d8b80' : '#efe0bb';
    s.rect(x0 + i * g + 0.6, y0 + j * g + 0.6, g - 1.2, g - 1.2, 1, col, { op: 0.62 });
  }
  s.path(O.bolt(cx, cy, h / 40), '#f2c14e', { stroke: C.mLine, sw: 1.2, op: 0.6 });
}
mosaik(270, 250, 66, 46, 5); mosaik(690, 470, 74, 50, 8); mosaik(470, 396, 92, 60, 27); mosaik(330, 566, 50, 36, 21);
// Gras, Blumen, Kiesel (Feld + Rand)
for (let i = 0; i < 520; i++) {
  const x = rr(R, -335, 1235), y = rr(R, -2, 662);
  if (!far(x, y, 30) || (inField(x, y) && onObst(x, y, 8))) continue;
  const k = R();
  if (k < 0.55) O.tuft(s, x, y, R() < 0.5 ? C.meadowD : '#a9812f', inField(x, y) ? 0.75 : 1.1);
  else if (k < 0.72) { const col = R() < 0.5 ? '#f6f0d2' : R() < 0.5 ? '#d9624c' : '#8f70b0'; for (let j = 0; j < 4; j++) s.circ(x + (j % 2) * 6 - 3 + j, y - (j % 3) * 3, 1.9, col, NO); }
  else if (k < 0.86) s.ell(x, y, rr(R, 2.4, 4), rr(R, 1.6, 2.6), C.mD, { stroke: C.ink, sw: 1.1, op: 0.85 });
  else s.line(`M${f1(x)} ${f1(y)}q5 -2 ${f1(rr(R, 9, 16))} 0`, R() < 0.5 ? C.groundD : C.groundLL, 1.8, { op: 0.8 });
}
// ---- 2 Weg: alte Pflasterstrasse, weiche wellige Raender, keine Mittellinie ----
// Kurze Fuellstuecke an den beiden Gabelungen, damit die Kehlen weich bleiben
const knoten = [350, 590].map((x) => Array.from({ length: 13 }, (_, i) => [x, 286 + i * 4]));
const layer = (half, amp, col, seed, op = 1) => [...lines, ...knoten].forEach((cl) => flat(s, band(cl, half, amp, seed), col, op));
layer(22, 2.8, '#c8a352', 1); layer(20, 2.4, C.pathGroove, 1); layer(17.4, 2.2, C.pathEdge, 1); layer(14.6, 2.6, C.pathEarth, 3); layer(9, 3.6, C.pathMid, 7);
// Steinplatten: unregelmaessig, einzeln, mit Luecken
const slab = (x, y, w, h, col, op) => { const q = []; const n = 6; for (let j = 0; j < n; j++) { const a = j / n * 6.283 + R() * 0.4; q.push([x + Math.cos(a) * w * (0.8 + R() * 0.35), y + Math.sin(a) * h * (0.8 + R() * 0.35)]); } s.path('M' + q.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z', col, { stroke: C.pathGroove, sw: 1.3, op }); };
const placed = [];
lines.forEach((cl) => { for (let i = 6; i < cl.length - 6; i += 3) {
  const a = cl[i - 1], b = cl[i + 1], p = cl[i]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
  if (R() < 0.35) continue; const off = rr(R, -11, 11); const x = p[0] + nx * off, y = p[1] + ny * off;
  if (placed.some(([u, v]) => Math.hypot(u - x, v - y) < 10.5)) continue; placed.push([x, y]);
  slab(x, y, rr(R, 3.6, 6.4), rr(R, 2.8, 4.8), R() < 0.5 ? C.flag : C.flagL, R() < 0.5 ? 0.85 : 0.6);
} });
// Kiesel und Grashalme am Rand, Karrenspuren als kurze Flecken
lines.forEach((cl) => { for (let i = 3; i < cl.length - 3; i += 4) { const p = cl[i], a = cl[i - 1], b = cl[i + 1]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L; const sg = R() < 0.5 ? 1 : -1; const x = p[0] + nx * 21 * sg, y = p[1] + ny * 21 * sg; if (!far(x, y, 19)) continue; if (R() < 0.45) O.tuft(s, x, y + 3, C.meadowD, 0.6); else if (R() < 0.5) s.ell(x, y, rr(R, 2, 3.4), rr(R, 1.4, 2.2), C.mD, { stroke: C.ink, sw: 1 }); } });
// ---- 3 Rand: Haine hinten, Rumpf, Arm, Tempel ----
R0.tempel(s); R0.brunnen(s); shift(s, 24, 0, () => R0.bogen(s)); R0.hain(s); // Bogen und Schwert stehen nebeneinander, ohne sich zu schneiden
// linker Rand: Felsgruppe, Saeulenreste, Oliven und Zypressen statt Rumpf und Arm
for (const [x, y, k] of [[-292, 196, 0.95], [-258, 214, 0.75], [-318, 420, 1.05]]) O.zypresse(s, x, y, k);
for (const [x, y, k] of [[-196, 356, 3.4], [-160, 368, 2.1], [-226, 372, 1.5], [8, 432, 1.6]]) O.stein(s, x, y, k);
O.olive(s, -120, 190, 1.35); O.olive(s, -262, 326, 1.1);
O.saeuleSteht(s, -132, 448, 92, 24, true); O.saeuleSteht(s, -90, 452, 52, 24, true);
shift(s, -580, 190, () => O.saeuleLiegt(s));
for (const [x, y, k] of [[-200, 130, 1.2], [-40, 440, 1.1], [-270, 450, 0.9]]) O.busch(s, x, y, k);

// Wegpfosten: Eingaenge rot, Ausgaenge blau
for (const x of [[234, 40]]) O.pfosten(s, x[0], x[1] + 4, C.red);
for (const y of [486, 554]) O.pfosten(s, 34, y, C.red);
for (const y of [246, 320]) O.pfosten(s, 868, y, '#3f78a8');
for (const x of [726, 814]) O.pfosten(s, x, 646, '#3f78a8');
// ---- 4 Hindernisse, von hinten nach vorn ----
O.treppe(s); O.olive(s, 652, 246, 1.0);
O.olive(s, 494, 524, 1.0); O.kelch(s);
shift(s, 40, 480, () => O.saeuleLiegt(s)); // liegende Saeule: Kacheln (9..12, 12..13)
koloss(s); O.pfosten(s, 158, 44, C.red); fusslager(s); // linker Eingangspfosten steht vor dem Bein
details(s);
// Brief-Wunder und Relikte: Steinkopf mit Licht, Donnerschild im Feld, Riesenschwert im rechten Rand
O.kopf(s); O.schild(s); shift(s, 46, 0, () => O.schwert(s));
// Lagerleben an der liegenden Saeule, Ziegen im Rand, Blumen (flach, bebaubar)
O.zelt(s, 566, 606, 30, 22, C.cream, C.red); O.reisender(s, 548, 608, '#3f78a8'); O.amphore(s, 404, 606, 0.5);
ziege(s, 118, 644); ziege(s, 156, 652, -1); ziege(s, 912, 300, -1); ziege(s, -196, 470);
for (const [cx, cy] of [[196, 452], [262, 118], [660, 118], [742, 402], [342, 640], [640, 636], [-120, 232]]) for (let j = 0; j < 7; j++) { const x = cx + rr(R, -18, 18), y = cy + rr(R, -9, 9), col = ['#f6f0d2', '#d9624c', '#8f70b0'][j % 3]; for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) s.circ(x + dx, y + dy, 1.9, col, NO); s.circ(x, y, 1.2, C.goldL, NO); }
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(' ')}" width="${VB[2]}" height="${VB[3]}">\n${s}\n</svg>\n`;
fs.writeFileSync(OUT + 'strasse-der-riesen-scene.svg', SCENE);
console.log('scene', SCENE.length, 'Elemente', (SCENE.match(/<(path|circle|ellipse|rect)/g) || []).length);

// ---- Figuren (Ursprung = Fuss/Anker) ----
const fig = (name, vb, body) => fs.writeFileSync(`${OUT}figures/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${vb.split(' ')[2]}" height="${vb.split(' ')[3]}">\n${body}\n</svg>\n`);
const F = (name, vb, fn) => { const f = new S(); fn(f); fig(name, vb, f.toString()); };
F('feuer-flamme', '-24 -52 48 56', (f) => { f.path('M-13 -2Q-17 -20 -4 -30Q-6 -18 2 -24Q2 -36 6 -42Q17 -24 14 -2Q0 4 -13 -2Z', C.flame, { sw: 2.6 }); flat(f, 'M-7 -1Q-9 -14 -1 -20Q1 -28 4 -30Q11 -16 8 -1Q0 2 -7 -1Z', C.flameM); flat(f, 'M-3 0Q-4 -8 1 -12Q5 -6 3 0Z', C.flameC); });
F('wimpel', '-6 -30 32 34', (f) => { f.line('M0 0L0 -22', C.ink, 3.4); f.line('M0 0L0 -22', C.woodD, 1.6); f.path('M0 -22Q10 -26 18 -22Q10 -20 18 -14Q8 -18 0 -14Z', C.tent, { sw: 2 }); });
F('kopf-glut', '-22 -22 44 44', (f) => { f.circ(0, 0, 18, C.glow, { ...NO, op: 0.14 }); f.circ(0, 0, 10, C.glow, { ...NO, op: 0.2 }); f.circ(0, 0, 5, C.glowL, { ...NO, op: 0.45 }); });
F('rauch-puff', '-14 -14 28 28', (f) => { for (const [x, y, r] of [[0, 0, 8], [7, -3, 6], [-6, -4, 5.5]]) f.circ(x, y, r, '#fbf3e0', { stroke: '#b49b7c', sw: 1.2 }); });
F('funke', '-14 -14 28 28', (f) => { f.path('M2 -11L-5 1L0 1L-3 11L7 -3L1 -3Z', '#fff6b0', { stroke: '#e8952b', sw: 1.6 }); f.line('M-10 -6l4 3M9 5l-4 -2M-9 7l4 -3', '#ffe27a', 2); });
F('vogel', '-14 -10 28 18', (f) => { f.path('M-11 -4Q-5 -8 0 0Q5 -8 11 -4Q5 -4 1 4Q-4 -4 -11 -4Z', '#5a3f4a', { sw: 1.8 }); });
F('zypresse', '-24 -84 48 90', (f) => O.zypresse(f, 0, 0, 1.15));

const positions = {
  _info: 'Rahmen-px (Kachel 40, Feld ab 50,50). Ursprung der Figur = Fuss/Anker. 5. Wert phase_s versetzt die Animation. Klassen siehe strasse-der-riesen-motion.json.',
  feuer: [['feuer-flamme', -93, 282, 'flackern', 0, 0.4], ['feuer-flamme', 70, 276, 'flackern', 0.2, 0.22], ['feuer-flamme', 462, 276, 'flackern', 0.35, 0.22]],
  wimpel: [['wimpel', -68, 264, 'wimpel', 0], ['wimpel', 558, 265, 'wimpel', 0.6], ['wimpel', 556, 96, 'wimpel', 0.3], ['wimpel', 566, 584, 'wimpel', 0.9]],
  kopfglut: (() => { const H = O.H(19, -5), M = O.H(2, 36); return [['kopf-glut', +f1(H[0]), +f1(H[1]), 'glut', 0, 1], ['kopf-glut', +f1(M[0]), +f1(M[1] + 3), 'glut', 0.9, 1.35]]; })(),
  rauch: [0, 1.4, 2.8].map((d) => ['rauch-puff', 64, 310, 'rauch', d]),
  voegel: [['vogel', 636, 58, 'kreisen', 0], ['vogel', 636, 58, 'kreisen', 2.6], ['vogel', 978, 60, 'kreisen', 4.1]],
  zypressen: [[-214, 250, 0], [1106, 262, 1.2], [-44, 662, 2.1], [942, 660, 0.7], [1214, 650, 1.6]].map(([x, y, d]) => ['zypresse', x, y, 'wiegen', d]),
};
fs.writeFileSync(OUT + 'strasse-der-riesen-positions.json', JSON.stringify(positions, null, 1));
