import fs from 'fs';
import { C, S, smooth, blob, rng, rr, f1, T, OX, OY, star4 } from './lib.mjs';
import { lines, band, distToPath, normals } from './weg.mjs';
import * as B from './teile.mjs';
import { riesinOben, riesinObenArme, riesinUnten } from './riesen.mjs';
import { KACHELN } from './kacheln.mjs';

export const VB = [-340, -10, 1580, 680];
const OUT = new URL('../', import.meta.url).pathname;
const s = new S(), R = rng(1207);
const NO = { nostroke: true };
const flat = (d, c, op) => s.flat(d, c, op);

// Pfad um dx verschieben (nur absolute M L Q C H V; relative Befehle bleiben relativ)
function moveD(d, dx) {
  return d.replace(/([MLQCHV])([^A-Za-z]*)/g, (m, c, args) => { if (c === 'V') return m; const n = args.trim().split(/[\s,]+/).filter(Boolean).map(Number); return c + n.map((v, i) => f1(c === 'H' || i % 2 === 0 ? v + dx : v)).join(' '); });
}
// ---- 1 Lagune ----
s.rect(-700, -320, 2300, 1320, C.sea);
// Tiefen und Untiefen
for (const [x, y, rx, ry, c, op] of [[-230, 90, 190, 90, C.seaD, 0.85], [-210, 520, 210, 100, C.seaD, 0.85], [1130, 100, 190, 100, C.seaD, 0.85], [1110, 540, 210, 100, C.seaD, 0.85], [-300, 300, 90, 120, C.seaD, 0.6], [1200, 360, 90, 130, C.seaD, 0.6], [250, -10, 160, 40, C.seaD, 0.7], [720, 660, 190, 40, C.seaD, 0.7], [-260, 70, 90, 50, C.seaDD, 0.6], [1150, 560, 110, 55, C.seaDD, 0.6]]) flat(blob(x, y, rx, ry, 12, 0.18, R), c, op);
// Versunkene Hallen unter Wasser: Säulentrommeln, Mosaikringe, Treppen (blass)
const geist = (d) => { flat(d, C.seaLL, 0.22); s.line(d, C.seaLL, 2, 0.45); };
for (const [x, y, r] of [[-236, 150, 30], [-120, 470, 24], [1086, 430, 34], [1188, 200, 22], [260, 648, 18], [680, 2, 18]]) { geist(blob(x, y, r, r * 0.6, 12, 0.03, R)); s.line(blob(x, y, r * 0.6, r * 0.34, 12, 0.02, R), C.seaLL, 2, 0.4); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; s.line(`M${f1(x + Math.cos(a) * r * 0.62)} ${f1(y + Math.sin(a) * r * 0.36)}L${f1(x + Math.cos(a) * r * 0.95)} ${f1(y + Math.sin(a) * r * 0.57)}`, C.seaLL, 1.6, 0.35); } }
for (const [x, y, a] of [[-160, 210, 1], [1010, 610, -1], [-290, 590, 1], [1130, 270, -1]]) { geist(`M${x - 52} ${y}L${x + 46} ${y - 16 * a}L${x + 52} ${y - 16 * a + 18}L${x - 46} ${y + 18}Z`); for (let i = 1; i < 5; i++) s.line(`M${x - 52 + i * 20} ${y - i * 3.2 * a}l6 18`, C.seaLL, 1.6, 0.4); }
// Wellenstriche
for (let i = 0; i < 190; i++) { const x = rr(R, -335, 1235), y = rr(R, -4, 664), w = rr(R, 9, 22); s.line(`M${f1(x)} ${f1(y)}q${f1(w / 2)} ${f1(-w * 0.18)} ${f1(w)} 0`, R() < 0.6 ? C.seaL : C.seaLL, rr(R, 1.6, 2.8), rr(R, 0.55, 0.9)); }

