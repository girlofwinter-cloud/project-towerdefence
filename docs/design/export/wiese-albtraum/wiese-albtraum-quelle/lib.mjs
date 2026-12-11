// Wiese Albtraum "Der Fluch von Lindenbach" (Delta auf Wiese neu V1): gemeinsame Bausteine (nur path, ellipse, circle, rect)
// Wiederverwendet: Scene/rng/f/INK (Weihnachtsdorf lib.mjs), centerline/edges/poly/at/wimpel/tuft/halo (Zangenangriff lib-b.mjs), Props aus src/props.js.
import fs from 'node:fs';
import { Scene, rng, f, pl, INK, tileX, tileY, tc } from '../../weihnachtsdorf/quelle-4/lib.mjs';
import { centerline, edges, poly, at, person, wimpel, tuft, halo } from '../../zangenangriff/zangenangriff-b-quelle/lib-b.mjs';
import { PROPS, propPalette, moveElements } from '../../../../../src/props.js';
export { Scene, rng, f, pl, INK, tileX, tileY, tc, centerline, edges, poly, at, person, wimpel, tuft, halo, moveElements };

export const WP = [[-1, 2], [5, 2], [5, 8], [11, 8], [11, 3], [16, 3], [16, 11], [20, 11]];
// Farben: Mondnacht im Nebelmoor. Ausgang Albtraum der alten Wiese (nm-meadow-1..3 #6e927c / #476a5e / #34504e, Rinde #4e4060, Giftgrün #d8ff5a, Pilz #9effd9).
// Gleiche Schlüssel wie die Tag-Palette der Wiese neu (C in wiese-v1-quelle/lib.mjs), damit jeder Bau-Code unverändert läuft.
export const C = {
  g0: '#4d7468', gL: '#6e927c', gLL: '#8cb69f', gD: '#3a5f56', gDD: '#2c4a46', gM: '#46695f',
  path: '#c9bc98', pathL: '#d8cca8', pathLL: '#eae0c4', pathD: '#8e8268', pathDD: '#5a4e4a',
  water: '#3fb0a4', waterL: '#8cf0d4', waterLL: '#d8fff0', waterD: '#1f6f7c', waterDD: '#164e62', sand: '#7e8478', sandD: '#565c52',
  pink: '#b48ad8', pinkL: '#d9c0f0', pinkD: '#7c58a8', white: '#dfe8e2', cream: '#c8d2c4',
  leaf: '#3f7a5c', leafL: '#6ec29a', leafD: '#2c5a48', lime: '#b0e070',
  wood: '#6a5864', woodL: '#8c7684', woodD: '#463848', plank: '#7a6672',
  putz: '#8f98a4', putzD: '#656e7e', stone: '#7a7488', stoneL: '#a8a2b8', stoneD: '#4e4860',
  roof: '#6c3a52', roofL: '#8e5470', roofD: '#4a2640', blueRoof: '#3f4c80', blueRoofL: '#5e70a8', blueRoofD: '#2a3460',
  stroh: '#8c8658', strohL: '#aaa474', strohD: '#625e3c',
  red: '#9a3e60', redL: '#c0688a', gelb: '#d8ff5a', gelbL: '#efffa0', blau: '#6a62b8', blauD: '#46408a', moos: '#4e6e3e', burg: '#6a3050', teal: '#3f9a8a',
  skin: '#b9a898', wool: '#d6dcd2', woolD: '#a4aca4', fell: '#5a4a3a',
  shade: 'rgba(10,16,30,.36)', shadeS: 'rgba(10,16,30,.26)',
  // neu im Albtraum
  bark: '#4e4060', barkD: '#2e2538', barkL: '#8a7aa0', moss: '#8aa890', mossD: '#2e4a44', bush: '#1e1a2c', bushL: '#3c3254',
  eye: '#d8ff5a', eyeCore: '#efffc8', shroom: '#9effd9', moon: '#d8f0ff', fog: '#c8d4f0', violet: '#8a7ad0', web: '#c8d4f0',
};
// Lichtquellen (bleiben beim Nachtfarbton unverändert)
export const LIGHT = { glow: '#d8ff5a', core: '#efffc8', shroom: '#9effd9', moon: '#d8f0ff', win: '#c4ff7a', winD: '#6fb83a' };
const SPRING = { round: ['#2e4a44', '#3c3254', '#4e4060'], fruit: null, pine: ['#1e1a2c', '#2e2538', '#3c3254', '#4e4060'], trunk: ['#2e2538', '#4e4060'], rock: ['#7a7488', '#a8a2b8'] };
export const BLOSSOM = SPRING, WHITEBL = SPRING, LIGHTG = SPRING;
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
export function rock(S, x, y, s = 1) { S.ell(x + 3, y + 1, 14 * s, 3.4 * s, C.shade); S.add(prop('fels', x, y, 0.8 * s)); }
