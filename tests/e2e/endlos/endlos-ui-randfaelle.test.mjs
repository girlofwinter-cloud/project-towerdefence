// Tester-Randfälle Block B-250 bis B-252 (Endlos-UI): sehr niedriges Querformat, Wechsel Endlos -> Normal,
// Desktop unverändert, Meilenstein ohne Zinsen, Spielende-Overlay über einer Meldung.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../../scripts/serve.mjs';
import { PROGRESS_KEY, MAX_WAVES, ENDLESS_SAVE_KEY } from '../../../src/config.js';
import { createGame } from '../../../src/game.js';
import { snapshotRun } from '../../../src/endless-save.js';
import { MAP_ORDER } from '../../../src/progress.js';
import { selectMap } from '../tile.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
let server, browser, url;
before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  url = `http://localhost:${server.address().port}/?endlos`; // Endlos für Spieler noch gesperrt (ENDLESS_RELEASED)
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

const [M0] = MAP_ORDER;
const PROGRESS = { maps: { [M0]: { bestWave: MAX_WAVES, stars: 2 } }, endless: { [M0]: { bestWave: 128, badge: 3 } } };
function savedRun(wave) {
  const s = createGame({ mapId: M0, mode: 'endless', seed: 5 });
  s.wave = wave;
  return JSON.stringify({ [M0]: { ...snapshotRun(s), inWave: false } });
}
async function open(viewport, { phone = false, run = null, progress = PROGRESS, mode = 'endless' } = {}) {
  const ctx = await browser.newContext({ viewport, reducedMotion: 'reduce', ...(phone ? { hasTouch: true, isMobile: true } : {}) });
  const seed = [[PROGRESS_KEY, JSON.stringify(progress)], ...(run ? [[ENDLESS_SAVE_KEY, run]] : [])];
  await ctx.addInitScript((pairs) => { if (!sessionStorage.getItem('seeded')) { for (const [k, v] of pairs) localStorage.setItem(k, v); sessionStorage.setItem('seeded', '1'); } }, seed);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#start-screen:not([hidden]) .map-tab.current');
  if (mode === 'endless') {
    await page.click('.start-mode [data-mode="endless"]');
    await page.waitForSelector('#start-screen.endless .book-play');
  }
  return { ctx, page, errors };
}
// B-253: Karte per Reiter wählen, der Goldknopf startet (bzw. setzt den gespeicherten Lauf fort)
async function startMap(page) {
  await selectMap(page, M0);
  await page.click('.book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
}
async function finishWave(page) {
  await page.evaluate(() => document.getElementById('start-wave').click());
  await page.waitForFunction(() => window.__game().waveActive);
  await page.evaluate(() => { const s = window.__game(); s.spawnQueue.length = 0; s.enemies.length = 0; for (const g of s.graveyards || []) g.queue.length = 0; });
  await page.waitForFunction(() => !window.__game().waveActive);
}
const box = (page, sel) => page.locator(sel).first().boundingBox();
const inside = (a, b) => a.x >= b.x - 0.5 && a.y >= b.y - 0.5 && a.x + a.width <= b.x + b.width + 0.5 && a.y + a.height <= b.y + b.height + 0.5;
const noScroll = (page) => page.evaluate(() => document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth <= innerWidth);
const shot = (page, name) => page.screenshot({ path: `${process.env.SHOT_DIR || '/tmp'}/${name}.png` }).catch(() => {});
// Welle-Zahl und <small> nebeneinander (gleiche Zeile) oder untereinander
const sameLine = (w, s) => Math.abs((w.y + w.height) - (s.y + s.height)) < 8 && s.y < w.y + w.height - 4;

test('B-252 Randfall 640x360 (sehr niedrig): Welle 115, Rekord 128 unter der Zahl, alles in der HUD-Plakette, kein Scrollen', async () => {
  const { ctx, page, errors } = await open({ width: 640, height: 360 }, { phone: true, run: savedRun(115) });
  await startMap(page);
  assert.deepEqual(await page.evaluate(() => [window.__game().mode, window.__game().wave]), ['endless', 115]);
  assert.match(await page.locator('#wave').textContent(), /^115\s*Rekord 128$/);
  const hud = await box(page, '#hud-bar');
  for (const sel of ['#wave', '#wave small', '#gold', '#lives']) {
    const r = await box(page, sel);
    assert.ok(r && r.height > 0 && inside(r, hud), `${sel} in der Plakette: ${JSON.stringify({ r, hud })}`);
  }
  const [w, s] = [await box(page, '#wave'), await box(page, '#wave small')];
  assert.ok(s.y >= w.y + 10, 'Rekord unter der Zahl');
  // Rekord-Zeile überlappt Leben nicht
  const lives = await box(page, '#lives');
  assert.ok(s.y + s.height <= lives.y + 0.5 || s.x + s.width <= lives.x + 0.5, `Rekord überlappt Leben nicht ${JSON.stringify({ s, lives })}`);
  assert.ok(await noScroll(page), 'kein Scrollen');
  await shot(page, 'endlos-randfall-640x360');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-252 Randfall: Wechsel Endlos -> Normal entfernt die Klasse endless, „/ 20“ steht wieder neben der Zahl (Handy)', async () => {
  const { ctx, page, errors } = await open({ width: 667, height: 375 }, { phone: true, run: savedRun(115) });
  await startMap(page);
  assert.equal(await page.locator('#wave-box').evaluate((b) => b.classList.contains('endless')), true);
  await page.click('#menu-maps');
  await page.waitForSelector('#start-screen:not([hidden])');
  await page.click('.start-mode [data-mode="normal"]');
  await page.waitForSelector('#start-screen:not(.endless) .map-tab.current');
  page.once('dialog', (d) => d.accept());
  await startMap(page);
  assert.equal(await page.evaluate(() => window.__game().mode), 'normal');
  assert.equal(await page.locator('#wave-box').evaluate((b) => b.classList.contains('endless')), false, 'Klasse endless entfernt');
  assert.match(await page.locator('#wave').textContent(), new RegExp(`/ ${MAX_WAVES}$`));
  const small = page.locator('#wave small');
  assert.equal(await small.evaluate((e) => getComputedStyle(e).display), 'inline');
  const [w, s] = [await box(page, '#wave'), await box(page, '#wave small')];
  assert.ok(sameLine(w, s), `„/ 20“ neben der Zahl ${JSON.stringify({ w, s })}`);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-252 Randfall: Desktop 1280x800 im Endlos-Modus unverändert, Rekord neben der Zahl', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 }, { run: savedRun(115) });
  await startMap(page);
  assert.equal(await page.locator('#wave-box').evaluate((b) => b.classList.contains('endless')), true);
  const small = page.locator('#wave small');
  assert.equal(await small.evaluate((e) => getComputedStyle(e).display), 'inline');
  assert.equal(await small.evaluate((e) => getComputedStyle(e).marginLeft), '0px');
  const [w, s] = [await box(page, '#wave'), await box(page, '#wave small')];
  assert.ok(sameLine(w, s), `Rekord neben der Zahl ${JSON.stringify({ w, s })}`);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-251 Randfall: Meilenstein ohne Zinsen (Gold 0) meldet nur den Meilenstein, ohne „Zinsen“', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 }, { run: savedRun(24), progress: { ...PROGRESS, endless: { [M0]: { bestWave: 9 } } } });
  await startMap(page);
  await page.evaluate(() => { window.__game().gold = 0; });
  await finishWave(page);
  await page.waitForSelector('#bonus-pick:not([hidden])');
  assert.equal(await page.evaluate(() => window.__game().lastInterest), 0);
  await page.waitForFunction(() => /Meilenstein/.test(document.getElementById('message').textContent));
  const text = await page.locator('#message').textContent();
  assert.doesNotMatch(text, /Zinsen/, text);
  assert.doesNotMatch(text, / · $|^ · /, text);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-251 Randfall: Endlos-Spielende-Overlay liegt über einer noch sichtbaren Meldung (Desktop und Handy)', async () => {
  for (const [viewport, phone] of [[{ width: 1280, height: 800 }, false], [{ width: 667, height: 375 }, true]]) {
    const { ctx, page, errors } = await open(viewport, { phone, run: savedRun(24) });
    await startMap(page);
    await page.evaluate(() => document.getElementById('start-wave').click());
    await page.waitForFunction(() => window.__game().waveActive);
    // Meldung lange sichtbar, dann verlieren
    await page.evaluate(() => { const u = window.__ui; u.message = 'Zinsen +12'; u.messageKind = 'info'; u.messageTtl = 30; });
    await page.waitForFunction(() => document.getElementById('message').textContent === 'Zinsen +12');
    await page.evaluate(() => { const s = window.__game(); s.lives = 0; s.status = 'lost'; });
    await page.waitForSelector('#overlay:not([hidden])');
    const covered = await page.evaluate(() => {
      const m = document.getElementById('message');
      if (!m.textContent || getComputedStyle(m).display === 'none') return true;
      const r = m.getBoundingClientRect();
      m.style.pointerEvents = 'auto';
      const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      m.style.pointerEvents = '';
      return !m.contains(el);
    });
    assert.ok(covered, `Overlay verdeckt die Meldung (${viewport.width})`);
    assert.equal(await page.locator('#bonus-pick').isVisible(), false);
    await shot(page, `endlos-randfall-ende-${viewport.width}`);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});