// ---- 2 Götterfiguren (vor der Terrasse, die Kante deckt ihren Fuß) ----
const gischt = (x, y, w, sc = 1) => { flat(blob(x, y, w / 2, 9 * sc, 14, 0.22, R), C.seaLL, 0.9); s.line(`M${x - w / 2 - 12} ${y + 8}q20 6 40 1M${x + w / 2 - 24} ${y + 8}q18 5 36 0`, C.foam, 3, 0.95); };
riesinOben(s);
for (const x of [334, 606]) gischt(x, 46, 56);

// ---- 3 Tempelterrasse (Insel) mit Stegdämmen ----
const corner = [[176, 44], [300, 42], [420, 44], [520, 43], [620, 42], [726, 45], [732, 100], [729, 168], [790, 174], [856, 168], [930, 166], [1000, 172], [1014, 240], [1010, 300], [1016, 380], [1002, 486], [930, 492], [854, 488], [790, 492], [732, 494], [728, 550], [724, 616], [620, 619], [520, 617], [420, 619], [300, 618], [174, 616], [171, 572], [129, 569], [127, 528], [90, 525], [44, 522], [38, 450], [42, 400], [36, 310], [42, 220], [44, 136], [100, 133], [130, 134], [132, 92], [173, 89]];
const coast = []; for (let i = 0; i < corner.length; i++) { const [x0, y0] = corner[i], [x1, y1] = corner[(i + 1) % corner.length]; const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 26)); for (let k = 0; k < n; k++) coast.push([x0 + (x1 - x0) * k / n + rr(R, -1.8, 1.8), y0 + (y1 - y0) * k / n + rr(R, -1.8, 1.8)]); }
const inPoly = (pts, x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
{ // Prüfung: jede bebaubare Kachel ist Land, jede Wasserkachel ist Wasser
  const key = new Set([...KACHELN.water].map(String)), falsch = [];
  for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) { const inPool = c >= 6 && c < 12 && r >= 6 && r < 8; const land = inPoly(corner, 70 + c * 40, 70 + r * 40) && !inPool; if (land === key.has(`${c},${r}`)) falsch.push([c, r].join(',')); }
  if (falsch.length) console.log('Land/Wasser falsch:', falsch.join(' '));
}
const shift = (pts, dx, dy) => pts.map(([x, y]) => [x + dx, y + dy]);
s.path(smooth(shift(coast, -9, 17)), C.shade, { nostroke: true, op: 0.32 });
s.path(smooth(shift(coast, 0, 11)), C.mS, { sw: 3 });
s.line(smooth(shift(coast, 0, 19)), C.foam, 3, 0.85);
// Stegdämme über das Wasser (links herein, rechts hinaus)
for (const [x0, x1, y] of [[-352, 46, 310], [1004, 1252, 310]]) {
  const cl = []; for (let x = x0; x <= x1 + 0.1; x += 12) cl.push([x, y]);
  flat(band(cl, 35, 3, 5, 14), C.shade, 0.34);
  s.path(band(cl, 32, 2, 5, 10), C.mS, { sw: 3 });
  s.path(band(cl, 32, 2, 5), C.m, { sw: 3 });
  for (let x = x0 + 30; x < x1; x += 46) { s.line(`M${x} ${y + 33}v9`, C.ink, 2.4); for (const sg of [-1, 1]) s.line(`M${x + sg * 3} ${y + sg * 22}l${sg * 2} ${sg * 9}`, C.mLine, 1.8); }
  s.line(`M${x0} ${y + 46}L${x1} ${y + 46}`, C.foam, 2.4, 0.7);
}
s.path(smooth(coast), C.m, { sw: 3.2 });
const inner = coast.map(([x, y]) => { const dx = 450 - x, dy = 330 - y; return [x + Math.sign(dx) * Math.min(10, Math.abs(dx)), y + Math.sign(dy) * Math.min(10, Math.abs(dy))]; });
s.path(smooth(inner), C.ground, { sw: 2.4 });
// Fugen im Steinrand
for (let i = 0; i < coast.length; i += 2) { const a = coast[i], b = inner[i]; s.line(`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`, C.mLine, 1.6, 0.8); }

