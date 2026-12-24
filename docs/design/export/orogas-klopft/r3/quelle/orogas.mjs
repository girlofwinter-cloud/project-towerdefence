// Orogas nach dem Portraet (orogas-gemuetlich.png), ruhig, uralt, guetig. Ursprung: Gesichtsmitte.
import { C, smooth, blob, rng, rr, f1 } from './lib.mjs';
import { flat, INK, N } from './teile.mjs';
export const O = { haut: '#c4ae9d', hautL: '#d9c6b4', hautD: '#9c8478', bart: '#bcab9d', bartL: '#d8cabb', bartD: '#8a7469', moos: '#8c9e4c', moosL: '#b0bd66', gewand: '#67743d', gewandD: '#4f5c31', gold: '#f2c14e', iris: '#718a3a' };
const moos = (s, x, y, w, h, seed) => { const r = rng(seed); s.path(blob(x, y, w, h, 9, 0.34, r), O.moos, { stroke: '#56632c', sw: 1.2 }); for (let i = 0; i < 4; i++) s.circ(x + rr(r, -w, w) * 0.6, y - rr(r, 0, h) * 0.5, rr(r, 1.2, 2.2), O.moosL, N); };
// halb gesenktes Auge: schweres Lid, ein ruhiger Spalt Gruen
export function auge(s, x, y, k = 1, zu = false, side = 1) {
  const w = 11 * k;
  s.path(`M${f1(x - w)} ${y}Q${x} ${f1(y - 7 * k)} ${f1(x + w)} ${y}Q${x} ${f1(y + 7 * k)} ${f1(x - w)} ${y}Z`, zu ? O.hautL : C.cr, { sw: 1.8 });
  if (!zu) { s.circ(x, y + 1.4 * k, 3.6 * k, O.iris, { stroke: INK, sw: 1.1 }); s.circ(x, y + 1.4 * k, 1.6 * k, INK, N); s.circ(x - 1.4 * k, y + 0.2 * k, 1 * k, C.crL, N); }
  s.path(`M${f1(x - w - 1)} ${y}Q${x} ${f1(y - 10 * k)} ${f1(x + w + 1)} ${y}Q${x} ${f1(y + (zu ? 3 : -0.5) * k)} ${f1(x - w - 1)} ${y}Z`, O.hautL, { sw: 1.8 });
  s.line(`M${f1(x - w)} ${f1(y + 7 * k)}q${f1(w)} ${f1(3 * k)} ${f1(2 * w)} ${f1(-1 * k)}`, O.hautD, 1.3);
  // Braue: lang, moosig, haengt weich nach aussen
  s.path(`M${f1(x - side * w * 0.9)} ${f1(y - 11 * k)}Q${x} ${f1(y - 17 * k)} ${f1(x + side * w * 1.2)} ${f1(y - 11 * k)}Q${f1(x + side * w * 1.6)} ${f1(y - 7 * k)} ${f1(x + side * w * 1.7)} ${f1(y - 2 * k)}Q${f1(x + side * w * 0.8)} ${f1(y - 10 * k)} ${f1(x - side * w * 0.9)} ${f1(y - 8 * k)}Z`, O.bartL, { sw: 1.6 });
  s.line(`M${f1(x - side * w * 0.3)} ${f1(y - 13 * k)}q${f1(side * w * 0.6)} ${f1(-2 * k)} ${f1(side * w)} ${f1(k)}`, O.moos, 2.6);
}
// Steinlocke mit eingerollter Linie (wie im Portraet)
export function locke(s, x, y, rad, dir, seed, col = O.bart) {
  s.path(blob(x, y, rad, rad * 1.05, 9, 0.08, rng(seed)), col, { stroke: '#4a372e', sw: 1.7 });
  s.line(`M${f1(x - dir * rad * 0.62)} ${f1(y + rad * 0.2)}C${f1(x - dir * rad * 0.5)} ${f1(y - rad * 0.8)} ${f1(x + dir * rad * 0.7)} ${f1(y - rad * 0.65)} ${f1(x + dir * rad * 0.5)} ${f1(y + rad * 0.1)}C${f1(x + dir * rad * 0.3)} ${f1(y + rad * 0.6)} ${f1(x - dir * rad * 0.2)} ${f1(y + rad * 0.3)} ${f1(x)} ${f1(y)}`, O.bartD, 1.5);
  s.line(`M${f1(x - rad * 0.55)} ${f1(y - rad * 0.5)}q${f1(rad * 0.45)} ${f1(-rad * 0.34)} ${f1(rad * 0.9)} ${f1(-rad * 0.08)}`, O.bartL, 2);
}
export function finger(s, x, y, len, h = 14) {
  s.path(`M${x - 6} ${y - h / 2}Q${x + len * 0.45} ${y - h / 2 - 3} ${x + len - 5} ${y - h / 2}Q${x + len + 4} ${y} ${x + len - 5} ${y + h / 2}Q${x + len * 0.45} ${y + h / 2 + 2} ${x - 6} ${y + h / 2}Z`, O.haut, { sw: 2.2 });
  flat(s, `M${x - 4} ${y - h / 2 + 2}Q${x + len * 0.45} ${y - h / 2 - 1} ${x + len - 6} ${y - h / 2 + 2}Q${x + len * 0.45} ${y - 2} ${x - 4} ${y - 2}Z`, O.hautL);
  s.line(`M${x + len * 0.34} ${y - h / 2 + 1}q3 ${h / 2} 0 ${h - 2}M${x + len * 0.68} ${y - h / 2 + 1}q3 ${h / 2} 0 ${h - 2}`, O.hautD, 1.3);
}
// ganzes Bild im offenen Tor, gezeichnet fuer Oeffnung x 794..922, y 102..296
export function gesicht(s) {
  const X = 858, Y = 168;
  // Gewand
  s.path(`M795 296V252Q806 226 832 220L886 220Q912 228 921 254V296Z`, O.haut, { sw: 2.6 });
  s.path(`M795 296V254Q804 234 828 224Q846 262 880 268Q902 262 914 244Q921 250 921 262V296Z`, O.gewand, { sw: 2.4 });
  s.path(`M836 296Q846 268 870 266Q896 272 900 296Z`, C.cr, { sw: 2 });
  s.line('M828 227Q846 264 880 269Q902 264 913 246', O.gold, 3.4);
  moos(s, 810, 240, 14, 9, 3); moos(s, 908, 238, 11, 8, 4);
  // Haar hinten
  [[X - 34, Y - 24, 15, -1], [X + 34, Y - 24, 15, 1], [X - 45, Y - 2, 14, -1], [X + 45, Y - 2, 14, 1], [X - 50, Y + 22, 13, -1], [X + 48, Y + 22, 13, 1], [X - 45, Y + 44, 12, -1], [X - 16, Y - 40, 15, -1], [X + 16, Y - 40, 15, 1]].forEach(([x, y, r, d], i) => locke(s, x, y, r, d, 40 + i, '#ad9a8d'));
  // Gesicht
  s.path(`M${X - 33} ${Y - 6}Q${X - 34} ${Y - 40} ${X} ${Y - 41}Q${X + 34} ${Y - 40} ${X + 33} ${Y - 6}Q${X + 36} ${Y + 30} ${X + 16} ${Y + 44}H${X - 16}Q${X - 36} ${Y + 30} ${X - 33} ${Y - 6}Z`, O.haut, { sw: 2.6 });
  flat(s, `M${X - 29} ${Y - 12}Q${X - 28} ${Y - 37} ${X - 2} ${Y - 38}Q${X + 14} ${Y - 36} ${X + 20} ${Y - 30}Q${X - 8} ${Y - 30} ${X - 18} ${Y - 16}Q${X - 24} ${Y + 2} ${X - 28} ${Y + 20}Q${X - 34} ${Y + 2} ${X - 29} ${Y - 12}Z`, O.hautL);
  s.line(`M${X - 14} ${Y - 25}q14 -4 28 0M${X - 10} ${Y - 20}q10 -3 20 0M${X + 22} ${Y - 30}l4 8l-2 6`, O.hautD, 1.3);
  auge(s, X - 15, Y, 1, false, -1); auge(s, X + 15, Y, 1, false, 1);
  // Nase
  s.path(`M${X - 4} ${Y - 6}Q${X - 5} ${Y + 8} ${X - 11} ${Y + 17}Q${X - 12} ${Y + 26} ${X} ${Y + 26}Q${X + 12} ${Y + 26} ${X + 11} ${Y + 17}Q${X + 5} ${Y + 8} ${X + 4} ${Y - 6}`, O.hautL, { sw: 2 });
  flat(s, `M${X + 2} ${Y}Q${X + 5} ${Y + 10} ${X + 9} ${Y + 18}Q${X + 8} ${Y + 23} ${X + 1} ${Y + 24}Q${X + 7} ${Y + 16} ${X + 2} ${Y}Z`, O.haut);
  // Bart: lange Lockenkaskade
  s.path(`M${X - 34} ${Y + 22}Q${X - 48} ${Y + 60} ${X - 30} ${Y + 82}Q${X - 30} ${Y + 108} ${X - 6} ${Y + 110}Q${X + 4} ${Y + 126} ${X + 18} ${Y + 106}Q${X + 42} ${Y + 98} ${X + 34} ${Y + 76}Q${X + 50} ${Y + 54} ${X + 34} ${Y + 20}Q${X} ${Y + 40} ${X - 34} ${Y + 22}Z`, O.bart, { sw: 2.6 });
  [[X - 26, Y + 52, 11, -1], [X + 26, Y + 52, 11, 1], [X - 9, Y + 60, 12, -1], [X + 11, Y + 62, 12, 1], [X - 21, Y + 76, 11, -1], [X + 22, Y + 78, 11, 1], [X, Y + 84, 12, 1], [X - 9, Y + 100, 10, -1], [X + 10, Y + 100, 9, 1]].forEach(([x, y, r, d], i) => locke(s, x, y, r, d, 80 + i));
  moos(s, X - 4, Y + 90, 13, 7, 8); moos(s, X + 30, Y + 66, 8, 5, 9); moos(s, X - 30, Y + 42, 8, 5, 10);
  // Schnurrbart mit eingerollten Enden, darunter ein stilles Laecheln
  s.line(`M${X - 9} ${Y + 40}Q${X} ${Y + 45} ${X + 9} ${Y + 40}`, '#5a3a30', 2.4);
  for (const k of [-1, 1]) { s.path(`M${X} ${Y + 27}Q${X + k * 15} ${Y + 22} ${X + k * 25} ${Y + 34}Q${X + k * 33} ${Y + 42} ${X + k * 42} ${Y + 32}Q${X + k * 46} ${Y + 24} ${X + k * 39} ${Y + 23}Q${X + k * 52} ${Y + 26} ${X + k * 46} ${Y + 41}Q${X + k * 33} ${Y + 55} ${X + k * 18} ${Y + 41}Q${X + k * 9} ${Y + 37} ${X} ${Y + 37}Z`, O.bartL, { sw: 2.2 }); s.line(`M${X + k * 4} ${Y + 31}Q${X + k * 18} ${Y + 32} ${X + k * 30} ${Y + 44}`, O.bartD, 1.4); }
  // Stirnband, Laub und Blueten
  s.path(`M${X - 34} ${Y - 25}Q${X} ${Y - 42} ${X + 34} ${Y - 25}L${X + 33} ${Y - 34}Q${X} ${Y - 53} ${X - 33} ${Y - 34}Z`, O.gold, { sw: 2.2 });
  for (let i = -3; i <= 3; i++) s.circ(X + i * 8.4, Y - 38.6 + i * i * 0.92, 1.7, '#a8761f', N);
  for (let i = 0; i < 12; i++) { const k = i < 6 ? -1 : 1, j = i % 6, x = X + k * (8 + j * 6.4), y = Y - 49 + j * j * 0.8; s.path(`M${f1(x)} ${f1(y)}q${k * 2} -11 ${k * 12} -11q0 10 ${-k * 12} 11Z`, j % 2 ? O.moosL : O.moos, { sw: 1.4 }); }
  for (const [x, y] of [[X - 27, Y - 46], [X - 36, Y - 33], [X + 33, Y - 40]]) { for (let k = 0; k < 5; k++) s.circ(x + Math.cos(k * 1.257) * 3.6, y + Math.sin(k * 1.257) * 3.6, 2.9, C.crL, { stroke: INK, sw: 1 }); s.circ(x, y, 2.1, O.gold, N); }
  // Spange
  s.circ(808, 252, 9, O.gold, { stroke: INK, sw: 2.2 }); s.line('M805 257Q808 250 812 246M807 252l-3 -3M809 250l4 1', '#8a5a1e', 1.4);
  // Stab mit Spirale, ruhig in der Hand
  s.line('M912 298Q906 240 908 176', INK, 11); s.line('M912 298Q906 240 908 176', '#b39c8c', 6.6);
  s.line('M908 178C892 176 890 150 908 148C924 148 926 168 912 171C903 171 903 159 912 159', INK, 10); s.line('M908 178C892 176 890 150 908 148C924 148 926 168 912 171C903 171 903 159 912 159', '#b39c8c', 6);
  s.line('M914 280Q900 264 912 246Q920 232 904 220', O.moos, 2.4); for (const [x, y] of [[903, 262], [916, 236], [902, 218]]) s.path(`M${x} ${y}q4 -8 11 -6q-3 8 -11 6Z`, O.moosL, { sw: 1.1 });
  moos(s, 906, 151, 9, 4, 12);
  for (const [y, l] of [[238, 17], [252, 19], [266, 17]]) { const loc = []; s.path(`M${920} ${y - 6}H${906 - 2}Q${903 - l * 0.2} ${y} ${906 - 2} ${y + 6}H920Z`, O.haut, { sw: 2 }); }
  // eine Hand am Rahmen: er lehnt sich freundlich heraus
  [[250, 26], [264, 30], [278, 27]].forEach(([y, l]) => finger(s, 796, y, l, 13));
}
