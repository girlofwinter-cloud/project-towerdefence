// Große Elemente mitten im Feld (Mensch 08.12.): Riesen-Lebkuchenhaus, Karussell, Eisbahn, Riesen-Weihnachtsbaum, Kirche,
// Riesen-Schneemann, große Marktstände. Alles Optik; verdeckte Kacheln stehen in COVER (Bericht und Logik).
import { C, INK, f, girlande, tc, pool, halo } from './lib.mjs';
const cane = (S, x, y0, y1, hook = 1) => { // Zuckerstange (Fuß y0, Spitze y1), Haken zur Seite hook
  const d = `M${f(x)} ${f(y0)} V${f(y1 + 6)} Q${f(x)} ${f(y1)} ${f(x + 6 * hook)} ${f(y1)} Q${f(x + 10 * hook)} ${f(y1)} ${f(x + 10 * hook)} ${f(y1 + 5)}`;
  S.path(d, null, { stroke: INK, sw: 7 }); S.path(d, null, { stroke: C.white, sw: 3.6 });
  let s = ''; for (let y = y0 - 4; y > y1 + 4; y -= 8) s += `M${f(x - 3)} ${f(y + 2)} l6 -4`;
  S.path(s, null, { stroke: C.red, sw: 2.2, cap: 'butt' });
};
const star = (S, cx, cy, r, fill = C.gold, sw = 2.4) => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.46 : r; p.push(`${i ? 'L' : 'M'}${f(cx + Math.cos(a) * rr)} ${f(cy + Math.sin(a) * rr)}`); } S.path(p.join('') + 'Z', fill, { sw }); };
const scallops = (x0, x1, y, r) => { let d = `M${f(x0)} ${f(y)}`; const n = Math.max(1, Math.round((x1 - x0) / (2 * r))), w = (x1 - x0) / n; for (let i = 0; i < n; i++) d += `Q${f(x0 + w * (i + 0.5))} ${f(y + r * 1.5)} ${f(x0 + w * (i + 1))} ${f(y)}`; return d; };

// ---------- Riesen-Lebkuchenhaus: Kacheln [2..4] x [3..5] (x 130..250, y 170..290), Tür auf Hindernis [3,5] ----------
export function riesenLebkuchen(S) {
  const cx = 190, by = 288;
  S.shadow(cx + 3, by + 1, 64, 6);
  cane(S, 140, by, 252, 1); cane(S, 240, by, 252, -1);
  S.rect(148, 240, 84, 48, 3, C.ginger, { stroke: INK, sw: 3 });
  S.rect(212, 241, 19, 46, 0, C.gingerD, { op: 0.6, stroke: null });
  S.path(`M150 ${by - 7} Q158 ${by - 1} 166 ${by - 7} Q174 ${by - 1} 182 ${by - 7} Q190 ${by - 1} 198 ${by - 7} Q206 ${by - 1} 214 ${by - 7} Q222 ${by - 1} 230 ${by - 7} L230 ${by - 11} L150 ${by - 11} Z`, C.white, { sw: 2 });
  // Tür (Schokolade, Zuckerguss-Bogen) auf der Hindernis-Kachel
  S.path(`M${cx - 13} ${by} V268 Q${cx - 13} 253 ${cx} 253 Q${cx + 13} 253 ${cx + 13} 268 V${by} Z`, '#6b4524', { sw: 3 });
  S.path(`M${cx - 16} ${by} V268 Q${cx - 16} 249 ${cx} 249 Q${cx + 16} 249 ${cx + 16} 268 V${by}`, null, { stroke: C.white, sw: 3 });
  S.path(`M${cx} 253 V${by}`, null, { stroke: INK, sw: 1.6 }); S.circ(cx + 5, 273, 2, C.gold, { stroke: INK, sw: 1.2 }); S.circ(cx - 5, 273, 2, C.gold, { stroke: INK, sw: 1.2 });
  for (const wx of [163, 217]) { S.circ(wx, 262, 10, C.white, { stroke: INK, sw: 2.6 }); S.circ(wx, 262, 7, C.light, { stroke: INK, sw: 1.6 }); S.path(`M${wx - 7} 262 H${wx + 7} M${wx} 255 V269`, null, { stroke: INK, sw: 1.4 }); S.lights.fenster.push({ x: wx, y: 262, w: 14, h: 14 }); }
  [[153, 246, C.red], [227, 246, C.greenL], [189, 244, C.bulbB]].forEach(([x, y, c]) => S.circ(x, y, 3.4, c, { stroke: INK, sw: 1.4 }));
  // Dach: Schokoladendach mit Bonbon-Schindeln und Zuckerguss
  S.path(`M128 246 L190 177 L252 246 Q190 252 128 246 Z`, '#7a4a28', { sw: 3.2 });
  S.path(`M190 178 L251 245 Q226 249 206 249 Q214 214 190 178 Z`, '#5a3418', { stroke: null, op: 0.7 });
  const rows = [[238, 11], [226, 9], [214, 7], [202, 5], [191, 3]], cols = [C.red, C.white, C.greenL, C.light];
  rows.forEach(([y, n], ri) => { for (let i = 0; i < n; i++) S.circ(190 + (i - (n - 1) / 2) * 11.5, y, 5, cols[(i + ri) % 4], { stroke: INK, sw: 1.5 }); });
  S.path(`M128 246 L190 177 L252 246`, null, { stroke: INK, sw: 8 }); S.path(`M128 246 L190 177 L252 246`, null, { stroke: C.white, sw: 4.6 });
  for (const x of [138, 152, 168, 212, 228, 242]) S.path(`M${x} ${f(246 - (x < 190 ? (x - 128) * 1.11 : (252 - x) * 1.11)) + 2} v7`, null, { stroke: C.white, sw: 3.4 });
  S.circ(190, 183, 7, C.white, { stroke: INK, sw: 2.4 }); S.path('M190 183 m0 -5 a5 5 0 0 1 0 10 M185 183 h10', null, { stroke: C.red, sw: 2 });
  // Schornstein mit Zuckerguss, Rauch
  S.rect(214, 196, 15, 26, 2, C.gingerD, { stroke: INK, sw: 2.6 }); S.ell(221.5, 196, 10, 3.6, C.white, { stroke: INK, sw: 2 });
  S.lights.kamine.push({ x: 221, y: 192 }); S.circ(222, 188, 4, C.white, { op: 0.85 }); S.circ(226, 180, 5, C.white, { op: 0.65 });
  // Lebkuchenmännchen neben der Tür, Gumdrops
  S.path(`M172 ${by - 1} l-3 -12 M178 ${by - 1} l3 -12`, null, { stroke: INK, sw: 6 }); S.path(`M172 ${by - 1} l-3 -12 M178 ${by - 1} l3 -12`, null, { stroke: C.ginger, sw: 3 });
  S.ell(175, by - 17, 8, 9, C.ginger, { stroke: INK, sw: 2 }); S.circ(175, by - 30, 6.4, C.ginger, { stroke: INK, sw: 2 });
  S.path(`M166 ${by - 20} l-7 -4 M184 ${by - 20} l7 -4`, null, { stroke: INK, sw: 5 }); S.path(`M166 ${by - 20} l-7 -4 M184 ${by - 20} l7 -4`, null, { stroke: C.ginger, sw: 2.4 });
  S.circ(173, by - 31, 1, INK); S.circ(177, by - 31, 1, INK); S.path(`M172 ${by - 27.4} Q175 ${by - 25} 178 ${by - 27.4}`, null, { stroke: C.red, sw: 1.4 });
  S.circ(175, by - 19, 1.5, C.red); S.circ(175, by - 14, 1.5, C.greenL);
  [[136, by - 3, C.red], [247, by - 3, C.bulbG], [244, by - 8, C.bulbB], [132, by - 8, C.light]].forEach(([x, y, c]) => S.path(`M${x - 4.5} ${y + 3} Q${x - 4.5} ${y - 5} ${x} ${y - 5} Q${x + 4.5} ${y - 5} ${x + 4.5} ${y + 3} Z`, c, { sw: 1.6 }));
}

