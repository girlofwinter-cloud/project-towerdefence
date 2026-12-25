// Volk der Wolkenhirten (Götterberg): ein Baukasten für alle drei Karten. Tracht: hohe runde Fellmütze mit farbigem Band,
// wehender Schal (eigener Akteur), Gewänder Flieder/Gold/Weiß, Akzente Korallrot und Himmelblau.
// Alle Teile um den Fußpunkt (0,0) bzw. Aufhängepunkt, Rahmen-px. Menschen rund 22 px hoch.
import { S, C, INK, flat, ln, f1 } from './lib.mjs';
export const F = {};
export const W = { viol: '#7a3fb0', gold: '#eca81c', goldL: '#ffd85a', white: '#fff7ec', korall: '#e8455c', himmel: '#2790d4', fur: '#fff3dc', furD: '#8a5a3c', skin: '#e2a478' };
const fig = (n, fn) => { const s = new S(); fn(s); F[n] = s.toString(); };
const sw = 1.5;
const schatten = (s, rx = 7) => s.ell(2, 0, rx, rx * .34, C.shade, { op: .34 });
const muetze = (s, x, y, band) => { // Erkennungszeichen: hohe runde Fellmütze
  s.path(`M${x - 4.8} ${y}C${x - 6} ${y - 6} ${x - 4.4} ${y - 10.4} ${x} ${y - 10.4}C${x + 4.4} ${y - 10.4} ${x + 6} ${y - 6} ${x + 4.8} ${y}Z`, W.fur, { stroke: INK, sw });
  ln(s, `M${x - 4.6} ${y - 1.4}H${x + 4.6}`, band, 2.8);
  ln(s, `M${x - 2.6} ${y - 7.6}l1 -1M${x + 1.2} ${y - 8}l1 -1M${x - .4} ${y - 5.4}l1 -1`, W.furD, 1);
};
const kopf = (s, y, offen) => { s.circ(0, y, 3.9, W.skin, { stroke: INK, sw });
  if (offen) { s.circ(-1.4, y - .2, 1, INK); s.circ(1.6, y - .2, 1, INK); s.ell(.1, y + 2.1, 1.1, 1.3, '#4a1c20'); } else { s.circ(-1.3, y + .1, .65, INK); s.circ(1.5, y + .1, .65, INK); } };
