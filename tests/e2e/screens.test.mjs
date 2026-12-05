// Browser-Test C5/B-253: Startbildschirm „Kartenblatt“ (Buch + Reiterspalte) und Spielende-Plakette.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { PROGRESS_KEY, START_LIVES, MAX_WAVES, MAPS, MAP_BOOKS } from '../../src/config.js';
import { MAP_ORDER } from '../../src/progress.js';
import { enterGame, openSheet, selectMap } from './tile.mjs';
import { MAP_INFO } from '../../src/screens.js';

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
// B-284: Beim Laden steht das Regal; open() schlägt das Kartenblatt über das Lesezeichen der vorgewählten Karte auf
// (shelf: true bleibt im Regal).
async function open(viewport = { width: 1280, height: 800 }, progress = null, opts = {}, { shelf = false } = {}) {
  const ctx = await browser.newContext({ viewport, ...opts });
  // Fortschritt nur beim ersten Laden setzen, damit ein Neuladen den gespeicherten Stand (z. B. lastMap) behält
  if (progress) await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('e2e-seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('e2e-seeded', '1'); } }, [PROGRESS_KEY, JSON.stringify(progress)]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(url);
  if (shelf) await page.waitForSelector('#start-screen:not([hidden]) .shelf-view:not([hidden]) .shelf-bm');
  else await openSheet(page);
  return { ctx, page, errors };
}
const game = (page) => page.evaluate(() => { const s = window.__game(); return { mapId: s.mapId, wave: s.wave, status: s.status }; });

// ---------- B-253: Kartenblatt (Buch links, Reiter rechts; Reiter wählt, Goldknopf startet) ----------
const ALL_WON = { maps: Object.fromEntries(MAP_ORDER.map((id) => [id, { bestWave: MAX_WAVES, stars: 3 }])) };
// Wiese mit 2 Sternen: Eiswelt offen (und vorgewählt), Zangenangriff gesperrt, Albtraum überall gesperrt
const TWO_STARS = { maps: { meadow: { bestWave: MAX_WAVES, stars: 2 } } };
const tab = (id) => `.map-tab[data-map="${id}"]`;
const current = (page) => page.locator('.map-tab.current').getAttribute('data-map');
const shown = (page) => page.isVisible('#start-screen');
const text = async (page, sel) => (await page.locator(sel).first().innerText()).trim();
const rect = (page, sel) => page.locator(sel).first().evaluate((e) => e.getBoundingClientRect().toJSON());
const near = (a, b, tol = 1) => Math.abs(a - b) <= tol;
// B-284: Zahl der Karten im Buch der Karte id
const bookTabs = (id) => MAP_BOOKS.find((b) => b.maps.includes(id)).maps.length;
// B-266: ab 7 Karten liegen Reiter außerhalb des Blätterfensters (.tabs-col.paged .map-tabs); nur sichtbare Reiter müssen ins Fenster
const rects = (page, sel) => page.$$eval(sel, (bs) => {
  const col = document.querySelector('.tabs-col.paged .map-tabs')?.getBoundingClientRect();
  return bs.map((b) => ({ cur: b.classList.contains('current'), ...b.getBoundingClientRect().toJSON() }))
    .map((r) => ({ ...r, paged: !!col && (r.bottom <= col.top + 1 || r.top >= col.bottom - 1) }));
});
const inView = (r, w, h) => r.paged || r.left >= -0.5 && r.top >= -0.5 && r.right <= w + 0.5 && r.bottom <= h + 0.5;
const noScroll = (page) => page.evaluate(() => {
  const s = document.getElementById('start-screen'), d = document.documentElement;
  return s.scrollWidth <= innerWidth && s.scrollHeight <= innerHeight && d.scrollWidth <= innerWidth && d.scrollHeight <= innerHeight;
});
// Sichtbare Knöpfe im Startbild, die kleiner als 44 x 44 sind
const smallButtons = (page) => page.evaluate(() => [...document.querySelectorAll('#start-screen button')]
  .filter((b) => b.offsetParent && getComputedStyle(b).visibility !== 'hidden')
  .map((b) => [b.className, b.getBoundingClientRect()]).filter(([, r]) => r.width < 44 || r.height < 44).map(([c, r]) => `${c} ${r.width}x${r.height}`));
// Titel im Kopf nicht abgeschnitten
// B-284 Teil B: im Buch zählt der Kapiteltitel (.ob-title), im Regal das Titelschild
const titleFits = (page) => page.evaluate(() => [...document.querySelectorAll('.start-title, .ob-title')]
  .filter((t) => t.checkVisibility()).every((t) => t.scrollWidth <= t.clientWidth));
// Sichtbare Elemente der Buchseiten, die über .book-pages hinausragen (±1)
const outsidePages = (page) => page.evaluate(() => {
  const p = document.querySelector('.book-pages').getBoundingClientRect();
  return [...document.querySelectorAll('.book-pages *')]
    .filter((e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden')
    .map((e) => [e.className?.baseVal ?? e.className, e.getBoundingClientRect()])
    .filter(([, r]) => r.width > 0 && r.height > 0 && (r.left < p.left - 1 || r.top < p.top - 1 || r.right > p.right + 1 || r.bottom > p.bottom + 1))
    .map(([c, r]) => `${c} ${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}`);
});

// Desktop-Aufbau: Buch, 6 Reiter rechts daneben (gewählter steckt 24 px im Buchrand), Goldknopf im Buch, nichts ragt heraus
// B-284 Teil B: Desktop-Aufbau „Buch offen“: linke Seite 548 breit bei (x, 90), Zeilen 56 hoch mit Lücke 8 auf der linken Seite,
// Goldknopf 260 x 58 auf der rechten Seite, nichts ragt heraus, kein Scrollen
async function desktopCheck(page, w, h, { x, pageH }) {
  const left = await rect(page, '.page-l');
  assert.ok(near(left.x, x, 2) && near(left.y, 90, 2) && near(left.width, 548, 2) && near(left.height, pageH, 2), `${w}: linke Seite ${JSON.stringify(left)}`);
  const right = await rect(page, '.page-r');
  const tabs = await rects(page, '.map-tab');
  const n = bookTabs(await current(page)); // B-284: Zeilen des aufgeschlagenen Buchs
  assert.equal(tabs.length, n, `${w}: ${n} Zeilen`);
  assert.equal(tabs.filter((t) => t.cur).length, 1, `${w}: genau eine Zeile gewählt`);
  for (const t of tabs) {
    assert.ok(near(t.height, 56), `${w}: Zeile ${t.width} x ${t.height}`);
    assert.ok(t.left >= left.left && t.right <= left.right && inView(t, w, h), `${w}: Zeile auf der linken Seite`);
  }
  for (let i = 1; i < tabs.length; i++) assert.ok(near(tabs[i].top - tabs[i - 1].bottom, 8), `${w}: Lücke ${tabs[i].top - tabs[i - 1].bottom}`);
  const play = await rect(page, '.book-play');
  assert.ok(near(play.width, 260) && near(play.height, 58), `${w}: Goldknopf ${play.width} x ${play.height}`);
  assert.ok(play.left >= right.left && play.right <= right.right && play.bottom <= right.bottom, `${w}: Goldknopf auf der rechten Seite`);
  assert.deepEqual(await outsidePages(page), [], `${w}: nichts ragt über die Seiten`);
  assert.ok(await noScroll(page), `${w}: kein Scrollen`);
  return { left, tabs, play };
}

test('B-253 Start 1280x800 und 1366x768: Seite 548 x 676, Zeilen 56 mit Lücke 8, Goldknopf 260 x 58, alle Karten offen, HUD verborgen', async () => {
  const { ctx, page, errors } = await open();
  const { play } = await desktopCheck(page, 1280, 800, { x: 92, pageH: 676 });
  // B-284: keine Blätterleiste (B-266); Home-Knopf („Zurück zum Regal“) oben links bei (28, 16), 48 hoch
  assert.equal(await page.isVisible('.tabs-up'), false, 'keine Blätterleiste');
  const backBtn = await rect(page, '#book-back');
  assert.ok(near(backBtn.left, 28) && near(backBtn.top, 16) && near(backBtn.height, 48), `Zurück zum Regal ${JSON.stringify(backBtn)}`);
  assert.ok(play.bottom <= 766, `Goldknopf Unterkante ${play.bottom}`);
  assert.ok(await page.evaluate(() => document.getElementById('start-screen').scrollHeight <= 800), 'scrollHeight <= 800');
  // ohne Fortschritt: alle normalen Karten offen (ALL_MAPS_OPEN), die erste gewählt
  assert.equal(await current(page), M0);
  assert.equal(await page.locator('.map-tab.current').getAttribute('aria-pressed'), 'true');
  for (const id of MAP_ORDER) assert.equal(await page.locator(`${tab(id)}.locked`).count(), 0, `${id} offen`);
  assert.doesNotMatch(await page.locator(tab(M1)).getAttribute('aria-label'), /gesperrt/);
  assert.equal(await text(page, '.book-name'), MAPS[M0].name);
  assert.doesNotMatch(await text(page, '.book-next'), /Ein Sieg öffnet/);
  assert.match(await text(page, '.book-play'), /Spielen/);
  assert.equal(await page.locator('#hud-bar').isVisible(), false, 'HUD hinter dem Startbild verborgen');
  assert.equal(await page.locator('#sound').isVisible(), true, 'Ton bleibt erreichbar');
  // 1366x768: Buch mittig (linke Seite x 135), Seiten 32 px kürzer (644), ohne Scrollen
  await page.setViewportSize({ width: 1366, height: 768 });
  await desktopCheck(page, 1366, 768, { x: 135, pageH: 644 });
  // 1024x768 (kleinster Desktop laut Bauvorlage): kein Scrollen, nichts ragt über die Seiten,
  // Goldknopf ganz im Fenster, Reiter überlappen weder einander noch Kopf- und Fußknöpfe
  await page.setViewportSize({ width: 1024, height: 768 });
  assert.ok(await noScroll(page), '1024: kein Scrollen');
  assert.deepEqual(await outsidePages(page), [], '1024: nichts ragt über die Seiten');
  assert.ok(inView(await rect(page, '.book-play'), 1024, 768), '1024: Goldknopf im Fenster');
  const smallTabs = await rects(page, '.map-tab');
  for (let i = 1; i < smallTabs.length; i++) assert.ok(smallTabs[i].top >= smallTabs[i - 1].bottom - 0.5, `1024: Reiter ${i} überlappt nicht`);
  for (const t of smallTabs) assert.ok(inView(t, 1024, 768), '1024: Reiter im Fenster');
  // Kopf- und Fußknöpfe: alle sichtbaren Knöpfe im Startbild außerhalb von Buch und Reitern, dazu der Ton-Knopf
  const chrome = await page.evaluate(() => [...document.querySelectorAll('#start-screen button, #sound')]
    .filter((b) => !b.closest('.map-tabs, .map-book') && b.offsetParent && getComputedStyle(b).visibility !== 'hidden')
    .map((b) => ({ c: b.id || b.className, ...b.getBoundingClientRect().toJSON() })));
  assert.ok(chrome.length > 0, '1024: Kopf- und Fußknöpfe gefunden');
  const hit = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  for (const t of smallTabs.filter((x) => !x.paged)) for (const b of chrome) assert.ok(!hit(t, b), `1024: Reiter überlappt ${b.c}`);
  await page.setViewportSize({ width: 1366, height: 768 });
  // Esc schließt das Startbild beim ersten Laden nicht (es läuft noch kein Spiel); B-284: Esc führt zum Regal
  await page.keyboard.press('Escape');
  assert.equal(await shown(page), true, 'Startbild bleibt');
  assert.equal(await page.isVisible('.shelf-view'), true, 'Esc zeigt das Regal');
  await page.keyboard.press(' '); // B-284: Fokus liegt auf dem Buch, Leertaste schlägt es auf
  await page.waitForSelector('.map-tab.current');
  // Leertaste löst den Goldknopf aus: startet die gewählte Karte, aber keine Welle
  await page.keyboard.press(' ');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.deepEqual(await game(page), { mapId: M0, wave: 0, status: 'playing' });
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-253 Goldverlauf nur am Goldknopf (Modus Normal, außerhalb des Umschalters)', async () => {
  const { ctx, page, errors } = await open(undefined, TWO_STARS);
  const gold = await page.evaluate(() => [...document.querySelectorAll('#start-screen *')]
    .filter((e) => e.getClientRects().length && !e.closest('.start-mode') && getComputedStyle(e).backgroundImage.includes('rgb(255, 212, 90)'))
    .map((e) => (e.classList.contains('book-play') ? 'book-play' : `${e.tagName} ${e.className?.baseVal ?? e.className}`)));
  assert.deepEqual(gold, ['book-play']);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-253 Bedienung: Reiter wählt nur, Goldknopf startet; noch nicht gespielte Karte ist offen', async () => {
  const { ctx, page, errors } = await open(undefined, TWO_STARS);
  assert.equal(await current(page), 'ice', 'neueste freigeschaltete Karte vorgewählt');
  // ALL_MAPS_OPEN: auch die Karte hinter dem letzten Sieg ist offen und spielbar (B-284: anderes Buch, über das Regal)
  await selectMap(page, 'fork');
  assert.equal(await current(page), 'fork');
  assert.equal(await page.locator(tab('fork')).getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator(`${tab('fork')}.locked`).count(), 0);
  assert.equal(await page.locator('.map-book.locked').count(), 0);
  assert.equal(await text(page, '.book-name'), MAPS.fork.name);
  assert.equal(await text(page, '.book-status'), 'Noch nicht gespielt');
  assert.match(await text(page, '.book-play'), /Spielen/);
  assert.equal(await shown(page), true, 'Klick auf den Reiter startet nicht');
  // offener Reiter: Klick wählt nur
  await selectMap(page, 'meadow'); // B-284: zurück ins Buch von Wiese
  assert.equal(await current(page), 'meadow');
  assert.equal(await text(page, '.book-name'), MAPS.meadow.name);
  await page.click(tab('ice'));
  assert.equal(await shown(page), true, 'Klick auf den Reiter startet nicht');
  assert.equal(await current(page), 'ice');
  assert.equal(await page.locator(tab('ice')).getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator(tab('meadow')).getAttribute('aria-pressed'), 'false');
  assert.equal(await text(page, '.book-name'), 'Eiswelt');
  assert.match(await text(page, '.book-play'), /Spielen/);
  await page.click('.book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, 'ice');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-253 Doppelklick: offener Reiter startet, auch ohne Sieg auf der Vorgängerkarte', async () => {
  const { ctx, page, errors } = await open(undefined, TWO_STARS);
  await selectMap(page, 'fork'); // B-284: Zangenangriff steht im Buch Kapitel 2
  await page.dblclick(tab('fork'));
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, 'fork');
  assert.deepEqual(errors, []);
  await ctx.close();
});

// B-284 Teil C: Albtraum ist erst mit 3 Sternen auf einer Karte wählbar; Wiese 3 Sterne, Eiswelt angespielt (vorgewählt)
const ONE_GOLD = { maps: { meadow: { bestWave: MAX_WAVES, stars: 3 }, ice: { bestWave: 15, stars: 0 } } };
test('B-253 Albtraum gesperrt: Goldknopf „Zu Normal wechseln“ schaltet auf Normal, Karte bleibt gewählt', async () => {
  const { ctx, page, errors } = await open(undefined, ONE_GOLD);
  assert.equal(await current(page), 'ice');
  // Register Albtraum im Buch (offen, weil Wiese 3 Sterne hat); Eiswelt selbst ist im Albtraum gesperrt
  await page.click('.start-mode [data-mode="nightmare"]');
  assert.match(await page.locator('#start-screen').getAttribute('class'), /nightmare/);
  assert.equal(await current(page), 'ice', 'Moduswechsel behält die Karte');
  assert.equal(await page.locator('.map-book.locked').count(), 1);
  assert.equal(await text(page, '.book-status'), 'Albtraum gesperrt');
  assert.match(await text(page, '.book-next'), /3 Sterne im Normalmodus/);
  assert.match(await text(page, '.book-play'), /Zu Normal wechseln/);
  await page.click('.book-play');
  assert.equal(await shown(page), true, 'startet nicht');
  assert.doesNotMatch(await page.locator('#start-screen').getAttribute('class') ?? '', /nightmare/);
  assert.equal(await page.locator('.start-mode [data-mode="normal"]').getAttribute('aria-checked'), 'true');
  assert.equal(await current(page), 'ice');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-253 Tastatur: ↑/↓ wählt (auch gesperrte), →/← wechselt den Modus, Enter startet die gewählte Karte', async () => {
  const { ctx, page, errors } = await open(undefined, TWO_STARS);
  // Sterne stehen im zugänglichen Namen und im Buch
  assert.match(await page.locator(tab(M0)).getAttribute('aria-label'), /2 (von 3 )?Sterne/);
  assert.equal(await current(page), M1);
  await page.keyboard.press('ArrowUp');
  assert.equal(await current(page), M0);
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.map), M0, 'Fokus = gewählter Reiter');
  assert.match(await text(page, '.book-status'), new RegExp(`^Beste Welle ${MAX_WAVES} / ${MAX_WAVES}`));
  await page.keyboard.press('ArrowDown');
  assert.equal(await current(page), M1, '↓ wählt den nächsten Reiter');
  await page.keyboard.press('ArrowDown');
  assert.equal(await current(page), MAP_BOOKS[0].maps[2], '↓ wählt auch gesperrte (B-284: nur im Buch)');
  await page.keyboard.press('ArrowDown');
  assert.equal(await current(page), MAP_BOOKS[0].maps[2], 'B-284: ↓ bleibt am Ende des Buchs');
  assert.equal(await shown(page), true);
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('ArrowUp');
  assert.equal(await current(page), M0);
  // B-284 Teil C: ohne 3 Sterne bleibt → bei Normal und zeigt den Hinweis (gleiche Sperre wie der Klick)
  await page.keyboard.press('ArrowRight');
  assert.doesNotMatch(await page.locator('#start-screen').getAttribute('class') ?? '', /nightmare/, '→ bleibt bei Normal (Albtraum gesperrt)');
  assert.equal(await text(page, '.ob-hint'), 'Albtraum öffnet mit 3 Sternen auf einer Karte');
  assert.equal(await current(page), M0, 'Karte bleibt gewählt');
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.locator('.start-mode [data-mode="normal"]').getAttribute('aria-checked'), 'true', '← zurück zu Normal');
  await page.keyboard.press('Enter');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, M0);
  assert.equal(await page.locator('#hud-bar').isVisible(), true);
  assert.equal(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).lastMap, PROGRESS_KEY), M0, 'Wahl gemerkt');
  // Neu laden: zuletzt gespielte Karte gewählt; per Reiter + Goldknopf die zweite Karte starten
  await page.reload();
  await openSheet(page); // B-284: über das Regal
  assert.equal(await current(page), M0);
  await enterGame(page, M1);
  assert.equal((await game(page)).mapId, M1);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-253 Öffnen: zuletzt gespielte 6. Karte ist gewählt und sichtbar, Moduswechsel behält sie', async () => {
  const last = MAP_ORDER[5];
  const { ctx, page, errors } = await open(undefined, { ...ALL_WON, lastMap: last });
  assert.equal(await current(page), last);
  assert.equal(await page.locator(tab(last)).getAttribute('aria-pressed'), 'true');
  assert.ok(inView(await rect(page, tab(last)), 1280, 800), 'gewählter Reiter im Fenster');
  assert.equal(await text(page, '.book-name'), MAPS[last].name);
  await page.click('.start-mode [data-mode="nightmare"]');
  assert.equal(await current(page), last);
  assert.equal(await text(page, '.book-name'), MAPS[last].name);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-253 Handy 844x390: Titel ganz, Einband 836 x 330, Zeilen 46 hoch, Goldknopf 220 x 52, Knöpfe >= 44, Tipp wählt, Goldknopf startet', async () => {
  const { ctx, page, errors } = await open({ width: 844, height: 390 }, TWO_STARS, { hasTouch: true, isMobile: true });
  assert.ok(await titleFits(page), 'Titel nicht abgeschnitten');
  // B-284 Teil B: Einband 836 x 330 bei (4, 56), Zeilen 46 hoch auf der linken Seite, Goldknopf 220 x 52 mit Unterkante <= 380
  const book = await rect(page, '.map-book');
  assert.ok(near(book.x, 4) && near(book.y, 56) && near(book.width, 836) && near(book.height, 330) && inView(book, 844, 390), `Buch ${JSON.stringify(book)}`);
  const left = await rect(page, '.page-l');
  const tabs = await rects(page, '.map-tab');
  assert.equal(tabs.length, bookTabs(await current(page))); // B-284: Zeilen des Buchs
  for (const t of tabs) {
    assert.ok(near(t.height, 46) && t.left >= left.left && t.right <= left.right, `Zeile ${t.width} x ${t.height}`);
    assert.ok(inView(t, 844, 390), `Zeile im Fenster ${JSON.stringify(t)}`);
  }
  const play = await rect(page, '.book-play');
  assert.ok(near(play.height, 52) && near(play.width, 220) && play.bottom <= 380 && inView(play, 844, 390), `Goldknopf ${JSON.stringify(play)}`);
  assert.ok(await noScroll(page), 'kein Scrollen');
  assert.deepEqual(await smallButtons(page), [], 'alle sichtbaren Knöpfe >= 44 x 44');
  // Tipp auf den Reiter wählt nur, Tipp auf den Goldknopf startet
  await page.locator(tab(M0)).tap();
  assert.equal(await current(page), M0);
  assert.equal(await shown(page), true);
  await page.locator('.book-play').tap();
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, M0);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-253 Handy 667x375 und 740x360: Buch mit zwei Seiten, Titel ganz, Zähler aus, Reiter >= 44, Knöpfe >= 44, kein Scrollen', async () => {
  const { ctx, page, errors } = await open({ width: 667, height: 375 }, TWO_STARS, { hasTouch: true, isMobile: true });
  for (const [w, h] of [[667, 375], [740, 360]]) {
    await page.setViewportSize({ width: w, height: h });
    // B-284 Teil B: zwei Seiten nebeneinander (statt einseitig), Goldknopf rechts mit Unterkante <= 366 (667x375)
    const pg = await page.evaluate(() => ['.page-l', '.page-r'].map((s) => document.querySelector(s).getBoundingClientRect().toJSON()));
    assert.ok(pg[0].width > 0 && pg[1].width > 0 && pg[1].left >= pg[0].right - 0.5, `${w}: zwei Seiten ${JSON.stringify(pg)}`);
    const play = await rect(page, '.book-play');
    assert.ok(play.left >= pg[1].left && play.right <= pg[1].right && (w !== 667 || play.bottom <= 366), `${w}: Goldknopf ${JSON.stringify(play)}`);
    assert.ok(await titleFits(page), `${w}: Titel nicht abgeschnitten`);
    assert.equal(await page.locator('.badge-count').isVisible(), false, `${w}: Zähler unsichtbar`);
    assert.ok(inView(await rect(page, '.map-book'), w, h), `${w}: Buch im Fenster`);
    for (const t of await rects(page, '.map-tab')) assert.ok(t.height >= 44 - 0.5 && inView(t, w, h), `${w}: Reiter ${JSON.stringify(t)}`);
    assert.ok(inView(await rect(page, '.book-play'), w, h), `${w}: Goldknopf im Fenster`);
    assert.deepEqual(await smallButtons(page), [], `${w}: alle sichtbaren Knöpfe >= 44 x 44`);
    assert.ok(await noScroll(page), `${w}: kein Scrollen`);
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-253 reduced motion: Goldknopf ohne Bereit-Puls', async () => {
  const { ctx, page, errors } = await open();
  const anim = () => page.locator('.book-play').evaluate((b) => getComputedStyle(b).animationName);
  assert.notEqual(await anim(), 'none', 'Bereit-Puls läuft');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await anim(), 'none');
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
  assert.equal(await page.locator('.map-tab.current').getAttribute('data-map'), M1);
  // B-284: Esc führt erst zum Regal, ein zweites Esc zurück zur Plakette
  await page.keyboard.press('Escape');
  assert.equal(await page.isVisible('.shelf-view'), true, 'Esc zeigt das Regal');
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

