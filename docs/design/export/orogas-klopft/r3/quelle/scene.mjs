// Orogas klopft, Runde 3: Hochebene am Goetterberg ueber den Wolken, letztes Abendlicht.
import fs from 'fs';
import { C, S, smooth, blob, rng, rr, f1, T, OX, OY } from './lib.mjs';
import { pathData, distToPath } from './weg.mjs';
import * as O from './objekte.mjs';
import * as R1 from './sdr/objekte.mjs';
import { C as SC } from './sdr/lib.mjs';
import { dreh } from './dreh.mjs';
import { HIN } from './hindernisse.mjs';
import { G, yArch } from './geo.mjs';
import { ringPunkt } from './ring.mjs';
import { INK, N, LICHT, flat, poly, wurf, wolke, brocken, zypresse, kraut, saeule, fluegel, funke } from './teile.mjs';
Object.assign(SC, { shade: '#6b578a', m: '#ead3ae', mL: '#f6e8cd', mD: '#c7ad88', mS: '#a78a86', mLine: '#7a5f66', olive: '#8fa67e', oliveD: '#647d68', oliveL: '#bccb9c', cream: '#f3dcc0', door: '#3f4a5c' });
const OUT = new URL('../', import.meta.url).pathname;
// Boden heller und zarter, nah am Flieder der Weltkarte (Korrektur beim Einbau, 25.12.)
Object.assign(C, { fl: '#c6b7da', flL: '#d8cce8', flLL: '#eee8f6', flD: '#a895c5', flDD: '#8d7aae', rose: '#dfaecb', roseL: '#efccde' });
const s = new S(); const R = rng(2027);
const PD = pathData();
const OB = HIN.flatMap((h) => h.kacheln);
const onObst = (x, y, m = 6) => OB.some(([c, r]) => x > OX + c * T - m && x < OX + c * T + T + m && y > OY + r * T - m && y < OY + r * T + T + m);
const farPath = (x, y, m = 30) => distToPath(PD.cl, x, y) > m;
const inField = (x, y) => x > OX && x < 850 && y > OY && y < 610;
const patch = (cx, cy, rx, ry, col, op, n = 10, j = 0.2) => flat(s, blob(cx, cy, rx, ry, n, j, R), col, op);

// ---- 1 Himmel ueber den Wolken: Abend in Violett, Rose, Petrol ----
flat(s, 'M-700 -340H1500V760H-700Z', '#b7a0cf');
flat(s, 'M-700 -340H1500V-6Q400 6 -700 -6Z', '#7f8fb0');
flat(s, 'M-700 -40Q0 -22 500 -14T1500 -34V14Q900 4 400 16T-700 12Z', '#a99cc4');
flat(s, 'M-700 4Q0 -2 400 10T1500 2V36Q1300 46 1100 38T700 44T300 40T-60 50T-340 42T-700 48Z', '#e2b4cc');
flat(s, 'M-700 24Q0 14 420 28T1500 18V52Q1340 66 1180 56T860 58T520 54T180 62T-60 66Q-130 80 -200 66T-340 74T-700 60Z', '#f4cfd0');
for (const [x, y, w] of [[-60, -2, 190], [330, 6, 260], [640, -6, 120], [1180, 4, 170]]) flat(s, `M${x} ${y}q${w / 2} -7 ${w} 0q${-w / 2} 5 ${-w} 0Z`, '#ffe3bd', 0.8);
// ferne Gipfel (wie Weltkarte: rund, hell, Schattenflanke rechts)
function gipfel(cx, base, w, h, col, sh) {
  const d = `M${cx - w / 2} ${base}C${cx - w * 0.28} ${base - h * 0.25} ${cx - w * 0.16} ${base - h} ${cx} ${base - h}C${cx + w * 0.16} ${base - h} ${cx + w * 0.28} ${base - h * 0.3} ${cx + w / 2} ${base}Z`;
  s.path(d, col, { stroke: '#7b6796', sw: 2 });
  flat(s, `M${cx + 2} ${base - h + 2}C${cx + w * 0.15} ${base - h + 4} ${cx + w * 0.27} ${base - h * 0.3} ${cx + w * 0.48} ${base - 2}L${cx + w * 0.16} ${base - 2}Q${cx + w * 0.2} ${base - h * 0.5} ${cx + 2} ${base - h + 2}Z`, sh);
  s.line(`M${cx - w * 0.19} ${base - h * 0.66}C${cx - w * 0.12} ${base - h * 0.96} ${cx - w * 0.04} ${base - h} ${cx} ${base - h + 1}`, '#ffe3a8', 2.4);
}
gipfel(-230, 46, 190, 52, '#c9bade', '#a793c2'); gipfel(-90, 44, 130, 34, '#d6c9e6', '#b5a3cf'); gipfel(150, 40, 170, 40, '#d6c9e6', '#b5a3cf'); gipfel(330, 40, 110, 26, '#e2d6ec', '#c4b3d8'); gipfel(1190, 50, 220, 62, '#c9bade', '#a793c2');
// ferne Goettertafel auf einem Felssims (fuenf besetzt, der sechste Stuhl leer)
flat(s, 'M392 40Q470 30 600 34L596 44Q500 52 420 48Z', '#9c88ba');
for (let i = 0; i < 6; i++) { const x = 432 + i * 26 + (i === 5 ? 6 : 0), h = i === 5 ? 24 : 18; s.path(`M${x - 8} 34V${34 - h + 6}Q${x} ${34 - h - 5} ${x + 8} ${34 - h + 6}V34Z`, C.cr, { stroke: '#6b578a', sw: 1.6 }); if (i < 5) { flat(s, `M${x - 6} 34L${x - 4} 26H${x + 4}L${x + 6} 34Z`, ['#7fb8a8', '#d98a6c', '#a8cbe0', '#a993c4', '#e8b45a'][i]); s.circ(x, 22, 4, C.crL, { stroke: '#6b578a', sw: 1.2 }); } }
s.path('M416 33H588L585 39H419Z', C.cr, { stroke: '#6b578a', sw: 1.6 });
for (let i = 0; i < 5; i++) s.ell(432 + i * 26, 34.6, 6, 1.8, C.gold, N);
funke(s, 594, 8, 0.8);

