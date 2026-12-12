import { chromium } from '/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs';
const O = '/private/tmp/claude-501/s/241141583913/scratchpad/weltkarte/v3/out/';
const [name, x, y, w, h, vw, vh] = process.argv.slice(2);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +vw, height: +vh }, deviceScaleFactor: 2 });
await p.goto('file://' + O + 'preview.html'); await p.waitForTimeout(400);
await p.screenshot({ path: O + name + '.png', clip: { x: +x, y: +y, width: +w, height: +h } }); await b.close();
