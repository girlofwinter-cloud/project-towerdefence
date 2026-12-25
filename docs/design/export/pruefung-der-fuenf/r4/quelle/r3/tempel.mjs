// Tempel aus Runde 3 samt Treppe, Feuerschalen und Bauten, auf die Strichstaerke der alten Szene gebracht.
import { C, S, rng, rr } from './lib.mjs';
import { INK, N, flat, poly, wurf, kraut, saeule, fluegel, funke } from './teile.mjs';
import { dreh } from './dreh.mjs';
import { rune } from '../runen.mjs';
C.flX = '#8a7460';
const duenn = (list) => list.map((e) => e.replace(/stroke-width="([\d.]+)"/, (m, w) => `stroke-width="${Math.round((+w <= 2 ? +w : 2 + (+w - 2) * 0.45) * 10) / 10}"`));
const softOf = (s) => (cx, cy, rx, ry, col, op, k = 5) => { for (let i = 0; i < k; i++) s.ell(cx, cy, rx * (1 - i / (k + 1)), ry * (1 - i / (k + 1)), col, { ...N, op: op / k * 1.3 }); };

export function tempel() {
  const s = new S(), soft = softOf(s), R = rng(31);
  soft(556, 146, 130, 13, '#8a7460', .55, 4);
  // Treppe: flach, bebaubar, in den Marmortoenen der alten Karte
  { let y = 143, k = 0; while (y < 202) { const h = 8 + k * .9, a = 62 + k * 5.5, b = 62 + (k + 1) * 5.5; s.path(poly([[550 - a, y], [550 + a, y], [550 + b, y + h], [550 - b, y + h]]), '#fbf6ea', { stroke: '#a89274', sw: 1.6 }); flat(s, poly([[550 - b + 1, y + h * .66], [550 + b - 1, y + h * .66], [550 + b - 1, y + h - 1], [550 - b + 1, y + h - 1]]), '#d6c6a8'); s.line(`M${550 - a + 4} ${y + 2.4}H${550 + a - 4}`, '#ffffff', 1.6); if (k % 2) s.line(`M${Math.round(550 + rr(R, -50, 50))} ${y + 2}l-3 ${Math.round(h * .6)}`, '#b4a084', 1.2); y += h; k++; } }
  const T0 = new S();
  fluegel(T0, 466, 62, -1, 126, 34); fluegel(T0, 634, 62, 1, 126, 34);
  T0.path('M494 64Q492 6 550 0Q608 6 606 64Z', '#509996', { sw: 3 });
  T0.path('M503 56Q506 18 545 7Q524 24 521 56Z', '#64dcd0', N); T0.path('M566 11Q598 26 600 56H580Q582 28 566 11Z', '#50777a', N);
  for (const d of ['M550 4Q524 20 520 58', 'M550 4V40', 'M550 4Q576 20 580 58']) T0.line(d, C.gold, 3);
  T0.line('M508 40Q514 18 536 10', C.crL, 3);
  T0.ell(550, 3, 10, 4.4, C.gold, { stroke: INK, sw: 2 });
  T0.path('M452 68H648V122H452Z', '#50777a', { sw: 3 }); T0.path('M455 71H495V119H455Z', '#5d8c8c', N); T0.path('M612 71H645V119H612Z', '#35565c', N);
  T0.path('M521 122V96Q521 73 550 71Q579 73 579 96V122Z', C.gold, { sw: 3 });
  T0.path('M528 122V97Q529 79 550 77Q571 79 572 97V122Z', '#ffb02e', { sw: 2 });
  T0.path('M535 122V99Q537 86 550 84Q563 86 565 99V122Z', '#ffd469', N); T0.path('M543 122V101Q545 93 550 92Q555 93 557 101V122Z', '#fff6c8', N);
  for (const x of [461, 487, 510, 590, 613, 639]) saeule(T0, x, 124, 52, 14, { wurf: false });
  T0.path('M440 62H660L657 74H443Z', C.cr, { sw: 2.8 }); T0.path('M444 69H656V72H444Z', C.crD, N);
  T0.path('M452 62L550 33L648 62Z', C.cr, { sw: 3 }); T0.path('M478 58L550 38L622 58Z', '#50777a', { sw: 2 });
  for (const x of [500, 516, 584, 600]) T0.path(`M${x - 6} 57L${x} 49L${x + 5} 57Z`, C.gold, N);
  T0.line('M456 60L550 33L644 60', C.crL, 3);
  for (const [x, y] of [[550, 30], [452, 58], [648, 58]]) T0.path(`M${x} ${y - 11}Q${x + 7} ${y - 2} ${x} ${y + 5}Q${x - 7} ${y - 2} ${x} ${y - 11}Z`, C.gold, { sw: 2 });
  T0.path('M444 122H656L660 130H440Z', C.cr, { sw: 2.8 }); T0.path('M440 130H660L662 140H438Z', C.crD, { sw: 2.6 }); T0.line('M444 125H656', C.crL, 2.4);
  // Seitentor: hier endet der Weg
  T0.path('M448 138V96Q448 82 463 80Q478 82 478 96V138Z', C.cr, { sw: 3 });
  T0.path('M455 134V98Q455 90 463 89Q471 90 471 98V134Z', '#ffb02e', { sw: 2 }); T0.path('M459 132V101Q463 95 467 101V132Z', '#fff0b0', N);
  funke(T0, 463, 77, .9);
  dreh(T0, [550, 140], [550, 146], 0, .92).forEach((e) => s.add(e));
  return duenn(s.o);
}
export function schalen() {
  const s = new S(), soft = softOf(s);
  for (const [x, y] of [[470, 176], [630, 176]]) { s.ell(x + 3, y + 2, 14, 4, '#8a7460', { ...N, op: .35 }); s.path(`M${x - 8} ${y}L${x - 3} ${y - 6}H${x + 3}L${x + 8} ${y}Z`, C.crD, { sw: 1.8 }); s.path(`M${x - 4} ${y - 4}L${x - 2} ${y - 20}H${x + 2}L${x + 4} ${y - 4}Z`, '#50777a', { sw: 2 }); s.path(`M${x - 12} ${y - 26}Q${x} ${y - 13} ${x + 12} ${y - 26}Z`, C.gold, { sw: 2 }); soft(x, y - 32, 16, 16, '#ffd469', .7, 4); s.path(`M${x} ${y - 43}Q${x + 7} ${y - 31} ${x} ${y - 26}Q${x - 7} ${y - 31} ${x} ${y - 43}Z`, '#fff0a0', { stroke: '#e8742c', sw: 1.8 }); }
  return duenn(s.o);
}
const fuss = (s, cx, y, w) => { s.ell(cx, y, w / 2, 6, '#8a7460', { ...N, op: .3 }); };
export function saeulentor() {
  const s = new S(), L = new S();
  fuss(s, 374, 209, 96);
  L.path('M334 196H406L412 208H328Z', C.crD, { sw: 2.6 }); L.path('M340 182H400L406 196H334Z', C.cr, { sw: 2.6 }); L.line('M344 186H394', C.crL, 2.4);
  saeule(L, 352, 188, 66, 18, { wurf: false }); saeule(L, 390, 188, 66, 18, { wurf: false });
  L.path('M338 112L404 108L406 122L340 126Z', C.cr, { sw: 2.8 }); L.line('M344 115L398 112', C.crL, 2.4); L.circ(371, 117, 4.4, C.gold, { stroke: INK, sw: 1.4 });
  dreh(L, [370, 208], [370, 208], 0, .78).forEach((e) => s.add(e));
  kraut(s, 336, 206, .9); kraut(s, 408, 208, .9);
  return duenn(s.o);
}
export function obelisk() {
  const s = new S();
  wurf(s, 710, 366, 30, 40, .26);
  s.path('M686 362H734L739 376H681Z', C.crD, { sw: 2.6 }); s.path('M692 352H728L732 362H688Z', C.cr, { sw: 2.4 });
  s.path('M697 352L701 256L710 240L719 256L723 352Z', C.cr, { sw: 3 }); flat(s, 'M710 242L719 256L723 350H712Z', C.crD); s.path('M701 256L710 240L719 256Z', C.gold, { sw: 2 }); s.line('M701 348L704 260', C.crL, 2.8);
  const P = { l: (d, c, w) => s.line(d, c, w) };
  [272, 292, 312, 332].forEach((y, i) => rune(P, 710, y, 1.05, i, '#a0503c', 1.7));
  kraut(s, 684, 378, .9); kraut(s, 740, 378, .9);
  return duenn(s.o);
}
export function einzelsaeule() {
  const s = new S();
  wurf(s, 510, 526, 22, 34, .26);
  saeule(s, 510, 526, 68, 18, { wurf: false });
  s.path('M526 526L538 518L546 530L530 534Z', C.cr, { sw: 2.2 });
  kraut(s, 494, 528, .8);
  return duenn(s.o);
}
