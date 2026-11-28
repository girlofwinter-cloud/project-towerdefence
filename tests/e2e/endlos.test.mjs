// Browser-Test B-220: Endlos-Modus in der Kartenauswahl (nach einem Sieg wählbar), HUD ohne „/ 20“, Fortsetzen.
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

// Erste Karte im Normalmodus gewonnen, Endlos-Rekord 9; zweite Karte nur gespielt (Endlos gesperrt)
const [M0, M1] = MAP_ORDER;
const PROGRESS = { maps: { [M0]: { bestWave: MAX_WAVES, stars: 2 }, [M1]: { bestWave: 6, stars: 0 } }, endless: { [M0]: { bestWave: 9 } } };
async function open(viewport, phone = false) {
  const ctx = await browser.newContext({ viewport, reducedMotion: 'reduce', ...(phone ? { hasTouch: true, isMobile: true } : {}) });
  await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('seeded', '1'); } }, [PROGRESS_KEY, JSON.stringify(PROGRESS)]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#start-screen:not([hidden]) .map-card');
  await page.click('.start-mode [data-mode="endless"]');
  return { ctx, page, errors };
}
const box = (page, sel) => page.locator(sel).first().boundingBox();
const inside = (a, b) => a.x >= b.x - 0.5 && a.y >= b.y - 0.5 && a.x + a.width <= b.x + b.width + 0.5 && a.y + a.height <= b.y + b.height + 0.5;

test('B-220 1280x800: Endlos wählbar nach Sieg, HUD ohne „/ 20“, Lauf gespeichert und fortsetzbar', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 });
  assert.equal(await page.locator('.start-mode [data-mode="endless"]').getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('#start-screen .start-title').textContent(), 'Endlos');
  assert.equal(await page.locator('#start-screen .start-sub').textContent(), 'Wie weit kommst du?');
  // drei Knöpfe passen in die Kopf-Plakette
  const head = await box(page, '.start-head');
  for (const b of await page.locator('.start-mode button').all()) assert.ok(inside(await b.boundingBox(), head));
  assert.ok(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight), 'kein Scrollen');
  // erste Karte offen mit Rekord, zweite gesperrt
  assert.match(await page.locator(`.map-card[data-map="${M0}"] .map-best`).textContent(), /Rekord: Welle 9/);
  assert.equal(await page.locator(`.map-card[data-map="${M1}"]`).isDisabled(), true);
  assert.match(await page.locator(`.map-card[data-map="${M1}"]`).textContent(), /Gewinne die Karte erst im Normalmodus/);
  assert.equal(await page.locator(`.map-run[data-map="${M0}"][data-run="resume"]`).count(), 0);
  // neuer Lauf: HUD zeigt die Welle ohne „/ 20“, dafür den Rekord
  await page.click(`.map-run[data-map="${M0}"][data-run="new"]`);
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal(await page.evaluate(() => window.__game().mode), 'endless');
  const wave = await page.locator('#wave').textContent();
  assert.doesNotMatch(wave, new RegExp(`/ ${MAX_WAVES}`));
  assert.match(wave, /Rekord 9/);
  assert.match(await page.locator('#wave-preview').textContent(), /^Kommt: .+ – \d+× /);
  // eine Welle im Schnelldurchlauf beenden -> Lauf gespeichert, Karte zeigt „Fortsetzen (Welle 1)“
  await page.evaluate(() => {
    const s = window.__game();
    s.gold = 0;
    document.getElementById('start-wave').click();
  });
  await page.waitForFunction(() => window.__game().wave === 1 && window.__game().waveActive);
  await page.evaluate(() => { const s = window.__game(); s.spawnQueue.length = 0; s.enemies.length = 0; for (const g of s.graveyards || []) g.queue.length = 0; });
  await page.waitForFunction(() => !window.__game().waveActive);
  await page.waitForFunction(() => (localStorage.getItem('td-endless-v1') || '').includes('"wave":1'));
  await page.click('#menu-maps');
  await page.waitForSelector('#start-screen:not([hidden]) .map-card');
  const resume = page.locator(`.map-run[data-map="${M0}"][data-run="resume"]`);
  assert.match(await resume.textContent(), /Fortsetzen \(Welle 1\)/);
  page.once('dialog', (d) => d.accept());
  await resume.click();
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.deepEqual(await page.evaluate(() => [window.__game().mode, window.__game().wave]), ['endless', 1]);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-220 Handy quer 844x390 und 667x375: Umschalter mit drei Knöpfen passt, Karten ohne Scrollen', async () => {
  for (const viewport of [{ width: 844, height: 390 }, { width: 667, height: 375 }]) {
    const { ctx, page, errors } = await open(viewport, true);
    const head = await box(page, '.start-head');
    const modes = await box(page, '.start-mode');
    assert.ok(inside(modes, head), `Umschalter in der Plakette (${viewport.width})`);
    for (const b of await page.locator('.start-mode button').all()) {
      const r = await b.boundingBox();
      assert.ok(inside(r, modes) && r.height >= 44, `Knopf ${r.width}x${r.height}`);
    }
    const counter = await box(page, '.badge-count');
    assert.ok(modes.x + modes.width <= counter.x + 0.5, 'Umschalter überlappt den Zähler nicht');
    const card = await box(page, `.map-card[data-map="${M0}"]`);
    const run = await box(page, `.map-run[data-map="${M0}"]`);
    assert.ok(run.y + run.height <= card.y + card.height + 0.5 && run.height >= 44, 'Knopf „Neu“ auf der Karte');
    assert.ok(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth <= innerWidth), 'kein Scrollen');
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});
