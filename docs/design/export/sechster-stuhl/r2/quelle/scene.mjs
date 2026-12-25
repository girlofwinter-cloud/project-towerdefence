// Der sechste Stuhl, Runde 2: die Riesentafel des Goetterbergs zum Festabend (blaue Stunde).
import fs from 'fs';
import { C, S, smooth, blob, rng, rr, f1, T, OX, OY } from './lib.mjs';
import { pathData, distToPath } from './weg.mjs';
import { HIN, SEATS, pruefe } from './geo.mjs';
import * as R1 from './sdr/objekte.mjs';
import { C as SC } from './sdr/lib.mjs';
import { dreh } from './dreh.mjs';
import { INK, N, flat, poly, wurf, wolke, brocken, zypresse, kraut, saeule, fluegel, funke } from './teile.mjs';
import { GODC, sigil, schale, sessel } from './teile2.mjs';
import { runen } from './runen.mjs';
Object.assign(SC, { shade: '#5c467f', m: '#ead3ae', mL: '#f6e8cd', mD: '#c7ad88', mS: '#a78a86', mLine: '#7a5f66', olive: '#8fa67e', oliveD: '#5d7762', oliveL: '#bccb9c', cream: '#f3dcc0', door: '#3f4a5c' });
export const OUT = new URL('../', import.meta.url).pathname;
export const RANDSCHALEN = [[20, 214, 1], [18, 440, 1.15], [880, 210, 1], [884, 466, 1.15], [212, 626, 0.9], [662, 628, 0.9]];
const s = new S(); const R = rng(606);
const PD = pathData();
const OB = [...pruefe().hin].map((k) => k.split(',').map(Number));
const onObst = (x, y, m = 6) => OB.some(([c, r]) => x > OX + c * T - m && x < OX + c * T + T + m && y > OY + r * T - m && y < OY + r * T + T + m);
const farPath = (x, y, m = 30) => distToPath(PD.cl, x, y) > m;
const patch = (cx, cy, rx, ry, col, op, n = 10, j = 0.2) => flat(s, blob(cx, cy, rx, ry, n, j, R), col, op);

// ---- 1 Himmel: blaue Stunde ringsum, Glut am Horizont, darunter das Wolkenmeer ----
const baender=[[-340,'#323f6e'],[-60,'#3f4d80'],[-6,'#565a90'],[16,'#80689c'],[34,'#b57697'],[50,'#e28a7c'],[64,'#ffb06e'],[76,'#ffd596'],[88,'#f0a088'],[100,'#c08598'],[130,'#9a78a4'],[190,'#7f6da0'],[280,'#6b6398'],[380,'#5b598e'],[480,'#4e5184'],[580,'#454a7c']];
baender.forEach(([y,col],i)=>{const n=baender[i+1]?.[0]??760;flat(s,`M-700 ${y}Q-200 ${y-5} 450 ${y+2}T1600 ${y-2}V${n+10}H-700Z`,col);});
for (let i = 0; i < 260; i++) { const seite = i % 3; const x = seite === 0 ? rr(R, -340, 1240) : seite === 1 ? rr(R, -340, 0) : rr(R, 900, 1240), y = seite === 0 ? -8 + 36 * R() ** 1.4 : rr(R, -8, 40); if (x > 290 && x < 610) continue; s.circ(x, y, rr(R, 0.6, 1.6), i % 5 ? '#fff6d8' : '#bfeaff', { ...N, op: rr(R, 0.55, 1) }); }
for (const [x, y, k] of [[36, 8, 0.9], [182, 2, 1.1], [724, 6, 1], [868, 16, 0.7], [-120, 4, 1.1], [1050, 2, 1.2], [240, 22, 0.55], [672, 20, 0.6], [-52, 24, 0.6], [930, 6, 0.8]]) funke(s, x, y, k, '#fff6a1');
// Wolkenmeer seitlich und unten, Kanten vom Festlicht angeleuchtet
for (const [x, y, w, h, k] of [[-250, 140, 220, 38, 1], [-130, 250, 180, 32, 2], [-240, 390, 250, 46, 3], [-100, 500, 170, 36, 4], [-210, 640, 300, 52, 5], [1070, 140, 210, 40, 6], [1190, 270, 210, 38, 7], [1060, 420, 210, 42, 8], [1180, 570, 230, 46, 9]]) wolke(s, x, y, w, h, k, { col: '#9b88b8', unter: '#6e6599', linie: '#4f4a7e', saum: k % 2 === 0 });
// ferne Gipfel, Goldsaum links
for (const [cx, base, w, h] of [[-120, 74, 190, 48], [20, 66, 130, 30], [840, 66, 150, 34], [970, 78, 210, 52]]) {
  s.path(`M${cx - w / 2} ${base}C${cx - w * 0.28} ${base - h * 0.25} ${cx - w * 0.16} ${base - h} ${cx} ${base - h}C${cx + w * 0.16} ${base - h} ${cx + w * 0.28} ${base - h * 0.3} ${cx + w / 2} ${base}Z`, '#7a6596', { stroke: '#4f3d70', sw: 2 });
  flat(s, `M${cx} ${base - h + 2}C${cx + w * 0.15} ${base - h + 4} ${cx + w * 0.27} ${base - h * 0.3} ${cx + w * 0.48} ${base - 2}H${cx + w * 0.16}Q${cx + w * 0.2} ${base - h * 0.5} ${cx} ${base - h + 2}Z`, '#62507f');
  s.line(`M${cx - w * 0.19} ${base - h * 0.66}C${cx - w * 0.12} ${base - h * 0.96} ${cx - w * 0.04} ${base - h} ${cx} ${base - h + 1}`, '#ffcf8a', 2.4);
}