function mensch(s, { robe, saum = W.gold, band, arm = 'ruhe', k = 1, y0 = 0, beine = false, offen = false, hutHoch = 0 }) {
  const X = (v) => f1(v * k), Y = (v) => f1(y0 + v * k);
  if (beine) ln(s, `M${X(-2.4)} ${Y(-4)}L${X(-3.2)} ${Y(0)}M${X(2.4)} ${Y(-4)}L${X(3.2)} ${Y(0)}`, INK, 2.8);
  const bot = beine ? -3 : -.4;
  const aermel = (d, hx, hy) => { ln(s, `M${X(3.4 * d)} ${Y(-10)}L${X(hx)} ${Y(hy)}`, INK, 4.4 * k); ln(s, `M${X(3.4 * d)} ${Y(-10)}L${X(hx)} ${Y(hy)}`, robe, 2.2 * k); s.circ(hx * k, y0 + hy * k, 1.4 * k, W.skin, { stroke: INK, sw: .9 }); };
  if (arm === 'hoch') { aermel(-1, -8.6, -17); aermel(1, 8.6, -17); }
  if (arm === 'schreck') { aermel(-1, -10.4, -14); aermel(1, 10.4, -14); }
  s.path(`M${X(-6.2)} ${Y(bot)}L${X(-4.2)} ${Y(-10.4)}Q${X(0)} ${Y(-13.6)} ${X(4.2)} ${Y(-10.4)}L${X(6.2)} ${Y(bot)}Q${X(0)} ${Y(bot + 2)} ${X(-6.2)} ${Y(bot)}Z`, robe, { stroke: INK, sw: 1.7 });
  flat(s, `M${X(1.6)} ${Y(-11.4)}L${X(4.2)} ${Y(-10)}L${X(5.6)} ${Y(bot - .4)}L${X(2.2)} ${Y(bot)}Z`, C.shade, .26);
  ln(s, `M${X(-5.4)} ${Y(bot - 1.6)}Q${X(0)} ${Y(bot + .2)} ${X(5.4)} ${Y(bot - 1.6)}`, saum, 1.8 * k);
  if (arm === 'vor') aermel(1, 8.8, -8);
  kopf(s, y0 - 14.6 * k, offen);
  muetze(s, 0, y0 - 16.6 * k - hutHoch, band);
  ln(s, `M${X(-4)} ${Y(-11)}Q${X(0)} ${Y(-9.4)} ${X(4)} ${Y(-11)}`, band, 2.8 * k);
}
export const TRACHT = { flieder: [W.viol, W.gold, W.korall], gold: [W.gold, W.white, W.himmel], weiss: [W.white, W.viol, W.korall] };
export const TN = Object.keys(TRACHT);
const stab = (s, x, y0, y1, col = C.wood) => { ln(s, `M${x} ${y0}L${x} ${y1}`, INK, 3.4); ln(s, `M${x} ${y0}L${x} ${y1}`, col, 1.4); };
for (const [n, [robe, saum, band]] of Object.entries(TRACHT)) {
  const o = { robe, saum, band };
  fig('steht-' + n, (s) => { schatten(s); mensch(s, o); });
  fig('sitzt-' + n, (s) => { schatten(s, 8); mensch(s, { ...o, k: .9, y0: 1 }); });
  fig('jubelt-' + n, (s) => { schatten(s); mensch(s, { ...o, arm: 'hoch' }); });
  fig('schreck-' + n, (s) => { schatten(s); mensch(s, { ...o, arm: 'schreck', offen: true, hutHoch: 3.4 }); });
  fig('kniet-' + n, (s) => { schatten(s, 8); mensch(s, { ...o, k: .86, y0: 1.6, arm: 'vor' }); s.ell(9.6, -4, 3.6, 2, W.gold, { stroke: INK, sw: 1.1 }); s.circ(9.6, -6, 1.6, W.korall); });
  fig('geht-' + n, (s) => { schatten(s); ln(s, 'M-3 -11Q-9 -9 -13 -12', INK, 4.2); ln(s, 'M-3 -11Q-9 -9 -13 -12', band, 2.2); mensch(s, { ...o, beine: true }); });
  fig('kiepe-' + n, (s) => { schatten(s); s.path('M-10 -17L-2 -15L-3 -4L-9 -6Z', C.wood, { stroke: INK, sw }); s.ell(-6.4, -17.4, 4.6, 2.8, W.white, { stroke: INK, sw: 1.2 }); mensch(s, { ...o, beine: true }); });
  fig('tablett-' + n, (s) => { schatten(s); mensch(s, { ...o, beine: true, arm: 'vor' }); s.ell(11, -9, 7, 1.8, W.gold, { stroke: INK, sw: 1.2 }); s.ell(9, -11.4, 3, 2.2, '#c8743a', { stroke: INK, sw: 1.1 }); s.circ(13.6, -11, 2, W.korall, { stroke: INK, sw: 1 }); });
  fig('wache-' + n, (s) => { schatten(s); mensch(s, { ...o, arm: 'vor' }); stab(s, 9, 1, -30); s.path('M9 -30L20 -27L9 -22Z', band, { stroke: INK, sw: 1.2 }); s.circ(9, -31, 1.8, W.goldL, { stroke: INK, sw: 1 }); });
  fig('trommel-' + n, (s) => { schatten(s, 10); mensch(s, { ...o, arm: 'vor' }); s.ell(9.6, -1.4, 6, 2.6, C.woodD, { stroke: INK, sw: 1.2 }); s.path('M3.6 -7.4H15.6V-1.4H3.6Z', W.korall, { stroke: INK, sw: 1.2 }); ln(s, 'M4 -7L8 -2L12 -7L15 -3', W.goldL, 1); s.ell(9.6, -7.4, 6, 2.4, W.white, { stroke: INK, sw: 1.2 }); });
  fig('floete-' + n, (s) => { schatten(s); mensch(s, o); ln(s, 'M0 -12.4L12 -8', INK, 3.4); ln(s, 'M0 -12.4L12 -8', W.goldL, 1.4); });
  fig('horn-' + n, (s) => { schatten(s); mensch(s, { ...o, arm: 'vor' }); s.path('M1 -13.6C8 -16 15 -15 20 -20L22 -12C16 -10 8 -11 1 -12.4Z', '#f0dcae', { stroke: INK, sw: 1.3 }); ln(s, 'M13 -14.8L14.4 -10.8', W.korall, 1.8); });
}
fig('kind', (s) => { schatten(s, 5); mensch(s, { robe: W.korall, saum: W.goldL, band: W.himmel, k: .72, arm: 'hoch' }); });
fig('kind-steht', (s) => { schatten(s, 5); mensch(s, { robe: W.himmel, saum: W.white, band: W.korall, k: .72 }); });
fig('kind-schreck', (s) => { schatten(s, 5); mensch(s, { robe: W.himmel, saum: W.white, band: W.korall, k: .72, arm: 'schreck', offen: true, hutHoch: 3 }); });
fig('hirte', (s) => { schatten(s); mensch(s, { robe: W.white, saum: W.korall, band: W.viol, arm: 'vor' }); ln(s, 'M9 1V-23q0 -5 -5 -3', INK, 3.4); ln(s, 'M9 1V-23q0 -5 -5 -3', C.wood, 1.4); });
for (const [n, c] of [['korall', W.korall], ['himmel', W.himmel], ['gold', W.gold]]) fig('schal-' + n, (s) => { s.path('M0 -1.6C5 -4 9 1 17 -2.6L19.4 1.4C11 4.6 6 .4 0 2Z', c, { stroke: INK, sw: 1.3 }); ln(s, 'M13 -1.6L14.6 2', W.white, 1.4); });
// Bergziege: lange Hörner nach hinten, Kinnbart
const ziege = (s, fell, ab) => { schatten(s, 10); ln(s, 'M-6 -6V0M-2.5 -6V0M3.5 -6V0M7.5 -6V0', INK, 3);
  const hx = ab ? -11.5 : -10.5, hy = ab ? -6 : -17;
  s.path(`M-7 -13L${hx - 1} ${hy - 3}L${hx + 4} ${hy - 1}L-2 -10Z`, fell, { stroke: INK, sw });
  s.path('M-9 -10C-9 -16 -2 -15 3 -15C9 -15 11 -12 10 -7C8 -3 -6 -3 -9 -10Z', fell, { stroke: INK, sw });
  flat(s, 'M-8 -8C-4 -5 6 -5 9 -8C8 -4 -6 -3 -8 -8Z', C.shade, .25);
  s.path(`M${hx - 5} ${hy + 1}Q${hx - 4} ${hy - 4} ${hx + 2} ${hy - 3}Q${hx + 4} ${hy + 2} ${hx - 1} ${hy + 3}Z`, fell, { stroke: INK, sw });
  for (const d of [0, 3]) { const h = `M${hx + d - 1} ${hy - 3}C${hx + d} ${hy - 12} ${hx + d + 8} ${hy - 12} ${hx + d + 10} ${hy - 5}`; ln(s, h, INK, 3.4); ln(s, h, W.goldL, 1.5); }
  s.circ(hx - 2, hy - .6, .9, INK); ln(s, `M${hx - 2.6} ${hy + 3}l-.6 3.4`, INK, 1.8); ln(s, 'M10 -12l2 -4', INK, 2.6); };
