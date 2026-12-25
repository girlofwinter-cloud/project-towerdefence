import { C, S, f1, blob, rng } from './lib.mjs';
import { INK, N, flat, funke, wurf } from './teile.mjs';
import { dreh } from './dreh.mjs';
import { sternrune } from './runen.mjs';
export const GODC = { anemor: '#7fd6ae', pyrrheus: '#ff8a48', chionea: '#bfeaff', selandra: '#c9a8f0', brontar: '#ffd23f', orogas: '#9aae6a' };
export const GODD = { anemor: '#3f8f72', pyrrheus: '#b8502c', chionea: '#5f94b8', selandra: '#76569e', brontar: '#b98a14', orogas: '#647d48' };
// Zeichen der Goetter, Mitte (0,0), etwa 14 px
export function sigil(s, g, x, y, k = 1, col = '#fffaf0', w = 2) {
  const P = (a, b) => `${f1(x + a * k)} ${f1(y + b * k)}`;
  if (g === 'anemor') s.line(`M${P(-6, 2)}Q${P(3, 3)} ${P(4, -2)}Q${P(3, -7)} ${P(-1, -4)}M${P(-5, -2)}L${P(-2, -2)}M${P(-6, 6)}Q${P(5, 7)} ${P(6, 2)}`, col, w);
  if (g === 'pyrrheus') s.path(`M${P(0, -7)}Q${P(8, 0)} ${P(4, 5)}Q${P(0, 9)} ${P(-4, 5)}Q${P(-7, 0)} ${P(-2, -2)}Q${P(-1, 1)} ${P(0, -7)}Z`, col, { stroke: INK, sw: 1.2 });
  if (g === 'chionea') for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3 + Math.PI / 2; s.line(`M${P(-Math.cos(a) * 7, -Math.sin(a) * 7)}L${P(Math.cos(a) * 7, Math.sin(a) * 7)}`, col, w); }
  if (g === 'selandra') s.path(`M${P(3, -7)}Q${P(-9, -5)} ${P(-5, 3)}Q${P(-1, 9)} ${P(7, 4)}Q${P(-2, 3)} ${P(-1, -1)}Q${P(-1, -5)} ${P(3, -7)}Z`, col, { stroke: INK, sw: 1.2 });
  if (g === 'brontar') s.path(`M${P(2, -8)}L${P(-5, 1)}L${P(0, 1)}L${P(-3, 8)}L${P(6, -2)}L${P(1, -2)}Z`, col, { stroke: INK, sw: 1.2 });
  if (g === 'orogas') s.line(`M${P(-7, 5)}L${P(-2, -4)}L${P(1, 0)}L${P(3, -6)}L${P(7, 5)}M${P(-7, 5)}H${P(7, 5).split(' ')[0]}`, col, w);
}
// Feuerschale (Flamme ist Figur): Ursprung = Schalenrand
export function schale(s, x, y, k = 1) {
  for (const [r, o] of [[30, 0.12], [20, 0.18], [12, 0.26]]) s.circ(x, y - 8 * k, r * k, '#ffc76a', { ...N, op: o });
  s.path(`M${x - 15 * k} ${y}Q${x - 12 * k} ${y + 13 * k} ${x} ${y + 13 * k}Q${x + 12 * k} ${y + 13 * k} ${x + 15 * k} ${y}Z`, C.gold, { sw: 2.2 });
  flat(s, `M${x + 4 * k} ${y + 2 * k}H${x + 12 * k}Q${x + 9 * k} ${y + 10 * k} ${x + 3 * k} ${y + 11 * k}Z`, C.goldD);
  s.ell(x, y, 16 * k, 4 * k, '#8a4a2a', { stroke: INK, sw: 2 });
}
const ARM = (s, x, y0, y1, col) => { for (const q of [0, 34]) { s.path(`M${x + q} ${y0}H${x + q + 8}V${y1}H${x + q}Z`, C.cr, { sw: 2.2 }); flat(s, `M${x + q + 5} ${y0 + 1}H${x + q + 7}V${y1 - 1}H${x + q + 5}Z`, C.crD); s.circ(x + q + 4, y0, 4.6, col, { stroke: INK, sw: 1.8 }); } };
// Stuhl: (x,y) = linke obere Ecke der Kachel. Sitzflaeche liegt IN der Kachel.
export function sessel(s, g, x, y) {
  const c = GODC[g], d = GODD[g], oben = y < 300, gross = g === 'orogas';
  if (oben) {
    // Lehne hinter dem Sitz, je Gott eine eigene Silhouette (von vorn gesehen)
    wurf(s, x + 20, y + 36, 40, 26, 0.3);
    if (g === 'anemor') { // zwei eingerollte Windschwingen
      s.path(`M${x + 5} ${y + 16}V${y - 14}Q${x - 6} ${y - 22} ${x - 2} ${y - 30}Q${x + 6} ${y - 36} ${x + 11} ${y - 27}Q${x + 14} ${y - 18} ${x + 20} ${y - 18}Q${x + 26} ${y - 18} ${x + 29} ${y - 27}Q${x + 34} ${y - 36} ${x + 42} ${y - 30}Q${x + 46} ${y - 22} ${x + 35} ${y - 14}V${y + 16}Z`, C.cr, { sw: 2.8 });
      for (const q of [-1, 1]) s.line(`M${x + 20 + q * 9} ${y - 22}q${q * 4} -9 ${q * 10} -5q${q * 3} 4 ${-q * 3} 5`, d, 2.2);
    } else if (g === 'pyrrheus') { // Flammenkrone
      s.path(`M${x + 4} ${y + 16}V${y - 16}Q${x + 1} ${y - 30} ${x + 9} ${y - 34}Q${x + 8} ${y - 24} ${x + 14} ${y - 20}Q${x + 11} ${y - 34} ${x + 22} ${y - 46}Q${x + 22} ${y - 30} ${x + 28} ${y - 22}Q${x + 33} ${y - 26} ${x + 31} ${y - 35}Q${x + 40} ${y - 28} ${x + 36} ${y - 16}V${y + 16}Z`, C.cr, { sw: 2.8 });
      s.line(`M${x + 9} ${y - 14}Q${x + 7} ${y - 24} ${x + 10} ${y - 28}M${x + 19} ${y - 24}Q${x + 17} ${y - 32} ${x + 21} ${y - 39}`, '#ff8a48', 2.4);
    } else { // drei Eiskristalle
      s.path(`M${x + 4} ${y + 16}V${y - 18}L${x + 9} ${y - 32}L${x + 13} ${y - 19}L${x + 15} ${y - 36}L${x + 20} ${y - 46}L${x + 25} ${y - 36}L${x + 27} ${y - 19}L${x + 31} ${y - 32}L${x + 36} ${y - 18}V${y + 16}Z`, C.cr, { sw: 2.8, join: 'miter' });
      flat(s, `M${x + 16} ${y - 34}L${x + 20} ${y - 42}L${x + 20} ${y - 20}Z`, '#bfeaff'); flat(s, `M${x + 7} ${y - 19}L${x + 9} ${y - 28}V${y - 18}Z`, '#bfeaff'); flat(s, `M${x + 31} ${y - 28}L${x + 33} ${y - 19}L${x + 31} ${y - 18}Z`, '#bfeaff');
    }
    s.path(`M${x + 9} ${y + 14}V${y - 12}Q${x + 20} ${y - 18} ${x + 31} ${y - 12}V${y + 14}Z`, d, { sw: 1.8 });
    s.circ(x + 20, y - 4, 10, c, { stroke: INK, sw: 2 }); sigil(s, g, x + 20, y - 4, 1, g === 'chionea' ? '#2f5f80' : '#fffaf0', 2);
    // Sitz
    s.path(`M${x + 2} ${y + 12}H${x + 38}L${x + 39} ${y + 29}H${x + 1}Z`, C.crL, { sw: 2.6 });
    s.path(`M${x + 1} ${y + 29}H${x + 39}L${x + 38} ${y + 39}H${x + 2}Z`, C.crD, { sw: 2.6 });
    s.ell(x + 20, y + 21, 14, 6.6, c, { stroke: INK, sw: 2 }); flat(s, `M${x + 9} ${y + 20}Q${x + 14} ${y + 16} ${x + 22} ${y + 16}Q${x + 14} ${y + 19} ${x + 11} ${y + 23}Z`, '#fffaf0', 0.75);
    ARM(s, x - 1, y + 14, y + 37, C.gold);
    return;
  }
  // untere Reihe: Sitz oben in der Kachel, Lehne davor (man sieht den Stuhlruecken)
  const ex = gross ? 8 : 0, h = gross ? 66 : 50;
  wurf(s, x + 20, y + h, 40 + ex * 2, 22, 0.3);
  s.path(`M${x + 2 - ex} ${y + 4}H${x + 38 + ex}L${x + 39 + ex} ${y + 27}H${x + 1 - ex}Z`, C.crL, { sw: 2.6 });
  s.ell(x + 20, y + 15, 14 + ex * 0.6, 7.4, gross ? '#b9a89a' : c, { stroke: INK, sw: 2 });
  if (!gross) flat(s, `M${x + 9} ${y + 14}Q${x + 14} ${y + 10} ${x + 22} ${y + 9.5}Q${x + 14} ${y + 13} ${x + 11} ${y + 17}Z`, '#fffaf0', 0.75);
  else { flat(s, `M${x + 10} ${y + 16}Q${x + 20} ${y + 9} ${x + 32} ${y + 14}Q${x + 22} ${y + 19} ${x + 10} ${y + 16}Z`, '#d9ccbd'); }
  const t = y + 25;
  let top;
  if (g === 'selandra') top = `M${x + 5} ${y + h}V${t}Q${x + 1} ${t - 8} ${x + 4} ${t - 13}Q${x + 7} ${t - 2} ${x + 20} ${t - 1}Q${x + 33} ${t - 2} ${x + 36} ${t - 13}Q${x + 39} ${t - 8} ${x + 35} ${t}V${y + h}Z`;
  else if (g === 'brontar') top = `M${x + 5} ${y + h}V${t}L${x + 2} ${t - 9}L${x + 12} ${t - 2}L${x + 16} ${t - 8}L${x + 21} ${t - 2}L${x + 27} ${t - 9}L${x + 29} ${t - 2}L${x + 38} ${t - 9}L${x + 35} ${t}V${y + h}Z`;
  else top = `M${x - 5} ${y + h}V${t + 6}L${x - 7} ${t - 2}L${x + 4} ${t + 2}L${x + 12} ${t - 5}L${x + 20} ${t - 11}L${x + 27} ${t - 4}L${x + 34} ${t - 8}L${x + 47} ${t}L${x + 45} ${t + 8}V${y + h}Z`;
  s.path(top, C.cr, { sw: gross ? 3.2 : 2.8 });
  flat(s, `M${x + (gross ? 36 : 28)} ${t + 4}H${x + 34 + ex}V${y + h - 2}H${x + (gross ? 36 : 28)}Z`, C.crD);
  s.line(`M${x + 8 - ex} ${t + 6}V${y + h - 6}`, C.crL, 2.6);
  const my = y + (gross ? 45 : 37);
  if (gross) { // Sternrune wie in Orogas klopft, verstaubt
    s.circ(x + 20, my, 13, C.pet, { stroke: INK, sw: 2.4 }); s.circ(x + 20, my, 10, null, { stroke: C.gold, sw: 1.8 }); sternrune(s, x + 20, my, 0.52);
    s.line(`M${x - 1} ${t + 10}l8 12l-4 12M${x + 42} ${t + 16}l-7 8l3 10`, C.crS, 1.6);
    for (const [a, b, r] of [[-3, h - 4, 4.6], [3, h - 2, 3.6], [42, h - 3, 4.2], [44, 30, 3], [-6, 34, 3]]) s.circ(x + a, y + b, r, '#8fa67e', N);
    // Spinnweben zwischen Sitz und Armlehne
    for (const q of [-1, 1]) { const ax = x + 20 + q * 27, ay = y + 3; for (const [dx, dy] of [[-q * 15, 2], [-q * 12, 10], [-q * 4, 15]]) s.line(`M${ax} ${ay}l${dx} ${dy}`, '#fffaf0', 0.9, { op: 0.85 }); s.line(`M${ax - q * 9} ${ay + 1}q${q * 1} 6 ${q * 7} 8`, '#fffaf0', 0.9, { op: 0.85 }); }
  } else {
    s.circ(x + 20, my, 8.6, c, { stroke: INK, sw: 2 }); sigil(s, g, x + 20, my, 0.82, '#fffaf0', 2);
    s.line(`M${x + 9} ${y + h - 5}H${x + 31}`, d, 3);
  }
  for (const q of [-1, 1]) { const ax = x + 20 + q * (17 + ex); s.path(`M${ax - 4} ${y + 6}H${ax + 4}V${y + 34}H${ax - 4}Z`, C.cr, { sw: 2.2 }); s.circ(ax, y + 6, 4.6, gross ? '#b9a89a' : C.gold, { stroke: INK, sw: 1.8 }); }
}
