// Browser-Test C5/B-311c: Weltkarte als Startbildschirm (Orte, Ort-Tafel, Akt I | Akt II) und Spielende-Plakette.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { PROGRESS_KEY, START_LIVES, MAX_WAVES, MAPS, WORLD_ROUTE, maxWavesFor } from '../../src/config.js';
import { MAP_ORDER, nightmareRoute } from '../../src/progress.js';
import { openIsland, enterGame, openSheet, selectMap } from './tile.mjs';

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

// Frischer Kontext (leerer Speicher), optional mit vorgegebenem Fortschritt; sammelt Seiten- und Konsolenfehler.
// open() wartet auf die Weltkarte; card: true öffnet zusätzlich die Tafel des vorgewählten Orts.
async function open(viewport = { width: 1280, height: 800 }, progress = null, opts = {}, { card = true } = {}) {
  const ctx = await browser.newContext({ viewport, ...opts });
  // Fortschritt nur beim ersten Laden setzen, damit ein Neuladen den gespeicherten Stand (z. B. lastMap) behält
  if (progress) await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('e2e-seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('e2e-seeded', '1'); } }, [PROGRESS_KEY, JSON.stringify(progress)]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(url);
  if (card) await openSheet(page);
  else if (!await page.locator('#world-story:not([hidden])').count()) await openIsland(page);
  return { ctx, page, errors };
}
const game = (page) => page.evaluate(() => { const s = window.__game(); return { mapId: s.mapId, wave: s.wave, status: s.status, mode: s.mode }; });

// Wiese mit 2 Sternen: Eiswelt offen (und vorgewählt), der Ort dahinter verdeckt, Albtraum überall gesperrt
const TWO_STARS = { maps: { meadow: { bestWave: MAX_WAVES, stars: 2 } } };
const NIGHT = nightmareRoute().map((s) => s.map); // Hauptweg von Akt II
const ALL_WON = { maps: Object.fromEntries(MAP_ORDER.map((id) => [id, { bestWave: MAX_WAVES, stars: 3 }])), actTwoSeen: true };
const place = (id) => `.world-place[data-map="${id}"]`;
const current = (page) => page.locator('.world-place.current').getAttribute('data-map');
const shown = (page) => page.isVisible('#start-screen');
const text = async (page, sel) => (await page.locator(sel).first().innerText()).trim();
const rect = (page, sel) => page.locator(sel).first().evaluate((e) => e.getBoundingClientRect().toJSON());
const inView = (r, w, h) => r.left >= -0.5 && r.top >= -0.5 && r.right <= w + 0.5 && r.bottom <= h + 0.5;
const noScroll = (page) => page.evaluate(() => {
  const s = document.getElementById('start-screen'), d = document.documentElement;
  return s.scrollWidth <= innerWidth && s.scrollHeight <= innerHeight && d.scrollWidth <= innerWidth && d.scrollHeight <= innerHeight;
});
// Sichtbare Knöpfe im Startbild, die kleiner als 44 x 44 sind
const smallButtons = (page) => page.evaluate(() => [...document.querySelectorAll('#start-screen button')]
  .filter((b) => b.offsetParent && getComputedStyle(b).visibility !== 'hidden')
  .map((b) => [b.className || b.textContent.trim(), b.getBoundingClientRect()]).filter(([, r]) => r.width < 43.5 || r.height < 43.5).map(([c, r]) => `${c} ${r.width}x${r.height}`));
// Ortsschilder, Kopf, Zähler und Bedienknöpfe: im Fenster und ohne Überlappung
const audit = (page) => page.evaluate(() => {
  const items = [...document.querySelectorAll('.wp-plate, .start-head > *, .world-score > *, .world-banner, .top-buttons > :is(.rb, .help)')].filter((e) => e.checkVisibility());
  const name = (e) => e.textContent.trim().slice(0, 20) || e.id || e.className;
  const bad = [];
  items.forEach((a, i) => {
    const A = a.getBoundingClientRect();
    if (A.left < -0.5 || A.top < -0.5 || A.right > innerWidth + 0.5 || A.bottom > innerHeight + 0.5) bad.push(`raus: ${name(a)}`);
    for (const b of items.slice(i + 1)) {
      const B = b.getBoundingClientRect();
      if (A.left < B.right - 1 && B.left < A.right - 1 && A.top < B.bottom - 1 && B.top < A.bottom - 1) bad.push(`${name(a)} / ${name(b)}`);
    }
  });
  return bad;
});

test('B-311c Start: alle Orte, HUD verborgen, Ton erreichbar, Esc schließt das Startbild nicht, Leertaste startet ohne Welle', async () => {
  const { ctx, page, errors } = await open(undefined, null, {}, { card: false });
  assert.equal(await page.locator('.world-place').count(), WORLD_ROUTE.filter((e) => e.type === 'route').length, 'Insel zeigt nur den Hauptweg');
  assert.equal(await current(page), M0, 'erster Ort vorgewählt');
  assert.equal(await page.isVisible('#world-card'), false);
  assert.equal(await page.locator('#hud-bar').isVisible(), false, 'HUD hinter dem Startbild verborgen');
  assert.equal(await page.locator('#sound').isVisible(), true, 'Ton bleibt erreichbar');
  await page.keyboard.press('Escape');
  assert.equal(await shown(page), true, 'Startbild bleibt');
  await openIsland(page);
  await page.locator('.world-place.current').focus();
  await page.keyboard.press(' '); // öffnet die Tafel
  await page.waitForSelector('#world-card:not([hidden]) .book-play');
  assert.equal(await text(page, '#world-card-name'), MAPS[M0].name);
  assert.match(await text(page, '.book-play'), /Spielen/);
  await page.keyboard.press(' ');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.deepEqual(await game(page), { mapId: M0, wave: 0, status: 'playing', mode: 'normal' });
  assert.deepEqual(errors, []);
  await ctx.close();
});

for (const [w, h, touch] of [[1280, 800, false], [1366, 768, false], [1024, 768, false], [844, 390, true], [740, 360, true], [667, 375, true]]) {
  test(`B-311c ${w}x${h}: Orte und Kopf im Fenster ohne Überlappung, Tippziele >= 44, kein Scrollen, Tafel passt (Akt I und II)`, async () => {
    const { ctx, page, errors } = await open({ width: w, height: h }, ALL_WON, touch ? { hasTouch: true, isMobile: true } : {}, { card: false });
    for (const act of [1, 2]) {
      await page.click(`.world-acts [data-act="${act}"]`);
      assert.deepEqual(await audit(page), [], `Akt ${act}`);
      assert.deepEqual(await smallButtons(page), [], `Akt ${act}: Knöpfe >= 44 x 44`);
      assert.ok(await noScroll(page), `Akt ${act}: kein Scrollen`);
    }
    await page.click('.world-acts [data-act="1"]');
    await openSheet(page, M0);
    assert.ok(inView(await rect(page, '#world-card'), w, h), 'Tafel im Fenster');
    assert.ok(await page.locator('#world-card').evaluate((c) => c.scrollHeight <= c.clientHeight + 1), 'Tafel ohne Scrollen');
    assert.ok(inView(await rect(page, '.book-play'), w, h), 'Spielen im Fenster');
    assert.deepEqual(await smallButtons(page), [], 'Tafel: Knöpfe >= 44 x 44');
    assert.ok(await noScroll(page), 'kein Scrollen');
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

test('B-311c Bedienung: Ort wählt nur, „Spielen“ startet; verdeckter Ort ist nicht startbar', async () => {
  const { ctx, page, errors } = await open(undefined, TWO_STARS);
  assert.equal(await current(page), 'ice', 'nächster offener Ort vorgewählt');
  await selectMap(page, M0);
  assert.equal(await shown(page), true, 'Tipp auf den Ort startet nicht');
  assert.equal(await text(page, '#world-card-name'), MAPS[M0].name);
  await page.click('#world-card .wc-close');
  await page.click(place(WORLD_ROUTE[2].map));
  await page.waitForSelector('#world-card:not([hidden])');
  assert.equal(await page.locator('.book-play').isDisabled(), true, 'gesperrt');
  assert.equal(await shown(page), true);
  await selectMap(page, 'ice');
  await page.click('.book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, 'ice');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-311c Goldverlauf nur am „Spielen“-Knopf und am gewählten Akt (Akt I, Tafel offen)', async () => {
  const { ctx, page, errors } = await open(undefined, TWO_STARS);
  const gold = await page.evaluate(() => [...document.querySelectorAll('#start-screen *')]
    .filter((e) => e.getClientRects().length && !e.closest('.world-acts') && getComputedStyle(e).backgroundImage.includes('rgb(255, 212, 90)'))
    .map((e) => (e.classList.contains('book-play') ? 'book-play' : `${e.tagName} ${e.className?.baseVal ?? e.className}`)));
  assert.deepEqual(gold, ['book-play']);
  assert.deepEqual(errors, []);
  await ctx.close();
});

for (const [width, height] of [[1280, 800], [844, 390]]) {
  test(`Akt II bleibt bei unvollständiger Kampagne verborgen (${width}x${height})`, async () => {
    const progress = { maps: { meadow: { bestWave: MAX_WAVES, stars: 3 } } };
    const { ctx, page, errors } = await open({ width, height }, progress, {}, { card: false });
    assert.equal(await page.locator('.world-acts [data-act="2"]').isVisible(), false);
    assert.equal(await page.getByRole('dialog', { name: 'Der Fluch erwacht' }).isVisible(), false);
    assert.deepEqual(errors, []);
    await ctx.close();
  });

  test(`Abschluss der alten Kampagne zeigt den Übergang und öffnet Akt II dauerhaft (${width}x${height})`, async () => {
    const { ctx, page, errors } = await open({ width, height }, { maps: ALL_WON.maps }, {}, { card: false });
    const dialog = page.getByRole('dialog', { name: 'Der Fluch erwacht' });
    await dialog.waitFor({ state: 'visible' });
    // Der Übergang muss durch seine Schritte gehen, bevor Akt II erscheint.
    for (let i = 0; i < 20 && await dialog.isVisible(); i++) {
      const finish = dialog.getByRole('button', { name: 'Zu Akt II' });
      if (await finish.isVisible()) await finish.click();
      else await dialog.locator('button').last().click();
    }
    assert.equal(await dialog.isVisible(), false);
    await openIsland(page);
    assert.equal(await page.locator('.world-acts [data-act="2"]').getAttribute('aria-checked'), 'true');
    assert.equal(await page.locator(`${place(NIGHT[0])}.st-locked`).count(), 0);
    assert.equal(await page.locator(`${place(NIGHT[1])}.st-locked`).count(), 1);
    assert.equal(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).actTwoSeen, PROGRESS_KEY), true);
    await page.click('.world-acts [data-act="1"]');
    await page.click('.world-acts [data-act="2"]');
    await page.reload();
    await openIsland(page);
    assert.equal(await dialog.isVisible(), false, 'Szene erscheint nach Neuladen nicht erneut');
    assert.equal(await page.locator('.world-acts [data-act="2"]').isVisible(), true);
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

test('Akt II: erster Ort startet im Albtraum, nächster Ort bleibt gesperrt', async () => {
  const { ctx, page, errors } = await open(undefined, ALL_WON, {}, { card: false });
  await page.click('.world-acts [data-act="2"]');
  assert.equal(await page.locator(`${place(NIGHT[1])}.st-locked`).count(), 1);
  await enterGame(page, NIGHT[0]);
  assert.deepEqual(await game(page), { mapId: NIGHT[0], wave: 0, status: 'playing', mode: 'nightmare' });
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('Letzter Sieg der normalen Route erzählt erst den Sieg und dann die Wende', async () => {
  const route = WORLD_ROUTE.filter((entry) => entry.type === 'route');
  const last = route.at(-1).map;
  const maps = Object.fromEntries(route.slice(0, -1).map(({ map }) => [map, { bestWave: MAX_WAVES, stars: 1 }]));
  const { ctx, page, errors } = await open(undefined, { maps, seenStory: [`${last}:before`] }, {}, { card: false });
  await page.goto(new URL('?geschichte', url).href);
  await enterGame(page, last);
  await page.evaluate((wave) => { Object.assign(window.__game(), { wave, lives: 5, status: 'won' }); }, maxWavesFor(last));
  await page.waitForSelector('#overlay:not([hidden]) .end-card');
  assert.equal(await page.locator('#restart').textContent(), 'Weiter');
  await page.click('#restart');
  const victory = page.getByRole('dialog', { name: 'Geschichte', exact: true });
  await victory.waitFor({ state: 'visible' });
  assert.equal(await page.locator('.world-acts').isVisible(), false);
  await victory.locator('.alva-skip').click();
  await page.getByRole('dialog', { name: 'Der Fluch erwacht' }).waitFor({ state: 'visible' });
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('Akt II: alte Abzeichen öffnen die Route und Bonusorte, letzte Welle ohne Abzeichen ist kein Sieg', async () => {
  const route = nightmareRoute();
  const bonus = WORLD_ROUTE.find((entry) => entry.type === 'special' && entry.bonusAfter === 3);
  const nightmare = Object.fromEntries(route.slice(0, 3).map(({ map }) => [map, { bestWave: MAX_WAVES, badge: 1 }]));
  nightmare[route[3].map] = { bestWave: MAX_WAVES, badge: 0 };
  const { ctx, page, errors } = await open(undefined, { ...ALL_WON, nightmare }, {}, { card: false });
  await page.click('.world-acts [data-act="2"]');
  assert.equal(await page.locator(`${place(route[3].map)}.st-locked`).count(), 0, 'nächster Ort offen');
  assert.equal(await page.locator(`${place(route[4].map)}.st-locked`).count(), 1, 'letzte Welle ohne Abzeichen zählt nicht als Sieg');
  assert.equal(await page.locator(`${place(bonus.map)}.st-locked`).count(), 0, 'Bonus nach drei Siegen offen');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-311c Tastatur: Pfeile wählen den Ort, Enter öffnet die Tafel und startet; Wahl bleibt nach Neuladen', async () => {
  const { ctx, page, errors } = await open(undefined, TWO_STARS, {}, { card: false });
  assert.match(await page.locator(place(M0)).getAttribute('aria-label'), /2 (von 3 )?Sterne/);
  assert.equal(await current(page), M1);
  await page.keyboard.press('ArrowUp');
  assert.equal(await current(page), M0);
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.map), M0, 'Fokus = gewählter Ort');
  await page.keyboard.press('Enter');
  await page.waitForSelector('#world-card:not([hidden])');
  assert.match(await text(page, '.book-status'), new RegExp(`Beste Welle ${maxWavesFor(M0)} / ${maxWavesFor(M0)}`));
  await page.keyboard.press('Enter');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, M0);
  assert.equal(await page.locator('#hud-bar').isVisible(), true);
  assert.equal(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).lastMap, PROGRESS_KEY), M0, 'Wahl gemerkt');
  await page.reload();
  await openSheet(page);
  assert.equal(await current(page), M0, 'zuletzt gespielter Ort gewählt');
  await enterGame(page, M1);
  assert.equal((await game(page)).mapId, M1);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-311c Öffnen: zuletzt gespielter 6. Ort ist vorgewählt und im Fenster, der Aktwechsel behält ihn', async () => {
  const last = WORLD_ROUTE.filter((e) => e.type === 'route')[5].map; // 6. Ort des Hauptwegs (Bonuskarten stehen nicht auf der Insel)
  const { ctx, page, errors } = await open(undefined, { ...ALL_WON, lastMap: last, nightmare: Object.fromEntries(MAP_ORDER.map((id) => [id, { bestWave: MAX_WAVES, badge: 1 }])) });
  assert.equal(await current(page), last);
  assert.ok(inView(await rect(page, `${place(last)} .wp-plate`), 1280, 800));
  await page.click('.world-acts [data-act="2"]');
  assert.equal(await current(page), last);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-311c reduced motion: Ring am nächsten Ort pulsiert nicht, Effektebene steht', async () => {
  const { ctx, page, errors } = await open(undefined, ALL_WON, { reducedMotion: 'reduce' }, { card: false });
  const frame = () => page.locator('.world-fx').evaluate((c) => c.toDataURL());
  for (const act of [1, 2]) {
    await page.click(`.world-acts [data-act="${act}"]`);
    const a = await frame();
    await page.waitForTimeout(400);
    assert.ok((await frame()) === a, `Akt ${act}: Bild steht`);
  }
  for (const ring of await page.locator('.wp-ring').all()) assert.equal(await ring.evaluate((e) => getComputedStyle(e).animationName), 'none');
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
  assert.equal(await current(page), M1);
  // B-311c: Esc schließt erst die Ort-Tafel, ein zweites Esc führt zurück zur Plakette
  await page.keyboard.press('Escape');
  assert.equal(await page.isVisible('#world-card'), false, 'Esc schließt die Tafel');
  await page.keyboard.press('Escape');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal(await page.locator('#overlay').isVisible(), true, 'zurück zur Plakette');
  await page.locator('#to-maps').click();
  await enterGame(page, M0);
  assert.deepEqual(await game(page), { mapId: M0, wave: 0, status: 'playing', mode: 'normal' });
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

test('Story-Tafel: Klick in die Sprachbox lässt sie offen, Klick daneben schließt; Sterne-Ziel nennt die Welle', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(`${url}?geschichte`);
  await openIsland(page);
  await page.click(place(M0));
  assert.doesNotMatch(await page.locator('#start-screen').innerText(), /undefined/);
  await page.click('#start-screen .book-play');
  const story = page.locator('#world-story');
  await story.waitFor({ state: 'visible' });
  assert.notEqual(await story.evaluate((n) => getComputedStyle(n).backgroundColor), 'rgba(0, 0, 0, 0)', 'Schleier');
  await page.click('#world-story .alva-text');
  assert.equal(await story.isVisible(), true, 'Klick in die Box');
  await page.mouse.click(1200, 40);
  await story.waitFor({ state: 'hidden' });
  await ctx.close();
});

// Die Kurzmeldung verschwindet nach DAILY_CARD.toastMs; auf langsamen Runnern ist sie dann schon weg,
// bevor der Test nachsieht. Darum jeden Text beim Erscheinen mitschreiben.
const recordToasts = (ctx) => ctx.addInitScript(() => {
  window.toasts = [];
  new MutationObserver(() => {
    const text = document.querySelector('.dc-toast')?.textContent;
    if (text && window.toasts.at(-1) !== text) window.toasts.push(text);
  }).observe(document, { subtree: true, childList: true });
});

test('Tageskarte: Serie zählt beim Laden ohne Klick, Karte bleibt zu; Rahmen der Weltkarte in 9 Teilen', async () => {
  for (const viewport of [{ width: 1280, height: 800 }, { width: 844, height: 390 }]) {
    const ctx = await browser.newContext({ viewport });
    await ctx.addInitScript(([k, v]) => localStorage.setItem(k, v), [PROGRESS_KEY, JSON.stringify({ maps: {}, tutorialDone: true })]);
    await recordToasts(ctx);
    const page = await ctx.newPage();
    await page.goto(`${url}?tageskarte`);
    await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).daily?.streak === 1, PROGRESS_KEY);
    assert.equal(await page.locator('#daily-card').isVisible(), false);
    assert.deepEqual(await page.evaluate(() => window.toasts), ['Tag 1 gezählt']);
    await page.locator('.world-daily').click();
    const box = await page.locator('#daily-card .dc-close').boundingBox();
    assert.deepEqual([box.width, box.height], [44, 44]);
    if (viewport.height > 500) {
      assert.equal(await page.locator('.worlds-frame').evaluate((n) => getComputedStyle(n, '::after').borderImageSlice), '56');
    }
    await ctx.close();
  }
});

test('Tageskarte: im Hochformat geladen zählt erst nach dem Drehen ins Querformat', async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await ctx.addInitScript(([k, v]) => localStorage.setItem(k, v), [PROGRESS_KEY, JSON.stringify({ maps: {}, tutorialDone: true })]);
  await recordToasts(ctx);
  const page = await ctx.newPage();
  await page.goto(`${url}?tageskarte`);
  await page.locator('#rotate-hint').waitFor();
  await page.waitForTimeout(500);
  const streak = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)).daily?.streak ?? 0, PROGRESS_KEY);
  assert.equal(await streak(), 0, 'Drehhinweis davor: nicht gezählt');
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).daily?.streak === 1, PROGRESS_KEY);
  assert.deepEqual(await page.evaluate(() => window.toasts), ['Tag 1 gezählt']);
  await ctx.close();
});
