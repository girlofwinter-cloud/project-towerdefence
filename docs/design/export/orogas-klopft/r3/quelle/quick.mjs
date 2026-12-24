import fs from 'fs'; import { chromium } from '/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs';
const D = new URL('../', import.meta.url).pathname;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
const svg = fs.readFileSync(D + 'orogas-klopft-scene.svg', 'utf8').replace(/viewBox="[^"]*" width="\d+" height="\d+"/, 'viewBox="-78 0 1056 660" width="1280" height="800"');
await p.setContent('<body style="margin:0">' + svg); await p.screenshot({ path: D + 'shots/quick.png' }); await b.close();
