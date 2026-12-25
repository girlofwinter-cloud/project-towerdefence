import fs from 'fs';
import { C, S, tc, rng, rr, f, smooth, blob, poly, taper, num, hauch, schwade, stern4 } from './lib.mjs';
import { paintWeg, distToWeg } from './weg.mjs';
import * as O from './obj.mjs';
import { stein, geom, SIEBEN, MUTTER, brocken } from './stones.mjs';
import * as V from '../../steinlauscher/volk.mjs';
export const RING = { x: 530, y: 170 };
const R = rng(31);
const s = new S();
const flat = (d, col, op = 1) => s.p(d, col, 0, { op });
const weich = (x, y, rx, ry, col, op, seed, n = 3) => { const q = rng(seed); for (let i = 0; i < n; i++) flat(blob(x, y, rx * (1 - i * .16), ry * (1 - i * .16), 11, .1, q), col, op); };
// ---------- 1 Grund: graugruener Hang, Honiglicht von rechts oben ----------
flat('M-340 -10H1240V670H-340Z', C.g);
weich(900, 40, 640, 400, C.meadow, .24, 3, 6);
weich(960, 20, 430, 270, C.meadowL, .26, 4, 5);
weich(1000, -10, 330, 200, C.warm, .16, 5, 5);
weich(420, 330, 300, 190, C.gLL, .12, 6, 4);
weich(120, 40, 330, 180, C.gL, .2, 7, 4);
weich(-200, 640, 620, 380, C.gDD, .1, 8, 5);
weich(-120, 620, 420, 260, C.kuehl, .03, 9, 5);
weich(-60, 520, 380, 240, C.meadow, .1, 11, 4);
weich(1180, 620, 300, 200, C.gD, .2, 10, 4);
// ---------- 2 Die Klangrillen: Terrassen in Ringen um den Mutterstein (Klang, in den Hang gepraegt) ----------
export const RILLEN = [[150, 104], [252, 178], [366, 260], [492, 352], [630, 452], [790, 566]];
export function ringPunkte(i, a0, a1, m = 22) { const [rx, ry] = RILLEN[i]; return Array.from({ length: m + 1 }, (_, k) => { const a = a0 + (a1 - a0) * k / m; return [RING.x + Math.cos(a) * rx, RING.y + Math.sin(a) * ry]; }); }
export const BOGEN = [[0, -.25, 3.4], [1, -.15, 1.25], [1, 1.75, 3.3], [2, .1, 1.0], [2, 1.5, 3.15], [3, -.12, .95], [3, 1.3, 2.3], [3, 2.55, 3.25], [4, .25, 1.25], [4, 1.6, 2.95], [5, .45, 1.05], [5, 1.85, 2.7]];
for (const [i, a0, a1] of BOGEN) {
  const l = ringPunkte(i, a0, a1, 9);
  flat(taper(l, 1, 20, .8), C.gDD, .1); flat(taper(l, 1, 9, .8), C.gDD, .16);
  flat(taper(l, 6, 1.5, .8), C.gLL, .42); flat(taper(l, 2.4, .6, .9), '#f3e7a4', .5);
}
// Lichtbahnen der Nachmittagssonne (weich, spitz auslaufend)
for (const [pts, w, op] of [[[[1200, -60], [960, 90], [720, 220], [500, 300]], 46, .05], [[[1240, 60], [1040, 190], [860, 300], [640, 380]], 34, .05], [[[1010, -70], [830, 40], [660, 110], [430, 170]], 24, .06]]) for (const k of [1, .68, .4]) flat(taper(pts, w * k, w * k, 1.1), C.warm, op);
// ---------- 3 Himmelsstreifen und Berg hinten ----------
flat('M-340 -10H1240V14C1100 8 990 22 880 16C760 10 690 30 560 22C420 12 330 34 210 20C90 8 -60 26 -340 16Z', '#e6b9a4');
flat('M640 -10H1240V8C1080 0 950 14 820 6C750 2 690 -2 640 -10Z', '#efd0a8');
const huegel = (d, sh, li) => { s.p(d, '#a9b0ba'); s.l(d.split(d.includes('C150 50') ? 'C150 50' : 'V78')[0], '#6e6478', 1.6); flat(sh, '#9aa0b0', .6); };

