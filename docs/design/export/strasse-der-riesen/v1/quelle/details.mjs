// Liebevolle Details in Menschenmass an den Riesenfuessen (kosten keine Bauplaetze) und kleine Szenen am Rand.
import { C, f1 } from './lib.mjs';
import * as O from './objekte.mjs';
const INK = '#2b1a10', NO = { stroke: null, nostroke: true };
const blatt = (s, x, y, r, c) => s.ell(x, y, r, r * 0.68, c, { stroke: INK, sw: 1.2 });
const blume = (s, x, y, c) => { for (const [dx, dy] of [[-2.4, 0], [2.4, 0], [0, -2.4], [0, 2.4]]) s.circ(x + dx, y + dy, 2.2, c, NO); s.circ(x, y, 1.4, C.goldL, NO); };
function ranke(s, pts) {
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], side = i % 2 ? 1 : -1;
    s.line(`M${x0} ${y0}Q${(x0 + x1) / 2 + side * 13} ${(y0 + y1) / 2} ${x1} ${y1}`, C.oliveD, 3.2);
    for (let k = 1; k <= 3; k++) { const t = k / 4, x = x0 + (x1 - x0) * t + side * 13 * 2 * t * (1 - t), y = y0 + (y1 - y0) * t; blatt(s, x + (k % 2 ? 6 : -6), y, 5.4, k % 2 ? C.olive : C.cypL); }
    if (i % 2) blume(s, x1 + 5, y1 + 2, '#d9624c');
  }
}
function moos(s, x, y, w) { for (const [dx, dy, r] of [[0, 0, 1], [w * 0.5, 2, 0.75], [-w * 0.45, 2, 0.65]]) s.ell(x + dx, y + dy, w * 0.42 * r, 4.6 * r, C.meadow, { stroke: C.oliveD, sw: 1.3 }); }
function laterne(s, x, y) { s.line(`M${x} ${y - 9}V${y}`, INK, 1.4); s.circ(x, y + 6, 11, C.glow, { ...NO, op: 0.28 }); s.path(`M${x - 4} ${y}H${x + 4}L${x + 5} ${y + 10}H${x - 5}Z`, C.glow, { sw: 1.8 }); s.path(`M${x - 6} ${y}L${x} ${y - 5}L${x + 6} ${y}Z`, C.red, { sw: 1.4 }); }
function schale(s, x, y) { s.ell(x, y + 2, 9, 2.6, C.shade, { op: 0.3 }); s.path(`M${x - 8} ${y - 4}Q${x} ${y + 6} ${x + 8} ${y - 4}Z`, C.bronze, { sw: 1.8 }); s.ell(x, y - 4, 8, 2.2, C.bronzeL, { stroke: INK, sw: 1.4 }); }
function nest(s, x, y) {
  s.ell(x, y + 3, 15, 6.5, C.woodD, { stroke: INK, sw: 2 });
  for (const [dx, dy] of [[-5, 0], [1, -1], [6, 1]]) s.ell(x + dx, y + dy - 1, 3.4, 4, '#dff0ea', { stroke: INK, sw: 1.2 });
  s.line(`M${x - 14} ${y + 3}Q${x} ${y + 11} ${x + 14} ${y + 3}M${x - 12} ${y + 6}l-6 -2M${x + 11} ${y + 6}l7 -3`, C.wood, 2.4);
}
function vogelSitz(s, x, y, dir = 1) {
  s.ell(x, y - 5, 6.5, 5, '#f4f0e6', { stroke: INK, sw: 1.6 }); s.circ(x + 5 * dir, y - 10, 3.6, '#f4f0e6', { stroke: INK, sw: 1.5 });
  s.path(`M${x + 8 * dir} ${y - 11}l${5 * dir} 2l${-5 * dir} 1.5Z`, C.gold, { sw: 1 }); s.line(`M${x - 6 * dir} ${y - 6}l${-6 * dir} -2M${x - 2} ${y}v3M${x + 2} ${y}v3`, INK, 1.4);
}
function katze(s, x, y) {
  s.ell(x, y, 12, 7, '#d98b4a', { stroke: INK, sw: 1.8 }); s.circ(x - 10, y - 2, 6, '#d98b4a', { stroke: INK, sw: 1.8 });
  s.path(`M${x - 15} ${y - 5}l0 -7l5 4l4 -4l1 7`, '#d98b4a', { sw: 1.4 }); s.line(`M${x - 13} ${y - 2}q2 1.5 4 0`, INK, 1.2); s.line(`M${x + 10} ${y + 3}q-4 8 -16 4`, INK, 6); s.line(`M${x + 10} ${y + 3}q-4 8 -16 4`, '#d98b4a', 3);
}
export function ziege(s, x, y, dir = 1) {
  s.ell(x, y + 1, 14, 3.5, C.shade, { op: 0.26 });
  s.line(`M${x - 7} ${y - 7}v7M${x - 2} ${y - 6}v6M${x + 4} ${y - 6}v6M${x + 8} ${y - 7}v7`, INK, 2.4);
  s.ell(x, y - 10, 12, 7, C.mL, { stroke: INK, sw: 1.8 });
  const hx = x + 12 * dir;
  s.path(`M${hx - 5 * dir} ${y - 13}L${hx} ${y - 21}L${hx + 8 * dir} ${y - 15}L${hx + 3 * dir} ${y - 11}Z`, C.mL, { sw: 1.8 });
  s.line(`M${hx} ${y - 20}q${-2 * dir} -7 ${-7 * dir} -6`, C.woodD, 2.2); s.circ(hx + 2 * dir, y - 16, 1.2, INK, NO);
}
export function details(s) {
  // ---- rechter Fuss: Leiter, Holzgeruest mit Pilgern am Knoechelband, schlafende Katze ----
  s.line('M486 116L482 156M548 116L558 170', INK, 5); s.line('M486 116L482 156M548 116L558 170', C.wood, 2.4);
  s.rect(476, 110, 82, 8, 2, C.wood, { stroke: INK, sw: 2.2 }); s.line('M492 111v6M510 111v6M528 111v6M544 111v6', C.woodD, 1.6);
  s.line('M478 110v-15M556 110v-15M478 97Q517 108 556 97', INK, 1.8);
  for (const [x, c] of [[488, C.red], [497, C.gold], [538, '#3f78a8'], [547, C.red]]) s.path(`M${x - 4} ${99 + (x % 3)}h8l-4 8Z`, c, { sw: 1.2 });
  O.reisender(s, 508, 110, '#3f78a8'); O.reisender(s, 526, 110, C.tent); s.line('M530 102l9 -7', INK, 2); s.circ(540, 94, 2.6, C.mD, { stroke: INK, sw: 1.2 });
  O.leiter(s, 560, 282, 546, 118); O.reisender(s, 555, 228, C.tent);
  moos(s, 402, 237, 24); moos(s, 520, 281, 22); katze(s, 506, 226); vogelSitz(s, 414, 108, -1); vogelSitz(s, 430, 109);
  for (const x of [418, 452]) laterne(s, x, 163);
  // ---- linker Fuss: Treppe auf die Sandale, Ranke am Bein, Nest zwischen den Zehen ----
  ranke(s, [[-8, 186], [10, 154], [-2, 122], [18, 92], [6, 62], [24, 32], [16, 8]]);
  for (let i = 0; i < 6; i++) { const x = -48 + i * 7, y = 286 - i * 8; s.rect(x, y - 6, 22, 7, 1.5, i % 2 ? C.wood : '#c88a4c', { stroke: INK, sw: 1.8 }); }
  s.line('M-44 272L-6 230', INK, 2); s.line('M-44 272v10M-25 251v12M-6 230v14', INK, 2);
  O.reisender(s, -20, 259, C.tent); O.reisender(s, 0, 240, '#3f78a8');
  moos(s, 134, 242, 24); moos(s, 30, 281, 26); nest(s, 76, 224); vogelSitz(s, 96, 222, -1); vogelSitz(s, 122, 108);
  for (const x of [46, 98]) laterne(s, x, 164);
  // Opferschaelchen auf den Sohlenraendern
  for (const x of [52, 70, 88, 452, 472]) schale(s, x, 281);
  for (const [x, y, c] of [[110, 284, '#8f70b0'], [119, 281, '#f6f0d2'], [420, 284, '#d9624c'], [431, 282, '#f6f0d2'], [500, 284, '#8f70b0'], [32, 284, '#d9624c']]) blume(s, x, y, c);
}