// ---- 2 Wolkenmeer und die Hochebene ----
for (const [x, y, w, h, k] of [[-300, 120, 240, 38, 1], [-200, 250, 210, 34, 2], [-290, 400, 260, 44, 3], [-160, 520, 200, 36, 4], [-260, 650, 300, 52, 5], [60, 668, 260, 40, 6], [480, 674, 300, 42, 7], [1140, 640, 260, 48, 8]]) wolke(s, x, y, w, h, k, { col: '#ece0f0', unter: '#b7a2d0', saum: k % 2 === 0 });
// Sockelwand der Ebene: Saeulenfels, unten und links sichtbar
const RAND = [[-46, 40], [-20, 90], [-58, 160], [-30, 232], [-74, 300], [-46, 372], [-70, 452], [-28, 510], [-50, 566], [6, 608], [-6, 628], [90, 634], [210, 624], [330, 640], [450, 626], [590, 642], [720, 630], [860, 648], [990, 634], [1100, 610], [1260, 600]];
const rim = RAND.map(([x, y]) => [x, y]);
const wand = (dx, dy, col, sw) => s.path('M' + rim.map(([x, y]) => `${x + dx} ${y + dy}`).join('L') + `L1500 60L${-46 + dx} ${40 + dy}Z`, col, { sw });
wand(-16, 34, '#7d679c', 3);
for (let i = 1; i < rim.length; i++) { const [x0, y0] = rim[i - 1], [x1, y1] = rim[i]; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; flat(s, `M${x0 - 2} ${y0 + 3}L${mx - 4} ${my + 6}L${mx - 16} ${my + 34}L${x0 - 16} ${y0 + 30}Z`, '#9a84b8'); s.line(`M${mx - 4} ${my + 8}l-12 ${rr(R, 18, 30)}`, '#5d4a7c', 2); }
// Ebene
s.path('M-46 40Q120 22 260 36T520 34Q640 22 720 40T900 34Q980 48 1060 34T1220 40Q1340 26 1500 38V600L' + rim.slice().reverse().map(([x, y]) => `${x} ${y}`).join('L') + 'Z', C.fl, { sw: 3 });
s.line('M' + rim.slice(0, 20).map(([x, y]) => `${x + 2} ${y - 4}`).join('L'), C.flLL, 6);
s.line('M' + rim.slice(9, 20).map(([x, y]) => `${x} ${y - 1}`).join('L'), '#ffd469', 1.8, { op: 0.8 });

// ---- 3 Boden: Flieder, Rose zum Tor hin, Violett in der Ferne ----
for (const [x, y, rx, ry, col, op] of [[160, 130, 230, 100, C.flL, 0.8], [470, 210, 230, 130, C.flL, 0.7], [230, 430, 200, 130, C.flL, 0.6], [640, 500, 200, 110, C.roseL, 0.5], [600, 250, 260, 190, C.rose, 0.55], [760, 330, 220, 190, C.roseL, 0.8], [520, 380, 170, 110, C.rose, 0.35],
  [60, 300, 130, 190, C.flD, 0.55], [30, 560, 210, 90, C.flD, 0.75], [360, 620, 260, 60, C.flD, 0.6], [330, 60, 200, 40, C.flD, 0.4], [1090, 520, 220, 130, C.flD, 0.8], [860, 560, 130, 100, C.rose, 0.35], [120, 90, 100, 60, '#a9bcae', 0.28], [90, 480, 110, 60, '#a9bcae', 0.3]]) { patch(x, y, rx, ry, col, op * 0.62); patch(x + 10, y - 6, rx * 0.66, ry * 0.62, col, op * 0.6); }
// Felsplatten: grosse ruhige Flaechen mit heller Kante (Schichtfels)
function platte(cx, cy, rx, ry, seed) {
  const r = rng(seed), pts = [];
  for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2, k = rr(r, 0.78, 1.16); pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  flat(s, poly(pts.map(([x, y]) => [x - 3, y + 7])), C.flDD, 0.36); flat(s, poly(pts), C.flL, 0.5);
  const top = pts.filter(([, y]) => y < cy + ry * 0.1); if (top.length > 1) s.line('M' + top.map((p) => `${f1(p[0])} ${f1(p[1] + 1)}`).join('L'), C.flLL, 2.4, { op: 0.9 });
}
for (const [x, y, rx, ry, k] of [[360, 190, 70, 30, 1], [150, 330, 80, 42, 2], [560, 440, 92, 40, 3], [700, 200, 70, 34, 4], [210, 560, 92, 30, 5], [-4, 210, 38, 50, 6], [440, 560, 60, 26, 7], [1000, 560, 70, 40, 8], [620, 90, 70, 30, 9]]) platte(x, y, rx, ry, k * 13);

