// Bausteine: Stein, Schatten (Mittagssonne hoch von links oben: kurze Schatten nach rechts unten)
import { P, L, E, Ci, f, R, blob, smooth, star, halo, K } from './lib.mjs';
export const C = { l: '#f6e8cd', m: '#e2cca4', s: '#c7ad88', d: '#a78a86', li: '#fff8e8', line: '#7a5f66', gold: '#f2c14e', goldD: '#b98425', ton: '#c9733a', turk: '#64dcd0', fels: '#d2c0b0', felsL: '#e9ddc9', felsS: '#a2909a', ol: '#7d9150', olL: '#a6b86c', olD: '#586a38', cyp: '#4f6e42', cypL: '#728f56', rost: '#a05a3c' };
export const schatten = (x, y, w, len = 22, op = .34) => P(`M${f(x - w / 2)} ${f(y - 3)}Q${f(x - w * .3)} ${f(y + 9)} ${f(x + w * .1)} ${f(y + 8)}L${f(x + w / 2 + len * .5)} ${f(y + 8)}Q${f(x + w / 2 + len + 6)} ${f(y + 3)} ${f(x + w / 2 + len * .7)} ${f(y - 9)}L${f(x + w / 2)} ${f(y - 9)}Z`, '#7a4472', 0, { opacity: op });
export const riss = (x, y, h, c = C.line) => L(`M${f(x)} ${f(y)}l${f(-h * .18)} ${f(h * .3)}l${f(h * .22)} ${f(h * .2)}l${f(-h * .1)} ${f(h * .5)}`, c, 1.6);
export const tuft = (x, y, c = '#8a9458', k = 1) => L(`M${f(x)} ${f(y)}q${f(-2 * k)} ${f(-4 * k)} ${f(-6 * k)} ${f(-7 * k)}M${f(x)} ${f(y)}q0 ${f(-6 * k)} ${f(k)} ${f(-11 * k)}M${f(x)} ${f(y)}q${f(2 * k)} ${f(-4 * k)} ${f(6 * k)} ${f(-7 * k)}`, c, 1.8);
export const blatt = (x, y, a, c) => P(`M${f(x)} ${f(y)}Q${f(x - 8 * a)} ${f(y - 8)} ${f(x + a)} ${f(y - 10)}Q${f(x + 9 * a)} ${f(y - 4)} ${f(x)} ${f(y)}Z`, c, 1.4);
export function ranke(pts) { let o = L(smooth(pts, false), C.olD, 3); for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 3; k++) { const t = k / 3, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t; o += blatt(x + R(-3, 3), y + R(0, 4), (k + i) % 2 ? 1 : -1, (k + i) % 3 ? C.ol : C.olL); } return o; }
// Klangzeichen: Spirale vom Siegel der Weltkarte, rechts gespiegelt; kein Buchstabe
export const zeichen = (x, y, k = 1, c = C.rost, dir = 1) => { const p = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * 11.5, r = (1 + t * .62) * k; p.push([x + dir * Math.cos(t + 1.2) * r, y + Math.sin(t + 1.2) * r]); } return L('M' + p.map((q) => `${f(q[0])} ${f(q[1])}`).join('L'), c, f(1.7 * k)); };
export function quader(x, y, w, h, t = 8) { return schatten(x, y, w, h * .7) + P(`M${x - w / 2} ${y - h}l${t} ${-t}H${x + w / 2 + t}l${-t} ${t}Z`, C.li, 2.4) + P(`M${x + w / 2} ${y - h}l${t} ${-t}V${y - t}L${x + w / 2} ${y}Z`, C.s, 2.4) + P(`M${x - w / 2} ${y - h}H${x + w / 2}V${y}H${x - w / 2}Z`, C.m, 2.6) + L(`M${x - w / 2 + 4} ${y - h + 4}H${x + w / 2 - 6}`, C.li, 2); }
export function krug(x, y, k = 1, c = '#c9733a') { return E(x + 4 * k, y, 11 * k, 3.6 * k, '#7a4472', 0, { opacity: .3 }) + P(`M${x - 4 * k} ${y - 28 * k}Q${x - 14 * k} ${y - 18 * k} ${x - 11 * k} ${y - 7 * k}Q${x - 8 * k} ${y} ${x} ${y}Q${x + 8 * k} ${y} ${x + 11 * k} ${y - 7 * k}Q${x + 14 * k} ${y - 18 * k} ${x + 4 * k} ${y - 28 * k}Z`, c, 2.3) + P(`M${x - 4 * k} ${y - 27 * k}Q${x - 12 * k} ${y - 18 * k} ${x - 10 * k} ${y - 9 * k}Q${x - 8 * k} ${y - 20 * k} ${x - 2 * k} ${y - 27 * k}Z`, '#eaa06a') + P(`M${x - 6 * k} ${y - 31 * k}H${x + 6 * k}L${x + 4 * k} ${y - 27 * k}H${x - 4 * k}Z`, '#9a5030', 2) + L(`M${x - 10 * k} ${y - 14 * k}Q${x} ${y - 11 * k} ${x + 10 * k} ${y - 14 * k}`, C.l, 1.8); }
export const scherbe = (x, y, k = 1, c = '#c9733a') => P(`M${x - 8 * k} ${y}L${x - 3 * k} ${y - 9 * k}L${x + 3 * k} ${y - 5 * k}L${x + 9 * k} ${y - 7 * k}L${x + 7 * k} ${y + 1}Z`, c, 2);
export function zypresse(x, y, h, w = 28, lean = 0) {
  const T = (dx, q) => `${f(x + dx + lean * q)} ${f(y - h * q)}`;
  let o = schatten(x, y, w, 24) + P(`M${x - 3} ${y}v-8h6v8Z`, '#6a4a30', 2);
  o += P(`M${T(0, 1)}C${T(w * .22, .86)} ${T(w * .64, .5)} ${T(w * .48, .18)}Q${T(w * .4, .02)} ${T(0, .02)}Q${T(-w * .4, .02)} ${T(-w * .48, .18)}C${T(-w * .64, .5)} ${T(-w * .22, .86)} ${T(0, 1)}Z`, C.cyp, 2.6);
  o += P(`M${T(-1, .93)}C${T(-w * .2, .7)} ${T(-w * .42, .4)} ${T(-w * .3, .12)}Q${T(-w * .14, .45)} ${T(-1, .93)}Z`, C.cypL);
  for (let i = 1; i < 5; i++) o += L(`M${T(-w * .05, i / 5.6)}Q${T(w * .1, i / 5.6)} ${T(w * .2, i / 5.6 + .09)}`, '#35502f', 1.8);
  return o;
}
export function olive(x, y, k = 1) {
  let o = schatten(x, y, 52 * k, 28) + P(`M${x - 9 * k} ${y}Q${x - 2 * k} ${y - 10 * k} ${x - 9 * k} ${y - 30 * k}L${x - 2 * k} ${y - 31 * k}Q${x + 1 * k} ${y - 20 * k} ${x + 4 * k} ${y - 33 * k}L${x + 11 * k} ${y - 30 * k}Q${x + 2 * k} ${y - 14 * k} ${x + 9 * k} ${y}Q${x} ${y - 4 * k} ${x - 9 * k} ${y}Z`, '#8a5a34', 2.4);
  for (const [dx, dy, rx, ry, c] of [[-18, -40, 22, 17, C.olD], [19, -42, 21, 17, C.olD], [0, -55, 27, 20, C.ol], [-12, -36, 17, 13, C.ol], [15, -34, 16, 12, C.ol]]) o += P(blob(x + dx * k, y + dy * k, rx * k, ry * k, 11, .13), c, 2.4);
  for (let i = 0; i < 26; i++) { const lx = x + R(-32, 30) * k, ly = y + R(-68, -34) * k; o += P(`M${f(lx)} ${f(ly)}q${f(4 * k)} ${f(-4 * k)} ${f(9 * k)} ${f(-2 * k)}q${f(-4 * k)} ${f(5 * k)} ${f(-9 * k)} ${f(2 * k)}Z`, i % 2 ? C.olL : '#c7d490'); }
  return o;
}
export function saeule(x, y, h, w = 24, heil = true) {
  const t = y - h, a = w / 2;
  let o = schatten(x, y, w + 10, h * .34) + P(`M${x - a - 6} ${y}L${x - a - 4} ${y - 9}H${x + a + 4}L${x + a + 6} ${y}Z`, C.l, 2.4);
  if (heil) o += P(`M${x - a} ${y - 9}L${x - a * .84} ${t}H${x + a * .84}L${x + a} ${y - 9}Z`, C.l, 2.8) + P(`M${x - a - 3} ${t - 9}H${x + a + 3}L${x + a * .86} ${t}H${x - a * .86}Z`, C.li, 2.6) + L(`M${x - a - 2} ${t - 7}H${x + a + 2}`, C.gold, 3);
  else o += P(`M${x - a} ${y - 9}L${x - a * .88} ${t + 8}L${x - a * .35} ${t - 2}L${x} ${t + 11}L${x + a * .5} ${t + 1}L${x + a * .9} ${t + 13}L${x + a} ${y - 9}Z`, C.l, 2.8);
  o += P(`M${x + a * .28} ${y - 10}L${x + a * .22} ${t + (heil ? 2 : 14)}L${x + a * .72} ${t + (heil ? 2 : 15)}L${x + a * .9} ${y - 10}Z`, C.s);
  for (const q of [-.42, -.04]) o += L(`M${f(x + a * q * 1.1)} ${y - 13}L${f(x + a * q)} ${t + (heil ? 5 : 15)}`, C.m, 2.2);
  return o + L(`M${x - a * .72} ${y - 12}L${x - a * .62} ${t + (heil ? 4 : 12)}`, C.li, 2.4);
}
export function liegt(x, y, len, rd) { let o = schatten(x + len / 2, y, len, 14) + P(`M${x} ${y - rd}H${x + len * .62}l-5 ${rd * .35}l8 ${rd * .3}l-4 ${rd * .35}H${x}Q${x - 9} ${y - rd / 2} ${x} ${y - rd}Z`, C.m, 2.6) + P(`M${x + len * .7} ${y - rd + 3}H${x + len}V${y + 3}H${x + len * .68}l5 ${-rd * .4}l-7 ${-rd * .3}Z`, C.m, 2.6); for (const [a, b] of [[x, x + len * .56], [x + len * .73, x + len - 3]]) o += L(`M${a + 3} ${y - rd + 5}H${b}`, C.li, 2.6) + L(`M${a} ${y - 5}H${b}`, C.s, 5); return o + E(x + len, y - rd / 2 + 3, 6, rd / 2, C.l, 2.2) + E(x + len, y - rd / 2 + 3, 2.6, rd * .2, C.s); }
export const trommel = (x, y, w, h) => schatten(x, y, w, 12) + P(`M${x - w / 2} ${y - h}V${y - 6}Q${x} ${y + 6} ${x + w / 2} ${y - 6}V${y - h}Z`, C.m, 2.6) + P(`M${x + w * .18} ${y - h + 6}V${y - 3}Q${x + w * .4} ${y - 4} ${x + w / 2 - 1} ${y - 7}V${y - h}Z`, C.s) + E(x, y - h, w / 2, w * .22, C.li, 2.4) + E(x, y - h, w * .24, w * .1, C.m, 1.4);
export function zelt(x, y, w, h) { return schatten(x, y, w * .8, 20) + P(`M${x - w / 2} ${y}L${x - 3} ${y - h}H${x + 3}L${x + w / 2} ${y}Q${x} ${y + 4} ${x - w / 2} ${y}Z`, C.li, 2.6) + P(`M${x - w * .28} ${y + 1}L${x - 2} ${y - h + 1}H${x + 1}L${x - w * .12} ${y + 2}Z`, '#c0503c') + P(`M${x + w * .14} ${y + 2}L${x + 2} ${y - h + 1}H${x + 4}L${x + w * .34} ${y + 1}Z`, '#c0503c') + P(`M${x - 6} ${y + 2}L${x + 1} ${y - h * .55}L${x + 8} ${y + 2}Z`, '#6a3f4a', 2) + L(`M${x} ${y - h}v-9`, K, 2.4); }

