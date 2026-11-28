// Browser-Test B-235: Endlos-Modus auf dem Kartentisch (nach einem Sieg wählbar), HUD ohne „/ 20“, Fortsetzen.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { PROGRESS_KEY, MAX_WAVES, ENDLESS_SAVE_KEY, MAPS } from '../../src/config.js';
import { createGame } from '../../src/game.js';
import { snapshotRun } from '../../src/endless-save.js';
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

// Erste Karte im Normalmodus gewonnen, Endlos-Rekord 9 (mit Wiederholung); zweite Karte nur gespielt (Endlos gesperrt)
const [M0, M1] = MAP_ORDER;
const PROGRESS = { maps: { [M0]: { bestWave: MAX_WAVES, stars: 2 }, [M1]: { bestWave: 6, stars: 0 } }, endless: { [M0]: { bestWave: 9, retried: true } } };
// gespeicherter Lauf auf M0 bei Welle 12 (Schnappschuss aus der echten Logik)
function savedRun(wave) {
  const s = createGame({ mapId: M0, mode: 'endless', seed: 5 });
  s.wave = wave;
  return JSON.stringify({ [M0]: { ...snapshotRun(s), inWave: false } });
}
async function open(viewport, { phone = false, run = null, progress = PROGRESS } = {}) {
  const ctx = await browser.newContext({ viewport, reducedMotion: 'reduce', ...(phone ? { hasTouch: true, isMobile: true } : {}) });
  const seed = [[PROGRESS_KEY, JSON.stringify(progress)], ...(run ? [[ENDLESS_SAVE_KEY, run]] : [])];
  await ctx.addInitScript((pairs) => { if (!sessionStorage.getItem('seeded')) { for (const [k, v] of pairs) localStorage.setItem(k, v); sessionStorage.setItem('seeded', '1'); } }, seed);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#start-screen:not([hidden]) .map-card');
  await page.click('.start-mode [data-mode="endless"]');
  await page.waitForSelector('#start-screen.endless .map-detail .map-name');
  return { ctx, page, errors };
}
const box = (page, sel) => page.locator(sel).first().boundingBox();
const inside = (a, b) => a.x >= b.x - 0.5 && a.y >= b.y - 0.5 && a.x + a.width <= b.x + b.width + 0.5 && a.y + a.height <= b.y + b.height + 0.5;
const noScroll = (page) => page.evaluate(() => document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth <= innerWidth);
const shot = (page, name) => page.screenshot({ path: `${process.env.SHOT_DIR || '/tmp'}/${name}.png` }).catch(() => {});

