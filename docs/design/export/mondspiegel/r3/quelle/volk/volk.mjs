// Baukasten "Quellenvolk": Tracht (breiter flacher Hut mit Tuerkisband, Weinrot/Terrakotta/Tuerkis), Tiere, Geraet, Bauten.
// Alle Teile um den Fusspunkt (0,0) bzw. Aufhaengepunkt gezeichnet, Rahmen-px. Menschen 20-23 px hoch (Gegner 40-60 px).
import { S, C, INK, poly, flat, ln, hauch, stern4, f1 } from './lib.mjs';
export const F = {};
const fig = (n, fn) => { const s = new S(); fn(s); F[n] = s.toString(); };
const sw = 1.6;
export const hut = (s, x, y, k = 1) => { // Erkennungszeichen: breiter Scheibenhut
  s.ell(x, y, 8.6 * k, 3.1 * k, C.terraL, { stroke: INK, sw });
  s.path(`M${x - 4.2 * k} ${y - .6}C${x - 4 * k} ${y - 7 * k} ${x + 4 * k} ${y - 7 * k} ${x + 4.2 * k} ${y - .6}Z`, C.terra, { stroke: INK, sw });
  ln(s, `M${x - 3.9 * k} ${y - 1.6 * k}Q${x} ${y + .2} ${x + 3.9 * k} ${y - 1.6 * k}`, C.q, 1.7 * k);
};
const kopf = (s, x, y, k = 1) => { s.circ(x, y, 4 * k, C.skin, { stroke: INK, sw }); flat(s, `M${x - 4 * k} ${y - 1}Q${x} ${y - 5 * k} ${x + 4 * k} ${y - 1}Q${x} ${y - 2.6 * k} ${x - 4 * k} ${y - 1}Z`, C.hair); };
const schatten = (s, rx = 7) => s.ell(2, 0, rx, rx * .36, C.shade, { op: .32 });
function mensch(s, { robe, tuch = C.cr, arm = 'ruhe', hat = true, lang = true, beine = false, k = 1, y0 = 0 }) {
  const Y = (v) => y0 + v * k, X = (v) => v * k;
  if (beine) ln(s, `M${X(-2.5)} ${Y(-5)}L${X(-3.6)} ${Y(0)}M${X(2.5)} ${Y(-5)}L${X(3.4)} ${Y(0)}`, INK, 3 * k);
  const bot = lang ? -.5 : -4;
  if (arm === 'hoch') for (const d of [-1, 1]) { ln(s, `M${X(4 * d)} ${Y(-10)}L${X(8.4 * d)} ${Y(-17)}`, INK, 4 * k); ln(s, `M${X(4 * d)} ${Y(-10)}L${X(8.2 * d)} ${Y(-16.6)}`, C.skin, 1.8 * k); }
  s.path(`M${X(-6)} ${Y(bot)}C${X(-5.4)} ${Y(-9)} ${X(-4.4)} ${Y(-13)} ${X(0)} ${Y(-13)}C${X(4.4)} ${Y(-13)} ${X(5.4)} ${Y(-9)} ${X(6)} ${Y(bot)}Q${X(0)} ${Y(bot + 2)} ${X(-6)} ${Y(bot)}Z`, robe, { stroke: INK, sw: 1.8 });
  flat(s, `M${X(1.4)} ${Y(-12)}C${X(4.4)} ${Y(-10)} ${X(5)} ${Y(-5)} ${X(5.2)} ${Y(bot - .6)}L${X(2)} ${Y(bot)}Z`, C.shade, .28);
  ln(s, `M${X(-4.2)} ${Y(-11.4)}L${X(4.4)} ${Y(-6)}`, tuch, 2.4 * k);
  if (arm === 'vor') { ln(s, `M${X(2)} ${Y(-9)}L${X(9)} ${Y(-8)}`, INK, 4 * k); ln(s, `M${X(2)} ${Y(-9)}L${X(8.6)} ${Y(-8)}`, C.skin, 1.8 * k); }
  kopf(s, 0, Y(-15.4), k);
  if (hat) hut(s, 0, Y(-17.8), k);
}
const krugf = (s, x, y, k = 1, col = C.terra) => { s.path(`M${x - 2.4 * k} ${y - 9 * k}H${x + 2.4 * k}L${x + 2 * k} ${y - 7 * k}C${x + 6 * k} ${y - 5 * k} ${x + 5 * k} ${y} ${x} ${y}C${x - 5 * k} ${y} ${x - 6 * k} ${y - 5 * k} ${x - 2 * k} ${y - 7 * k}Z`, col, { stroke: INK, sw }); ln(s, `M${x - 3.6 * k} ${y - 4 * k}Q${x} ${y - 2.4 * k} ${x + 3.6 * k} ${y - 4 * k}`, C.cr, 1.2 * k); };
// ---------- Menschen ----------
for (const [n, robe, tuch] of [['wein', C.wine, C.q], ['terra', C.terra, C.cr], ['tuerkis', '#23899a', C.saff]]) {
  fig('steht-' + n, (s) => { schatten(s); mensch(s, { robe, tuch }); });
  fig('sitzt-' + n, (s) => { mensch(s, { robe, tuch, k: .92, y0: 1 }); });
  fig('jubelt-' + n, (s) => { mensch(s, { robe, tuch, arm: 'hoch', k: .92, y0: 1 }); });
}
fig('traegerin', (s) => { schatten(s); mensch(s, { robe: '#23899a', tuch: C.cr, beine: true, lang: false }); krugf(s, 0, -23, 1.15); });
fig('traeger', (s) => { schatten(s); mensch(s, { robe: C.terra, tuch: C.q, beine: true, lang: false, arm: 'vor' }); krugf(s, 10, -3, 1, C.saff); });
fig('pilger', (s) => { schatten(s); mensch(s, { robe: C.wine, tuch: C.saff, beine: true, lang: false, arm: 'vor' }); ln(s, 'M9 -17L10 0', INK, 3.4); ln(s, 'M9 -17L10 0', C.wood, 1.4); s.circ(9, -18, 6, C.sun, { op: .35 }); s.circ(9, -18, 2.6, '#fff0b0', { stroke: INK, sw: 1.2 }); });
fig('hirte', (s) => { schatten(s); mensch(s, { robe: '#8a5a34', tuch: C.wine, beine: true, lang: false, arm: 'vor' }); ln(s, 'M9 0V-20q0 -5 -5 -3', INK, 3.6); ln(s, 'M9 0V-20q0 -5 -5 -3', C.cr, 1.4); });
fig('deuterin', (s) => { schatten(s, 9); mensch(s, { robe: C.wine, tuch: C.gold, hat: false, arm: 'hoch', k: 1.12 });
  s.path('M-7 -15C-7 -27 7 -27 7 -15C4 -20 -4 -20 -7 -15Z', C.q, { stroke: INK, sw: 1.8 }); ln(s, 'M-6 -15L-8 -6M6 -15L8 -6', C.qL, 2.2); s.circ(0, -22.4, 1.6, C.gold); });
