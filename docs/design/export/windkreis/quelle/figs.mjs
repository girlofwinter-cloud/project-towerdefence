// Animierte Teile als kleine SVGs (figures/), Positionsliste und motion.json
import fs from 'fs';
import { C, S, tc, rng, f, rr, smooth, blob, poly, star } from './lib.mjs';
import { HALF, distToWeg } from './weg.mjs';
import * as O from './obj.mjs';
const D = new URL('../', import.meta.url).pathname;
fs.mkdirSync(D + 'figures', { recursive: true });
export const FIG = {}; // name -> {box:[x,y,w,h], body}
const fig = (name, bx, fn) => { const s = new S(); fn(s); FIG[name] = { box: bx, body: s.toString() }; fs.writeFileSync(D + `figures/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${bx.join(' ')}" width="${bx[2]}" height="${bx[3]}">\n${s}\n</svg>\n`); };
const FULL = [-340, -10, 1580, 680];
const lenOf = (l) => l.reduce((a, p, i) => i ? a + Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0, 0);
export const at = (l, d) => { for (let i = 1; i < l.length; i++) { const seg = Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); if (d <= seg || i === l.length - 1) { const t = seg ? Math.min(1, d / seg) : 0; return [l[i - 1][0] + (l[i][0] - l[i - 1][0]) * t, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * t, Math.atan2(l[i][1] - l[i - 1][1], l[i][0] - l[i - 1][0]) * 180 / Math.PI]; } d -= seg; } };
const offset = (l, o) => l.map((p, i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1; return [p[0] - dy / n * o, p[1] + dx / n * o]; });
const open = (l) => poly(l, false);
export const PFEILE = { a: [], b: [] };
const trim = (l, d = 24) => { const L = lenOf(l); const o = [at(l, d)]; let s = 0; for (let i = 1; i < l.length; i++) { s += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); if (s > d && s < L - d) o.push(l[i]); } o.push(at(l, L - d)); return o; };
for (const k of ['a', 'b']) {
  // aktive Hälfte: goldene Säume und warmer Schein
  fig(`halb-${k}-aktiv`, FULL, (s) => { for (const h of HALF[k]) { const l = trim(h); s.l(open(l), C.goldL, 30, { op: .2 }); for (const o of [20.5, -20.5]) { const q = open(offset(l, o)); s.l(q, C.mint, 8, { op: .5 }); s.l(q, C.gold, 3.6); s.l(q, C.rune, 1.4); } } });
  // ruhende Hälfte: kühler Schleier nur auf dem Belag, der Weg bleibt erkennbar
  fig(`halb-${k}-ruht`, FULL, (s) => { for (const l of HALF[k]) s.add(`<path d="${open(trim(l, 20))}" fill="none" stroke="#4f7480" stroke-width="30" stroke-linejoin="round" stroke-linecap="butt" opacity="0.26"/>`); const r = rng(k === 'a' ? 5 : 6); for (const l of HALF[k]) { const L = lenOf(l); for (let d = 50; d < L - 30; d += 74) { const [x, y] = at(l, d); const ox = rr(r, -8, 8), oy = rr(r, -7, 7); s.p(`M${f(x + ox)} ${f(y + oy)}q6 -6 12 -2q-4 7 -12 2Z`, C.petM, 1.3); } } });
  // Windfäden: gestrichelte Bahnen in Laufrichtung (dashoffset animiert)
  for (const [n, o, sw, dash, col] of [[1, -9, 3.2, '30 66', C.white], [2, 9, 2.4, '18 54', C.mintL]]) fig(`strom-${k}${n}`, FULL, (s) => { for (const l of HALF[k]) s.l(open(offset(l, o)), col, sw, { op: .95, dash }); });
  // Richtungswinkel auf dem Weg
  for (const l of HALF[k]) { const L = lenOf(l); const n = Math.round((L - 96) / 66); for (let i = 0; i <= n; i++) { const [x, y, a] = at(l, 50 + i * (L - 100) / n); PFEILE[k].push([Math.round(x), Math.round(y), Math.round(a)]); } }
}
fig('pfeil', [-14, -14, 28, 28], (s) => { s.p('M-7 -10L9 0L-7 10L-2 0Z', C.gold, 2.6); s.p('M-4 -5L4 0L-2 0Z', C.rune); });
fig('pfeil-geist', [-14, -14, 28, 28], (s) => { s.p('M-7 -10L9 0L-7 10L-2 0Z', C.mintL, 0, { stroke: C.white, sw: 2.4 }); });
// Weiche an den Gabeln: Pfeil zeigt nach oben (0 Grad)
fig('weiche', [-30, -34, 60, 68], (s) => { s.c(0, 0, 20, C.mint, 0, { op: .34 }); s.c(0, 0, 16, C.petD, 2.4); s.p('M0 -30L17 -9L7 -9L7 14Q0 18 -7 14L-7 -9L-17 -9Z', C.gold, 3); s.p('M0 -25L9 -13L3 -13L3 9L-3 9L-3 -13L-9 -13Z', C.rune); });
// Windrad auf dem Windstein: Anemors Triskele; dreht im Uhrzeigersinn (Wind A) oder dagegen (B)
fig('windrad', [-34, -34, 68, 68], (s) => { s.c(0, 0, 27, C.mint, 0, { op: .2 }); for (let i = 0; i < 3; i++) { const a = i * 2.094; const R = (x, y) => `${f(x * Math.cos(a) - y * Math.sin(a))} ${f(x * Math.sin(a) + y * Math.cos(a))}`; s.p(`M${R(2, -5)}Q${R(8, -30)} ${R(30, -10)}Q${R(20, -18)} ${R(16, -10)}Q${R(12, -2)} ${R(6, 2)}Z`, C.gold, 2.6); s.l(`M${R(7, -18)}Q${R(16, -22)} ${R(24, -14)}`, C.rune, 2); } s.c(0, 0, 7, C.cream, 2.6); s.c(0, 0, 2.6, C.goldD); });
// Wimpel an den sechs Windsteinen (zeigt nach +x, wird gedreht)
fig('wimpel', [-4, -14, 58, 28], (s) => { s.p('M0 -5Q12 -13 24 -5Q36 3 50 -4L42 2L48 8Q36 12 24 5Q12 -2 0 5Z', C.coral, 2.2); s.l('M3 -2Q13 -8 23 -1Q33 5 42 2', C.coralL, 2.4); s.c(0, 0, 3.6, C.gold, 1.8); });
// Windstein-Ladung: 5 Runen übereinander rechts am Stein
export const LADUNG = [[470, 368], [472, 350], [473, 331], [472, 312], [469, 294]];
fig('ladung-an', [-12, -12, 24, 24], (s) => { s.c(0, 0, 9.5, C.gold, 0, { op: .45 }); s.c(0, 0, 6.6, C.goldD, 2); s.l(O.runeD(5, 0, 0, .42), C.rune, 2); });
fig('ladung-aus', [-12, -12, 24, 24], (s) => { s.c(0, 0, 6.6, C.petD, 2); s.c(0, 0, 2, C.petM); });
fig('bereit', [-76, -34, 152, 68], (s) => { s.e(0, 0, 62, 24, 'none', 0, { stroke: C.gold, sw: 8, op: .55 }); s.e(0, 0, 62, 24, 'none', 0, { stroke: C.rune, sw: 3 }); for (const [x, y] of [[-66, -8], [64, -12], [-44, 22], [46, 22]]) star(s, x, y, 7, C.rune); });
// schwebende Wiese (Ursprung: Mitte der Grasfläche)
fig('schwebewiese', [-72, -68, 144, 130], (s) => {
  s.p('M-54 0Q-48 16 -34 20L-28 34L-18 29L-6 47L5 35L13 42L23 24L40 19Q52 10 54 0Z', C.soil, 3);
  s.p('M-48 6Q-40 17 -29 20L-24 28L-17 21L-10 28Q-22 14 -26 6Z', C.soilL); s.p('M21 7Q40 6 50 3Q46 13 35 17L21 23L17 16Z', C.soilD);
  for (const [x, y] of [[-20, 16], [6, 24], [28, 11]]) s.p(blob(x, y, 7, 4, 7, .25, rng(x + 40)), C.petM, 1.8);
  s.l('M-34 19q-8 10 -2 19M-6 45q7 6 2 13M31 22q12 4 9 17', C.trunkD, 2.4);
  s.l('M-44 26Q-20 46 8 56M14 52Q36 44 46 26', C.mintL, 3, { op: .9 }); s.l('M-30 46q20 14 50 8', C.white, 2.4, { op: .8 });
  s.l('M-50 12L-36 24M50 12L38 22', C.sandL, 2.4);
  s.p('M-58 -2Q-60 -20 -30 -24Q-6 -32 26 -26Q58 -20 58 -2Q56 12 36 12Q26 18 14 13Q0 20 -16 13Q-34 18 -44 10Q-58 8 -58 -2Z', C.leafL, 3);
  s.p('M-48 -6Q-46 -18 -20 -20Q8 -26 40 -17Q20 -14 -4 -15Q-30 -14 -48 -6Z', C.leafLL);
  s.p('M-56 4Q-44 8 -36 6Q-30 14 -18 8Q-6 14 6 9Q20 14 30 7Q46 8 56 0Q54 12 36 12Q26 18 14 13Q0 20 -16 13Q-34 18 -44 10Q-54 9 -56 4Z', C.leaf);
  O.windTree(s, -26, -5, .44, 7, 1);
  s.p('M16 -4V-22L27 -31L38 -22V-4Z', C.cream, 2.4); s.p('M12 -21L27 -35L42 -21L38 -19L27 -28L16 -19Z', C.coral, 2); s.p('M23 -4v-9q4 -5 8 0v9Z', '#4a2b20', 1.4);
  for (const [x, y, c] of [[0, -4, C.flower], [7, 4, C.flower2], [-40, 2, C.flower3], [46, -2, C.flower]]) O.flower(s, x, y, c, 1);
  for (const [x, y] of [[-6, 6], [42, 6], [-46, -8]]) O.tuft(s, x, y, .8);
});
// Goblin, der sich ans Halteseil klammert (kleiner Moment)
fig('seilgoblin', [-14, -18, 28, 38], (s) => { s.o2('M0 -18V0', C.sandD, 1.8); s.p('M-7 2Q-8 13 0 14Q8 13 7 2Z', C.trunk, 2.2); s.c(0, -3, 7, '#9ac25a', 2.2); s.p('M-6 -5L-14 -10L-7 0ZM6 -5L14 -10L7 0Z', '#9ac25a', 1.8); s.c(-2.6, -4, 1.4, C.ink); s.c(2.6, -4, 1.4, C.ink); s.c(0, 1, 2, C.ink); s.o2('M-3 13l-4 6M3 13l5 4', C.trunkD, 2); s.o2('M-6 4L0 -12M6 4L1 -10', '#9ac25a', 2.2); });
fig('flugschaf', [-30, -44, 60, 96], (s) => { s.l('M-2 -8Q10 18 -4 30T2 50', C.sandD, 1.6); O.schaf(s, 0, -2, 1, 1, true); });
fig('brocken', [-44, -84, 88, 74], (s) => O.schwebeBrocken(s, 0, 0));
fig('blatt', [-8, -8, 16, 16], (s) => { s.p('M-7 2Q-2 -8 7 -3Q2 7 -7 2Z', C.leafLL, 1.6); s.l('M-6 2L5 -2', C.leafD, 1.2); });
fig('blatt2', [-8, -8, 16, 16], (s) => { s.p('M-6 0Q-1 -8 6 -1Q0 7 -6 0Z', C.gold, 1.6); });
fig('nebel', [-100, -30, 200, 60], (s) => { for (const [x, y, rx, ry, o] of [[0, 0, 92, 20, .18], [-34, -7, 48, 15, .22], [30, 5, 56, 14, .22], [6, -2, 36, 10, .25]]) s.e(x, y, rx, ry, C.white, 0, { op: o }); s.l('M-70 8q20 -8 46 -2t50 -6q10 -2 14 4', C.white, 3, { op: .5 }); });
fig('windschnoerkel', [-44, -22, 88, 44], (s) => { s.l('M-40 6Q-14 -10 12 -4Q34 2 34 -9Q33 -18 24 -13Q20 -8 26 -6', C.white, 3.2, { op: .95 }); s.l('M-30 16Q-10 8 14 12', C.mintL, 2.4, { op: .8 }); });
fig('pfeifenhauch', [-14, -14, 28, 28], (s) => { s.c(0, 0, 7, C.white, 0, { op: .8 }); s.l('M-9 -2q4 -8 12 -5M2 9q9 -2 8 -11', C.mintL, 2.2); });
fig('note', [-10, -14, 20, 28], (s) => { s.o2('M3 6V-10q6 1 6 7', C.rune, 2); s.e(-1, 7, 5, 4, C.rune, 2); });
fig('funke', [-10, -10, 20, 20], (s) => { s.c(0, 0, 7, C.mint, 0, { op: .4 }); star(s, 0, 0, 7, C.rune); });
fig('glimmen', [-20, -20, 40, 40], (s) => { s.c(0, 0, 17, C.mint, 0, { op: .3 }); s.c(0, 0, 10, C.rune, 0, { op: .45 }); });
fig('welle', [-20, -8, 40, 16], (s) => s.l('M-16 0q5 -5 10 0t10 0t10 0', C.white, 2.4));
// Anemor als Wolkengesicht
const face = (s, blow) => {
  const cl = [[-48, 6, 24], [-34, -24, 25], [-4, -36, 28], [28, -28, 25], [48, -2, 24], [34, 26, 22], [-32, 28, 22], [0, 34, 24], [0, 0, 44]];
  for (const [x, y, r] of cl) s.c(x, y, r, C.cloudD, 3);
  for (const [x, y, r] of cl) s.c(x - 2, y - 3, r - 3, C.cloud);
  for (const [x, y] of [[-24, -30], [-4, -38], [18, -34], [34, -20], [-40, -14]]) s.l(`M${x - 10} ${y + 6}q0 -14 12 -12q10 3 6 11q-4 5 -9 1`, C.petL, 3);
  s.o2('M-36 -20Q0 -33 36 -20', C.gold, 4); s.c(0, -28, 6, C.gold, 2.4); s.l('M0 -28q4 -3 2 2q-4 3 -4 -2', C.ink, 1.3);
  for (const d of [-1, 1]) s.p(`M${36 * d} -21q${12 * d} -18 ${28 * d} -17q${-4 * d} 6 ${-9 * d} 7q${4 * d} 2 ${2 * d} 6q${-8 * d} 7 ${-21 * d} 4Z`, C.white, 2);
  if (blow) { s.l('M-24 -8q7 -5 15 -1M9 -9q8 -4 15 1', C.ink, 3); s.l('M-23 1q6 -6 13 0M10 1q6 -6 13 0', C.ink, 3); s.c(-27, 14, 13, '#f7c6ae', 2.2); s.c(25, 14, 13, '#f7c6ae', 2.2); s.e(-2, 19, 6, 7, C.ink); s.e(-2, 19, 3, 4, '#c0644a'); }
  else { s.l('M-25 -12q8 -6 16 -1M9 -13q8 -5 16 1', C.ink, 2.6); s.e(-17, -1, 5, 6, C.white, 2); s.c(-16, 0, 3, '#4f8a54'); s.c(-16, 0, 1.4, C.ink); s.l('M10 0q7 -6 14 0', C.ink, 3); s.p('M-16 13Q0 20 17 12Q12 30 0 30Q-12 29 -16 13Z', '#7a3a2c', 2.6); s.p('M-12 15Q0 20 13 14L11 18Q0 23 -10 19Z', C.white); }
  for (const [x, y] of [[-29, 8], [-23, 6], [-24, 11], [27, 8], [21, 6], [23, 11]]) s.c(x, y, 1.2, '#c0836a');
};
fig('anemor', [-84, -70, 168, 136], (s) => face(s, false));
fig('anemor-pustet', [-84, -70, 168, 136], (s) => face(s, true));
fig('atem', [-150, -30, 160, 60], (s) => { s.l('M0 0Q-40 -14 -74 -2Q-102 8 -112 -6Q-116 -18 -104 -18Q-96 -15 -100 -9', C.white, 6); s.l('M-4 12Q-40 8 -70 20Q-100 30 -136 18', C.white, 4); s.l('M-10 -14Q-46 -28 -90 -24', C.mintL, 3.4); });
export const AMB = { // Positionen der Stimmungsteile
  anemor: [926, 104], windrad: [450, 208], weichen: [[190, 350], [590, 350]], bereit: [450, 392],
  wimpel: [['nw', 222, 137, 225], ['n', 450, 130, 270], ['no', 668, 108, 315], ['so', 678, 480, 45], ['s', 450, 498, 90], ['sw', 260, 486, 135]],
  schwebewiese: [108, 414], seilgoblin: [147, 487], flugschaf: [-6, 92], brocken: [450, 568],
  pfeifen: [[749, 420], [765, 402], [782, 382], [801, 390], [819, 408], [834, 425]],
  nebel: [[-190, 140], [80, 560], [560, 70], [960, 430], [330, 600], [1090, 250]],
  wellen: [[-120, 500], [-240, 545], [-70, 520]], funken: [[450, 230], [250, 140], [650, 108], [250, 484], [650, 478], [450, 500]],
};
export const MOTION = {
  strom: { dauerS: [1.6, 1.3], versatzPx: [96, 72], richtung: 'dashoffset von +Muster nach 0 entspricht Laufrichtung der Pfade', muster: ['30 66', '18 54'] },
  pfeil: { periodeS: 1.5, deckkraft: [0.35, 1], skala: [0.8, 1.12], phaseJePfeilS: 0.12 },
  weiche: { drehungS: 0.55, gradA: [0, 180], gradB: [180, 0], puls: { periodeS: 1.2, skala: [1, 1.09] } },
  windrad: { umdrehungS: 3.2, beimDrehenS: 0.6, richtungA: 'Uhrzeigersinn', richtungB: 'gegen Uhrzeigersinn' },
  wimpel: { flatternS: 0.7, skalaY: [0.7, 1.15], drehwinkel: 'Winkel im Kreis +90 (A) bzw. -90 (B)', wechselS: 0.8 },
  stoss: { dauerS: 1.6, strichPx: '110 90', breite: 9, deckkraft: [0, 0.95, 0], runenNacheinanderS: 0.14 },
  ladung: { dauerS: 12, stufen: 5, platzhalter: true }, bereit: { periodeS: 1.3, skala: [0.9, 1.12], deckkraft: [0.5, 1] },
  ansage: { dauerS: 3, atemS: 0.9, geistPfeilBlinkS: 0.6 },
  blatt: { anzahl: 34, umlaufS: [14, 26], ellipsePx: [[150, 110], [520, 310]], mitte: [450, 368], richtung: 'wie Wind' },
  schnoerkel: { anzahl: 12, umlaufS: [9, 15], mitte: [450, 368], deckkraftMax: 0.7 },
  nebel: { periodeS: 16, wegPx: 90 }, schwebewiese: { periodeS: 4.6, hubPx: 6, neigungGrad: 2 }, brocken: { periodeS: 3.2, hubPx: 5 },
  flugschaf: { periodeS: 6, wegPx: [14, 9] }, seilgoblin: { periodeS: 2.2, pendelGrad: 14 },
  pfeifen: { periodeS: 2.4, steigPx: 46, note: { jede: 2 } }, funken: { periodeS: 2.6 }, wellen: { periodeS: 2.8 }, anemor: { atmenS: 5, hubPx: 4 },
  reducedMotion: 'alles steht; Strom/Pfeile ohne Animation mit voller Deckkraft (Richtung bleibt durch Pfeile, Weichen, Wimpel, Windrad lesbar); Blätter, Nebel, Schnörkel ausgeblendet',
};
fs.writeFileSync(D + 'windkreis-motion.json', JSON.stringify(MOTION, null, 1));
fs.writeFileSync(D + 'windkreis-positions.json', JSON.stringify({ rahmen: 'px, Kachel 40, Feld ab (50,50)', vollbildFiguren: ['halb-a-aktiv', 'halb-a-ruht', 'strom-a1', 'strom-a2', 'halb-b-aktiv', 'halb-b-ruht', 'strom-b1', 'strom-b2'], pfeile: PFEILE, ladung: LADUNG, ...AMB }, null, 1));
