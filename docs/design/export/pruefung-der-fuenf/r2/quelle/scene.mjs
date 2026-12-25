// Die Pruefung der Fuenf, Runde 2: heller Tag auf dem Goetterberg ueber den Wolken. Licht von oben links.
import fs from 'fs';
import { C, S, smooth, blob, rng, rr, f1, T, OX, OY } from './lib.mjs';
import { pathData, distToPath } from './weg.mjs';
import * as R1 from './sdr/objekte.mjs';
import { C as SC } from './sdr/lib.mjs';
import { dreh } from './dreh.mjs';
import { HIN } from './hindernisse.mjs';
import { INK, N, flat, poly, wurf, wolke, brocken, zypresse, kraut, saeule, fluegel, funke } from './teile.mjs';
import { glyphs } from './objekte.mjs';
import { STUHL, STUHL6 } from './layout.mjs';
Object.assign(SC, { shade: '#8a74a6', m: '#ead3ae', mL: '#f6e8cd', mD: '#c7ad88', mS: '#a78a86', mLine: '#7a5f66', olive: '#8fa67e', oliveD: '#647d68', oliveL: '#bccb9c', cream: '#f3dcc0', door: '#3f4a5c' });
const OUT = new URL('../', import.meta.url).pathname;
const s = new S(), R = rng(555);
const PD = pathData();
const OB = HIN.flatMap((h) => h.kacheln);
const onObst = (x, y, m = 6) => OB.some(([c, r]) => x > OX + c * T - m && x < OX + c * T + T + m && y > OY + r * T - m && y < OY + r * T + T + m);
const farPath = (x, y, m = 30) => distToPath(PD.cl, x, y) > m;
const patch = (cx, cy, rx, ry, col, op, n = 11, j = .18) => flat(s, blob(cx, cy, rx, ry, n, j, R), col, op);
// weiche Lichtflaeche ohne harte Kante
const soft = (cx, cy, rx, ry, col, op, k = 5) => { for (let i = 0; i < k; i++) s.ell(cx, cy, rx * (1 - i / (k + 1)), ry * (1 - i / (k + 1)), col, { ...N, op: op / k * 1.3 }); };

// ---- 1 Tageshimmel ----
flat(s, 'M-700 -340H1600V760H-700Z', '#98d4ee');
flat(s, 'M-700 -340H1600V-4Q450 14 -700 -4Z', '#7fc4e8');
flat(s, 'M-700 20Q0 6 500 24T1600 16V300Q1200 330 900 296T300 320T-700 300Z', '#b4e2f2');
flat(s, 'M-700 330Q0 300 500 350T1600 320V760H-700Z', '#cde9f6');
function gipfel(cx, base, w, h, col, sh) {
  const d = `M${cx - w / 2} ${base}C${cx - w * .28} ${base - h * .25} ${cx - w * .16} ${base - h} ${cx} ${base - h}C${cx + w * .16} ${base - h} ${cx + w * .28} ${base - h * .3} ${cx + w / 2} ${base}Z`;
  s.path(d, col, { stroke: '#8a7ba8', sw: 2 });
  flat(s, `M${cx + 2} ${base - h + 2}C${cx + w * .15} ${base - h + 4} ${cx + w * .27} ${base - h * .3} ${cx + w * .48} ${base - 2}L${cx + w * .16} ${base - 2}Q${cx + w * .2} ${base - h * .5} ${cx + 2} ${base - h + 2}Z`, sh);
  s.line(`M${cx - w * .2} ${base - h * .66}C${cx - w * .12} ${base - h * .96} ${cx - w * .04} ${base - h} ${cx} ${base - h + 1}`, '#fff6e0', 2.6);
}
gipfel(-250, 130, 240, 118, '#cdbfe0', '#ab9ac6'); gipfel(-120, 80, 150, 66, '#ded4ec', '#c2b4d9'); gipfel(1140, 140, 260, 126, '#cdbfe0', '#ab9ac6'); gipfel(1000, 60, 170, 52, '#ded4ec', '#c2b4d9');
gipfel(80, 52, 200, 40, '#ded4ec', '#c2b4d9'); gipfel(230, 50, 120, 26, '#e8e0f2', '#cbbfe0'); gipfel(830, 52, 190, 44, '#ded4ec', '#c2b4d9');
// Der Gipfel hinter dem Tempel, mit hellem Schein
soft(550, 42, 250, 120, '#fff6d0', .7, 7);
s.path('M322 74C368 64 392 40 420 26C452 8 478 -10 550 -10S646 6 680 26C712 42 736 62 786 72Z', '#d9cce8', { stroke: '#7b6796', sw: 3 });
flat(s, 'M560 -8C620 -2 650 8 678 27C708 44 732 60 776 70L668 70C662 46 630 20 560 -8Z', '#b7a6cd');
flat(s, 'M420 28C454 8 482 -8 540 -9C500 6 478 26 446 40Z', '#f4eef8');
for (const d of ['M362 60l26 -8l10 10', 'M738 58l-22 4l-14 -10', 'M466 14l-8 16l10 10', 'M640 14l6 18']) s.line(d, '#8a74a6', 2);
s.line('M326 72C368 63 392 40 420 26C452 8 478 -10 550 -10', '#fff6e0', 3);

