import fs from 'fs';
import { C, S, smooth, blob, rng, rr, f1, tc, T, OX, OY } from './lib.mjs';
import { pathData, distToPath } from './weg.mjs';
import * as O from './objekte.mjs';
import * as R1 from './sdr/objekte.mjs';
import { C as SC } from './sdr/lib.mjs';
import { dreh } from './dreh.mjs';
import { HIN } from './hindernisse.mjs';
import { G, yArch } from './geo.mjs';
// Strasse-der-Riesen-Bausteine ans Abendlicht anpassen (Form und Strich bleiben)
Object.assign(SC, { shade: '#7a4472', m: '#ead3ae', mL: '#f6e8cd', mD: '#c7ad88', mS: '#a78a86', mLine: '#7a5f66', olive: '#97954f', oliveD: '#6c6a3c', oliveL: '#c9b868', cyp: '#566037', cypD: '#3a3f2c', cypL: '#8b8a45', cream: '#f3dcc0', door: '#4a2a2c' });
const OUT = new URL('../', import.meta.url).pathname;
const INK = C.ink, DUNE = C.dune;
const ST = { l: '#fff6e0', m: '#f6e8cd', mm: '#e3cba6', d: '#c7ad88', dd: '#a78a86', line: '#7a5f66' };
const VB = [-340, -10, 1580, 680];
const s = new S(); const R = rng(2026);
const PD = pathData();
const OB = HIN.flatMap((h) => h.kacheln);
const onObst = (x, y, m = 6) => OB.some(([c, r]) => x > OX + c * T - m && x < OX + c * T + T + m && y > OY + r * T - m && y < OY + r * T + T + m);
const farPath = (x, y, m = 30) => distToPath(PD.cl, x, y) > m;
const inField = (x, y) => x > OX && x < 850 && y > OY && y < 610;
const N = { stroke: null, nostroke: true };
const flat = (d, col, op = 1) => s.path(d, col, { ...N, op });
const poly = (pts) => 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
const shadow = (pts, op = 0.22) => flat(poly(pts), DUNE, op);
// langer Schatten nach rechts (Sonne tief am linken Rand)
const long = (x0, x1, y, h, op = 0.24) => shadow([[x0 + 4, y], [x1, y - 3], [x1 + h * 1.05, y - h * 0.22], [x1 + h * 1.1, y - h * 0.22 - 14], [(x0 + x1) / 2 + h * 0.5, y - h * 0.34]], op);

// ---- 1 Boden: Kupfer und Ocker zur Sonne, Violett zum Berg ----
s.rect(-700, -340, 2400, 1360, null, '#e08e52', N);
const patch = (cx, cy, rx, ry, col, op) => flat(blob(cx, cy, rx, ry, 9, 0.18, R), col, op);
patch(-120, 300, 520, 330, '#f5b565', 0.6); patch(-200, 280, 300, 230, '#ffd593', 0.45); patch(200, 130, 330, 170, '#f5b565', 0.36); patch(360, 470, 280, 160, '#f5b565', 0.3);
patch(330, 290, 280, 150, '#c9733a', 0.24); patch(120, 640, 420, 130, '#c9733a', 0.34); patch(560, 380, 250, 170, '#c9733a', 0.22);
// trockene Wiesenflecken (wie Strasse der Riesen)
for (const [x, y, rx, ry, o] of [[60, 120, 190, 110, 0.5], [330, 590, 240, 80, 0.42], [520, 140, 150, 90, 0.3], [-220, 520, 180, 120, 0.4], [640, 560, 120, 90, 0.3]]) { patch(x, y, rx, ry, '#c4a047', o * 0.8); patch(x + 20, y - 8, rx * 0.62, ry * 0.6, '#d9b556', o * 0.7); }
// Violett zum Berg hin
patch(820, 240, 300, 360, '#a2506e', 0.24); patch(930, 420, 330, 300, '#8a4a96', 0.26); patch(1050, 620, 380, 220, '#8a4a96', 0.3); patch(720, 20, 300, 140, '#8a4a96', 0.18); patch(1150, 300, 240, 420, '#7a3e8e', 0.3); patch(690, 650, 260, 110, '#8a4a96', 0.2);
// tiefe Sonne am linken Rand (Ringe wie Karawanenrast)
for (const [r, o] of [[330, 0.1], [240, 0.14], [160, 0.2], [100, 0.3]]) s.circ(-84, 236, r, '#ff8a30', { op: o });
s.circ(-84, 236, 54, '#ffb347', N); s.circ(-84, 236, 37, '#ffe9a0', { op: 0.95 });

