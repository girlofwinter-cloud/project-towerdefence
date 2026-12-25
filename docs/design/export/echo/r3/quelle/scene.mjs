// Das Echo, heller Mittag: Halbrund mit Spiegelachse x=450, links heil, rechts verfallen
import { P, L, E, Ci, f, R, blob, smooth, star, halo, K } from './lib.mjs';
import { C, schatten, riss, tuft, ranke, quader, krug, scherbe, zypresse, olive, saeule, liegt, trommel, zelt } from './teile.mjs';
import { BAU, BASIS, kopf } from './objekte.mjs';
import { weg, dist } from './weg.mjs';
import { HIN } from './hin.mjs';
import { flach } from './flach.mjs';
import { gruen, dorf } from './dorf.mjs';
export const MX = 450, MY = 548, REIHEN = 8;
export const rx = (k) => 130 + k * 64, ry = (k) => 90 + k * 51;
export const bogen = (k, d = 0, a0 = 172, a1 = 368) => { const p = []; for (let a = a0; a <= a1 + .01; a += 7) p.push([MX + Math.cos(a / 57.2958) * (rx(k) + d), MY + Math.sin(a / 57.2958) * (ry(k) + d * .8)]); return smooth(p, false); };
export const weich = (x, y, a, b, c, op, n = 7) => Array.from({ length: n }, (_, i) => { const k = 1 - i * .12; return E(x, y, a * k, b * k, c, 0, { opacity: f(op / n * 1.5 * 100) / 100 }); }).join('');
function wolke(x, y, k, op = .85) { return [[-34, 4, 26, 9], [0, -2, 34, 14], [32, 5, 28, 9], [6, 7, 52, 7]].map(([dx, dy, a, b]) => E(x + dx * k, y + dy * k, a * k, b * k, '#fff9ea', 0, { opacity: op })).join(''); }
function gipfel(cx, base, w, h, col = '#d8c8b8', sh = '#ab98a0', li = '#f4e8d2') {
  const t = base - h;
  let o = P(`M${cx - w / 2} ${base}C${cx - w * .3} ${base - h * .18} ${cx - w * .19} ${t} ${cx} ${t}C${cx + w * .19} ${t} ${cx + w * .28} ${base - h * .24} ${cx + w / 2} ${base}Z`, col, 3);
  o += P(`M${cx + 4} ${t + 3}C${cx + w * .18} ${t + 6} ${cx + w * .27} ${base - h * .24} ${cx + w * .485} ${base - 2}L${cx + w * .14} ${base - 2}C${cx + w * .22} ${base - h * .45} ${cx + w * .1} ${base - h * .75} ${cx + 4} ${t + 3}Z`, sh);
  o += P(`M${cx - w * .19} ${base - h * .6}C${cx - w * .13} ${base - h * .92} ${cx - w * .05} ${t + 2} ${cx} ${t + 3}C${cx - w * .08} ${base - h * .8} ${cx - w * .12} ${base - h * .55} ${cx - w * .26} ${base - h * .25}C${cx - w * .24} ${base - h * .4} ${cx - w * .22} ${base - h * .5} ${cx - w * .19} ${base - h * .6}Z`, li);
  for (let i = 0; i < 4; i++) { const x = cx + R(-.28, .3) * w, y = base - R(.1, .45) * h; o += L(`M${f(x)} ${f(y)}q${f(R(4, 12))} ${f(R(12, 22))} ${f(R(-4, 8))} ${f(R(26, 40))}`, '#96848a', 2, { opacity: .6 }); }
  return o;
}
export const STERNE = [[112, 34], [232, 4], [450, 18], [662, 6], [790, 36]];
function himmel() {
  let o = P('M-340 -10H1240V670H-340Z', '#7cc3df') + P('M-340 14Q120 0 450 16T1240 12V130H-340Z', '#97d3e2') + P('M-340 40Q80 30 450 46T1240 38V130H-340Z', '#bce4e2');
  o += wolke(-220, 14, 1.1) + wolke(36, 2, .7, .7) + wolke(880, 16, .9) + wolke(1130, 4, 1.2, .8) + wolke(566, -2, .5, .6);
  // Meer
  o += P('M-340 58Q200 52 500 60T1240 56V200H-340Z', '#5fbcc0') + P('M-340 58Q200 52 500 60T1240 56V66Q900 70 500 70T-340 68Z', '#dff4e8', 0, { opacity: .7 });
  for (let i = 0; i < 40; i++) { const x = R(-330, 1220), y = R(72, 130); o += L(`M${f(x)} ${f(y)}q6 -4 12 0t12 0`, i % 3 ? '#3f9aa4' : '#c8ede2', 2, { opacity: f(R(.45, .85)) }); }
  o += gipfel(-250, 170, 230, 120) + gipfel(1150, 176, 250, 128);
  o += gipfel(-40, 196, 340, 178) + gipfel(940, 200, 360, 190);
  o += gipfel(450, 118, 330, 128, '#d3c2b6', '#a7949e', '#efe1ca');
  // Sternbild am Mittagshimmel: blass, aber da
  o += L('M' + STERNE.map((p) => p.join(' ')).join('L'), '#fffbe0', 1.6, { opacity: .85 });
  for (const [x, y] of STERNE) o += halo(x, y, 14, 14, '#fffbe0', .2) + star(x, y, 9, '#fff6a1') + star(x, y, 4, '#ffffff');
  return o;
}
function boden() {
  let o = P('M-340 128Q-200 108 -90 134T100 110Q230 96 330 88Q450 74 570 88Q670 96 800 110T990 138Q1120 112 1240 130V680H-340Z', '#d9c6ac', 3);
  // Licht: warm von oben links, violett unten rechts
  o += weich(120, 220, 430, 260, '#ffe9ae', .42, 9) + weich(780, 560, 520, 330, '#9a7ba0', .32, 9) + weich(-200, 600, 330, 220, '#b08a9a', .26) + weich(1100, 320, 300, 260, '#9a7ba0', .24);
  // Gelaendelinien im Rand
  for (const [x0, y0, x1, y1] of [[-340, 250, -20, 190], [-340, 380, -110, 300], [-340, 520, -180, 450], [-300, 650, -100, 590], [920, 190, 1240, 260], [1010, 300, 1240, 390], [1080, 450, 1240, 530], [1000, 590, 1200, 660]]) { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - 22; o += L(`M${x0} ${y0}Q${mx} ${my} ${x1} ${y1}`, '#a98f7c', 2.4, { opacity: .6 }) + L(`M${x0} ${y0 + 5}Q${mx} ${my + 5} ${x1} ${y1 + 5}`, '#f6e8cd', 3, { opacity: .7 }); }
  return o;
}
function halbrund() {
  const O = REIHEN - 1;
  let o = '';
  const rand = []; for (let a = 180; a <= 360; a += 6) rand.push([MX + Math.cos(a / 57.2958) * (rx(O) + 30), MY + Math.sin(a / 57.2958) * (ry(O) + 24)]);
  const d = smooth(rand, false) + `C${MX + rx(O) + 70} 610 ${MX + rx(O) + 40} 660 ${MX + rx(O)} 690H${MX - rx(O)}C${MX - rx(O) - 40} 660 ${MX - rx(O) - 70} 610 ${f(rand[0][0])} ${f(rand[0][1])}Z`;
  o += `<g transform="translate(5 8)">${P(d, '#7a4472', 0, { opacity: .25 })}</g>` + P(d, '#d3b88c', 3.4);
  const TON = ['#f1ddb2', '#e3c995', '#eed8a8', '#dec28c', '#ead29f', '#d8bb86', '#e4ca96', '#d2b481'];
  for (let k = O; k >= 0; k--) o += P(bogen(k, 0, 166, 374) + `L${f(MX + rx(k) * .9)} ${f(MY + 70)}Q${MX} ${f(MY + 140)} ${f(MX - rx(k) * .9)} ${f(MY + 70)}Z`, TON[k]);
  for (let k = O; k >= 0; k--) {
    o += L(bogen(k, -17), '#8a5a78', 9, { opacity: .3 });
    o += L(bogen(k, -8), '#c39c68', 13, { opacity: .95 });
    o += L(bogen(k, -14.4), '#7a5f66', 1.6, { opacity: .6 });
    o += L(bogen(k, 1.5), '#fbeecb', 8) + L(bogen(k, 3.5), '#fffaea', 2.6);
    for (let a = 184 + (k % 2) * 6; a < 358; a += 1500 / rx(k) + 3.6) { const x = MX + Math.cos(a / 57.2958) * (rx(k) - 8), y = MY + Math.sin(a / 57.2958) * (ry(k) - 6.4); o += L(`M${f(x)} ${f(y - 4)}l0 9`, '#8a6c58', 1.7, { opacity: .75 }); }
  }
  // Treppengaenge, gespiegelt
  for (const a of [236, 304, 204, 336]) for (let q = 0; q < 46; q++) { const k = -.3 + q * .162; if (k > 6.9) break; const t = a / 57.2958, x = MX + Math.cos(t) * rx(k), y = MY + Math.sin(t) * ry(k), nx = -Math.sin(t) * 11, ny = Math.cos(t) * 9; o += L(`M${f(x - nx)} ${f(y - ny)}L${f(x + nx)} ${f(y + ny)}`, '#8a6c58', 1.8, { opacity: .55 }) + L(`M${f(x - nx)} ${f(y - ny - 2.6)}L${f(x + nx)} ${f(y + ny - 2.6)}`, '#fff6dc', 2.4, { opacity: .8 }); }
  return o;
}
// rechte Haelfte: Baenke ausgebrochen, Erde und Kraut darin, Quader herabgerutscht
function verfall() {
  let o = '';
  o += weich(850, 300, 330, 300, '#a892ac', .34, 11) + weich(720, 520, 240, 200, '#a892ac', .2, 9);
  const luecken = [[7, 320, 8], [7, 345, 10], [6, 293, 6], [5, 312, 7], [5, 352, 9], [4, 337, 8], [3, 355, 9], [6, 330, 5], [2, 322, 6], [6, 358, 9], [4, 296, 4], [7, 292, 5]];
  for (const [k, a, w] of luecken) {
    const p = []; for (let i = 0; i <= 5; i++) { const t = (a - w / 2 + w * i / 5) / 57.2958; p.push([MX + Math.cos(t) * (rx(k) + R(3, 10)), MY + Math.sin(t) * (ry(k) + R(3, 9))]); } for (let i = 5; i >= 0; i--) { const t = (a - w / 2 + w * i / 5) / 57.2958; p.push([MX + Math.cos(t) * (rx(k) - R(18, 27)), MY + Math.sin(t) * (ry(k) - R(15, 22))]); }
    o += P('M' + p.map((q) => `${f(q[0])} ${f(q[1])}`).join('L') + 'Z', '#b79c80', 2) + L('M' + p.slice(0, 6).map((q) => `${f(q[0])} ${f(q[1] + 3)}`).join('L'), '#7a4472', 5, { opacity: .35 }) + L('M' + p.slice(6).map((q) => `${f(q[0])} ${f(q[1] - 2)}`).join('L'), '#f6e8cd', 2.4, { opacity: .8 }) + P(blob((p[2][0] + p[8][0]) / 2, (p[2][1] + p[8][1]) / 2 + 3, 16, 7, 8, .3), '#a2906e', 0, { opacity: .8 });
    for (let i = 0; i < 6; i++) { const q = p[Math.floor(R(5, 11))]; if (dist(q[0], q[1]) < 30) continue; o += P(`M${f(q[0] - 7)} ${f(q[1] + 3)}l2 ${f(-R(6, 11))}l${f(R(9, 14))} -2l4 ${f(R(6, 10))}Z`, i % 2 ? '#e2cca4' : '#cbb291', 2) ; }
    const [cx, cy] = [(p[0][0] + p[11][0]) / 2, (p[0][1] + p[11][1]) / 2]; if (dist(cx, cy) > 30) o += tuft(cx, cy + 2, '#76884a', 1.3) + tuft(cx + 8, cy + 6, '#8a9458') + P(blob(cx + 3, cy + 4, 9, 4, 8, .3), '#8a9a5a', 0, { opacity: .7 });
  }
  for (let i = 0; i < 70; i++) { const x = R(560, 1150), y = R(140, 650); if (dist(x, y) < 30) continue; o += i % 3 ? tuft(x, y, i % 2 ? '#76884a' : '#98a060', R(.7, 1.3)) : L(`M${f(x)} ${f(y)}l${f(R(8, 16))} ${f(R(-4, 2))}l${f(R(4, 9))} ${f(R(3, 7))}`, '#7a5f66', 1.7, { opacity: .7 }); }
  return o;
}
function mosaik(cx, cy, w, h, turn, heil = 1) {
  let o = '', g = 6.6, nx = Math.round(w / g), ny = Math.round(h / g); const c = Math.cos(turn), s = Math.sin(turn);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const u = (i + .5) / nx * 2 - 1, v = (j + .5) / ny * 2 - 1; if (Math.hypot(u, v) > 1.2 + R(0, .12) || R(0, 1) > heil) continue;
    const aus = i === 0 || j === 0 || i === nx - 1 || j === ny - 1, col = aus ? '#fff2d2' : (i === 1 || j === 1 || i === nx - 2 || j === ny - 2) ? ((i + j) % 2 ? '#47807d' : '#e0a94a') : Math.hypot(u, v) < .5 ? '#5cc0b4' : '#f6e8cd';
    const x = cx + (i * g - w / 2) * c - (j * g - h / 2) * s, y = cy + (i * g - w / 2) * s + (j * g - h / 2) * c, a = 2.7;
    if (dist(x, y) < 24) continue;
    o += P(`M${f(x - a * c + a * s)} ${f(y - a * s - a * c)}L${f(x + a * c + a * s)} ${f(y + a * s - a * c)}L${f(x + a * c - a * s)} ${f(y + a * s + a * c)}L${f(x - a * c - a * s)} ${f(y - a * s + a * c)}Z`, col, 0, { opacity: .7 });
  }
  return o;
}
// Klangringe als Bodenzeichnung: links durchgezogen, rechts verblasst und unterbrochen
function klangringe() {
  let o = '';
  [[62, 31], [98, 49], [138, 69]].forEach(([a, b], i) => {
    const y = 352;
    o += L(`M450 ${y - b}C${450 - a * .55} ${y - b} ${450 - a} ${y - b * .55} ${450 - a} ${y}C${450 - a} ${y + b * .55} ${450 - a * .55} ${y + b} 450 ${y + b}`, '#fff8de', 16 - i * 3, { opacity: .2 }) + L(`M450 ${y - b}C${450 - a * .55} ${y - b} ${450 - a} ${y - b * .55} ${450 - a} ${y}C${450 - a} ${y + b * .55} ${450 - a * .55} ${y + b} 450 ${y + b}`, '#fff8de', 6 - i, { opacity: .75 - i * .14 }) + L(`M450 ${y - b}C${450 - a * .55} ${y - b} ${450 - a} ${y - b * .55} ${450 - a} ${y}C${450 - a} ${y + b * .55} ${450 - a * .55} ${y + b} 450 ${y + b}`, '#5cc0b4', 1.6, { opacity: .6 - i * .12 });
    for (let q = -80 + i * 7; q < 80; q += 30) { const t = q / 57.2958, u = (q + 17) / 57.2958; o += L(`M${f(450 + Math.cos(t) * a)} ${f(y + Math.sin(t) * b)}Q${f(450 + Math.cos((t + u) / 2) * a * 1.02)} ${f(y + Math.sin((t + u) / 2) * b * 1.02)} ${f(450 + Math.cos(u) * a)} ${f(y + Math.sin(u) * b)}`, '#fff8de', 4.5 - i, { opacity: .5 - i * .1 }); }
  });
  return o;
}
function orchestra() {
  let o = E(450, 556, 124, 72, '#f4e2b8', 0, { opacity: .8 }) + E(450, 556, 124, 72, 'none', 0, { stroke: '#fffaea', 'stroke-width': 3 }) + E(450, 556, 92, 53, 'none', 0, { stroke: '#c39c68', 'stroke-width': 2 });
  for (let w = 8; w < 360; w += 20) { const t = w / 57.2958; o += L(`M${f(450 + Math.cos(t) * 93)} ${f(556 + Math.sin(t) * 54)}L${f(450 + Math.cos(t) * 122)} ${f(556 + Math.sin(t) * 70)}`, '#a98868', 1.5, { opacity: .6 }); }
  return o;
}
function glitzer() {
  let o = '';
  // Bahnen: vom Sternbild zu den Zuschauern, gespiegelt
  for (const s of [-1, 1]) for (const [a, b, c] of [[[338, -6], [352, 8], [330, 24]], [[218, -2], [150, 6], [132, 22]]]) for (let i = 1; i < 14; i++) { const t = i / 14, x0 = (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0], y = (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1] + R(-5, 5), x = (s > 0 ? 900 - x0 : x0) + R(-6, 6); o += i % 4 === 0 ? star(x, y, R(4, 6), '#fffbe0') : Ci(x, y, R(.9, 1.7), '#fff6c0', 0, { opacity: .85 }); }
  for (const [cx, cy] of [[300, 180], [120, 320], [360, 440], [180, 590], [320, 600]]) for (const m of [0, 1]) for (let i = 0; i < 6; i++) { const x = (m ? 900 - cx : cx) + R(-26, 26), y = cy + R(-16, 16); if (dist(x, y) < 24) continue; o += i === 0 ? star(x, y, m ? 4 : 6, '#ffffff', m ? .65 : 1) : Ci(x, y, R(.8, 1.6), '#ffffff', 0, { opacity: f(R(.45, .9) * (m ? .65 : 1)) }); }
  return o;
}
function rand() {
  let o = '';
  // links: Pilger und heile Ordnung
  o += saeule(14, 178, 92, 26) + zypresse(-52, 196, 120, 34) + zypresse(-24, 204, 78, 24);
  o += quader(20, 300, 30, 18) + quader(-14, 306, 20, 14, 6) + krug(36, 318, .9);
  o += zelt(-86, 392, 66, 62) + zelt(-30, 408, 42, 40) + krug(-124, 398, .9) + krug(8, 412, .7, '#d98c4c');
  o += olive(-150, 300, .9) + zypresse(16, 470, 74, 22);
  o += quader(-20, 556, 44, 22) + quader(14, 566, 22, 16, 6) + olive(-92, 600, 1.05) + krug(-44, 612, 1.1) + krug(-26, 618, .75);
  o += saeule(-226, 250, 70, 24) + saeule(-270, 262, 70, 24) + P('M-290 180H-204V166H-290Z', C.l, 2.8) + zypresse(-300, 440, 130, 36) + zypresse(-268, 450, 80, 24) + olive(-214, 520, 1.1) + liegt(-290, 610, 96, 24) + zelt(-190, 640, 54, 48);
  // rechts: dasselbe, verfallen
  o += saeule(886, 178, 52, 26, false) + liegt(890, 196, 62, 20) + zypresse(952, 196, 116, 32, 14);
  o += quader(880, 300, 30, 18) + scherbe(918, 312) + scherbe(906, 320, .8) + ranke([[868, 300], [880, 282], [900, 290]]);
  o += P('M958 392L984 356L996 392Z', C.l, 2.8) + L('M984 356L1002 344', K, 2.6) + L('M946 392L1012 396', '#7a5a40', 3) + P('M998 396l22 -8l8 10Z', '#c0503c', 2) + scherbe(936, 402, 1.2) + olive(1052, 300, .8) + zypresse(884, 470, 60, 20, -8);
  o += liegt(866, 562, 80, 22) + kopf(970, 560) + olive(992, 604, .9) + tuft(930, 590, '#76884a', 1.6) + tuft(950, 596, '#76884a', 1.2);
  o += saeule(1126, 250, 46, 24, false) + saeule(1170, 262, 78, 24) + zypresse(1196, 440, 124, 34, 8) + olive(1114, 520, 1) + liegt(1104, 616, 70, 24) + trommel(1200, 640, 34, 20) + ranke([[1150, 262], [1168, 232], [1164, 204]]);
  for (const [x, y] of [[-120, 190], [-200, 380], [-60, 480], [30, 620], [-170, 460], [870, 390], [1070, 410], [930, 500], [1040, 640], [880, 650], [1160, 350]]) o += P(blob(x, y, R(9, 16), R(6, 10), 7, .2), C.fels, 2.4) + E(x - 3, y - 3, 6, 3, C.felsL) + tuft(x + 14, y + 8, '#8a9458') + E(x - 16, y + 8, 4, 2.6, C.m, 1.4);
  return o;
}
function vorderkante() {
  let o = P('M-340 628Q-120 614 90 630T450 640T810 630Q1020 616 1240 630V690H-340Z', '#b79c8a', 3) + L('M-340 628Q-120 614 90 630T450 640T810 630Q1020 616 1240 630', '#fff6dc', 4);
  // Bruchsteine in Gruppen: links aufrecht, rechts gekippt
  for (const [x, n] of [[-300, 3], [-170, 2], [-20, 4], [190, 2], [330, 3]]) for (const m of [0, 1]) { let X = m ? 900 - x - n * 34 : x; for (let i = 0; i < n; i++) { const w = R(22, 42), y = 634 + R(-2, 4) + (X > 80 && X < 820 ? 6 : -4), hh = R(12, 18);
    o += m && i % 2 ? P(`M${f(X)} ${f(y + 16)}l5 ${f(-hh)}l${f(w * .6)} 6l4 10Z`, '#cbb291', 2) : P(`M${f(X)} ${f(y)}h${f(w)}v${f(hh)}h${f(-w)}Z`, '#e2cca4', 2.2) + L(`M${f(X + 4)} ${f(y + 4)}h${f(w - 9)}`, '#fff8e8', 2); X += w + R(2, 8); } }
  return o;
}
function kanten() {
  // Wegsaum: Steinchen und Kraut, gespiegelt
  let o = '';
  for (const [x, y] of [[404, 36], [392, 150], [252, 148], [172, 244], [236, 286], [330, 390], [228, 450], [132, 478], [170, 580], [300, 578], [372, 530], [170, 340]]) for (const m of [0, 1]) { const X = m ? 900 - x : x; o += E(X + R(-8, 8), y + R(-4, 4), R(3, 5), R(2, 3.4), '#e2cca4', 1.6) + E(X + R(-12, 12), y + R(-6, 6), 2.4, 1.8, '#b9a084', 1) + (m ? tuft(X + 6, y + 6, '#76884a') : ''); }
  return o;
}
export function bauten(extra = []) { return HIN.map((h) => h.typ + (h.seite || '')).filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => BASIS[a] - BASIS[b]).map((k) => BAU[k]()).join(''); }
export function szene() {
  return flach([himmel(), boden(), halbrund(), verfall(), gruen(), klangringe(), orchestra(), vorderkante(),
    mosaik(166, 186, 62, 44, -.3) + mosaik(734, 186, 62, 44, .3, .55) + mosaik(130, 420, 66, 50, .14) + mosaik(770, 420, 66, 50, -.14, .5) + mosaik(310, 484, 54, 40, -.08) + mosaik(590, 484, 54, 40, .08, .6),
    weg(), kanten(), rand(), dorf(), bauten(), glitzer()].join(''));
}