// ---- 4 Boden: heller Hain auf alten Platten (alles flach und bebaubar) ----
const patch = (x, y, rx, ry, c, op) => flat(blob(x, y, rx, ry, 11, 0.2, R), c, op);
for (const [x, y, rx, ry, c, op] of [[120, 210, 66, 56, C.groundL, 0.8], [260, 110, 96, 44, C.groundL, 0.75], [620, 120, 90, 50, C.groundLL, 0.6], [350, 230, 80, 44, C.groundD, 0.3], [590, 250, 70, 60, C.groundL, 0.8], [672, 446, 66, 40, C.groundL, 0.75], [120, 440, 62, 62, C.groundLL, 0.55], [260, 450, 100, 40, C.groundD, 0.28], [590, 500, 100, 44, C.groundL, 0.7], [380, 420, 66, 34, C.groundLL, 0.5], [700, 130, 26, 60, C.groundD, 0.25], [930, 326, 66, 128, C.groundL, 0.7], [470, 220, 90, 40, C.groundL, 0.55]]) patch(x, y, rx, ry, c, op);
// Reste des Marmorbodens: unregelmäßige Plattengruppen
function platten(cx, cy, n, seed) {
  const q = rng(seed);
  for (let i = 0; i < n; i++) { const x = cx + ((i % 3) - 1) * 21 + rr(q, -3, 3), y = cy + (Math.floor(i / 3) - 0.5) * 17 + rr(q, -3, 3); if (q() < 0.18) continue; const w = rr(q, 8, 10.5), h = rr(q, 6, 8); s.poly([[x - w, y - h + rr(q, -2, 2)], [x + w + rr(q, -2, 2), y - h], [x + w, y + h + rr(q, -2, 1)], [x - w + rr(q, -1, 2), y + h]], q() < 0.5 ? C.m : C.mL, { stroke: '#8a8a52', sw: 1.3, op: 0.72 }); }
}
for (const [x, y, n, sd] of [[130, 190, 6, 3], [350, 120, 6, 4], [610, 190, 5, 5], [130, 420, 6, 6], [350, 440, 5, 7], [610, 460, 6, 8], [240, 560, 6, 9], [660, 580, 5, 10], [260, 250, 5, 11], [560, 330, 6, 12], [960, 330, 6, 13], [240, 340, 5, 14]]) platten(x, y, n, sd);
// Mosaike (flach)
function mosaik(cx, cy, r, c1) {
  flat(blob(cx, cy, r * 1.15, r * 0.82, 14, 0.04, R), C.mL, 0.75);
  s.line(blob(cx, cy, r, r * 0.7, 14, 0.02, R), c1, 3, 0.75);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; flat(`M${f1(cx)} ${f1(cy)}L${f1(cx + Math.cos(a - 0.2) * r * 0.62)} ${f1(cy + Math.sin(a - 0.2) * r * 0.44)}L${f1(cx + Math.cos(a) * r * 0.8)} ${f1(cy + Math.sin(a) * r * 0.57)}L${f1(cx + Math.cos(a + 0.2) * r * 0.62)} ${f1(cy + Math.sin(a + 0.2) * r * 0.44)}Z`, i % 2 ? c1 : '#2f9c98', 0.6); }
  s.circ(cx, cy, r * 0.16, C.gold, { stroke: C.mLine, sw: 1.2 });
}
mosaik(230, 210, 26, '#c8901f'); mosaik(722, 252, 24, '#c8901f'); mosaik(230, 450, 26, '#b4553a'); mosaik(722, 452, 24, '#b4553a');