// ---------- B-266: Blätterleiste der Reiter ab 7 Karten (Bauvorlage Kartenblatt „Mehr als 6 Karten“) ----------
// B-282: neu freigeschaltet ist die letzte Karte in MAP_ORDER (seit dem Bergwerk nicht mehr race)
const NEWEST = MAP_ORDER.at(-1);
const RACE_NEW = { maps: Object.fromEntries(MAP_ORDER.slice(0, -1).map((id) => [id, { bestWave: MAX_WAVES, stars: 3 }])), lastMap: NEWEST };
const pagerState = (page) => page.evaluate((NEWEST) => {
  const r = (el) => el.getBoundingClientRect().toJSON();
  const win = r(document.querySelector('.map-tabs'));
  const inWin = (id) => { const el = document.querySelector(`.map-tab[data-map="${id}"]`); if (!el) return false; const b = r(el); return b.top >= win.top - 1 && b.bottom <= win.bottom + 1; };
  const up = document.querySelector('.tabs-up'), down = document.querySelector('.tabs-down');
  const top = document.querySelector('.top-buttons');
  return { win, up: { ...r(up), hidden: up.hidden, disabled: up.disabled, text: up.querySelector('.tabs-label').textContent },
    down: { ...r(down), hidden: down.hidden, disabled: down.disabled, text: down.querySelector('.tabs-label').textContent },
    top: top ? r(top) : null, raceIn: inWin(NEWEST), firstIn: inWin('meadow'), scrollH: document.documentElement.scrollHeight, vh: innerHeight, vw: innerWidth };
}, NEWEST);
const overlap = (a, b) => a && b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
for (const [w, h] of [[1280, 800], [1024, 768], [844, 390], [667, 375]]) {
  // B-284: Blätterleiste entfällt (Brief); Ersetzen oder Löschen entscheidet der Mensch im PR
  test.skip(`B-266 ${w}x${h}: ab 7 Karten Blätterleisten, neu freigeschaltete Karte sichtbar, Blättern zum Anfang, kein Scrollen und kein Überlappen`, async () => {
    const { ctx, page, errors } = await open({ width: w, height: h }, RACE_NEW);
    assert.equal(await current(page), NEWEST);
    let s = await pagerState(page);
    assert.equal(s.up.hidden, false); assert.equal(s.down.hidden, false);
    assert.ok(s.raceIn, 'gewählte, neue Karte liegt im Fenster');
    assert.equal(s.down.disabled, true, 'am Ende');
    assert.equal(s.up.disabled, false);
    assert.ok(s.scrollH <= s.vh, `Startbild scrollt: ${s.scrollH} > ${s.vh}`);
    for (const bar of [s.up, s.down]) {
      assert.ok(bar.height >= 44 - 0.5 && bar.bottom <= s.vh && bar.right <= s.vw, `Leiste im Fenster, >= 44 hoch: ${JSON.stringify(bar)}`);
      assert.ok(!overlap(bar, s.top), 'Leiste überlappt die Knöpfe oben rechts/unten');
    }
    await page.click('.tabs-up');
    s = await pagerState(page);
    assert.ok(s.firstIn, 'nach dem Blättern ist die erste Karte sichtbar');
    assert.deepEqual([s.up.disabled, s.up.text, s.down.disabled], [true, 'Anfang', false]);
    assert.equal(await current(page), NEWEST, 'Blättern ändert die Wahl nicht');
    // ↓ auf die letzte Karte holt sie wieder ins Fenster
    await page.click(tab('meadow'));
    for (let i = 0; i < MAP_ORDER.length - 1; i++) await page.keyboard.press('ArrowDown');
    s = await pagerState(page);
    assert.ok(s.raceIn, 'per Taste gewählte Karte im Fenster');
    // Albtraum-Ansicht: seit B-277 auch 7 Karten (race mit Albtraum), Leisten wie im Normalmodus
    await page.click('.start-mode button[data-mode="nightmare"]');
    s = await pagerState(page);
    assert.equal(s.up.hidden, false); assert.equal(s.down.hidden, false);
    assert.equal(await page.locator('.map-tab[data-map="race"]').count(), 1, 'race in der Albtraum-Ansicht');
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

// ---------- B-284: Regal mit Kapitelbüchern (Bauvorlage Start-Buecherregal, Teil A) ----------
// Sichtbare Fläche eines Lesezeichens ohne den rechten Nachbarn (grob über Rechtecke, Breite x Höhe über dem Buch)
const shelfState = (page) => page.evaluate(() => {
  const r = (e) => e.getBoundingClientRect().toJSON();
  const bms = [...document.querySelectorAll('.shelf-bm')].map((b) => {
    const n = b.querySelector('.bm-name'), fs = parseFloat(getComputedStyle(n).fontSize);
    const wr = b.parentElement; // ungedrehte Lage (der Fächer dreht nur um die Mitte unten)
    return { id: b.dataset.map, ...r(b), x: wr.offsetLeft, w: wr.offsetWidth, name: { height: n.offsetHeight, sw: n.scrollWidth, cw: n.clientWidth, fs }, visible: b.checkVisibility() };
  });
  return { bms, books: [...document.querySelectorAll('.shelf-book')].map(r), board: r(document.querySelector('.shelf-board')),
    mode: r(document.querySelector('.start-mode')), title: r(document.querySelector('.start-titles')),
    scrollH: Math.max(document.documentElement.scrollHeight, document.getElementById('start-screen').scrollHeight), vh: innerHeight, vw: innerWidth };
});
const BOOK_W = { 1280: [395, 395, 316], 844: [267, 267, 214], 667: [210, 210, 168] };
const BOOK_Y = { 1280: [296, 344, 640], 844: [190, 164, 354], 667: [179, 165, 344] };
for (const [w, h, m] of [[1280, 800, false], [844, 390, true], [667, 375, true]]) {
  test(`B-284 Regal ${w}x${h}: 8 Lesezeichen sichtbar, Bücher nach Bauvorlage, Namen ganz, Tippziele >= 44, kein Scrollen`, async () => {
    const { ctx, page, errors } = await open({ width: w, height: h }, ALL_WON, m ? { hasTouch: true, isMobile: true } : {}, { shelf: true });
    const s = await shelfState(page);
    assert.equal(s.bms.length, MAP_ORDER.length);
    assert.equal(s.bms.filter((b) => b.visible).length, 8, '8 Lesezeichen sichtbar');
    assert.ok(s.scrollH <= s.vh, `kein Scrollen ${s.scrollH} > ${s.vh}`);
    const [by, bh, boardY] = BOOK_Y[w];
    s.books.forEach((b, i) => assert.ok(near(b.width, BOOK_W[w][i], 2) && near(b.top, by, 2) && near(b.height, bh, 2), `Buch ${i} ${JSON.stringify(b)}`));
    if (w === 1280) assert.ok(near(s.books[0].left, 41, 2), `Buch 1 x ${s.books[0].left}`);
    assert.ok(near(s.board.top, boardY, 1) && s.board.bottom <= h, `Brett ${JSON.stringify(s.board)}`);
    assert.ok(s.mode.right <= s.title.left, `Umschalter ${s.mode.right} überlappt Titel ${s.title.left}`);
    for (const b of s.bms) {
      assert.ok(b.x >= 0 && b.x + b.w <= w && b.top >= 0, `${b.id} im Bild`);
      assert.ok(b.name.sw <= b.name.cw, `${b.id}: Name abgeschnitten (${b.name.sw} > ${b.name.cw})`);
      assert.ok(b.name.height <= 2 * b.name.fs * 1.05 + 0.5, `${b.id}: Name höchstens 2 Zeilen (${b.name.height})`);
    }
    // Tippziele: Lesezeichen sichtbar breiter als 44 bis zum rechten Nachbarn, über dem Buch mindestens 44 hoch; Bücher >= 44
    for (const book of MAP_BOOKS) {
      const list = book.maps.map((id) => s.bms.find((b) => b.id === id));
      list.forEach((b, i) => {
        const right = list[i + 1] ? list[i + 1].left : b.right;
        assert.ok(right - b.left >= 44 && by - b.top >= 44, `${b.id}: Tippziel ${right - b.left} x ${by - b.top}`);
      });
    }
    for (const b of s.books) assert.ok(b.width >= 44 && b.height >= 44);
    assert.deepEqual(await smallButtons(page), [], 'alle sichtbaren Knöpfe >= 44 x 44');
    assert.equal(await page.isVisible('.start-mode'), true, 'Umschalter im Regal');
    assert.equal(await page.isVisible('.cos-open'), true, '„Aussehen“ erreichbar');
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

test('B-284 Regal: Buch öffnet seine Reiter (erste gewählt), Lesezeichen wählt die Karte, „Zurück zum Regal“ und Esc, ↑/↓ nur im Buch', async () => {
  const { ctx, page, errors } = await open(undefined, TWO_STARS, {}, { shelf: true });
  await page.click('.shelf-book[data-book="k2"]');
  await page.waitForSelector('.map-tab.current');
  assert.equal(await page.locator('.map-tab').count(), 3, '3 Reiter');
  assert.deepEqual(await page.$$eval('.map-tab', (bs) => bs.map((b) => b.dataset.map)), MAP_BOOKS[1].maps);
  assert.equal(await current(page), MAP_BOOKS[1].maps[0], 'erste Karte gewählt');
  assert.equal(await page.isVisible('.shelf-view'), false);
  await page.keyboard.press('ArrowUp');
  assert.equal(await current(page), MAP_BOOKS[1].maps[0], '↑ bleibt im Buch');
  // Zurück zum Regal: Fokus auf dem Buch, aus dem man kam
  await page.click('#book-back');
  assert.equal(await page.isVisible('.shelf-view'), true);
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.book), 'k2');
  // Lesezeichen: Kartenblatt mit dieser Karte, ein Klick bis „Spielen“
  await page.click('.shelf-bm[data-map="fork"]');
  await page.waitForSelector('.map-tab.current[data-map="fork"]');
  assert.equal(await text(page, '.book-name'), 'Zangenangriff');
  await page.keyboard.press('Escape');
  assert.equal(await page.isVisible('.shelf-view'), true, 'Esc zurück zum Regal');
  assert.equal(await shown(page), true);
  await page.click('.shelf-bm[data-map="race"]');
  await page.click('.book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, 'race', 'Lesezeichen + Spielen = 2 Klicks');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-284 Regal: reduced motion ohne Herausziehen, Sterne je Buch im aria-label', async () => {
  const { ctx, page, errors } = await open(undefined, { maps: { meadow: { bestWave: MAX_WAVES, stars: 3 }, ice: { bestWave: MAX_WAVES, stars: 2 }, volcano: { bestWave: MAX_WAVES, stars: 1 } } }, { reducedMotion: 'reduce' }, { shelf: true });
  assert.match(await page.locator('.shelf-book[data-book="k1"]').getAttribute('aria-label'), /6 von 9 Sternen/);
  await page.hover('.shelf-bm[data-map="ice"]');
  assert.equal(await page.locator('.shelf-bm[data-map="ice"]').evaluate((b) => getComputedStyle(b).transform), 'none');
  assert.deepEqual(errors, []);
  await ctx.close();
});

// ---------- B-284 Teil B: Buch offen (Kapitelseiten mit Zeilen, Register Normal | Albtraum) ----------
test('B-284 Teil B Register: Wiese Normal, Tipp auf Albtraum behält die Karte, Look .nm, aria-checked springt; Register >= 44 sichtbar', async () => {
  const { ctx, page, errors } = await open(undefined, { ...ALL_WON, lastMap: 'meadow' });
  assert.equal(await text(page, '.book-name'), 'Wiese');
  const reg = (m) => `.start-mode [data-mode="${m}"]`;
  const cover = await rect(page, '.map-book');
  for (const m of ['normal', 'nightmare']) {
    const r = await rect(page, reg(m));
    assert.ok(r.width >= 44 && cover.top - r.top >= 44, `Register ${m} sichtbar ${r.width} x ${cover.top - r.top}`);
    assert.ok(r.right <= cover.right && r.bottom > cover.top, `Register ${m} steckt am oberen Einbandrand`);
  }
  assert.equal(await page.isVisible(reg('endless')), false, 'nur Normal | Albtraum');
  await page.click(reg('nightmare'));
  assert.equal(await text(page, '.book-name'), 'Wiese', 'Karte bleibt gewählt');
  assert.equal(await page.locator('.map-book.nm').count(), 1);
  assert.equal(await page.locator(reg('nightmare')).getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator(reg('normal')).getAttribute('aria-checked'), 'false');
  assert.match(await text(page, '.ob-chap'), /^Kapitel 1 · Albtraum$/);
  const nmTop = (await rect(page, reg('nightmare'))).top;
  assert.ok(near((await rect(page, reg('normal'))).top - nmTop, 6), 'aktives Register 6 px höher');
  await page.click(reg('normal'));
  assert.equal(await page.locator('.map-book.nm').count(), 0);
  assert.equal(await text(page, '.book-name'), 'Wiese');
  assert.deepEqual(errors, []);
  await ctx.close();
});

for (const [w, h, m, playMax] of [[1280, 800, false, 766], [844, 390, true, 380], [667, 375, true, 366]]) {
  test(`B-284 Teil B ${w}x${h}: je Buch so viele Zeilen wie Karten, Name und Beschreibung der gewählten Karte, 2 Klicks bis Spielstart`, async () => {
    const { ctx, page, errors } = await open({ width: w, height: h }, ALL_WON, m ? { hasTouch: true, isMobile: true } : {}, { shelf: true });
    for (const b of MAP_BOOKS) {
      await page.click(`.shelf-book[data-book="${b.id}"]`);
      await page.waitForSelector('.map-tab.current');
      assert.deepEqual(await page.$$eval('.map-tab', (bs) => bs.map((x) => x.dataset.map)), b.maps, `${b.id}: Zeilen`);
      for (const [i, id] of b.maps.entries()) {
        await page.click(tab(id));
        assert.equal(await current(page), b.maps[i]);
        assert.equal(await text(page, '.book-name'), MAPS[id].name, `Zeile ${i + 1} gewählt = Karte ${i + 1}`);
        assert.equal(await text(page, '.ob-desc'), MAP_INFO[id].desc);
        const nm = await page.locator('.book-name').evaluate((e) => ({ h: e.offsetHeight, fs: parseFloat(getComputedStyle(e).fontSize), sw: e.scrollWidth, cw: e.clientWidth }));
        assert.ok(nm.h < nm.fs * 1.6 && nm.sw <= nm.cw, `${id}: Name in einer Zeile ${JSON.stringify(nm)}`);
        const [d, g] = [await rect(page, '.ob-desc'), await rect(page, '.ob-goals')];
        assert.ok(d.bottom < g.top, `${id}: Beschreibung ${d.bottom} über den Zielen ${g.top}`);
      }
      for (const t of await rects(page, '.map-tab')) assert.ok(t.height >= 44 - 0.5, `Zeile ${t.height} hoch`);
      assert.ok((await rect(page, '.book-play')).bottom <= playMax, 'Goldknopf Unterkante');
      assert.ok(await noScroll(page), 'kein Scrollen');
      assert.deepEqual(await smallButtons(page), [], 'alle sichtbaren Knöpfe >= 44 x 44');
      await page.click('#book-back');
    }
    // 2 Klicks: Lesezeichen, Spielen
    await page.click('.shelf-bm[data-map="volcano"]');
    await page.click('.book-play');
    await page.waitForSelector('#start-screen', { state: 'hidden' });
    assert.equal((await game(page)).mapId, 'volcano');
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

// ---------- B-284 Teil C: Albtraum-Regal und Albtraum-Buch ----------
test('B-284 Teil C Umschalter gesperrt (frischer Fortschritt): Tipp zeigt den Hinweis, aria-checked bleibt, Endlos aus; im Buch ebenso', async () => {
  const { ctx, page, errors } = await open(undefined, null, {}, { shelf: true });
  const nmBtn = page.locator('.start-mode [data-mode="nightmare"]');
  assert.equal(await nmBtn.getAttribute('aria-disabled'), 'true');
  assert.equal(await page.locator('.start-mode [data-mode="endless"]').getAttribute('aria-disabled'), 'true');
  for (const b of await page.locator('.start-mode button').all()) assert.ok((await b.boundingBox()).height >= 44, 'Knopf >= 44 hoch');
  await nmBtn.click({ force: true });
  assert.equal(await page.locator('.ob-hint').getAttribute('role'), 'status');
  assert.equal(await page.isVisible('.ob-hint'), true);
  assert.equal(await text(page, '.ob-hint'), 'Albtraum öffnet mit 3 Sternen auf einer Karte');
  const [hint, mode] = [await rect(page, '.ob-hint'), await rect(page, '.start-mode')];
  assert.ok(hint.top >= mode.bottom, 'Hinweis unter dem Umschalter');
  assert.equal(await nmBtn.getAttribute('aria-checked'), 'false');
  assert.equal(await page.locator('.start-mode [data-mode="normal"]').getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('.shelf-view.nm').count(), 0);
  // Buch: Register Albtraum ebenso gesperrt (Hinweis neben dem Zurück-Knopf)
  await page.click('.shelf-book[data-book="k1"]');
  await nmBtn.click({ force: true });
  assert.equal(await page.isVisible('.ob-hint'), true);
  assert.equal(await page.locator('.map-book.nm').count(), 0);
  assert.deepEqual(errors, []);
  await ctx.close();
});

const NM_ONE = { maps: { meadow: { bestWave: MAX_WAVES, stars: 3 } }, nightmare: { meadow: { bestWave: MAX_WAVES, badge: 1 } } };
test('B-284 Teil C Albtraum-Regal 1280x800: Look .nm, Abzeichen an Wiese, Schlösser, Kerzen in den Lücken, Bücher an gleicher Stelle, Buch offen und Rückkehr im Albtraum', async () => {
  const { ctx, page, errors } = await open(undefined, NM_ONE, {}, { shelf: true });
  const books = () => page.$$eval('.shelf-book', (bs) => bs.map((b) => b.getBoundingClientRect().toJSON()));
  const before = await books();
  await page.click('.start-mode [data-mode="nightmare"]');
  await page.waitForSelector('.shelf-view.nm');
  assert.deepEqual(await books(), before, 'Bücher an denselben Stellen wie im Normalmodus');
  assert.equal(await page.locator('.shelf-bm[data-map="meadow"] .bm-slot').count(), 3, 'Wiese zeigt 3 Abzeichen-Plätze');
  assert.match(await page.locator('.shelf-bm[data-map="meadow"]').getAttribute('aria-label'), /1 von 3 Abzeichen/);
  assert.match(await text(page, '.shelf-bm[data-map="ice"] .bm-lock'), /3 Sterne/);
  assert.match(await text(page, '.shelf-bm[data-map="mine"] .bm-lock'), /3 Sterne/); // B-287a: Zwergenmine mit Albtraum
  assert.match(await page.locator('.shelf-book[data-book="k3"]').getAttribute('aria-label'), /0 von 6 Abzeichen/);
  const st = await page.evaluate(() => {
    const r = (e) => e.getBoundingClientRect();
    const bk = [...document.querySelectorAll('.shelf-book')].map(r);
    const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    const candles = [...document.querySelectorAll('.shelf-candle')].map(r);
    return { candles: candles.length, hit: candles.some((c) => bk.some((b) => hit(c, b))), bats: document.querySelectorAll('.shelf-bat').length,
      wisps: document.querySelectorAll('.shelf-wisp').length, vignette: document.querySelectorAll('[class*="vignette"]').length,
      mood: [...document.querySelectorAll('.shelf-beam, .shelf-candle, .shelf-glow, .shelf-web, .shelf-bat, .shelf-wisp')].every((e) => getComputedStyle(e).pointerEvents === 'none'),
      hint: document.querySelector('.shelf-hint')?.textContent };
  });
  assert.deepEqual(st, { candles: 2, hit: false, bats: 2, wisps: 2, vignette: 0, mood: true, hint: 'Albtraum: Abzeichen Bronze, Silber, Gold · Karten mit Schloss brauchen erst 3 Sterne' });
  assert.ok(await noScroll(page), 'kein Scrollen');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await page.locator('.sc-flame').first().evaluate((e) => getComputedStyle(e).animationName), 'none');
  // Buch offen im Albtraum-Look; nach einer Albtraum-Partie öffnet „Karten“ das Buch wieder im Albtraum
  await page.click('.shelf-bm[data-map="meadow"]');
  await page.waitForSelector('.map-book.nm');
  assert.equal(await text(page, '.book-name'), 'Wiese');
  await page.click('.book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  await page.evaluate(() => { window.__game().status = 'lost'; });
  await page.waitForSelector('#overlay:not([hidden]) .end-card');
  await page.click('#to-maps');
  await page.waitForSelector('#start-screen:not([hidden]) .map-book.nm');
  assert.equal(await current(page), 'meadow');
  assert.deepEqual(errors, []);
  await ctx.close();
});

// ---------- B-285: Normal-Regal mit Pflanze, Sanduhr, Messing, Goldprägung, dezentem Sonnenstrahl ----------
const normalDeco = (page) => page.evaluate(() => {
  const r = (e) => e.getBoundingClientRect();
  const all = (q) => [...document.querySelectorAll(q)];
  const box = (q) => { const b = document.querySelector(q)?.getBoundingClientRect(); return b && { w: Math.round(b.width * 10) / 10, h: Math.round(b.height * 10) / 10, cx: b.left + b.width / 2, bottom: b.bottom }; };
  const books = all('.shelf-book').map(r);
  const gap = (a, b) => Math.max(b.left - a.right, a.left - b.right, b.top - a.bottom, a.top - b.bottom);
  const free = Math.min(...all('.shelf-plant, .shelf-hourglass').flatMap((d) => books.map((b) => gap(r(d), b))));
  const hit = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  const texts = all('.sb-chap, .sb-title, .sb-emblem, .sb-sum').map(r);
  const deco = all('.shelf-plant, .shelf-hourglass, .brass-corner, .sb-orn, .sb-cap').map(r);
  const n = (q) => document.querySelectorAll(q).length;
  return { plant: box('.shelf-plant'), glass: box('.shelf-hourglass'), free, overText: deco.some((d) => texts.some((t) => hit(d, t))),
    counts: [n('.shelf-plant'), n('.shelf-hourglass'), n('.brass-corner'), n('.shelf-candle'), n('.shelf-sunbeam'), n('.shelf-lamp'), n('.shelf-beam'), n('.shelf-moonspot')],
    dust: n('.shelf-dust'), inert: all('.shelf-plant, .shelf-hourglass, .shelf-sunbeam, .shelf-dust').every((e) => getComputedStyle(e).pointerEvents === 'none') };
});
for (const [w, h, m, plant, glass, free, dust] of [[1280, 800, false, [26, 46], [22, 38], 9, 4], [844, 390, true, [14, 26], [12, 21], 8, 2], [667, 375, true, [12, 22], [10, 18], 5, 2]]) {
  test(`B-285 Normal-Regal ${w}x${h}: Pflanze und Sanduhr in den Lücken, 12 Messingecken, ein Sonnenstrahl, kein Mondstrahl, nichts über Deckeltext`, async () => {
    const { ctx, page, errors } = await open({ width: w, height: h }, ALL_WON, m ? { hasTouch: true, isMobile: true } : {}, { shelf: true });
    const d = await normalDeco(page);
    assert.deepEqual(d.counts, [1, 1, 12, 0, 1, 0, 0, 0]);
    assert.equal(d.dust, dust);
    assert.deepEqual([d.plant.w, d.plant.h], plant);
    assert.deepEqual([d.glass.w, d.glass.h], glass);
    assert.ok(d.free >= free, `Abstand zu den Büchern ${d.free} >= ${free}`);
    assert.equal(d.overText, false, 'keine Deko über Kapitel, Titel, Emblem, Summe');
    assert.equal(d.inert, true, 'Deko fängt keine Klicks');
    if (w === 1280) {
      assert.ok(Math.abs(d.plant.cx - 461) <= 1 && Math.abs(d.plant.bottom - 644) <= 1, `Pflanze ${JSON.stringify(d.plant)}`);
      assert.ok(Math.abs(d.glass.cx - 903) <= 1, `Sanduhr ${JSON.stringify(d.glass)}`);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.deepEqual(await page.$$eval('.shelf-dust', (es) => [...new Set(es.map((e) => getComputedStyle(e).animationName))]), ['none']);
      await page.click('.start-mode [data-mode="nightmare"]');
      await page.waitForSelector('.shelf-view.nm');
      assert.equal(await page.locator('.shelf-plant, .shelf-hourglass, .shelf-sunbeam, .shelf-sunspot, .shelf-dust, .brass-corner, .sb-orn, .shelf-grain').count(), 0, 'Albtraum ohne Normal-Deko');
      assert.equal(await page.locator('.shelf-candle').count(), 2);
    }
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

// ---------- B-284: zusätzliche Randfälle (tester) ----------
// Bauvorlage Teil B: „Albtraum, Karte ohne Albtraum (Zwergenmine): Zeile ‚nur Normal‘, sonst wie gesperrt“ und
// „Linke Seite hat genau so viele Zeilen wie das Buch Karten (3/3/2)“; Teil A: „Klick Lesezeichen: Buch offen mit dieser Karte gewählt“
const ALL_THREE = { maps: Object.fromEntries(MAP_ORDER.map((id) => [id, { bestWave: MAX_WAVES, stars: 3 }])) };
test('B-284 Albtraum: Lesezeichen Zwergenmine öffnet Kapitel 3 mit 2 Zeilen, Zwergenmine gewählt (B-287a: mit Albtraum); Register-Wechsel behält sie', async () => {
  const { ctx, page, errors } = await open(undefined, ALL_THREE, {}, { shelf: true });
  await page.click('.start-mode [data-mode="nightmare"]');
  await page.waitForSelector('.shelf-view.nm');
  await page.click('.shelf-bm[data-map="mine"]');
  await page.waitForSelector('.map-book-wrap:not([hidden])');
  assert.deepEqual(await page.$$eval('.ob-row', (r) => r.map((x) => x.dataset.map)), MAP_BOOKS[2].maps, 'Zeilen wie im Buch (2)');
  assert.equal(await current(page), 'mine', 'Lesezeichen wählt die Zwergenmine');
  assert.doesNotMatch(await text(page, '.ob-row[data-map="mine"]'), /nur Normal/, 'B-287a: Zwergenmine hat Albtraum');
  assert.equal(await text(page, '.book-name'), MAPS.mine.name);
  // Register Normal und zurück Albtraum: Karte bleibt
  await page.click('.start-mode [data-mode="normal"]');
  assert.equal(await current(page), 'mine');
  await page.click('.start-mode [data-mode="nightmare"]');
  assert.equal(await current(page), 'mine', 'Wechsel in den Albtraum behält die Zwergenmine');
  assert.equal(await text(page, '.book-name'), MAPS.mine.name);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-284 Teil C Albtraum gesperrt per Tastatur: ←/→ im Regal und im Buch lassen aria-checked auf Normal, Hinweis erscheint', async () => {
  const { ctx, page, errors } = await open(undefined, null, {}, { shelf: true });
  const checked = () => page.$$eval('.start-mode [role="radio"]', (b) => b.filter((x) => x.getAttribute('aria-checked') === 'true').map((x) => x.dataset.mode));
  await page.locator('.shelf-book[data-book="k1"]').focus();
  await page.keyboard.press('ArrowRight');
  assert.deepEqual(await checked(), ['normal']);
  assert.equal(await page.locator('.shelf-view.nm').count(), 0);
  assert.equal(await text(page, '.ob-hint'), 'Albtraum öffnet mit 3 Sternen auf einer Karte');
  await page.keyboard.press('ArrowRight');
  assert.deepEqual(await checked(), ['normal'], 'auch zweimal → kein Endlos');
  await page.keyboard.press('Enter');
  await page.waitForSelector('.map-book-wrap:not([hidden])');
  await page.keyboard.press('ArrowRight');
  assert.deepEqual(await checked(), ['normal']);
  assert.equal(await page.locator('.map-book.nm').count(), 0);
  assert.deepEqual(errors, []);
  await ctx.close();
});

// Weitere häufige Fenstergrößen (Laptop, kleines Handy quer): kein Scrollen, Namen ganz und höchstens 2 Zeilen, Umschalter frei
for (const [w, h, m] of [[1366, 768, false], [740, 360, true]]) {
  test(`B-284 Regal ${w}x${h}: kein Scrollen, alle Namen ganz, Umschalter überlappt Titel nicht`, async () => {
    const { ctx, page, errors } = await open({ width: w, height: h }, ALL_THREE, m ? { hasTouch: true, isMobile: true } : {}, { shelf: true });
    const s = await shelfState(page);
    assert.equal(s.bms.filter((b) => b.visible).length, 8);
    assert.ok(s.scrollH <= s.vh, `kein Scrollen ${s.scrollH} > ${s.vh}`);
    // 740x360: Umschalter und Titel stoßen bündig aneinander (Rundung < 1 px)
    assert.ok(s.mode.right <= s.title.left + 1, `Umschalter ${s.mode.right} überlappt Titel ${s.title.left}`);
    for (const b of s.bms) {
      assert.ok(b.name.sw <= b.name.cw, `${b.id}: Name abgeschnitten`);
      assert.ok(b.name.height <= 2 * b.name.fs * 1.05 + 0.5, `${b.id}: höchstens 2 Zeilen (${b.name.height})`);
    }
    await page.click('.shelf-bm[data-map="mine"]');
    await page.waitForSelector('.map-book-wrap:not([hidden])');
    assert.ok(await noScroll(page), 'Buch offen ohne Scrollen');
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

// B-284: Ton auf dem Startbildschirm: Regal und Buch, Normal und Albtraum; Feld im Fenster, Symbol wechselt,
// Zustand gilt im Spiel; im Albtraum sind die Knöpfe violett (night-card-a), in Normal nicht
test('B-284 Ton auf dem Startbildschirm: Regal und Buch, Normal und Albtraum, Zustand gilt im Spiel', async () => {
  const { ctx, page, errors } = await open(undefined, { maps: { meadow: { bestWave: MAX_WAVES, stars: 3 } } }, {}, { shelf: true });
  const on = () => page.locator('#sound').getAttribute('data-on');
  const violet = (sel) => page.locator(sel).first().evaluate((e) => getComputedStyle(e).backgroundImage.includes('rgb(74, 53, 80)'));
  const toggle = async (where) => {
    await page.click('#sound');
    await page.waitForSelector('#sound-pop:not([hidden])');
    assert.ok(inView(await rect(page, '#sound-pop'), 1280, 800), `${where}: Ton-Feld im Fenster`);
    await page.click('#sound-toggle');
    assert.equal(await on(), 'false', `${where}: aus`);
    assert.equal(await page.isVisible('#sound .ic-off'), true, `${where}: Symbol aus`);
    await page.click('#sound-toggle');
    assert.equal(await on(), 'true', `${where}: wieder an`);
    await page.click('#sound');
  };
  await toggle('Regal Normal');
  assert.equal(await violet('#sound'), false, 'Normal: nicht violett');
  await page.click('.start-mode [data-mode="nightmare"]');
  assert.equal(await violet('#sound'), true, 'Regal Albtraum: Ton violett');
  await toggle('Regal Albtraum');
  await page.click('.shelf-bm[data-map="meadow"]');
  await page.waitForSelector('.map-book-wrap:not([hidden])');
  for (const sel of ['#sound', 'summary.rb', '#fullscreen', '.cos-open', '#book-back']) assert.equal(await violet(sel), true, `Buch Albtraum: ${sel} violett`);
  await toggle('Buch Albtraum');
  await page.click('.start-mode [data-mode="normal"]');
  assert.equal(await violet('.cos-open'), false, 'Buch Normal: Aussehen nicht violett');
  await toggle('Buch Normal');
  // aus lassen und spielen: im Spiel bleibt der Ton aus
  await page.click('#sound');
  await page.click('#sound-toggle');
  await page.click('#sound');
  await page.click('.book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal(await on(), 'false', 'im Spiel weiter aus');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('Buch aufschlagen: Regal-Buch klappt auf (Rest tritt zurück), dann blendet das offene Buch ein; Doppelklick öffnet nur einmal', async () => {
  const { ctx, page, errors } = await open(undefined, TWO_STARS, {}, { shelf: true });
  await page.click('.shelf-book[data-book="k1"]');
  await page.click('.shelf-book[data-book="k1"]', { force: true }).catch(() => {}); // zweiter Klick während der Animation
  assert.equal(await page.locator('.shelf-book.opening').count(), 1, 'Deckel klappt auf');
  assert.equal(await page.locator('.shelf-view.opening-book').count(), 1);
  assert.equal(await page.isVisible('.shelf-view'), true, 'Regal noch sichtbar während der Animation');
  await page.waitForSelector('.map-tab.current');
  assert.equal(await page.isVisible('.shelf-view'), false);
  assert.equal(await current(page), MAP_BOOKS[0].maps[0]);
  await page.waitForFunction(() => !document.querySelector('.map-book-wrap.book-enter')); // Einblenden endet
  // zurück im Regal: keine Reste der Animation
  await page.click('#book-back');
  assert.equal(await page.locator('.shelf-view.opening-book, .shelf-book.opening').count(), 0);
  assert.deepEqual(errors, []);
  await ctx.close();
});