fig('bergziege', (s) => ziege(s, '#fffaf0', false));
fig('bergziege-grast', (s) => ziege(s, '#c39268', true));
fig('zicklein', (s) => { schatten(s, 6); ln(s, 'M-3 -4V0M3 -4V0', INK, 2.6); s.ell(0, -6, 6, 4, '#fff3dc', { stroke: INK, sw }); s.circ(-6, -10, 3.4, '#fff3dc', { stroke: INK, sw }); ln(s, 'M-7 -13l-1 -2.4M-5 -13l1 -2.4', INK, 1.4); s.circ(-7, -10, .7, INK); });
export const FAHNEN = { viol: W.viol, gold: W.gold, weiss: W.white, korall: W.korall, himmel: W.himmel };
for (const [n, c] of Object.entries(FAHNEN)) fig('fahne-' + n, (s) => { s.path('M-4.4 0H4.4L5 11L1.6 9.4L-.6 11.4L-4.2 9.8Z', c, { stroke: INK, sw: 1.2 }); ln(s, 'M-2 3.4H2.4M-2 6.2H2.4', n === 'weiss' ? W.viol : W.white, 1); });
fig('laterne', (s) => { s.circ(0, 8, 10, '#ffd469', { op: .26 }); ln(s, 'M0 0V3', INK, 1.4); s.path('M-4 3H4Q6.6 7.4 4 12H-4Q-6.6 7.4 -4 3Z', '#ffb02e', { stroke: INK, sw: 1.3 }); s.ell(0, 7.4, 2, 3, '#fff3c0'); ln(s, 'M-4 3H4M-4 12H4', W.korall, 2.2); });
fig('flamme', (s) => { for (const [w, h, col] of [[6, 14, C.ember], [4, 9.6, C.emberL], [2, 5, C.emberC]]) flat(s, `M0 ${-h}Q${w * .2} ${-h * .6} ${w} -4Q${w * .8} 1 0 1Q${-w * .8} 1 ${-w} -4Q${-w * .6} ${-h * .4} 0 ${-h}Z`, col); });
fig('herd', (s) => { s.ell(0, 1, 12, 3.6, C.shade, { op: .34 }); for (const x of [-8, -3, 3, 8]) s.ell(x, 0, 3.4, 2.2, '#b7a9a2', { stroke: INK, sw: 1.1 }); s.path('M-8 -15H8C8 -7 4 -4 0 -4C-4 -4 -8 -7 -8 -15Z', '#4b3a48', { stroke: INK, sw: 1.4 }); s.ell(0, -15, 8, 2.4, W.gold, { stroke: INK, sw: 1.2 }); });
fig('rauch', (s) => { for (const [x, y, r] of [[0, 0, 7], [-5, 2, 5], [5, 1, 5.4], [1, -5, 4.6]]) s.circ(x, y, r, '#fff4ea', { op: .42 }); });
fig('vogel-flug', (s) => { s.path('M-10 -3C-6 -8 -2 -5 0 -1C2 -5 6 -8 10 -3C6 -5 3 -2 0 3C-3 -2 -6 -5 -10 -3Z', '#fffaf0', { stroke: INK, sw: 1.4 }); });
fig('korb', (s) => { ln(s, 'M0 0L-7 10M0 0L7 10', INK, 1.6); s.circ(0, 0, 2.6, C.woodD, { stroke: INK, sw: 1.2 }); s.path('M-9 10H9L6 21H-6Z', C.wood, { stroke: INK, sw: 1.5 }); ln(s, 'M-8 14H8M-7 18H7', INK, 1); s.ell(-3, 9, 4, 3, W.white, { stroke: INK, sw: 1.1 }); s.ell(4, 9, 3.4, 3, W.korall, { stroke: INK, sw: 1.1 }); });
fig('ausruf', (s) => { for (const [x, y, a] of [[-7, 2, -1], [0, -1, 0], [7, 2, 1]]) { ln(s, `M${x} ${y}l${a * 2.4} -6`, INK, 4.4); ln(s, `M${x} ${y}l${a * 2.4} -6`, W.goldL, 2); } });