// ---- 2 Klopfwellen: grosse weiche Gelaendewellen in Boegen um das Tor (Duenen-Rezept) ----
const WC = [890, 280];
function welle(rad, a0, a1, depth, op, hi) {
  const at = (a, r) => { const t = a * Math.PI / 180; const w = 1 + Math.sin(a * 0.11 + rad * 0.03) * 0.022; return [WC[0] + Math.cos(t) * r * w, WC[1] + Math.sin(t) * r * w]; };
  const n = 14, outer = [], inner = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, k = Math.sin(Math.PI * i / n) ** 0.8; outer.push(at(a, rad)); inner.push(at(a, rad - depth * k)); }
  const line = (dx) => smooth(outer.map(([x, y]) => [x + dx, y]), false);
  flat(smooth(outer, false) + 'L' + smooth(inner.slice().reverse(), false).slice(1) + 'Z', DUNE, op + 0.05);
  flat(smooth(outer, false) + 'L' + smooth(inner.map(([x, y], i) => [(x + outer[i][0] * 2) / 3, (y + outer[i][1] * 2) / 3]).reverse(), false).slice(1) + 'Z', DUNE, 0.1);
  s.path(line(-3), null, { stroke: '#ffd593', sw: 5.4, cap: 'round', op: hi });
  s.path(line(0), null, { stroke: '#c9733a', sw: 1.9, cap: 'round', op: hi * 0.85 });
}
welle(235, 108, 158, 30, 0.2, 0.85); welle(232, 176, 252, 26, 0.18, 0.8);
welle(350, 96, 134, 34, 0.22, 0.9); welle(356, 142, 205, 30, 0.16, 0.75); welle(345, 214, 244, 24, 0.18, 0.8);
welle(490, 118, 170, 40, 0.2, 0.85); welle(496, 178, 222, 36, 0.2, 0.85);
welle(640, 104, 146, 42, 0.24, 0.9); welle(652, 156, 200, 46, 0.18, 0.8); welle(645, 205, 230, 30, 0.2, 0.8);
welle(815, 130, 172, 50, 0.22, 0.85); welle(822, 179, 214, 48, 0.22, 0.85);
welle(1010, 141, 176, 56, 0.24, 0.85); welle(1020, 184, 212, 52, 0.22, 0.8);
welle(1190, 150, 208, 60, 0.24, 0.8);
// Rippelstriche wie Karawanenrast
for (let i = 0; i < 190; i++) {
  const x = rr(R, -330, 1220), y = rr(R, -4, 664);
  if (!farPath(x, y, 30) || (inField(x, y) && onObst(x, y, 10))) continue;
  const w = rr(R, 10, 20);
  s.line(`M${f1(x)} ${f1(y)}q${f1(w * 0.25)} -3.2 ${f1(w * 0.5)} 0t${f1(w * 0.5)} 0`.replace(/t([\d.-]+) 0$/, (m, v) => `q${f1(v / 2)} -3.2 ${v} 0`), R() < 0.5 ? '#c9733a' : '#ffd593', 1.7, { op: R() < 0.5 ? 0.5 : 0.7 });
}
// ---- 3 Ferner Rand oben: dunklerer Hang, winzige Pilger (wie die Karawane in Karawanenrast) ----
flat('M-700 -340H760V8Q640 30 520 16Q420 40 300 24Q190 10 96 32Q-20 14 -120 30Q-240 6 -360 34L-700 20Z', '#a25a66', 0.55);
flat('M-700 -340H720V-4Q610 14 500 0Q380 18 250 4Q130 -8 20 10Q-100 -6 -220 10L-700 -6Z', '#7a4472', 0.45);
s.path('M-360 34Q-240 6 -120 30Q-20 14 96 32Q190 10 300 24Q420 40 520 16Q640 30 730 10', null, { stroke: '#ffd593', sw: 3.4, cap: 'round', op: 0.75 });
for (let i = 0; i < 7; i++) { const x = 420 + i * 19, y = 22 + Math.sin(i * 1.1) * 2 - i * 1.3; flat(`M${x - 3.5} ${y}L${x - 2} ${y - 9}Q${x} ${y - 11} ${x + 2} ${y - 9}L${x + 3.5} ${y}Z`, '#6a3a5c', 0.9); s.circ(x, y - 13, 2.6, '#6a3a5c', N); if (i % 2) s.line(`M${x + 5} ${y}V${y - 15}`, '#6a3a5c', 1.4); }

// ---- 4 Berg: geschichteter Fels, halb um das Tor gewachsen ----
const R1c = '#c4756a', R2c = '#e89c76', R3c = '#8a4f6e', R4c = '#a65f68';
const rock = (d, col, sw = 3.2) => s.path(d, col, { sw });
shadow([[1000, 330], [1110, 380], [1240, 520], [1240, 640], [1080, 560]], 0.3);
// hintere Masse
rock('M612 -340L640 -40Q668 -6 700 2Q712 26 730 34L736 292L1040 320Q1060 380 1052 446Q1100 470 1126 520Q1180 552 1260 560L1300 -340Z', R4c);