test('B-235 1280x800: Endlos auf dem Kartentisch, alle Karten, Tafel mit Rekord, Lauf gespeichert und fortsetzbar', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 });
  assert.equal(await page.locator('.start-mode [data-mode="endless"]').getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('#start-screen .start-title').textContent(), 'Endlos');
  assert.equal(await page.locator('#start-screen .start-sub').textContent(), 'Wie weit kommst du?');
  // drei Knöpfe passen in die Kopf-Plakette
  const head = await box(page, '.start-head');
  for (const b of await page.locator('.start-mode button').all()) assert.ok(inside(await b.boundingBox(), head));
  // alle Karten (mit Nachtfriedhof) als Kacheln, Tafel daneben
  assert.equal(await page.locator('.map-cards .map-card').count(), MAP_ORDER.length);
  assert.equal(await page.locator('.map-card[data-map="graveyard"] .map-name').textContent(), MAPS.graveyard.name);
  const det = await box(page, '.map-detail');
  for (const c of await page.locator('.map-cards .map-card').all()) { const r = await c.boundingBox(); assert.ok(r.x + r.width <= det.x + 0.5, 'Kachel links der Tafel'); }
  assert.ok(await noScroll(page), 'kein Scrollen');
  // erste Karte gewählt: Rekord, nur „Neuer Lauf“; zweite gesperrt mit Hinweis
  assert.match(await page.locator(`.map-card[data-map="${M0}"] .map-best`).textContent(), /Rekord: Welle 9/);
  assert.equal(await page.locator('.map-detail').getAttribute('data-map'), M0);
  assert.equal(await page.locator('.map-detail .map-best').textContent(), 'Rekord: Welle 9 (mit Wiederholung)');
  assert.equal(await page.locator('.map-detail .map-run[data-run="resume"]').count(), 0);
  assert.equal(await page.locator(`.map-card[data-map="${M1}"]`).getAttribute('aria-disabled'), 'true');
  await page.click(`.map-slot:has(.map-card[data-map="${M1}"])`);
  assert.equal(await page.locator('.map-detail').getAttribute('data-map'), M1);
  assert.match(await page.locator('.map-detail').textContent(), /Gewinne die Karte erst im Normalmodus/);
  assert.equal(await page.locator('.map-detail .map-play.locked').count(), 1);
  await page.click(`.map-slot:has(.map-card[data-map="${M1}"])`); // gesperrt: startet nicht
  assert.equal(await page.locator('#start-screen').isVisible(), true);
  // Kachel: Name nicht gestaucht, Zeile darunter einzeilig (line-height 16)
  assert.ok(await page.$$eval('.map-cards .map-card', (cs) => cs.every((c) => {
    const n = c.querySelector('.map-name');
    return n.scrollHeight <= n.clientHeight + 1 && c.querySelector('.map-best').getBoundingClientRect().height <= 17;
  })), 'Kachelzeilen passen');
  await shot(page, 'endlos-1280-gesperrt');
  // neuer Lauf: HUD zeigt die Welle ohne „/ 20“, dafür den Rekord
  await page.click(`.map-card[data-map="${M0}"]`);
  await page.click(`.map-detail .map-run[data-map="${M0}"][data-run="new"]`);
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal(await page.evaluate(() => window.__game().mode), 'endless');
  const wave = await page.locator('#wave').textContent();
  assert.doesNotMatch(wave, new RegExp(`/ ${MAX_WAVES}`));
  assert.match(wave, /Rekord 9/);
  assert.match(await page.locator('#wave-preview').textContent(), /^Kommt: .+ – \d+× /);
  // eine Welle im Schnelldurchlauf beenden -> Lauf gespeichert, Tafel zeigt „Fortsetzen (Welle 1)“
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
  await page.waitForSelector('#start-screen:not([hidden]).endless .map-detail .map-run');
  const resume = page.locator(`.map-detail .map-run[data-map="${M0}"][data-run="resume"]`);
  assert.match(await resume.textContent(), /Fortsetzen \(Welle 1\)/);
  assert.equal(await page.locator('.map-detail .map-run[data-run="new"]').count(), 1);
  await shot(page, 'endlos-1280-fortsetzen');
  page.once('dialog', (d) => d.accept());
  await resume.click();
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.deepEqual(await page.evaluate(() => [window.__game().mode, window.__game().wave]), ['endless', 1]);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-235 Handy quer 844x390 und 667x375: Kartentisch Endlos ohne Scrollen, Fortsetzen und Neu in der Tafel', async () => {
  for (const viewport of [{ width: 844, height: 390 }, { width: 667, height: 375 }]) {
    const { ctx, page, errors } = await open(viewport, { phone: true, run: savedRun(12) });
    const head = await box(page, '.start-head');
    const modes = await box(page, '.start-mode');
    assert.ok(inside(modes, head), `Umschalter in der Plakette (${viewport.width})`);
    for (const b of await page.locator('.start-mode button').all()) {
      const r = await b.boundingBox();
      assert.ok(inside(r, modes) && r.height >= 44, `Knopf ${r.width}x${r.height}`);
    }
    const counter = await box(page, '.badge-count');
    assert.ok(modes.x + modes.width <= counter.x + 0.5, 'Umschalter überlappt den Zähler nicht');
    // alle Kacheln und die Tafel im Fenster
    const view = { x: 0, y: 0, width: viewport.width, height: viewport.height };
    assert.equal(await page.locator('.map-cards .map-card').count(), MAP_ORDER.length);
    for (const c of await page.locator('.map-cards .map-card').all()) assert.ok(inside(await c.boundingBox(), view), `Kachel im Fenster (${viewport.width})`);
    const det = await box(page, '.map-detail');
    assert.ok(inside(det, view), 'Tafel im Fenster');
    // „Weiter (12)“ und „Neu“ nebeneinander in der Tafel, Tippziel mindestens 44
    const resume = await box(page, '.map-detail .map-run[data-run="resume"]');
    const fresh = await box(page, '.map-detail .map-run[data-run="new"]');
    for (const r of [resume, fresh]) assert.ok(inside(r, det) && r.height >= 44 && r.width >= 44, `Endlos-Knopf ${r.width}x${r.height}`);
    assert.ok(resume.x + resume.width <= fresh.x + 0.5, 'nebeneinander');
    assert.match(await page.locator('.map-detail .map-run[data-run="resume"]').innerText(), /Weiter \(12\)/);
    // Text passt in den Knopf
    assert.ok(await page.$$eval('.map-detail .map-run', (bs) => bs.every((b) => b.scrollWidth <= b.clientWidth + 1 && b.querySelector('.nm-short').getClientRects().length === 1)), 'Knopftext einzeilig und ganz sichtbar');
    assert.ok(await noScroll(page), 'kein Scrollen');
    await shot(page, `endlos-handy-${viewport.width}`);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});