// Zuschauer: schlichte Steinfigur auf Thronblock (Weltkarte), ohne Gesicht. zustand: 'heil' | 'kopflos' | 'halb'
export function zuschauer(zustand = 'heil') {
  let o = schatten(0, -1, 74, 30);
  o += P('M-40 -2H40L36 6H-36Z', C.s, 2.6);
  const bruch = zustand === 'kopflos';
  o += P(bruch ? 'M-31 -10V-60Q-31 -68 -23 -68H2L8 -56L20 -61L31 -44V-10Z' : 'M-31 -10V-60Q-31 -68 -23 -68H23Q31 -68 31 -60V-10Z', C.m, 3) + L('M-27 -63H' + (bruch ? '-2' : '20'), C.li, 2.4);
  if (!bruch) o += P('M17 -66H23Q29 -66 29 -60V-12H17Z', C.s);
  o += P('M-35 -3V-30H35V-3Z', C.m, 3) + P('M-38 -30H38L35 -37H-35Z', C.li, 2.6) + P('M20 -29H34V-5H20Z', C.s);
  o += zeichen(0, -16, 1.15, C.rost);
  o += P('M-23 -36C-19 -52 -14 -70 -9 -78Q0 -84 9 -78C14 -70 20 -52 23 -36Q0 -30 -23 -36Z', C.l, 2.8) + P('M5 -79C13 -70 20 -52 22 -37L11 -34C12 -52 10 -68 5 -79Z', C.s) + L('M19 -46L-13 -63', C.gold, 3.4) + L('M-7 -73C-12 -60 -15 -48 -16 -40', C.li, 2.4);
  if (!bruch) o += E(0, -91, 12.5, 14, C.l, 2.8) + P('M-12 -95Q-10 -108 1 -106Q13 -108 13 -94Q1 -101 -12 -95Z', C.m, 2.2);
  else o += P('M-9 -78L-4 -84L1 -79L5 -83L9 -78Q0 -73 -9 -78Z', C.d, 2) + E(30, -1, 11, 10, C.l, 2.6) + P('M24 -7Q32 -13 40 -5Q31 -8 24 -7Z', C.m, 1.6) + riss(-14, -62, 30) + riss(-24, -29, 22) + ranke([[-36, 2], [-34, -22], [-22, -34], [-30, -52]]);
  if (zustand === 'halb') o += L('M3 -76C0 -68 6 -60 3 -50', C.line, 1.8) + P('M-38 -30L-24 -30L-30 -22Z', C.d, 2) + riss(22, -27, 18) + P('M31 -44L31 -30L20 -37Z', C.d, 2) + ranke([[36, 3], [30, -20], [34, -38], [24, -54]]);
  return o;
}
