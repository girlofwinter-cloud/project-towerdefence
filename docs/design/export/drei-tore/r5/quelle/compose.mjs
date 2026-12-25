import fs from 'fs';
import { szene } from './scene.mjs';
import { seitenkopf, mittelkopf } from './koepfe.mjs';
export const D = new URL('../', import.meta.url).pathname;
export const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
export const SZENE = process.env.RUNEN ? fs.readFileSync(D + 'drei-tore-scene.svg', 'utf8').replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '') : szene().toString();
export const KOPF = { links: seitenkopf(1), oben: mittelkopf(), rechts: seitenkopf(-1) };
export const wrap = (body, vb = '-340 -10 1580 680', w = 1580, h = 680) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${body}</svg>`;
export const view = (W, H) => { const k = H / 660; return { clip: [450 - W / k / 2, 0, W / k, 660], scale: k }; };
export const kopf = (k, z = 0) => { const K = KOPF[k]; const d = k === 'oben' ? { ober: 30, unter: -14 } : { ober: 20, unter: -22 };
  return K.fels + K.hinten
    + (k === 'oben' ? (z > 0 ? `<g transform="translate(0 ${d.unter * z + 14})" opacity="${Math.min(1, z * 2)}">${K.unter}</g>` : '') : `<g transform="translate(0 ${d.unter * z})">${K.unter}</g>`)
    + `<g transform="translate(0 ${d.ober * z})">${K.ober}${z > .5 ? K['auge-zu'] : K.auge}</g>`; };
export const KOEPFE = (zu = {}) => ['links', 'oben', 'rechts'].map((k) => kopf(k, zu[k] || 0)).join('');
export async function shots(jobs, b0) {
  const b = b0 || await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) { const [x, y, w, h] = j.clip || [-340, -10, 1580, 680], sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0;overflow:hidden">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out }); }
  await p.close(); if (!b0) await b.close();
}
