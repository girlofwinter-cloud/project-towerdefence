// Browser-Test B-184: Albtraum-Optik (Weltkarte Akt II, dazu die ruhenden Anzeigen des späteren Albtraums: Gold-Anzeige, Siegbildschirm).
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { PROGRESS_KEY, MAX_WAVES } from '../../src/config.js';
import { MAP_ORDER, NIGHTMARE_MAP_ORDER } from '../../src/progress.js';
import { openIsland, selectMap, openSheet, wakeAlbtraum } from './tile.mjs';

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

// Alter Spielstand: alle Karten mit drei Sternen, zweite Karte Silber, letzte ohne, sonst Gold
const [M0, M1] = MAP_ORDER;
const LAST = NIGHTMARE_MAP_ORDER.at(-1); // B-266: letzte Karte mit Albtraum (seit B-277 der Ring)
const PROGRESS = {
  maps: Object.fromEntries(MAP_ORDER.map((id) => [id, { bestWave: MAX_WAVES, stars: 3 }])),
  actTwoSeen: true,
  nightmare: Object.fromEntries(NIGHTMARE_MAP_ORDER.slice(0, -1).map((id, i) => [id, { bestWave: MAX_WAVES, badge: i === 1 ? 2 : 3 }])),
};
async function open(viewport, wake = true) {
  const ctx = await browser.newContext({ viewport, reducedMotion: 'reduce' });
  await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('seeded', '1'); } }, [PROGRESS_KEY, JSON.stringify(PROGRESS)]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  if (wake) await wakeAlbtraum(page);
  await openIsland(page);
  await page.click(AKT2); // B-311c: Akt II = Albtraum-Karte
  return { ctx, page, errors };
}
const AKT2 = '.world-acts [data-act="2"]';
const current = (page) => page.locator('.world-place.current').getAttribute('data-map');
const box = (page, sel) => page.locator(sel).first().boundingBox();
// Karte im Albtraum starten: Ort antippen, dann „Spielen“ in der Ort-Tafel
const startNm = async (page, id) => {
  await selectMap(page, id);
  await page.click('.book-play');
};
const overlap = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

