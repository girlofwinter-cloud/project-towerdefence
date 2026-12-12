import { chromium } from '/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs';
import fs from 'fs';
const O = '/private/tmp/claude-501/s/241141583913/scratchpad/weltkarte/v3/out/';
const act = process.argv[2] || '1';
const html = `<html><body style="margin:0;background:#000"><div style="position:relative;width:2400px;height:1200px"><img src="file://${O}weltkarte-scene.svg" style="position:absolute;left:0;top:0;width:2400px;height:1200px">${act==='2'?`<img src="file://${O}weltkarte-akt2-delta.svg" style="position:absolute;left:0;top:0;width:2400px;height:1200px">`:''}</div></body></html>`;
fs.writeFileSync(O + 'test.html', html);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2400, height: 1200 } });
await p.goto('file://' + O + 'test.html'); await p.waitForTimeout(500);
await p.screenshot({ path: O + `scene-a${act}.png` }); await b.close();
