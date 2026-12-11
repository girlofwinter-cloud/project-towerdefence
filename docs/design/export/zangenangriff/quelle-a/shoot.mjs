// Wegwerf-Harness: Szene-SVG als Hintergrund der Karte fork, Türme, Screenshots
import fs from 'node:fs';
import { createRequire } from 'node:module';
const R = '/Users/yuki/project-towerdefence';
const require = createRequire(R + '/package.json');
const { chromium } = require('playwright');
const { createServer } = await import(R + '/scripts/serve.mjs');
const { build } = await import(R + '/tests/e2e/tile.mjs');
const [scenePath, outPrefix] = process.argv.slice(2);
const svg = fs.readFileSync(scenePath, 'utf8');
const server = createServer(); await new Promise((r) => server.listen(0, r));
const url = `http://localhost:${server.address().port}/`;
const browser = await chromium.launch();
const sizes = { 1280: [1280, 800], 1920: [1920, 1080], 2560: [2560, 1440], 844: [844, 390] };
const only = (process.env.SIZES || '1280,1920,2560,844').split(',');
for (const k of only) {
  const [w, h] = sizes[k];
  const mobile = w < 900;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: mobile, isMobile: mobile, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('ERR', e.message));
  await page.route('**/src/config.js', async (route) => {
    const r = await route.fetch(); let t = await r.text();
    t = t.replace("ground: ['#d9a94e', '#c08a3c', '#8a5a2b'],", "scene: 'zdev', ground: ['#d9a94e', '#c08a3c', '#8a5a2b'],");
    await route.fulfill({ response: r, body: t, contentType: 'text/javascript' });
  });
  await page.route('**/src/painted-pirates.js', async (route) => {
    const r = await route.fetch(); let t = await r.text();
    t = t.replace('const SCENES = {', 'const SCENES = { zdev: ' + JSON.stringify(svg) + ',');
    await route.fulfill({ response: r, body: t, contentType: 'text/javascript' });
  });
  await page.goto(url + '?test');
  await page.waitForSelector('#tp-map');
  await page.selectOption('#tp-map', 'fork');
  await page.check('#tp-gold');
  await page.click('#tp-new');
  await page.waitForTimeout(1500);
  const mode = process.env.MODE || 'few';
  const sets = {
    few: [['arrow', 6, 3], ['cannon', 5, 6], ['frost', 9, 6], ['sniper', 12, 6]],
    // Türme auf allen Nachbarn des Wegs
    all: 'ALL',
    none: [],
  };
  let tw = sets[mode];
  if (tw === 'ALL') {
    const P = new Set(); const segs = [[[-1,2],[5,2],[5,5],[10,5],[10,7],[15,7],[15,2],[18,2],[18,12],[20,12]], [[-1,12],[3,12],[3,9],[10,9],[10,7]]];
    for (const s of segs) for (let i=1;i<s.length;i++){ const [a,b]=s[i-1],c=s[i]; for(let x=Math.min(a,c[0]);x<=Math.max(a,c[0]);x++)for(let y=Math.min(b,c[1]);y<=Math.max(b,c[1]);y++)P.add(x+','+y);}
    const obs=new Set(['10,1','11,2','15,11','1,6','0,0','0,10']); tw=[]; 
    for(let x=0;x<20;x++)for(let y=0;y<14;y++){ if(P.has(x+','+y)||obs.has(x+','+y))continue; let adj=false; for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++) if(P.has((x+dx)+','+(y+dy))) adj=true; if(adj&&(x+y)%2===0) tw.push([['arrow','cannon','frost','sniper'][(x+y)%4>0?(x*y)%4:0],x,y]); }
  }
  await page.evaluate(async (list) => { const g = await import('/src/game.js'); const st = window.__game(); st.gold = 99999; for (const [t, c, r] of list) { try { g.buildTower(st, t, c, r); } catch (e) { console.log('x', t, c, r, String(e).slice(0, 40)); } } }, tw);
  if (process.env.SPAWN) {
    await page.evaluate(async () => {
      const g = await import('/src/game.js'); const st = window.__game();
      const types = ['grunt', 'runner', 'tank', 'shielded', 'mage', 'beetle', 'bat', 'ember', 'grunt', 'tank'];
      types.forEach((t, i) => { try { const e = g.spawnEnemy(st, t, 8, i % 2); e.dist = 60 + Math.floor(i / 2) * 140 + (i % 2) * 40; e.speed = 0; } catch (err) { console.log(t, err.message); } });
    });
    await page.waitForTimeout(600);
  }
  await page.addStyleTag({ content: '#test-panel{display:none!important}' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outPrefix}-${k}.png` });
  await ctx.close();
}
await browser.close(); server.close();