// ---------- Karussell: Kacheln [4..6] x [6..8] (x 210..330, y 290..410) ----------
export function karussell(S) {
  const cx = 270, by = 392;
  S.shadow(cx + 4, by + 8, 62, 6);
  S.ell(cx, by, 58, 17, '#7a4d27', { stroke: INK, sw: 3 }); S.ell(cx, by - 4, 54, 14, '#c8a06a', { stroke: INK, sw: 2 });
  S.ell(cx, by - 4, 22, 6, '#a8703a', { stroke: null, op: 0.7 });
  S.rect(cx - 7, 322, 14, 66, 3, '#d8c4a0', { stroke: INK, sw: 2.6 });
  S.path(`M${cx - 6} 326 l12 -5 M${cx - 6} 340 l12 -5 M${cx - 6} 354 l12 -5 M${cx - 6} 368 l12 -5`, null, { stroke: C.red, sw: 3, cap: 'butt' });
  // Pferdchen (vier, hinten zuerst): Stange, Körper, Kopf, Mähne, Beine
  const horse = (x, y, body, mane, flip = 1) => {
    S.path(`M${x} 340 V${y + 10}`, null, { stroke: INK, sw: 5 }); S.path(`M${x} 340 V${y + 10}`, null, { stroke: C.gold, sw: 2.2 });
    S.path(`M${x - 11 * flip} ${y + 11} l-1 ${9} M${x - 4 * flip} ${y + 12} l0 9 M${x + 5 * flip} ${y + 12} l0 9 M${x + 11 * flip} ${y + 10} l2 8`, null, { stroke: INK, sw: 5 });
    S.path(`M${x - 11 * flip} ${y + 11} l-1 ${9} M${x - 4 * flip} ${y + 12} l0 9 M${x + 5 * flip} ${y + 12} l0 9 M${x + 11 * flip} ${y + 10} l2 8`, null, { stroke: body, sw: 2.4 });
    S.ell(x, y + 6, 13, 7.5, body, { stroke: INK, sw: 2.4 });
    S.path(`M${x + 9 * flip} ${y + 3} Q${x + 15 * flip} ${y - 7} ${x + 17 * flip} ${y - 10} Q${x + 22 * flip} ${y - 9} ${x + 22 * flip} ${y - 4} Q${x + 17 * flip} ${y} ${x + 14 * flip} ${y + 6} Z`, body, { sw: 2.2 });
    S.path(`M${x + 8 * flip} ${y + 1} Q${x + 11 * flip} ${y - 8} ${x + 15 * flip} ${y - 11}`, null, { stroke: mane, sw: 3.4 });
    S.circ(x + 18 * flip, y - 6, 1.1, INK); S.path(`M${x - 12 * flip} ${y + 3} q-6 3 -4 9`, null, { stroke: mane, sw: 2.4 });
    S.circ(x + 3 * flip, y + 4, 2, C.red, { stroke: INK, sw: 1 });
  };
  horse(cx - 38, 356, '#ffffff', C.red, 1); horse(cx + 40, 354, C.pink, C.bulbB, -1);
  horse(cx - 14, 366, C.light, C.red, 1); horse(cx + 18, 368, '#bfe6ff', C.bulbG, -1);
  // Dach: gestreifter Kegel mit Wellensaum, Kugel und Fähnchen
  const ax = cx, ay = 300, lx = cx - 60, rx = cx + 60, ey = 336;
  const n = 8;
  for (let i = 0; i < n; i++) { const xa = lx + (rx - lx) * i / n, xb = lx + (rx - lx) * (i + 1) / n; S.path(`M${ax} ${ay} L${f(xa)} ${ey} Q${f((xa + xb) / 2)} ${ey + 11} ${f(xb)} ${ey} Z`, i % 2 ? C.white : C.red, { sw: 2.2 }); }
  S.path(`M${ax} ${ay} L${lx} ${ey} Q${cx} ${ey + 9} ${rx} ${ey} Z`, null, { stroke: INK, sw: 3 });
  S.path(`M${ax} ${ay} L${rx} ${ey} Q${cx + 20} ${ey + 5} ${cx + 8} ${ey + 2}`, null, { stroke: null });
  S.path(`M${ax - 1} ${ay + 1} Q${cx - 26} ${ay + 18} ${cx - 44} ${ay + 28}`, null, { stroke: 'rgba(255,255,255,.35)', sw: 4 });
  S.path(`M${ax} ${ay - 1} V${ay - 12}`, null, { stroke: INK, sw: 3 });
  S.path(`M${ax} ${ay - 12} l16 4 l-16 5 Z`, C.red, { sw: 2.2 }); S.circ(ax, ay, 5, C.gold, { stroke: INK, sw: 2.2 });
  for (let i = 0; i < n; i++) { const bx = lx + (rx - lx) * (i + 0.5) / n, by2 = ey + 9, c = [C.bulbR, C.light, C.bulbG, C.bulbB][i % 4]; S.circ(bx, by2, 10, c, { op: 0.2 }); S.circ(bx, by2, 6, c, { op: 0.28 }); S.circ(bx, by2, 3, c, { stroke: INK, sw: 1.4 }); S.lights.ketten.push({ x: f(bx), y: f(by2), c }); }
  star(S, cx - 52, by + 1, 5, C.light, 1.6); star(S, cx + 50, by + 3, 5, C.light, 1.6);
}

