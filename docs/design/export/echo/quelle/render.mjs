import fs from 'fs';
import { VB, wrap, FIG, POS } from './gen.mjs';
const D = new URL('../', import.meta.url).pathname;
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
export const inner = () => fs.readFileSync(D + 'echo-scene.svg', 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '');
export const put = (n, x, y, tf = '') => `<g transform="translate(${x} ${y})${tf}">${FIG[n]}</g>`;
export const still = () => POS['tuch-rot'].map(([x, y]) => put('tuch-rot', x, y)).join('') + POS['tuch-blau'].map(([x, y]) => put('tuch-blau', x, y)).join('') + POS.taube.map(([n, x, y], i) => put(n, x, y, i % 2 ? ' scale(-1 1)' : '')).join('') + put('eule-auge', ...POS.eule);
export const view = (W, H) => { const k = H / 660, w = W / k; return { clip: [450 - w / 2, 0, w, 660], scale: k }; };
export async function shots(jobs) {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const j of jobs) {
    const [x, y, w, h] = j.clip || VB, sc = j.scale || 1;
    await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) });
    await p.setContent(`<body style="margin:0">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`);
    await p.screenshot({ path: j.out });
  }
  await b.close();
}
if (process.argv[1]?.endsWith('render.mjs')) {
  const svg = wrap(inner() + still());
  await shots([{ svg, out: D + 'tmp/voll.png' }, { svg, out: D + 'tmp/z1.png', clip: [40, -10, 420, 310], scale: 3 }, { svg, out: D + 'tmp/z2.png', clip: [200, 390, 500, 250], scale: 2.6 }]);
}