fig('kind', (s) => { schatten(s, 5); mensch(s, { robe: C.saff, tuch: C.wine, k: .7, beine: true, lang: false, arm: 'hoch' }); });
fig('toepfer', (s) => { schatten(s, 12); mensch(s, { robe: C.terra, tuch: C.cr, arm: 'vor', y0: -1 }); s.path('M6 0L8 -5H18L20 0Z', C.woodD, { stroke: INK, sw }); s.ell(13, -5.4, 7, 2.4, C.wood, { stroke: INK, sw }); krugf(s, 13, -6, .9); });
fig('weberin', (s) => {
  schatten(s, 16); ln(s, 'M3 1V-27M22 1V-27M1 -26H24M1 -2H24', INK, 4.4); ln(s, 'M3 1V-27M22 1V-27M1 -26H24M1 -2H24', C.wood, 2);
  flat(s, 'M5 -24H20V-4H5Z', C.cr); for (const [y, c] of [[-13, C.wine], [-9.5, C.q], [-6, C.terra]]) flat(s, `M5 ${y}H20V${y + 3}H5Z`, c); for (let x = 7; x < 20; x += 3) ln(s, `M${x} -24V-13`, C.brown, .9);
  mensch(s, { robe: '#23899a', tuch: C.wine, arm: 'vor', k: .95, y0: 1 }); });