// ---- 2 Hochebene: Fliederfels ----
const RAND = [[-12, 50], [6, 96], [-22, 168], [4, 236], [-28, 312], [0, 384], [-24, 462], [8, 524], [-8, 578], [30, 622], [120, 634], [236, 628], [322, 640]];
const RAND2 = [[578, 640], [690, 626], [810, 640], [872, 616], [912, 570], [886, 500], [920, 432], [892, 360], [926, 282], [896, 206], [918, 130], [902, 52]];
const rim = [...RAND, [450, 636], ...RAND2];
const unten = [...RAND, [450, 636], ...RAND2.slice(0, 5)];
s.path('M' + rim.map(([x, y]) => `${x} ${y + 34}`).join('L') + 'Z', '#4f4274', { sw: 3 });
for (let i = 1; i < unten.length; i++) { const [x0, y0] = unten[i - 1], [x1, y1] = unten[i]; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; flat(s, `M${x0 - 1} ${y0 + 4}L${mx} ${my + 8}L${mx - 10} ${my + 34}L${x0 - 8} ${y0 + 30}Z`, '#66558a'); s.line(`M${mx} ${my + 9}l-8 ${f1(rr(R, 14, 24))}`, '#33284f', 2); }
s.path('M' + rim.map(([x, y]) => `${x} ${y}`).join('L') + 'Q820 40 700 48T450 46T200 48T-12 50Z', '#977fb6', { sw: 3 });
s.line('M' + unten.map(([x, y]) => `${x + 2} ${y - 4}`).join('L'), '#c3acd9', 4);
s.line('M' + RAND.slice(0, 8).map(([x, y]) => `${x + 1} ${y}`).join('L'), '#ffcf8a', 2, { op: 0.9 });

// ---- 3 Boden: kuehl am Rand, warm um die Tafel (eine Lichtquelle: das Tor oben) ----
for (const [x, y, rx, ry, col, op] of [[40, 110, 150, 80, '#685592', 0.75], [-10, 330, 120, 190, '#62528e', 0.8], [80, 560, 210, 90, '#5c4c88', 0.85], [860, 130, 130, 110, '#685592', 0.75], [890, 420, 120, 200, '#5c4c88', 0.8], [760, 590, 220, 80, '#5c4c88', 0.75], [300, 600, 190, 55, '#685592', 0.6],
  [450, 250, 320, 110, '#c493ad', 0.6], [450, 350, 320, 180, '#d99c9c', 0.45], [450, 190, 250, 70, '#f0b48e', 0.7]]) { for (let k = 0; k < 5; k++) patch(x + k * 2, y - k * 1.5, rx * (1.14 - k * 0.17), ry * (1.14 - k * 0.17), col, op * 0.17, 14, 0.14); }