// ---- 4 Klopfringe: Gelaendestufen in Boegen ums Tor, mit Rissen ----
function stufenring(rad, a0, a1, tief, op = 1) {
  const span = a1 - a0;
  if (span * rad > 9000) { const m = a0 + span * rr(R, 0.4, 0.6); teil(rad, a0, m - 120 / rad, tief, op); teil(rad + rr(R, 8, 16), m + 200 / rad, a1, tief * 0.8, op); } else teil(rad, a0, a1, tief, op);
}
function teil(rad, a0, a1, tief, op) {
  const drin = (a) => { const [x, y] = ringPunkt(a, rad); return x > -10 && y > 58 && y < 596; };
  while (a0 < a1 && !drin(a0)) a0 += 1; while (a1 > a0 && !drin(a1)) a1 -= 1; if (a1 - a0 < 6) return;
  const n = Math.max(8, Math.round((a1 - a0) * rad / 950)), aussen = [], innen = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, k = Math.sin(Math.PI * i / n) ** 0.55; const z = rr(R, -4.5, 4.5) * Math.min(1, k * 1.6); aussen.push(ringPunkt(a, rad + z)); innen.push(ringPunkt(a, rad + z + tief * k * rr(R, 0.6, 1.25))); }
  const d = 'M' + aussen.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'L' + innen.slice().reverse().map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
  flat(s, d, '#907ab2', 0.55 * op);
  s.line('M' + innen.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L'), C.flX, 1.4, { op: 0.5 * op });
  s.line('M' + aussen.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L'), '#f4e8fa', 2.6, { op: 0.85 * op });
  s.line('M' + aussen.slice(1, -1).map((p) => `${f1(p[0] + 2)} ${f1(p[1])}`).join('L'), '#ffd98a', 1.4, { op: 0.9 * op });
  // Risse nach aussen
  for (let i = 2; i < n - 1; i += 4) { const a = a0 + (a1 - a0) * (i + R() * 0.6) / n; let d2 = 'M' + ringPunkt(a, rad + tief * 0.6).map(f1).join(' '); for (let j = 1; j <= 3; j++) d2 += 'L' + ringPunkt(a + rr(R, -1.2, 1.2) * 300 / rad, rad + tief * 0.6 + j * rr(R, 7, 12)).map(f1).join(' '); s.line(d2, C.flX, 1.6, { op: 0.6 * op }); }
}
stufenring(170, 100, 150, 13); stufenring(172, 168, 222, 11);
stufenring(290, 95, 128, 14); stufenring(296, 138, 186, 15); stufenring(286, 196, 236, 12);
stufenring(430, 112, 160, 17); stufenring(440, 168, 214, 18);
stufenring(580, 101, 137, 18); stufenring(590, 147, 192, 20); stufenring(574, 201, 226, 15);
stufenring(740, 128, 166, 22); stufenring(752, 173, 207, 22);
stufenring(930, 143, 172, 24); stufenring(940, 179, 205, 22); stufenring(1110, 157, 201, 24);
// Kiesel und Gesteinsstriche
for (let i = 0; i < 150; i++) {
  const x = rr(R, -20, 1220), y = rr(R, 50, 610);
  if (!farPath(x, y, 30) || (inField(x, y) && onObst(x, y, 10))) continue;
  if (R() < 0.6) s.line(`M${f1(x)} ${f1(y)}l${f1(rr(R, 6, 13))} ${f1(rr(R, -3, 1))}l${f1(rr(R, 3, 7))} ${f1(rr(R, 1, 4))}`, R() < 0.5 ? C.flDD : C.flLL, 1.7, { op: 0.75 });
  else s.ell(x, y, rr(R, 2, 3.6), rr(R, 1.4, 2.4), R() < 0.5 ? C.flLL : C.flD, { stroke: C.flX, sw: 1 });
}

// ---- 5 Der grosse Berg hinter dem Tor ----
for (const [r, o] of [[210, 0.12], [165, 0.14], [122, 0.18], [86, 0.22]]) s.ell(862, 90, r, r * 0.86, '#fff0c4', { op: o });
s.path('M596 46Q622 30 640 8Q662 -26 700 -22Q736 -20 752 6L760 50Q700 36 668 44Z', '#d9cce8', { sw: 2.8 });
flat(s, 'M700 -20Q734 -18 750 6L757 46L722 40Q730 8 700 -20Z', '#b7a6cd'); s.line('M620 30Q642 0 662 -14Q682 -26 704 -21', '#ffe3a8', 3);
const BERG = 'M668 44Q700 36 712 8Q730 -40 782 -34Q820 -66 884 -58Q940 -50 962 -12Q1000 -30 1036 6Q1066 40 1074 90Q1106 108 1120 160Q1160 190 1170 260Q1214 300 1226 382Q1262 430 1280 520L1180 530Q1140 470 1090 476Q1054 430 1010 440L976 330L976 300H760Q736 250 742 196Q716 170 724 130Q690 100 668 44Z';
wurf(s, 1090, 440, 200, 70, 0.3);
s.path(BERG, '#e4dbee', { sw: 3.6 });
// Lichtseite links, Schattenfacetten rechts
flat(s, 'M712 12Q730 -34 782 -28Q800 -20 790 20L760 60L762 130L742 196Q718 170 726 130Q692 96 672 46Q700 40 712 12Z', '#f4eef8');
flat(s, 'M962 -8Q1000 -24 1032 8Q1062 40 1070 92Q1102 110 1116 162Q1156 192 1166 262Q1210 302 1222 384Q1258 430 1274 514L1184 522Q1150 440 1120 410Q1140 350 1092 300Q1106 230 1052 200Q1062 130 1010 104Q1018 50 962 -8Z', '#b7a6cd');
flat(s, 'M1070 100Q1102 112 1114 162Q1150 190 1162 260Q1200 300 1214 380L1176 372Q1166 310 1128 280Q1134 220 1094 196Q1100 140 1070 100Z', '#9b86b9');
flat(s, 'M988 120Q1040 140 1040 196Q1090 224 1080 300Q1120 350 1100 420Q1064 410 1046 370Q1060 300 1012 270Q1030 200 984 176Z', '#cdbfe0');
for (const d of ['M1012 40Q1040 90 1036 130', 'M1076 130l-14 40l12 20', 'M1140 250Q1130 300 1150 330', 'M1110 380l20 26l-4 30', 'M734 70l20 30l-6 30', 'M990 200l24 40', 'M1190 420q10 40 -6 70']) s.line(d, '#8a74a6', 2.2);
for (const d of ['M712 10Q730 -36 782 -32Q820 -62 884 -54Q940 -46 960 -10Q1000 -26 1034 8', 'M668 46Q690 100 724 130']) s.line(d, '#ffe3a8', 3.2);
// Schichtbaender
for (const d of ['M986 92Q1040 96 1086 130', 'M990 232Q1060 236 1130 272', 'M992 346Q1070 356 1180 372', 'M1010 440Q1100 436 1200 470']) { s.line(d, '#9b86b9', 3.2, { op: 0.7 }); s.line(d.replace(/(\d+)Q/, (m, v) => `${+v - 3}Q`), '#fbf6ff', 2, { op: 0.8 }); }
flat(s, 'M722 40Q740 20 752 34L742 70L766 104L748 150L762 200L750 240L770 300H750Q738 250 744 196Q718 170 728 130Q706 100 696 66Z', '#b7a6cd');
flat(s, 'M790 -30Q772 6 788 26L764 52L776 96L756 112Q752 40 790 -30Z', '#cdbfe0');
flat(s, 'M924 -46Q960 -40 962 -8Q1000 -24 1024 4L990 16L1000 58L972 84L974 40L946 22Z', '#b7a6cd');
flat(s, 'M960 130L990 160L974 220L1000 268L976 300V330L962 290Z', '#9b86b9');
for (const d of ['M742 70L766 104L748 150L762 200', 'M962 -8Q986 14 1000 58L972 84', 'M990 160L974 220L1000 268', 'M776 96L752 126', 'M790 -30Q772 6 788 26L764 52']) s.line(d, '#6b578a', 2.4);
s.line('M724 36Q742 -28 782 -30', '#fff6e0', 3);
// Wolkenbaender um den Berg
wolke(s, 1108, 196, 150, 30, 21); wolke(s, 1176, 330, 170, 34, 22); wolke(s, 702, 62, 108, 24, 23);

// ---- 6 Weg: Erdweg in fuenf Lagen ----
s.path(PD.groove, '#4a2a2a', N); s.path(PD.edge, '#68402f', N); s.path(PD.earth, '#83543f', N); s.path(PD.mid, '#99694f', N);
const cl = PD.cl;
for (let i = 0; i < 190; i++) {
  const k = Math.floor(R() * cl.length), p = cl[k], nn = PD.nrm[k], off = rr(R, -11, 11);
  const x = p[0] + nn[0] * off, y = p[1] + nn[1] * off, kind = R();
  if (kind < 0.5) s.ell(x, y, rr(R, 1.4, 2.6), rr(R, 1, 1.8), R() < 0.5 ? '#b78a72' : '#68402f', { op: R() < 0.5 ? 0.8 : 0.55 });
  else if (kind < 0.8) s.line(`M${f1(x - 5)} ${f1(y)}q5 -2.4 10 0`, '#b78a72', 1.8, { op: 0.6 });
  else s.ell(x, y, rr(R, 3, 5), rr(R, 1.6, 2.6), '#4a2a2a', { op: 0.18 });
}
for (let k = 14; k < cl.length - 12; k += 17) { const p = cl[k], nn = PD.nrm[k], side = (k / 17) % 2 ? 6 : -6; s.ell(p[0] + nn[0] * side, p[1] + nn[1] * side, 2.4, 3.6, '#4a2a2a', { op: 0.3 }); }
// Goldsaum am Wegrand, wo das Licht ihn trifft
for (let k = cl.length - 2; k > cl.length - 120; k -= 9) { const p = cl[k]; s.ell(p[0] + 6, p[1] - 4, 2.2, 1.6, '#ffd98a', { op: 0.6 * (1 - (cl.length - k) / 130) }); }

// ---- 7 Alte Fliesen (Tempelboden, vom Klopfen verschoben), bebaubar ----
function mosaik(cx, cy, w, h, seed, shift, turn) {
  const q = rng(seed), g = 6.6, loc = new S(), x0 = cx - w / 2, y0 = cy - h / 2, nx = Math.round(w / g), ny = Math.round(h / g);
  loc.path(blob(cx, cy, w * 0.64, h * 0.68, 12, 0.14, q), C.flX, { ...N, op: 0.2 });
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const u = (i + 0.5) / nx * 2 - 1, v = (j + 0.5) / ny * 2 - 1;
    if (Math.hypot(u, v) > 1.14 + q() * 0.14 || q() < 0.09) continue;
    const ring = Math.hypot(u * w / h, v), aussen = i === 0 || j === 0 || i === nx - 1 || j === ny - 1;
    const col = aussen ? '#f6e8cd' : (i === 1 || j === 1 || i === nx - 2 || j === ny - 2) ? ((i + j) % 2 ? '#50777a' : '#f2c14e') : ring < 0.42 ? '#f2c14e' : ring < 0.8 ? '#77a6a2' : '#f6e8cd';
    const br = u > 0.18 ? shift : 0;
    loc.rect(x0 + i * g + 0.6 + br * 0.8, y0 + j * g + 0.6 + br * 0.4, g - 1.2, g - 1.2, 1, col, { op: 0.66 });
  }
  loc.line(`M${cx + w * 0.1} ${y0 - 4}l6 ${h * 0.3}l-5 ${h * 0.25}l7 ${h * 0.45}`, '#6b578a', 2, { op: 0.7 });
  dreh(loc, [cx, cy], [cx, cy], turn).forEach((e) => s.add(e));
}
mosaik(330, 232, 72, 50, 5, 7, -11); mosaik(622, 166, 92, 62, 8, 9, 9); mosaik(585, 500, 68, 46, 27, 6, -16); mosaik(-10, 430, 56, 40, 3, 6, 14); mosaik(470, 392, 50, 38, 4, 5, -20);

