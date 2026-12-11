// Eiswelt neu "Eishafen Frostmark": gemeinsame Bausteine (nur path, ellipse, circle, rect)
// Wiederverwendet: Scene/rng/f/pl/INK/tileX/tileY/tc (Weihnachtsdorf lib.mjs), centerline/edges/poly/at/person/wimpel/halo (Zangenangriff lib-b.mjs), Props aus src/props.js.

import { Scene, rng, f, pl, INK, tileX, tileY, tc } from '../../weihnachtsdorf/quelle-4/lib.mjs';
import { centerline, edges, poly, at, person, wimpel, halo } from '../../zangenangriff/zangenangriff-b-quelle/lib-b.mjs';
import { PROPS, propPalette, moveElements } from '../../../../../src/props.js';
export { Scene, rng, f, pl, INK, tileX, tileY, tc, centerline, edges, poly, at, person, wimpel, halo };

export const WP = [[-1, 12], [4, 12], [4, 7], [9, 7], [9, 1], [14, 1], [14, 9], [17, 9], [17, 4], [20, 4]];
// Farben: kalter, klarer Tag (Ausgang ICE_PAINTED ground #eef6fb / #cfe1ee / #a9c6dc)
export const C = {
  s0: '#f6fbfe', s1: '#e6f2f9', s2: '#d2e4f0', s3: '#b4cfe2', s4: '#8fb2cc',
  i0: '#e0f4fd', i1: '#b4e0f3', i2: '#86c4e6', i3: '#5a9ccb', i4: '#376d9e', i5: '#25507c',
  path: '#8fbbd8', pathL: '#bddcee', pathD: '#5f8fb4', pathDD: '#3f6a92',
  sea: '#c3e6ee', seaL: '#e6f7f8', seaD: '#9ccfdc', water: '#3f86b8', waterD: '#2c648f', waterL: '#8fcdee',
  pine: '#2f6f5f', pineL: '#3d8270', pineD: '#285f52', pineS: '#9fd0c0',
  wood: '#a8703a', woodL: '#c88a4c', woodD: '#7a4d27', plank: '#b98048', woodG: '#8f98a0',
  red: '#c8553d', redL: '#e27a5a', redD: '#8e3a2a', blue: '#4f7fb0', blueL: '#7fa8d2', blueD: '#34567e', ochre: '#d9a441', ochreL: '#efc866', ochreD: '#a87a26',
  teal: '#3f9a8a', cream: '#fff3d2', fur: '#e9d9c0', furD: '#b39a78', skin: '#f1c9a0',
  stone: '#aab6c2', stoneL: '#d3dde5', stoneD: '#6f7f90',
  light: '#ffd166', lightL: '#fff0b0', lightD: '#ff9f2e',
  rock: '#8aa6bd', rockL: '#c9d8e6', rockD: '#5d7e9c',
  fish: '#9fb4c4', fishD: '#5d7a90', gray: '#7d8a98',
  shade: 'rgba(52,96,148,.26)', shadeS: 'rgba(52,96,148,.18)',
};
const ICEP = { pine: [C.pineD, C.pine, C.pineL, C.pineS], trunk: ['#6b4524', '#7a4d27'], rock: [C.rock, C.rockL] };
const rnd1 = (t) => t.replace(/(\d+\.\d{2,})/g, (m) => String(Math.round(parseFloat(m) * 10) / 10));
export function prop(name, x, y, scale = 1, variant = null, over = {}) {
  const pal = { ...propPalette('tag', variant), ...ICEP, ...over };
  const svg = PROPS[name].shape.svg(pal);
  const [fx, fy] = PROPS[name].foot;
  return rnd1(moveElements(svg, x - fx * scale, y - fy * scale, scale));
}
export const P = (d, S, fill, o) => S.path(d, fill, o);
export const anim = (S, fig, x, y, klasse, extra = {}) => { (S.anims ||= []).push({ figur: fig, x: f(x), y: f(y), klasse, ...extra }); };
export const shadow = (S, x, y, rx, ry = rx * 0.28, dx = 0.18) => S.ell(x + rx * dx, y + ry * 0.2, rx, ry, C.shade);
export function tanne(S, x, y, s = 1) { S.ell(x + 8 * s, y + 1, 17 * s, 4.4 * s, C.shade); S.add(prop('tanne', x, y, 0.92 * s, 'schnee')); }
export function fels(S, x, y, s = 1) { S.ell(x + 3, y + 1, 14 * s, 3.4 * s, C.shade); S.add(prop('fels', x, y, 0.8 * s, 'schnee')); }
export function kristall(S, x, y, s = 1) { S.add(prop('kristall', x, y, 0.7 * s)); }
// Schneehaube: weiche Kappe über einer Kante (von (x0,y) nach (x1,y), Dicke h)
export function haube(S, x0, x1, y, h = 6, col = C.s0) {
  const m = (x0 + x1) / 2;
  S.path(`M${f(x0 - 2)} ${f(y + 2)} Q${f(x0 + 3)} ${f(y - h)} ${f(m - (x1 - x0) * 0.2)} ${f(y - h * 0.8)} Q${f(m + (x1 - x0) * 0.1)} ${f(y - h * 1.3)} ${f(x1 - 4)} ${f(y - h * 0.6)} Q${f(x1 + 3)} ${f(y - h * 0.3)} ${f(x1 + 2)} ${f(y + 2)} Q${f(x1 - 6)} ${f(y + 5)} ${f(m + 4)} ${f(y + 2)} Q${f(m - 6)} ${f(y + 5.5)} ${f(x0 + 6)} ${f(y + 3)} Z`, col, { sw: 1.8 });
}
// Eiszapfen-Reihe unter einer Kante
export function zapfen(S, x0, x1, y, n, len = 6, seed = 3) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + 0.5) / n + (r() - 0.5) * 3, l = len * (0.5 + r() * 0.8); S.path(`M${f(x - 1.5)} ${f(y)} L${f(x + 0.2)} ${f(y + l)} L${f(x + 1.7)} ${f(y)} Z`, C.i0, { sw: 1.1 }); }
}
export const sparkle = (S, x, y, r = 2, col = '#ffffff') => S.path(`M${f(x - r)} ${f(y)} L${f(x)} ${f(y - r * 0.35)} L${f(x + r)} ${f(y)} L${f(x)} ${f(y + r * 0.35)} Z M${f(x)} ${f(y - r)} L${f(x + r * 0.3)} ${f(y)} L${f(x)} ${f(y + r)} L${f(x - r * 0.3)} ${f(y)} Z`, col, { stroke: null });
// Schneeflecken-Wehe (flach, weicher Schatten unten)
export function drift(S, x, y, rx, ry, op = 1) { S.ell(x + rx * 0.08, y + ry * 0.5, rx, ry * 0.8, C.s3, { op: 0.5 * op }); S.ell(x, y, rx, ry, C.s0, { op: 0.9 * op }); }
export const wiggle = (r, a) => (r() - 0.5) * 2 * a;

export const MODE = { nm: false }; // true = Albtraum-Fassung (gleiche Szene, Delta)
export const FIRE = () => (MODE.nm ? '#6ee0ff' : C.lightD);