// B-236: Bonus-Wahl nach Welle 5: gespeicherter Lauf bei Welle 4, Welle 5 im Schnelldurchlauf beenden
async function finishWave(page) {
  await page.evaluate(() => document.getElementById('start-wave').click());
  await page.waitForFunction(() => window.__game().waveActive);
  await page.evaluate(() => { const s = window.__game(); s.spawnQueue.length = 0; s.enemies.length = 0; for (const g of s.graveyards || []) g.queue.length = 0; });
  await page.waitForFunction(() => !window.__game().waveActive);
}
async function resumeRun(page) {
  await page.click(`.map-detail .map-run[data-map="${M0}"][data-run="resume"]:visible`);
  await page.waitForSelector('#start-screen', { state: 'hidden' });
}

test('B-236 Bonus-Wahl nach Welle 5: drei Karten, Taste/Klick wählt, Plakette schließt, Lauf gespeichert', async () => {
  for (const [viewport, phone] of [[{ width: 1280, height: 800 }, false], [{ width: 844, height: 390 }, true], [{ width: 667, height: 375 }, true]]) {
    const { ctx, page, errors } = await open(viewport, { phone, run: savedRun(4) });
    await resumeRun(page);
    assert.equal(await page.locator('#bonus-pick').isVisible(), false, 'vor Welle 5 keine Wahl');
    await finishWave(page);
    await page.waitForSelector('#bonus-pick:not([hidden])');
    const cards = page.locator('#bonus-cards .bonus-card');
    assert.equal(await cards.count(), 3);
    const view = { x: 0, y: 0, width: viewport.width, height: viewport.height };
    for (const c of await cards.all()) {
      const r = await c.boundingBox();
      assert.ok(inside(r, view) && r.height >= 44 && r.width >= 44, `Karte ${r.width}x${r.height} (${viewport.width})`);
      assert.ok(await c.evaluate((b) => b.scrollHeight <= b.clientHeight + 1), 'Text passt in die Karte');
    }
    assert.ok(await noScroll(page), 'kein Scrollen');
    assert.match(await cards.first().innerText(), /Stufe 1 \/ \d/);
    assert.equal(await page.evaluate(() => window.__game().autoWaveIn), null, 'kein Countdown während der Wahl');
    await shot(page, `endlos-bonus-${viewport.width}`);
    const offer = await page.evaluate(() => window.__game().bonusOffer);
    if (phone) await cards.nth(1).click();
    else await page.keyboard.press('2');
    await page.waitForSelector('#bonus-pick', { state: 'hidden' });
    assert.deepEqual(await page.evaluate(() => window.__game().bonuses), { [offer[1]]: 1 });
    assert.equal(await page.evaluate(() => window.__game().bonusOffer), null);
    const saved = JSON.parse(await page.evaluate((k) => localStorage.getItem(k), ENDLESS_SAVE_KEY))[M0];
    assert.deepEqual([saved.bonuses, saved.bonusOffer], [{ [offer[1]]: 1 }, null], 'Wahl gespeichert');
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});