// warmer Widerschein des Tors auf dem Fels (bleibt, die Strahlen kommen als Figur darueber)
for (const [x, y, rx, ry, o] of [[760, 340, 190, 110, 0.14], [800, 320, 110, 66, 0.2], [640, 400, 170, 90, 0.1]]) patch(x, y, rx, ry, '#ffcf8a', o);
// Bergkraut in Gruppen
for (const [x, y] of [[20, 180], [36, 190], [-14, 196], [250, 148], [262, 156], [500, 262], [512, 270], [306, 330], [700, 236], [714, 228], [470, 596], [488, 590], [250, 602], [40, 388], [54, 396], [730, 560], [748, 552], [380, 36], [640, 56], [-20, 580], [1000, 610], [1040, 500], [1020, 508], [680, 590], [130, 620]]) if (farPath(x, y, 30) && !onObst(x, y, 8)) kraut(s, x, y, inField(x, y) ? 0.9 : 1.2);

// ---- 8 Treppe (lang, von den Wolken herauf) ----
// Treppe: 11 Stufen vom Podest nach unten rechts in die Wolken
const L0 = [[776, 330], [800, 372], [826, 410], [852, 450], [868, 510], [880, 590], [892, 680]], R0 = [[966, 330], [972, 372], [982, 410], [990, 450], [1006, 510], [1024, 590], [1046, 680]];
const lerpY = (P, y) => { let i = 1; while (i < P.length - 1 && P[i][1] < y) i++; const t = (y - P[i - 1][1]) / (P[i][1] - P[i - 1][1]); return P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t; };
flat(s, 'M' + R0.map(([x, y]) => `${x + 4} ${y}`).join('L') + 'L' + R0.slice().reverse().map(([x, y]) => `${x + 44} ${y + 16}`).join('L') + 'Z', C.flX, 0.34);
let yy = 332, k = 0;
while (yy < 672) {
  const h = 18 + k * 1.6, x0 = lerpY(L0, yy), x1 = lerpY(R0, yy), x0b = lerpY(L0, yy + h), x1b = lerpY(R0, yy + h);
  s.path(poly([[x0, yy], [x1, yy], [x1b + 2, yy + h], [x0b - 2, yy + h]]), C.cr, { sw: 2.4 });
  flat(s, poly([[x0b - 1, yy + h * 0.62], [x1b + 1, yy + h * 0.62], [x1b, yy + h - 1], [x0b, yy + h - 1]]), C.crD);
  s.line(`M${f1(x0 + 4)} ${f1(yy + 3)}H${f1(x1 - 4)}`, C.crL, 2.6);
  if (k % 2) s.line(`M${f1(x0 + rr(R, 30, 130))} ${f1(yy + 3)}l-4 ${f1(h * 0.55)}`, C.crS, 1.8);
  yy += h; k++;
}
// Wangen mit Goldkugeln
for (const [P, q] of [[L0, -1], [R0, 1]]) { const d = 'M' + P.map(([x, y]) => `${x + q * 4} ${y}`).join('L'); s.line(d, INK, 13); s.line(d, C.cr, 8); s.line(d, '#ffd469', 2); for (const [x, y] of [P[1], P[3], P[5]]) { s.path(`M${x + q * 4 - 8} ${y + 4}V${y - 12}H${x + q * 4 + 8}V${y + 4}Z`, C.cr, { sw: 2.4 }); s.circ(x + q * 4, y - 18, 6.5, C.gold, { stroke: INK, sw: 2 }); s.circ(x + q * 4 - 2, y - 20, 1.8, C.crL, N); } }