huegel('M-340 40C-270 8 -210 2 -150 14C-90 26 -40 2 30 6C90 10 130 36 190 40C150 50 100 42 50 48C-30 56 -90 40 -160 52C-230 62 -280 46 -340 62Z', 'M-150 14C-110 24 -84 40 -40 46C-84 44 -122 46 -160 52C-148 40 -150 26 -150 14Z', 'M-320 34Q-260 8 -200 8M-24 14Q10 4 48 12');
// grosser Berg hinter dem Mutterstein (wie auf der Weltkarte)
s.p('M300 58C356 46 392 30 430 20C456 14 476 16 500 24C524 30 552 20 578 13C592 10 602 13 616 20C650 36 676 26 704 30C740 40 800 44 850 58C788 68 740 56 690 68C630 82 590 60 530 68C450 78 390 54 300 58Z', '#a2a8b8');
s.l('M300 58C356 46 392 30 430 20C456 14 476 16 500 24C524 30 552 20 578 13C592 10 602 13 616 20C650 36 676 26 704 30C740 40 800 44 850 58', '#6e6478', 1.6);
flat('M578 13C592 10 602 13 616 20C650 36 676 26 704 30C740 40 800 44 850 58C800 64 760 56 716 64C696 48 668 46 640 36C616 28 596 22 578 13Z', '#959bae', .7);
huegel('M850 40C900 20 940 -6 1000 -10H1080C1120 20 1170 26 1240 32V78C1180 66 1130 80 1070 62C1000 44 930 62 850 40Z', 'M1040 -10H1080C1120 20 1170 26 1240 32V74C1190 66 1150 70 1120 58C1096 34 1062 20 1040 -10Z', 'M872 34Q930 14 962 -4');
// warmer Dunst am Bergfuss
schwade(s, [[240, 54], [400, 62], [540, 58], [700, 66], [880, 56]], 46, '#fbe4cc', .6, 41);
schwade(s, [[-340, 56], [-180, 68], [-40, 54], [70, 62]], 40, '#fbe4cc', .5, 42);
schwade(s, [[840, 58], [990, 70], [1100, 66], [1240, 84]], 42, '#fbe4cc', .55, 43);
// Grasbueschel in Gruppen
for (const [cx, cy, n] of [[-250, 330, 7], [-70, 300, 5], [20, 320, 4], [250, 640, 6], [520, 636, 4], [640, 560, 4], [950, 340, 6], [1100, 500, 7], [900, 470, 5], [-200, 560, 6], [130, 190, 3], [360, 100, 3], [690, 110, 3], [540, 520, 3], [420, 560, 3], [760, 300, 2]]) {
  for (let i = 0; i < n; i++) { const x = cx + rr(R, -36, 36), y = cy + rr(R, -20, 20); if (distToWeg(x, y) > 30) O.tuft(s, x, y, R() < .65 ? C.gDD : C.cypD, rr(R, .7, 1.05)); }
}
// Alte Fliesen (flach, bebaubar): roter Faden des Akts
function mosaik(cx, cy, w, h, seed) { const q = rng(seed), g = 9.5, nx = Math.round(w / g), ny = Math.round(h / g), dreh = rr(q, -.14, .14), co = Math.cos(dreh), si = Math.sin(dreh);
  const P = (u, v) => [cx + u * co - v * si, cy + u * si + v * co];
  flat(blob(cx, cy, w * .6, h * .66, 13, .18, q), C.gDD, .2);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const u = (i - nx / 2 + (j % 2) * .3) * g, v = (j - ny / 2) * g, m = Math.hypot((u + g / 2) / (w / 2), (v + g / 2) / (h / 2));
    if (m > .92 + q() * .34 || q() < .08) continue;
    const col = m < .34 ? C.gold : m < .6 ? (((i + j) % 2) ? C.petL : C.pet) : (q() < .2 ? C.crD : C.cr);
    const J = () => rr(q, .3, 1.7);
    s.p(poly([P(u + J(), v + J()), P(u + g - J(), v + J()), P(u + g - J(), v + g - J()), P(u + J(), v + g - J())]), col, 0, { op: .62 }); }
}
mosaik(292, 372, 66, 46, 5); mosaik(690, 520, 62, 40, 8); mosaik(372, 140, 52, 36, 21); mosaik(-120, 250, 88, 54, 31);
// ---------- 4 Lange Nachmittagsschatten nach links unten ----------
const sch = (x, y, w, len, op = .2) => { s.p(smooth([[x + w * .5, y - 1], [x, y - w * .14], [x - len * .55, y + len * .1], [x - len, y + len * .3], [x - len * .9, y + len * .4], [x - len * .4, y + len * .28], [x + w * .2, y + w * .2]]), C.shade, 0, { op }); s.e(x, y, w * .55, w * .18, C.shade, 0, { op: op * .9 }); };
for (const st of SIEBEN) sch(st.x, st.y + 2, st.g.w * 1.05, st.H * .8, .2);
sch(MUTTER.x, 176, 120, 150, .18);
// Bluetenboegen: entlang der Rillen, in Gruppen (Klang laesst es bluehen)
export const BLUETEN = [];
function bluetenfeld(cx, cy, n, seed, sp = 30) { const q = rng(seed); flat(blob(cx, cy, sp * .9, sp * .44, 10, .25, q), C.bushL, .35); for (let i = 0; i < n; i++) { const x = cx + rr(q, -sp, sp), y = cy + rr(q, -sp * .45, sp * .45); if (distToWeg(x, y) < 24) continue; const col = q() < .62 ? '#fff6e6' : q() < .5 ? '#f7dc6f' : '#d9c4ee'; s.l(`M${f(x)} ${f(y)}v${f(rr(q, 3, 6))}`, C.gDD, 1.2); for (let k = 0; k < 4; k++) { const a = k / 4 * 6.283 + q(); s.c(x + Math.cos(a) * 2.2, y + Math.sin(a) * 2, 2.1, col); } s.c(x, y, 1.4, '#e8a32e'); } }
for (const [i, a, n, sp] of [[1, .62, 14, 36], [2, 2.45, 16, 44], [3, 1.62, 12, 34], [1, 2.75, 10, 30], [4, 2.25, 18, 50], [2, .42, 10, 30], [4, .75, 14, 40], [5, 2.3, 14, 46], [3, 2.9, 12, 36], [3, .3, 9, 28]]) { const [x, y] = ringPunkte(i, a, a, 1)[0]; bluetenfeld(x + rr(R, -6, 6), y - 6, n, i * 100 + Math.round(a * 37), sp); }
// ---------- 5 Weg ----------
paintWeg(s);
// Gras holt sich die Kanten zurueck
{ const q = rng(41); let k = 0; for (let i = 0; i < 700 && k < 46; i++) { const x = rr(q, 40, 860), y = rr(q, 40, 620), d = distToWeg(x, y); if (d > 17 && d < 23) { k++; flat(blob(x, y, rr(q, 6, 11), rr(q, 3, 5), 8, .3, q), C.gD, .7); O.tuft(s, x, y + 2, C.cyp, .65); } } }
// Sockel der sieben singenden Steine: kleine Ausgabe der Steinscheibe mit Tuerkisrand
for (const st of SIEBEN) { const { x, y } = st;
  s.e(x, y + 4, 24, 11, C.tuerk, 0, { op: .32 });
  s.e(x, y + 3, 19, 8.5, C.petD, 2.4); s.e(x, y, 19, 8.5, C.teal, 2); s.e(x, y + 1, 12, 5, C.petDD);
  for (const [dx, dy, k] of [[-23, 5, .8], [21, 8, .55], [5, 13, .42]]) O.fels(s, x + dx, y + dy, k);
}
// ---------- 6 Die Klangscheibe mit dem Mutterstein ----------
{ const x = 530, y = 168, rx = 90, ry = 37;
  for (const [k, op] of [[1.3, .08], [1.2, .14], [1.1, .26]]) s.e(x, y + 6, rx * k, ry * k, C.mint, 0, { op });
  s.e(x, y + 9, rx, ry, C.petD, 3.4); s.e(x, y, rx, ry, C.teal, 3);
  s.e(x, y + 2, rx - 11, ry - 6, C.petD); s.e(x, y + 4, rx - 15, ry - 9, C.pet);
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.2832 + .1; s.l(`M${f(x + Math.cos(a) * (rx - 10))} ${f(y + Math.sin(a) * (ry - 6))}L${f(x + Math.cos(a) * (rx - 2))} ${f(y + Math.sin(a) * (ry - 2))}`, C.petDD, 1.6, { op: .6 }); }
  s.e(x, y + 4, rx * .56, ry * .52, null, 0, { stroke: C.petLL, sw: 1.8, op: .6 });
  s.l(`M${x - 56} ${y + 18}Q${x} ${y + 34} ${x + 56} ${y + 18}`, C.tuerk, 3);
  // sechs kleine Trabanten im Halbkreis am Scheibenrand (Weltkarte), stumm und ohne Runen
  for (const [dx, dy, H, src] of [[-74, -4, 40, 0], [74, -4, 40, 4], [-58, -20, 52, 1], [58, -20, 52, 3]]) { const g = geom(src, H / geom(src, 1, 1).h * 1.05, H / geom(src, 1, 1).h); stein(s, g, x + dx, y + dy + 8, { runes: 'matt', sw: 2.2, schein: true, risse: false }); }
  hauch(s, x, y + 6, 46, 14, C.petDD, .7, 6);
  s.e(x, y + 6, 40, 11, C.rune, 0, { op: .2 }); s.p(stern4(x, y + 8, 13), C.rune, 1.4, { stroke: C.petDD });
  stein(s, MUTTER.g, x, MUTTER.tip, { sw: 3.4 });
  for (const [dx, dy, k] of [[-86, 24, 1], [84, 26, .9], [-66, 36, .6], [52, 40, .5]]) O.fels(s, x + dx, y + dy, k);
}
// ---------- 7 Haine und wenige Bauten ----------
const liste = [], baeume = [];
const Z = (x, y, k) => baeume.push(['z', x, y, k]), B = (x, y, k) => baeume.push(['b', x, y, k]);
// Eingang: Zypressenband oben links, Buesche unter dem Weg
[[62, 126, .95], [88, 118, 1.1], [140, 128, .8], [222, 124, .9], [248, 116, 1.12], [280, 128, .78]].forEach((a) => Z(...a));
[[112, 130, .95], [180, 128, 1.0], [262, 132, .55]].forEach((a) => B(...a));
[[72, 204, .9], [112, 208, .75], [152, 205, .95]].forEach((a) => B(...a));
// Trio in der ersten Kehre
[[232, 238, .82], [266, 246, 1.0]].forEach((a) => Z(...a)); B(246, 250, .85);
// Buesche unter der Kehre (Mitte)
[[470, 286, .8], [506, 288, 1.0], [546, 285, .82]].forEach((a) => B(...a));
// ueber der Traeumerin
[[660, 286, .92], [682, 268, .65]].forEach((a) => Z(...a)); B(668, 290, .55);
// linke Schleife, Mitte unten
Z(190, 408, .98); B(194, 412, .6); Z(468, 440, .95); B(482, 446, .8); B(462, 380, .55);
// Hain am linken Rand (Feld und aussen)
[[64, 432, .9], [92, 410, 1.08], [116, 446, .84], [40, 450, 1.2]].forEach((a) => Z(...a)); B(80, 450, .9); B(106, 388, .7);
// Hain oben rechts
[[790, 112, .9], [820, 104, 1.1], [844, 126, .85]].forEach((a) => Z(...a)); B(804, 130, .75); B(866, 130, .9);
// Aussenraender: dichte Gruppen
[[-16, 130, 1.2], [-44, 150, .9], [14, 108, .85], [-190, 200, 1.3], [-222, 214, .95], [-160, 222, 1.0], [-286, 120, 1.1], [-6, 462, 1.3], [-34, 478, .95], [-260, 470, 1.35], [-226, 492, 1.0], [-304, 500, .9], [-120, 640, 1.3], [-86, 656, 1.0], [-290, 300, 1.05], [10, 650, 1.1], [180, 668, 1.0]].forEach((a) => Z(...a));
[[-4, 150, .9], [30, 140, .7], [-200, 236, 1.1], [-250, 130, .8], [-270, 520, 1.1], [-200, 520, .8], [-60, 500, .9], [-150, 662, .9], [50, 660, .9], [140, 664, 1.0], [-300, 330, .9]].forEach((a) => B(...a));
[[892, 150, 1.1], [918, 134, 1.35], [950, 158, .9], [1080, 200, 1.2], [1112, 186, 1.45], [1146, 216, 1.0], [884, 372, .95], [910, 358, 1.2], [1180, 380, 1.3], [1210, 400, 1.0], [960, 600, 1.35], [996, 586, 1.1], [928, 618, .9], [1100, 660, 1.3], [800, 664, 1.0], [1010, 130, .8]].forEach((a) => Z(...a));
[[876, 176, 1], [946, 180, .9], [1096, 232, 1.1], [1160, 240, .8], [866, 396, .9], [936, 388, .8], [1196, 420, 1], [900, 640, 1.1], [990, 624, 1.2], [1040, 650, .8], [760, 668, .9], [620, 668, .75]].forEach((a) => B(...a));
const FREI_HALTEN = [[-22, 252, 46], [-4, 392, 56], [-24, 470, 50], [-8, 560, 52], [-20, 612, 50], [906, 300, 56], [940, 250, 40], [920, 420, 58], [900, 500, 66], [912, 580, 56], [934, 350, 40], [-190, 330, 60], [1060, 300, 60]];
for (let i = baeume.length - 1; i >= 0; i--) { const [, x, y] = baeume[i]; if ((x < 46 || x > 876) && (FREI_HALTEN.some(([a, b, r]) => Math.hypot(x - a, y - b) < r) || ((x < -120 || x > 1000) && i % 2))) baeume.splice(i, 1); }
for (const [t, x, y, k] of baeume) sch(x, y, (t === 'z' ? 26 : 40) * k, (t === 'z' ? 62 : 32) * k, .19);
for (const [t, x, y, k] of baeume) liste.push([y, () => (t === 'z' ? O.zypresse(s, x, y, k, Math.round(x * 3 + y)) : O.busch(s, x, y, k, Math.round(x + y * 3)))]);
// Olivenbaum (gemeinsamer Baustein aus Strasse der Riesen) und Trockenmauer
export function olive(x, y, k = 1, seed = 1) { const q = rng(seed); sch(x, y, 36 * k, 44 * k, .2);
  s.p(`M${f(x - 5 * k)} ${f(y)}C${f(x - 2 * k)} ${f(y - 8 * k)} ${f(x - 8 * k)} ${f(y - 14 * k)} ${f(x - 3 * k)} ${f(y - 24 * k)}L${f(x + 4 * k)} ${f(y - 23 * k)}C${f(x)} ${f(y - 14 * k)} ${f(x + 6 * k)} ${f(y - 9 * k)} ${f(x + 7 * k)} ${f(y)}Z`, C.trunk, 2);
  for (const [dx, dy, r] of [[-15, -28, 14], [13, -30, 15], [-1, -42, 17]]) { s.p(blob(x + dx * k, y + dy * k, r * 1.2 * k, r * .85 * k, 9, .14, q), '#8ea572', 2.2); flat(blob(x + (dx + 3) * k, y + (dy - 4) * k, r * .7 * k, r * .42 * k, 8, .2, q), '#c3cc8c'); }
  for (let i = 0; i < 6; i++) s.c(x + rr(q, -20, 22) * k, y - rr(q, 24, 48) * k, 1.6 * k, '#5d7a52'); }