test('B-184 1280x800: Umschalter, Haken, Albtraum-Start und Gold-Chip in Sollgröße, Sieg mit Medaille', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 });
  assert.match(await page.locator('#start-screen').getAttribute('class'), /act2/);
  assert.equal(await page.locator(AKT2).getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('.badge-count').getAttribute('aria-label'), '8 von 8 Orten geschafft');
  for (const b of await page.locator('.world-acts button').all()) { const r = await b.boundingBox(); assert.ok(r.width >= 44 && r.height >= 44); }
  const onIsland = NIGHTMARE_MAP_ORDER.filter((id) => !['xmas', 'race', 'manta'].includes(id)).length; // Bonuskarten stehen auf der Weltkarte
  assert.equal(await page.locator('.world-place:not(.st-locked)').count(), onIsland, 'jeder Albtraum offen');
  assert.equal(await page.locator('.world-place:not(.st-locked) .wp-done .is-done').count(), onIsland, 'je Ort ein Haken');
  assert.ok(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight), 'kein Scrollen');
  await selectMap(page, M0);
  assert.match(await page.locator('#world-card').innerText(), /Geschafft · Beste Welle/);
  // B-394: „Albtraum“ steht nur noch als freiwillige Herausforderung da (Fluchzeile und Knopf), nicht als Name von Akt II
  assert.equal(await page.locator('#world-card .book-curse').innerText(), 'Albtraum');
  const rest = await page.locator('#world-card').evaluate((card) => {
    const copy = card.cloneNode(true);
    copy.querySelectorAll('.wc-curse, .book-curse').forEach((el) => el.remove());
    return copy.textContent;
  });
  assert.doesNotMatch(rest, /Albtraum|Bronze|Silber/);
  // Albtraum auf der letzten Karte (ohne Abzeichen): Gold-Chip rechts der Leben, ohne Überlappung
  await startNm(page, LAST);
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  const gg = await box(page, '#gold-goal');
  const lives = await box(page, '#lives-box');
  assert.ok(Math.abs(gg.height - 36) <= 1, `Chip 36 hoch (${gg.height})`);
  assert.ok(gg.x >= lives.x + lives.width, 'rechts von den Leben');
  assert.equal(overlap(gg, await box(page, '#start-wave')), false);
  // Sieg mit vollen Leben und erfüllter Bedingung: Gold neu, Medaille 200, Belohnung
  await page.evaluate(([w]) => { const s = window.__game(); s.wave = w; s.lives = 10; s.status = 'won'; }, [MAX_WAVES]);
  await page.waitForSelector('#overlay.nightmare-win');
  const medal = await box(page, '#end-badge');
  assert.deepEqual([Math.round(medal.width), Math.round(medal.height)], [200, 200]);
  assert.ok(medal.y >= 0, 'Medaille im Fenster');
  assert.equal(await page.locator('#overlay-title').textContent(), 'Albtraum besiegt!');
  assert.match(await page.locator('#end-nm-title').textContent(), /Gold-Abzeichen$/);
  assert.match(await page.locator('#end-reward').textContent(), /Neue Belohnung freigeschaltet: Nacht-Look/);
  for (const id of ['#restart', '#to-maps']) assert.ok((await box(page, id)).height >= 46);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-184 844x390: Kartenauswahl ohne Scrollen, Tippziele >= 44, Gold-Zeichen 24, Sieg ohne Überlappung', async () => {
  const { ctx, page, errors } = await open({ width: 844, height: 390 });
  assert.ok(await page.evaluate(() => document.querySelector('#start-screen').scrollHeight <= innerHeight), 'kein Scrollen');
  for (const c of await page.locator('.wp-plate').all()) { const r = await c.boundingBox(); assert.ok(r.y + r.height <= 390.5, 'Unterkante <= 390'); }
  const heights = await page.evaluate(() => [...document.querySelectorAll('#start-screen button')].filter((b) => b.offsetParent).map((b) => b.getBoundingClientRect().height));
  assert.ok(heights.length > 0 && heights.every((h) => h >= 44), `Tippziele: ${heights}`);
  await startNm(page, LAST);
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  const mark = await box(page, '#gold-goal');
  assert.deepEqual([Math.round(mark.width), Math.round(mark.height)], [24, 24]);
  assert.ok(mark.x >= 0 && mark.y >= 0 && mark.x + mark.width <= 844, 'Zeichen im Fenster');
  await page.evaluate(([w]) => { const s = window.__game(); s.wave = w; s.lives = 10; s.status = 'won'; }, [MAX_WAVES]);
  await page.waitForSelector('#overlay.nightmare-win');
  const medal = await box(page, '#end-badge');
  const card = await box(page, '.end-card');
  for (const r of [medal, card]) assert.ok(r.x >= 0 && r.y >= 0 && r.x + r.width <= 844 && r.y + r.height <= 390, 'im Fenster');
  assert.equal(overlap(medal, card), false, 'Medaille neben der Plakette');
  for (const id of ['#restart', '#to-maps']) assert.ok((await box(page, id)).height >= 44);
  assert.deepEqual(errors, []);
  await ctx.close();
});

// Tester: kleines Handy quer (667x375). Die Medaille darf nicht aus dem Fenster ragen und die Plakette nicht verdecken.
test('B-184 667x375: Kartenauswahl ohne Scrollen, Sieg-Medaille ganz im Fenster', async () => {
  const { ctx, page, errors } = await open({ width: 667, height: 375 });
  assert.ok(await page.evaluate(() => document.querySelector('#start-screen').scrollHeight <= innerHeight), 'kein Scrollen');
  const heights = await page.evaluate(() => [...document.querySelectorAll('#start-screen button')].filter((b) => b.offsetParent).map((b) => b.getBoundingClientRect().height));
  assert.ok(heights.length > 0 && heights.every((h) => h >= 44), `Tippziele: ${heights}`);
  await startNm(page, LAST);
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  await page.evaluate(([w]) => { const s = window.__game(); s.wave = w; s.lives = 10; s.status = 'won'; }, [MAX_WAVES]);
  await page.waitForSelector('#overlay.nightmare-win');
  const medal = await box(page, '#end-badge');
  const card = await box(page, '.end-card');
  for (const [name, r] of [['Medaille', medal], ['Plakette', card]]) {
    assert.ok(r.x >= 0 && r.y >= 0 && r.x + r.width <= 667 && r.y + r.height <= 375, `${name} im Fenster: ${JSON.stringify(r)}`);
  }
  assert.equal(overlap(medal, card), false, 'Medaille neben der Plakette');
  assert.deepEqual(errors, []);
  await ctx.close();
});

