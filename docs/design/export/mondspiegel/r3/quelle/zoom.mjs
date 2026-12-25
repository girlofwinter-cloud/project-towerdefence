import { compose, D } from './compose.mjs';
import { shots } from './render.mjs';
const s = compose({ aktiv: 2, vision: 1 });
await shots([['z1', [-20, 160, 300, 230]], ['z2', [330, 390, 260, 200]], ['z3', [-60, -8, 480, 240]], ['z4', [640, 380, 280, 260]], ['z5', [380, -8, 520, 240]]].map(([n, clip]) => ({ svg: s, out: D + `shots/${n}.png`, clip, scale: 2.4 })));
import fs from 'fs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 1150 } });
await p.setContent(`<body style="margin:0;background:#000;display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start">${['z1', 'z2', 'z3', 'z4', 'z5'].map((n) => `<img height="560" src="data:image/png;base64,${fs.readFileSync(D + `shots/${n}.png`).toString('base64')}">`).join('')}</body>`);
await p.screenshot({ path: D + 'shots/zoom.png', fullPage: true }); await b.close();
