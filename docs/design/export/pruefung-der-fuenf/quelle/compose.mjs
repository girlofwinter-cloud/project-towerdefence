import fs from 'fs';
import { god } from './gods.mjs';
import { NAMES, GOTT } from './layout.mjs';
import { FIG, STIMMUNG, STOERUNG, HILFE, FREUND, ZONE, MOTION, fortschritt, faden } from './fx.mjs';
export const D = new URL('../', import.meta.url).pathname;
export const inner = (f) => fs.readFileSync(f, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
export const GRID = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return d; })();
const use = (list, snap = 0) => list.map((e, i) => {
  // Standbild: fallende/blinkende Teile leicht versetzt zeigen
  if (snap && (e.anim === 'blitzen' || e.anim === 'zucken') && i % 5 === 4) return '';
  return `<g transform="translate(${e.x} ${e.y}) scale(${e.sc})">${FIG[e.fig]}</g>`;
}).join('');
export const ORDER = [...NAMES].sort((a, b) => GOTT[a][1] - GOTT[b][1]);
export const godAt = (n, st) => { const [x, y, sc] = GOTT[n]; return `<g transform="translate(${x} ${y}) scale(${sc})">${god(n, st)}</g>`; };
// state: {anemor:'stein'|'prueft'|'freund'}, help: Liste der Goetter, deren Hilfe gerade wirkt
export function layers(state, help = [], { ambient = true } = {}) {
  let o = '';
  for (const n of NAMES) if (state[n] === 'freund') o += fortschritt(n);
  for (const n of ORDER) { if (state[n] === 'freund') o += use([FREUND[n][0]]); o += godAt(n, state[n]); }
  if (ambient) o += use(STIMMUNG);
  for (const n of NAMES) {
    if (state[n] === 'prueft') { const [x, y, r] = ZONE[n]; o += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${Math.round(r * 0.66)}" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-dasharray="4 9" opacity="0.4"/>` + use(STOERUNG[n], 1); }
    if (state[n] === 'freund') o += use(FREUND[n].slice(1));
    if (help.includes(n)) o += use(HILFE[n], 1);
  }
  return o;
}
export const ALL = (st) => Object.fromEntries(NAMES.map((n) => [n, st]));
export const MIX = { anemor: 'freund', pyrrheus: 'prueft', chionea: 'stein', selandra: 'stein', brontar: 'stein' };
export function compose({ state = MIX, help = [], over = '', grid = false, under = '' } = {}) {
  let o = inner(D + 'pruefung-der-fuenf-scene.svg') + under + layers(state, help) + over;
  if (grid) o += `<path d="${GRID}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${o}</svg>`;
}