liste.push([410, () => olive(640, 410, .92, 4)], [446, () => olive(672, 446, .76, 9)], [624, () => olive(1040, 300, 1.2, 6)], [622, () => olive(-90, 352, 1.3, 12)]);
function mauer(x, y, n, seed) { const q = rng(seed); sch(x + n * 9, y + 1, n * 16, 20, .18); for (let lage = 0; lage < 2; lage++) { let cx = x + lage * 7; for (let i = 0; i < n - lage; i++) { const w = rr(q, 15, 21), h = rr(q, 8, 9.5), yy = y - lage * 8.5 + rr(q, -.8, .8); s.p(`M${f(cx)} ${f(yy)}L${f(cx + 1)} ${f(yy - h + 1)}Q${f(cx + w * .5)} ${f(yy - h - 1.5)} ${f(cx + w - 1)} ${f(yy - h)}L${f(cx + w)} ${f(yy)}Z`, lage ? C.cr : '#e4d3b0', 2); flat(`M${f(cx + w * .72)} ${f(yy - h + 1.5)}L${f(cx + w - 1.5)} ${f(yy - h + 1.5)}L${f(cx + w - 1.5)} ${f(yy - 1.2)}L${f(cx + w * .7)} ${f(yy - 1.2)}Z`, C.crD); cx += w; } } O.tuft(s, x, y + 3, C.cypD); O.tuft(s, x + n * 17, y + 3, C.cypD); }
liste.push([420, () => mauer(616, 424, 4, 2)], [458, () => mauer(612, 458, 2, 3)]);
// Gefallene Saeule (gemeinsamer Baustein) in der Kehre
liste.push([262, () => { sch(350, 258, 26, 50, .2); O.saeule(s, 352, 258, 58, 20, true); }]);
liste.push([284, () => { s.e(384, 288, 36, 6, C.shade, 0, { op: .22 });
  s.p('M356 264L404 272Q414 278 402 288L352 281Q346 272 356 264Z', C.cr, 2.8); flat('M355 275L404 283L402 287L353 280Z', C.crD);
  s.e(404, 280, 6.5, 8.5, C.crL, 2.4); s.e(404, 280, 2.6, 3.8, C.crD);
  s.l('M372 267L369 283M388 270L386 286', C.line, 1.6); s.l('M366 270l6 6l-4 6', C.ink, 1.5); O.block(s, 388, 248, 17, 12); O.tuft(s, 346, 284, C.cypD); O.tuft(s, 408, 290, C.cypD); }]);
