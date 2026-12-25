// Feste Teile der Wolkenhirten (Teil der Szene-SVG): Jurten und Zelte an Seilen, Stangen, Seile, Felsschollen, Hängebrücken.
import { S, C, INK, flat, ln, f1 } from './lib.mjs';
import { W } from './volk.mjs';
const pflock = (s, x, y) => { ln(s, `M${x} ${y}v-4.6`, INK, 4); ln(s, `M${x} ${y}v-4.6`, C.wood, 1.8); };
const seil = (s, d) => { ln(s, d, INK, 2.6); ln(s, d, '#f4dfb4', .9); };
export function jurte(s, x, y, w = 50, { dach = W.viol, streif = W.gold, wand = W.white } = {}) {
  const h = w * .36, d = w * .5, l = x - w / 2, r = x + w / 2, top = y - h - d;
  s.ell(x + w * .16, y + 1, w * .68, w * .13, C.shade, { op: .34 });
  for (const [a, b] of [[l + 3, l - w * .24], [r - 3, r + w * .24]]) { seil(s, `M${f1(a)} ${f1(y - h - 1)}L${f1(b)} ${f1(y + 2)}`); pflock(s, +f1(b), y + 3); }
  s.path(`M${l} ${y - h}L${l + 1} ${y - 2}Q${x} ${y + 4} ${r - 1} ${y - 2}L${r} ${y - h}Z`, wand, { stroke: INK, sw: 1.8 });
  ln(s, `M${l + 1} ${f1(y - h * .45)}Q${x} ${f1(y - h * .45 + 5)} ${r - 1} ${f1(y - h * .45)}`, W.korall, w * .07);
  flat(s, `M${x + w * .2} ${y - h}L${r - .8} ${y - h}L${r - 1.8} ${y - 2.4}L${x + w * .2} ${y}Z`, C.shade, .2);
  s.path(`M${x - w * .13} ${y + .6}V${f1(y - h * .7)}Q${x} ${f1(y - h * 1.14)} ${x + w * .13} ${f1(y - h * .7)}V${y + .6}Z`, '#5a2f50', { stroke: INK, sw: 1.6 });
  flat(s, `M${x - w * .13} ${y}V${f1(y - h * .7)}L${x - w * .02} ${f1(y - h * .9)}Q${x - w * .06} ${f1(y - h * .3)} ${x - w * .13} ${y}Z`, streif, .95);
  s.path(`M${l - 4} ${y - h + 1}Q${x - w * .2} ${f1(top + d * .42)} ${x} ${f1(top)}Q${x + w * .2} ${f1(top + d * .42)} ${r + 4} ${y - h + 1}Q${x} ${f1(y - h + 9)} ${l - 4} ${y - h + 1}Z`, dach, { stroke: INK, sw: 2 });
  for (const k of [-.34, .04, .34]) flat(s, `M${x} ${f1(top + 2)}Q${f1(x + w * k * .45)} ${f1(top + d * .5)} ${f1(x + w * (k - .07))} ${f1(y - h + 3.6)}L${f1(x + w * (k + .07))} ${f1(y - h + 3.6)}Q${f1(x + w * k * .6)} ${f1(top + d * .5)} ${x} ${f1(top + 2)}Z`, streif, .95);
  ln(s, `M${l - 4} ${y - h + 1}Q${x} ${f1(y - h + 9)} ${r + 4} ${y - h + 1}`, INK, 2);
  ln(s, `M${x} ${f1(top)}v-9`, INK, 3); s.path(`M${x} ${f1(top - 9)}l10 3l-10 3.6Z`, W.korall, { stroke: INK, sw: 1.2 }); s.circ(x, top, 2.6, W.goldL, { stroke: INK, sw: 1.2 });
}
export function zelt(s, x, y, w = 36, { col = W.gold, streif = W.viol } = {}) {
  const h = w * .9, l = x - w / 2, r = x + w / 2;
  s.ell(x + w * .2, y + 1, w * .66, w * .12, C.shade, { op: .34 });
  for (const d of [-1, 1]) { seil(s, `M${x} ${f1(y - h)}L${f1(x + d * w * .82)} ${y + 3}`); pflock(s, +f1(x + d * w * .82), y + 4); }
  s.path(`M${x} ${f1(y - h)}Q${x - w * .2} ${f1(y - h * .5)} ${l} ${y}Q${x} ${y + 4} ${r} ${y}Q${x + w * .2} ${f1(y - h * .5)} ${x} ${f1(y - h)}Z`, col, { stroke: INK, sw: 1.8 });
  flat(s, `M${x} ${f1(y - h + 2)}Q${x + w * .06} ${f1(y - h * .5)} ${x + w * .24} ${y + 1.4}L${x + w * .37} ${y + .8}Q${x + w * .14} ${f1(y - h * .5)} ${x} ${f1(y - h + 2)}Z`, streif, .95);
  s.path(`M${x} ${f1(y - h * .56)}L${x - w * .16} ${y + 1.6}Q${x} ${y + 3} ${x + w * .12} ${y + 1.4}Z`, '#5a2f50', { stroke: INK, sw: 1.5 });
  ln(s, `M${x} ${f1(y - h)}l-4 -6M${x} ${f1(y - h)}l4 -6`, INK, 2.4);
}
export function stange(s, x, y, h) { s.ell(x + 2, y, 5, 1.8, C.shade, { op: .34 }); ln(s, `M${x} ${y}V${y - h}`, INK, 4); ln(s, `M${x} ${y}V${y - h}`, C.wood, 1.8); s.circ(x, y - h, 2.6, W.goldL, { stroke: INK, sw: 1.2 }); }
export function seile(s, liste) { for (const { p0, mid, p1 } of liste) seil(s, `M${p0[0]} ${p0[1]}Q${mid[0]} ${mid[1]} ${p1[0]} ${p1[1]}`); }
export function scholle(s, x, y, w, { top = '#f2e6d0', fels = '#b7a0a8', dunkel = '#8d749a' } = {}) {
  const l = x - w / 2, r = x + w / 2, t = w * .46;
  s.path(`M${l} ${y}L${f1(l + w * .08)} ${f1(y + t * .45)}L${f1(l + w * .24)} ${f1(y + t * .55)}L${f1(x - w * .06)} ${f1(y + t)}L${f1(x + w * .08)} ${f1(y + t * .7)}L${f1(r - w * .14)} ${f1(y + t * .6)}L${r} ${y}Z`, fels, { stroke: INK, sw: 2.2 });
  flat(s, `M${x + w * .04} ${y + 2}L${r - 3} ${y + 1}L${f1(r - w * .15)} ${f1(y + t * .56)}L${f1(x + w * .08)} ${f1(y + t * .66)}L${f1(x - w * .04)} ${f1(y + t * .92)}Z`, dunkel, .8);
  s.path(`M${l - 2} ${y}Q${f1(l + w * .2)} ${y - 9} ${x} ${y - 8}Q${f1(r - w * .2)} ${y - 9} ${r + 2} ${y}Q${x} ${y + 9} ${l - 2} ${y}Z`, top, { stroke: INK, sw: 2.2 });
}
export function bruecke(s, x0, y0, x1, y1, sag = 12) {
  const P = (u) => [(1 - u) * x0 + u * x1, (1 - u) * y0 + u * y1 + 4 * sag * u * (1 - u)];
  const n = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / 9));
  for (let i = 0; i < n; i++) { const [a, b] = P((i + .12) / n), [c, d] = P((i + .88) / n); ln(s, `M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}`, INK, 6); ln(s, `M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}`, C.wood, 3); }
  seil(s, `M${x0} ${y0 - 13}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 - 13 + sag * 2} ${x1} ${y1 - 13}`);
  for (let i = 1; i < n; i += 2) { const [a, b] = P(i / n); seil(s, `M${f1(a)} ${f1(b)}v-13`); }
  for (const [a, b] of [[x0, y0], [x1, y1]]) stange(s, a, b + 1, 17);
}
// flache Bergblümchen (nur auf freien Bauplätzen erlaubt, weil flach)
export function bluemchen(s, x, y, col) { ln(s, `M${x - 4} ${y + 2}l1.6 -3M${x} ${y + 3}v-3.4M${x + 4} ${y + 2}l-1.6 -3`, '#7f9060', 1.2); for (const [a, b] of [[-3, -1.4], [3, -.6]]) s.circ(x + a, y + b, 1.9, col, { stroke: INK, sw: .7 }); }
export { S };
