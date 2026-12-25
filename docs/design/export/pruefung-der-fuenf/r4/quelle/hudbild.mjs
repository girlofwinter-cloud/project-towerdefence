// Vorschau mit den echten Knopfleisten aus dem Spiel darueber (Lage wie in hud.mjs).
import fs from 'fs';
import { D } from './compose.mjs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const u = 'data:image/png;base64,' + fs.readFileSync(D + 'vorschau-1280.png').toString('base64');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 200 } });
const box = (x, y, w, h) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#a4672fcc;border:3px solid #2b1a10;border-radius:14px;box-sizing:border-box"></div>`;
await p.setContent(`<body style="margin:0"><img src="${u}" style="display:block">${box(155, 2, 394, 56)}${box(853, 6, 272, 48)}`);
await p.screenshot({ path: D + 'tmp/hud-lage.png' }); await b.close();