// Berg hinter dem Bogen (reicht oben aus dem Bild)
rock('M606 -340L1140 -340L1130 40L1040 80L1030 30L1000 4L750 4L722 40L690 46Q660 20 634 0Z', R4c);
flat('M640 -340H760L744 -40Q700 -30 668 -4L646 -20Z', R2c, 0.75); flat('M980 -340H1080L1070 -30Q1020 -10 990 -30Z', R3c, 0.8);
for (const [a, b, c, d] of [[636, -30, 720, -22], [664, 6, 736, 12], [780, -44, 900, -40], [940, -30, 1040, -36]]) s.line(`M${a} ${b}Q${(a + c) / 2} ${b + 8} ${c} ${d}`, R3c, 2.4, { op: 0.9 });
// kantige Schichten links des Tors
for (const [d, c] of [['M690 30L728 40L734 96L704 90Z', R1c], ['M706 120L734 112L732 196L712 188Z', R3c], ['M714 196L734 204L736 268L722 262Z', R1c]]) s.path(d, c, { sw: 2.6 });
flat('M694 36L724 44L726 56L698 50Z', R2c); flat('M716 208L730 212L731 240L720 236Z', R2c);
// Felsschichten rechts
const fels = (pts, col) => rock(smooth(pts), col);
fels([[1010, -40], [1060, -60], [1120, -20], [1150, 60], [1108, 96], [1030, 84]], R1c);
fels([[1028, 84], [1120, 96], [1180, 150], [1196, 250], [1120, 268], [1036, 240]], R1c);
fels([[1034, 240], [1130, 262], [1214, 320], [1230, 420], [1140, 420], [1050, 380]], R4c);
fels([[1040, 370], [1140, 420], [1236, 440], [1290, 540], [1190, 548], [1110, 516], [1056, 450]], R1c);
fels([[1120, -340], [1300, -340], [1310, 300], [1230, 310], [1176, 140], [1140, 40]], R3c);
for (const d of ['M1032 -30Q1062 -54 1100 -32Q1070 -28 1050 0Z', 'M1038 92Q1090 96 1130 120Q1080 118 1060 150Z', 'M1046 248Q1110 264 1160 300Q1100 290 1074 320Z', 'M1056 378Q1100 410 1150 430Q1100 430 1084 448Z', 'M1100 505Q1150 532 1200 540Q1140 534 1100 505Z']) flat(d, R2c);
for (const d of ['M1118 80Q1150 70 1146 40Q1158 80 1118 96Z', 'M1180 160Q1194 210 1192 246L1120 262Q1180 230 1180 160Z', 'M1220 330Q1232 380 1228 418L1150 418Q1214 390 1220 330Z', 'M1240 450Q1270 500 1286 536L1200 546Q1262 520 1240 450Z']) flat(d, R3c, 0.85);
for (const [a, b, c, d] of [[1036, 40, 1110, 48], [1040, 160, 1170, 188], [1060, 320, 1190, 360], [1100, 470, 1240, 488], [1040, 130, 1090, 134], [1150, 220, 1190, 226]]) s.line(`M${a} ${b}Q${(a + c) / 2} ${b + 9} ${c} ${d}`, R3c, 2.2, { op: 0.85 });
s.line('M1064 100l10 22l-8 16l12 26M1140 340l-8 20l10 14M1090 -10l6 24l-10 14', ST.line, 1.8, { op: 0.75 });

// ---- 5 Weg (fuenf Lagen, Kiesel, Spuren wie Karawanenrast) ----
s.path(PD.groove, C.pathGroove, N); s.path(PD.edge, C.pathEdge, N); s.path(PD.earth, C.pathEarth, N); s.path(PD.mid, C.pathMid, N);
const cl = PD.cl;
for (let i = 0; i < 190; i++) {
  const k = Math.floor(R() * cl.length), p = cl[k], nn = PD.nrm[k], off = rr(R, -11, 11);
  const x = p[0] + nn[0] * off, y = p[1] + nn[1] * off, kind = R();
  if (x > 725 && y > 280 && y < 345) continue;
  if (kind < 0.5) s.ell(x, y, rr(R, 1.4, 2.6), rr(R, 1, 1.8), R() < 0.5 ? C.pathL : C.pathEdge, { op: R() < 0.5 ? 0.75 : 0.5 });
  else if (kind < 0.8) s.path(`M${f1(x - 5)} ${f1(y)}q5 -2.4 10 0`, null, { stroke: C.pathL, sw: 1.8, cap: 'round', op: 0.6 });
  else s.ell(x, y, rr(R, 3, 5), rr(R, 1.6, 2.6), C.pathGroove, { op: 0.16 });
}
for (let k = 14; k < cl.length - 12; k += 17) { const p = cl[k], nn = PD.nrm[k], side = (k / 17) % 2 ? 6 : -6; const x = p[0] + nn[0] * side, y = p[1] + nn[1] * side; if ((k / 17) % 3 === 0) { s.ell(x - 1.6, y, 1.6, 2.4, C.pathGroove, { op: 0.4 }); s.ell(x + 1.6, y, 1.6, 2.4, C.pathGroove, { op: 0.4 }); } else s.ell(x, y, 2.4, 3.6, C.pathGroove, { op: 0.3 }); }

