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
  await page.waitForSelector('#start-screen:not([hidden]) .map-card.current');
  return { ctx, page, errors };
}
const center = async (page, sel) => { const b = await page.locator(sel).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
const game = (page) => page.evaluate(() => { const s = window.__game(); return { mapId: s.mapId, wave: s.wave, status: s.status }; });

test('C5/B-245 Start 1280x800: Karten der Seite 1 ohne Scrollen sichtbar, weitere auf Seite 2, nur die erste offen, HUD verborgen', async () => {
  const { ctx, page, errors } = await open();
  const cards = page.locator('.map-card');
  assert.equal(await cards.count(), MAP_ORDER.length);
  for (const [i, id] of MAP_ORDER.entries()) {
    const card = page.locator(`.map-card[data-map="${id}"]`);
    if (i >= 5) { assert.equal(await card.isVisible(), false, `${id} erst auf Seite 2`); continue; }
    const box = await card.boundingBox();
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

// ---------- B-245: Kartenreihe (5 Karten je Seite, Blätter-Pfeile, Seitenpunkte; ein Klick startet) ----------
const ALL_WON = { maps: Object.fromEntries(MAP_ORDER.map((id) => [id, { bestWave: MAX_WAVES, stars: 3 }])) };
const FIRST = { ...ALL_WON, lastMap: M0 }; // Seite 1 offen
const rects = (page, sel) => page.$$eval(sel, (bs) => bs.map((b) => b.getBoundingClientRect().toJSON()));
const overlaps = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
// Übergänge (Gleiten 220 ms, Punkt wächst) abwarten
const settled = (page) => page.waitForFunction(() => [...document.querySelectorAll('.map-track, .map-dots')].every((e) => e.getAnimations({ subtree: true }).every((a) => a.playState !== 'running')));
// Karten der sichtbaren Seite (nicht inert)
const visibleCards = (page) => rects(page, '.map-page:not([inert]) .map-card');
const pageNo = (page) => page.evaluate(() => Number(document.querySelector('.map-track').style.getPropertyValue('--page')));
const noScroll = (page) => page.evaluate(() => { const e = document.getElementById('start-screen'); return e.scrollWidth <= innerWidth && e.scrollHeight <= innerHeight; });
// Attrappe: n Karten (Kopien der ersten mit eigenem Namen) bzw. Karten entfernen; ein Moduswechsel baut die Reihe neu
async function fakeCards(page, n) {
  await page.evaluate(async (n) => {
    const { MAPS } = await import('/src/config.js');
    const { MAP_ORDER } = await import('/src/progress.js');
    const base = MAPS[MAP_ORDER[0]];
    while (MAP_ORDER.length > n) MAP_ORDER.pop();
    for (let i = MAP_ORDER.length; i < n; i++) { MAPS[`fake${i}`] = { ...base, name: `Attrappe ${i}` }; MAP_ORDER.push(`fake${i}`); }
  }, n);
  await page.click('.start-mode [data-mode="nightmare"]');
  await page.click('.start-mode [data-mode="normal"]');
  await settled(page);
}
// Reihe prüfen: 5 Karten w x h (±1) mit Lücke gap (±1), gleiche Oberkante (±7, Anheben), keine Überlappung mit Karten/Pfeilen/Punkten
async function rowCheck(page, w, h, card, gap, arrow, what) {
  const cs = await visibleCards(page);
  assert.equal(cs.length, 5, `${what}: 5 Karten je Seite`);
  for (const r of cs) {
    assert.ok(Math.abs(r.width - card[0]) <= 1 && Math.abs(r.height - card[1]) <= 1, `${what}: Karte ${r.width} x ${r.height}`);
    assert.ok(r.left >= 0 && r.top >= 0 && r.right <= w && r.bottom <= h, `${what}: Karte im Fenster ${JSON.stringify(r)}`);
  }
  for (let i = 1; i < cs.length; i++) assert.ok(Math.abs(cs[i].left - cs[i - 1].right - gap) <= 1, `${what}: Lücke ${cs[i].left - cs[i - 1].right}`);
  const tops = cs.map((r) => r.top);
  assert.ok(Math.max(...tops) - Math.min(...tops) <= 7, `${what}: gleiche Oberkante ${tops}`);
  const [prev, next] = [(await rects(page, '.map-prev'))[0], (await rects(page, '.map-next'))[0]];
  for (const r of [prev, next]) assert.ok(Math.abs(r.width - arrow) <= 1 && Math.abs(r.height - arrow) <= 1, `${what}: Pfeil ${r.width} x ${r.height}`);
  assert.ok(cs[0].left - prev.right >= 8 && next.left - cs[4].right >= 8, `${what}: Abstand Pfeil zu Karte`);
  const dots = await rects(page, '.map-dot');
  for (const r of dots) assert.ok(Math.abs(r.width - 44) <= 1 && Math.abs(r.height - 44) <= 1, `${what}: Punkt-Tippziel ${r.width} x ${r.height}`);
  const all = [...cs, prev, next, ...dots];
  for (let i = 0; i < all.length; i++) for (let k = i + 1; k < all.length; k++) assert.equal(overlaps(all[i], all[k]), false, `${what}: Überlappung ${i}/${k}`);
  assert.ok(await noScroll(page), `${what}: kein Scrollen`);
  return { cs, prev, next, dots };
}

test('B-245 Kartenreihe 1280x800 und 1366x768: 5 Karten 208 x 300, Lücke 16, Pfeile 56 bei x 16 und 1208, Punkte 44, ohne Scrollen', async () => {
  const { ctx, page, errors } = await open(undefined, FIRST);
  const { prev, next } = await rowCheck(page, 1280, 800, [208, 300], 16, 56, '1280');
  assert.ok(Math.abs(prev.left - 16) <= 1 && Math.abs(next.left - 1208) <= 1, `Pfeile bei ${prev.left} und ${next.left}`);
  assert.ok(Math.abs(prev.top - 258) <= 1, `Pfeil senkrecht mittig zur Karte (${prev.top})`);
  const dot = await page.$$eval('.map-dot .dot', (ds) => ds.map((d) => [d.getBoundingClientRect().width, d.getBoundingClientRect().height, d.parentElement.getAttribute('aria-current')]));
  assert.deepEqual(dot.map(([w, h, c]) => [Math.round(w), Math.round(h), c]), [[34, 14, 'true'], [14, 14, null]], 'aktiver Punkt 34 x 14, inaktiver 14 x 14');
  assert.equal(await page.locator('.map-prev').isDisabled(), true, 'Seite 1: Pfeil links am Ende');
  assert.equal(await page.locator('.map-next').isDisabled(), false);
  await page.setViewportSize({ width: 1366, height: 768 });
  const r = await rowCheck(page, 1366, 768, [208, 300], 16, 56, '1366');
  assert.ok(Math.abs(r.cs[0].left - 131) <= 1, `Reihe mittig (${r.cs[0].left})`);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-245 Kartenreihe 1024x768, 844x390, 667x375, 740x360: Kartenbreite aus der Formel, keine Überlappung, kein Scrollen', async () => {
  const { ctx, page, errors } = await open({ width: 1024, height: 768 }, FIRST);
  const big = await rowCheck(page, 1024, 768, [156.8, 264], 16, 56, '1024');
  assert.ok(big.cs.every((r) => r.width >= 156 && r.width <= 157), 'Karte 156 bis 157 breit');
  await page.setViewportSize({ width: 844, height: 390 });
  const phone = await rowCheck(page, 844, 390, [136, 176], 10, 44, '844');
  assert.ok(phone.prev.left >= 8 && phone.next.right <= 836, `Pfeile an der Safe-Area (${phone.prev.left}, ${phone.next.right})`);
  const foot = (await rects(page, '.cos-open'))[0];
  for (const d of phone.dots) assert.ok(d.bottom <= 312 && d.bottom <= foot.top, `Punkte ${d.bottom} über „Aussehen“ ${foot.top}`);
  assert.ok(Math.abs(foot.top - 328) <= 1, `„Aussehen“ Oberkante ${foot.top}`);
  const small = await page.evaluate(() => [...document.querySelectorAll('#start-screen button')].filter((b) => b.offsetParent && getComputedStyle(b).visibility !== 'hidden')
    .map((b) => b.getBoundingClientRect()).filter((r) => r.width < 44 || r.height < 44).map((r) => [r.width, r.height]));
  assert.deepEqual(small, [], 'alle sichtbaren Knöpfe >= 44');
  for (const [w, h] of [[667, 375], [740, 360]]) {
    await page.setViewportSize({ width: w, height: h });
    const cs = await visibleCards(page);
    assert.equal(cs.length, 5);
    for (const r of cs) assert.ok(r.width >= 92 && r.left >= 0 && r.top >= 0 && r.right <= w && r.bottom <= h, `${w}: Karte ${JSON.stringify(r)}`);
    const all = [...cs, ...(await rects(page, '.map-arrow')), ...(await rects(page, '.map-dot')), ...(await rects(page, '.cos-open')), ...(await rects(page, '.start-foot'))];
    for (let i = 0; i < all.length; i++) for (let k = i + 1; k < all.length; k++) assert.equal(overlaps(all[i], all[k]), false, `${w}: Überlappung ${i}/${k}`);
    assert.ok(await noScroll(page), `${w}: kein Scrollen`);
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-245 Bedienung: ein Klick startet die Karte, gesperrte nicht; Pfeil und Punkt blättern, ohne zu starten', async () => {
  const progress = { maps: { [M0]: { bestWave: MAX_WAVES, stars: 2 } } };
  const { ctx, page, errors } = await open(undefined, progress);
  const M2 = MAP_ORDER[2];
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), M1);
  // gesperrte Karte (disabled): Klick tut nichts
  await page.mouse.click(...await center(page, `.map-card[data-map="${M2}"]`));
  assert.equal(await page.isVisible('#start-screen'), true, 'gesperrte Karte startet nicht');
  // Pfeil rechts blättert auf Seite 2 (Punkt 2 aktiv), startet nichts; Punkt 1 springt zurück
  await page.click('.map-next');
  assert.equal(await pageNo(page), 1);
  assert.equal(await page.locator('.map-dot').nth(1).getAttribute('aria-current'), 'true');
  assert.equal(await page.locator('.map-dot').nth(0).getAttribute('aria-current'), null);
  assert.equal(await page.locator('.map-next').isDisabled(), true, 'letzte Seite: Pfeil rechts am Ende');
  assert.equal(await page.isVisible('#start-screen'), true, 'Blättern startet nichts');
  await settled(page);
  assert.equal(await page.locator(`.map-card[data-map="${M0}"]`).isVisible(), false, 'Seite 1 unsichtbar');
  await page.locator('.map-dot').nth(0).click();
  assert.equal(await pageNo(page), 0);
  await settled(page);
  // ein Klick auf eine offene, nicht gewählte Karte startet sie
  await page.click(`.map-card[data-map="${M0}"]`);
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, M0);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-245 Tastatur: → auf der letzten Karte von Seite 1 blättert zur ersten von Seite 2, Enter startet; ← zurück; ↑/↓ ohne Wirkung', async () => {
  const n = 5;
  const { ctx, page, errors } = await open(undefined, { ...ALL_WON, lastMap: MAP_ORDER[n - 1] });
  assert.equal(await pageNo(page), 0);
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), MAP_ORDER[n - 1]);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowUp');
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), MAP_ORDER[n - 1], '↑/↓ ändern nichts');
  assert.equal(await pageNo(page), 0);
  await page.keyboard.press('ArrowRight');
  assert.equal(await pageNo(page), 1, 'blättert auf Seite 2');
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), MAP_ORDER[n]);
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.map), MAP_ORDER[n], 'Fokus auf der ersten Karte von Seite 2');
  await page.keyboard.press('ArrowLeft');
  assert.equal(await pageNo(page), 0, '← zurück auf Seite 1');
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.map), MAP_ORDER[n - 1]);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, MAP_ORDER[n]);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-245 Öffnen: zuletzt gespielte 6. Karte steht auf Seite 2 und ist gewählt, ohne Übergang', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(([k, v]) => localStorage.setItem(k, v), [PROGRESS_KEY, JSON.stringify({ ...ALL_WON, lastMap: MAP_ORDER[5] })]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#start-screen:not([hidden]) .map-card.current');
  // sofort am Ziel: Transform ohne laufenden Übergang schon auf Seite 2
  const t = await page.evaluate(() => {
    const tr = document.querySelector('.map-track');
    return { x: new DOMMatrix(getComputedStyle(tr).transform).m41, w: tr.getBoundingClientRect().width, running: tr.getAnimations().length };
  });
  assert.equal(t.running, 0, 'kein Gleiten beim Öffnen');
  assert.ok(Math.abs(t.x + t.w) <= 1, `Transform am Ziel (${t.x})`);
  assert.equal(await pageNo(page), 1);
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), MAP_ORDER[5]);
  assert.equal(await page.locator('.map-card.current').isVisible(), true);
  // Moduswechsel: Seite der gewählten Karte, ohne Gleiten
  await page.click('.start-mode [data-mode="nightmare"]');
  assert.equal(await pageNo(page), 1);
  assert.equal(await page.evaluate(() => document.querySelector('.map-track').getAnimations().length), 0, 'Moduswechsel ohne Gleiten');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-245 Handy 844x390: Wischen blättert und startet keine Karte, zurückwischen', async () => {
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
  await ctx.addInitScript(([k, v]) => localStorage.setItem(k, v), [PROGRESS_KEY, JSON.stringify(FIRST)]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#start-screen:not([hidden]) .map-card.current');
  const cdp = await ctx.newCDPSession(page);
  // Finger auf einer Karte, waagerecht um dx wischen
  async function swipe(dx) {
    const [x, y] = await center(page, '.map-page:not([inert]) .map-slot:first-child .map-card');
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (dx * i) / 8, y }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await settled(page);
  }
  await swipe(-80);
  assert.equal(await pageNo(page), 1, 'nach links gewischt: Seite 2');
  assert.equal(await page.isVisible('#start-screen'), true, 'Wischen startet keine Karte');
  await swipe(80);
  assert.equal(await pageNo(page), 0, 'zurück auf Seite 1');
  assert.equal(await page.isVisible('#start-screen'), true);
  // kurzer Tipp startet weiter
  await page.locator(`.map-card[data-map="${M0}"]`).tap();
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal((await game(page)).mapId, M0);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-245 Attrappen: 15 Karten = 3 Seiten mit Pfeilen am Ende; 5 Karten = eine Seite ohne Pfeile und Punkte', async () => {
  const { ctx, page, errors } = await open(undefined, FIRST);
  await fakeCards(page, 15);
  assert.equal(await page.locator('.map-page').count(), 3);
  assert.equal(await page.locator('.map-dot').count(), 3);
  await rowCheck(page, 1280, 800, [208, 300], 16, 56, '15 Karten');
  await page.click('.map-next');
  await page.click('.map-next');
  assert.equal(await pageNo(page), 2);
  assert.equal(await page.locator('.map-next').isDisabled(), true);
  await settled(page);
  await rowCheck(page, 1280, 800, [208, 300], 16, 56, '15 Karten, Seite 3');
  await fakeCards(page, 5);
  for (const sel of ['.map-prev', '.map-next', '.map-dots']) assert.equal(await page.locator(sel).isVisible(), false, `${sel} ausgeblendet`);
  const cs = await visibleCards(page);
  assert.equal(cs.length, 5);
  // Seite mit weniger als 5 Karten: waagerecht mittig
  await fakeCards(page, 7);
  await page.click('.map-next');
  await settled(page);
  const two = await visibleCards(page);
  assert.equal(two.length, 2);
  assert.ok(Math.abs((two[0].left + two[1].right) / 2 - 640) <= 1, 'Restseite mittig');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-245 reduced motion: Kartenreihe gleitet nicht', async () => {
  const { ctx, page, errors } = await open(undefined, FIRST);
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.map-track')).transitionDuration), '0.22s');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.map-track')).transitionDuration), '0s');
  await page.click('.map-next');
  assert.equal(await page.evaluate(() => document.querySelector('.map-track').getAnimations().length), 0, 'Seite springt sofort');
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
