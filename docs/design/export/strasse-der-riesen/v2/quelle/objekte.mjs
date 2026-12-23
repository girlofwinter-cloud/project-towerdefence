// Straße der Riesen V2: Bauten und Randdeko. Rahmen-px, keine Transforms.
import { C, S, rng, rr, f1, smooth, blob } from './lib.mjs';
import { distToWeg } from './weg.mjs';
const free = { stroke: null, nostroke: true };
const P = (s, d, fill, sw = 3) => s.path(d, fill, { sw });
const F = (s, d, fill, op = 1) => s.path(d, fill, { ...free, op });
const L = (s, d, col = C.marbLine, w = 1.8, op = 0.85) => s.line(d, col, w, { op });
const shadow = (s, x, y, rx, ry, op = 0.3) => s.ell(x, y, rx, ry, C.shade, { op });
const long = (s, pts, op = 0.24) => F(s, 'M' + pts.map((p) => p.join(' ')).join('L') + 'Z', C.shade, op);
export function glyphs(s, pts, k = 1, col = C.marbLine, op = 0.85) {
  const G = [[[0, -5, 0, 5], [0, -5, 4, -2]], [[-3, -5, 0, 0], [3, -5, 0, 0], [0, 0, 0, 5]], [[-3, -5, 3, -5], [3, -5, 3, 5], [3, 0, -2, 0], [3, 5, -3, 5]], [[-4, 4, 0, -5], [0, -5, 4, 4], [-2, 0, 2, 0]]];
  pts.forEach(([x, y], i) => L(s, G[i % 4].map(([a, b, c, d]) => `M${f1(x + a * k)} ${f1(y + b * k)}L${f1(x + c * k)} ${f1(y + d * k)}`).join(''), col, 1.6 * k, op));
}
const tuft = (s, x, y, k = 1, c = C.moosD) => L(s, `M${x - 6 * k} ${y - 6 * k}Q${x - 3 * k} ${y - 2} ${x - 2 * k} ${y + 2}M${x} ${y - 10 * k}L${x} ${y + 2}M${x + 7 * k} ${y - 6 * k}Q${x + 3 * k} ${y - 2} ${x + 2 * k} ${y + 2}`, c, 2.4, 1);
export const brocken = (s, x, y, k = 1) => {
  shadow(s, x + 4 * k, y + 2, 14 * k, 4 * k);
  P(s, `M${x - 13 * k} ${y}L${x - 10 * k} ${y - 11 * k}L${x - 1 * k} ${y - 15 * k}L${x + 10 * k} ${y - 10 * k}L${x + 13 * k} ${y - 1}Q${x} ${y + 3} ${x - 13 * k} ${y}Z`, C.marb, 2.4);
  F(s, `M${x - 10 * k} ${y - 2}L${x - 8 * k} ${y - 10 * k}L${x - 1} ${y - 13 * k}L${x - 2} ${y - 5 * k}Z`, C.marbL);
  F(s, `M${x + 3 * k} ${y - 12 * k}L${x + 10 * k} ${y - 9 * k}L${x + 11 * k} ${y - 1}L${x + 3} ${y - 1}Z`, C.marbM);
};
// ---------- Olivenbaum / Zypresse (neu, Akt-III-Flora) ----------
export function olive(s, x, y, k = 1, seed = 1) {
  const r = rng(seed * 31 + 7);
  shadow(s, x + 10 * k, y, 24 * k, 7 * k);
  P(s, `M${x - 7 * k} ${y}Q${x - 2 * k} ${y - 8 * k} ${x - 6 * k} ${y - 20 * k}L${x - 1 * k} ${y - 22 * k}Q${x + 1} ${y - 14 * k} ${x + 7 * k} ${y - 24 * k}L${x + 10 * k} ${y - 21 * k}Q${x + 3 * k} ${y - 10 * k} ${x + 8 * k} ${y}Q${x} ${y + 3} ${x - 7 * k} ${y}Z`, C.trunk, 2.6);
  L(s, `M${x - 1} ${y - 2}Q${x + 2 * k} ${y - 8 * k} ${x - 1} ${y - 15 * k}`, C.trunkD, 1.8);
  const crown = [[-13, -28, 14, 11], [12, -31, 15, 12], [0, -40, 17, 12]];
  for (const [a, b, rx, ry] of crown) {
    P(s, blob(x + a * k, y + b * k, rx * k, ry * k, 11, 0.16, r), C.oliveD, 2.6);
    F(s, blob(x + (a - 3) * k, y + (b - 3) * k, rx * 0.68 * k, ry * 0.62 * k, 9, 0.2, r), C.olive);
    F(s, blob(x + (a - 5) * k, y + (b - 6) * k, rx * 0.34 * k, ry * 0.3 * k, 8, 0.2, r), C.oliveL);
    for (let i = 0; i < 5; i++) s.ell(x + (a + rr(r, -rx, rx) * 0.7) * k, y + (b + rr(r, -ry, ry) * 0.6) * k, 2.2 * k, 1.1 * k, i % 2 ? C.oliveL : '#4d6444');
  }
}
export function oliven(s, list) { list.forEach(([x, y, k], i) => olive(s, x, y, k, i + x)); }
export function zypresse(s, x, y, k = 1) {
  shadow(s, x + 15 * k, y - 1, 24 * k, 6 * k);
  L(s, `M${x} ${y}V${y - 8 * k}`, C.trunkD, 5 * k, 1);
  P(s, `M${x - 3 * k} ${y - 4 * k}Q${x - 17 * k} ${y - 14 * k} ${x - 12 * k} ${y - 36 * k}Q${x - 8 * k} ${y - 58 * k} ${x + 1} ${y - 74 * k}Q${x + 9 * k} ${y - 58 * k} ${x + 13 * k} ${y - 34 * k}Q${x + 17 * k} ${y - 12 * k} ${x + 3 * k} ${y - 4 * k}Z`, C.cyp, 2.8);
  F(s, `M${x - 9 * k} ${y - 12 * k}Q${x - 13 * k} ${y - 30 * k} ${x - 1} ${y - 68 * k}Q${x - 5 * k} ${y - 44 * k} ${x - 3 * k} ${y - 10 * k}Z`, C.cypL);
  F(s, `M${x + 5 * k} ${y - 8 * k}Q${x + 14 * k} ${y - 20 * k} ${x + 8 * k} ${y - 50 * k}Q${x + 6 * k} ${y - 28 * k} ${x + 1} ${y - 7 * k}Z`, C.cypD);
  for (let i = 0; i < 5; i++) L(s, `M${x - 6 * k + (i % 3) * 3 * k} ${y - (14 + i * 10) * k}q${3 * k} ${4 * k} ${7 * k} ${1 * k}`, C.cypD, 1.6, 0.9);
}
export function zypressen(s, list) { for (const [x, y, k] of list) zypresse(s, x, y, k); }
export function hain(s) { // Olivenhain (1..2, 1..2) mit Trockenmauer
  olive(s, 112, 124, 1.05, 2); olive(s, 150, 132, 0.95, 5); olive(s, 108, 167, 1, 9); olive(s, 150, 169, 1.05, 4);
  for (const [x, y] of [[96, 130], [168, 150], [128, 171]]) brocken(s, x, y, 0.5);
}
// ---------- Säulentrommeln ----------
function trommel(s, x, y, w, h, rot = 0) { // liegende Trommel, Achse waagrecht (rot = Höhenversatz rechts)
  const x1 = x + w, y1 = y + rot;
  P(s, `M${x} ${y - h / 2}L${x1} ${y1 - h / 2}Q${x1 + h * 0.2} ${y1} ${x1} ${y1 + h / 2}L${x} ${y + h / 2}Q${x - h * 0.2} ${y} ${x} ${y - h / 2}Z`, C.marb, 3);
  F(s, `M${x + 2} ${y - h / 2 + 2}L${x1 - 2} ${y1 - h / 2 + 2}L${x1 - 1} ${y1 - h * 0.2}L${x + 1} ${y - h * 0.2}Z`, C.marbL);
  F(s, `M${x + 1} ${y + h * 0.2}L${x1 - 1} ${y1 + h * 0.2}L${x1 - 2} ${y1 + h / 2 - 1}L${x + 2} ${y + h / 2 - 1}Z`, C.marbM);
  for (const k of [-0.3, -0.04, 0.22, 0.4]) L(s, `M${x + 3} ${y + h * k}L${x1 - 2} ${y1 + h * k}`, C.marbLine, 1.5, 0.6);
  s.ell(x1, y1, h * 0.2, h / 2, C.marbL, { sw: 2.8 }); s.ell(x1, y1, h * 0.09, h * 0.24, C.marbM, { sw: 1.6, stroke: C.marbLine });
}
export function saeule(s) { // (8..11, 0..1) x 370..530 y 50..130
  long(s, [[380, 122], [520, 130], [566, 108], [440, 88]]);
  shadow(s, 452, 122, 84, 9);
  // Kapitell links
  P(s, 'M372 70Q368 62 378 62L404 66Q410 68 409 76L406 118Q404 126 396 125L374 120Q368 118 368 110Z', C.marbL, 3.2);
  P(s, 'M400 74L414 80L413 106L398 114Z', C.marbM, 2.6);
  for (const [a, b] of [[378, 76], [377, 106]]) { s.circ(a, b, 8.5, C.marb, { sw: 2.2 }); L(s, `M${a} ${b}q4 -1 3 -4q-3 -4 -7 0q-2 6 5 7`, C.marbLine, 1.5); }
  trommel(s, 417, 92, 40, 42, 3);
  trommel(s, 468, 101, 48, 40, 9);
  for (const [x, y, k] of [[462, 126, 0.7], [524, 82, 0.6], [446, 62, 0.45]]) brocken(s, x, y, k);
  // Weinranke
  L(s, 'M404 66Q424 90 446 76Q462 64 482 84Q494 102 512 94', C.cypD, 3, 1);
  for (const [x, y] of [[410, 72], [418, 82], [432, 82], [446, 76], [460, 72], [472, 78], [486, 92], [500, 100]]) s.ell(x, y, 4.6, 3.2, x % 4 ? C.olive : C.cypL, { sw: 1.3 });
  glyphs(s, [[430, 96], [488, 108]], 0.9);
  tuft(s, 414, 126); tuft(s, 520, 130, 0.8);
}
// ---------- Kopf des Riesen: Herberge (0..2, 6..8), ragt in den linken Rand ----------
export function kopf(s) {
  long(s, [[50, 412], [162, 414], [204, 396], [168, 330]], 0.22);
  shadow(s, 66, 408, 118, 12);
  const curl = (x, y, r, a = 1) => { s.circ(x, y, r, a ? C.marbM : C.marb, { sw: 2.4 }); L(s, `M${x} ${y}q${r * 0.45} ${-r * 0.1} ${r * 0.3} ${-r * 0.45}q${-r * 0.5} ${-r * 0.4} ${-r * 0.9} ${r * 0.15}q${-r * 0.2} ${r * 0.8} ${r * 0.75} ${r * 0.8}`, C.marbLine, 1.8); };
  // Haar (hinten), Kopf liegt leicht gekippt
  for (const [x, y, r] of [[-36, 396, 17], [-46, 370, 19], [-44, 340, 19], [-32, 312, 20], [-10, 290, 20], [18, 277, 19], [50, 272, 19], [82, 275, 18], [112, 284, 18], [138, 298, 17], [156, 320, 14]]) curl(x, y, r);
  // Gesicht
  P(s, 'M-26 330Q-12 292 48 288Q112 286 140 312Q160 332 156 362Q152 396 128 408L4 408Q-30 388 -26 330Z', C.marb, 3.6);
  F(s, 'M-22 332Q-10 298 40 292Q20 306 12 334Q6 372 18 406L6 406Q-26 386 -22 332Z', C.marbL);
  F(s, 'M134 312Q156 332 152 364Q148 394 126 406L104 406Q136 372 134 312Z', C.marbM);
  // Locken Stirn
  for (const [x, y, r] of [[-12, 306, 12], [8, 294, 13], [32, 290, 12], [56, 291, 13], [80, 290, 12], [104, 296, 13], [126, 308, 12]]) curl(x, y, r, 0);
  // Lorbeerkranz (Bronze)
  L(s, 'M-28 326Q0 296 58 300Q112 300 142 326', C.bronzeD, 3.4, 1);
  for (let i = 0; i < 13; i++) { const t = i / 12, x = -28 + 170 * t, y = 326 - Math.sin(t * 3.14) * 27; s.path(`M${f1(x)} ${f1(y)}q5 -10 13 -9q-2 9 -13 9Z`, i % 2 ? C.bronzeL : C.bronze, { sw: 1.5 }); s.path(`M${f1(x)} ${f1(y)}q7 8 13 5q-4 -8 -13 -5Z`, C.bronze, { sw: 1.5 }); }
  // Brauen
  P(s, 'M2 336Q20 322 46 330L44 337Q22 331 6 342Z', C.marbM, 2.4);
  P(s, 'M70 330Q96 320 120 334L116 341Q96 330 72 337Z', C.marbM, 2.4);
  // rechtes Auge: Fensterlicht (das Licht im Steinkopf)
  s.ell(95, 351, 23, 15, C.flameM, { sw: 0, stroke: null, op: 0.35 });
  P(s, 'M76 352Q94 336 116 350Q96 368 76 352Z', C.lamp, 3);
  F(s, 'M82 352Q94 342 108 350Q96 362 82 352Z', '#fff6cc');
  L(s, 'M95 340V364M78 352H114', C.woodD, 2.6, 1);
  P(s, 'M73 347Q94 328 120 346L116 350Q95 336 77 352Z', C.marbL, 2.2);
  // linkes Auge geschlossen, Moos
  P(s, 'M4 350Q22 340 44 348Q24 360 4 350Z', C.marbL, 2.4); L(s, 'M6 351Q24 357 42 349', C.marbLine, 2.2, 1); L(s, 'M12 355l-2 4M22 357v4M33 355l2 4', C.marbLine, 1.4);
  // Nase
  P(s, 'M52 334Q56 334 58 340L66 374Q68 384 57 383Q48 386 45 379Q44 372 50 366Z', C.marbL, 2.8);
  F(s, 'M58 344L65 374Q66 380 58 380Q60 370 56 358Z', C.marbM);
  // Schnurrbart + Mund als Tür
  P(s, 'M36 372Q48 384 60 390Q74 383 94 372Q96 386 84 392Q70 394 61 392Q50 396 36 392Q24 388 24 378Q30 380 36 372Z', C.marb, 2.6);
  P(s, 'M42 408V398Q44 388 61 388Q78 388 80 398V408Z', '#3a2016', 3);
  F(s, 'M47 408V399Q49 393 61 393Q73 393 75 399V408Z', C.flameM); F(s, 'M54 408V398Q61 394 68 398V408Z', C.flameC);
  // Bart: Lockenreihen
  for (const [x, y, r] of [[-22, 392, 13], [-4, 396, 14], [16, 394, 13], [28, 408, 12], [6, 411, 12], [-16, 409, 11], [100, 394, 14], [122, 396, 13], [140, 384, 12], [92, 410, 12], [114, 411, 12], [134, 406, 10]]) curl(x, y, r, x % 3 ? 1 : 0);
  // Risse und Moos
  L(s, 'M128 316l-8 12l6 8l-10 16M30 296l6 12l-4 8M-18 352l12 8l-2 10l8 8', C.marbLine, 1.8);
  for (const [x, y, rx] of [[-38, 326, 11], [118, 284, 13], [150, 330, 8], [36, 270, 14]]) F(s, blob(x, y, rx, rx * 0.5, 9, 0.35, rng(x + 500)), C.moosD, 0.92);
  // Ofenrohr auf dem Scheitel (Rauch als Figur)
  P(s, 'M86 278L85 250H98L99 279Z', C.bronzeD, 2.8); P(s, 'M81 252L83 245H100L102 252Z', C.bronze, 2.4);
  // Leiter, Schild mit Krug, Wäscheleine
  L(s, 'M-70 410L-46 334M-54 412L-31 338', C.woodD, 4.4, 1); for (let i = 1; i < 7; i++) L(s, `M${-70 + i * 3.6} ${410 - i * 11}L${-54 + i * 3.4} ${412 - i * 11}`, C.wood, 3, 1);
  L(s, 'M150 410V366M150 370H168', C.woodD, 3.6, 1); P(s, 'M155 372H169V388Q162 392 155 388Z', C.cream, 2); P(s, 'M159 376h6q2 8 -3 9q-5 -1 -3 -9Z', C.tent, 1.2);
  L(s, 'M-44 372Q-78 392 -112 374', C.ink, 1.6, 1); L(s, 'M-112 410V372', C.woodD, 4, 1);
  P(s, 'M-100 380l13 3l-2 18l-13 -3Z', C.cream, 2); P(s, 'M-82 385l12 0l1 14l-12 2Z', C.blue, 2); P(s, 'M-65 383l10 -3l5 15l-11 3Z', C.tentL, 2);
  // Hocker, Krüge, Lagergäste-Tisch
  for (const [x, y] of [[-72, 428], [-48, 432]]) amphore(s, x, y, 0.9);
  tuft(s, -28, 414, 1); tuft(s, 162, 412, 0.9);
}
export function amphore(s, x, y, k = 1) {
  shadow(s, x + 3 * k, y, 9 * k, 3 * k);
  P(s, `M${x - 4 * k} ${y}Q${x - 11 * k} ${y - 9 * k} ${x - 5 * k} ${y - 18 * k}L${x - 4 * k} ${y - 23 * k}H${x + 4 * k}L${x + 5 * k} ${y - 18 * k}Q${x + 11 * k} ${y - 9 * k} ${x + 4 * k} ${y}Z`, '#c8743f', 2.2);
  L(s, `M${x - 4 * k} ${y - 21 * k}q${-6 * k} ${2 * k} ${-2 * k} ${8 * k}M${x + 4 * k} ${y - 21 * k}q${6 * k} ${2 * k} ${2 * k} ${8 * k}`, C.ink, 1.8, 1); L(s, `M${x - 7 * k} ${y - 9 * k}H${x + 7 * k}`, C.ink, 1.4, 1);
}
// ---------- Statuenfüße ----------
function plinthe(s, x0, x1, top, bot) {
  P(s, `M${x0} ${top + 7}Q${x0} ${top} ${x0 + 8} ${top}H${x1 - 8}Q${x1} ${top} ${x1} ${top + 7}V${bot - 4}Q${x1} ${bot} ${x1 - 5} ${bot}L${x0 + 5} ${bot}Q${x0} ${bot} ${x0} ${bot - 4}Z`, C.marbM, 3.4);
  F(s, `M${x0 + 3} ${top + 3}H${x1 - 3}V${top + 12}H${x0 + 3}Z`, C.marbL);
  L(s, `M${x0 + 2} ${top + 14}H${x1 - 2}`, C.ink, 2.2, 1);
  for (let x = x0 + 10; x < x1 - 8; x += 13) L(s, `M${x} ${bot - 4}v-7h7v3.6h-3.6`, C.marbLine, 1.7, 0.95);
}
function fuss(s, x0, y, w, h) { // Seitenansicht, Zehen nach Westen, Sohle auf y
  const X = (u) => f1(x0 + u * w), Y = (v) => f1(y - v * h);
  P(s, `M${X(0.02)} ${Y(0)}Q${X(-0.02)} ${Y(0.3)} ${X(0.1)} ${Y(0.34)}Q${X(0.16)} ${Y(0.46)} ${X(0.3)} ${Y(0.45)}Q${X(0.46)} ${Y(0.6)} ${X(0.54)} ${Y(1)}L${X(0.9)} ${Y(1)}Q${X(0.87)} ${Y(0.6)} ${X(0.98)} ${Y(0.34)}Q${X(1.03)} ${Y(0.04)} ${X(0.92)} ${Y(0)}Z`, C.marb, 3.4);
  F(s, `M${X(0.04)} ${Y(0.14)}Q${X(0.06)} ${Y(0.3)} ${X(0.3)} ${Y(0.4)}Q${X(0.5)} ${Y(0.56)} ${X(0.57)} ${Y(0.96)}L${X(0.66)} ${Y(0.96)}Q${X(0.6)} ${Y(0.5)} ${X(0.36)} ${Y(0.3)}Z`, C.marbL);
  F(s, `M${X(0.82)} ${Y(0.96)}L${X(0.88)} ${Y(0.96)}Q${X(0.85)} ${Y(0.6)} ${X(0.97)} ${Y(0.3)}Q${X(1)} ${Y(0.08)} ${X(0.9)} ${Y(0.04)}L${X(0.78)} ${Y(0.06)}Q${X(0.9)} ${Y(0.34)} ${X(0.82)} ${Y(0.96)}Z`, C.marbM);
  // Zehen mit Nägeln
  // drei große Zehen, treten vorn deutlich hervor
  for (const [u, rw, v] of [[0.2, 0.085, 0.3], [0.1, 0.095, 0.24], [0.0, 0.105, 0.17]]) {
    const cx = x0 + u * w, cy = y - v * h, r = rw * w;
    P(s, `M${f1(cx + r * 1.3)} ${f1(cy - r * 0.75)}Q${f1(cx - r * 0.9)} ${f1(cy - r * 0.95)} ${f1(cx - r)} ${f1(cy + r * 0.1)}Q${f1(cx - r * 0.85)} ${f1(cy + r * 0.85)} ${f1(cx + r * 0.2)} ${f1(cy + r * 0.8)}L${f1(cx + r * 1.3)} ${f1(cy + r * 0.6)}Z`, C.marb, 2.6);
    P(s, `M${f1(cx - r * 0.8)} ${f1(cy - r * 0.1)}Q${f1(cx - r * 0.7)} ${f1(cy - r * 0.6)} ${f1(cx - r * 0.05)} ${f1(cy - r * 0.55)}Q${f1(cx)} ${f1(cy)} ${f1(cx - r * 0.8)} ${f1(cy - r * 0.1)}Z`, C.marbL, 1.5);
  }
  // Sandale: Sohle und gekreuzte Bronzeriemen
  P(s, `M${X(-0.01)} ${Y(0.1)}H${X(1.01)}L${X(1)} ${Y(-0.04)}Q${X(0.5)} ${Y(-0.09)} ${X(0)} ${Y(-0.03)}Z`, C.bronzeD, 2.8);
  for (const [a, b] of [[`M${X(0.3)} ${Y(0.08)}Q${X(0.42)} ${Y(0.34)} ${X(0.6)} ${Y(0.6)}`, 7], [`M${X(0.56)} ${Y(0.08)}Q${X(0.46)} ${Y(0.32)} ${X(0.36)} ${Y(0.46)}`, 7], [`M${X(0.54)} ${Y(0.82)}Q${X(0.72)} ${Y(0.72)} ${X(0.9)} ${Y(0.82)}`, 7], [`M${X(0.68)} ${Y(0.08)}Q${X(0.74)} ${Y(0.4)} ${X(0.88)} ${Y(0.6)}`, 7]]) { L(s, a, C.ink, b + 2.4, 1); L(s, a, C.bronze, b - 1, 1); L(s, a, C.bronzeL, 1.4, 1); }
  s.circ(x0 + 0.46 * w, y - 0.32 * h, 4.6, C.bronzeL, { sw: 2 });
  L(s, `M${X(0.74)} ${Y(0.5)}l${f1(w * 0.02)} ${f1(h * 0.14)}l${f1(-w * 0.03)} ${f1(h * 0.08)}`, C.marbLine, 1.8);
}
export function fussOben(s) { // (9..11, 3..5): x 410..530, Sockel bis y 289, Schienbein ragt in die Säulenkacheln
  long(s, [[428, 288], [528, 286], [600, 240], [566, 164], [490, 180]], 0.24);
  shadow(s, 470, 287, 66, 6);
  // Schienbeinstumpf mit Bruchkante
  P(s, 'M474 224Q466 170 468 136L477 122L486 134L495 110L505 130L514 118L526 140Q522 190 520 224Z', C.marb, 3.4);
  F(s, 'M473 222Q468 174 471 138L481 131Q477 174 484 222Z', C.marbL); F(s, 'M506 222Q511 176 508 134L524 142Q521 190 518 222Z', C.marbM);
  F(s, 'M473 137L478 128L486 139L495 118L505 135L513 125L523 141Q498 150 473 137Z', C.marbD);
  L(s, 'M492 166l-5 14l6 9l-7 17M512 180l-4 10', C.marbLine, 1.8);
  P(s, 'M469 188Q496 198 524 188L524 200Q496 210 469 200Z', C.bronze, 2.6); L(s, 'M472 192Q496 201 521 192', C.bronzeL, 2, 1);
  for (const x of [482, 496, 510]) s.circ(x, x === 496 ? 199 : 197, 2.2, C.bronzeL, { sw: 1.2 });
  plinthe(s, 412, 528, 262, 289);
  fuss(s, 414, 260, 112, 48);
  F(s, blob(518, 130, 10, 5, 9, 0.3, rng(4)), C.moosD); tuft(s, 486, 124, 0.8, C.cypL);
  // Leiter am Schienbein (Größenvergleich) und Laterne
  L(s, 'M530 262L508 150M543 260L520 148', C.woodD, 3.4, 1); for (let i = 1; i < 12; i++) L(s, `M${530 - i * 1.85} ${262 - i * 9.4}L${543 - i * 1.9} ${260 - i * 9.4}`, C.wood, 2.2, 1);
  L(s, 'M420 262V238M420 240h9', C.woodD, 3, 1); P(s, 'M425 242h8l-1 10h-6Z', C.lamp, 2);
  brocken(s, 406, 288, 0.55);
}
export function fussUnten(s) { // (9..11, 7..9): y 332..449, niedrig, damit der Weg frei bleibt
  long(s, [[428, 448], [528, 446], [584, 410], [556, 372]], 0.24);
  shadow(s, 470, 446, 66, 7);
  P(s, 'M474 384Q468 364 470 350L478 340L486 350L494 334L505 346L514 336L524 348Q521 368 520 384Z', C.marb, 3.4);
  F(s, 'M473 382Q470 362 473 350L482 348Q479 364 484 382Z', C.marbL); F(s, 'M475 351L479 345L486 354L494 340L504 351L513 342L520 350Q498 360 475 351Z', C.marbD);
  P(s, 'M469 362Q496 372 523 362L523 374Q496 384 469 374Z', C.bronzeL, 2.6); L(s, 'M473 368Q496 376 520 368', '#fff1bd', 1.8, 1);
  plinthe(s, 412, 528, 420, 448);
  fuss(s, 414, 418, 112, 46);
  // Pilgerschrein zwischen den Zehen
  P(s, 'M416 448V428L428 417L440 428V448Z', C.marbL, 2.6); P(s, 'M411 430L428 414L445 430Z', C.tent, 2.4); F(s, 'M423 448V434Q428 428 433 434V448Z', C.flameM); s.circ(428, 440, 2.4, C.flameC);
  amphore(s, 512, 448, 0.8); amphore(s, 500, 449, 0.62);
  tuft(s, 455, 449, 0.8); F(s, blob(520, 342, 9, 5, 9, 0.3, rng(8)), C.moosD);
}
// ---------- Riesenschild als Regenbecken (15..16, 7..8) ----------
export function schild(s) {
  shadow(s, 697, 400, 46, 13, 0.32);
  s.ell(690, 376, 41, 35, C.bronzeD, { sw: 3.4 });
  s.ell(690, 371, 40, 33, C.bronze, { sw: 3 });
  s.ell(690, 369, 34, 27, C.verdD, { sw: 2.4 });
  s.ell(690, 370, 29, 22.5, C.waterD, { sw: 2 });
  s.ell(685, 366, 21, 14, C.water, { sw: 0, stroke: null });
  s.ell(679, 362, 11, 6, C.sky, { sw: 0, stroke: null });
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; s.circ(690 + Math.cos(a) * 37.2, 370.4 + Math.sin(a) * 30.2, 2.3, C.bronzeL, { sw: 1.2 }); }
  L(s, 'M656 360Q668 344 690 340', C.lightC, 3, 0.95);
  // Lilienblatt, Spatz-Platz, Scharte
  P(s, 'M697 382q10 -6 16 2q-8 8 -16 2l6 -2Z', C.oliveL, 1.6); s.circ(712, 380, 2.6, C.flower, { sw: 1 });
  P(s, 'M720 348l12 -2l-4 9l6 6l-10 1Z', C.moos, 2); L(s, 'M717 352l-10 8l3 6l-7 6', C.ink, 1.8, 1);
  brocken(s, 660, 408, 0.6); tuft(s, 726, 408); tuft(s, 652, 390, 0.8);
}
// ---------- Der goldene Blitz Brontars, im Boden steckend (19, 8..11) ----------
export function blitz(s) {
  s.ell(830, 522, 30, 10, '#3a2a22', { op: 0.55 }); s.ell(830, 522, 19, 6.5, '#241612', { op: 0.7 });
  long(s, [[822, 524], [842, 522], [906, 470], [872, 446]], 0.22);
  L(s, 'M806 522l-12 6M850 526l13 3M822 532l-4 10M842 514l12 -6', '#3a2a22', 2.6, 0.9);
  const d = 'M838 360L814 420L829 423L808 476L824 478L822 524L838 524L846 466L831 463L852 414L836 410L856 352Z';
  L(s, d, '#fff0a0', 9, 0.4);
  P(s, d, '#f4bf3e', 3.4);
  F(s, 'M838 362L816 418L829 420L832 414L824 414L845 356Z', '#ffe68a'); F(s, 'M830 463L845 466L838 522L832 522L838 470L826 468Z', C.bronze); F(s, 'M852 356L834 410L849 414L830 462L834 462L850 415L838 409L855 355Z', C.bronze, 0.8);
  glyphs(s, [[824, 446], [830, 500]], 0.8, C.bronzeD, 1);
  for (const [x, y, k] of [[808, 524, 0.6], [850, 522, 0.55], [830, 534, 0.45]]) brocken(s, x, y, k);
}
// ---------- Lager der Reisenden (8..9, 12) ----------
function zelt(s, cx, base, w, h, c1, c2) {
  shadow(s, cx + 7, base, w * 0.62, 5);
  const d = `M${cx - w / 2} ${base}Q${cx - w / 2 + 3} ${base - h * 0.5} ${cx} ${base - h}Q${cx + w / 2 - 3} ${base - h * 0.5} ${cx + w / 2} ${base}Q${cx} ${base + 5} ${cx - w / 2} ${base}Z`;
  P(s, d, c1, 3);
  for (let i = 0; i < 5; i += 2) { const a = cx - w / 2 + w * i / 5, b = cx - w / 2 + w * (i + 1) / 5; F(s, `M${cx} ${base - h + 2}Q${(a + cx) / 2} ${base - h * 0.5} ${a} ${base + 1}L${b} ${base + 2}Q${(b + cx) / 2} ${base - h * 0.5} ${cx} ${base - h + 2}Z`, c2); }
  s.path(d, null, { stroke: C.ink, sw: 3 });
  P(s, `M${cx - 7} ${base + 1}Q${cx - 6} ${base - 13} ${cx} ${base - 16}Q${cx + 6} ${base - 13} ${cx + 7} ${base + 1}Z`, '#4a2a2c', 2);
}
export function lager(s) {
  zelt(s, 390, 564, 46, 48, C.cream, C.tent); zelt(s, 436, 556, 34, 36, C.cream, C.blue);
  // Feuerplatz (Flamme als Figur)
  s.ell(414, 566, 17, 7, C.flameM, { op: 0.35 });
  for (let i = 0; i < 8; i++) s.ell(414 + Math.cos(i / 8 * 6.283) * 11, 566 + Math.sin(i / 8 * 6.283) * 4.6, 3.4, 2.6, C.marbD, { sw: 1.4 });
  L(s, 'M405 568L423 562M406 562L422 569', C.woodD, 3.6, 1);
  amphore(s, 452, 568, 0.7);
}
// ---------- Gefallene Riesenhand (12..14, 12..13): Handfläche als Rastplatz ----------
export function hand(s) {
  shadow(s, 596, 606, 74, 11);
  // Handgelenk mit Bronzereif
  P(s, 'M646 566Q668 560 676 570L674 606Q664 614 646 606Z', C.marb, 3.2); P(s, 'M655 563q9 -2 13 1l-1 47q-7 3 -13 0Z', C.bronze, 2.6); L(s, 'M660 568v38', C.bronzeL, 2, 1);
  const finger = (x, y, ex, ey, w) => { const dx = ex - x, dy = ey - y, l = Math.hypot(dx, dy), nx = -dy / l * w / 2, ny = dx / l * w / 2;
    const d = `M${f1(x + nx)} ${f1(y + ny)}L${f1(ex + nx * 0.85)} ${f1(ey + ny * 0.85)}Q${f1(ex + dx / l * w * 0.62)} ${f1(ey + dy / l * w * 0.62)} ${f1(ex - nx * 0.85)} ${f1(ey - ny * 0.85)}L${f1(x - nx)} ${f1(y - ny)}Z`;
    P(s, d, C.marb, 3); L(s, `M${f1(x + nx * 0.4)} ${f1(y + ny * 0.4 - 2)}L${f1(ex + nx * 0.3)} ${f1(ey + ny * 0.3 - 2)}`, C.marbL, w * 0.3, 1);
    for (const t of [0.45, 0.72]) L(s, `M${f1(x + dx * t + nx * 0.85)} ${f1(y + dy * t + ny * 0.85)}Q${f1(x + dx * (t + 0.04))} ${f1(y + dy * (t + 0.04))} ${f1(x + dx * t - nx * 0.85)} ${f1(y + dy * t - ny * 0.85)}`, C.marbLine, 1.7); };
  finger(640, 562, 601, 532, 18); // Daumen, sitzt unter der Handfläche
  finger(596, 556, 546, 542, 17); finger(596, 572, 536, 566, 18); finger(598, 588, 540, 592, 18); finger(604, 601, 556, 608, 14);
  P(s, 'M584 546Q610 536 648 562L650 602Q634 614 596 610Q576 596 576 572Q576 554 584 546Z', C.marb, 3.2);
  F(s, 'M587 550Q608 542 636 560Q610 556 598 570Q586 584 594 604Q580 592 580 572Q580 558 587 550Z', C.marbL);
  s.ell(614, 578, 24, 17, C.marbM, { sw: 0, stroke: null });
  // Rastfeuer-Glut und Decke in der Handfläche
  P(s, 'M598 574l22 -6l8 14l-22 7Z', C.tentL, 2); L(s, 'M604 576l17 -4M607 582l17 -5', C.cream, 1.8, 1);
  s.circ(630, 590, 5, C.lamp, { sw: 2 }); s.circ(630, 590, 10, C.flameM, { op: 0.25 });
  glyphs(s, [[636, 576]], 0.8);
  tuft(s, 540, 610); tuft(s, 672, 612, 0.9); brocken(s, 532, 540, 0.45);
}
// ---------- Außenrand ----------
function stumpf(s, x, base, w, h, seed) { // stehender Säulenschaft, darf oben aus dem Bild laufen
  const r = rng(seed), top = base - h;
  long(s, [[x - w / 2, base], [x + w / 2, base - 2], [x + w / 2 + h * 0.5, base - h * 0.28], [x + h * 0.5 - w / 2, base - h * 0.34]], 0.2);
  shadow(s, x + 8, base, w * 0.9, w * 0.22);
  P(s, `M${x - w * 0.72} ${base}V${base - 12}Q${x} ${base - 18} ${x + w * 0.72} ${base - 12}V${base}Q${x} ${base + 8} ${x - w * 0.72} ${base}Z`, C.marbM, 3);
  P(s, `M${x - w / 2} ${base - 11}L${x - w * 0.46} ${top}L${x - w * 0.2} ${top - 10}L${x} ${top + 4}L${x + w * 0.24} ${top - 14}L${x + w * 0.46} ${top + 2}L${x + w / 2} ${base - 11}Q${x} ${base - 4} ${x - w / 2} ${base - 11}Z`, C.marb, 3.4);
  F(s, `M${x - w * 0.46} ${base - 12}L${x - w * 0.42} ${top + 6}L${x - w * 0.2} ${top + 2}L${x - w * 0.22} ${base - 10}Z`, C.marbL);
  F(s, `M${x + w * 0.22} ${base - 10}L${x + w * 0.2} ${top + 2}L${x + w * 0.42} ${top + 6}L${x + w * 0.47} ${base - 12}Z`, C.marbM);
  for (const k of [-0.22, -0.02, 0.18]) L(s, `M${x + w * k} ${top + 8}L${x + w * k * 1.05} ${base - 11}`, C.marbLine, 1.7, 0.65);
  for (let y = base - 46; y > top + 20; y -= 44) L(s, `M${x - w * 0.47} ${y}Q${x} ${y + 6} ${x + w * 0.47} ${y}`, C.ink, 1.8, 0.8);
  L(s, `M${x + 3} ${top + 26}l-6 11l7 9l-4 13`, C.marbLine, 1.7);
  brocken(s, x - w, base + 6, 0.8); tuft(s, x + w, base + 2);
}
function helm(s) {
  shadow(s, 1006, 596, 150, 22, 0.3);
  // Kamm
  P(s, 'M906 470Q912 392 992 378Q1088 372 1128 440Q1148 478 1138 524L1112 520Q1116 462 1070 430Q1022 402 972 420Q930 438 928 478Z', '#c0503c', 3.6);
  F(s, 'M912 466Q920 404 992 388Q1056 382 1098 418Q1040 396 988 408Q932 424 920 470Z', '#e0705a');
  for (let i = 0; i < 13; i++) { const t = i / 12, a = 3.25 + t * 3.0, cx = 1018 + Math.cos(a) * 100, cy = 500 + Math.sin(a) * 100; L(s, `M${f1(1018 + Math.cos(a) * 82)} ${f1(500 + Math.sin(a) * 82)}L${f1(1018 + Math.cos(a) * 112)} ${f1(500 + Math.sin(a) * 112)}`, '#8f3a32', 2.6, 0.9); }
  // Kalotte
  P(s, 'M904 560Q894 464 962 434Q1040 408 1096 456Q1130 488 1128 548Q1130 576 1118 590Q1070 600 1038 588L1040 540Q1030 522 1010 528L1000 594Q950 606 916 590Q902 578 904 560Z', C.bronze, 4);
  F(s, 'M910 556Q904 476 962 444Q1000 428 1040 434Q970 452 948 496Q932 530 934 584Q914 578 910 556Z', C.bronzeL);
  F(s, 'M1064 440Q1124 478 1122 548Q1122 576 1112 586L1082 590Q1104 512 1064 440Z', C.bronzeD);
  // Augenschlitz und Nasensteg
  P(s, 'M922 520Q944 500 980 508L990 522Q962 520 946 534Q928 536 922 520Z', '#2d1b12', 3);
  P(s, 'M1008 508Q1044 498 1066 518Q1062 532 1042 530Q1030 516 1008 522Z', '#2d1b12', 3);
  P(s, 'M988 500L1004 498L1006 558Q998 570 990 558Z', C.bronzeL, 3);
  L(s, 'M908 496Q990 462 1122 496', C.ink, 3, 1); L(s, 'M908 502Q990 470 1122 504', C.bronzeD, 4, 0.9);
  for (let x = 918; x <= 1112; x += 24) s.circ(x, 492 - Math.sin((x - 908) / 214 * 3.14) * 24, 3, C.bronzeL, { sw: 1.4 });
  L(s, 'M1062 556l14 12l-6 10l12 12M940 452l8 16', C.ink, 2.2, 1);
  for (const [x, y, rx] of [[1096, 470, 20], [930, 578, 26], [1100, 586, 28]]) F(s, blob(x, y, rx, rx * 0.42, 10, 0.35, rng(x)), C.moosD);
  olive(s, 1150, 590, 0.9, 44); tuft(s, 896, 596, 1.2); tuft(s, 1016, 600, 1.1); tuft(s, 1122, 598);
}
export function rand(s) {
  const r = rng(91);
  for (let i = 0; i < 40; i++) { const x = r() < 0.5 ? rr(r, -330, 30) : rr(r, 870, 1230), y = rr(r, 30, 660); if (distToWeg(x, y) > 30) brocken(s, x, y, rr(r, 0.3, 0.6)); }
  // rechts: der Helm der Statue, halb in der Wiese versunken (Kamm aus rotem Rosshaar)
  helm(s);
  // rechts oben: Säulenreihe läuft oben aus dem Bild
  stumpf(s, 940, 118, 40, 160, 2); stumpf(s, 1030, 164, 46, 220, 3); stumpf(s, 1150, 214, 52, 280, 4);
  // links oben: zwei Säulen und Treppe der Riesen
  stumpf(s, -228, 190, 50, 240, 5); stumpf(s, -126, 126, 42, 180, 6);
  for (let i = 0; i < 3; i++) { const x = -318 + i * 16, w = 190 - i * 42, y = 270 - i * 24;
    P(s, `M${x} ${y}H${x + w}V${y + 24}H${x}Z`, C.marbM, 3); P(s, `M${x} ${y}L${x + 10} ${y - 10}H${x + w + 10}L${x + w} ${y}Z`, C.marbL, 2.6); L(s, `M${x + 8} ${y + 14}H${x + w - 8}`, C.marbLine, 1.6, 0.7); }
  // rechts Mitte: gefallene Trommeln und Riesenohr der Statue
  shadow(s, 1090, 362, 80, 10); trommel(s, 1052, 338, 70, 52, -8); trommel(s, 1140, 326, 44, 44, 6);
  shadow(s, 912, 360, 24, 7);
  P(s, 'M896 356Q884 320 904 308Q930 298 934 326Q934 340 922 346Q920 360 908 362Z', C.marb, 3); L(s, 'M902 346Q894 322 910 318Q924 316 920 332Q910 328 909 340', C.marbLine, 2.4, 1); s.circ(910, 356, 3, C.bronzeL, { sw: 1.4 });
  // links unten: Säulentrommeln und Ölkrüge
  shadow(s, -170, 500, 70, 10); trommel(s, -212, 476, 66, 50, 8); trommel(s, -128, 492, 34, 40, -6);
  for (const [x, y, k] of [[-260, 500, 1.3], [-240, 508, 1], [925, 300, 1], [-90, 636, 1.2]]) amphore(s, x, y, k);
  // Olivenhaine und Zypressen im Rand
  for (const [x, y, k] of [[-300, 370, 1.2], [-252, 392, 1], [-290, 440, 1.1], [-196, 40, 1], [-40, 76, 1.2], [6, 130, 0.9], [-70, 180, 1.05], [-8, 214, 0.85], [-300, 600, 1.2], [-240, 636, 1.05], [-30, 578, 1], [14, 640, 1.15], [180, 645, 1], [225, 655, 0.8], [900, 236, 0.8], [1200, 420, 1.2], [1215, 650, 1], [870, 650, 0.9], [760, 652, 1], [1100, 280, 1], [230, 30, 0.8], [560, 34, 0.8]]) if (distToWeg(x, y - 10) > 34) olive(s, x, y, k, x + 700);
  for (const [x, y, k] of [[-150, 300, 1.25], [-124, 312, 1], [-330, 160, 1.3], [-30, 330, 0.001], [290, 46, 0.8], [620, 44, 0.75], [1196, 300, 1.2], [1220, 312, 0.9], [880, 120, 1.1], [520, 660, 0.9], [-180, 620, 1.2], [-158, 630, 0.95]]) if (k > 0.1 && distToWeg(x, y - 20) > 32) zypresse(s, x, y, k);
}
