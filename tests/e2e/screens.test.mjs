// Browser-Test C5: Startbildschirm mit Kartenkarten und Spielende-Plakette.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { PROGRESS_KEY, START_LIVES, MAX_WAVES, MAPS } from '../../src/config.js';
import { MAP_ORDER } from '../../src/progress.js';
import { enterGame } from './tile.mjs';

const [M0, M1] = MAP_ORDER;
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

let server, browser, url;

before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  url = `http://localhost:${server.address().port}/`;
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  server?.close();
});

// Frischer Kontext (leerer Speicher), optional mit vorgegebenem Fortschritt
async function open(viewport = { width: 1280, height: 800 }, progress = null) {
  const ctx = await browser.newContext({ viewport });
  if (progress) await ctx.addInitScript(([k, v]) => localStorage.setItem(k, v), [PROGRESS_KEY, JSON.stringify(progress)]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#start-screen:not([hidden]) .map-card');
  return { ctx, page, errors };
}
const center = async (page, sel) => { const b = await page.locator(sel).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
const game = (page) => page.evaluate(() => { const s = window.__game(); return { mapId: s.mapId, wave: s.wave, status: s.status }; });

test('C5 Start 1280x800: alle Karten ohne Scrollen sichtbar, nur die erste offen, HUD verborgen', async () => {
  const { ctx, page, errors } = await open();
  const cards = page.locator('.map-card');
  assert.equal(await cards.count(), MAP_ORDER.length);
  for (const id of MAP_ORDER) {
    const box = await page.locator(`.map-card[data-map="${id}"]`).boundingBox();
    assert.ok(box.x >= 0 && box.y >= 0 && box.x + box.width <= 1280 && box.y + box.height <= 800, `${id} im Fenster`);
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight), 'kein Scrollen');
  assert.equal(await page.locator(`.map-card[data-map="${M0}"]`).isDisabled(), false);
  assert.equal(await page.locator(`.map-card[data-map="${M1}"]`).isDisabled(), true);
  assert.match(await page.locator(`.map-card[data-map="${M1}"]`).getAttribute('aria-label'), /gesperrt/);
  assert.match(await page.locator(`.map-card[data-map="${M1}"] .map-best`).textContent(), /^Gewinne erst /);
  assert.equal(await page.locator(`.map-card[data-map="${M0}"] .map-best`).textContent(), 'Noch nicht gespielt');
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), M0);
  assert.equal(await page.locator('#hud-bar').isVisible(), false, 'HUD hinter dem Startbild verborgen');
  assert.equal(await page.locator('#sound').isVisible(), true, 'Ton bleibt erreichbar');
  // Esc schließt das Startbild beim ersten Laden nicht (es läuft noch kein Spiel)
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#start-screen').isVisible(), true, 'Startbild bleibt');
  // Leertaste startet die vorgewählte Karte, aber keine Welle
  await page.keyboard.press(' ');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.deepEqual(await game(page), { mapId: M0, wave: 0, status: 'playing' });
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('C5 Start: Tastatur (Pfeile + Enter) startet die gewählte Karte, Klick startet eine andere', async () => {
  const progress = { maps: { [M0]: { bestWave: MAX_WAVES, stars: 2 } } };
  const { ctx, page, errors } = await open(undefined, progress);
  // Neueste offene Karte ist vorgewählt, Sterne stehen im zugänglichen Namen
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), M1);
  assert.match(await page.locator(`.map-card[data-map="${M0}"]`).getAttribute('aria-label'), /2 von 3 Sternen, beste Welle 20/);
  assert.equal(await page.locator(`.map-card[data-map="${M0}"] .map-best`).textContent(), `Beste Welle ${MAX_WAVES} / ${MAX_WAVES}`);
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), M0);
  await page.keyboard.press('Enter');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, M0);
  assert.equal(await page.locator('#hud-bar').isVisible(), true);
  assert.equal(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).lastMap, PROGRESS_KEY), M0, 'Wahl gemerkt');
  // Neu laden und per Klick die zweite Karte starten
  await page.reload();
  await enterGame(page, M1);
  assert.equal((await game(page)).mapId, M1);
  assert.deepEqual(errors, []);
  await ctx.close();
});