// ---- 2 Wolkenmeer (hinten) ----
const W = (x, y, w, h, k, o = {}) => wolke(s, x, y, w, h, k, { col: '#ffffff', unter: '#d3dff0', linie: '#8fa3c4', saum: false, ...o });
for (const [x, y, w, h, k] of [[-290, 170, 230, 42, 1], [-180, 300, 190, 34, 2], [-300, 430, 260, 46, 3], [-150, 560, 220, 40, 4], [1100, 230, 230, 40, 5], [1210, 380, 240, 44, 6], [1090, 520, 210, 38, 7], [-260, 670, 300, 52, 8], [1190, 660, 280, 50, 9], [200, 40, 120, 22, 10], [900, 44, 130, 24, 11]]) W(x, y, w, h, k);

// ---- 3 Der Berg: Hochflaeche mit Felswand ----
const RAND = [[-22, 72], [-48, 140], [-24, 214], [-54, 296], [-30, 360], [-40, 404], [34, 406], [92, 414], [126, 440], [122, 494], [134, 548], [116, 590], [128, 626], [240, 640], [360, 628], [480, 642], [610, 630], [730, 642], [850, 628], [926, 596], [912, 520], [946, 440], [918, 350], [948, 268], [916, 190], [940, 112], [902, 60]];
const oben = `M-22 72Q60 40 150 52T330 44Q440 56 550 46T760 48Q840 36 902 60`;
const rimPfad = RAND.slice().reverse().map(([x, y]) => `L${x} ${y}`).join('');
const ebene = oben + rimPfad.slice(0) + 'Z';
// Felswand (nach unten in die Wolken)
const unten = RAND.slice(0, 20);
for (let i = 1; i < unten.length; i++) {
  const [x0, y0] = unten[i - 1], [x1, y1] = unten[i], mx = (x0 + x1) / 2, h = 30 + rr(R, 0, 26);
  s.path(`M${x0} ${y0}L${x1} ${y1}L${x1 - 6} ${y1 + h * .8}L${mx - 4} ${Math.max(y0, y1) + h + 8}L${x0 - 6} ${y0 + h * .7}Z`, i % 2 ? '#a995c4' : '#9884b8', { stroke: '#6b578a', sw: 2 });
  s.line(`M${mx - 3} ${(y0 + y1) / 2 + 6}l-6 ${h * .7}`, '#7a619f', 2);
}
for (let i = 19; i < RAND.length - 1; i++) { const [x0, y0] = RAND[i], [x1, y1] = RAND[i + 1]; s.path(`M${x0} ${y0}L${x1} ${y1}L${x1 + 22} ${y1 + 22}L${x0 + 20} ${y0 + 30}Z`, '#9884b8', { stroke: '#6b578a', sw: 2 }); }
s.path(ebene, '#c9b3e2', { sw: 3 });
s.line('M' + RAND.slice(0, 20).map(([x, y]) => `${x + 3} ${y - 4}`).join('L'), '#f6effc', 6);

