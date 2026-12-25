import fs from 'fs';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const D = '/private/tmp/claude-501/s/470520097575/scratchpad/designs/sechster-stuhl-r3/';
let h = fs.readFileSync(D + 'flaeche/project/Main.dc.html', 'utf8');
h = h.replace('<script src="./support.js"></script>', '').replace(/<script type="text\/x-dc"[\s\S]*<\/script>/, '').replace(/<sc-if value="\{\{ (welle|schreck) \}\}"[^>]*>[\s\S]*?<\/sc-if>/g, '').replace(/<\/?sc-if[^>]*>/g, '').replace(/\{\{ \w+ \}\}/g, '')
  .replace('/_blob/1cdbe9e0bf32853125665514c2fa81ff', D + 'sechster-stuhl-scene.svg').replace('/_blob/8ed7a789613b23973611ac5ddd1bc20a', D + 'quelle/ov-unten.png');
fs.writeFileSync(D + 'quelle/fcheck.html', h);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 880 } });
await p.goto('file://' + D + 'quelle/fcheck.html'); await p.waitForTimeout(1500); await p.screenshot({ path: D + 'quelle/fcheck.png' }); await b.close();
