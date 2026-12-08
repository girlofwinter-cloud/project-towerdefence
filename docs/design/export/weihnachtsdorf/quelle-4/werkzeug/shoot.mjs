// Wegwerf-Harness: Spiel mit der Szene-SVG als gemalter Hintergrund der Karte xmas, Türme und Gegner, Screenshots.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const R = '/Users/yuki/towerdefence-weihnacht';
const require = createRequire('/Users/yuki/project-towerdefence/package.json');
const { chromium } = require('playwright');
const { createServer } = await import(R + '/scripts/serve.mjs');
const { build } = await import(R + '/tests/e2e/tile.mjs');
const [scenePath, outPrefix, mode = 'few'] = process.argv.slice(2);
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
    if (!process.env.NOSCENE) t = t.replace('theme: { painted: ICE_PAINTED },\n  },\n  // Nachtfriedhof', "theme: { painted: { ...ICE_PAINTED, scene: 'xdev' } },\n  },\n  // Nachtfriedhof");
    t = t.replace("ENEMY_ANCHORS", "ENEMY_ANCHORS");
    await route.fulfill({ response: r, body: t, contentType: 'text/javascript' });
  });
  await page.route('**/src/painted-pirates.js', async (route) => {
    const r = await route.fetch(); let t = await r.text();
    t = t.replace('const SCENES = {', 'const SCENES = { xdev: ' + JSON.stringify(svg) + ',');
    await route.fulfill({ response: r, body: t, contentType: 'text/javascript' });
  });
  await page.route('**/src/skins/index.js', async (route) => {
    const body = `import test from './test.js';\nimport weihnacht from '/__skin.js';\nexport const SKIN_SETS = [test, weihnacht];\n`;
    await route.fulfill({ body, contentType: 'text/javascript' });
  });
  await page.route('**/__skin.js', async (route) => route.fulfill({ body: fs.readFileSync(process.env.SKIN || R + '/docs/design/export/weihnachtsdorf/weihnacht.js', 'utf8'), contentType: 'text/javascript' }));
  await page.goto(url + '?test&skin=weihnacht');
  await page.waitForSelector('#tp-map');
  await page.selectOption('#tp-map', 'xmas');
  await page.check('#tp-gold');
  if (process.env.WAVEN) await page.fill('#tp-wave', process.env.WAVEN);
  await page.click('#tp-new');
  await page.waitForTimeout(1500);
  const set = {
    few: [['arrow', 6, 3], ['cannon', 5, 6], ['frost', 9, 6], ['sniper', 10, 7], ['lightning', 14, 4], ['cannon', 14, 9], ['arrow', 2, 7]],
  };
  const tw = process.env.NOTOWERS ? [] : set.few;
  for (const [t, c, r] of tw) { try { await build(page, t, c, r); } catch (e) { console.log('build fail', t, c, r, e.message.slice(0, 80)); } }
  if (process.env.SPAWN) {
    await page.evaluate(async () => {
      const g = await import('/src/game.js'); const st = window.__game();
      const types = ['grunt', 'runner', 'tank', 'shielded', 'healer', 'mage', 'boss', 'skeleton', 'beetle', 'bat', 'grunt', 'tank'];
      types.forEach((t, i) => { try { const e = g.spawnEnemy(st, t, 8, i % 2); e.dist = 70 + Math.floor(i / 2) * 150 + (i % 2) * 40; e.speed = 0; } catch (err) { console.log(t, err.message); } });
    });
    await page.waitForTimeout(600);
  }
  if (!process.env.NOWAVE) {
    await page.keyboard.press('Space');
    await page.waitForTimeout(Number(process.env.WAIT || 9000));
  }
  await page.waitForTimeout(500);
  await page.addStyleTag({ content: '#test-panel{display:none!important}' });
  await page.waitForTimeout(200);
  if (process.env.PROBE) console.log(await page.evaluate(() => { const o = []; for (const x of [89, 90, 91, 92]) { const e = document.elementFromPoint(x, 400); o.push(x + ' ' + (e && (e.tagName + '#' + e.id + '.' + e.className)) + ' ' + (e && getComputedStyle(e).outlineColor + ' ' + getComputedStyle(e).borderLeftColor + ' ' + getComputedStyle(e).boxShadow)); } return o.join('\n'); }));
  await page.screenshot({ path: `${outPrefix}-${k}.png` });
  await ctx.close();
}
await browser.close(); server.close();