// ---------- B-211: Kartentisch (Kachelraster in 2 Reihen und Detailtafel) ----------
const ALL_WON = { maps: Object.fromEntries(MAP_ORDER.map((id) => [id, { bestWave: MAX_WAVES, stars: 3 }])) };
const rects = (page, sel) => page.$$eval(sel, (bs) => bs.map((b) => b.getBoundingClientRect().toJSON()));
const overlaps = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
// Attrappe: zwei Kacheln mehr und 4 Spalten (wie bei 8 Karten)
const fakeEight = (page) => page.evaluate(() => {
  const list = document.querySelector('.map-cards');
  for (const s of [...list.children].slice(0, 2)) list.append(s.cloneNode(true));
  document.querySelector('.map-table').style.setProperty('--cols', '4');
});
async function tableCheck(page, w, h, tile, what) {
  const slots = await rects(page, '.map-slot');
  for (const r of slots) assert.ok(Math.abs(r.width - tile[0]) <= 1 && Math.abs(r.height - tile[1]) <= 1, `${what}: Kachel ${r.width} x ${r.height}`);
  assert.equal(new Set(slots.map((r) => Math.round(r.top))).size, 2, `${what}: 2 Reihen`);
  const det = (await rects(page, '.map-detail'))[0];
  for (const r of slots) assert.equal(overlaps(r, det), false, `${what}: Kachel überlappt die Tafel`);
  for (let i = 0; i < slots.length; i++) for (let k = i + 1; k < slots.length; k++) assert.equal(overlaps(slots[i], slots[k]), false, `${what}: Kacheln überlappen`);
  const s = await page.evaluate(() => { const e = document.getElementById('start-screen'); return { sw: e.scrollWidth, sh: e.scrollHeight }; });
  assert.ok(s.sw <= w && s.sh <= h, `${what}: kein Scrollen ${JSON.stringify(s)}`);
  return { slots, det };
}