// ---------- Eisbahn: Kacheln [1..4] x [9..10] (x 90..250, y 410..490) ----------
export function eisbahn(S) {
  S.shadow(170, 486, 84, 5);
  S.rect(90, 411, 160, 74, 22, C.snow, { stroke: INK, sw: 3 }); S.rect(92, 447, 156, 36, 20, C.snowD, { op: 0.55, stroke: null });
  S.rect(100, 419, 140, 58, 17, '#8fdcf5', { stroke: INK, sw: 2.4 });
  S.path('M110 428 Q150 420 190 428 M118 470 Q170 478 226 468', null, { stroke: '#dff8ff', sw: 3.2, op: 0.9 });
  S.path('M122 440 q14 -12 30 -2 t28 -4 t30 6 M130 458 q20 8 40 -2 t38 2', null, { stroke: '#ffffff', sw: 1.8, op: 0.9 });
  S.path('M205 426 l10 6 M214 424 l6 10', null, { stroke: '#ffffff', sw: 2.2 });
  for (const x of [104, 134, 166, 198, 230]) cane(S, x, 421, 409, x < 170 ? 1 : -1);
  const skater = (x, y, hat, scarf) => {
    S.ell(x, y + 14, 8, 2.4, 'rgba(20,60,90,.35)');
    S.path(`M${x - 6} ${y + 12} h12 M${x - 7} ${y + 15} h14`, null, { stroke: INK, sw: 2.2 });
    S.ell(x, y + 4, 6.6, 8, scarf, { stroke: INK, sw: 2.2 });
    S.circ(x, y - 8, 5.8, '#ffd9c0', { stroke: INK, sw: 2.2 });
    S.path(`M${x - 6} ${y - 10} Q${x} ${y - 20} ${x + 6} ${y - 10} Z`, hat, { sw: 2 }); S.circ(x + 1, y - 19, 2.2, C.white, { stroke: INK, sw: 1.3 });
    S.path(`M${x - 6} ${y + 1} l-7 -3 M${x + 6} ${y + 1} l8 -5`, null, { stroke: INK, sw: 4 }); S.path(`M${x - 6} ${y + 1} l-7 -3 M${x + 6} ${y + 1} l8 -5`, null, { stroke: scarf, sw: 1.8 });
    S.circ(x - 1.8, y - 8, 0.9, INK); S.circ(x + 1.8, y - 8, 0.9, INK); S.path(`M${x - 2} ${y - 5.2} q2 2 4 0`, null, { stroke: C.red, sw: 1.2 });
  };
  skater(138, 447, C.red, C.bulbG); skater(200, 442, C.blue, C.red);
  [[97, 484, 1], [243, 484, -1]].forEach(([x, y, k]) => { S.ell(x, y - 2, 8, 5, C.snow, { stroke: INK, sw: 1.8 }); });
}