// Schichtfels-Platten
function platte(cx, cy, rx, ry, seed) {
  const r = rng(seed), pts = [];
  for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2, k = rr(r, 0.78, 1.16); pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  flat(s, poly(pts.map(([x, y]) => [x - 3, y + 6])), '#6f5a92', 0.3); flat(s, poly(pts), '#a991c6', 0.6);
  const top = pts.filter(([, y]) => y < cy); if (top.length > 1) s.line('M' + top.map((p) => `${f1(p[0])} ${f1(p[1] + 1)}`).join('L'), '#cdb9e0', 2.2, { op: 0.85 });
}
for (const [x, y, rx, ry, k] of [[96, 190, 56, 26, 1], [88, 300, 74, 40, 2], [130, 470, 60, 30, 3], [800, 250, 56, 46, 4], [810, 470, 64, 34, 5], [660, 540, 60, 20, 6], [200, 570, 46, 24, 7], [-6, 440, 40, 50, 8], [890, 340, 46, 52, 9]]) platte(x, y, rx, ry, k * 17);
// Gelaendelinien: lange Terrassenkanten in Boegen um die Tafel
for (const [rad, a0, a1] of [[300, 0.56, 0.86], [330, 0.16, 0.42], [390, 0.66, 1.02], [420, -0.02, 0.3], [470, 0.82, 1.1], [500, -0.08, 0.2], [380, 0.4, 0.6]]) {
  const pts = []; for (let i = 0; i <= 22; i++) { const a = (a0 + (a1 - a0) * i / 22) * Math.PI; const x = 450 + Math.cos(a) * rad * 1.25, y = 290 + Math.sin(a) * rad * 0.72 + rr(R, -3, 3); if (x > -30 && x < 930 && y > 60 && y < 610) pts.push([x, y]); }
  if (pts.length < 4) continue;
  const d = (dy) => 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1] + dy)}`).join('L');
  s.line(d(5), '#6f5a92', 5, { op: 0.35 }); s.line(d(0), '#c9b2e0', 2.2, { op: 0.75 });
}
for (let i = 0; i < 130; i++) {
  const x = rr(R, -30, 930), y = rr(R, 56, 610);
  if (!farPath(x, y, 30) || onObst(x, y, 8)) continue;
  if (R() < 0.6) s.line(`M${f1(x)} ${f1(y)}l${f1(rr(R, 6, 13))} ${f1(rr(R, -3, 1))}l${f1(rr(R, 3, 7))} ${f1(rr(R, 1, 4))}`, R() < 0.5 ? '#77619c' : '#dccbea', 1.6, { op: 0.7 });
  else s.ell(x, y, rr(R, 2, 3.4), rr(R, 1.4, 2.3), R() < 0.5 ? '#dccbea' : '#8f76b4', { stroke: '#5c467f', sw: 1 });
}

// ---- 4 Festplatz: die Sternenscheibe unter der Tafel (Boden, bebaubar) ----
const ell = (rx, ry, col, op, o = {}) => s.ell(450, 352, rx, ry, col, { ...N, op, ...o });
ell(234, 136, '#33284f', 0.3);
s.ell(450, 350, 228, 130, '#e3cfc4', { stroke: '#4f3d70', sw: 2.6 });
s.ell(450, 350, 214, 119, '#bfa3bd', { stroke: '#f6e8cd', sw: 2 });
s.ell(450, 350, 200, 108, '#57558a', { stroke: '#f2c14e', sw: 3 });
for (const [rx, ry, col, o] of [[180, 94, '#4a4c80', 0.9], [138, 72, '#535a8e', 0.7], [92, 48, '#6a6a98', 0.6]]) s.ell(450, 350, rx, ry, col, { ...N, op: o });
s.ell(450, 350, 190, 101, null, { stroke: '#c9b3d8', sw: 1, op: 0.6 });
for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; const c = Math.cos(a), sn = Math.sin(a); s.line(`M${f1(450 + c * 214)} ${f1(350 + sn * 119)}L${f1(450 + c * 228)} ${f1(350 + sn * 130)}`, '#8a6b98', 1.6); }
// gespiegelte Sterne
for (let i = 0; i < 150; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * 0.93; s.circ(450 + Math.cos(a) * 200 * q, 350 + Math.sin(a) * 108 * q, rr(R, 0.5, 1.4), i % 4 ? '#fff6d8' : '#8fe6e0', { ...N, op: rr(R, 0.45, 0.95) }); }
for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2; funke(s, +f1(450 + Math.cos(a) * 207), +f1(350 + Math.sin(a) * 113), 0.9, '#fff0b0'); }
// Sternenbahnen
for (const d of ['M262 372Q300 440 420 450', 'M640 326Q604 262 486 250', 'M274 318Q300 280 340 266']) { s.line(d, '#8fe6e0', 1.1, { op: 0.5 }); }
// Bruchstellen der Scheibe
s.line('M236 300l22 10l8 14M664 404l-18 -8l-6 -14M330 470l14 -12l-2 -12', '#6f5a92', 2, { op: 0.8 });

// ---- 5 Tempel oben: von der Weltkarte, Lichttor als Quelle ----
export const TOR = [450, 110];
for (const [r, o] of [[150, 0.1], [108, 0.12], [74, 0.16]]) s.ell(450, 92, r, r * 0.66, '#ffe3a8', { ...N, op: o });
fluegel(s, 372, 74, -1, 80, 66); fluegel(s, 528, 74, 1, 80, 66);
s.path('M402 46Q402 12 450 8Q498 12 498 46Z', C.petL, { sw: 3 });
flat(s, 'M410 42Q412 18 446 12Q426 24 424 42Z', C.tuerk);
flat(s, 'M466 14Q492 24 495 44H478Q480 26 466 14Z', C.pet);
for (const d of ['M450 9Q424 22 422 44', 'M450 9V44', 'M450 9Q476 22 478 44']) s.line(d, C.gold, 2.6);
s.ell(450, 7, 8, 4, C.gold, { stroke: INK, sw: 1.8 });
// Rueckwand
s.path('M360 66H540V134H360Z', C.pet, { sw: 3 });
flat(s, 'M364 70H376V130H364Z', C.petL); flat(s, 'M524 70H536V130H524Z', C.petD);
// Lichttor
s.path('M424 134V100Q424 76 450 74Q476 76 476 100V134Z', '#ffe9b0', { sw: 3 });
flat(s, 'M430 134V101Q430 82 450 80Q470 82 470 101V134Z', '#fff6d8');
for (const [dx, o] of [[-14, 0.5], [0, 0.85], [14, 0.5]]) flat(s, `M${450 + dx - 3} 134L${450 + dx * 0.4 - 1} 84L${450 + dx * 0.4 + 1} 84L${450 + dx + 3} 134Z`, '#ffffff', o);
s.path('M416 134V100Q416 68 450 66Q484 68 484 100V134H476V100Q476 76 450 74Q424 76 424 100V134Z', C.cr, { sw: 2.4 });
for (const x of [380, 402, 498, 520]) saeule(s, x, 136, 68, 14, { wurf: false });
s.path('M350 56H550L547 68H353Z', C.cr, { sw: 2.8 }); flat(s, 'M356 63H544V66H356Z', C.crD);
s.path('M346 56L450 24L554 56Z', C.cr, { sw: 3 });
s.path('M376 52L450 31L524 52Z', C.pet, { sw: 2 });
s.circ(450, 45, 8, C.gold, { stroke: INK, sw: 2 }); funke(s, 450, 45, 0.8, C.crL);
s.line('M352 54L450 24L548 54', C.crL, 2.6);
for (const [x, y] of [[450, 20], [348, 50], [552, 50]]) s.path(`M${x} ${y - 10}Q${x + 7} ${y - 2} ${x} ${y + 5}Q${x - 7} ${y - 2} ${x} ${y - 10}Z`, C.gold, { sw: 1.8 });
// Freitreppe
for (const [y, a, b] of [[134, 376, 524], [146, 366, 534], [157, 354, 546]]) {
  s.path(`M${a} ${y}H${b}L${b + 6} ${y + 11}H${a - 6}Z`, C.cr, { sw: 2.4 });
  flat(s, `M${a - 4} ${y + 6}H${b + 4}L${b + 5} ${y + 10}H${a - 5}Z`, C.crD); s.line(`M${a + 4} ${y + 2.5}H${b - 4}`, C.crL, 2);
  s.line(`M${a + rr(R, 24, 110)} ${y + 1}l-3 8`, C.crS, 1.6);
}
flat(s, 'M426 134H474L492 168H408Z', '#fff0c4', 0.55);
// freistehende Riesensaeulen mit Feuerschalen neben dem Tempel
for (const x of [310, 590]) { saeule(s, x, 128, 68, 22); schale(s, x, 57, 0.82); }
// Wolken lehnen an den Tempelflanken
for (const [x, y, w, h, k] of [[254, 58, 100, 22, 71], [648, 60, 108, 24, 72]]) wolke(s, x, y, w, h, k, { col: '#e0b8c4', unter: '#a487b4', linie: '#7a5c8c' });

// ---- 6 Weg ----
s.path(PD.groove, '#4a2a2a', N); s.path(PD.edge, '#68402f', N); s.path(PD.earth, '#83543f', N); s.path(PD.mid, '#99694f', N);
const cl = PD.cl;
for (let i = 0; i < 260; i++) {
  const k = Math.floor(R() * cl.length), p = cl[k], nn = PD.nrm[k], off = rr(R, -10, 10), x = p[0] + nn[0] * off, y = p[1] + nn[1] * off, kind = R();
  if (kind < 0.5) s.ell(x, y, rr(R, 1.4, 2.6), rr(R, 1, 1.8), R() < 0.5 ? '#c09178' : '#68402f', { op: 0.75 });
  else if (kind < 0.8) s.line(`M${f1(x - 5)} ${f1(y)}q5 -2.4 10 0`, '#c09178', 1.7, { op: 0.6 });
  else s.ell(x, y, rr(R, 3, 5), rr(R, 1.6, 2.6), '#4a2a2a', { op: 0.18 });
}
for (let k = 80; k < cl.length - 4; k += 13) { const p = cl[k], nn = PD.nrm[k], side = k % 2 ? 16 : -16; if (Math.hypot(p[0] - 450, p[1] - 170) < 320) s.ell(p[0] + nn[0] * side, p[1] + nn[1] * side, 2.2, 1.5, '#ffcf8a', { op: 0.55 }); }
// Wegziel: Teppichlaeufer vom Weg auf die Tafel
s.path('M266 338Q282 334 296 338V362Q282 366 266 362Z', C.pet, { sw: 2.2 });
s.line('M270 342H292M270 358H292', C.gold, 2.4); for (const y of [341, 347, 353, 359]) s.line(`M266 ${y}h-7`, C.gold, 1.8);

// ---- 7 Mosaikreste (bebaubar) ----
function mosaik(cx, cy, w, h, seed, shift, turn) {
  const q = rng(seed), g = 6.6, loc = new S(), x0 = cx - w / 2, y0 = cy - h / 2, nx = Math.round(w / g), ny = Math.round(h / g);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const u = (i + 0.5) / nx * 2 - 1, v = (j + 0.5) / ny * 2 - 1;
    if (Math.hypot(u, v) > 1.14 + q() * 0.14 || q() < 0.12) continue;
    const aussen = i === 0 || j === 0 || i === nx - 1 || j === ny - 1, col = aussen ? '#f6e8cd' : (i === 1 || j === 1 || i === nx - 2 || j === ny - 2) ? ((i + j) % 2 ? '#50777a' : '#f2c14e') : Math.hypot(u * w / h, v) < 0.42 ? '#f2c14e' : '#77a6a2';
    const br = u > 0.18 ? shift : 0;
    loc.rect(x0 + i * g + 0.6 + br * 0.8, y0 + j * g + 0.6 + br * 0.4, g - 1.2, g - 1.2, 1, col, { op: 0.6 });
  }
  dreh(loc, [cx, cy], [cx, cy], turn).forEach((e) => s.add(e));
}
mosaik(112, 352, 66, 44, 5, 6, -11); mosaik(792, 392, 62, 46, 8, 7, 9); mosaik(190, 560, 56, 38, 27, 5, -16); mosaik(682, 100, 58, 40, 3, 5, 14);
// Kraut in Gruppen
for (const [x, y] of [[-14, 150], [2, 158], [60, 250], [74, 244], [148, 376], [30, 470], [46, 478], [640, 592], [656, 586], [832, 500], [846, 508], [880, 210], [760, 80], [216, 576], [300, 620], [560, 624], [900, 620]]) if (farPath(x, y, 28) && !onObst(x, y, 6)) kraut(s, x, y, 0.95);

// ---- 8 Treppe von den Wolken herauf (Spalten 7..10) ----
{ let y = 532, k = 0; flat(s, 'M500 532L540 680H566L520 540Z', '#4f3d70', 0.3);
  while (y < 668) { const h = 15 + k * 1.6, t = (y - 532) / 136, x0 = 344 - t * 46, x1 = 476 + t * 50, b = (y + h - 532) / 136;
    s.path(poly([[x0, y], [x1, y], [476 + b * 50, y + h], [344 - b * 46, y + h]]), C.cr, { sw: 2.4 });
    flat(s, poly([[344 - b * 46 + 1, y + h * 0.62], [476 + b * 50 - 1, y + h * 0.62], [476 + b * 50 - 1, y + h - 1], [344 - b * 46 + 1, y + h - 1]]), C.crD);
    s.line(`M${f1(x0 + 5)} ${f1(y + 3)}H${f1(x1 - 5)}`, C.crL, 2.4); if (k % 2) s.line(`M${f1(x0 + rr(R, 25, 100))} ${f1(y + 2)}l-4 ${f1(h * 0.55)}`, C.crS, 1.7); y += h; k++; }
  flat(s, 'M380 532H440L456 664H364Z', C.pet, 0.75); s.line('M386 534L372 662M434 534L448 662', C.gold, 2.4);
  for (const [x, q] of [[340, -1], [480, 1]]) { saeule(s, x, 556, 34, 16, { wurf: false }); schale(s, x, 521, 0.62); } }

// ---- 9 Bauten ----
const wehe = (cx, y, w, h) => { flat(s, `M${cx - w / 2} ${y}Q${cx - w * 0.22} ${y - h} ${cx + w * 0.06} ${y - h * 0.6}Q${cx + w * 0.3} ${y - h} ${cx + w / 2} ${y}Q${cx} ${y + h * 0.5} ${cx - w / 2} ${y}Z`, '#b79dcf', 0.97); s.line(`M${cx - w * 0.4} ${y - h * 0.28}Q${cx - w * 0.2} ${y - h * 0.9} ${cx + w * 0.04} ${y - h * 0.55}`, '#e9def4', 2.2); };
// 9a Saeulentor am Eingang (Zeile 2, Spalten 0..5)
wurf(s, 130, 166, 140, 40, 0.24);
saeule(s, 68, 164, 76, 19, { wurf: false }); saeule(s, 128, 164, 76, 19, { wurf: false });
s.path('M50 80L146 76L148 92L52 98Z', C.cr, { sw: 3 }); flat(s, 'M54 90L146 85V90L54 95Z', C.crD); s.line('M54 83L142 80', C.crL, 2.4); s.line('M100 78l-4 9l5 7', C.crS, 1.6);
s.circ(98, 87, 5.5, C.gold, { stroke: INK, sw: 1.6 });
saeule(s, 178, 166, 40, 19, { bruch: true, wurf: false });
s.path('M196 158L228 148L240 160L208 170Z', C.cr, { sw: 2.6 }); flat(s, 'M208 169L239 160V165L210 172Z', C.crD);
zypresse(s, 258, 168, 1); zypresse(s, 280, 172, 0.72);
wehe(120, 170, 160, 11); wehe(220, 172, 70, 9); kraut(s, 56, 170, 1); kraut(s, 156, 172, 1); kraut(s, 242, 172, 0.9);
// 9b Olivenhain mit Trockenmauer (Zeile 4, Spalten 0..5; Zeile 5, Spalten 3..4)
function mauer(pts, seed) { const r = rng(seed); const P = []; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / 16)); for (let k = i === 1 ? 0 : 1; k <= n; k++) P.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n + rr(r, -1.2, 1.2)]); }
  const d = (dy) => 'M' + P.map(([x, y]) => `${f1(x)} ${f1(y + dy)}`).join('L');
  s.line(d(1), INK, 15); s.line(d(1), '#b59c9e', 10.5); s.line(d(-4), INK, 8.5); s.line(d(-4), '#e8d6c4', 4.5);
  for (let i = 1; i < P.length - 1; i += 1) s.line(`M${f1(P[i][0])} ${f1(P[i][1] - 1)}l${f1(rr(r, -2, 2))} 6`, '#7a5f66', 1.5); }
R1.olive(s, 88, 246, 0.72); R1.olive(s, 188, 284, 0.82); R1.olive(s, 252, 246, 0.56);
mauer([[54, 248], [166, 250]], 4); mauer([[174, 286], [246, 286], [256, 258], [286, 250]], 6);
R1.amphore(s, 138, 242, 0.7); kraut(s, 66, 246, 0.9); kraut(s, 220, 284, 0.9);
// 9c Riesenkrater (Spalten 14..15, Zeilen 4..5): Mischkrug mit Nektar
wurf(s, 650, 324, 68, 40, 0.3);
s.path('M620 318H680L684 328H616Z', C.cr, { sw: 2.6 });
s.path('M636 318L640 304H660L664 318Z', C.gold, { sw: 2.2 });
s.path('M614 266Q614 296 640 306H660Q686 296 686 266Z', '#c9733a', { sw: 3.2 });
flat(s, 'M619 270Q620 292 636 301Q630 286 630 270Z', '#e8985a');
flat(s, 'M672 272Q670 294 656 303Q682 298 682 270Z', '#9c5236');
s.line('M617 278Q650 288 683 278', C.gold, 3.4); runen(s, [[636, 291], [650, 293], [664, 290]], 9, '#ffe3a8');
for (const q of [-1, 1]) { s.line(`M${650 + q * 32} 268q${q * 17} -4 ${q * 9} 16q${-q * 3} 6 ${-q * 12} 8`, INK, 7); s.line(`M${650 + q * 32} 268q${q * 17} -4 ${q * 9} 16q${-q * 3} 6 ${-q * 12} 8`, C.gold, 3); }
s.ell(650, 265, 38, 9, C.cr, { stroke: INK, sw: 2.8 }); s.ell(650, 265, 31, 6.4, '#f2c14e', { stroke: INK, sw: 1.6 }); flat(s, 'M626 265Q640 261 656 263Q640 266 630 268Z', '#fff0b0');
wehe(650, 330, 78, 8); kraut(s, 616, 330, 0.9);
// 9d Sternenwarte (Spalten 4..5, Zeilen 9..10): Ringe ueber der Glaskugel
wurf(s, 250, 482, 66, 44, 0.3);
s.path('M214 470H286L290 486H210Z', C.cr, { sw: 2.8 }); flat(s, 'M214 479H286L288 484H212Z', C.crD); s.path('M224 458H276L280 470H220Z', C.cr, { sw: 2.4 }); runen(s, [[234, 477], [250, 478], [266, 477]], 8.5, '#8a4a3a');
s.path('M243 458L245 440H255L257 458Z', C.pet, { sw: 2 });
for (const [r, o] of [[30, 0.14], [21, 0.2]]) s.circ(250, 420, r, '#64dcd0', { ...N, op: o });
s.circ(250, 420, 13, C.petL, { stroke: INK, sw: 2.4 }); s.circ(246, 416, 6, C.tuerk, N); funke(s, 246, 415, 0.55, '#fffaf0');
for (const [rx, ry, deg, w] of [[34, 34, 0, 3.6], [36, 11, -18, 3.2], [13, 34, 24, 2.8]]) { const loc = new S(); loc.ell(0, 0, rx, ry, null, { stroke: INK, sw: w + 3 }); loc.ell(0, 0, rx, ry, null, { stroke: C.gold, sw: w }); dreh(loc, [0, 0], [250, 420], deg).forEach((e) => s.add(e)); }
for (const [x, y] of [[216, 420], [284, 420], [250, 386]]) s.circ(x, y, 3.6, '#fff6a1', { stroke: INK, sw: 1.4 });
kraut(s, 214, 490, 0.9); kraut(s, 290, 488, 0.8);
// 9e Amphorenlager des Mundschenks (Spalten 14..15, Zeilen 9..10), winziger Diener mit Leiter
wurf(s, 652, 482, 70, 46, 0.3);
function amphoreGross(x, y, k, col, hi) { s.path(`M${x - 6 * k} ${y - 62 * k}Q${x - 8 * k} ${y - 52 * k} ${x - 20 * k} ${y - 42 * k}Q${x - 24 * k} ${y - 24 * k} ${x - 6 * k} ${y}H${x + 6 * k}Q${x + 24 * k} ${y - 24 * k} ${x + 20 * k} ${y - 42 * k}Q${x + 8 * k} ${y - 52 * k} ${x + 6 * k} ${y - 62 * k}Z`, col, { sw: 2.8 }); flat(s, `M${x - 16 * k} ${y - 40 * k}Q${x - 19 * k} ${y - 24 * k} ${x - 7 * k} ${y - 6 * k}Q${x - 12 * k} ${y - 26 * k} ${x - 9 * k} ${y - 45 * k}Z`, hi); s.line(`M${x - 21 * k} ${y - 33 * k}Q${x} ${y - 27 * k} ${x + 21 * k} ${y - 33 * k}`, C.cr, 3); for (const q of [-1, 1]) s.line(`M${x + q * 7 * k} ${y - 58 * k}q${q * 14 * k} ${2 * k} ${q * 10 * k} ${18 * k}`, INK, 2.6); s.ell(x, y - 62 * k, 9 * k, 3.4 * k, C.gold, { stroke: INK, sw: 1.8 }); }
amphoreGross(636, 478, 1, '#c9733a', '#e8985a'); amphoreGross(674, 484, 0.82, '#50777a', '#77a6a2');
R1.leiter(s, 612, 488, 628, 428); R1.reisender(s, 606, 490, '#3f78a8'); R1.amphore(s, 656, 490, 0.6); wehe(648, 492, 88, 8);
// 9f Feuerschalen am Tafelkopf (Spalte 5, Zeilen 6 und 8): Ziel des Wegs
for (const y of [320, 400]) { s.ell(270, y + 6, 34, 16, '#ffc76a', { ...N, op: 0.2 }); wurf(s, 270, y + 8, 30, 30, 0.3); s.path(`M256 ${y + 10}L262 ${y - 14}H278L284 ${y + 10}Z`, C.cr, { sw: 2.4 }); flat(s, `M273 ${y - 13}H277L282 ${y + 9}H273Z`, C.crD); schale(s, 270, y - 18, 1.05); }
// 9g Gestuerzte Riesensaeule (Spalten 1..2, Zeilen 8..9)
wurf(s, 130, 440, 90, 36, 0.28);
{ const L = new S(); L.path('M-44 -20H30Q40 0 30 20H-44Q-54 0 -44 -20Z', C.cr, { sw: 3 }); flat(L, 'M-46 6H32Q32 14 30 18H-44Z', C.crD); for (const y of [-9, 2, 12]) L.line(`M-42 ${y}H30`, C.crS, 1.6); L.line('M-40 -15H28', C.crL, 3); L.ell(32, 0, 9, 19, C.crL, { stroke: INK, sw: 2.6 }); L.ell(32, 0, 4, 9, C.crD, N); L.line('M-12 -20l-4 14l8 6l-4 16', INK, 1.8); dreh(L, [0, 0], [126, 418], 16).forEach((e) => s.add(e)); }
s.path('M70 376L84 370L92 410L78 416Z', C.cr, { sw: 2.8 }); for (const [x, y] of [[76, 374], [86, 412]]) { s.circ(x, y, 9, C.cr, { stroke: INK, sw: 2.4 }); s.circ(x, y, 3, C.gold, { stroke: INK, sw: 1.4 }); }
brocken(s, 152, 446, 0.6, 3); wehe(122, 448, 110, 11); kraut(s, 68, 448, 1); kraut(s, 160, 450, 0.9);
// 9h Saeulenstumpf und Kruege (Spalten 13..14, Zeile 12)
saeule(s, 590, 566, 42, 26, { bruch: true }); R1.amphore(s, 622, 566, 0.9); R1.amphore(s, 637, 570, 0.62); wehe(606, 570, 80, 8); kraut(s, 566, 570, 0.9);
// 9i Reiselager der Pilger
wurf(s, 90, 594, 80, 30, 0.24);
R1.zelt(s, 82, 598, 56, 44); R1.zelt(s, 122, 586, 34, 28, C.cr, '#50777a'); R1.amphore(s, 46, 604, 0.7); R1.reisender(s, 112, 608, '#8a5fb0'); R1.reisender(s, 40, 582, '#3f78a8');
// 9j Felsnadel Nordost
function nadel(x, y, w, h, seed) { const r = rng(seed); wurf(s, x, y, w, h * 0.3, 0.24); s.path(`M${x - w / 2} ${y}L${x - w * 0.42} ${y - h * 0.7}L${x - w * 0.16} ${y - h}L${x + w * 0.22} ${y - h * 0.92}L${x + w * 0.46} ${y - h * 0.55}L${x + w / 2} ${y}Z`, '#8f76b4', { sw: 3 }); flat(s, `M${x - w * 0.4} ${y - h * 0.68}L${x - w * 0.14} ${y - h * 0.96}L${x} ${y - h * 0.6}L${x - w * 0.14} ${y - 4}L${x - w * 0.46} ${y - 4}Z`, '#c3acd9'); s.line(`M${x - w * 0.42} ${y - h * 0.7}L${x - w * 0.16} ${y - h}L${x + w * 0.22} ${y - h * 0.92}`, '#ffcf8a', 2.2); zypresse(s, x + rr(r, -2, 8), y - h * 0.9, 0.55); }
nadel(806, 130, 58, 76, 33); zypresse(s, 838, 132, 0.8); zypresse(s, 776, 128, 0.6); wehe(810, 134, 90, 9);

// ---- 10 Die Tafel der Goetter ----
export function tafel(t) {
  flat(t, 'M290 394Q450 388 612 394L634 420Q450 430 268 420Z', '#4f3d70', 0.42);
  for (const x of [318, 450, 582]) { t.path(`M${x - 22} 388H${x + 22}L${x + 16} 397L${x + 19} 412H${x - 19}L${x - 16} 397Z`, C.crD, { sw: 2.6 }); t.line(`M${x - 12} 397V409`, C.crL, 2.6); t.line(`M${x + 12} 398V410`, C.crS, 2.4); }
  t.path('M292 298Q292 292 300 292L596 291L608 302L607 378L292 378Z', C.cr, { sw: 3.2 });
  t.path('M292 378H607L605 397Q450 402 294 397Z', C.crD, { sw: 3 });
  t.line('M298 380H601', C.crL, 2.6); t.line('M300 394Q450 398 600 394', C.crS, 2);
  runen(t, [[316, 388], [332, 388], [568, 388], [584, 388]], 8.5, '#8a4a3a');
  t.path('M297 297H600V373H297Z', null, { stroke: C.crD, sw: 2 });
  // Laeufer vom Kopfende bis zum sechsten Stuhl
  t.path('M292 339H566Q590 342 590 362V378H566V368Q566 363 556 363H292Z', C.pet, { sw: 2.2 });
  t.line('M296 343H565Q585 346 586 364V376M296 359H557Q570 360 570 370V376', C.gold, 2.2);
  t.path('M566 378H590L589 398L578 392L567 398Z', C.pet, { sw: 2.2 });
  for (let x = 318; x < 550; x += 46) flat(t, `M${x} 346l5 5l-5 5l-5 -5Z`, '#ffe08a');
  // Gedecke: Teller und Kelch in der Farbe jedes Gottes
  for (const [g, c, r] of SEATS) { const x = 70 + c * 40, oben = r === 5, ty = oben ? 312 : 369; if (g === 'orogas') continue;
    t.ell(x - 8, ty, 13, 6.4, C.gold, { stroke: INK, sw: 1.8 }); t.ell(x - 8, ty, 8, 3.8, GODC[g], N);
    const k = x + 12, ky = ty + 4; t.path(`M${k - 6} ${ky - 16}H${k + 6}Q${k + 6} ${ky - 7} ${k} ${ky - 6}Q${k - 6} ${ky - 7} ${k - 6} ${ky - 16}Z`, C.gold, { sw: 1.8 }); t.line(`M${k} ${ky - 6}V${ky}M${k - 4} ${ky}H${k + 4}`, INK, 2); t.ell(k, ky - 16, 6, 2, GODC[g], { stroke: INK, sw: 1.2 }); }
  // Anemors Wuerfel (er wettet und mogelt): das Versteck
  for (const [x, y, z] of [[376, 318, 2], [385, 323, 1]]) { t.path(`M${x - 4} ${y - 4}H${x + 3}V${y + 3}H${x - 4}Z`, C.crL, { sw: 1.4 }); for (let i = 0; i < 3; i++) t.circ(x - 2.2 + i * 1.8, y - 2.2 + i * 1.8, 0.8, INK, N); }
  // Speisen: Brot, Trauben, Granatapfel, Feigen
  const obst = (x, y, r, col) => { t.circ(x, y, r, col, { stroke: INK, sw: 1.6 }); t.circ(x - r * 0.3, y - r * 0.35, r * 0.28, '#fff6e0', { ...N, op: 0.8 }); };
  t.ell(398, 330, 17, 6, C.cr, { stroke: INK, sw: 1.8 }); t.path('M386 329Q388 317 399 317Q411 318 410 329Q398 333 386 329Z', '#d99a55', { sw: 1.8 }); t.line('M393 321l5 6M400 320l5 6', '#a4672f', 1.6);
  for (const [dx, dy] of [[0, 0], [8, -1], [4, 6], [-4, 5], [12, 5], [4, -6]]) obst(496 + dx, 323 + dy, 4.6, '#8a5fb0');
  obst(520, 328, 7.4, '#b4493a'); obst(350, 334, 6, '#b4493a'); obst(414, 370, 4.4, '#7a9a4a'); obst(486, 370, 5.4, '#e8a04a'); obst(352, 371, 4.6, '#8a5fb0'); obst(360, 373, 4.2, '#8a5fb0');
  // Sternenschale in der Mitte
  for (const [rx, o] of [[46, 0.16], [33, 0.24]]) t.ell(450, 334, rx, rx * 0.5, '#64dcd0', { ...N, op: o });
  t.path('M424 330Q426 350 450 351Q474 350 476 330Z', C.gold, { sw: 2.4 }); t.ell(450, 329, 27, 9.4, C.cr, { stroke: INK, sw: 2.4 }); t.ell(450, 329, 21, 6.6, C.petD, { stroke: INK, sw: 1.4 });
  for (const [x, y, r] of [[440, 328, 1.6], [449, 332, 1], [456, 327, 1.3], [464, 330, 0.9], [446, 325, 0.9]]) t.circ(x, y, r, '#fff6a1', N);
  t.line('M440 328L449 332L456 327L464 330', '#64dcd0', 0.9, { op: 0.9 });
  // Orogas' steinerne Teeschale vor dem leeren Platz
  t.path('M536 358Q538 376 552 376Q566 376 568 358Z', '#b9a89a', { sw: 2.4 }); t.ell(552, 358, 16, 5.6, '#d9ccbd', { stroke: INK, sw: 2 }); t.ell(552, 358, 11, 3.4, '#7a8f5a', N); flat(t, 'M538 363Q544 368 548 362Q544 374 540 370Z', '#7f9a3a', 0.9);
  // Alter: Risse, abgebrochene Ecke, Moos
  t.line('M300 310l14 8l-4 12l10 6M596 330l-12 6l2 14', C.crS, 1.8); t.path('M594 292L608 303L598 304Z', '#a58cc0', { sw: 2 });
  for (const [x, y] of [[300, 376], [306, 379], [602, 381], [453, 399]]) t.circ(x, y, 3.4, '#8fa67e', N);
}
tafel(s);

// ---- 11 Die sechs Stuehle ----
for (const [g, c, r] of SEATS) sessel(s, g, OX + c * T, OY + r * T);

// ---- 12 Rand ----
for (const [x, y, k] of [[-10, 100, 0.95], [12, 114, 0.66], [-30, 262, 0.8], [6, 282, 1], [-26, 512, 0.95], [-4, 530, 0.7], [872, 96, 0.9], [900, 250, 1.05], [922, 268, 0.7], [876, 440, 0.8], [916, 540, 1.1], [890, 560, 0.8], [190, 626, 0.8], [720, 622, 0.9], [744, 628, 0.62]]) zypresse(s, x, y, k);
for (const [x, y, k] of [[8, 340, 0.8], [-24, 190, 0.7], [906, 160, 0.8], [880, 330, 0.65], [668, 620, 0.6], [256, 626, 0.7], [920, 400, 0.9]]) brocken(s, x, y, k, 11);
R1.olive(s, 886, 590, 0.6);
for (const [x, y, k] of RANDSCHALEN) { s.ell(x, y + 2, 46 * k, 20 * k, '#ffb86a', { ...N, op: 0.24 }); s.ell(x, y + 2, 26 * k, 11 * k, '#ffd08a', { ...N, op: 0.3 }); wurf(s, x, y, 24 * k, 36 * k, 0.3); s.path(`M${x - 13 * k} ${y}L${x - 6 * k} ${y - 8 * k}L${x - 5 * k} ${y - 24 * k}H${x + 5 * k}L${x + 6 * k} ${y - 8 * k}L${x + 13 * k} ${y}Z`, C.cr, { sw: 2.4 }); flat(s, `M${x + 1} ${y - 23 * k}H${x + 4 * k}L${x + 5 * k} ${y - 8 * k}L${x + 11 * k} ${y - 1}H${x + 3 * k}Z`, C.crD); schale(s, x, y - 34 * k, k); }
for (const [x, y] of [[22, 344], [-6, 560], [892, 336], [860, 596]]) kraut(s, x, y, 1.2);
for (const [x, y, w, h, k] of [[-104, 120, 140, 32, 41], [-110, 318, 150, 36, 42], [-92, 620, 170, 40, 43], [30, 682, 190, 30, 44], [240, 690, 210, 34, 45], [600, 690, 240, 32, 47], [760, 682, 170, 30, 46], [920, 668, 210, 40, 49], [1010, 540, 140, 32, 50], [1008, 214, 130, 30, 51], [1030, 360, 150, 34, 52]]) wolke(s, x, y, w, h, k, { col: '#b7a0c8', unter: '#7d6fa4', linie: '#55487c' });

fs.writeFileSync(OUT + 'sechster-stuhl-scene.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${s}\n</svg>\n`);
console.log('scene', s.o.length);