// ---- 4 Boden: warmes Licht links oben, Flieder und Violett unten rechts ----
for (const [x, y, rx, ry, col, op] of [[140, 120, 220, 110, '#ffe9c2', .95], [380, 170, 240, 120, '#f9d9d8', .85], [200, 250, 200, 110, '#f6e8ee', .55], [560, 190, 200, 90, '#ffe4b8', .85], [100, 340, 150, 90, '#e9def4', .8],
  [360, 360, 190, 100, '#e9def4', .55], [700, 470, 230, 140, '#a88acb', .7], [820, 560, 170, 90, '#9779bd', .75], [520, 600, 240, 70, '#a88acb', .65], [820, 300, 110, 180, '#a98bcb', .6], [220, 480, 100, 90, '#e2d4ee', .6], [760, 600, 220, 90, '#8f70b8', .7], [900, 470, 120, 180, '#8f70b8', .6], [640, 420, 150, 80, '#d9b8dc', .45], [860, 110, 90, 80, '#e6d3ea', .6]]) { patch(x, y, rx * .9, ry * .9, col, op * .5); patch(x - 8, y - 6, rx * .6, ry * .58, col, op * .5); }
// Terrassen: der Berg steigt zum Tempel an
// Felsstufen: kantig, gebrochen, mit senkrechten Schichten (kein Band, keine Welle)
function terrasse(x0, x1, y, tief, seed) {
  const q = rng(seed), top = [[x0, y]]; let x = x0, yy = y;
  while (x < x1 - 30) { x += rr(q, 24, 46); yy = y + rr(q, -9, 9); top.push([Math.min(x, x1 - 12), yy]); }
  top.push([x1, y + 2]);
  const fuss = top.map(([px, py], i) => [px + rr(q, -4, 4), py + (i === 0 || i === top.length - 1 ? 1 : tief * rr(q, .7, 1.3))]);
  flat(s, poly([...fuss.map(([px, py]) => [px + 7, py + 7]), ...top.slice().reverse()]), '#8a6fb0', .2);
  s.path(poly([...top, ...fuss.slice().reverse()]), '#a68fc6', { stroke: '#6b578a', sw: 1.6 });
  for (let i = 1; i < top.length - 1; i++) { if (i % 2) flat(s, poly([top[i], top[i + 1], fuss[i + 1], fuss[i]]), '#927ab5', .8); s.line(`M${f1(top[i][0])} ${f1(top[i][1] + 1)}L${f1(fuss[i][0])} ${f1(fuss[i][1] - 1)}`, '#6b578a', 1.5, { op: .75 }); }
  s.line('M' + top.map(([px, py]) => `${f1(px)} ${f1(py)}`).join('L'), '#fff6e6', 3);
}
terrasse(-42, 112, 164, 13, 1); terrasse(196, 250, 160, 11, 2); terrasse(300, 440, 168, 12, 3);
terrasse(660, 740, 166, 12, 4); terrasse(806, 932, 172, 13, 5);
terrasse(-40, 130, 326, 14, 6); terrasse(268, 412, 330, 14, 7); terrasse(744, 936, 326, 14, 8);
terrasse(-34, 36, 410, 8, 9); terrasse(180, 250, 484, 10, 10); terrasse(290, 420, 488, 12, 11); terrasse(690, 920, 486, 16, 12);
// Schichtfels-Platten und Kiesel
function platte(cx, cy, rx, ry, seed) { const r = rng(seed), pts = []; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, k = rr(r, .8, 1.14); pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); } flat(s, poly(pts.map(([x, y]) => [x + 3, y + 6])), '#a993c4', .3); flat(s, poly(pts), '#e3d6ef', .65); const top = pts.filter(([, y]) => y < cy); if (top.length > 1) s.line('M' + top.map((p) => `${f1(p[0])} ${f1(p[1] + 1)}`).join('L'), '#fbf6ff', 2.2); }
for (const [x, y, rx, ry, k] of [[90, 90, 62, 24, 1], [350, 120, 44, 20, 2], [60, 250, 48, 34, 3], [700, 110, 56, 26, 4], [350, 440, 40, 18, 5], [820, 250, 40, 40, 6], [480, 600, 60, 20, 7], [860, 440, 44, 26, 8], [200, 370, 46, 18, 9]]) platte(x, y, rx, ry, k * 17);
for (let i = 0; i < 90; i++) { const x = rr(R, -20, 900), y = rr(R, 60, 620); if (!farPath(x, y, 28) || onObst(x, y, 8) || (x < 130 && y > 405)) continue; if (R() < .55) s.line(`M${f1(x)} ${f1(y)}l${f1(rr(R, 6, 12))} ${f1(rr(R, -3, 1))}l${f1(rr(R, 3, 6))} ${f1(rr(R, 1, 4))}`, R() < .5 ? '#9b86b9' : '#f6effc', 1.6, { op: .7 }); else s.ell(x, y, rr(R, 2, 3.4), rr(R, 1.4, 2.2), R() < .5 ? '#f4eef8' : '#b7a6cd', { stroke: '#7a619f', sw: 1 }); }