// ---------- Riesen-Weihnachtsbaum: Kacheln [13..15] x [3..7] (x 570..690, y 170..370) ----------
export function riesenBaum(S) {
  const x = 636, y = 361;
  S.shadow(x + 6, y + 1, 58, 6);
  // Geschenke am Fuß
  const box = (bx, by, w, h, c, r) => { S.rect(bx, by, w, h, 2, c, { stroke: INK, sw: 2.4 }); S.rect(bx + w / 2 - 2.2, by, 4.4, h, 0, r); S.rect(bx, by + h / 2 - 2, w, 4, 0, r, { op: 0.0 }); };
  S.rect(x - 8, y - 32, 16, 32, 2, C.trunk, { stroke: INK, sw: 2.8 });
  const tiers = [[338, 54, 70], [304, 47, 66], [268, 39, 62], [234, 31, 58], [200, 22, 52]]; // Basis y, halbe Breite, Höhe
  tiers.forEach(([by, hw, h], i) => {
    const ty = by - h;
    S.path(`M${x} ${ty} Q${f(x - hw * 0.5)} ${f(ty + h * 0.55)} ${x - hw} ${by} Q${x} ${by + 9} ${x + hw} ${by} Q${f(x + hw * 0.5)} ${f(ty + h * 0.55)} ${x} ${ty} Z`, '#3c9a62', { sw: 3.4 });
    S.path(`M${x + 1} ${ty + 3} Q${f(x + hw * 0.45)} ${f(ty + h * 0.55)} ${x + hw - 1.5} ${by - 1} Q${f(x + hw * 0.5)} ${by + 6} ${x + 1} ${by + 7} Z`, '#256f4a', { stroke: null });
    S.path(`M${x - 3} ${ty + 6} Q${f(x - hw * 0.4)} ${f(ty + h * 0.5)} ${x - hw + 6} ${by - 5}`, null, { stroke: '#7ed49a', sw: 3.4, op: 0.8 });
    S.path(`M${x} ${ty - 1} L${f(x - hw * 0.34)} ${f(ty + h * 0.32)} Q${f(x - hw * 0.15)} ${f(ty + h * 0.45)} ${x} ${f(ty + h * 0.28)} Q${f(x + hw * 0.15)} ${f(ty + h * 0.47)} ${f(x + hw * 0.34)} ${f(ty + h * 0.32)} Z`, C.white, { sw: 2.2 });
    // Schneehauben: runde, wulstige Haufen auf der Astkante (Wölbungen oben, Wellen unten), Licht oben links, Schatten unten
    [-1, 1].forEach((sd) => [0.46, 0.63, 0.8, 0.97].forEach((t, j) => {
      const p1x = x + sd * hw * 0.5, p1y = ty + h * 0.55, p2x = x + sd * hw, p2y = by;
      const qx = (1 - t) * (1 - t) * x + 2 * t * (1 - t) * p1x + t * t * p2x, qy = (1 - t) * (1 - t) * ty + 2 * t * (1 - t) * p1y + t * t * p2y;
      const w = 7.5 + 5 * t + (j === 3 ? 2 : 0), hh = 5.2 + 3.2 * t, cx = qx - sd * 1.5, cy = qy - 2.5;
      const P = (dx, dy) => f(cx + dx * w) + ' ' + f(cy + dy * hh);
      S.path(`M${P(-1, 0)} Q${P(-1, -0.8)} ${P(-0.5, -0.85)} Q${P(-0.25, -1.2)} ${P(0, -0.8)} Q${P(0.3, -1.25)} ${P(0.6, -0.7)} Q${P(1, -0.5)} ${P(1, 0)} Q${P(0.7, 0.7)} ${P(0.35, 0.3)} Q${P(0, 0.8)} ${P(-0.35, 0.3)} Q${P(-0.7, 0.7)} ${P(-1, 0)} Z`, '#eef6f2', { sw: 1.8 });
      S.path(`M${P(-0.85, 0.12)} Q${P(-0.7, 0.55)} ${P(-0.35, 0.22)} Q${P(0, 0.62)} ${P(0.35, 0.22)} Q${P(0.7, 0.55)} ${P(0.9, 0.1)} Q${P(0.5, 0.05)} ${P(0, 0.12)} Q${P(-0.5, 0.05)} ${P(-0.85, 0.12)} Z`, '#9fb8ae', { op: 0.6, stroke: null });
      S.ell(f(cx - w * 0.3), f(cy - hh * 0.55), w * 0.3, hh * 0.2, '#ffffff', { op: 0.95, stroke: null });
      S.circ(f(cx + w * 0.3), f(cy - hh * 0.7), hh * 0.2, '#ffffff', { op: 0.8, stroke: null });
    }));
    // Lichterkette in Bögen
    girlande(S, [[x - hw * 0.8, by - 8], [x + hw * 0.8, by - 8]], { sag: 10, gap: 11, r: 2.8 });
  });
  const balls = [[-46, 328, C.red], [40, 322, C.light], [-20, 332, C.bulbB], [18, 334, C.pink], [-38, 296, C.light], [32, 292, C.red], [-6, 300, C.bulbG], [-27, 262, C.red], [22, 258, C.bulbB], [4, 268, C.light], [-16, 232, C.light], [14, 228, C.pink], [-2, 240, C.red], [-6, 204, C.red], [8, 208, C.bulbB], [0, 218, C.light]];
  balls.forEach(([dx, by, c]) => { S.circ(x + dx, by, 5.2, c, { stroke: INK, sw: 1.8 }); S.circ(x + dx - 1.6, by - 1.8, 1.5, C.white, { op: 0.85 }); });
  // Stern mit Strahlenkranz
  S.circ(x, 188, 24, '#ffffff', { op: 0.09 }); S.circ(x, 188, 17, '#fff3b0', { op: 0.16 });
  star(S, x, 189, 15, C.gold, 3);
  S.circ(x, 190, 4, '#fff8d0', { stroke: null });
  // Geschenke
  box(x - 52, y - 15, 22, 15, C.red, C.white); box(x + 32, y - 17, 24, 17, C.blue, C.light); box(x + 12, y - 11, 17, 11, C.greenL, C.white); box(x - 28, y - 10, 15, 10, C.mustard, C.red);
  S.path(`M${x + 44} ${y - 17} c-6 -9 -12 -3 -8 0 M${x + 44} ${y - 17} c6 -9 12 -3 8 0`, null, { stroke: INK, sw: 5 }); S.path(`M${x + 44} ${y - 17} c-6 -9 -12 -3 -8 0 M${x + 44} ${y - 17} c6 -9 12 -3 8 0`, null, { stroke: C.light, sw: 2.2 });
}