// ---- 9 Das Lichttor: Tempel von der Weltkarte, von nahem ----
// Podest mit zwei Sockelstufen
s.path('M748 292H974L984 320H738Z', C.cr, { sw: 3.2 });
s.path('M738 320H984L982 338H742Z', C.crD, { sw: 3 });
flat(s, 'M752 296H970L972 303H750Z', C.crD, 0.7);
s.line('M742 320H980', C.crL, 3); s.line('M806 296l-6 22M910 296l6 22', C.crS, 1.8);
// Goldene Fluegel hinter Giebel und Pfeilern
fluegel(s, 792, 128, -1, 60, 82); fluegel(s, 924, 128, 1, 52, 82);
// Kuppel (petrol, goldene Rippen, Laterne)
s.path('M798 92Q798 26 858 14Q918 26 918 92Z', C.petL, { sw: 3.2 });
flat(s, 'M806 86Q810 36 854 20Q830 42 828 86Z', C.tuerk);
flat(s, 'M876 24Q912 44 914 88H892Q894 46 876 24Z', C.pet);
for (const d of ['M858 16Q830 40 826 88', 'M858 16V60', 'M858 16Q886 40 890 88']) s.line(d, C.gold, 3);
s.line('M812 50Q818 32 842 22', C.crL, 3);
s.ell(858, 13, 11, 6, C.gold, { stroke: INK, sw: 2 }); s.ell(858, 4, 5, 9, C.glutL, { stroke: INK, sw: 2 });
// Tempelwand hinter dem Bogen
s.path('M782 100H934V294H782Z', C.pet, { sw: 3 });
flat(s, 'M786 104H800V290H786Z', C.petL); flat(s, 'M916 104H930V290H916Z', C.petD);
// Tuer-Oeffnung: tiefes warmes Dunkel (Fluegel und Riegel sind Figuren)
const arch = [[G.xL, G.bottom], [G.xL, G.spring]]; for (let x = G.xL + 4; x < G.xR; x += 4) arch.push([x, yArch(x)]); arch.push([G.xR, G.spring], [G.xR, G.bottom]);
flat(s, poly(arch), '#4a3452');
// Bogenlaibung aus Keilsteinen
const ring = (a, r) => { const t = a * Math.PI / 180; return [G.cx + Math.cos(t) * r, G.spring + Math.sin(t) * r * 1.03]; };
for (let i = 0; i < 9; i++) { const a0 = 180 + i * 20, a1 = a0 + 20; s.path(poly([ring(a0, 64), ring(a0 + 10, 64), ring(a1, 64), ring(a1, 79), ring(a0 + 10, 80), ring(a0, 79)]), i % 2 ? C.cr : '#ead8b8', { sw: 2.2 }); }
s.path('M848 86H868L865 108H851Z', C.gold, { sw: 2.4 });
O.glyphs(s, [[858, 97]], 0.9, C.goldD, 1);
// Pfeiler: kannelierte Saeulen mit goldenen ionischen Kapitellen
saeule(s, 780, 296, 172, 27, { wurf: false }); saeule(s, 936, 296, 172, 27, { wurf: false });
s.line('M768 290V140', '#ffd469', 1.8); 
// Gebaelk und Giebel mit Petrolfeld und goldener Sonnenscheibe
s.path('M762 112H954L952 126H764Z', C.cr, { sw: 2.8 }); flat(s, 'M766 120H950V124H766Z', C.crD);
s.path('M756 112L858 46L960 112Z', C.cr, { sw: 3.4 });
s.path('M780 105L858 56L936 105Z', C.pet, { sw: 2.4 });
for (const [a, b] of [[800, 1], [814, 1.5], [826, 1], [890, 1], [902, 1.5], [916, 1]]) flat(s, `M${a - 6 * b} ${103}L${a} ${103 - 8 * b}L${a + 5 * b} ${103}Z`, C.gold);
s.line('M760 109L858 46L956 109', C.crL, 3); s.line('M764 112L858 51', '#ffd469', 1.6);
s.circ(858, 84, 15, C.gold, { stroke: INK, sw: 2.4 }); s.circ(858, 84, 9, '#e8813c', { stroke: INK, sw: 1.6 }); funke(s, 858, 84, 1.1, C.crL);
for (const [x, y] of [[858, 40], [758, 106], [958, 106]]) { s.path(`M${x} ${y - 12}Q${x + 8} ${y - 2} ${x} ${y + 6}Q${x - 8} ${y - 2} ${x} ${y - 12}Z`, C.gold, { sw: 2 }); }
// Schwelle
s.path('M786 292H930V300H786Z', C.gold, { sw: 2 });
// Schattiges Kraut und kleine Zeichen am Torfuss
brocken(s, 988, 300, 0.9, 3); brocken(s, 1010, 346, 0.7, 4); brocken(s, 700, 130, 0.9, 5); brocken(s, 716, 96, 0.6, 6); brocken(s, 748, 390, 0.75, 7); brocken(s, 752, 436, 0.95, 8);
// Zwei Feuerschalen-Lampen am Podest
for (const x of [750, 972]) { s.path(`M${x - 4} 292L${x - 2} 270H${x + 2}L${x + 4} 292Z`, C.pet, { sw: 2 }); s.path(`M${x - 11} 262Q${x} 276 ${x + 11} 262Z`, C.gold, { sw: 2 }); for (const [r, o] of [[17, 0.16], [10, 0.25]]) s.circ(x, 255, r, C.glut, { op: o }); s.path(`M${x} 246Q${x + 7} 256 ${x} 262Q${x - 7} 256 ${x} 246Z`, C.glutL, { sw: 1.6 }); }
// Bergarm rechts der Treppe
for (const [x, y, k] of [[1060, 420, 1.6], [1046, 470, 1.1], [1096, 560, 1.4], [1150, 590, 1.1], [1200, 540, 1.6]]) brocken(s, x, y, k, 9);
zypresse(s, 1028, 250, 1.1); zypresse(s, 1052, 272, 0.85); zypresse(s, 1070, 566, 1.3); zypresse(s, 1100, 590, 0.9); kraut(s, 1036, 300, 1.4); kraut(s, 1062, 610, 1.3);

