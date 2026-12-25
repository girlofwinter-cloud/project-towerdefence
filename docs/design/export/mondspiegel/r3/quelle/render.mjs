import fs from 'fs';
import { compose, view, D, SCENE } from './compose.mjs';
import { wrap } from './lib.mjs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
export async function shots(jobs) { const b = await chromium.launch(); const p = await b.newPage(); for (const j of jobs) { const [x, y, w, h] = j.clip || [-340, -10, 1580, 680], sc = j.scale || 1; await p.setViewportSize({ width: Math.round(w * sc), height: Math.round(h * sc) }); await p.setContent(`<body style="margin:0">${j.svg.replace(/viewBox="-340 -10 1580 680" width="1580" height="680"/, `viewBox="${x} ${y} ${w} ${h}" width="${Math.round(w * sc)}" height="${Math.round(h * sc)}"`)}</body>`); await p.screenshot({ path: j.out }); } await b.close(); }
if (process.argv[1].endsWith('render.mjs')) {
  fs.writeFileSync(D + 'mondspiegel-scene.svg', wrap(SCENE));
  await shots([
    { svg: compose({ aktiv: 1 }), out: D + 'vorschau-1280.png', ...view(1280, 800) },
    { svg: compose({ aktiv: 3 }), out: D + 'vorschau-1920.png', ...view(1920, 1080) },
    { svg: compose({ aktiv: 4 }), out: D + 'vorschau-2560.png', ...view(2560, 1440) },
    { svg: compose({ aktiv: 2, vision: .95 }), out: D + 'vorschau-844.png', ...view(844, 390) },
  ]);
}