// ---------- Riesen-Schneemann: Kacheln [15..17] x [8..10] (x 650..770, y 370..490), Kopf auf Hindernis [16,8] ----------
export function riesenSchneemann(S) {
  const cx = 710;
  S.shadow(cx + 4, 482, 46, 5);
  S.circ(cx, 452, 30, C.white, { stroke: INK, sw: 3.2 });
  S.path(`M${cx + 8} 427 Q${cx + 36} 447 ${cx + 22} 477 Q${cx + 30} 455 ${cx + 8} 427 Z`, C.whiteD, { stroke: null });
  S.circ(cx, 421, 23, C.white, { stroke: INK, sw: 3.2 });
  S.path(`M${cx + 8} 402 Q${cx + 26} 418 ${cx + 15} 441 Q${cx + 20} 421 ${cx + 8} 402 Z`, C.whiteD, { stroke: null });
  S.circ(cx, 392, 17, C.white, { stroke: INK, sw: 3 });
  // Mütze (bleibt in Kachel [16,8]) und Schal
  S.path(`M${cx - 15} 387 Q${cx - 14} 373 ${cx} 372 Q${cx + 14} 373 ${cx + 15} 387 Z`, C.redD, { sw: 2.6 }); S.rect(cx - 17, 384, 34, 7, 3, C.light, { stroke: INK, sw: 2.4 }); S.circ(cx, 371.5, 4, C.white, { stroke: INK, sw: 2 });
  S.path(`M${cx - 15} 405 Q${cx} 412 ${cx + 15} 405 L${cx + 14} 413 Q${cx} 420 ${cx - 14} 413 Z`, C.green, { sw: 2.4 }); S.path(`M${cx - 8} 408 l3 7 M${cx + 1} 410 l3 7 M${cx + 9} 408 l3 7`, null, { stroke: C.red, sw: 2.2 });
  S.path(`M${cx + 6} 413 L${cx + 14} 432 L${cx + 6} 430 Z`, C.green, { sw: 2.2 });
  // Gesicht: Kohle-Augen, Möhrennase, breites Grinsen, Bäckchen
  S.circ(cx - 6, 390, 2.4, INK); S.circ(cx + 6, 390, 2.4, INK); S.circ(cx - 5.4, 389.2, 0.8, C.white); S.circ(cx + 6.6, 389.2, 0.8, C.white);
  S.path(`M${cx - 2} 396 L${cx + 17} 399 L${cx - 2} 402 Z`, '#ff8a2a', { sw: 1.8 });
  [[-9, 401], [-6, 404], [-2, 405.6], [2, 405.6], [6, 404], [9, 401]].forEach(([dx, dy]) => S.circ(cx + dx, dy - 0.5, 1.2, INK));
  S.circ(cx - 11, 397, 2.8, C.pink, { op: 0.7 }); S.circ(cx + 11, 397, 2.8, C.pink, { op: 0.7 });
  [[432, 0], [446, 0], [460, 0]].forEach(([y]) => S.circ(cx, y, 2.6, INK));
  // Arme mit Fäustlingen, eine hält eine Zuckerstange
  S.path(`M${cx - 22} 428 L${cx - 54} 412 M${cx - 42} 418 l-5 -9 M${cx + 22} 430 L${cx + 52} 442`, null, { stroke: INK, sw: 6 }); S.path(`M${cx - 22} 428 L${cx - 54} 412 M${cx - 42} 418 l-5 -9 M${cx + 22} 430 L${cx + 52} 442`, null, { stroke: C.trunk, sw: 2.6 });
  S.circ(cx - 56, 411, 5, C.red, { stroke: INK, sw: 2 }); S.circ(cx + 54, 443, 5, C.red, { stroke: INK, sw: 2 });
  cane(S, cx + 60, 481, 440, -1);
}