// ---- 5 Rinnen von den Schalen zum Steg (flach, bebaubar) ----
function rinne(y0, y1, col, colL) {
  const d = `M470 ${y0}C462 ${y0 + (y1 - y0) * 0.33} 478 ${y0 + (y1 - y0) * 0.66} 470 ${y1}`;
  s.line(d, C.mLine, 21); s.line(d, col, 17); s.line(d, C.m, 11); s.line(d, '#4cc6c0', 7.5); s.line(d, C.foam, 1.8, 0.8);
  // Richtungspfeile (Winkel), Form nach Schale
  const dir = Math.sign(y1 - y0);
  for (const k of [0.36, 0.64]) { const y = y0 + (y1 - y0) * k; s.line(`M460 ${f1(y - dir * 6)}L470 ${f1(y + dir * 3)}L480 ${f1(y - dir * 6)}`, C.ink, 6); s.line(`M460 ${f1(y - dir * 6)}L470 ${f1(y + dir * 3)}L480 ${f1(y - dir * 6)}`, colL, 3); }
}
rinne(122, 214, C.gold, C.goldL);
rinne(528, 446, C.coral, C.coralL);

// ---- 6 Becken mit Spiegelwasser (Kacheln 6..11 x 6..7) und Eckbecken-Ufer ----
const pool = [[292, 296], [350, 291], [410, 294], [470, 290], [530, 293], [584, 291], [530 + 0, 0]].slice(0, 0);
const pd = 'M296 304Q294 292 310 292Q370 288 410 293Q470 288 510 292Q532 292 529 308Q534 330 529 354Q532 370 514 368Q460 373 410 368Q350 373 308 368Q292 368 295 352Q290 330 296 304Z';
s.line(pd, C.mLine, 17); s.line(pd, C.mL, 12);
for (let i = 0; i < 16; i++) { const x = 302 + i * 15; s.line(`M${x} 284.5v11M${x + 6} 364.5v11`, C.mLine, 1.4, 0.8); }
s.path(pd, C.seaD, { sw: 2.6 });
flat('M302 300Q380 296 440 298Q500 295 522 300Q524 318 522 326Q460 312 390 318Q330 322 301 332Q299 312 302 300Z', C.seaDD, 0.55);
flat('M303 356Q360 348 420 356Q480 362 523 350L522 361Q470 366 420 362Q350 367 303 362Z', C.seaL, 0.7);
// Gold-Eckknöpfe
for (const [x, y] of [[297, 294], [528, 294], [297, 367], [528, 367]]) { s.circ(x, y, 6.5, C.gold, { stroke: C.ink, sw: 2 }); s.circ(x - 1.5, y - 1.5, 2, C.goldL); }
// Ufer der Eckbecken: Seerosen und Stufen ins Wasser
for (const [x, y, k, b] of [[88, 80, 1.1, 1], [134, 108, 0.8, 0], [78, 568, 1.0, 0], [112, 592, 0.8, 1], [796, 96, 1.1, 0], [820, 134, 0.8, 1], [790, 556, 1.2, 1], [818, 586, 0.8, 0]]) B.seerose(s, x, y, k, !!b);