// ---- 5 Alte Fliesen (bebaubar, der rote Faden des Akts) ----
function mosaik(cx, cy, w, h, seed, turn) {
  const q = rng(seed), g = 6.6, loc = new S(), x0 = cx - w / 2, y0 = cy - h / 2, nx = Math.round(w / g), ny = Math.round(h / g);
  loc.path(blob(cx, cy, w * .64, h * .68, 12, .14, q), '#8a74a6', { ...N, op: .16 });
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const u = (i + .5) / nx * 2 - 1, v = (j + .5) / ny * 2 - 1;
    if (Math.hypot(u, v) > 1.14 + q() * .14 || q() < .1) continue;
    const ring = Math.hypot(u * w / h, v), aus = i === 0 || j === 0 || i === nx - 1 || j === ny - 1;
    const col = aus ? '#fff6e4' : (i === 1 || j === 1 || i === nx - 2 || j === ny - 2) ? ((i + j) % 2 ? '#50777a' : '#f2c14e') : ring < .42 ? '#f2c14e' : ring < .8 ? '#8cb8b2' : '#f6e8cd';
    loc.rect(x0 + i * g + .6, y0 + j * g + .6, g - 1.2, g - 1.2, 1, col, { op: .6 });
  }
  dreh(loc, [cx, cy], [cx, cy], turn).forEach((e) => s.add(e));
}
mosaik(350, 190, 66, 46, 5, -9); mosaik(710, 280, 56, 44, 8, 8); mosaik(350, 500, 58, 40, 27, -12); mosaik(90, 190, 56, 40, 3, 12); mosaik(510, 470, 40, 34, 4, -18); mosaik(810, 470, 62, 42, 14, 10);

// ---- 6 Die lange Treppe vor dem Tempel: flach, bebaubar, fuehrt den Blick hinauf ----
{ let y = 136, k = 0; while (y < 205) { const h = 8 + k * .9, a = 62 + k * 5.5, b = 62 + (k + 1) * 5.5; s.path(poly([[550 - a, y], [550 + a, y], [550 + b, y + h], [550 - b, y + h]]), '#f6e8cd', { stroke: '#7a5f66', sw: 1.8 }); flat(s, poly([[550 - b + 1, y + h * .66], [550 + b - 1, y + h * .66], [550 + b - 1, y + h - 1], [550 - b + 1, y + h - 1]]), '#d9c3a2'); s.line(`M${f1(550 - a + 4)} ${f1(y + 2.4)}H${f1(550 + a - 4)}`, '#fffaf0', 1.8); if (k % 2) s.line(`M${f1(550 + rr(R, -50, 50))} ${f1(y + 2)}l-3 ${f1(h * .6)}`, '#a89072', 1.4); y += h; k++; }
  soft(550, 168, 46, 44, '#ffe59a', .5, 6); }