// ---- 6 Alte Fliesen (mosaik aus Strasse der Riesen): vom Klopfen verschoben, flach, bebaubar ----
function mosaik(cx, cy, w, h, seed, shift = 7, turn = 8) {
  const q = rng(seed), g = 6.6, loc = new S();
  const x0 = cx - w / 2, y0 = cy - h / 2, nx = Math.round(w / g), ny = Math.round(h / g);
  loc.path(blob(cx, cy, w * 0.66, h * 0.7, 12, 0.14, q), '#a8603a', { ...N, op: 0.26 });
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const u = (i + 0.5) / nx * 2 - 1, v = (j + 0.5) / ny * 2 - 1;
    if (Math.hypot(u, v) > 1.16 + q() * 0.14 || q() < 0.08) continue;
    const ring = Math.hypot(u * w / h, v), sect = Math.floor((Math.atan2(v, u) + Math.PI) / (Math.PI / 3)) % 6;
    const aussen = i === 0 || j === 0 || i === nx - 1 || j === ny - 1;
    const col = aussen ? '#f6e8cd' : (i === 1 || j === 1 || i === nx - 2 || j === ny - 2) ? ((i + j) % 2 ? '#9b5445' : '#c9733a') : ring > 0.3 && ring < 0.78 ? (sect === 1 ? '#7a5f66' : sect % 2 ? '#4f8b80' : '#f2c14e') : '#f6e8cd';
    const br = u > 0.18 ? shift : 0; // Bruch: eine Haelfte ist weggeschoben
    loc.rect(x0 + i * g + 0.6 + br * 0.8, y0 + j * g + 0.6 + br * 0.4, g - 1.2, g - 1.2, 1, col, { op: 0.72 });
  }
  loc.line(`M${cx + w * 0.1} ${y0 - 4}l6 ${h * 0.3}l-5 ${h * 0.25}l7 ${h * 0.45}`, '#7a5f66', 2, { op: 0.7 });
  for (let k = 0; k < 3; k++) { const px = cx + (q() - 0.5) * w, py = cy + (q() < 0.5 ? -1 : 1) * h * 0.42; loc.path(blob(px, py, 17, 8, 8, 0.3, q), '#e8a062', { ...N, op: 0.9 }); } // angeweht
  dreh(loc, [cx, cy], [cx, cy], turn).forEach((e) => s.add(e));
}
mosaik(330, 232, 76, 52, 5, 7, -11); mosaik(620, 165, 96, 66, 8, 9, 9); mosaik(585, 500, 70, 48, 27, 6, -16); mosaik(-150, 430, 90, 60, 3, 8, 14);
// Grasbueschel und Kiesel wie Karawanenrast
for (let i = 0; i < 230; i++) {
  const x = rr(R, -330, 1220), y = rr(R, 40, 664);
  if (!farPath(x, y, 27) || (inField(x, y) && onObst(x, y, 10))) continue;
  if (x > 720 && x < 1060 && y < 470) continue;
  const k = R(), sz = inField(x, y) ? 1 : 1.2;
  if (k < 0.68) R1.tuft(s, x, y, R() < 0.5 ? '#a8742c' : '#86802f', 0.85 * sz);
  else s.ell(x, y, rr(R, 2.2, 3.4) * sz, rr(R, 1.4, 2.2) * sz, '#c9733a', { stroke: INK, sw: 1.2, op: 0.9 });
}

