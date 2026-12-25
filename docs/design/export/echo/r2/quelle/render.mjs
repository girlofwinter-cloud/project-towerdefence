import fs from 'fs';
import { wrap } from './lib.mjs';
import { szene } from './scene.mjs';
export const D = new URL('../', import.meta.url).pathname;
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
export const view = (W, H) => { const k = H / 660, w = W / k; return { clip: [450 - w / 2, 0, w, 660], scale: k }; };
export async function shots(jobs) { const b = await chromium.launch(); const p = await b.newPage(); for (const j of jobs) { const [x, y, w, h] = j.clip || [-340, -10, 1580, 680], sc = j.scale || 1; await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) }); await p.setContent(`<body style="margin:0">${j.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`); await p.screenshot({ path: j.out }); } await b.close(); }
if (process.argv[1].endsWith('render.mjs')) {
  const s = wrap(szene()); fs.writeFileSync(D + 'echo-scene.svg', s); console.log('kB', s.length >> 10, /NaN|undefined/.test(s));
  await shots([{ svg: s, out: D + 'quelle/q.png', ...view(1280, 800) }]);
}
