import { chromium } from '/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs';
const O = '/private/tmp/claude-501/s/241141583913/scratchpad/weltkarte/v3/out/';
const [name, x, y, w, h] = process.argv.slice(2); const file = process.argv[7] || 'test.html';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2400, height: 1200 }, deviceScaleFactor: 2 });
await p.goto('file://' + O + file); await p.waitForTimeout(400);
await p.screenshot({ path: O + name + '.png', clip: { x: +x, y: +y, width: +w, height: +h } }); await b.close();