// ---------- große Marktstände (k = Größe) ----------
export function bigStall(S, x, y, { w = 76, stripes = [C.red, C.white], body = '#8a5a34', kind = 'wine', mug = true } = {}) {
  const hw = w / 2, aT = y - 66, aB = y - 38;
  S.shadow(x + 5, y + 1, w * 0.66, 5);
  pool(S, x, y + 5, w * 0.95, 9, C.sun, 1.0);
  S.rect(x - hw + 3, aB - 2, 7, y - aB + 2, 1.5, C.wood, { stroke: INK, sw: 2.6 }); S.rect(x + hw - 10, aB - 2, 7, y - aB + 2, 1.5, C.wood, { stroke: INK, sw: 2.6 });
  S.rect(x - hw + 7, y - 40, w - 14, 28, 1, '#3a2a4a', { stroke: null });
  S.rect(x - hw, y - 22, w, 22, 3, body, { stroke: INK, sw: 3 });
  S.path(`M${f(x - hw + 3)} ${f(y - 11)} H${f(x + hw - 3)} M${f(x - hw / 3)} ${f(y - 22)} V${f(y)} M${f(x + hw / 3)} ${f(y - 22)} V${f(y)}`, null, { stroke: 'rgba(43,26,16,.45)', sw: 1.8, cap: 'butt' });
  const gx = [-0.66, -0.3, 0.06, 0.42, 0.78].map((k) => x + k * hw * 0.95);
  if (kind === 'wine') {
    gx.forEach((px, i) => { S.rect(px - 5, y - 38, 10, 14, 2.4, i % 2 ? C.light : '#ffd9c0', { stroke: INK, sw: 2 }); S.rect(px - 3.6, y - 38, 7.2, 4, 1, C.redD, { stroke: null }); S.path(`M${f(px + 5)} ${f(y - 33)} q6 0 6 4.5 t-6 4.5`, null, { stroke: INK, sw: 1.8 }); });
    S.lights.kamine.push({ x: f(x - hw * 0.3), y: f(aT - 8) }); S.lights.kamine.push({ x: f(x + hw * 0.4), y: f(aT - 8) });
    [[-0.3, 0], [0.4, 0]].forEach(([k]) => { S.circ(x + k * hw, aT - 11, 4.4, C.white, { op: 0.9 }); S.circ(x + k * hw + 5, aT - 21, 5.6, C.white, { op: 0.72 }); S.circ(x + k * hw + 1, aT - 33, 6.6, C.whiteD, { op: 0.55 }); });
  } else if (kind === 'ginger') {
    gx.forEach((px, i) => { const cy = y - 33; S.path(`M${f(px)} ${f(cy + 8)} C${f(px - 11)} ${f(cy)} ${f(px - 6)} ${f(cy - 9)} ${f(px)} ${f(cy - 4)} C${f(px + 6)} ${f(cy - 9)} ${f(px + 11)} ${f(cy)} ${f(px)} ${f(cy + 8)} Z`, i % 2 ? C.ginger : C.gingerD, { sw: 2 }); S.path(`M${f(px - 4)} ${f(cy - 1)} Q${f(px)} ${f(cy + 2.5)} ${f(px + 4)} ${f(cy - 1)}`, null, { stroke: C.white, sw: 1.6 }); });
  } else {
    const cs = [C.pink, C.bulbB, C.light, C.pink, C.greenL];
    gx.forEach((px, i) => { S.path(`M${f(px - 5)} ${f(y - 24)} L${f(px + 5)} ${f(y - 24)} L${f(px)} ${f(y - 36)} Z`, '#e8d6b4', { sw: 1.8 }); S.circ(px, y - 40, 7.6, cs[i], { stroke: INK, sw: 2 }); S.circ(px - 2.4, y - 42.5, 2, C.white, { op: 0.8 }); });
  }
  // Zuckerdach (Streifen, Wellensaum, Schneehaube, Lämpchen)
  const n = 8, sw = (w + 12) / n, ax0 = x - hw - 6;
  for (let i = 0; i < n; i++) {
    const xa = ax0 + sw * i, xb = xa + sw, tx0 = x - (hw - 3) + ((xa - ax0) / (w + 12)) * (w - 6), tx1 = x - (hw - 3) + ((xb - ax0) / (w + 12)) * (w - 6);
    S.path(`M${f(tx0)} ${f(aT)} L${f(tx1)} ${f(aT)} L${f(xb)} ${f(aB)} Q${f((xa + xb) / 2)} ${f(aB + 11)} ${f(xa)} ${f(aB)} Z`, stripes[i % 2], { sw: 2.6 });
  }
  S.path(`M${f(x - hw - 6)} ${f(aB)} L${f(x - hw + 3)} ${f(aT)} H${f(x + hw - 3)} L${f(x + hw + 6)} ${f(aB)}`, null, { stroke: INK, sw: 3.4 });
  S.path(`M${f(x - hw + 1)} ${f(aT + 1)} Q${f(x - hw * 0.6)} ${f(aT - 12)} ${f(x - hw * 0.2)} ${f(aT - 4)} Q${f(x + hw * 0.2)} ${f(aT - 13)} ${f(x + hw * 0.6)} ${f(aT - 4)} Q${f(x + hw * 0.85)} ${f(aT - 9)} ${f(x + hw - 1)} ${f(aT + 1)} Q${f(x)} ${f(aT + 8)} ${f(x - hw + 1)} ${f(aT + 1)} Z`, C.snow, { sw: 2.6 });
  for (let i = 0; i < n; i++) { const bx = ax0 + sw * (i + 0.5), by = aB + 5, c = [C.bulbR, C.light, C.bulbG, C.bulbB, C.pink][i % 5]; S.circ(bx, by, 2.8, c, { stroke: INK, sw: 1.4 }); S.lights.ketten.push({ x: f(bx), y: f(by), c }); }
  star(S, x, aT - 8, 5.4, C.gold, 1.8);
}

