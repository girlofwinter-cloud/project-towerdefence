// Browser-Test B-381b: Insel-Optik auf fünf Geräten (kein Scrollen, Tippziele >= 44, Leiste unten, Rahmen), Weiterspielen in einem Klick.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { openIsland } from './tile.mjs';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { BADGE_TIERS, PROGRESS_KEY, MAX_WAVES } from '../../src/config.js';
import { MAP_ORDER, nightmareRoute } from '../../src/progress.js';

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
async function open(viewport, progress, { island = true } = {}) {
  const ctx = await browser.newContext({ viewport });
  await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('seeded')) { if (v) localStorage.setItem(k, v); sessionStorage.setItem('seeded', '1'); } }, [PROGRESS_KEY, progress && JSON.stringify(progress)]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#worlds-view:not([hidden])');
  if (island) await openIsland(page);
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
  await r.page.getByRole('button', { name: 'Karte wählen', exact: true }).click();
  await r.page.locator('#world-card .book-play').waitFor();
  assert.equal(await r.page.evaluate(() => document.activeElement?.classList.contains('book-play')), true);
  assert.deepEqual(r.errors, []);
  await r.ctx.close();
});

const completed = {
  maps: Object.fromEntries([...route, 'caravan'].map((id) => [id, { bestWave: MAX_WAVES, stars: 3 }])), // B-387: auch die Karawanenrast ist gewonnen, sonst führt Weiterspielen dorthin
  nightmare: Object.fromEntries(nightmareRoute().map(({ map }) => [map, { bestWave: MAX_WAVES, won: true, badge: BADGE_TIERS.length }])),
  actTwoSeen: true,
  tutorialDone: true,
  lastMap: 'pirates',
};

for (const viewport of [{ width: 1280, height: 800 }, { width: 667, height: 375 }, { width: 320, height: 700 }]) {
  test(`Weltstart und gemeinsame Leiste bei ${viewport.width}x${viewport.height}`, async () => {
    const { ctx, page, errors } = await open(viewport, completed, { island: false });
    await page.waitForSelector('.worlds-art > svg');
    assert.equal(await page.locator('#world .world-place.current').isVisible(), false);
    const tools = page.locator('.world-bar .wb-tools');
    await tools.evaluate((el) => { el.dataset.testShared = 'true'; });
    const checkTools = () => tools.evaluate((el) => {
      const buttons = [...el.querySelectorAll('button, summary')].filter((b) => b.checkVisibility());
      return buttons.map((b) => {
        const { x, y, width, height } = b.getBoundingClientRect();
        const hit = document.elementFromPoint(x + width / 2, y + height / 2);
        return { x, y, width, height, clickable: b.contains(hit) };
      });
    });
    const before = await checkTools();
    assert.ok(before.every(({ width, height, clickable }) => width >= 44 && height >= 44 && clickable));
    await openIsland(page);
    assert.deepEqual(await checkTools(), before);
    assert.equal(await tools.getAttribute('data-test-shared'), 'true');
    await page.locator('#sound').click();
    const music = page.locator('#vol-music');
    const beforeVolume = Number(await music.inputValue());
    await music.press('ArrowLeft');
    assert.ok(Number(await music.inputValue()) < beforeVolume);
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Karte der Welten', exact: true }).click();
    await page.locator('#sound').click();
    assert.equal(await page.locator('#sound-pop').isVisible(), true);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#sound-pop').isVisible(), false);
    assert.equal(await page.locator('#worlds-view').isVisible(), true);
    await page.getByRole('radio', { name: 'Akt I', exact: true }).focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.getByRole('radio', { name: 'Akt II', exact: true }).getAttribute('aria-checked'), 'true');
    assert.equal(await page.locator('#worlds-view').getAttribute('data-night'), 'true');
    await page.keyboard.press('ArrowLeft');
    await page.getByRole('button', { name: 'Karte wählen', exact: true }).click();
    await page.locator('#world-card .book-play').waitFor();
    assert.equal(await page.locator('.world-place.current').getAttribute('data-map'), 'pirates');
    await page.reload();
    await page.locator('#worlds-view:not([hidden])').waitFor();
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

test('Weiterspielen von der Weltkarte öffnet das Kartenblatt des nächsten Ziels', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 }, null, { island: false });
  await page.getByRole('button', { name: 'Weiterspielen: Wiese' }).click();
  await page.locator('#world-card .book-play').waitFor();
  assert.equal(await page.locator('#world-card-name').textContent(), 'Wiese');
  await page.getByRole('button', { name: 'Spielen', exact: true }).click();
  await page.locator('#start-screen').waitFor({ state: 'hidden' });
  assert.equal(await page.evaluate(() => window.__game().mapId), 'meadow');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('Sonderinseln auf der Weltkarte bleiben im schmalen Hochformat einzeln antippbar', async () => {
  const { ctx, page, errors } = await open({ width: 320, height: 700 }, null, { island: false });
  for (const id of ['xmas', 'race', 'manta']) {
    await page.locator(`.atlas-special[data-map="${id}"]`).click({ position: { x: 45, y: 22 } });
    await page.locator('#world-card').waitFor();
    assert.ok(await page.locator('#world-card .book-play').count(), `Tafel von ${id} direkt auf der Weltkarte`);
    await page.click('#world-card .wc-close');
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});