// ---- 7 Weg: Erdweg in fuenf Lagen ----
s.path(PD.groove, '#46261a', N); s.path(PD.edge, '#64361f', N); s.path(PD.earth, '#80452a', N); s.path(PD.mid, '#985734', N);
const cl = PD.cl;
for (let i = 0; i < 210; i++) { const k = Math.floor(R() * cl.length), p = cl[k], nn = PD.nrm[k], off = rr(R, -11, 11), x = p[0] + nn[0] * off, y = p[1] + nn[1] * off, kind = R(); if (kind < .55) s.ell(x, y, rr(R, 1.4, 2.6), rr(R, 1, 1.8), R() < .55 ? '#b57648' : '#64361f', { op: R() < .5 ? .85 : .55 }); else if (kind < .8) s.line(`M${f1(x - 5)} ${f1(y)}q5 -2.4 10 0`, '#b57648', 1.8, { op: .6 }); else s.ell(x, y, rr(R, 3, 5), rr(R, 1.6, 2.6), '#46261a', { op: .18 }); }
for (let k = 14; k < cl.length - 12; k += 17) { const p = cl[k], nn = PD.nrm[k], side = (k / 17) % 2 ? 6 : -6; s.ell(p[0] + nn[0] * side, p[1] + nn[1] * side, 2.4, 3.6, '#46261a', { op: .3 }); }
// Bergkraut in Gruppen
for (const [x, y] of [[20, 112], [36, 120], [-6, 116], [330, 76], [344, 82], [30, 290], [44, 298], [330, 296], [700, 190], [714, 182], [190, 626], [204, 620], [470, 596], [486, 590], [790, 600], [808, 592], [880, 240], [884, 540], [352, 596], [20, 396]]) kraut(s, x, y, 1.05);

const T0 = new S();
// ---- 8 Der Tempel der Pruefung (Weltkarte von nahem) ----
soft(556, 140, 132, 14, '#7a4472', .5, 4);
// goldene Fluegel
fluegel(T0, 466, 76, -1, 138, 72); fluegel(T0, 634, 76, 1, 138, 72);
// Kuppel
T0.path('M494 64Q492 6 550 0Q608 6 606 64Z', '#509996', { sw: 3 });
flat(s, 'M503 56Q506 18 545 7Q524 24 521 56Z', '#64dcd0'); flat(s, 'M566 11Q598 26 600 56H580Q582 28 566 11Z', '#50777a');
for (const d of ['M550 4Q524 20 520 58', 'M550 4V40', 'M550 4Q576 20 580 58']) T0.line(d, C.gold, 3);
T0.line('M508 40Q514 18 536 10', C.crL, 3);
T0.ell(550, 3, 10, 4.4, C.gold, { stroke: INK, sw: 2 });
// Saeulenhalle
T0.path('M452 68H648V122H452Z', '#50777a', { sw: 3 }); flat(s, 'M455 71H495V119H455Z', '#5d8c8c'); flat(s, 'M612 71H645V119H612Z', '#35565c');
// Lichttor in der Mitte
T0.path('M521 122V96Q521 73 550 71Q579 73 579 96V122Z', C.gold, { sw: 3 });
T0.path('M528 122V97Q529 79 550 77Q571 79 572 97V122Z', '#ffb02e', { sw: 2 });
flat(s, 'M535 122V99Q537 86 550 84Q563 86 565 99V122Z', '#ffd469'); flat(s, 'M543 122V101Q545 93 550 92Q555 93 557 101V122Z', '#fff6c8');
for (const x of [461, 487, 510, 590, 613, 639]) saeule(T0, x, 124, 52, 14, { wurf: false });
// Gebaelk und Giebel
T0.path('M440 62H660L657 74H443Z', C.cr, { sw: 2.8 }); flat(s, 'M444 69H656V72H444Z', C.crD);
T0.path('M452 62L550 33L648 62Z', C.cr, { sw: 3 }); T0.path('M478 58L550 38L622 58Z', '#50777a', { sw: 2 });
for (const x of [500, 516, 584, 600]) flat(s, `M${x - 6} 57L${x} 49L${x + 5} 57Z`, C.gold);
T0.line('M456 60L550 33L644 60', C.crL, 3);
T0.circ(550, 50, 9, C.gold, { stroke: INK, sw: 2.4 }); T0.circ(550, 50, 5.4, '#e8813c', { stroke: INK, sw: 1.4 }); funke(T0, 550, 50, .9, C.crL);
for (const [x, y] of [[550, 30], [452, 58], [648, 58]]) T0.path(`M${x} ${y - 11}Q${x + 7} ${y - 2} ${x} ${y + 5}Q${x - 7} ${y - 2} ${x} ${y - 11}Z`, C.gold, { sw: 2 });
// Sockel: zwei Stufen, fuenf Siegel
T0.path('M444 122H656L660 130H440Z', C.cr, { sw: 2.8 }); T0.path('M440 130H660L662 140H438Z', C.crD, { sw: 2.6 }); T0.line('M444 125H656', C.crL, 2.4);
// Seitentor: hier endet der Weg
T0.path('M448 138V96Q448 82 463 80Q478 82 478 96V138Z', C.cr, { sw: 3 });
T0.path('M455 134V98Q455 90 463 89Q471 90 471 98V134Z', '#ffb02e', { sw: 2 }); flat(s, 'M459 132V101Q463 95 467 101V132Z', '#fff0b0');
funke(T0, 463, 77, .9);
dreh(T0, [550, 140], [550, 146], 0, .92).forEach((e) => s.add(e));
// Feuerschalen am Treppenkopf
function schale(x, y, k = 1) { s.path(`M${x - 4 * k} ${y}L${x - 2 * k} ${y - 18 * k}H${x + 2 * k}L${x + 4 * k} ${y}Z`, '#50777a', { sw: 2 }); s.path(`M${x - 11 * k} ${y - 24 * k}Q${x} ${y - 12 * k} ${x + 11 * k} ${y - 24 * k}Z`, C.gold, { sw: 2 }); soft(x, y - 30 * k, 16 * k, 16 * k, '#ffd469', .7, 4); s.path(`M${x} ${y - 40 * k}Q${x + 7 * k} ${y - 29 * k} ${x} ${y - 24 * k}Q${x - 7 * k} ${y - 29 * k} ${x} ${y - 40 * k}Z`, '#fff0a0', { stroke: '#e8742c', sw: 1.8 }); }
schale(478, 172); schale(622, 172);
wolke(s, 344, 58, 76, 16, 71, { col: '#ffffff', unter: '#d3dff0', linie: '#8fa3c4', saum: false });
wolke(s, 762, 60, 84, 17, 72, { col: '#ffffff', unter: '#d3dff0', linie: '#8fa3c4', saum: false });

