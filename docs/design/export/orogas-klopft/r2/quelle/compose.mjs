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
    ['wimpel', 68, 542, 'wimpel', 0, 1], ['wimpel', 4, 534, 'wimpel', 0.7, 0.8], ['wimpel', 1003, 204, 'wimpel', 0.3, 1.1],
    ['flamme', 1012, 334, 'flackern', 0, 0.42],
    ['funkel', 700, 70, 'funkel', 0, 1], ['funkel', 320, 236, 'funkel', 1.4, 0.9], ['funkel', 760, 340, 'funkel', 2.6, 1.1], ['funkel', 100, 372, 'funkel', 3.3, 0.8],
    ['staubschleier', 260, 180, 'treiben', 0, 1.2], ['staubschleier', 660, 320, 'treiben', 6, 1], ['staubschleier', 120, 520, 'treiben', 11, 1.3], ['staubschleier', -200, 250, 'treiben', 3, 1.2], ['staubschleier', 1080, 500, 'treiben', 9, 1],
  ],
  staubfall: [[748, 60], [790, 6], [960, 4], [998, 90], [752, 300], [1000, 300]],
  schlussstein: [873, -0],
};
export const ORDER = BOLTS.map((b) => b.god);
export function torLagen(n) {
  const fallen = ORDER.slice(0, 5 - n), da = ORDER.slice(5 - n);
  const o = n === 0 ? ['tor-0', 'gesicht', 'winkhand'] : [`tor-${n}`, `ritzen-${n}`];
  if (n >= 1 && n <= 3) o.push(`auge-${n}`);
  for (const g of da) o.push(`riegel-${g}`);
  if (n === 1 || n === 2) o.push(`finger-${n}`);
  for (const g of fallen) o.push(`liegt-${g}`);
  return o;
}
export const tor = (n) => torLagen(n).map(fig).join('');
export const deko = () => P.stimmung.filter((p) => !['funkel', 'staubschleier'].includes(p[0])).map(([n, x, y, , , sc]) => at(n, x, y, sc)).join('');
export const GRID = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return d; })();
export function compose({ n = 5, over = '', grid = false } = {}) {
  let o = inner(D + 'orogas-klopft-scene.svg') + fig(`strahlen-${n}`) + tor(n) + deko() + over;
  if (grid) o += `<path d="${GRID}" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="1"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${o}</svg>`;
}
export async function shots(jobs, browser) {
  const b = browser || await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) {
    const [x, y, w, h] = j.clip || [-340, -10, 1580, 680]; const sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0;overflow:hidden">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out });
  }
  await p.close(); if (!browser) await b.close();
}
export async function vergleich(browser, n = 4) {
  const W = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/docs/design/export/';
  await shots([{ svg: compose({ n }), out: D + 'shots/neu-1280.png', clip: [-62, -10, 1024, 640], scale: 1.25 }], browser);
  const src = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  const imgs = [['Karawanenrast', D + 'v-karawanenrast.png'], ['Orogas klopft (neu)', D + 'shots/neu-1280.png'], ['Straße der Riesen', D + 'v-riesen.png']];
  const row = (w) => `<div style="display:flex;gap:12px;margin-bottom:12px">${imgs.map(([t, f]) => `<figure style="margin:0"><img src="${src(f)}" width="${w}" style="display:block"><figcaption>${t}</figcaption></figure>`).join('')}</div>`;
  const b = browser || await chromium.launch(); const p = await b.newPage({ viewport: { width: 3888, height: 900 } });
  await p.setContent(`<body style="margin:12px;background:#f4ead8;font:700 18px system-ui">${row(1280)}${row(320)}</body>`); await p.screenshot({ path: D + 'vergleich.png', fullPage: true });
  await p.setViewportSize({ width: 1968, height: 500 }); await p.setContent(`<body style="margin:12px;background:#f4ead8;font:700 16px system-ui">${row(640)}${row(320)}</body>`); await p.screenshot({ path: D + 'shots/vergleich-klein.png', fullPage: true }); await p.close();
  if (!browser) await b.close();
}
