// Szene + Figuren eines Torzustands (n = liegende Riegel, 0 = offen).
import fs from 'fs';
import { BOLTS } from './geo.mjs';
export const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
export const D = new URL('../', import.meta.url).pathname;
export const inner = (f) => fs.readFileSync(f, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
export const fig = (n) => inner(D + `figures/${n}.svg`).trim();
export const at = (n, x, y, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})">${fig(n)}</g>`;
export const P = {
  stimmung: [ // [Figur, x, y, Bewegung, Verzug s, Massstab]
    ['wimpel', 70, 544, 'wimpel', 0, 1], ['wimpel', 116, 542, 'wimpel', 0.7, 0.7],
    ['schwebstein', 742, 196, 'schweben', 0, 1], ['schwebstein', 716, 250, 'schweben', 1.1, 0.7], ['schwebstein', 706, 180, 'schweben', 2.3, 0.6], ['schwebstein', 966, 210, 'schweben', 0.6, 0.8], ['schwebstein', 690, 296, 'schweben', 1.8, 0.5], ['schwebstein', 982, 150, 'schweben', 2.9, 0.55],
    ['funkel', 700, 70, 'funkel', 0, 1], ['funkel', 320, 236, 'funkel', 1.4, 0.9], ['funkel', 722, 340, 'funkel', 2.6, 1.3], ['funkel', 100, 372, 'funkel', 3.3, 0.8], ['funkel', 540, 408, 'funkel', 0.9, 0.9], ['funkel', 612, 262, 'funkel', 2.1, 1], ['funkel', 820, 40, 'funkel', 3.9, 1.2], ['funkel', 934, 72, 'funkel', 1.8, 0.9], ['funkel', 200, 214, 'funkel', 4.2, 0.7], ['funkel', 470, 110, 'funkel', 2.9, 0.7],
    ['wolke-b', -30, 196, 'ziehen', 0, 1], ['wolke-a', -90, 452, 'ziehen', 9, 1], ['wolke-c', 130, 690, 'ziehen', 4, 0.8], ['wolke-a', 580, 692, 'ziehen', 17, 0.9], ['wolke-b', 996, 236, 'ziehen', 13, 1], ['wolke-b', 300, 22, 'ziehen', 6, 0.8], ['wolke-a', 1010, 560, 'ziehen', 21, 1],
  ],
  staubfall: [[768, 130], [800, 50], [916, 50], [952, 130], [760, 290], [956, 290]],
  lampen: [[750, 252], [972, 252]],
  schlussstein: [858, 84],
};
export const ORDER = BOLTS.map((b) => b.god);
export function torLagen(n) {
  const fallen = ORDER.slice(0, 5 - n), da = ORDER.slice(5 - n);
  const o = n === 0 ? ['tor-0', 'gesicht'] : [`ritzen-${n}`, `tor-${n}`, `ritzen-${n}`];
  if (n >= 1 && n <= 3) o.push(`auge-${n}`);
  for (const g of da) o.push(`riegel-${g}`);
  if (n === 1 || n === 2) o.push(`finger-${n}`);
  for (const g of fallen) o.push(`liegt-${g}`);
  return o;
}
export const tor = (n) => torLagen(n).map(fig).join('');
export const deko = () => P.stimmung.filter((p) => p[0] !== 'funkel').map(([n, x, y, , , sc]) => at(n, x, y, sc)).join('') + P.stimmung.filter((p) => p[0] === 'funkel').map(([n, x, y, , , sc]) => at(n, x, y, sc)).join('');
// Goldstaub-Ruhebild (gleiche Saat wie Flaeche)
export function motes(M) { let seed = 9, o = ''; const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; const G = M.goldstaub, out = []; for (let i = 0; i < G.anzahl; i++) { const [fx, fy, fw, fh] = G.felder[i % G.felder.length]; out.push([Math.round(fx + rnd() * fw), Math.round(fy + rnd() * fh), Math.round((G.radiusPx[0] + rnd() * (G.radiusPx[1] - G.radiusPx[0])) * 10) / 10, -rnd() * G.lebenS]); } return out; }
export const moteSvg = () => motes(JSON.parse(fs.readFileSync(D + 'orogas-klopft-motion.json'))).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff0b0" opacity="0.85" stroke="#d99a2b" stroke-width="0.7"/>`).join('');
export const GRID = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return d; })();
export function compose({ n = 5, over = '', towers = '', grid = false } = {}) {
  let o = inner(D + 'orogas-klopft-scene.svg') + fig(`strahlen-${n}`) + tor(n) + deko() + towers + moteSvg() + over;
  if (grid) o += `<path d="${GRID}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${o}</svg>`;
}
export async function shots(jobs, browser) {
  const b = browser || await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) {
    const [x, y, w, h] = j.clip || [-340, -10, 1580, 680]; const sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0;overflow:hidden;background:#b7a0cf">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out });
  }
  await p.close(); if (!browser) await b.close();
}
export const view = (W, H) => { const k = H / 660; return { clip: [450 - W / k / 2, 0, W / k, 660], scale: k }; };