// ---- 10 Die Bauten in der Ebene ----
const wehe = (cx, y, w, h) => { flat(s, `M${cx - w / 2} ${y}Q${cx - w * 0.22} ${y - h} ${cx + w * 0.06} ${y - h * 0.6}Q${cx + w * 0.3} ${y - h} ${cx + w / 2} ${y}Q${cx} ${y + h * 0.5} ${cx - w / 2} ${y}Z`, C.flL, 0.97); s.line(`M${cx - w * 0.4} ${y - h * 0.28}Q${cx - w * 0.2} ${y - h * 0.9} ${cx + w * 0.04} ${y - h * 0.55}`, C.flLL, 2.2); };
// 10a Tempelrest am Eingang: drei Saeulen, gefallener Giebelstein
wurf(s, 232, 170, 90, 46, 0.2);
s.path('M172 172H258L262 184H168Z', C.crD, { sw: 2.6 }); s.path('M178 158H252L258 172H172Z', C.cr, { sw: 2.6 }); s.line('M182 162H246', C.crL, 2.6);
saeule(s, 188, 160, 70, 17); saeule(s, 236, 162, 48, 17, { bruch: true }); saeule(s, 208, 186, 96, 20);
s.path('M224 188L256 176L252 200L224 206Z', C.cr, { sw: 2.6 }); s.path('M232 190L250 182L248 194L232 199Z', C.pet, { sw: 1.8 }); s.circ(240, 191, 3.4, C.gold, { stroke: INK, sw: 1 });
wehe(208, 204, 92, 12); kraut(s, 178, 202, 1.1); kraut(s, 252, 208, 1);
// 10b Zypressen und ein alter Olivenbaum am Eingang, Trockenmauer
for (const [x, y, k] of [[58, 112, 1.05], [80, 126, 0.8]]) zypresse(s, x, y, k);
R1.olive(s, 106, 154, 0.74);
for (const [x, y, w] of [[62, 168, 20], [83, 172, 18], [72, 160, 17]]) s.path(blob(x, y, w / 2, 7, 7, 0.2, R), C.flL, { sw: 1.8 });
kraut(s, 118, 168, 1.1); kraut(s, 52, 140, 1);
// 10c Saeule oben: ganz, liegend, das goldene Kapitell abgerollt
function liegt(cx, cy, deg, k) { const loc = new S(); R1.saeuleLiegt(loc); wurf(s, cx - 30, cy + 8, 60, 24, 0.16); wurf(s, cx + 40, cy + 10, 60, 24, 0.16); dreh({ o: loc.o.slice(1) }, [445, 96], [cx, cy], deg, k).forEach((e) => s.add(e)); }
liegt(370, 90, 9, 1.02);
for (const [x, y] of [[322, 80], [352, 88]]) s.line(`M${x} ${y - 19}q5 19 0 38`, C.gold, 4);
wehe(330, 120, 70, 10); wehe(432, 126, 60, 9); kraut(s, 302, 126, 1.1); kraut(s, 450, 122, 1);
// 10d unten: zerfallene Saeule, die Trommeln wie Muehlsteine gerollt, eine steht noch als Stumpf
function trommel(x, y, r, lean) { wurf(s, x, y + r * 0.6, r * 1.6, r * 1.3, 0.2); s.path(`M${x - r} ${y}C${x - r} ${y - r * 1.2} ${x + r} ${y - r * 1.2} ${x + r} ${y}L${x + r + lean} ${y + 8}C${x + r + lean} ${y + r + 8} ${x - r + lean} ${y + r + 8} ${x - r + lean} ${y + 8}Z`, C.crD, { sw: 2.6 }); s.ell(x, y, r, r * 0.9, C.cr, { stroke: INK, sw: 2.6 }); s.ell(x, y, r * 0.66, r * 0.6, null, { stroke: C.crD, sw: 2.4 }); s.ell(x, y, r * 0.22, r * 0.2, C.gold, { stroke: INK, sw: 1.4 }); for (let i = 0; i < 8; i++) { const a = i * 0.785 + lean * 0.1; s.line(`M${f1(x + Math.cos(a) * r * 0.74)} ${f1(y + Math.sin(a) * r * 0.66)}L${f1(x + Math.cos(a) * r * 0.94)} ${f1(y + Math.sin(a) * r * 0.85)}`, C.crS, 1.8); } s.line(`M${x - r * 0.8} ${y - r * 0.4}Q${x - r * 0.4} ${y - r * 0.85} ${x} ${y - r * 0.88}`, C.crL, 2.6); }
saeule(s, 316, 508, 54, 30, { bruch: true });
trommel(358, 488, 19, -4); trommel(398, 500, 17, 5); 
s.path('M420 492Q434 484 448 490L446 500Q434 496 422 502Z', C.crL, { sw: 2.2 }); s.path('M422 500H446L444 508H424Z', C.gold, { sw: 2 }); for (const x of [421, 447]) { s.circ(x, 500, 6, C.cr, { stroke: INK, sw: 1.8 }); s.circ(x, 500, 2, C.crS, N); }
s.path('M372 522L392 512L404 524L384 529Z', C.cr, { sw: 2 });
wehe(318, 514, 60, 10); wehe(382, 522, 80, 9); kraut(s, 296, 516, 1); kraut(s, 432, 522, 1.1);
// 10e Ein herabgestuerzter Tempelfluegel: ragt schraeg aus dem Fels, der Schaft gebrochen
wurf(s, 90, 446, 76, 66, 0.26);
{ const L = new S(); fluegel(L, 0, 0, -1, 74, 84); L.path('M-6 -44Q20 -40 22 -8Q22 30 6 44L-6 34Z', C.cr, { sw: 2.6 }); L.circ(7, -4, 12, C.gold, { stroke: INK, sw: 2.2 }); O.glyphs(L, [[7, -4]], 0.8, '#8a5a1e', 1); L.line('M14 -30l-8 12l8 8l-5 14', C.crS, 1.8);
  dreh(L, [0, 0], [112, 406], -24).forEach((e) => s.add(e)); }
