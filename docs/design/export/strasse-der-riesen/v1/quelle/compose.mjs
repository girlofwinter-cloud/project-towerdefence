import fs from 'fs';
import { createRequire } from 'module';
const rel = new URL('../../../../../../', import.meta.url).pathname; // Repo-Wurzel vom Ablageort docs/design/export/strasse-der-riesen/v1/quelle
export const REPO = process.env.REPO || (fs.existsSync(rel + 'src/svg-figure.js') ? rel : process.cwd() + '/');
export const { chromium } = await import('../../../../../../node_modules/playwright/index.mjs');
export const D = new URL('../', import.meta.url).pathname;
export const inner = (f) => fs.readFileSync(f, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
export const P = () => JSON.parse(fs.readFileSync(D + 'strasse-der-riesen-positions.json'));
export function figuren() {
  let o = '';
  for (const [k, list] of Object.entries(P())) { if (k === '_info') continue; for (const [n, x, y, cls, , sc = 1] of list) { if (cls === 'rauch' || cls === 'funke') continue; const dx = cls === 'kreisen' ? 34 : 0; o += `<g transform="translate(${x + dx} ${y}) scale(${sc})">${inner(D + `figures/${n}.svg`)}</g>`; } }
  return o;
}
export const GRID = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return d; })();
export function compose({ over = '', grid = false, sand = '' } = {}) {
  let o = inner(D + 'strasse-der-riesen-scene.svg') + figuren() + sand + over;
  if (grid) o += `<path d="${GRID}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">${o}</svg>`;
}
export async function shots(jobs) {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) {
    const [x, y, w, h] = j.clip || [-340, -10, 1580, 680]; const sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out });
  }
  await b.close();
}
