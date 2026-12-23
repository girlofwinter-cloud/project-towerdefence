// Die zwei Götterfiguren (statischer Teil: Körper, Kopf, Arme) und die Schalen-Figuren (bewegte Teile, Ursprung = Randmitte).
import { C, S, smooth, f1 } from './lib.mjs';

const st = { sw: 3 };
// Arm als Band von der Schulter zum Handgelenk (sg = -1 links, +1 rechts), mit Goldreif
function arm(s, x0, y0, cx, cy, x1, y1, w0, w1, trim) {
  const d = (off0, off1) => { const P = []; for (let i = 0; i <= 10; i++) { const t = i / 10; const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1; const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx), dy = 2 * (1 - t) * (cy - y0) + 2 * t * (y1 - cy); const L = Math.hypot(dx, dy) || 1; const w = off0 + (off1 - off0) * t; P.push([x, y, -dy / L * w, dx / L * w]); } return P; };
  const P = d(w0 / 2, w1 / 2);
  const out = [...P.map((p) => [p[0] + p[2], p[1] + p[3]]), ...P.map((p) => [p[0] - p[2], p[1] - p[3]]).reverse()];
  s.poly(out, C.stone, st);
  s.poly([...P.map((p) => [p[0] + p[2] * 0.65, p[1] + p[3] * 0.65]), ...P.map((p) => [p[0] + p[2] * 0.15, p[1] + p[3] * 0.15]).reverse()], C.stoneL, { nostroke: true });
  const q = P[7]; s.line(`M${f1(q[0] + q[2])} ${f1(q[1] + q[3])}L${f1(q[0] - q[2])} ${f1(q[1] - q[3])}`, C.ink, 10); s.line(`M${f1(q[0] + q[2])} ${f1(q[1] + q[3])}L${f1(q[0] - q[2])} ${f1(q[1] - q[3])}`, trim, 5.5);
}

// Obere Figur (von vorn, nur Mund und Kinn im Bild): Schultern ragen hinter der Terrasse aus der Lagune
export function riesinOben(s) {
  // Gewand / Schultern
  s.path('M322 62Q326 26 372 12Q412 2 440 4L500 4Q528 2 568 12Q614 26 618 62Q550 74 470 70Q390 74 322 62Z', C.stoneL, st);
  s.flat('M330 56Q340 28 376 17Q352 36 350 62Z', C.stoneD); s.flat('M610 56Q600 28 564 17Q588 36 590 62Z', C.stoneD);
  for (const [x0, x1] of [[380, 398], [414, 424], [526, 516], [560, 542]]) s.line(`M${x0} 14Q${(x0 + x1) / 2 + 3} 32 ${x1} 58`, C.stoneS, 2.2);
  s.path('M360 20Q420 34 470 34Q520 34 580 20L576 31Q524 47 470 47Q416 47 364 31Z', C.gold, { sw: 2.4 });
  // Hals, Kinn, Mund (Augen über dem Bildrand)
  s.path('M448 -30H492L496 16Q470 30 444 16Z', C.stoneD, st);
  s.path('M425 -34Q423 6 448 21Q470 34 492 21Q517 6 515 -34Z', C.stoneL, st);
  s.flat('M497 -30Q500 4 484 18Q510 6 511 -30Z', C.stone);
  s.line('M456 4Q464 0 470 3Q476 0 484 4Q478 11 470 11Q462 11 456 4Z', C.ink, 2.2);
  s.line('M458 5Q470 7 482 5', C.stoneS, 1.6);
  s.line('M465 -12Q470 -7 476 -12', C.stoneS, 2.4);
  // Haarsträhnen
  for (const sg of [-1, 1]) {
    s.path(smooth([[470 + sg * 44, -34], [470 + sg * 62, -18], [470 + sg * 56, 0], [470 + sg * 66, 16], [470 + sg * 54, 27], [470 + sg * 46, 14], [470 + sg * 45, -6], [470 + sg * 40, -30]]), C.hair, { sw: 2.6 });
    s.line(`M${470 + sg * 52} -22q${sg * 6} 12 0 22q${sg * 7} 8 ${sg * 2} 18`, C.hairD, 1.8);
  }
}
// Arme zur Schale (nach der Terrasse gemalt, liegen davor)
export function riesinObenArme(s) {
  arm(s, 368, 30, 366, 110, 420, 100, 38, 22, C.gold);
  arm(s, 572, 30, 574, 110, 520, 100, 38, 22, C.gold);
  schulter(s, 368, 30, C.gold, -1); schulter(s, 572, 30, C.gold, 1);
}