// ---------- NEU (Grund: Idee "Schlitten gestrandet" braucht ein großes Fahrzeug, das es in V1/V2/Index nicht gibt):
// Weihnachtsmanns Schlitten im Schneehaufen, Kacheln [17..19] x [3..5] plus Geschenkestapel [16,5] (Hindernis) davor ----------
export function schlitten(S) {
  const by = 287;
  S.shadow(800, by + 2, 60, 5);
  S.ell(796, by - 2, 58, 9, C.snow, { stroke: INK, sw: 2.6 }); S.ell(804, by + 1, 46, 4.5, C.snowD, { op: 0.7 });
  const run = 'M744 262 Q735 260 737 270 Q740 284 758 284 L838 284 Q848 283 850 274';
  S.path(run, null, { stroke: INK, sw: 8 }); S.path(run, null, { stroke: '#f4d27a', sw: 4 });
  for (const x of [764, 802, 832]) { S.path(`M${x} 284 V268`, null, { stroke: INK, sw: 5.4 }); S.path(`M${x} 284 V268`, null, { stroke: '#f4d27a', sw: 2.4 }); }
  // Sack (hinter dem Rumpf), Geschenke obenauf
  S.path('M772 244 Q756 214 776 198 Q783 193 790 198 Q812 212 804 244 Z', '#e8c690', { sw: 3 });
  S.path('M790 198 Q812 212 804 244 L792 244 Q798 216 790 198 Z', '#c9a06a', { stroke: null, op: 0.8 });
  S.path('M777 200 Q784 207 792 200', null, { stroke: C.red, sw: 3.4 }); S.circ(784, 205, 3, C.red, { stroke: INK, sw: 1.6 });
  S.rect(808, 214, 26, 26, 2.5, C.teal, { stroke: INK, sw: 2.8 });
  S.rect(819, 214, 4.4, 26, 0, C.white); S.rect(808, 225, 26, 4.4, 0, C.white);
  S.path('M821 214 C811 202 807 212 821 214 C835 202 833 212 821 214 Z', C.white, { sw: 1.8 });
  S.rect(814, 196, 16, 18, 2, C.pink, { stroke: INK, sw: 2.6 }); S.rect(820.4, 196, 3.6, 18, 0, C.light); S.rect(814, 203, 16, 3.6, 0, C.light);
  // Rumpf: roter Schwung, Goldleiste, Lehne
  S.path('M746 240 Q744 263 768 269 L830 269 Q850 267 854 232 Q848 240 836 240 L780 247 Q760 247 746 240 Z', C.red, { sw: 3 });
  S.path('M792 269 L830 269 Q850 267 854 232 Q848 240 836 240 L804 245 Z', C.redD, { stroke: null, op: 0.7 });
  S.path('M746 240 Q760 247 780 247 L836 240 Q848 240 854 232', null, { stroke: INK, sw: 6.4 }); S.path('M746 240 Q760 247 780 247 L836 240 Q848 240 854 232', null, { stroke: '#f4d27a', sw: 3.2 });
  S.path('M854 232 Q866 216 850 208 Q841 204 840 215', null, { stroke: INK, sw: 7 }); S.path('M854 232 Q866 216 850 208 Q841 204 840 215', null, { stroke: C.red, sw: 3.6 });
  S.circ(745, 241, 4.4, '#f4d27a', { stroke: INK, sw: 2 });
  // Glöckchen am Gurt vorn, Geschenk vorn
  S.path('M744 246 Q738 256 742 264', null, { stroke: INK, sw: 2.4 }); S.circ(742, 266, 3.4, '#f4d27a', { stroke: INK, sw: 1.6 }); S.circ(738, 258, 3, '#f4d27a', { stroke: INK, sw: 1.6 });
  S.rect(754, 252, 14, 14, 2, C.pist, { stroke: INK, sw: 2.4 }); S.rect(759.2, 252, 3.6, 14, 0, C.red);
  // Zuckerstange an der Lehne
  S.path('M870 287 V262 Q870 252 862 252', null, { stroke: INK, sw: 7 }); S.path('M870 287 V262 Q870 252 862 252', null, { stroke: C.white, sw: 3.6 });
  let sp = ''; for (let y = 283; y > 258; y -= 8) sp += `M867 ${y + 2} l6 -4`; S.path(sp, null, { stroke: C.red, sw: 2.2, cap: 'butt' });
}

