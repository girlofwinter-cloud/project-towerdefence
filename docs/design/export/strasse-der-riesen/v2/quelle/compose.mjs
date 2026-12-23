// Montage: Szene + Probe + Figuren (Grundstellung) + Türme; PNGs je Ansicht
import fs from 'fs';
import { chromium } from '../../../../../../node_modules/playwright/index.mjs';
import { P } from './figuren.mjs';
export const D = new URL('../', import.meta.url).pathname;
export const inner = (f) => fs.readFileSync(f, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
const SC = { flackern: 0.55, rauch: 0.5, blitzen: 0.45, gluehen: 1.5, kreisen: 0.9 };
export function compose({ probe = '', grid = false, fig = true } = {}) {
  let o = inner(D + 'strasse-der-riesen-scene.svg');
  if (fig) for (const list of Object.values(P)) for (const [n, x, y, cls, ph, fl] of list) {
    const lift = cls === 'rauch' ? [-ph * 4, -ph * 13] : [0, 0];
    o += `<g transform="translate(${x + lift[0]} ${y + lift[1]}) scale(${(fl ? -1 : 1) * (SC[cls] || 1)} ${SC[cls] || 1})"${cls === 'ring' && ph ? ' opacity=".4"' : ''}>${inner(D + `figures/${n}.svg`)}</g>`;
  }
  o += probe;
  if (grid) { for (let c = 0; c <= 20; c++) o += `<path d="M${50 + c * 40} 50V610" stroke="#000" stroke-opacity=".4" stroke-width="1"/>`; for (let r = 0; r <= 14; r++) o += `<path d="M50 ${50 + r * 40}H850" stroke="#000" stroke-opacity=".4" stroke-width="1"/>`; }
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