s.path('M44 452L58 432L74 440L88 424L108 436L128 428L142 448Q96 466 44 452Z', C.fl, { sw: 2.6 });
flat(s, 'M50 448L60 434L74 442L88 427L106 438Q80 442 50 448Z', C.flLL);
for (const [x, y, k] of [[52, 452, 1.2], [92, 450, 0.9], [134, 450, 1.2]]) kraut(s, x, y, k);
// 10f Der sechste Stuhl, versunken und staubig (Form wie auf der Weltkarte)
const TH = new S();
TH.path('M-38 6V-84Q-36 -118 0 -120Q36 -118 38 -84V6Z', C.cr, { sw: 3.4 });
TH.path('M-27 4V-80Q-25 -106 0 -107Q25 -106 27 -80V4Z', C.crD, { sw: 2.6 });
TH.line('M-33 -84Q-30 -112 -2 -115', C.crL, 3.4); TH.circ(0, -82, 12, C.pet, { stroke: INK, sw: 2.4 }); TH.circ(0, -82, 9, null, { stroke: C.gold, sw: 2 }); TH.line('M-3.6 -85.6L3.6 -78.4M3.6 -85.6L-3.6 -78.4M0 -88V-76', C.glutL, 2.2); // Sternrune (karawanenrast/quelle/objekte.mjs), kein Buchstabe
TH.path('M-46 4H46L49 22H-49Z', C.cr, { sw: 3 }); TH.path('M-45 22H45V42H-45Z', C.crD, { sw: 2.8 }); TH.line('M-42 8H42', C.crL, 3);
for (const k of [-1, 1]) { TH.path(`M${k * 39} -28H${k * 55}L${k * 57} 40H${k * 41}Z`, C.cr, { sw: 3 }); TH.path(`M${k * 34} -38Q${k * 47} -46 ${k * 62} -38L${k * 59} -26H${k * 37}Z`, C.gold, { sw: 2.4 }); TH.line(`M${k * 48} -18V30`, C.crD, 2.6); }
TH.line('M-10 24l-6 10l5 8M22 -40l8 14l-4 12', C.crS, 1.8);
wurf(s, 690, 590, 100, 64, 0.3);
dreh(TH, [0, 0], [688, 556], -5, 0.95).forEach((e) => s.add(e));
wehe(670, 596, 132, 20); kraut(s, 628, 594, 1.3); kraut(s, 748, 598, 1.2); kraut(s, 716, 604, 0.9);
for (const [x, y] of [[660, 470], [724, 520], [640, 520]]) funke(s, x, y, 0.8, C.glutL, 0.9);
// 10g Reiselager der Pilger
wurf(s, 74, 586, 80, 40, 0.2);
R1.zelt(s, 70, 590, 60, 46); R1.zelt(s, 116, 572, 36, 30, C.cr, '#50777a'); R1.amphore(s, 30, 598, 0.8); R1.amphore(s, 44, 602, 0.62); R1.reisender(s, 116, 602, '#8a5fb0'); R1.reisender(s, 22, 570, '#3f78a8');
// ---- 11 Rand: Zypressen, Felsen, Felsnadeln im Wolkenmeer ----
function nadel(x, y, w, h, seed) { const r = rng(seed); s.path(`M${x - w / 2} ${y}L${x - w * 0.42} ${y - h * 0.7}L${x - w * 0.16} ${y - h}L${x + w * 0.22} ${y - h * 0.92}L${x + w * 0.46} ${y - h * 0.55}L${x + w / 2} ${y}Z`, C.flD, { sw: 3 }); flat(s, `M${x - w * 0.4} ${y - h * 0.68}L${x - w * 0.14} ${y - h * 0.96}L${x} ${y - h * 0.6}L${x - w * 0.14} ${y - 4}L${x - w * 0.46} ${y - 4}Z`, C.flL); s.line(`M${x - w * 0.14} ${y - h}L${x + w * 0.22} ${y - h * 0.92}L${x + w * 0.46} ${y - h * 0.55}`, '#ffd469', 2.2); zypresse(s, x + rr(r, -4, 8), y - h * 0.93, 0.7); wolke(s, x + 4, y + 4, w * 2, 26, seed + 1, { col: '#ece0f0', unter: '#b7a2d0', saum: false }); }
nadel(-206, 196, 64, 110, 31); nadel(-270, 560, 82, 150, 33); nadel(-150, 386, 40, 66, 35);
for (const [x, y, k] of [[-6, 74, 0.95], [14, 90, 0.7], [-30, 252, 0.8], [6, 274, 1], [-24, 500, 0.9], [200, 40, 0.7], [224, 34, 0.55], [690, 36, 0.6], [160, 634, 1], [184, 642, 0.75], [560, 646, 0.95], [1140, 120, 1], [1166, 134, 0.8]]) zypresse(s, x, y, k);
for (const [x, y, k] of [[8, 316, 0.8], [-24, 120, 0.7], [290, 624, 0.8], [620, 630, 0.6], [560, 40, 0.5], [130, 36, 0.6]]) brocken(s, x, y, k, 11);
for (const [x, y] of [[24, 320], [-8, 540], [320, 630], [600, 636], [170, 42], [1130, 150]]) kraut(s, x, y, 1.3);
// Wolken am fernen Rand der Ebene, zum Berg hin (wie das Wolkenband der Weltkarte)
for (const [x, y, w, h, k] of [[120, 40, 120, 20, 61], [624, 46, 130, 30, 62], [694, 74, 84, 24, 63]]) wolke(s, x, y, w, h, k);
// Wolkenband vorn, unterhalb und links der Ebene
for (const [x, y, w, h, k] of [[-108, 108, 130, 30, 41], [-112, 322, 150, 36, 42], [-96, 620, 170, 40, 43], [20, 684, 190, 30, 44], [260, 692, 230, 34, 45], [440, 680, 150, 24, 46], [700, 692, 240, 32, 47], [900, 682, 150, 30, 48], [1010, 672, 210, 40, 49], [1196, 616, 180, 40, 50]]) wolke(s, x, y, w, h, k);

fs.writeFileSync(OUT + 'orogas-klopft-scene.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${s}\n</svg>\n`);
console.log('scene', s.o.length);
