import { C, rng, f1, blob, rr } from './lib.mjs';
import { flat, INK, N } from './teile.mjs';
import { O, auge, locke } from './orogas-r3.mjs';
const moos = (s, x, y, w, h, seed) => { const r = rng(seed); s.path(blob(x, y, w, h, 9, 0.34, r), O.moos, { stroke: '#56632c', sw: 1.2 }); for (let i = 0; i < 4; i++) s.circ(x + rr(r, -w, w) * 0.6, y - rr(r, 0, h) * 0.5, rr(r, 1.2, 2.2), O.moosL, N); };
export function orogasBueste(s) {
  const X = 858, Y = 168;
  // breite Steinschultern, Toga, Moos: Unterkoerper liegt hinter der Tafel
  s.path('M786 320V268Q774 226 806 208Q830 196 858 204Q886 196 910 208Q942 226 930 268V320Z', O.haut, { sw: 2.8 });
  flat(s, 'M906 210Q938 228 928 268V318H904Q920 262 906 210Z', O.hautD, 0.6);
  for (const d of ['M794 250q14 -8 22 4M800 276q12 -4 18 8', 'M922 250q-12 -8 -22 2M914 278q-10 -2 -16 8']) s.line(d, O.hautD, 2);
  s.path('M798 320V258Q804 236 828 222Q846 262 882 270Q904 262 916 244Q926 262 924 320Z', O.gewand, { sw: 2.6 });
  s.path('M834 320Q842 270 870 266Q896 274 902 320Z', C.cr, { sw: 2.2 });
  for (const d of ['M852 320q2 -28 14 -46', 'M874 320q0 -24 6 -44', 'M820 320q-4 -36 4 -74']) s.line(d, O.gewandD, 2.2);
  s.line('M828 224Q846 264 882 271Q904 264 916 246', O.gold, 4.6);
  s.line('M834 318Q842 272 870 267Q894 274 901 318', O.gold, 3);
  moos(s, 798, 214, 20, 12, 3); moos(s, 918, 212, 17, 11, 4); moos(s, 790, 244, 9, 6, 14);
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
  // Stab mit Spirale in der Hand
  s.line('M930 310Q920 240 924 150', INK, 11); s.line('M930 310Q920 240 924 150', '#b39c8c', 6.6);
  s.line('M924 152C908 150 906 124 924 122C940 122 942 142 928 145C919 145 919 133 928 133', INK, 10); s.line('M924 152C908 150 906 124 924 122C940 122 942 142 928 145C919 145 919 133 928 133', '#b39c8c', 6);
  s.line('M930 270Q916 252 928 232Q936 218 920 202', O.moos, 2.4); for (const [x, y] of [[919, 250], [932, 222], [918, 196]]) s.path(`M${x} ${y}q4 -8 11 -6q-3 8 -11 6Z`, O.moosL, { sw: 1.1 });
  moos(s, 922, 125, 9, 4, 12);
  // Spange mit Olivenzweig
  s.circ(806, 248, 12, O.gold, { stroke: INK, sw: 2.2 }); s.line('M802 255Q806 246 812 241M804 249l-5 -3M807 246l-3 -5M809 250l5 0M812 244l4 -2', '#8a5a1e', 1.6);
  // Faust um den Stab
  s.path('M912 232Q924 224 938 232Q942 248 936 262Q924 268 914 260Q906 246 912 232Z', O.haut, { sw: 2.4 });
  for (const y of [238, 247, 256]) s.line(`M914 ${y}q10 -3 22 1`, O.hautD, 1.6);
}
// Haende auf der Tafelkante (Rahmen-px, Mitte 0,0 = Handgelenk an der Kante)
export function hand(s, x, y, q, k = 1) {
  const P = (a, b) => `${f1(x + q * a * k)} ${f1(y + b * k)}`;
  s.path(`M${P(-22, -16)}Q${P(0, -24)} ${P(18, -14)}Q${P(30, -4)} ${P(28, 10)}Q${P(27, 20)} ${P(20, 17)}Q${P(19, 24)} ${P(9, 21)}Q${P(7, 27)} ${P(-3, 22)}Q${P(-7, 26)} ${P(-14, 19)}Q${P(-28, 14)} ${P(-26, -2)}Z`, O.haut, { sw: 2.8 });
  flat(s, `M${P(-20, -13)}Q${P(0, -21)} ${P(16, -12)}Q${P(0, -12)} ${P(-18, -2)}Z`, O.hautL);
  for (const [a, b] of [[20, 4], [9, 7], [-3, 8]]) s.line(`M${P(a, b)}Q${P(a + 1, b + 7)} ${P(a, b + 13)}`, O.hautD, 1.8);
  s.path(`M${P(-27, -12)}Q${P(-4, -27)} ${P(21, -16)}L${P(18, -8)}Q${P(-3, -17)} ${P(-24, -4)}Z`, O.gold, { sw: 2.2 });
  moos(s, x - q * 6 * k, y - 4 * k, 8 * k, 5 * k, 21 + q);
}