// ---------- Tiere ----------
const ziege = (s, fell, kopfAb) => { schatten(s, 10); ln(s, 'M-6 -6V0M-2 -6V0M4 -6V0M8 -6V0', INK, 3); s.path('M-9 -9C-9 -15 -2 -14 3 -14C9 -14 11 -11 10 -7C8 -3 -6 -3 -9 -9Z', fell, { stroke: INK, sw }); flat(s, 'M-8 -8C-4 -5 6 -5 9 -8C8 -4 -6 -3 -8 -8Z', C.shade, .25);
  const hx = kopfAb ? -12 : -11, hy = kopfAb ? -5 : -16; s.path(`M-7 -12L${hx - 1} ${hy - 3}L${hx + 4} ${hy - 1}L-3 -10Z`, fell, { stroke: INK, sw }); s.ell(hx - 1, hy, 4.2, 3.2, fell, { stroke: INK, sw }); ln(s, `M${hx + 1} ${hy - 2}q2 -6 6 -5`, INK, 3); ln(s, `M${hx + 1} ${hy - 2}q2 -6 6 -5`, C.gold, 1.2); s.circ(hx - 2, hy - .6, .9, INK); ln(s, 'M10 -11l3 -3', INK, 2.4); };
fig('ziege', (s) => ziege(s, C.white, false));
fig('ziege-frisst', (s) => ziege(s, '#b98558', true));
fig('zicklein', (s) => { schatten(s, 6); ln(s, 'M-3 -4V0M3 -4V0', INK, 2.6); s.ell(0, -6, 6, 4, '#e8c08a', { stroke: INK, sw }); s.circ(-6, -10, 3.4, C.white, { stroke: INK, sw }); ln(s, 'M-7 -13l-1 -2M-5 -13l1 -2', INK, 1.4); s.circ(-7, -10, .7, INK); });
fig('katze', (s) => { s.ell(1, 0, 10, 3, C.shade, { op: .28 }); s.path('M-8 -1C-9 -9 4 -11 8 -5C10 -2 7 0 3 0H-6Z', '#e0903a', { stroke: INK, sw }); s.circ(-6, -7, 4.2, '#e8a04a', { stroke: INK, sw }); s.path('M-10 -9L-9.6 -13.4L-6.4 -10.6ZM-5 -11L-2.4 -13.4L-2.4 -8.6Z', '#e8a04a', { stroke: INK, sw: 1.3 }); ln(s, 'M-8.4 -7h1.8M-5 -7h1.8M0 -9l1 3M3.6 -8l1 3', INK, 1.2); });
fig('katze-schwanz', (s) => { ln(s, 'M0 0C6 1 10 -2 9 -8', INK, 5); ln(s, 'M0 0C6 1 10 -2 9 -8', '#e0903a', 2.4); });
fig('vogel', (s) => { s.ell(1, 0, 5, 1.8, C.shade, { op: .28 }); ln(s, 'M-1 -2V0M2 -2V0', INK, 1.3); s.path('M-6 -7C-4 -10 0 -8 2 -7L8 -8L5 -4C3 -1 -3 -1 -4 -4Z', C.white, { stroke: INK, sw: 1.5 }); s.circ(-4.4, -8, 2.8, C.white, { stroke: INK, sw: 1.5 }); flat(s, 'M-7 -8.4L-10 -7.4L-7 -6.6Z', C.saff); s.circ(-5, -8.4, .7, INK); });
fig('vogel-flug', (s) => { s.path('M-11 -3C-6 -9 -2 -5 0 -1C2 -5 6 -9 11 -3C6 -5 3 -2 0 3C-3 -2 -6 -5 -11 -3Z', C.white, { stroke: INK, sw: 1.5 }); });
for (const [n, c] of [['falter-gelb', C.saff], ['falter-pink', C.pink], ['falter-blau', C.q]]) fig(n, (s) => { s.path('M0 0C-3 -7 -10 -6 -7 -1C-9 3 -3 5 0 0C3 5 9 3 7 -1C10 -6 3 -7 0 0Z', c, { stroke: INK, sw: 1.3 }); ln(s, 'M0 -3V3', INK, 1.6); });
// ---------- Stoff, Licht, Wasser ----------
for (const [n, c, d] of [['wimpel-terra', C.terra, C.saff], ['wimpel-wein', C.wine, C.q], ['wimpel-tuerkis', '#23899a', C.cr]]) fig(n, (s) => { s.path('M0 0C7 -3 13 2 22 1L18 5L23 9C14 9 8 6 0 10Z', c, { stroke: INK, sw }); ln(s, 'M1 5C8 3 13 6 19 5', d, 2); });
for (const [n, c, d] of [['tuch-wein', C.wine, C.saff], ['tuch-tuerkis', '#23899a', C.cr], ['tuch-saffran', C.saff, C.wine], ['tuch-terra', C.terra, C.q]]) fig(n, (s) => { s.path('M-6 0H6L7 15Q0 12 -7 16Z', c, { stroke: INK, sw: 1.5 }); ln(s, 'M-6 11Q0 9 6 11', d, 1.8); s.ell(-5, 0, 1.3, 2, C.wood); s.ell(5, 0, 1.3, 2, C.wood); });
fig('laterne', (s) => { s.circ(0, 7, 11, C.sun, { op: .28 }); ln(s, 'M0 0V3', INK, 1.4); s.path('M-4 3H4L5 10Q0 14 -5 10Z', C.saff, { stroke: INK, sw: 1.5 }); s.ell(0, 7, 2, 3, '#fff3c0'); ln(s, 'M-4 3H4', C.wine, 2.4); });
fig('boot', (s) => { ln(s, 'M-14 6Q0 9 16 5', C.watL, 1.6, .8); s.path('M-12 0H12Q9 6 2 6H-5Q-10 5 -12 0Z', C.woodD, { stroke: INK, sw: 1.5 }); ln(s, 'M0 0V-18', INK, 2); s.path('M1 -18Q13 -10 11 -3H1Z', C.cr, { stroke: INK, sw: 1.5 }); s.path('M-1 -14L-8 -3H-1Z', C.terraL, { stroke: INK, sw: 1.5 }); });
fig('moewe', (s) => { ln(s, 'M-8 -2Q-4 -6 0 0Q4 -6 8 -2', INK, 3.4); ln(s, 'M-8 -2Q-4 -6 0 0Q4 -6 8 -2', C.white, 1.6); });
fig('wasserstrich', (s) => { ln(s, 'M-6 0q6 -2.4 12 0', C.white, 2.2, .85); });
fig('wasserfunkel', (s) => { flat(s, stern4(0, 0, 6), C.white); flat(s, stern4(0, 0, 3), '#ffffff'); });
fig('seerosenring', (s) => { s.ell(0, 0, 9, 4, 'none', { stroke: C.watL, sw: 1.6 }); });
fig('fisch', (s) => { s.path('M-7 0C-3 -4 4 -3 6 0L10 -3V3L6 0C4 3 -3 4 -7 0Z', C.terraL, { stroke: INK, sw: 1.3 }); s.circ(-4, -.6, .8, INK); });
fig('krug', (s) => { schatten(s, 6); krugf(s, 0, 0, 1.25); });
fig('herdfeuer', (s) => { for (const [w, h, col] of [[7, 16, C.ember], [4.6, 11, C.emberL], [2.4, 6, C.emberC]]) flat(s, `M0 ${-h}Q${w * .2} ${-h * .6} ${w} -4Q${w * .8} 1 0 1Q${-w * .8} 1 ${-w} -4Q${-w * .6} ${-h * .4} 0 ${-h}Z`, col); });
fig('rauch-warm', (s) => { for (const [x, y, r] of [[0, 0, 11], [-7, 3, 7], [7, 2, 8], [1, -7, 7]]) hauch(s, x, y, r, r * .85, '#fff1e6', .8, 4); });
fig('bluetenblatt', (s) => { s.path('M-4 0C-2 -4 3 -3 4 0C2 3 -2 3 -4 0Z', C.pink, { stroke: C.pinkD, sw: 1 }); });
// ---------- Bauten (stehen in der Szene; als Baukasten auch einzeln) ----------
const stange = (s, x, y0, y1) => { ln(s, `M${x} ${y0}V${y1}`, INK, 4.6); ln(s, `M${x} ${y0}V${y1}`, C.wood, 2); };
export function segel(s, x0, x1, y, tief, col, streif = C.cr) {
  const n = Math.max(3, Math.round((x1 - x0) / 9)), w = (x1 - x0) / n;
  let d = `M${x0 + 4} ${y}H${x1 - 4}L${x1} ${y + tief}`; for (let i = n; i > 0; i--) d += `q${f1(-w / 2)} 6 ${f1(-w)} 0`; s.path(d + 'Z', col, { stroke: INK, sw: 2 });
  for (let i = 1; i < n; i += 2) flat(s, `M${f1(x0 + 4 + i * (x1 - x0 - 8) / n)} ${y + 1}h${f1((x1 - x0 - 8) / n)}L${f1(x0 + (i + 1) * w)} ${y + tief}h${f1(-w)}Z`, streif, .9);
  ln(s, `M${x0 + 4} ${y}H${x1 - 4}`, INK, 3);
}
export function haus(s, x, y, w, h, { dach = C.terra, segelCol = C.wine, tuer = '#23899a', seg = true } = {}) {
  const l = x - w / 2, r = x + w / 2, t = y - h;
  s.ell(x + w * .22, y + 1, w * .66, 7, C.shade, { op: .34 });
  s.path(`M${l} ${y}V${t}H${r}V${y}Z`, C.cr, { stroke: INK, sw: 2.6 }); flat(s, `M${x + w * .14} ${t + 2}H${r - 2}V${y - 2}H${x + w * .14}Z`, C.crD);
  s.path(`M${l - 3} ${t - 6}H${r + 3}V${t + 1}H${l - 3}Z`, dach, { stroke: INK, sw: 2.2 }); ln(s, `M${l - 1} ${t - 4}H${r + 1}`, C.terraL, 1.6);
  for (let v = l + 5; v < r - 3; v += 9) s.circ(v, t + 4, 1.6, C.woodD);
  s.path(`M${l + 6} ${y}V${y - h * .46}Q${l + 11} ${y - h * .66} ${l + 16} ${y - h * .46}V${y}Z`, tuer, { stroke: INK, sw: 2 });
  s.path(`M${r - 13} ${y - h * .58}h8v9h-8Z`, C.qX, { stroke: INK, sw: 1.6 }); ln(s, `M${r - 15} ${y - h * .58 + 11}h12`, C.wood, 2.4); s.circ(r - 11, y - h * .58 + 9, 2.6, C.pink); s.circ(r - 7, y - h * .58 + 9, 2.4, C.red);
  if (seg) { segel(s, l - 4, l + w * .66, y - h * .72, 9, segelCol); stange(s, l - 2, y - h * .72 + 9, y + 3); }
}
export function stand(s, x, y, col, ware) {
  s.ell(x + 8, y + 1, 30, 7, C.shade, { op: .3 }); stange(s, x - 22, y - 34, y); stange(s, x + 22, y - 34, y);
  s.path(`M${x - 24} ${y - 13}H${x + 24}V${y - 2}H${x - 24}Z`, C.wood, { stroke: INK, sw: 2.2 }); flat(s, `M${x - 22} ${y - 11}H${x + 22}V${y - 8}H${x - 22}Z`, '#c4884a');
  if (ware === 'obst') for (let i = 0; i < 9; i++) s.circ(x - 17 + i * 4.3, y - 15 - (i % 2) * 3, 3, [C.red, C.saff, C.grassL, C.pink][i % 4], { stroke: INK, sw: 1.2 });
  else for (let i = 0; i < 4; i++) krugf(s, x - 15 + i * 10, y - 13, i % 2 ? .9 : 1.15, [C.terra, '#23899a', C.saff, C.wine][i]);
  segel(s, x - 30, x + 30, y - 40, 12, col);
}
export const krugreihe = (s, x, y, n = 3) => { s.ell(x + n * 5, y + 1, n * 7, 4, C.shade, { op: .3 }); for (let i = 0; i < n; i++) krugf(s, x + i * 11, y - (i % 2) * 2, 1.25 - (i % 3) * .2, [C.terra, C.saff, C.terraL, '#23899a'][i % 4]); };
export const leine = (s, x0, x1, y) => { stange(s, x0, y - 3, y + 24); stange(s, x1, y - 3, y + 24); ln(s, `M${x0} ${y}Q${(x0 + x1) / 2} ${y + 6} ${x1} ${y}`, C.line, 1.6); };
export const herd = (s, x, y) => { s.ell(x, y + 1, 12, 5, C.crS, { stroke: INK, sw: 1.8 }); for (let i = 0; i < 6; i++) s.circ(x + Math.cos(i * 1.05) * 9, y + 1 + Math.sin(i * 1.05) * 3.6, 2.4, C.crD, { stroke: INK, sw: 1 }); s.ell(x, y, 6, 2.4, C.woodD); };
export const ofen = (s, x, y) => { s.ell(x + 8, y + 1, 18, 5, C.shade, { op: .3 }); s.path(`M${x - 14} ${y}C${x - 14} ${y - 28} ${x + 14} ${y - 28} ${x + 14} ${y}Z`, C.terra, { stroke: INK, sw: 2.4 }); flat(s, `M${x + 4} ${y - 19}C${x + 12} ${y - 14} ${x + 12} ${y - 8} ${x + 12} ${y - 1}H${x + 6}Z`, C.shade, .3); s.path(`M${x - 6} ${y}V${y - 6}C${x - 6} ${y - 13} ${x + 6} ${y - 13} ${x + 6} ${y - 6}V${y}Z`, '#3a1622', { stroke: INK, sw: 2 }); flat(s, `M${x - 4} ${y - 1}Q${x} ${y - 10} ${x + 4} ${y - 1}Z`, C.emberL); s.path(`M${x - 4} ${y - 21}v-8h8v8`, C.crS, { stroke: INK, sw: 1.8 }); };
for (const [n, fn] of [['bau-haus', (s) => haus(s, 0, 0, 56, 42)], ['bau-haus-klein', (s) => haus(s, 0, 0, 42, 32, { segelCol: '#23899a', tuer: C.wine })], ['bau-stand-obst', (s) => stand(s, 0, 0, C.wine, 'obst')], ['bau-stand-kruege', (s) => stand(s, 0, 0, '#23899a', 'krug')], ['bau-kruege', (s) => krugreihe(s, -16, 0, 4)], ['bau-leine', (s) => leine(s, -30, 30, -24)], ['bau-herd', (s) => herd(s, 0, 0)], ['bau-ofen', (s) => ofen(s, 0, 0)]]) fig(n, fn);