// ---------- B-193: HUD im Albtraum (Holz je Karte, Rand-Deko, Plakette, Boss-Leiste, „Gold verpasst“) ----------
async function openTest(viewport) {
  const ctx = await browser.newContext({ viewport, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${url}?test`);
  await wakeAlbtraum(page);
  await page.waitForSelector('body.test-mode');
  return { ctx, page, errors };
}

test('B-193 1280x800: Wiese im Albtraum mit Moos-Holz und Deko, Gold verpasst ohne Durchstreichen, Normalmodus ohne Deko', async () => {
  const { ctx, page, errors } = await openTest({ width: 1280, height: 800 });
  assert.equal(await page.locator('#app .plq-deco').count(), 0, 'Normalmodus: keine Deko');
  assert.match(await page.evaluate(() => getComputedStyle(document.querySelector('.hud')).backgroundImage), /rgb\(164, 103, 47\)/, 'Normalmodus: heutiges Holz');
  await page.selectOption('#map-select', 'meadow:nightmare');
  await page.waitForSelector('#hud-bar > .plq-deco');
  assert.match(await page.evaluate(() => getComputedStyle(document.querySelector('.hud')).backgroundImage), /rgb\(94, 78, 102\)/, 'nm-wood-moss-a');
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.plq-deco')).pointerEvents), 'none');
  // Fähigkeit benutzt: Bedingung „ohne Fähigkeiten“ verpasst
  await page.evaluate(() => { window.__game().abilities.freeze.uses = 1; });
  await page.waitForSelector('#gold-goal.broken');
  assert.equal(await page.isVisible('#gold-goal .gg-state'), true);
  assert.equal(await page.locator('#gold-goal .gg-state').textContent(), 'Gold verpasst');
  assert.equal(await page.locator('#gold-goal .gg-text').textContent(), 'ohne Fähigkeiten');
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('#gold-goal .gg-state')).color), 'rgb(255, 154, 138)');
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('#gold-goal .gg-text'), '::after').content), 'none', 'kein Strich');
  const gg = await box(page, '#gold-goal');
  assert.ok(Math.abs(gg.height - 36) <= 1 && gg.width <= 320, `Chip ${gg.width} x ${gg.height}`);
  await page.waitForFunction(() => document.getElementById('message').textContent.includes('Gold verpasst – Silber ist noch möglich'));
  // zurück auf Normal: Holz und Deko wieder weg
  await page.selectOption('#map-select', 'meadow');
  await page.waitForSelector('#gold-goal', { state: 'hidden' });
  assert.equal(await page.locator('#app .plq-deco').count(), 0);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-193 1920x1080: Akt-II-Plakette 180 x 56 neben dem HUD, Boss-Leiste mit Prozentzahl und Krone', async () => {
  const { ctx, page, errors } = await openTest({ width: 1920, height: 1080 });
  await page.selectOption('#map-select', 'graveyard:nightmare');
  await page.waitForSelector('#nm-plaque:not([hidden])');
  const plq = await box(page, '#nm-plaque');
  assert.deepEqual([Math.round(plq.width), Math.round(plq.height)], [180, 56]);
  for (const sel of ['#gold-goal', '#hud-bar', '.top-buttons']) assert.equal(overlap(plq, await box(page, sel)), false, `überlappt ${sel} nicht`);
  assert.equal(await page.locator('#nm-plaque .nmp-title').textContent(), 'Akt II');
  // Eisenbänder (Nachtfriedhof) liegen auf den Trennern
  const straps = await page.evaluate(() => {
    const seps = [...document.querySelectorAll('#hud-bar > .sep')].map((s) => { const r = s.getBoundingClientRect(); return r.left + r.width / 2; });
    const bands = [...document.querySelectorAll('#hud-bar .nm-strap')].map((s) => { const r = s.getBoundingClientRect(); return r.left + r.width / 2; });
    return { seps, bands };
  });
  assert.equal(straps.bands.length, straps.seps.length);
  straps.seps.forEach((x, i) => assert.ok(Math.abs(straps.bands[i] - x) <= 2, `Band ${i} auf dem Trenner`));
  // Oger-König mit 62 % Leben
  await page.evaluate(async () => {
    const g = await import('/src/game.js');
    const s = window.__game();
    g.spawnEnemy(s, 'boss', 20);
    const e = s.enemies[s.enemies.length - 1];
    e.hp = e.maxHp * 0.62;
    s.paused = true;
  });
  await page.waitForSelector('#boss-bar:not([hidden])');
  await page.waitForFunction(() => document.querySelector('#boss-bar .bb-pct').textContent === '62%');
  assert.equal(await page.isVisible('#boss-bar .bb-crown'), true, 'Krone beim Oger-König');
  assert.equal(await page.isVisible('#boss-bar .bb-skull'), false);
  // Boss-Leiste hat Vorrang: Plakette nur, wenn daneben noch eine volle Leiste passt, sonst ausgeblendet
  const bar = await box(page, '#boss-bar');
  const plq2 = (await page.isVisible('#nm-plaque')) ? await box(page, '#nm-plaque') : null;
  assert.ok(!plq2 || !overlap(bar, plq2), 'Boss-Leiste überdeckt die Plakette nicht');
  assert.ok(bar.width >= 200, `Boss-Leiste breit genug (${bar.width})`);
  assert.deepEqual(errors, []);
  await ctx.close();
});

// ---------- B-192: Sieg und Niederlage im Albtraum ----------
const endIn = async (page, mapId, patch) => {
  await startNm(page, mapId);
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  await page.evaluate(([w, p]) => { const s = window.__game(); s.wave = w; Object.assign(s, p.state); if (p.lost) s.track = { towerTypes: [], sells: 0, ...s.track, livesLost: 1 }; s.status = p.status; }, [MAX_WAVES, patch]);
};
test('B-192 1280x800: Gold mit Bedingungen, Belohnung und „Aussehen“, Silber mit nächstem Ziel, Niederlage mit Tipp', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 });
  await endIn(page, LAST, { state: { lives: 10 }, status: 'won' });
  await page.waitForSelector('#overlay.nightmare-win');
  const medal = await box(page, '#end-badge');
  const card = await box(page, '.end-card');
  assert.ok(Math.abs(medal.x - 540) <= 2 && Math.abs(card.width - 560) <= 2 && card.y + card.height <= 724, `Lage ${JSON.stringify([medal, card])}`);
  assert.equal(await page.locator('#end-conds li').count(), 3);
  assert.equal(await page.locator('#end-conds li.ok').count(), 3);
  assert.equal(await page.isVisible('#end-next'), false);
  assert.equal(await page.evaluate(() => getComputedStyle(document.getElementById('end-badge')).animationName), 'none', 'reduced motion: kein Einflug');
  await page.click('#end-look');
  await page.waitForSelector('#cosmetics:not([hidden])');
  await page.keyboard.press('Escape');
  assert.equal(await page.isVisible('#overlay'), true, 'Menü zu, Siegbildschirm bleibt');
  // Silber ohne neues Abzeichen (Leben verloren): nächstes Ziel Gold, keine Belohnung
  await page.click('#to-maps');
  await page.click(AKT2);
  await endIn(page, M1, { state: { lives: 4 }, status: 'won', lost: true });
  await page.waitForFunction(() => !document.getElementById('end-next').hidden);
  assert.match(await page.locator('#end-next').textContent(), /^Nächstes Ziel: Gold/);
  assert.equal(await page.isVisible('#end-reward'), false);
  assert.equal(await page.isVisible('#end-look'), false);
  // Niederlage
  await page.click('#to-maps');
  await page.click(AKT2);
  await endIn(page, M1, { state: { wave: 9, lives: 0 }, status: 'lost' });
  await page.waitForSelector('#overlay.nightmare-lose');
  assert.equal(await page.locator('#overlay-title').textContent(), 'Der Albtraum war stärker');
  assert.match(await page.locator('#end-nm-title').textContent(), /– Welle \d+ von 20$/);
  assert.equal(await page.isVisible('#end-tip'), true);
  for (const id of ['#restart', '#to-maps']) assert.ok((await box(page, id)).height >= 46);
  const lc = await box(page, '.end-card');
  assert.ok(lc.y >= 0 && lc.y + lc.height <= 800, 'Plakette im Fenster');
  assert.equal(await page.locator('#restart').textContent(), 'Nochmal versuchen');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-192 844x390: Niederlage im Albtraum ohne Überlappung, Knöpfe >= 44', async () => {
  const { ctx, page, errors } = await open({ width: 844, height: 390 });
  await endIn(page, M1, { state: { lives: 0 }, status: 'lost' });
  await page.waitForSelector('#overlay.nightmare-lose');
  const ring = await box(page, '#end-badge');
  const card = await box(page, '.end-card');
  for (const r of [ring, card]) assert.ok(r.x >= 0 && r.y >= 0 && r.x + r.width <= 844 && r.y + r.height <= 390, 'im Fenster');
  assert.equal(overlap(ring, card), false);
  for (const id of ['#restart', '#to-maps']) assert.ok((await box(page, id)).height >= 44);
  assert.deepEqual(errors, []);
  await ctx.close();
});

// Tester: Handy quer 844x390, sichtbare Knöpfe/Reiter überlappen sich nicht und liegen im Fenster, Tippziele >= 44.
// B-253: Knöpfe liegen im Buch (keine Knöpfe mehr auf Kartenflächen), daher gilt für alle: der Tipp in der Mitte
// des Knopfs trifft ihn selbst (hit).
async function visibleBoxes(page, sel) {
  // B-277: ab 7 Karten rollt die Reiterliste; weggerollte Reiter (außerhalb des Blätterfensters) zählen nicht
  return page.evaluate((s) => [...document.querySelectorAll(s)].filter((b) => b.offsetParent && getComputedStyle(b).visibility !== 'hidden' && !b.parentElement.closest(s))
    .filter((b) => { const col = b.closest('.tabs-col.paged .map-tabs')?.getBoundingClientRect(); if (!col) return true; const r = b.getBoundingClientRect(); return r.bottom > col.top + 1 && r.top < col.bottom - 1; })
    .map((b) => {
      const r = b.getBoundingClientRect();
      const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return { id: b.id || b.className || b.textContent.trim().slice(0, 20), hit: !!top && (top === b || b.contains(top)), x: r.x, y: r.y, width: r.width, height: r.height };
    }), sel);
}
function noOverlap(list, what) {
  for (let i = 0; i < list.length; i++) for (let k = i + 1; k < list.length; k++) {
    const a = list[i], b = list[k];
    const ov = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > 1 && Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) > 1;
    assert.equal(ov, false, `${what}: ${a.id} überlappt ${b.id}`);
  }
  for (const b of list) assert.ok(b.hit, `${what}: Tipp auf ${b.id} trifft etwas anderes`);
}
test('Tester 844x390: Albtraum-Kartenauswahl und Gold-Sieg mit „Aussehen“ ohne Überlappung, alle Knöpfe >= 44 und im Fenster', async () => {
  const { ctx, page, errors } = await open({ width: 844, height: 390 });
  const sel = await visibleBoxes(page, '#start-screen button');
  assert.ok(sel.length > 0);
  for (const b of sel) assert.ok(b.height >= 44 && b.width >= 44 && b.x >= 0 && b.y >= 0 && b.x + b.width <= 844 && b.y + b.height <= 390, `Knopf ${b.id}: ${JSON.stringify(b)}`);
  // B-311c: die Tippflächen der Orte reichen über das Gemalte und dürfen sich am Rand berühren;
  // es zählt, dass die Schilder frei stehen und der Tipp in die Mitte den Ort selbst trifft
  for (const b of sel) assert.ok(b.hit, `Tipp auf ${b.id} trifft etwas anderes`);
  noOverlap(sel.filter((b) => !String(b.id).startsWith('world-place')), 'Kartenauswahl');
  noOverlap(await visibleBoxes(page, '.wp-plate'), 'Ortsschilder');
  await endIn(page, LAST, { state: { lives: 10 }, status: 'won' });
  await page.waitForSelector('#overlay.nightmare-win');
  assert.equal(await page.isVisible('#end-look'), true, 'Gold: Knopf „Aussehen“');
  const btns = await visibleBoxes(page, '#overlay button');
  for (const b of btns) assert.ok(b.height >= 44 && b.x >= 0 && b.y >= 0 && b.x + b.width <= 844 && b.y + b.height <= 390, `Sieg-Knopf ${b.id}: ${JSON.stringify(b)}`);
  noOverlap(btns, 'Sieg-Knöpfe');
  const medal = await box(page, '#end-badge');
  for (const b of btns) assert.equal(overlap(medal, b), false, `Medaille überdeckt ${b.id}`);
  assert.ok(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight), 'Seite scrollt nicht');
  assert.deepEqual(errors, []);
  await ctx.close();
});

// ---------- B-277: Albtraum auf dem Grand-Prix-Ring ----------
test('B-277 1280x800: Albtraum auf dem Ring wählbar und startbar, Nachtbild ohne Fehler', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 });
  assert.equal(await page.locator('.atlas-special[data-map="race"]').count(), 1, 'Ring auf der Weltkarte');
  await startNm(page, 'race');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.deepEqual(await page.evaluate(() => [window.__game().mapId, window.__game().mode]), ['race', 'nightmare']);
  await page.waitForFunction(() => window.__painted() === 'ready', null, { timeout: 10000 });
  assert.equal(await page.isVisible('#gold-goal'), true, 'Gold-Chip im HUD');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('Home-Knopf im Albtraum-Spiel: öffnet die Weltkarte in Akt II, „Zurück zum Spiel“ kehrt zurück', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 });
  await startNm(page, M0);
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  await page.click('#menu-maps');
  await page.waitForSelector('#start-screen:not([hidden]) .world-place.current');
  assert.equal(await page.locator(AKT2).getAttribute('aria-checked'), 'true');
  assert.equal(await current(page), M0);
  await page.click('.start-back');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal(await page.evaluate(() => window.__game().mode), 'nightmare');
  assert.deepEqual(errors, []);
  await ctx.close();
});

// ---------- B-394: Akt II im echten Spiel: Haken statt Abzeichen ----------
for (const viewport of [{ width: 1280, height: 800 }, { width: 844, height: 390 }, { width: 667, height: 375 }]) {
  test(`B-394 ${viewport.width}x${viewport.height}: Akt II ohne Gold-Bedingung, Sieg mit Haken wie in Akt I, Niederlage ohne`, async () => {
    const { ctx, page, errors } = await open(viewport, false);
    for (const status of ['won', 'lost']) {
      await startNm(page, M1);
      await page.waitForSelector('#start-screen', { state: 'hidden' });
      assert.equal(await page.evaluate(() => window.__game().mode), 'nightmare');
      assert.equal(await page.isVisible('#gold-goal'), false, 'keine Gold-Bedingung');
      await page.evaluate(([w, s]) => { Object.assign(window.__game(), { wave: w, status: s }); }, [MAX_WAVES, status]);
      await page.waitForSelector('#overlay:not([hidden]) .end-card');
      assert.equal(await page.locator('#overlay-title').textContent(), status === 'won' ? 'Gewonnen!' : 'Verloren');
      assert.equal(await page.locator('#end-done .is-done').count(), status === 'won' ? 1 : 0);
      assert.equal(await page.isVisible('#end-badge'), false, 'keine Medaille');
      assert.doesNotMatch(await page.locator('#overlay').innerText(), /Albtraum|Abzeichen|Bronze|Silber/);
      const card = await box(page, '.end-card');
      assert.ok(card.y >= 0 && card.y + card.height <= viewport.height, 'Plakette im Fenster');
      await page.click('#to-maps');
      await page.click(AKT2);
    }
    const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).nightmare, PROGRESS_KEY);
    assert.equal(saved[M1].badge, 2, 'altes Abzeichen bleibt gespeichert, kein neues');
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}
