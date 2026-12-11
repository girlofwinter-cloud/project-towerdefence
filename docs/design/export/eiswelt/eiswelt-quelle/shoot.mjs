// Spiel-Prüfbild: Szene-SVG als Hintergrund der Eiswelt, Türme/Gegner als Platzhalter. node shoot.mjs <svg> <prefix>
import fs from 'node:fs'; import { createRequire } from 'node:module';
const require = createRequire(new URL('../../../../../package.json', import.meta.url).pathname); const { chromium } = require('playwright');
const RT = new URL('../../../../../', import.meta.url).pathname.replace(/\/$/, '');
const { createServer } = await import(RT + '/scripts/serve.mjs');
const [scenePath, outPrefix] = process.argv.slice(2);
const svg = fs.readFileSync(scenePath, 'utf8');
const server = createServer(); await new Promise((r) => server.listen(0, r));
const url = `http://localhost:${server.address().port}/`;
const browser = await chromium.launch();
const sizes = { 1280: [1280, 800], 1920: [1920, 1080], 2560: [2560, 1440], 844: [844, 390] };
const OBST = JSON.parse(process.env.OBST);
for (const k of (process.env.SIZES || '1280,1920,2560,844').split(',')) {
  const [w, h] = sizes[k]; const mobile = w < 900;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: mobile, isMobile: mobile, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); page.on('pageerror', (e) => console.log('ERR', e.message));
  await page.route('**/src/config.js', async (route) => {
    const r = await route.fetch(); let t = await r.text();
    t = t.replace('painted: ICE_PAINTED,', "painted: { ...ICE_PAINTED, scene: 'edev', noCastle: true },").replace('obstacles: [[2, 2], [9, 12], [16, 12]],', 'obstacles: ' + JSON.stringify(OBST) + ',');
    await route.fulfill({ response: r, body: t, contentType: 'text/javascript' });
  });
  await page.route('**/src/painted-pirates.js', async (route) => {
    const r = await route.fetch(); let t = await r.text();
    t = t.replace('const SCENES = {', 'const SCENES = { edev: ' + JSON.stringify(svg) + ',');
    await route.fulfill({ response: r, body: t, contentType: 'text/javascript' });
  });
  await page.goto(url + '?test'); await page.waitForSelector('#tp-map');
  await page.selectOption('#tp-map', 'ice'); await page.check('#tp-gold'); await page.click('#tp-new'); await page.waitForTimeout(1500);
  const mode = process.env.MODE || 'few';
  const W = [[-1, 12], [4, 12], [4, 7], [9, 7], [9, 1], [14, 1], [14, 9], [17, 9], [17, 4], [20, 4]];
  const P = new Set(); for (let i = 1; i < W.length; i++) { const [a, b] = W[i - 1], [c, d] = W[i]; for (let x = Math.min(a, c); x <= Math.max(a, c); x++) for (let y = Math.min(b, d); y <= Math.max(b, d); y++) P.add(x + ',' + y); }
  const ob = new Set(OBST.map((p) => p.join(','))); const fl = new Set(['0,10']);
  let tw = []; let free = 0;
  for (let x = 0; x < 20; x++) for (let y = 0; y < 14; y++) { const key = x + ',' + y; if (P.has(key) || ob.has(key) || fl.has(key)) continue; free++; let adj = false; for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) if (P.has((x + dx) + ',' + (y + dy))) adj = true; if (mode === 'all' && adj && (x + y) % 2 === 0) tw.push([['arrow', 'cannon', 'frost', 'sniper'][(x * y) % 4], x, y]); }
  if (mode === 'few') tw = [['arrow', 3, 10], ['cannon', 6, 6], ['frost', 10, 6], ['sniper', 12, 2], ['arrow', 17, 7], ['cannon', 15, 10]];
  console.log('Bauplätze (frei, ohne Weg/Hindernis/Fahne):', free, 'Weg', P.size);
  await page.evaluate(async (list) => { const g = await import('/src/game.js'); const st = window.__game(); st.gold = 99999; for (const [t, c, r] of list) { try { g.buildTower(st, t, c, r); } catch (e) { console.log('x', t, c, r); } } }, tw);
  if (process.env.SPAWN) await page.evaluate(async () => { const g = await import('/src/game.js'); const st = window.__game(); ['grunt', 'runner', 'tank', 'shielded', 'mage', 'beetle', 'bat', 'grunt', 'tank', 'runner'].forEach((t, i) => { try { const e = g.spawnEnemy(st, t, 8, 0); e.dist = 60 + i * 120; e.speed = 0; } catch (err) { console.log(t, err.message); } }); });
  await page.waitForTimeout(700);
  await page.addStyleTag({ content: '#test-panel{display:none!important}' }); await page.waitForTimeout(400);
  await page.screenshot({ path: `${outPrefix}-${k}.png` }); await ctx.close();
}
await browser.close(); server.close();