// ---- 7 Das Tor: Pfeiler, Bogen, Schwelle, Riesentreppe ----
// Schatten des Treppensockels nach rechts
shadow([[1020, 452], [1060, 300], [1140, 372], [1120, 440]], 0.3);
s.ell(884, 452, 160, 16, DUNE, { op: 0.26 });
// Treppe der Riesen (vier Stufen), Form wie treppe()
const stufe = (x0, x1, y, h) => {
  s.path(`M${x0} ${y}L${x1} ${y}L${x1 + 3} ${y + h}L${x0 - 4} ${y + h}Z`, ST.d, { sw: 3.2 });
  flat(`M${x0 + 1} ${y + 1}H${x1 - 1}V${y + h * 0.4}H${x0}Z`, ST.m);
  s.line(`M${x0 + 2} ${y + 3}H${x1 - 4}`, ST.l, 3.4);
  for (let x = x0 + 30 + R() * 30; x < x1 - 20; x += 56 + R() * 40) s.line(`M${x} ${y + 4}l${rr(R, -4, 4)} ${h - 8}`, ST.line, 2);
};
stufe(714, 1030, 418, 30); stufe(722, 1024, 390, 28); stufe(728, 1018, 364, 26);
flat('M728 364H1018L1021 372H726Z', DUNE, 0.18);
// Podest (Schwelle): Weg muendet links
s.path('M724 292H1022L1018 364H728Z', ST.mm, { sw: 3.4 });
flat('M727 295H1018L1016 312H728Z', DUNE, 0.14);
s.line('M780 298L770 362M858 298L856 362M940 298L946 362M730 334H1012', ST.line, 2, { op: 0.8 });
// ausgetretene Erde, Weg laeuft auf der Schwelle aus
flat('M722 293Q760 292 790 300Q826 308 812 322Q790 330 760 328L722 328Z', C.pathEarth, 0.8);
flat('M722 299Q752 298 776 306Q792 312 776 318L722 321Z', C.pathMid, 0.75);
s.line('M724 291Q750 293 768 290M724 329Q746 327 766 330', C.pathGroove, 2.4);
// Bruch und Sand
s.line('M1000 364l-10 22l8 10M742 392l6 14l-6 12M905 418l8 16', INK, 2);
// Innenraum (hinter den Fluegeln): warmes Dunkel
const arch = [[G.xL, G.bottom], [G.xL, G.spring]]; for (let x = G.xL + 5; x < G.xR; x += 6) arch.push([x, yArch(x)]); arch.push([G.xR, G.spring], [G.xR, G.bottom]);
flat(poly(arch), '#5a2f3c');
// Bogensteine (Keilsteine mit Runen), ragen oben aus dem Bild
const ring = (a, r) => { const t = a * Math.PI / 180; return [G.cx + Math.cos(t) * r * 1.0, G.spring + Math.sin(t) * r * 0.98]; };
for (let i = 0; i < 9; i++) {
  const a0 = 180 + i * 20, a1 = a0 + 20;
  const pts = [ring(a0, 95), ring(a0 + 10, 95), ring(a1, 95), ring(a1, 158), ring(a0 + 10, 162), ring(a0, 158)];
  s.path(poly(pts), i % 2 ? ST.m : ST.mm, { sw: 3.2 });
  s.line(`M${ring(a0 + 3, 102).join(' ')}L${ring(a0 + 2, 148).join(' ')}`, ST.l, 3.6);
  const [gx, gy] = ring(a0 + 10, 127); O.glyphs(s, [[gx, gy]], 2.1, i % 3 ? '#8a5a86' : '#b4533a', 0.85);
}
// Pfeiler
function pfeiler(x0, x1, links) {
  s.path(`M${x0 - 3} 292L${x0 + 1} 150L${x0 - 1} 30L${x1 + 1} 30L${x1 - 1} 160L${x1 + 3} 292Z`, ST.m, { sw: 3.4 });
  flat(`M${x0 + 2} 290L${x0 + 5} 34H${x0 + 15}L${x0 + 14} 290Z`, ST.l);
  flat(`M${x1 - 14} 290L${x1 - 13} 34H${x1 - 2}L${x1 - 3} 290Z`, ST.d);
  for (const y of [70, 148, 224]) { s.line(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + 4} ${x1} ${y - 2}`, ST.line, 2.2); s.line(`M${x0 + 2} ${y + 4}H${x1 - 4}`, ST.l, 1.8, { op: 0.8 }); }
  O.glyphs(s, [[(x0 + x1) / 2, 48], [(x0 + x1) / 2 + 1, 108], [(x0 + x1) / 2 - 1, 186], [(x0 + x1) / 2, 256]], 2, '#8a5a86', 0.9);
  s.line(links ? `M${x0 + 14} 112l8 16l-6 14l10 22M${x1 - 8} 232l-6 14` : `M${x1 - 16} 70l-9 18l7 12l-8 20`, ST.line, 2);
  // Sockel
  s.path(`M${x0 - 9} 270H${x1 + 8}L${x1 + 10} 294H${x0 - 11}Z`, ST.mm, { sw: 3.2 }); flat(`M${x0 - 7} 272H${x1 + 6}V278H${x0 - 7}Z`, ST.l);
}
pfeiler(728, 778, true); pfeiler(968, 1022, false);
flat('M968 34H986L984 290H968Z', DUNE, 0.16);
// Fels waechst ueber Pfeiler und Bogen
const bank2 = (x0, x1, y0, y1, col) => {
  s.path(poly([[x0 + rr(R, 0, 6), y0 + 4], [x0 + 14, y0 - 2], [x1 - 10, y0 + rr(R, -2, 3)], [x1 + rr(R, -4, 4), y0 + 10], [x1 - rr(R, 0, 6), y1], [x0 + rr(R, 0, 5), y1]]), col, { sw: 3 });
  flat(poly([[x0 + 6, y0 + 5], [x0 + 16, y0 + 2], [x1 - 14, y0 + 3], [x1 - 22, y0 + 10], [x0 + 18, y0 + 12], [x0 + 13, y1 - 3], [x0 + 6, y1 - 3]]), R2c);
  flat(poly([[x1 - 18, y0 + 8], [x1 - 4, y0 + 11], [x1 - 7, y1 - 2], [x1 - 22, y1 - 2]]), R3c, 0.85);
};
bank2(984, 1046, -40, -4, R1c); bank2(996, 1062, -4, 40, R4c); bank2(990, 1036, 40, 86, R1c);
bank2(1004, 1070, 190, 240, R4c); bank2(992, 1054, 240, 290, R1c); bank2(1000, 1080, 290, 338, R4c); bank2(988, 1066, 338, 388, R1c); bank2(1004, 1104, 388, 430, R4c); bank2(998, 1086, 430, 468, R1c);
// Bergarme: Schichtfels in Baenken (wie der Felsbogen der Karawanenrast), oben (16,0)(16,1), unten (16,7..9)
const bank = (x0, x1, y0, y1, col, j = 6) => {
  s.path(poly([[x0 + rr(R, 0, j), y0 + 4], [x0 + 12, y0 - 2], [(x0 + x1) / 2, y0 + rr(R, -3, 3)], [x1 - 6, y0 - 1], [x1 + rr(R, -3, 3), y0 + 7], [x1 - rr(R, 0, 4), y1], [(x0 + x1) / 2 - 6, y1 + 2], [x0 + rr(R, 0, 4), y1 - 1]]), col, { sw: 3 });
  flat(poly([[x0 + 5, y0 + 5], [x0 + 13, y0 + 1], [x1 - 10, y0 + 2], [x1 - 16, y0 + 7], [x0 + 16, y0 + 9], [x0 + 11, y1 - 2], [x0 + 5, y1 - 3]]), R2c);
  flat(poly([[x1 - 13, y0 + 6], [x1 - 3, y0 + 8], [x1 - 5, y1 - 2], [x1 - 17, y1 - 1]]), R3c, 0.85);
  s.line(`M${x0 + 10} ${(y0 + y1) / 2 + 3}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 7} ${x1 - 14} ${(y0 + y1) / 2}`, R3c, 1.8, { op: 0.85 });
};
long(668, 728, 126, 40, 0.24);
bank(690, 736, -40, -4, R1c); bank(668, 744, -4, 34, R4c); bank(678, 732, 34, 66, R1c); bank(656, 736, 66, 100, R1c); bank(666, 730, 100, 126, R4c);
long(690, 726, 450, 30, 0.2);
bank(706, 734, 338, 372, R4c, 3); bank(694, 732, 372, 410, R1c); bank(690, 740, 410, 450, R4c);
O.fels(s, 700, 456, 0.7); O.fels(s, 660, 128, 0.7); R1.tuft(s, 720, 336, '#86802f', 1.1); R1.tuft(s, 694, 66, '#86802f', 1.2); R1.tuft(s, 712, -4, '#86802f', 1.1);
// angewehte Erde und Grasnarbe am Sockel
flat('M686 452Q722 430 756 446Q800 436 850 450Q910 440 966 452Q1020 436 1072 460L1110 478L690 468Z', '#e08e52'); s.path('M686 452Q722 430 756 446Q800 436 850 450Q910 440 966 452Q1020 436 1072 460', null, { stroke: '#c9733a', sw: 2.4, cap: 'round' });
for (const [x, y, k] of [[716, 456, 0.9], [1046, 458, 1.3], [1076, 470, 0.8], [1026, 336, 0.7]]) O.fels(s, x, y, k);
for (const [x, y] of [[742, 449], [768, 452], [1004, 450], [1060, 302], [996, 84]]) R1.tuft(s, x, y, '#86802f', 1.1);
// Lauscher am Tor (einziges Versteck): winziger Reisender, Ohr am Stein, Stab angelehnt
{ const x = 963, y = 291; s.ell(x - 2, y + 1, 8, 2.4, DUNE, { op: 0.4 });
  s.path(`M${x - 7} ${y}Q${x - 8} ${y - 8} ${x - 1} ${y - 11}Q${x + 5} ${y - 10} ${x + 5} ${y}Z`, C.tent, { sw: 1.8 }); s.circ(x + 3, y - 13, 3.6, '#e8b988', { stroke: INK, sw: 1.5 });
  flat(`M${x - 1} ${y - 15}Q${x + 3} ${y - 19} ${x + 7} ${y - 14}L${x + 2} ${y - 13}Z`, '#7a4520');
  s.line(`M${x - 13} ${y}L${x - 8} ${y - 24}`, INK, 3.6); s.line(`M${x - 13} ${y}L${x - 8} ${y - 24}`, C.wood, 1.6); }
// Leiter und zwei Kletterer am linken Pfeiler, winzig (Massstab)
{ const loc = new S(); R1.leiter(loc, 1000, 292, 988, 208); loc.o.forEach((e) => s.add(e)); R1.reisender(s, 1004, 294, '#3f78a8'); R1.reisender(s, 991, 233, C.tent); }
R1.amphore(s, 1012, 330, 0.62); R1.amphore(s, 998, 334, 0.5);

// ---- 8 Bauten im Feld ----
const bau = new S();
// 8a Olivenhain am Eingang (Bausteine Strasse der Riesen) mit Trockenmauerrest
const brocken = (x, y, k = 1) => { s.ell(x + 7 * k, y + 2, 16 * k, 4 * k, DUNE, { op: 0.28 }); s.path(`M${x - 11 * k} ${y}L${x - 9 * k} ${y - 9 * k}L${x - 1} ${y - 12 * k}L${x + 9 * k} ${y - 9 * k}L${x + 11 * k} ${y - 1}Q${x} ${y + 3} ${x - 11 * k} ${y}Z`, ST.mm, { sw: 2.4 }); flat(`M${x - 9 * k} ${y - 2}L${x - 7 * k} ${y - 8 * k}L${x - 1} ${y - 10 * k}L${x - 2} ${y - 4 * k}Z`, ST.l); };
R1.olive(s, 72, 104, 0.82); R1.olive(s, 112, 150, 0.78); R1.zypresse(s, 58, 172, 0.95);
for (const [x, y, k] of [[62, 180, 0.9], [84, 182, 1], [106, 179, 0.85], [72, 171, 0.8], [96, 170, 0.75], [122, 168, 0.6]]) brocken(x, y, k);
// 8b Tempelrest am Eingang, halb versunken (x 170..250, y 50..210)
long(176, 244, 196, 74, 0.2);
R1.saeuleSteht(s, 188, 122, 60, 18, false); R1.saeuleSteht(s, 232, 130, 46, 18, true); R1.saeuleSteht(s, 196, 164, 86, 21, true); 
s.path('M172 170L236 164L248 178L246 196L174 200Z', ST.d, { sw: 3 }); flat('M174 171L236 166L246 177L176 183Z', ST.m); s.line('M180 190H240', ST.line, 1.8);
{ const loc = new S(); loc.path('M196 182L246 182L221 158Z', ST.m, { sw: 3 }); loc.path('M205 179L237 179L221 164Z', ST.d, { ...N }); loc.path('M196 182H246V192H196Z', ST.mm, { sw: 2.6 }); O.glyphs(loc, [[221, 173]], 1.1, '#b4533a', 0.95); dreh(loc, [221, 180], [220, 188], 13).forEach((e) => s.add(e)); }
flat('M164 204Q180 190 198 198Q222 188 256 204Z', '#e8985a'); s.path('M164 204Q180 190 198 198Q222 188 256 204', null, { stroke: '#c9733a', sw: 2.2, cap: 'round' });
brocken(182, 68, 0.6); brocken(240, 148, 0.55);
// 8c Gestuerzte Riesensaeulen (saeuleLiegt), radial vom Tor weg gefallen
function saeule(cx, cy, deg, k) {
  const loc = new S(); R1.saeuleLiegt(loc);
  const a = deg * Math.PI / 180;
  shadow([[cx - 72 * k, cy - 72 * k * Math.sin(a) + 26], [cx + 70 * k, cy + 70 * k * Math.sin(a) + 22], [cx + 112 * k, cy + 70 * k * Math.sin(a) + 4], [cx - 30 * k, cy - 30 * k * Math.sin(a) - 4]], 0.24);
  dreh({ o: loc.o.slice(1) }, [445, 96], [cx, cy], deg, k).forEach((e) => s.add(e));
}
saeule(370, 90, 9, 1.02);
saeule(373, 490, -10, 1.04);
// 8d Versunkener Goetterkopf (x 50..130, y 330..450), blickt nach oben, Augen geschlossen
{ long(50, 130, 430, 76, 0.24); const k = new S(); const q = rng(77);
  const lock = (x, y, r) => { k.path(blob(x, y, r, r, 8, 0.08, q), ST.mm, { sw: 2.6 }); k.line(`M${x - r * 0.5} ${y + 2}q0 ${-r * 0.8} ${r * 0.7} ${-r * 0.5}q${r * 0.4} ${r * 0.3} 0 ${r * 0.6}`, ST.line, 1.8); };
  for (const [x, y, r] of [[-40, -14, 14], [-34, -34, 14], [-16, -45, 14], [6, -49, 14], [26, -42, 14], [39, -24, 14], [43, -2, 13], [-43, 8, 13]]) lock(x, y, r);
  k.path(smooth([[-34, -22], [-10, -40], [22, -36], [36, -12], [34, 26], [18, 48], [-14, 50], [-34, 24]]), ST.m, { sw: 3.2 });
  k.path(smooth([[-30, -18], [-12, -34], [0, -34], [-16, -18], [-22, 6], [-26, 22]]), ST.l, N);
  k.path(smooth([[20, -28], [33, -10], [31, 24], [16, 44], [18, 20], [24, -4]]), ST.d, N);
  k.line('M-25 -12Q-15 -20 -5 -13M7 -13Q17 -19 27 -10', ST.line, 3); k.line('M-23 -2Q-15 4 -7 -1M8 -1Q16 4 24 0', INK, 2.6);
  k.path('M-1 -12Q-3 4 -8 13Q0 20 9 13Q4 4 3 -12', ST.m, { sw: 2.4 });
  k.line('M-12 27Q0 33 13 26', INK, 2.4); k.line('M-6 34Q0 36 7 34', ST.line, 1.8);
  k.line('M6 -38l-5 12l7 8l-4 8M26 14l-8 8l3 12', ST.line, 1.8);
  dreh(k, [0, 0], [92, 392], -17, 0.94).forEach((e) => s.add(e));
  flat('M34 436Q50 418 68 426Q88 412 112 424Q130 416 148 436Q150 448 132 448L40 448Z', '#e08e52'); s.path('M34 436Q50 418 68 426Q88 412 112 424Q130 416 148 436', null, { stroke: '#c9733a', sw: 2.4, cap: 'round' }); s.line('M54 434Q72 428 92 431', '#ffd593', 3);
  brocken(132, 440, 0.6); R1.tuft(s, 52, 442, '#86802f'); R1.olive(s, 34, 338, 0.6); }
// 8e Der sechste Stuhl: riesiger verwitterter Steinsitz, halb im Boden (x 610..730, y 420..570)
{ long(616, 728, 562, 140, 0.3); const k = new S();
  // hohe Lehne
  k.path('M-44 8L-48 -84Q-46 -112 -22 -122Q0 -136 24 -122Q48 -112 48 -84L44 8Z', ST.m, { sw: 3.4 });
  k.path('M-42 4L-45 -84Q-43 -108 -24 -117Q-32 -96 -30 -66L-30 4Z', ST.l, N); k.path('M32 -112Q45 -102 45 -84L42 4H30Z', ST.d, N);
  k.circ(0, -82, 24, ST.mm, { stroke: ST.line, sw: 2.6 });
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; k.line(`M0 -82L${f1(Math.cos(a + 0.52) * 24)} ${f1(-82 + Math.sin(a + 0.52) * 24)}`, ST.line, 2); if (i) k.circ(Math.cos(a) * 15.5, -82 + Math.sin(a) * 15.5, 4, '#b4533a', N); } k.circ(0, -82, 6, ST.m, { stroke: ST.line, sw: 2.2 });
  O.glyphs(k, [[-18, -44], [0, -40], [18, -45]], 1.3, '#8a5a86', 0.9);
  k.line('M16 -126l-6 22l9 12l-6 16', ST.line, 2.2);
  // Sitzflaeche (Aufsicht) und Sitzblock
  k.path('M-48 0L48 0L62 32L-62 32Z', ST.mm, { sw: 3.2 }); k.path('M-44 3H44L46 9H-46Z', DUNE, { ...N, op: 0.35 }); k.line('M-56 29H56', ST.l, 3.4);
  k.path('M-62 32H62L58 70H-58Z', ST.d, { sw: 3.2 }); k.path('M-60 34H60L59 42H-59Z', ST.mm, N); k.line('M-18 34l-3 34M26 34l3 34', ST.line, 2);
  // Armlehnen: wuchtige Quader vorn, mit Schnecke
  for (const sg of [-1, 1]) { const x = sg * 62 - 13;
    k.path(`M${x} -6H${x + 26}L${x + 28} 72H${x - 2}Z`, ST.m, { sw: 3.2 }); k.path(`M${x + 3} -4H${x + 9}V70H${x + 2}Z`, ST.l, N); k.path(`M${x + 18} -4H${x + 24}L${x + 25} 70H${x + 18}Z`, ST.d, N);
    k.path(`M${x - 5} -22H${x + 31}L${x + 29} -5H${x - 3}Z`, ST.mm, { sw: 3 }); k.line(`M${x - 2} -19H${x + 28}`, ST.l, 3);
    k.circ(x + 13, 12, 8, ST.mm, { stroke: ST.line, sw: 2 }); k.line(`M${x + 17} 12a4 4 0 1 1 -4 -4`, ST.line, 1.8); }
  dreh(k, [0, 50], [668, 534], -6, 0.98).forEach((e) => s.add(e));
  flat('M588 566Q612 546 634 560Q662 546 690 560Q718 548 748 568Q748 578 724 578L604 578Z', '#dd8a50'); s.path('M588 566Q612 546 634 560Q662 546 690 560Q718 548 748 568', null, { stroke: '#c9733a', sw: 2.4, cap: 'round' }); s.line('M610 564Q636 556 668 562', '#ffd593', 3);
  brocken(734, 574, 0.8); brocken(602, 576, 0.6); R1.tuft(s, 718, 572, '#86802f'); }
// 8f Reiselager (rot-creme Zelte, Kruege): unten links, ragt in den Rand
O.grosszelt(s, 68, 588, 62, 46); O.kleineszelt(s, 4, 566, 40, 32, C.cream, C.tent); O.ballen(s, 112, 596); R1.amphore(s, 30, 596, 0.85); R1.amphore(s, 44, 600, 0.66); R1.reisender(s, 106, 566, '#3f78a8'); R1.reisender(s, 20, 604, C.tent);

// ---- 9 Rand: Haine, Zypressen, Mauerreste, Felsen ----
const baum = (fn, x, y, k) => fn(s, x, y, k);
for (const [x, y, k] of [[-190, 90, 1.1], [-150, 112, 0.9], [-270, 210, 1], [-200, 360, 1.15], [-250, 560, 1.2], [-180, 590, 1], [150, 660, 0.9], [1090, 600, 1.1], [1180, 620, 0.9], [760, 656, 0.8], [-60, 96, 0.8]]) baum(R1.olive, x, y, k);
for (const [x, y, k] of [[-224, 104, 1.1], [-120, 130, 0.85], [-300, 560, 1.2], [1130, 590, 1.2], [1160, 602, 0.9], [-40, 70, 0.8], [724, 652, 0.8], [-296, 250, 1]]) baum(R1.zypresse, x, y, k);
for (const [x, y, k] of [[-130, 556, 1.1], [-106, 560, 0.9], [-118, 546, 0.8], [-84, 558, 0.7], [236, 648, 0.9], [258, 650, 1], [282, 646, 0.8], [950, 640, 1], [974, 636, 0.8]]) brocken(x, y, k);
for (const [x, y, k] of [[-300, 420, 1.4], [-60, 650, 1], [480, 658, 1.1], [1000, 540, 1.5], [1030, 556, 0.9], [-230, 40, 1.1]]) O.fels(s, x, y, k);
R1.busch(s, -156, 596, 1.1); R1.busch(s, 920, 652, 1); R1.busch(s, -240, 140, 1);
R1.saeuleSteht(s, -270, 470, 92, 30, true); R1.saeuleSteht(s, -232, 484, 50, 28, true);

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(' ')}" width="${VB[2]}" height="${VB[3]}">\n${s}\n</svg>\n`;
fs.writeFileSync(OUT + 'orogas-klopft-scene.svg', SCENE);
console.log('scene', SCENE.length, (SCENE.match(/NaN|undefined/g) || []).length);