test('B-211 Kartentisch 1280x800 und 844x390: 6 und 8 Karten in 2 Reihen, Tafel daneben, ohne Scrollen', async () => {
  const { ctx, page, errors } = await open(undefined, ALL_WON);
  const { slots, det } = await tableCheck(page, 1280, 800, [196, 196], '1280 x 6');
  assert.ok(Math.abs(slots[1].left - slots[0].right - 16) <= 1, 'Lücke 16');
  assert.deepEqual([Math.round(det.width), Math.round(det.height)], [400, 408]);
  const all = [...slots, det];
  assert.ok(Math.min(...all.map((r) => r.left)) >= 40 && Math.max(...all.map((r) => r.right)) <= 1240, 'Gruppe innerhalb 1200');
  assert.ok(Math.abs((await page.locator('.map-play').boundingBox()).height - 56) <= 1, 'Spielen 56 hoch');
  await fakeEight(page);
  await tableCheck(page, 1280, 800, [182, 182], '1280 x 8');
  await page.setViewportSize({ width: 844, height: 390 });
  const eight = await tableCheck(page, 844, 390, [141, 121], '844 x 8');
  assert.ok(eight.det.width >= 210, `Tafel ${eight.det.width}`);
  await page.reload();
  await page.waitForSelector('#start-screen:not([hidden]) .map-card');
  const six = await tableCheck(page, 844, 390, [141, 121], '844 x 6');
  assert.ok(Math.abs(six.det.width - 381) <= 2 && Math.abs(six.det.height - 250) <= 2, `Tafel ${six.det.width} x ${six.det.height}`);
  for (const [w, h] of [[740, 360], [667, 375]]) {
    await page.setViewportSize({ width: w, height: h });
    const s = await page.evaluate(() => { const e = document.getElementById('start-screen'); return { sw: e.scrollWidth, sh: e.scrollHeight }; });
    assert.ok(s.sw <= w && s.sh <= h, `${w}: kein Scrollen ${JSON.stringify(s)}`);
    assert.ok((await page.locator('.map-detail').boundingBox()).width >= 210, `${w}: Tafel >= 210`);
    assert.ok((await page.locator('.map-play').boundingBox()).height >= 44, `${w}: Spielen >= 44`);
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-211 Kartentisch: Klick wählt nur, zweiter Klick startet; gesperrte Karte wählbar, aber nicht startbar', async () => {
  const progress = { maps: { [M0]: { bestWave: MAX_WAVES, stars: 2 } } };
  const { ctx, page, errors } = await open(undefined, progress);
  const M2 = MAP_ORDER[2];
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), M1);
  await page.click(`.map-card[data-map="${M0}"]`);
  assert.equal(await page.isVisible('#start-screen'), true, 'erster Klick startet nicht');
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), M0);
  assert.equal(await page.locator(`.map-card[data-map="${M0}"]`).getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('.map-detail .map-name').textContent(), MAPS[M0].name);
  // gesperrte Kachel (disabled): Tipp wählt zur Info, Tafel zeigt „Gesperrt“, zweiter Tipp startet nicht
  await page.mouse.click(...await center(page, `.map-card[data-map="${M2}"]`));
  assert.equal(await page.locator('.map-detail .map-name').textContent(), MAPS[M2].name);
  assert.equal(await page.locator('.map-detail .map-play').getAttribute('aria-disabled'), 'true');
  await page.mouse.click(...await center(page, `.map-card[data-map="${M2}"]`));
  await page.mouse.click(...await center(page, '.map-detail .map-play')); // aria-disabled: Playwright klickt sonst nicht
  assert.equal(await page.isVisible('#start-screen'), true, 'gesperrte Karte startet nicht');
  // Knopf „Spielen“ in der Tafel startet die gewählte Karte
  await page.click(`.map-card[data-map="${M0}"]`);
  await page.click('.map-detail .map-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, M0);
  // zweiter Klick auf dieselbe Kachel startet
  await page.reload();
  await page.waitForSelector('#start-screen:not([hidden]) .map-card');
  await page.click(`.map-card[data-map="${M0}"]`);
  await page.click(`.map-card[data-map="${M0}"]`);
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, M0);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-211 Kartentisch: Pfeil runter/hoch springt um eine Reihe (--cols), Enter startet', async () => {
  const { ctx, page, errors } = await open(undefined, ALL_WON);
  const cols = Number(await page.evaluate(() => document.querySelector('.map-table').style.getPropertyValue('--cols')));
  assert.equal(cols, Math.max(3, Math.ceil(MAP_ORDER.length / 2)));
  await page.click(`.map-card[data-map="${M0}"]`);
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), MAP_ORDER[cols]);
  assert.equal(await page.locator('.map-detail .map-name').textContent(), MAPS[MAP_ORDER[cols]].name);
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), MAP_ORDER[cols], 'unterste Reihe bleibt');
  await page.keyboard.press('ArrowUp');
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), M0);
  await page.keyboard.press('Enter');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, M0);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('C5 Spielende: Sieg zeigt Plakette mit Sternen, "Karten" öffnet die Kartenwahl, Esc zurück, Wahl startet neu', async () => {
  const { ctx, page, errors } = await open();
  await enterGame(page);
  await page.evaluate(([lives, wave]) => { const s = window.__game(); s.lives = lives; s.wave = wave; s.status = 'won'; }, [START_LIVES, MAX_WAVES]);
  await page.waitForSelector('#overlay:not([hidden]) .end-card');
  assert.equal(await page.locator('#overlay-title').textContent(), 'Gewonnen!');
  assert.equal(await page.locator('#end-stars svg').count(), 3);
  assert.equal(await page.locator('#end-stars').getAttribute('aria-label'), '3 von 3 Sternen');
  assert.equal(await page.locator('#to-maps').isVisible(), true);
  await page.locator('#to-maps').click();
  await page.waitForSelector('#start-screen:not([hidden])');
  // Nach dem Sieg ist die nächste Karte offen und vorgewählt
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), M1);
  await page.keyboard.press('Escape');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal(await page.locator('#overlay').isVisible(), true, 'zurück zur Plakette');
  await page.locator('#to-maps').click();
  await enterGame(page, M0);
  assert.deepEqual(await game(page), { mapId: M0, wave: 0, status: 'playing' });
  assert.equal(await page.locator('#overlay').isHidden(), true);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('C5 Spielende: Niederlage ohne Sterne, Neustart (Enter auf dem Knopf) beginnt neu', async () => {
  const { ctx, page, errors } = await open({ width: 390, height: 844 });
  await enterGame(page);
  await page.evaluate(() => { window.__game().status = 'lost'; });
  await page.waitForSelector('#overlay:not([hidden]) .end-card');
  assert.equal(await page.locator('#overlay-title').textContent(), 'Verloren');
  assert.equal(await page.locator('#end-stars svg').count(), 0);
  const card = await page.locator('.end-card').boundingBox();
  assert.ok(card.x >= 0 && card.x + card.width <= 390, 'Plakette passt aufs Handy');
  await page.locator('#restart').focus();
  await page.keyboard.press('Enter');
  await page.waitForSelector('#overlay', { state: 'hidden' });
  assert.equal((await game(page)).status, 'playing');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('C5 Testseite (?test): kein Startbild, direkt im Spiel', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(`${url}?test`);
  await page.waitForSelector('#test-panel');
  assert.equal(await page.locator('#start-screen').isHidden(), true);
  await ctx.close();
});