// Saeulenpaar links aussen (Weltkarte)
liste.push([300, () => O.saeule(s, -44, 300, 96, 24)], [318, () => O.saeule(s, -4, 316, 58, 20, true)]);
// Lager der Lauschenden unten links (Massstab)
const lauscher = (x, y, col, sitzt = true) => { s.e(x - 4, y + 1, 9, 2.6, C.shade, 0, { op: .3 }); s.p(sitzt ? `M${x - 7} ${y}Q${x - 6} ${y - 9} ${x} ${y - 11}Q${x + 6} ${y - 9} ${x + 8} ${y}Z` : `M${x - 4} ${y}Q${x - 6} ${y - 11} ${x} ${y - 13}Q${x + 5} ${y - 11} ${x + 4} ${y}Z`, col, 1.6); s.c(x + 1, y - (sitzt ? 13.5 : 15.5), 3.4, '#e8b98c', 1.4); };
liste.push([566, () => s.add(V.huette(80, 566, .9))], [588, () => s.add(V.feuerstelle(108, 590))]);
B(0, 0, 0); baeume.pop();
// Gefallener Riesenstein unten
liste.push([604, () => { const g = geom(5, 1.15, 1.55, -1.45);
  s.p(smooth([[268, 594], [300, 570], [370, 578], [416, 590], [396, 612], [320, 614], [270, 608]]), C.shade, 0, { op: .22 });
  stein(s, g, 398, 590, { runes: 'matt', sw: 2.8, schein: false });
  flat('M268 598C284 588 300 606 314 598C328 590 340 610 356 602C372 594 390 610 408 596Q420 604 424 614C394 626 340 628 300 624C280 624 262 612 268 598Z', C.g);
  s.l('M272 599C286 590 300 606 314 598M322 599C332 594 342 608 356 602M364 600C374 598 390 608 404 598', C.gDD, 2.4);
  for (const [x, y, k] of [[322, 570, 1], [366, 582, .7]]) { s.p(blob(x, y, 15 * k, 7 * k, 9, .25, rng(x)), C.bush, 1.6); flat(blob(x - 2, y - 2, 8 * k, 3.5 * k, 7, .2, rng(x + 9)), C.cypL); }
  for (const [x, y] of [[280, 606], [318, 610], [368, 608], [412, 606]]) O.tuft(s, x, y, C.cypD); O.fels(s, 428, 608, .9);
}]);
// Die klopfende Riesenhand: ein Riese liegt unter dem Hang, nur der Handruecken liegt frei (das eine Versteck)
export const FINGER = [806, 548];
liste.push([566, () => { const st = '#c4b89e', hi = '#ded2b6', sh = '#98867a';
  s.e(806, 556, 50, 20, C.shade, 0, { op: .2 });
  // Handruecken, rechts im Hang
  s.p('M800 506C822 492 854 496 866 514C878 534 872 560 852 570C832 578 806 570 798 556C790 540 788 516 800 506Z', st, 3);
  flat('M806 508C822 498 846 500 856 512C840 508 820 510 808 522C802 530 800 540 802 550C794 536 794 516 806 508Z', hi);
  flat('M860 520C872 540 866 560 850 568C832 575 812 570 802 560C826 564 850 556 860 520Z', sh);
  // drei ruhende Finger, nach links gestreckt, mit Gelenken
  for (const [y, len, w] of [[510, 46, 14], [528, 54, 15], [560, 40, 13]]) { const x1 = 804, x0 = x1 - len;
    s.p(`M${x1} ${y - w / 2}C${x1 - len * .3} ${y - w / 2 - 4} ${x0 + 14} ${y - w / 2 - 1} ${x0 + 5} ${y - w / 2 + 2}Q${x0 - 4} ${y + 2} ${x0 + 4} ${y + w / 2 + 2}C${x0 + 18} ${y + w / 2 + 3} ${x1 - len * .3} ${y + w / 2} ${x1} ${y + w / 2}`, st, 2.6);
    flat(`M${x1 - 2} ${y - w / 2 + 2}C${x1 - len * .3} ${y - w / 2 - 1} ${x0 + 14} ${y - w / 2 + 1} ${x0 + 7} ${y - w / 2 + 4}L${x0 + 9} ${y - 1}C${x0 + 24} ${y - 4} ${x1 - 14} ${y - 4} ${x1 - 2} ${y - 1}Z`, hi);
    s.l(`M${f(x0 + len * .34)} ${y - w / 2 + 1}q3 ${w * .5} -1 ${w - 1}M${f(x0 + len * .68)} ${y - w / 2 - 1}q3 ${w * .5} 0 ${w}`, C.line, 1.7);
    s.p(`M${x0 + 5} ${y - 2}q7 -3 9 2q-3 5 -9 3q-3 -2 0 -5z`, C.crL, 1.4); }
  s.l('M826 520l10 8l-4 10l8 8', C.line, 1.4);
  s.l('M838 516v18M838 522l8 -6M846 546l6 14l6 -14M848 552h9', '#a2543c', 2.2, { op: .8 });
  flat('M836 560C852 548 866 562 884 554Q892 572 884 582C860 590 826 584 812 576C812 566 824 562 836 560Z', C.g);
  s.l('M818 570C832 558 846 566 856 562M860 558C868 558 874 562 882 556', C.gDD, 2.4);
  for (const [x, y, k] of [[858, 506, 1], [826, 502, .7], [868, 540, .6], [792, 524, .5]]) { s.p(blob(x, y, 14 * k, 7 * k, 9, .25, rng(x)), C.bush, 1.6); flat(blob(x - 2, y - 2, 8 * k, 3.5 * k, 7, .2, rng(y)), C.cypL); }
  for (const [x, y] of [[760, 522], [776, 578], [830, 578], [874, 566], [756, 556]]) O.tuft(s, x, y, C.cypD, 1.1); O.fels(s, 746, 582, 1); O.fels(s, 878, 584, .8);
}]);
// ---------- Baeche in beiden Raendern ----------
const bach = (pts, w) => { const d = smooth(pts, false); s.l(d, C.ink, w + 7); s.l(d, C.crD, w + 4); s.l(d, '#23708c', w); s.l(d, '#3aaeba', w * .66); s.l(d, '#a6e8de', w * .16, { op: .8 }); };
const becken = (x, y, rx, ry) => { s.e(x, y + 4, rx + 8, ry + 6, C.shade, 0, { op: .28 }); s.e(x, y, rx + 5, ry + 4, C.crD, 2.6); s.e(x, y + 1, rx, ry, '#23708c', 2); s.e(x - 2, y - 1, rx * .72, ry * .66, '#3aaeba'); s.l(`M${x - rx * .5} ${y - 3}q${rx * .4} -5 ${rx * .8} -1`, '#a6e8de', 2); };
export const BACH_L = [[-20, 236], [6, 290], [-6, 350], [24, 410], [2, 470], [-28, 530], [-18, 600]];
export const BACH_R = [[962, 90], [930, 170], [950, 240], [906, 330], [930, 420], [902, 500], [928, 580], [912, 660]];
bach(BACH_L, 14); bach(BACH_R, 15); becken(-18, 606, 34, 18); becken(912, 348, 30, 17);
for (const [x, y, k] of [[-22, 232, 1.3], [-6, 240, .8], [966, 88, 1.2]]) O.fels(s, x, y, k);
s.add(V.bruecke(9, 414, 46)); s.add(V.bruecke(920, 462, 46));
// ---------- Dorf der Steinlauscher: je eine Gruppe links und rechts ----------
const bau = (y, svg) => liste.push([y, () => s.add(svg)]);
bau(346, V.huette(-32, 346, .95)); bau(452, V.huette(-52, 452, .8, { tuer: '#1f7480' }));
bau(296, V.huette(936, 300, .9, { tuer: '#e09a2c' })); bau(516, V.huette(942, 524, .86, { tuer: '#1f7480' }));
bau(404, V.pferch(874, 420, 30, 20));
// Steinmetze bei Saeule und Olivenhain
bau(289, V.block(344, 290, .72)); bau(452, V.block(690, 436, .6)); bau(449, V.seilrolle(628, 446));
liste.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn());
// Steine des Hangs: Mauerreste
for (const [x, y, w, h] of [[872, 476, 26, 16], [900, 484, 18, 12], [884, 462, 16, 10], [-150, 410, 30, 18], [-116, 416, 20, 12], [736, 74, 20, 13]]) { s.e(x + w * .4, y + 1, w * .8, 4, C.shade, 0, { op: .22 }); O.block(s, x, y, w, h); O.tuft(s, x + w + 4, y + 2, C.cypD); }
// Bluetenpolster vor den Hainen (in Gruppen)
for (const [x, y, n] of [[120, 214, 9], [520, 296, 7], [100, 462, 8], [-200, 250, 10], [930, 196, 10], [1150, 430, 9], [-60, 610, 10]]) bluetenfeld(x, y, n, Math.round(x + y), 26);
for (const [x, y, c, n] of [[96, 300, '#e8604a', 8], [120, 500, '#f2c438', 7], [470, 590, '#7a9ae0', 6], [556, 570, '#e878a8', 6], [720, 180, '#e8604a', 7], [690, 560, '#f2c438', 6], [150, 96, '#f2c438', 5]]) if (distToWeg(x, y) > 30) s.add(V.blueten(x, y, c, n, 18));
// ---------- 8 Licht: Honigkante rechts an den Baeumen, Lichtflecken unter dem Laub ----------
for (const [t, x, y, k] of baeume) { if (t === 'z') s.l(`M${f(x + 3 * k)} ${f(y - 76 * k)}Q${f(x + 16 * k)} ${f(y - 56 * k)} ${f(x + 14 * k)} ${f(y - 30 * k)}`, '#ffe390', 2.6 * k, { op: .85 }); else s.l(`M${f(x + 2 * k)} ${f(y - 30 * k)}q${f(12 * k)} ${f(1 * k)} ${f(20 * k)} ${f(12 * k)}`, '#ffe390', 2.4 * k, { op: .8 }); }
export const FLECKEN = [];
{ const q = rng(212); for (const [cx, cy, n, sp] of [[150, 190, 9, 70], [320, 190, 6, 40], [330, 330, 9, 60], [545, 320, 8, 54], [700, 340, 6, 34], [790, 200, 8, 46], [220, 480, 7, 46], [560, 500, 10, 70], [700, 130, 6, 30], [-120, 420, 9, 80], [990, 450, 10, 90]]) for (let i = 0; i < n; i++) { const x = cx + rr(q, -sp, sp), y = cy + rr(q, -sp * .6, sp * .6), r = rr(q, 4, 11); s.e(x, y, r * 1.5, r * .8, '#ffe88f', 0, { op: .2 }); s.e(x + 1, y, r * .7, r * .38, '#fff6c4', 0, { op: .24 }); FLECKEN.push([x, y]); } }
export const BAEUME = baeume;
export const SCENE = s.toString();
fs.writeFileSync(new URL('../singende-steine-scene.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680">\n${SCENE}\n</svg>\n`);
