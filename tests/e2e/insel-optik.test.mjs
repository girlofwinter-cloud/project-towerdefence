// Browser-Test B-381b: Insel-Optik auf fünf Geräten (kein Scrollen, Tippziele >= 44, Leiste unten, Rahmen), Weiterspielen in einem Klick.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { PROGRESS_KEY, MAX_WAVES } from '../../src/config.js';
import { MAP_ORDER } from '../../src/progress.js';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

let server, browser, url;
before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  url = `http://localhost:${server.address().port}/`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

const route = ['meadow', 'ice', 'volcano', 'graveyard', 'fork', 'mine', 'coast', 'pirates'];
async function open(viewport, progress) {
  const ctx = await browser.newContext({ viewport });
  await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('seeded')) { if (v) localStorage.setItem(k, v); sessionStorage.setItem('seeded', '1'); } }, [PROGRESS_KEY, progress && JSON.stringify(progress)]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#start-screen:not([hidden]) .world-place.current');
  return { ctx, page, errors };
}

for (const [width, height] of [[1280, 800], [1920, 1080], [2560, 1440], [844, 390], [667, 375]]) {
  test(`B-381b ${width}x${height}: kein Scrollen, Leiste unten, alle Knöpfe >= 44, Ton/Hilfe/Vollbild in der Leiste`, async () => {
    const { ctx, page, errors } = await open({ width, height }, null);
    const info = await page.evaluate(() => {
      const bar = document.querySelector('.world-bar').getBoundingClientRect();
      const small = [...document.querySelectorAll('#start-screen button:not(.world-place), #start-screen .help summary')].filter((e) => e.checkVisibility()).map((e) => [e.className || e.id, e.getBoundingClientRect()]).filter(([, r]) => r.width < 43.5 || r.height < 43.5).map(([c]) => c);
      const inBar = ['#sound', '.cos-open', '#enemy-book-open', '.worlds-open', '.world-continue'].every((s) => document.querySelector('.world-bar')?.contains(document.querySelector(s)));
      return { sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight, barBottom: bar.bottom, barTop: bar.top, small, inBar, bubble: !!document.querySelector('.wp-bubble')?.checkVisibility() };
    });
    assert.equal(info.sw, width); assert.equal(info.sh, height);
    assert.deepEqual(info.small, []);
    assert.ok(info.inBar, 'Knöpfe in der Leiste');
    assert.ok(info.barBottom <= height && info.barTop > height / 2);
    assert.equal(info.bubble, width > 900, 'Sprechblase nur auf Desktop');
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

test('B-381b Weiterspielen: ein Klick startet das nächste Ziel, Ton/Hilfe/Vollbild kehren danach ins Spiel zurück', async () => {
  const progress = { maps: { meadow: { bestWave: MAX_WAVES, stars: 3 } }, tutorialDone: true };
  const { ctx, page, errors } = await open({ width: 1280, height: 800 }, progress);
  assert.equal(await page.locator('.world-continue').textContent(), 'Weiterspielen');
  await page.click('.world-continue');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal(await page.evaluate(() => window.__game().mapId), 'ice');
  assert.equal(await page.evaluate(() => !!document.querySelector('.top-buttons').closest('.world-bar')), false, 'Knöpfe zurück im Spiel');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-381b alles geschafft: "Sterne sammeln" bei fehlenden Sternen, "Karte wählen" bei vollen Sternen, jeweils ohne Fehler', async () => {
  const mk = (iceStars) => ({ maps: Object.fromEntries(MAP_ORDER.filter((id) => route.includes(id)).map((id) => [id, { bestWave: MAX_WAVES, stars: id === 'ice' ? iceStars : 3 }])), actTwoSeen: true, tutorialDone: true });
  let r = await open({ width: 844, height: 390 }, mk(1));
  assert.equal(await r.page.locator('.world-continue').textContent(), 'Sterne sammeln');
  assert.equal(await r.page.locator('.wp-ring.collect').count(), 1);
  assert.deepEqual(r.errors, []);
  await r.ctx.close();
  r = await open({ width: 844, height: 390 }, mk(3));
  assert.equal(await r.page.locator('.world-continue').textContent(), 'Karte wählen');
  assert.equal(await r.page.locator('.wp-ring.collect').count(), 0);
  await r.ctx.close();
});