// Untere Figur (von hinten): Hinterkopf mit Korallenreif und Schultern tauchen unten aus dem Wasser auf
export function riesinUnten(s) {
  s.path('M334 690Q336 636 380 624Q420 614 446 620L494 620Q520 614 560 624Q604 636 606 690Z', C.stoneL, st);
  s.flat('M342 678Q346 642 384 630Q362 650 360 690Z', C.stoneD); s.flat('M598 678Q594 642 556 630Q578 650 580 690Z', C.stoneD);
  s.path('M366 640Q420 656 470 656Q520 656 574 640L570 651Q524 668 470 668Q416 668 370 651Z', C.coral, { sw: 2.4 });
  arm(s, 380, 646, 370, 584, 420, 574, 38, 22, C.coral);
  arm(s, 560, 646, 570, 584, 520, 574, 38, 22, C.coral);
  schulter(s, 380, 646, C.coral, -1); schulter(s, 560, 646, C.coral, 1);
  // Hinterkopf mit Haarknoten
  s.path('M428 690Q418 634 444 616Q470 600 496 616Q522 634 512 690Z', C.hair, st);
  s.flat('M499 626Q512 646 506 684L494 684Q504 650 492 624Z', C.hairD);
  for (const x of [448, 462, 478, 492]) s.line(`M${x} 612Q${x - 4} 640 ${x + (x < 470 ? -3 : 3)} 678`, C.hairD, 1.8);
  s.path('M434 632Q470 618 506 632L506 643Q470 629 434 643Z', C.coral, { sw: 2.4 });
  for (const x of [450, 470, 490]) s.circ(x, x === 470 ? 630 : 633, 4, C.coralL, { stroke: C.ink, sw: 1.6 });
}

// Schulterkappen mit Fibel (decken die Armansätze)
export function schulter(s, x, y, trim, sg) {
  s.path(`M${x - 25} ${y + 9}Q${x - 27} ${y - 16} ${x} ${y - 19}Q${x + 27} ${y - 16} ${x + 25} ${y + 9}Q${x} ${y + 1} ${x - 25} ${y + 9}Z`, C.stoneL, { sw: 3 });
  s.flat(`M${x + sg * 8} ${y - 15}Q${x + sg * 22} ${y - 12} ${x + sg * 21} ${y + 3}Q${x + sg * 14} ${y - 6} ${x + sg * 8} ${y - 15}Z`, C.stoneD);
  s.line(`M${x - 22} ${y + 5}Q${x} ${y - 4} ${x + 22} ${y + 5}`, trim, 3.4);
  s.circ(x, y - 7, 6, trim, { stroke: C.ink, sw: 2 });
}