// ---- 7 Stege ----
for (const cl of lines) flat(band(cl, 23, 1.6, 2, 5), C.shade, 0.3);
for (const cl of lines) s.line('M' + cl.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L'), C.pathRim, 1);
const layer = (half, amp, c, seed) => { for (const cl of lines) flat(band(cl, half, amp, seed), c); };
layer(21.6, 1.8, C.ink, 1); layer(19.4, 1.8, C.pathRim, 1); layer(16.8, 1.6, C.pathD, 1); layer(14.6, 2.0, C.path, 3); layer(7, 3.6, C.pathL, 9);
// Platten: einzeln, unregelmäßig, keine Linie
const placed = [];
for (const cl of lines) { const n = normals(cl); for (let i = 4; i < cl.length - 4; i += 2) {
  const off = rr(R, -10, 10), x = cl[i][0] + n[i][0] * off, y = cl[i][1] + n[i][1] * off;
  if (placed.some(([u, v]) => Math.hypot(u - x, v - y) < 12)) continue; placed.push([x, y]);
  const q = []; const w = rr(R, 3.8, 6.6), h = rr(R, 3, 5); for (let j = 0; j < 5; j++) { const a = j / 5 * 6.283 + R() * 0.7; q.push([x + Math.cos(a) * w * rr(R, 0.8, 1.15), y + Math.sin(a) * h * rr(R, 0.8, 1.15)]); }
  s.poly(q, R() < 0.5 ? C.pathL : C.pathD, { stroke: C.pathRim, sw: 1.1, op: R() < 0.5 ? 0.8 : 0.55 });
} }
const studs = [];
// Randsteine der beiden Stege: oben Goldrauten, unten Korallenscheiben (Zuordnung zur Schale)
for (const [li, cl] of lines.entries()) {
  const n = normals(cl); let acc = 0;
  for (let i = 1; i < cl.length; i++) {
    acc += Math.hypot(cl[i][0] - cl[i - 1][0], cl[i][1] - cl[i - 1][1]);
    if (acc < 31) continue; acc = 0;
    const [x, y] = cl[i];
    if (x < 186 || x > 676 || (li === 0 ? y > 292 : y < 328)) continue; // nur der eigene Abschnitt
    for (const sg of [-1, 1]) {
      const px = x + n[i][0] * 18.4 * sg, py = y + n[i][1] * 18.4 * sg;
      if (distToPath(px, py) < 15 || studs.some(([u, v]) => Math.hypot(u - px, v - py) < 13)) continue;
      studs.push([px, py]);
      if (li === 0) s.path(`M${f1(px)} ${f1(py - 5.4)}L${f1(px + 5.4)} ${f1(py)}L${f1(px)} ${f1(py + 5.4)}L${f1(px - 5.4)} ${f1(py)}Z`, C.gold, { sw: 1.7 });
      else s.circ(px, py, 4.3, C.coral, { stroke: C.ink, sw: 1.7 });
    }
  }
}
// Zielringe unter dem Guss (Kachel 10,4 und 10,9)
function ziel(y, c, cl, raute) {
  s.ell(470, y, 19, 15, null, { stroke: C.ink, sw: 5.5 }); s.ell(470, y, 19, 15, null, { stroke: c, sw: 3 });
  s.ell(470, y, 11, 8, '#8fdccf', { stroke: C.pathRim, sw: 1.4, op: 0.8 });
  if (raute) s.path(`M470 ${y - 6}L476 ${y}L470 ${y + 6}L464 ${y}Z`, cl, { sw: 1.6 }); else s.circ(470, y, 5, cl, { stroke: C.ink, sw: 1.6 });
}
ziel(230, C.gold, C.goldL, true); ziel(430, C.coral, C.coralL, false);

// Gras, Blumen, Kiesel im Feld (flach)
const water = new Set(KACHELN.water.map(String)), obst = new Set(KACHELN.obstacles.map(String)), way = new Set(KACHELN.path.map(String));
const tileOf = (x, y) => [Math.floor((x - OX) / T), Math.floor((y - OY) / T)];
for (let i = 0; i < 620; i++) {
  const x = rr(R, 56, 996), y = rr(R, 58, 606), k = R();
  const [c, r] = tileOf(x, y);
  if (!inPoly(corner, x - 12, y) || !inPoly(corner, x + 12, y) || !inPoly(corner, x, y - 14) || !inPoly(corner, x, y + 12) || distToPath(x, y) < 28 || water.has(`${c},${r}`) || obst.has(`${c},${r}`)) continue;
  if (x > 850 && (y < 186 || y > 478)) continue;
  if (x > 290 && x < 540 && y > 282 && y < 380) continue;
  if (k < 0.6) s.line(`M${f1(x - 4)} ${f1(y - 4)}L${f1(x)} ${f1(y + 1)}L${f1(x + 1)} ${f1(y - 7)}M${f1(x)} ${f1(y + 1)}L${f1(x + 6)} ${f1(y - 4)}`, k < 0.3 ? C.tuft : C.groundD, 1.8);
  else if (k < 0.76) { const col = k < 0.66 ? '#fdf6e3' : k < 0.71 ? '#ffe79a' : '#f4a58c'; for (let j = 0; j < 4; j++) s.circ(x + j * 3.4 - 5, y - (j % 2) * 4, 2, col, { stroke: '#7d8a48', sw: 0.8 }); }
  else if (k < 0.86) s.ell(x, y, rr(R, 2.4, 3.8), rr(R, 1.7, 2.5), C.m, { stroke: C.mLine, sw: 1.1 });
  else s.line(`M${f1(x)} ${f1(y)}q5 -2 ${f1(rr(R, 9, 15))} 0`, C.groundLL, 1.8, 0.9);
}

riesinObenArme(s);

// ---- 8 Tempeltreppe im Feld (Kacheln 18..19 x 4..5 und 7..8) ----
for (const [y0, base, up] of [[210, 276, true], [330, 398, false]]) {
  // Podest mit zwei Stufen nach vorn
  s.path(`M770 ${y0 + 8}L776 ${y0 + 2}H846L851 ${y0 + 8}V${y0 + 62}H770Z`, C.mL, { sw: 3 });
  s.path(`M770 ${y0 + 62}H851L853 ${y0 + 70}H767Z`, C.m, { sw: 2.4 });
  s.path(`M767 ${y0 + 70}H853L856 ${y0 + 78}H764Z`, C.mD, { sw: 2.4 });
  for (const [x, y] of [[790, 24], [822, 40], [804, 52]]) s.line(`M${x} ${y0 + y}h16`, C.mD, 2);
  B.saeule(s, 796, base - (up ? 2 : 4), 17, up ? 66 : 54);
  B.saeule(s, 832, base - (up ? 2 : 4), 17, up ? 66 : 54);
  if (up) { s.path('M781 210H847V200H781Z', C.mL, { sw: 2.4 }); s.path('M778 200L814 184L850 200Z', C.m, { sw: 2.6 }); s.circ(814, 195, 3.6, C.gold, { stroke: C.ink, sw: 1.5 }); }
  s.path(`M808 ${base - 8}h12l-2 8h-8Z`, C.goldD, { sw: 2 }); s.path(`M806 ${base - 14}h16l-2 6h-12Z`, C.gold, { sw: 2 });
}

// ---- 9 Rechter Rand: Tempel der fünf Throne ----
// Podest oben
function podest(x0, y0, x1, y1) {
  s.path(`M${x0 - 4} ${y1}L${x0 + 2} ${y1 - 13}H${x1 - 2}L${x1 + 4} ${y1}Q${(x0 + x1) / 2} ${y1 + 5} ${x0 - 4} ${y1}Z`, C.m, { sw: 2.6 });
  s.path(`M${x0 + 6} ${y1 - 13}L${x0 + 10} ${y1 - 23}H${x1 - 10}L${x1 - 6} ${y1 - 13}Z`, C.mL, { sw: 2.4 });
  for (let x = x0 + 24; x < x1 - 10; x += 27) s.line(`M${x} ${y1 - 11}v9`, C.mLine, 1.6);
}
// Tempelfront oben: zwei Säulen, gebrochener Giebel
B.saeule(s, 862, 226, 16, 100); B.saeule(s, 976, 226, 16, 100);
s.path('M846 126H992V112H846Z', C.m, { sw: 2.6 });
s.path('M844 112L914 70L948 90L936 100L958 101L994 112Z', C.mL, { sw: 3 });
s.path('M874 108L914 83L938 96L926 108Z', C.seaD, { sw: 2.2 });
s.circ(908, 98, 7, C.gold, { stroke: C.ink, sw: 2 });
podest(866, 180, 974, 242);
const sitz = ['#70bdb2', '#cd7756', '#9dc6d5', '#ae98bf', '#e4ac43'];
[[889, 219], [920, 219], [951, 219]].forEach(([x, y], i) => B.thron(s, x, y, 1.05, sitz[i]));
// Podest unten: zwei Throne und der leere sechste Platz
podest(860, 420, 976, 480);
[[880, 457], [913, 457]].forEach(([x, y], i) => B.thron(s, x, y, 1.05, sitz[i + 3]));
s.ell(950, 455, 17, 6, C.mD, { stroke: C.ink, sw: 2 }); s.line('M940 454l8 -2l3 5l9 -3', C.mLine, 1.6);
s.path('M940 452l3 -7l6 3l3 5Z', C.stone, { sw: 1.8 });
B.busch(s, 978, 478, 0.6); B.busch(s, 860, 182, 0.5);

// ---- 10 Säulen, die oben aus dem Bild laufen, und Riesentrümmer ----
const fuss = (x, y, w) => { flat(blob(x, y + 4, w * 1.7, w * 0.5, 14, 0.14, R), C.seaLL, 0.85); s.line(`M${x - w * 2.1} ${y + w * 0.5}q${w * 0.8} 6 ${w * 1.6} 2M${x + w * 0.5} ${y + w * 0.6}q${w * 0.7} 4 ${w * 1.5} -2`, C.foam, 2.6, 0.95); };
for (const [x, y, w] of [[-34, 222, 42], [-308, 262, 40], [1066, 250, 46], [1204, 236, 36]]) { fuss(x, y, w); B.saeule(s, x, y, w, y + 90, { shadow: false }); }
for (const [x, y, w, h] of [[-112, 112, 30, 62], [-196, 560, 56, 170], [1180, 540, 54, 150], [-268, 648, 30, 50], [14, 632, 24, 36], [956, 92, 26, 50], [1112, 158, 30, 76], [-150, 392, 22, 26], [1076, 412, 24, 30]]) { fuss(x, y, w); B.saeule(s, x, y, w, h, { broken: true, shadow: false }); }
// Wasserfälle aus versunkenen Schalen (statischer Teil; Strähnen bewegt)
function fall(x, y, k) {
  fuss(x, y + 4, 40 * k);
  s.path(`M${x - 30 * k} ${y - 92 * k}Q${x - 26 * k} ${y - 40 * k} ${x - 42 * k} ${y}Q${x} ${y + 12 * k} ${x + 42 * k} ${y}Q${x + 24 * k} ${y - 50 * k} ${x + 30 * k} ${y - 92 * k}Z`, '#7fdccf', { sw: 3 });
  flat(`M${x - 22 * k} ${y - 90 * k}Q${x - 18 * k} ${y - 40 * k} ${x - 30 * k} ${y - 2}L${x - 12 * k} ${y - 1}Q${x - 4 * k} ${y - 46 * k} ${x - 6 * k} ${y - 90 * k}Z`, C.foam, 0.8);
  s.path(`M${x - 52 * k} ${y - 104 * k}Q${x - 44 * k} ${y - 76 * k} ${x} ${y - 74 * k}Q${x + 44 * k} ${y - 76 * k} ${x + 52 * k} ${y - 104 * k}Z`, C.m, { sw: 3 });
  s.ell(x, y - 104 * k, 52 * k, 13 * k, C.gold, { stroke: C.ink, sw: 2.6 }); s.ell(x, y - 104 * k, 42 * k, 8 * k, '#7fdccf', { stroke: C.ink, sw: 2 });
  for (let i = -2; i <= 2; i++) s.circ(x + i * 17 * k, y - 1 + (i % 2) * 4, 9 * k, C.foam, { op: 0.9 });
}
fall(-222, 116, 0.95); fall(1176, 650 - 4, 0.8);
s.add('<!--KA-->');
// Gestürztes Riesenkapitell mit Leiter (Riesenmaß: die Pilger klettern hinauf)
fuss(-60, 562, 52);
s.path('M-140 548L-60 534L-40 556Q-44 568 -62 570L-134 574Q-148 566 -140 548Z', C.m, { sw: 3 });
s.path('M-140 548L-60 534L-54 522L-134 532Z', C.mL, { sw: 2.6 });
s.path('M-130 532L-64 520L-66 508L-126 516Z', C.m, { sw: 2.6 });
for (const [x, y] of [[-138, 556], [-52, 546]]) { s.circ(x, y, 19, C.mL, { stroke: C.ink, sw: 3 }); s.circ(x, y, 10, C.mD, { stroke: C.ink, sw: 2 }); s.circ(x, y, 3.5, C.mS); }
s.line('M-112 552q20 6 40 -4', C.mLine, 2); s.rect(-106, 522, 26, 8, C.gold, { stroke: C.ink, sw: 2 });
s.path('M-126 516Q-112 502 -96 510L-100 518Z', C.moss, { sw: 2 });
for (const d of ['M-20 576L-52 512', 'M-8 574L-40 510']) { s.line(d, C.ink, 4.4); s.line(d, C.wood, 2); }
for (let i = 0; i < 6; i++) { const x = -22 - i * 5.3, y = 568 - i * 10.6; s.line(`M${x} ${y}l12 -2`, C.ink, 3.6); s.line(`M${x} ${y}l12 -2`, C.wood, 1.6); }
s.add('<!--KE-->');
// Pilgerboote, Netzflicker am Säulenfuß, Felsen, Grün
B.boot(s, -112, 270, 1); B.boot(s, 1108, 196, -1, '#d9755a'); B.boot(s, -232, 398, 1); B.boot(s, 226, 646, 1); B.boot(s, 782, 14, -1);
for (const [x, y, k] of [[-286, 150, 1.3], [-60, 92, 0.9], [-300, 474, 1.1], [1032, 90, 1.0], [1210, 370, 1.2], [150, 644, 0.8], [770, 640, 0.9], [252, 20, 0.7], [1026, 560, 0.9]]) { fuss(x, y, 16 * k); B.fels(s, x, y, k); B.busch(s, x + 9 * k, y - 8 * k, 0.55 * k); }
B.zypresse(s, -286, 144, 0.8); B.zypresse(s, 1036, 84, 0.65); B.zypresse(s, 1008, 186, 0.6); B.zypresse(s, 1006, 490, 0.6);
// Laternen der Pilger auf den Dämmen
for (const x of [-250, -110, -6, 882, 1050, 1190]) { s.path(`M${x - 4} 282h8l-2 -12h-4Z`, C.m, { sw: 2 }); s.circ(x, 265, 5.5, C.goldL, { stroke: C.ink, sw: 2 }); s.path(`M${x - 7} 261h14l-7 -7Z`, C.gold, { sw: 1.8 }); }
// Sterne/Glanz (statisch, wenige)
for (const [x, y, r] of [[-196, 180, 8], [-84, 410, 6], [1090, 340, 8], [1206, 90, 6], [330, 20, 6], [640, 18, 5], [300, 646, 5], [640, 648, 6]]) s.path(star4(x, y, r), C.goldL, { nostroke: true });
// untere Figur zuletzt (liegt vor Terrassenkante)
riesinUnten(s);
for (const x of [346, 596]) gischt(x, 660, 56);

{ // Kapitellgruppe als Ganzes 32 px nach rechts (ohne transform)
  const i0 = s.o.indexOf('<!--KA-->'), i1 = s.o.indexOf('<!--KE-->'); const DX = 32;
  for (let i = i0 + 1; i < i1; i++) s.o[i] = s.o[i].replace(/ (cx|x)="([^"]+)"/g, (m, a, v) => ` ${a}="${f1(+v + DX)}"`).replace(/ d="([^"]+)"/g, (m, d) => { if (s.o[i].includes('<!--')) return m; return ` d="${moveD(d, DX)}"`; });
  s.o.splice(i1, 1); s.o.splice(i0, 1);
}
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(' ')}" width="${VB[2]}" height="${VB[3]}">\n${s}\n</svg>\n`;
fs.writeFileSync(OUT + 'versunkene-hallen-scene.svg', SCENE);
console.log('scene', SCENE.length, 'Elemente', (SCENE.match(/<(path|circle|ellipse|rect)/g) || []).length);
