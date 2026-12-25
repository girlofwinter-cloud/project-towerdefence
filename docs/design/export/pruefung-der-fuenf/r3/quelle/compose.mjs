import fs from 'fs';
import { gott, NAMES, GODC } from './gods.mjs';
import { GOTT, STUHL, TOR } from './layout.mjs';
export const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
export const D = new URL('../', import.meta.url).pathname;
export const inner = (f) => fs.readFileSync(f, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
export const fig = (n) => inner(D + `figures/${n}.svg`).trim();
export const ORDER = Object.keys(GOTT).sort((a, b) => GOTT[a][1] - GOTT[b][1]);
export function compose({ states = { anemor: 'freund', pyrrheus: 'freund', chionea: 'prueft', selandra: 'stein', brontar: 'stein' }, over = '', towers = '', grid = false, fx = true } = {}) {
  let o = inner(D + 'pruefung-der-fuenf-scene.svg');
  const has = fs.existsSync(D + 'figures/fx-positions.json') ? JSON.parse(fs.readFileSync(D + 'figures/fx-positions.json')) : null;
  for (const n of NAMES) if (states[n] === 'freund') o += fig('fortschritt-' + n) + (fx && has ? has.freund[n].slice(0, 1).map(([f, x, y, sc]) => at(f, x, y, sc)).join('') : '');
  if (fx && has) for (const n of NAMES) if (states[n] === 'prueft') o += has.boden[n].map(([f, x, y, sc]) => at(f, x, y, sc)).join('');
  for (const n of ORDER) { const [x, y, sc] = GOTT[n]; o += `<g transform="translate(${x} ${y}) scale(${sc})">${fig(`${n}-${states[n]}`)}</g>`; }
  o += towers;
  if (fx && has) { for (const n of NAMES) if (states[n] === 'prueft') o += has.wetter[n].map(([f, x, y, sc]) => at(f, x, y, sc)).join(''); for (const n of NAMES) if (states[n] === 'freund') o += has.freund[n].slice(1).map(([f, x, y, sc]) => at(f, x, y, sc)).join(''); o += has.stimmung.map(([f, x, y, , , sc]) => at(f, x, y, sc)).join(''); }
  o += over;
  if (grid) o += `<path d="${GRID}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${o}</svg>`;
}
export const at = (n, x, y, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})">${fig(n)}</g>`;
export const GRID = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return d; })();
export async function shots(jobs, browser) {
  const b = browser || await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) {
    const [x, y, w, h] = j.clip || [-340, -10, 1580, 680]; const sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0;overflow:hidden;background:#8ecbee">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out });
  }
  await p.close(); if (!browser) await b.close();
}
export const view = (W, H) => { const k = H / 660; return { clip: [450 - W / k / 2, 0, W / k, 660], scale: k }; };