// ---- 9 Riesentafel: fuenf Stuehle und der leere sechste ----
s.ell(508, 370, 108, 14, '#7a4472', { ...N, op: .2 });
function stuhl(x, y, k, leer) {
  const X = (u) => f1(x + u * k), Y = (v) => f1(y + v * k);
  // Lehne aus Cremestein mit Rundbogen, goldene Armknaeufe und Bogenlinie (wie der sechste Stuhl der Weltkarte)
  s.path(`M${X(-12.5)} ${Y(32)}V${Y(-13)}Q${X(-12)} ${Y(-27)} ${X(0)} ${Y(-28)}Q${X(12)} ${Y(-27)} ${X(12.5)} ${Y(-13)}V${Y(32)}Z`, leer ? '#d9c3a2' : C.cr, { sw: 2.6 });
  s.path(`M${X(-8)} ${Y(24)}V${Y(-10)}Q${X(-7)} ${Y(-19)} ${X(0)} ${Y(-19)}Q${X(7)} ${Y(-19)} ${X(8)} ${Y(-10)}V${Y(24)}Z`, leer ? '#a78a86' : '#50777a', { stroke: '#7a5f66', sw: 1.4 });
  s.line(`M${X(-9.6)} ${Y(-15)}Q${X(-8)} ${Y(-23)} ${X(0)} ${Y(-24)}Q${X(8)} ${Y(-23)} ${X(9.6)} ${Y(-15)}`, C.gold, 2.4);
  for (const q of [-1, 1]) s.path(`M${X(q * 10)} ${Y(10)}H${X(q * 16)}V${Y(16)}H${X(q * 10)}Z`, C.gold, { sw: 1.6 });
}
STUHL.forEach(([x, y]) => stuhl(x, y, 1, false)); stuhl(STUHL6[0], STUHL6[1], 1.3, true);
// Tafel
s.path('M416 332H598L608 346H406Z', '#fff6e4', { sw: 3 }); s.path('M406 346H608V357H406Z', C.cr, { sw: 2.8 }); flat(s, 'M409 352H605V355H409Z', C.crD);
for (const x of [422, 462, 552, 592]) { s.path(`M${x - 8} 357H${x + 8}L${x + 10} 372H${x - 10}Z`, C.crD, { sw: 2.4 }); s.line(`M${x - 3} 360V369`, C.crL, 2); }
STUHL.forEach(([x]) => { s.ell(x + 2, 339, 9.5, 3.4, C.gold, { stroke: INK, sw: 1.6 }); s.ell(x + 2, 338.4, 5, 1.6, '#fff0b0', N); });
s.path('M496 346H520L517 366L508 372L499 366Z', '#50777a', { sw: 2.2 }); s.circ(508, 355, 5.5, C.gold, { stroke: INK, sw: 1.6 });
s.line('M420 335H594', C.crL, 2); s.line('M548 347l5 5l-3 6', '#7a5f66', 1.4);
// Versteck: ein gefluegelter Botenschuh unter dem sechsten Stuhl (Hermion war hier)
s.path('M586 368Q588 361 594 361L596 367Q603 367 606 371Q596 374 586 372Z', C.gold, { sw: 1.6 }); s.path('M588 364Q580 355 574 357Q578 361 577 362Q580 365 586 367Z', '#fffaf0', { sw: 1.4 });
kraut(s, 402, 372, .9); kraut(s, 612, 372, .9);

