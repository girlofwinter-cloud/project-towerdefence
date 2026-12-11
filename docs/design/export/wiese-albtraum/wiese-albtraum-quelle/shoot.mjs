// Spiel-Prüfbild: Szene-SVG als Hintergrund der Wiese, Türme/Gegner als Platzhalter. node shoot.mjs <svg> <prefix>
import fs from 'node:fs'; import { createRequire } from 'node:module';
const require = createRequire('/Users/yuki/project-towerdefence/package.json'); const { chromium } = require('playwright');
const RT = new URL('../../../../../', import.meta.url).pathname.replace(/\/$/, '');
const { createServer } = await import(RT + '/scripts/serve.mjs');
const [scenePath, outPrefix] = process.argv.slice(2);
const svg = fs.readFileSync(scenePath, 'utf8');
const server = createServer(); await new Promise((r) => server.listen(0, r));
const url = `http://localhost:${server.address().port}/`;
const browser = await chromium.launch();
const sizes = { 1280: [1280, 800], 1920: [1920, 1080], 2560: [2560, 1440], 844: [844, 390] };
const OBST = JSON.parse(process.env.OBST || '[[8,1],[2,0],[3,0],[2,1],[3,1],[14,0],[15,0],[14,1],[15,1],[18,6],[12,12],[7,12],[8,12],[7,13],[8,13],[19,10],[19,12]]');
for (const k of (process.env.SIZES || '1280,1920,2560,844').split(',')) {
  const [w, h] = sizes[k]; const mobile = w < 900;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: mobile, isMobile: mobile, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); page.on('pageerror', (e) => console.log('ERR', e.message));
  await page.route('**/src/config.js', async (route) => {
    const r = await route.fetch(); let t = await r.text();
    t = t.replace('paintedWater: MEADOW_PAINTED_WATER,', 'paintedWater: MEADOW_PAINTED_WATER, noCastle: true,').replace(/(MEADOW_PAINTED_WATER, noCastle: true,[\s\S]*?)theme: \{ painted: true \},/, "$1theme: { painted: { scene: 'wdev' } },").replace('obstacles: [[8, 1], [12, 12]],', 'obstacles: ' + JSON.stringify(OBST) + ',');
    await route.fulfill({ response: r, body: t, contentType: 'text/javascript' });
  });
  await page.route('**/src/painted-pirates.js', async (route) => {
    const r = await route.fetch(); let t = await r.text();
    t = t.replace('const SCENES = {', 'const SCENES = { wdev: ' + JSON.stringify(svg) + ',');
    await route.fulfill({ response: r, body: t, contentType: 'text/javascript' });
  });
  await page.goto(url + '?test'); await page.waitForSelector('#tp-map');
  await page.selectOption('#tp-map', 'meadow'); await page.check('#tp-gold'); await page.click('#tp-new'); await page.waitForTimeout(1500);
  const mode = process.env.MODE || 'few';
  const W = [[-1, 2], [5, 2], [5, 8], [11, 8], [11, 3], [16, 3], [16, 11], [20, 11]];
  const P = new Set(); for (let i = 1; i < W.length; i++) { const [a, b] = W[i - 1], [c, d] = W[i]; for (let x = Math.min(a, c); x <= Math.max(a, c); x++) for (let y = Math.min(b, d); y <= Math.max(b, d); y++) P.add(x + ',' + y); }
  const water = new Set(['1,0', '1,1', '1,3', '0,3', '0,4', '0,11', '1,11', '2,11', '3,11', '0,12', '1,12', '2,12', '3,12']); const ob = new Set(OBST.map((p) => p.join(','))); const fl = new Set(['0,3']);
  let tw = []; let free = 0;
  for (let x = 0; x < 20; x++) for (let y = 0; y < 14; y++) { const key = x + ',' + y; if (P.has(key) || water.has(key) || ob.has(key) || fl.has(key)) continue; free++; let adj = false; for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) if (P.has((x + dx) + ',' + (y + dy))) adj = true; if (mode === 'all' && adj && (x + y) % 2 === 0) tw.push([['arrow', 'cannon', 'frost', 'sniper'][(x * y) % 4], x, y]); }
  if (mode === 'few') tw = [['arrow', 4, 4], ['cannon', 6, 6], ['frost', 10, 6], ['sniper', 12, 4], ['arrow', 17, 8], ['cannon', 15, 10]];
  console.log('Bauplätze (frei, ohne Weg/Wasser/Hindernis/Fahne):', free, 'Weg', P.size);
  await page.evaluate(async (list) => { const g = await import('/src/game.js'); const st = window.__game(); st.gold = 99999; for (const [t, c, r] of list) { try { g.buildTower(st, t, c, r); } catch (e) { console.log('x', t, c, r); } } }, tw);
  if (process.env.SPAWN) await page.evaluate(async () => { const g = await import('/src/game.js'); const st = window.__game(); ['grunt', 'runner', 'tank', 'shielded', 'mage', 'beetle', 'bat', 'grunt', 'tank', 'runner'].forEach((t, i) => { try { const e = g.spawnEnemy(st, t, 8, 0); e.dist = 60 + i * 120; e.speed = 0; } catch (err) { console.log(t, err.message); } }); });
  await page.waitForTimeout(700);
  await page.addStyleTag({ content: '#test-panel{display:none!important}' }); await page.waitForTimeout(400);
  await page.screenshot({ path: `${outPrefix}-${k}.png` }); await ctx.close();
}
await browser.close(); server.close();