// ---------- NEU (Grund: Zuckerland-Idee, Bäume als Lutscher; kein Lutscher in Index/V1/V2): Lutscher-Baum, Fuß (x, y) ----------
export function lolli(S, x, y, s = 1, [c1, c2] = [C.red, C.white]) {
  S.shadow(x + 2 * s, y + 1, 12 * s, 3 * s);
  S.path(`M${f(x)} ${f(y)} V${f(y - 26 * s)}`, null, { stroke: INK, sw: 6.2 * s }); S.path(`M${f(x)} ${f(y)} V${f(y - 26 * s)}`, null, { stroke: C.white, sw: 3 * s });
  const cy = y - 38 * s, R = 15 * s;
  S.circ(x, cy, R, c2, { stroke: INK, sw: 3 * s });
  let sp = '', a = 0, r = 0.8; sp += `M${f(x)} ${f(cy)}`;
  for (let i = 0; i < 36; i++) { a += 0.62; r += (R - 2.6 * s) / 36 * 1.0; sp += `L${f(x + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}`; }
  S.path(sp, null, { stroke: c1, sw: 3.6 * s });
  S.path(`M${f(x - R * 0.55)} ${f(cy - R * 0.6)} Q${f(x - R * 0.2)} ${f(cy - R * 0.95)} ${f(x + R * 0.3)} ${f(cy - R * 0.8)}`, null, { stroke: '#ffffff', sw: 2 * s, op: 0.9 });
  S.circ(x, cy, R, 'none', { stroke: INK, sw: 3 * s });
  S.path(`M${f(x - 5 * s)} ${f(y - 24 * s)} q5 -5 10 0`, C.red, { sw: 1.6 });
}

// ---------- NEU (Grund: Nacht-Idee braucht eine starke, ruhige Hauptlichtquelle im Feld, die V1/V2/-3 nicht haben):
// Lagerfeuer mit Steinring und zwei Sitzstämmen, Kacheln [14,7] und [15,7] (Fuß y 366, Mitte x 650) ----------
export function lagerfeuer(S, x = 650, y = 360) {
  pool(S, x, y, 100, 36, '#ff9f2e', 1.5); pool(S, x, y - 2, 56, 20, '#ffd166', 1.2);
  S.shadow(x, y + 2, 34, 6);
  // Sitzstämme
  for (const dx of [-36, 36]) { S.rect(x + dx - 12, y - 8, 24, 11, 5, C.wood, { stroke: INK, sw: 2.6 }); S.ell(x + dx + (dx < 0 ? 10 : -10), y - 2.5, 3.4, 4.6, C.woodL, { stroke: INK, sw: 1.6 }); }
  // Steinring
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, sx = x + Math.cos(a) * 25, sy = y - 6 + Math.sin(a) * 8.5; if (Math.sin(a) < 0) S.ell(sx, sy, 5.4, 3.4, '#8a8f8a', { stroke: INK, sw: 1.8 }); }
  // Holz und Flamme
  S.path(`M${x - 18} ${y - 4} L${x + 16} ${y - 14}`, null, { stroke: INK, sw: 8 }); S.path(`M${x - 18} ${y - 4} L${x + 16} ${y - 14}`, null, { stroke: C.wood, sw: 4.4 });
  S.path(`M${x + 18} ${y - 4} L${x - 16} ${y - 14}`, null, { stroke: INK, sw: 8 }); S.path(`M${x + 18} ${y - 4} L${x - 16} ${y - 14}`, null, { stroke: C.woodL, sw: 4.4 });
  S.path(`M${x - 13} ${y - 12} Q${x - 17} ${y - 30} ${x - 4} ${y - 40} Q${x - 6} ${y - 28} ${x + 2} ${y - 34} Q${x + 2} ${y - 46} ${x + 6} ${y - 52} Q${x + 17} ${y - 34} ${x + 14} ${y - 12} Q${x} ${y - 6} ${x - 13} ${y - 12} Z`, '#ff7a1f', { sw: 2.6 });
  S.path(`M${x - 7} ${y - 11} Q${x - 9} ${y - 24} ${x - 1} ${y - 30} Q${x + 1} ${y - 38} ${x + 4} ${y - 40} Q${x + 11} ${y - 26} ${x + 8} ${y - 11} Q${x} ${y - 8} ${x - 7} ${y - 11} Z`, '#ffb02e', { stroke: null });
  S.path(`M${x - 3} ${y - 10} Q${x - 4} ${y - 18} ${x + 1} ${y - 22} Q${x + 5} ${y - 16} ${x + 3} ${y - 10} Z`, '#fff0a0', { stroke: null });
  halo(S, x, y - 24, 44, '#ffb347', 1.3);
  [[-9, -58], [10, -66], [-2, -76]].forEach(([dx, dy], i) => S.circ(x + dx, y + dy, 1.8 - i * 0.2, '#ffe08a'));
  S.lights.feuer = [{ x, y: y - 26 }];
}