// ---- 10 Die ruhigen Bauten ----
const wehe = (cx, y, w, h) => { flat(s, `M${cx - w / 2} ${y}Q${cx - w * .22} ${y - h} ${cx + w * .06} ${y - h * .6}Q${cx + w * .3} ${y - h} ${cx + w / 2} ${y}Q${cx} ${y + h * .5} ${cx - w / 2} ${y}Z`, '#ddd0ea', .97); s.line(`M${cx - w * .4} ${y - h * .28}Q${cx - w * .2} ${y - h * .9} ${cx + w * .04} ${y - h * .55}`, '#f8f2fd', 2.2); };
// Saeulenrest der alten Pruefung [7..8, 2..3]
wurf(s, 376, 198, 62, 50, .2);
s.path('M334 196H406L412 208H328Z', C.crD, { sw: 2.6 }); s.path('M340 182H400L406 196H334Z', C.cr, { sw: 2.6 }); s.line('M344 186H394', C.crL, 2.4);
saeule(s, 352, 188, 66, 18, { wurf: false }); saeule(s, 390, 188, 66, 18, { wurf: false });
s.path('M338 112L404 108L406 122L340 126Z', C.cr, { sw: 2.8 }); s.line('M344 115L398 112', C.crL, 2.4); s.circ(371, 117, 4.4, C.gold, { stroke: INK, sw: 1.4 });
s.path('M396 196L410 186L418 200L402 206Z', C.cr, { sw: 2.4 });
wehe(372, 210, 92, 10); kraut(s, 330, 206, 1); kraut(s, 414, 208, 1);
// Alter Obelisk [16, 5..7]
wurf(s, 710, 366, 30, 66, .24);
s.path('M686 362H734L739 376H681Z', C.crD, { sw: 2.6 }); s.path('M692 352H728L732 362H688Z', C.cr, { sw: 2.4 });
s.path('M697 352L701 256L710 240L719 256L723 352Z', C.cr, { sw: 3 }); flat(s, 'M710 242L719 256L723 350H712Z', C.crD); s.path('M701 256L710 240L719 256Z', C.gold, { sw: 2 }); s.line('M701 348L704 260', C.crL, 2.8);
glyphs(s, [[709, 272], [710, 292], [710, 312], [710, 332]], .95, '#a0503c', .9);
s.line('M704 318l7 5l-4 8', '#7a5f66', 1.4); wehe(712, 378, 60, 8); kraut(s, 684, 378, .9); kraut(s, 740, 378, .9);
// Opferschale auf Dreifuss [6, 10..11]
wurf(s, 310, 524, 32, 40, .24);
for (const d of ['M300 524L304 486', 'M320 524L316 486', 'M310 530V488']) { s.line(d, INK, 7); s.line(d, '#c89430', 3.4); }
s.path('M288 474Q290 496 310 498Q330 496 332 474Z', C.gold, { sw: 2.8 }); s.ell(310, 474, 22, 6, '#c89430', { stroke: INK, sw: 2.4 }); s.line('M294 482Q298 490 306 493', '#fff0a0', 2.4);
soft(310, 462, 22, 24, '#ffd469', .7, 4);
s.path('M310 444Q322 462 316 472Q310 476 304 472Q298 462 310 444Z', '#fff0a0', { stroke: '#e8742c', sw: 2.2 });
s.path('M292 524H328L332 532H288Z', C.crD, { sw: 2.4 });
// Saeulen am Rand: gestuerzt, ausserhalb des Feldes
{ const L = new S(); R1.saeuleLiegt(L); dreh({ o: L.o.slice(1) }, [445, 96], [892, 212], 74, .9).forEach((e) => s.add(e)); }
kraut(s, 872, 260, 1.2);
saeule(s, 14, 232, 78, 20); saeule(s, -16, 250, 48, 18, { bruch: true }); wehe(2, 256, 66, 9); kraut(s, 34, 254, 1);
// Zypressen, Oliven, runde Buesche in Gruppen
for (const [x, y, k] of [[-6, 110, 1], [16, 126, .76], [208, 56, .6], [228, 52, .46], [872, 104, 1.05], [894, 126, .8], [878, 360, .9], [-14, 330, 1.1], [8, 352, .8], [848, 628, 1.05], [872, 612, .76], [198, 634, .7]]) zypresse(s, x, y, k);
R1.olive(s, 44, 100, .66); R1.olive(s, 838, 92, .6);
for (const [x, y, rx] of [[52, 134, 14], [70, 138, 11], [858, 134, 14], [-24, 172, 16], [900, 380, 15], [306, 624, 12], [856, 196, 0]]) if (rx) { s.ell(x + 6, y + 6, rx, rx * .4, '#7a4472', { ...N, op: .22 }); s.path(blob(x, y, rx, rx * .74, 9, .14, R), '#8fa67e', { sw: 2.2 }); flat(s, blob(x - rx * .28, y - rx * .26, rx * .55, rx * .36, 7, .18, R), '#bccb9c'); }
for (const [x, y, k] of [[-30, 392, .8], [860, 290, .7], [70, 62, .6], [560, 632, .7], [260, 634, .5]]) brocken(s, x, y, k, 9);
// Reiselager der Pilger (rechts, ausserhalb des Felds)
wurf(s, 884, 560, 70, 34, .2);
R1.zelt(s, 876, 556, 52, 42); R1.zelt(s, 912, 540, 32, 28, C.cr, '#50777a'); R1.amphore(s, 860, 582, .72); R1.amphore(s, 874, 586, .56); R1.reisender(s, 906, 580, '#8a5fb0'); R1.reisender(s, 892, 590, '#3f78a8');