// ---------- Schalen (Ursprung = Mitte des Schalenrands) ----------
const RX = 55, RY = 21;
export const SCHALE = { rx: RX, ry: RY, waterRx: 46, waterRy: 15, waterYFull: 1, waterYEmpty: 9 };
// Grundkörper: Fuß, Bauch, Innenraum (trocken), Zierband
function koerper(f, trim, trimL, trimD, lower) {
  f.ell(-4, 46, 46, 9, C.shade, { op: 0.34 });
  f.path('M-18 36Q-20 44 -26 47H26Q20 44 18 36Z', C.stoneD, { sw: 2.6 });
  f.path(`M${-RX - 2} 0Q${-RX + 2} 32 -20 38Q0 42 20 38Q${RX - 2} 32 ${RX + 2} 0Q0 ${RY + 6} ${-RX - 2} 0Z`, C.m, { sw: 3 });
  f.flat(`M${RX - 2} 8Q${RX - 10} 30 20 36Q10 39 0 39Q30 30 ${RX - 2} 8Z`, C.mD);
  f.flat(`M${-RX + 4} 9Q${-RX + 10} 26 -30 33Q-36 22 -38 17Z`, C.mL);
  // Zierband mit Zeichen: oben Rauten, unten Kreise (Form zusätzlich zur Farbe)
  f.path(`M${-RX + 1} 14Q0 ${RY + 20} ${RX - 1} 14L${RX - 4} 23Q0 ${RY + 29} ${-RX + 4} 23Z`, trim, { sw: 2.2 });
  f.line(`M${-RX + 8} 22Q0 ${RY + 20} ${RX - 8} 22`, trimL, 2.2);
  // Rand und Innenraum
  f.ell(0, 0, RX + 3, RY + 2, trim, { stroke: C.ink, sw: 3 });
  f.ell(0, 0, RX - 4, RY - 3.5, C.mD, { stroke: C.ink, sw: 2.2 });
  f.ell(0, 4, RX - 8, RY - 8, C.mS);
  f.line(`M${-RX + 1} -3Q-30 ${-RY} 0 ${-RY}Q30 ${-RY} ${RX - 1} -3`, trimL, 2.4);
}
// Finger über dem Rand (beide Hände greifen von der Seite)
function hand(f, sg, y = 0, dx = 0) {
  const X = (v) => f1(sg * v + dx), Y = (v) => f1(v + y);
  f.path(`M${X(52)} ${Y(30)}Q${X(72)} ${Y(30)} ${X(72)} ${Y(12)}Q${X(71)} ${Y(-2)} ${X(60)} ${Y(-6)}L${X(50)} ${Y(-6)}Q${X(62)} ${Y(10)} ${X(46)} ${Y(22)}Z`, C.stoneL, { sw: 2.6 });
  for (const [a, b, c, d] of [[58, -7, 42, -3], [63, 1, 45, 6], [65, 10, 46, 15], [62, 19, 44, 23]]) {
    f.path(`M${X(a)} ${Y(b)}Q${X(a + 4)} ${Y(b + 4)} ${X(a)} ${Y(b + 8)}L${X(c)} ${Y(d + 8)}Q${X(c - 7)} ${Y(d + 5)} ${X(c)} ${Y(d)}Z`, C.stoneL, { sw: 2.2 });
    f.line(`M${X(c)} ${Y(d + 6)}L${X((a + c) / 2)} ${Y((b + d) / 2 + 7)}`, C.stoneD, 1.6);
  }
}
export function schale(lower) {
  const [t, tl, td] = lower ? [C.coral, C.coralL, C.coralD] : [C.gold, C.goldL, C.goldD];
  const back = new S(); koerper(back, t, tl, td, lower);
  const vorn = new S();
  vorn.line(`M${-RX + 2} 4Q-30 ${RY - 1} 0 ${RY}Q30 ${RY - 1} ${RX - 2} 4`, t, 5);
  vorn.line(`M${-RX + 2} 7Q-30 ${RY + 3} 0 ${RY + 3}Q30 ${RY + 3} ${RX - 2} 7`, C.ink, 2.2);
  hand(vorn, -1); hand(vorn, 1);
  return { back, vorn };
}
// Gekippte Schale: oben zum Betrachter hin (nach unten geneigt), unten von uns weg (nach oben)
export function schaleKipp(lower) {
  const [t, tl] = lower ? [C.coral, C.coralL] : [C.gold, C.goldL];
  const f = new S();
  f.ell(-4, 46, 46, 9, C.shade, { op: 0.34 });
  if (!lower) {
    f.path(`M${-RX - 2} 2Q${-RX + 6} 30 -18 36Q0 40 18 36Q${RX - 6} 30 ${RX + 2} 2Q0 -18 ${-RX - 2} 2Z`, C.m, { sw: 3 });
    f.ell(0, 10, RX + 3, 30, t, { stroke: C.ink, sw: 3 });
    f.ell(0, 9, RX - 5, 23, '#59cfc6', { stroke: C.ink, sw: 2.2 });
    f.path('M-30 14Q0 30 30 14Q18 36 14 44Q0 50 -14 44Q-18 36 -30 14Z', '#8fe3d6', { sw: 2.6 });
    f.line('M-8 26Q-6 36 -7 44M6 24Q8 34 7 43', C.foam, 3);
    f.line('M-40 -2Q-20 -14 6 -13', tl, 3);
  } else {
    f.path(`M${-RX - 2} -4Q${-RX + 4} 34 -20 40Q0 44 20 40Q${RX - 4} 34 ${RX + 2} -4Q0 14 ${-RX - 2} -4Z`, C.m, { sw: 3 });
    f.path(`M${-RX + 1} 14Q0 ${RY + 20} ${RX - 1} 14L${RX - 4} 23Q0 ${RY + 29} ${-RX + 4} 23Z`, t, { sw: 2.2 });
    for (const x of [-30, -10, 10, 30]) f.circ(x, 31 - x * x * 0.006, 3.6, tl, { stroke: C.ink, sw: 1.4 });
    f.ell(0, -8, RX + 3, 13, t, { stroke: C.ink, sw: 3 });
    f.ell(0, -8, RX - 5, 8, '#59cfc6', { stroke: C.ink, sw: 2.2 });
    f.path('M-24 -12Q-14 -26 0 -28Q14 -26 24 -12Q10 -4 0 -5Q-10 -4 -24 -12Z', '#8fe3d6', { sw: 2.6 });
    f.line('M-8 -10Q-7 -18 -4 -24M7 -10Q6 -18 4 -23', C.foam, 3);
  }
  hand(f, -1, lower ? -4 : 3); hand(f, 1, lower ? -4 : 3);
  return f;
}
