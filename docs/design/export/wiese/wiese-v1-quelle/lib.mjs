// Wiese neu, Variante 1 "Aufbruch in Lindenbach": gemeinsame Bausteine (nur path, ellipse, circle, rect)
// Wiederverwendet: Scene/rng/f/INK (Weihnachtsdorf lib.mjs), centerline/edges/poly/at/person/wimpel/tuft/halo (Zangenangriff lib-b.mjs), Props aus src/props.js, haus() aus Zangenangriff objekte.mjs.
import { Scene, rng, f, pl, INK, tileX, tileY, tc } from '/Users/yuki/td-wiese/docs/design/export/weihnachtsdorf/quelle-4/lib.mjs';
import { centerline, edges, poly, at, person, wimpel, tuft, halo } from '/Users/yuki/td-wiese/docs/design/export/zangenangriff/zangenangriff-b-quelle/lib-b.mjs';
import { PROPS, propPalette, moveElements } from '/Users/yuki/td-wiese/src/props.js';
export { Scene, rng, f, pl, INK, tileX, tileY, tc, centerline, edges, poly, at, person, wimpel, tuft, halo };

export const WP = [[-1, 2], [5, 2], [5, 8], [11, 8], [11, 3], [16, 3], [16, 11], [20, 11]];
// Farben: Frühlingsmorgen (Ausgang PAINTED_PALETTE.ground #9bd25a / #6aa83f / #3f7a35)
export const C = {
  g0: '#86c64c', gL: '#a6dc6a', gLL: '#c6ee8a', gD: '#66a840', gDD: '#468a38', gM: '#78bb48',
  path: '#e3bf82', pathL: '#f0d6a0', pathLL: '#f8e8c2', pathD: '#a8743f', pathDD: '#8f5f34',
  water: '#47b2dc', waterL: '#94dff2', waterLL: '#d4f4fb', waterD: '#2c88ba', waterDD: '#1f6a9c', sand: '#efdda6', sandD: '#c9ab6a',
  pink: '#f4a3bd', pinkL: '#ffd6e2', pinkD: '#d97a9c', white: '#fffaf0', cream: '#fff3d2',
  leaf: '#4fa647', leafL: '#8fd35a', leafD: '#34803a', lime: '#b6e276',
  wood: '#a8703a', woodL: '#c88a4c', woodD: '#7a4d27', plank: '#b98048',
  putz: '#fbf0d6', putzD: '#e0cfa6', stone: '#cbc3b0', stoneL: '#e8e1cd', stoneD: '#8f8872',
  roof: '#c8553d', roofL: '#e27a5a', roofD: '#8e3a2a', blueRoof: '#5f7fa8', blueRoofL: '#8fb0d2', blueRoofD: '#3d5878',
  stroh: '#e6c066', strohL: '#f4dc8e', strohD: '#b8903a',
  red: '#d6483a', redL: '#ee7a68', gelb: '#f2c14e', gelbL: '#ffe08a', blau: '#4a74d6', blauD: '#33529e', moos: '#6f8a3a', burg: '#8a3a3a', teal: '#3f9a8a',
  skin: '#f1c9a0', wool: '#fffaf0', woolD: '#e2dccb', fell: '#8a6a4a',
  shade: 'rgba(40,86,40,.28)', shadeS: 'rgba(40,86,40,.2)',
};
const SPRING = { round: ['#3f9a3f', '#58b24e', '#b6e276'], fruit: null, pine: ['#2f7a3d', '#3d9447', '#59b254', '#a6dc6a'], trunk: ['#6b4524', '#7a4d27'], rock: ['#a9a08d', '#d6cdb8'] };
export const BLOSSOM = { round: ['#e88aa8', '#f6aec6', '#ffe3ec'], fruit: null };
export const WHITEBL = { round: ['#dfe9d0', '#f3f7e9', '#ffffff'], fruit: null };
export const LIGHTG = { round: ['#4aa844', '#6cc455', '#c9ee8e'], fruit: null };
const rnd1 = (t) => t.replace(/(\d+\.\d{2,})/g, (m) => String(Math.round(parseFloat(m) * 10) / 10));
export function prop(name, x, y, scale = 1, over = {}) {
  const pal = { ...propPalette('tag', null), ...SPRING, ...over };
  const svg = PROPS[name].shape.svg(pal);
  const [fx, fy] = PROPS[name].foot;
  return rnd1(moveElements(svg, x - fx * scale, y - fy * scale, scale));
}
export const P = (d, S, fill, o) => S.path(d, fill, o);
export const anim = (S, fig, x, y, klasse, extra = {}) => { (S.anims ||= []).push({ figur: fig, x: f(x), y: f(y), klasse, ...extra }); };
export function shadow(S, x, y, rx, ry = rx * 0.28, dx = 0.18) { return S.ell(x + rx * dx, y + ry * 0.2, rx, ry, C.shade); }
export const flower = (S, x, y, col = C.white, r = 1.9) => { S.circ(x, y, r, col, { stroke: INK, sw: 0.9 }); S.circ(x, y, r * 0.38, C.gelb); };
// wiederverwendbare Baum-Kombination (Schatten + Prop)
export function tree(S, x, y, s = 1, kind = 'laub', over = {}) {
  if (kind === 'tanne') { S.ell(x + 8 * s, y + 1, 17 * s, 4.4 * s, C.shade); S.add(prop('tanne', x, y, 0.92 * s, over)); }
  else { S.ell(x + 7 * s, y + 1, 21 * s, 5 * s, C.shade); S.add(prop('laubbaum', x, y, 0.82 * s, over)); }
}
export function bush(S, x, y, s = 1, over = {}) { S.ell(x + 4, y + 1, 15 * s, 3.6 * s, C.shade); S.add(prop('busch', x, y, 0.78 * s, over)); }
export function rock(S, x, y, s = 1) { S.ell(x + 3, y + 1, 14 * s, 3.4 * s, C.shade); S.add(prop('fels', x, y, 0.8 * s)); }