// ---- 11 Abgrund: Wolken unten im Einschnitt und rund um den Berg ----
for (const [x, y, w, h, k] of [[20, 466, 110, 24, 21], [70, 540, 100, 22, 22], [-20, 596, 150, 32, 23], [74, 640, 120, 28, 24]]) W(x, y, w, h, k);
for (const [x, y, w, h, k] of [[-108, 110, 120, 30, 41], [-118, 250, 140, 36, 42], [-86, 400, 120, 30, 43], [-70, 680, 210, 44, 44], [170, 694, 220, 38, 45], [390, 684, 180, 30, 46], [580, 696, 240, 40, 47], [790, 682, 190, 32, 48], [968, 650, 200, 48, 49], [1010, 440, 130, 32, 50], [996, 270, 120, 28, 51], [1012, 110, 140, 32, 52]]) W(x, y, w, h, k);
// Adler-Schatten und Voegel fern
for (const [x, y, k] of [[140, 22, 1], [164, 30, .7], [848, 24, .8]]) s.line(`M${x - 8 * k} ${y}q${4 * k} ${-5 * k} ${8 * k} 0q${4 * k} ${-5 * k} ${8 * k} 0`, '#4a5a80', 1.8);

fs.writeFileSync(OUT + 'pruefung-der-fuenf-scene.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${s}\n</svg>\n`);
console.log('scene', s.o.length);
