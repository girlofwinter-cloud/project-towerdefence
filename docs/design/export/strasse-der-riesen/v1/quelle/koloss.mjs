// Zwei riesige heile Fuesse des Heilers: Fussformen 1:1 aus der Insel-Ansicht (assets/welten/alte-welt/orte/riesenstrasse.svg),
// auf K-fach vergroessert. Norden = rechter Inselfuss (Bein laeuft oben aus dem Bild), Sueden = linker (Bein verliert sich
// in einer Wolke unter dem Weg). Sandalen und Knoechelband in den Inselfarben.
import fs from 'fs';
import { C, f1 } from './lib.mjs';
import * as O from './objekte.mjs';
import { REPO } from './compose.mjs';
export const K = 2.3;
// toe = Frame-y der Zehenlinie (Insel-y -52); xc = Fussmitte in Insel-x; top = Insel-y der Beinoberkante
export const FEET = [
  { cx: 470, xc: 281, toe: 270, top: -178 },  // rechter Bildfuss
  { cx: 71, xc: 107, toe: 270, top: -178 },   // linker Bildfuss (gespiegelt), ragt in den linken Rand
];
const INK = '#2b1a10', CREAM = '#fbf1db', SHADE = '#cbb698', LINE = '#a89072', TERRA = '#c97c54', TERRA_D = '#bf714a', GOLD = '#f2c14e';
const src = () => [...fs.readFileSync(REPO + 'assets/welten/alte-welt/orte/riesenstrasse.svg', 'utf8').matchAll(/<(path|ellipse)\b([^>]*?)\/>/g)]
  .map(([, tag, body]) => ({ tag, ...Object.fromEntries([...body.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])) }));
function foot(s, E, i) {
  const F = FEET[i], mir = i === 1;
  const at = (x, y) => [F.cx + (x - F.xc) * K, F.toe + (y + 52) * K];
  const map = (d) => d.replace(/([MLQCZ])([^MLQCZ]*)/g, (_, c, a) => {
    const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number), o = [];
    for (let k = 0; k < n.length; k += 2) o.push(at(n[k], n[k + 1]).map(f1).join(' '));
    return c + o.join(' ');
  });
  // m = Spiegelung fuer den linken Fuss (Zeichnung unten ist fuer den rechten geschrieben)
  const M = (d) => map(mir ? d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x, y) => `${388 - +x} ${y}`) : d);
  const P = (d, fill, o = {}) => s.path(M(d), fill, o), flat = (d, fill, op = 1) => s.path(M(d), fill, { stroke: null, nostroke: true, op });
  const [sx] = at(F.xc, 0);
  s.ell(sx - 14, F.toe + 8, 104, 10, C.shade, { op: 0.34 });
  // Sandalensohle unter dem Fuss
  P('M239 -72Q237 -52 252 -48Q282 -42 316 -48Q326 -52 323 -74Z', TERRA_D, { stroke: INK, sw: 4 });
  flat('M241 -54Q280 -44 322 -54L320 -51Q282 -41 243 -51Z', GOLD);
  // Inselfuss: Umriss (Bein nach oben verlaengert), Schatten, Knoechelband, Zehen
  const x0 = mir ? 104 : 284, start = E.findIndex((e) => e.tag === 'ellipse' && +e.cx === x0 && e.opacity === '0.28');
  for (const e of E.slice(start + 1, start + 6)) {
    let d = e.d;
    if (e.fill === CREAM) d = d.replace(mir ? 'M143 -166L88 -164' : 'M245 -166L300 -164', mir ? `M151 ${F.top}L76 ${F.top}` : `M237 ${F.top}L312 ${F.top}`);
    if (e.fill === SHADE) d = d.replace(mir ? 'M109 -157L90 -156' : 'M279 -157L298 -156', mir ? `M109 ${F.top}L80 ${F.top}` : `M279 ${F.top}L308 ${F.top}`);
    const ink = e.stroke === INK;
    s.path(map(d), e.fill === 'none' ? null : e.fill, e.stroke ? { stroke: e.stroke, sw: ink ? 4.4 : +f1(+e['stroke-width'] * 1.7), cap: 'round' } : { stroke: null, nostroke: true });
  }
  // Schienbeinkante, Knoechel
  s.line(M(`M272 ${F.top + 6}Q268 -148 271 -130`), LINE, 3);
  s.line(M('M298 -98Q308 -92 303 -84'), LINE, 3.2);
  // Zehennaegel
  for (const x of [252, 271, 289, 304]) { const [nx, ny] = at(mir ? 388 - x : x, -63); s.ell(nx, ny, x < 260 ? 10 : 8, x < 260 ? 6.5 : 5.5, '#fff8e8', { stroke: LINE, sw: 2 }); }
  // Riemen: vom grossen Zeh zu beiden Seiten des Knoechelbands, Medaillon mit Emblem
  for (const d of ['M262 -77Q252 -88 246 -109', 'M262 -77Q286 -90 303 -108']) { s.line(M(d), INK, 19, { cap: 'butt' }); s.line(M(d), TERRA, 13, { cap: 'butt' }); s.line(M(d), GOLD, 3); }
  const [mx, my] = at(mir ? 388 - 266 : 266, -84);
  s.circ(mx, my, 19, GOLD, { stroke: INK, sw: 3.6 }); s.circ(mx, my, 13.5, TERRA_D, { stroke: INK, sw: 2 });
  s.line(`M${f1(mx - 8)} ${f1(my + 3)}Q${f1(mx - 1)} ${f1(my - 2)} ${f1(mx - 5)} ${f1(my - 9)}Q${f1(mx + 7)} ${f1(my - 12)} ${f1(mx + 9)} ${f1(my - 3)}L${f1(mx + 3)} ${f1(my + 9)}L${f1(mx)} ${f1(my + 4)}`, '#fff6a1', 2.8);
}
// Wolkenbank: erst Umrisse, dann Fuellung, so entsteht eine Silhouette ohne innere Linien
function wolke(s, puffs) {
  for (const [x, y, r] of puffs) s.circ(x, y, r, '#fbf3e0', { stroke: '#b49b7c', sw: 4 });
  for (const [x, y, r] of puffs) s.circ(x, y, r - 0.6, '#fbf3e0', { stroke: null, nostroke: true });
  for (const [x, y, r] of puffs) s.circ(x - 3, y - 4, r * 0.62, '#fffaf0', { stroke: null, nostroke: true });
}
export function koloss(s) {
  const E = src();
  foot(s, E, 0); foot(s, E, 1);
  // Dunst am oberen Bildrand ueber beiden Beinen: sie laufen aus dem Bild
  const dunst = [[398, -6, 19], [426, -12, 25], [462, -8, 21], [494, -14, 27], [528, -8, 22], [552, -4, 15]];
  wolke(s, dunst); wolke(s, dunst.map(([x, y, r]) => [541 - x, y, r]));
}
// Pilger und Zelte an den Zehen: winzig, als Groessenmass
export function fusslager(s) {
  for (const [x, y, w, h] of [[388, 281, 26, 19], [556, 281, 22, 16], [-66, 283, 28, 20], [148, 283, 22, 16]]) O.zelt(s, x, y, w, h, C.cream, C.red);
  for (const [x, y, c] of [[405, 285, '#3f78a8'], [539, 285, C.tent], [6, 285, C.tent], [131, 286, '#3f78a8'], [22, 288, C.tent]]) O.reisender(s, x, y, c);
  for (const [rx, o] of [[13, 0.22], [8, 0.34]]) s.ell(-93, 284, rx, rx * 0.36, '#ff9f2e', { op: o });
  O.amphore(s, 570, 284, 0.45);
}
