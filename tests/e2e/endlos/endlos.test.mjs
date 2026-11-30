// Browser-Test B-235/B-253: Endlos-Modus im Kartenblatt (nach einem Sieg wählbar), HUD ohne „/ 20“, Fortsetzen.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../../scripts/serve.mjs';
import { PROGRESS_KEY, MAX_WAVES, ENDLESS_SAVE_KEY, MAPS, ENDLESS } from '../../../src/config.js';
import { createGame } from '../../../src/game.js';
import { snapshotRun } from '../../../src/endless-save.js';
import { MAP_ORDER } from '../../../src/progress.js';
import { selectMap } from '../tile.mjs';
const ENDLESS_MILESTONES = ENDLESS.milestones.length;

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
  await page.waitForSelector('#start-screen:not([hidden]) .map-tab.current');
  await page.click('.start-mode [data-mode="endless"]');
  await page.waitForSelector('#start-screen.endless .book-play');
  // B-253: der Moduswechsel behält die gewählte Karte (vorgewählt ist die neueste offene Normal-Karte M1), daher M0 per Reiter wählen
  await selectMap(page, M0);
  return { ctx, page, errors };
}
const box = (page, sel) => page.locator(sel).first().boundingBox();
const inside = (a, b) => a.x >= b.x - 0.5 && a.y >= b.y - 0.5 && a.x + a.width <= b.x + b.width + 0.5 && a.y + a.height <= b.y + b.height + 0.5;
const noScroll = (page) => page.evaluate(() => document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth <= innerWidth);
const shot = (page, name) => page.screenshot({ path: `${process.env.SHOT_DIR || '/tmp'}/${name}.png` }).catch(() => {});
const tab = (id) => `.map-tab[data-map="${id}"]`;
const text = async (page, sel) => (await page.locator(sel).first().innerText()).trim();

// B-253: sichtbare Textzeilen der Reiter (Name, Nebenzeile) und des Buchs (Name, Status) einzeilig und nicht abgeschnitten
const oneLine = (page) => page.$$eval('.map-tab .tab-name, .map-tab .tab-sub, .book-name, .book-status', (es) => es
  .filter((e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden')
  .every((e) => e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().height <= parseFloat(getComputedStyle(e).lineHeight) + 1));

test('B-235/B-253 1280x800: Endlos im Kartenblatt, alle Karten als Reiter, Rekord im Reiter und Buch, Lauf gespeichert und per Goldknopf fortsetzbar', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 });
  assert.equal(await page.locator('.start-mode [data-mode="endless"]').getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('#start-screen .start-title').textContent(), 'Endlos');
  // drei Knöpfe passen in die Kopf-Plakette
  const head = await box(page, '.start-head');
  for (const b of await page.locator('.start-mode button').all()) assert.ok(inside(await b.boundingBox(), head));
  // alle Karten (mit Nachtfriedhof) als Reiter, untereinander ohne Überlappung
  assert.equal(await page.locator('.map-tabs .map-tab').count(), MAP_ORDER.length);
  assert.equal(await text(page, `${tab('graveyard')} .tab-name`), MAPS.graveyard.name);
  const col = await page.$$eval('.map-tab', (cs) => cs.map((c) => c.getBoundingClientRect().toJSON()));
  for (let i = 1; i < col.length; i++) assert.ok(col[i].top >= col[i - 1].bottom - 0.5, 'Reiter untereinander ohne Überlappung');
  assert.ok(await noScroll(page), 'kein Scrollen');
  // erste Karte gewählt: Rekord im Reiter und im Buch, voll im Namen; ohne gespeicherten Lauf kein Knopf „Neuer Lauf“
  assert.equal(await page.locator('.map-tab.current').getAttribute('data-map'), M0);
  assert.equal(await text(page, `${tab(M0)} .tab-sub`), 'Rekord Welle 9');
  assert.match(await page.locator(tab(M0)).getAttribute('aria-label'), /Welle 9 \(mit Wiederholung\)/);
  assert.match(await text(page, '.book-status'), /^Rekord Welle 9/);
  assert.match(await text(page, '.book-play'), /Endlos starten/);
  assert.equal(await page.locator('.book-new').isVisible(), false);
  // zweite gesperrt mit Hinweis: Reiter wählbar, Goldknopf führt zu Normal und startet nicht
  const m1 = page.locator(tab(M1));
  assert.equal(await page.locator(`${tab(M1)}.locked`).count(), 1);
  assert.match(await m1.getAttribute('aria-label'), /Erst Normal gewinnen, gesperrt$/);
  assert.equal(await text(page, `${tab(M1)} .tab-sub`), 'Erst Normal gewinnen');
  await m1.click();
  assert.equal(await page.locator('.map-tab.current').getAttribute('data-map'), M1);
  assert.match(await text(page, '.book-next'), /Erst Normal gewinnen/);
  assert.match(await text(page, '.book-play'), /Zu Normal wechseln/);
  assert.equal(await page.locator('#start-screen').isVisible(), true);
  // Name nicht gestaucht, Zeilen einzeilig
  assert.ok(await oneLine(page), 'Reiter- und Buchzeilen passen');
  await shot(page, 'endlos-1280-gesperrt');
  await page.click('.book-play');
  assert.equal(await page.locator('.start-mode [data-mode="normal"]').getAttribute('aria-checked'), 'true', 'Goldknopf wechselt zu Normal');
  assert.equal(await page.locator('#start-screen').isVisible(), true);
  await page.click('.start-mode [data-mode="endless"]');
  // neuer Lauf per Reiter + Goldknopf: HUD zeigt die Welle ohne „/ 20“, dafür den Rekord
  await selectMap(page, M0);
  await page.click('.book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal(await page.evaluate(() => window.__game().mode), 'endless');
  const wave = await page.locator('#wave').textContent();
  assert.doesNotMatch(wave, new RegExp(`/ ${MAX_WAVES}`));
  assert.match(wave, /Rekord 9/);
  assert.match(await page.locator('#wave-preview').textContent(), /^Kommt: .+ – \d+× /);
  // eine Welle im Schnelldurchlauf beenden -> Lauf gespeichert, Goldknopf „Fortsetzen (Welle 1)“ und Knopf „Neuer Lauf“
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
  await page.waitForSelector('#start-screen:not([hidden]).endless .book-new');
  assert.equal(await page.locator('.map-tab.current').getAttribute('data-map'), M0);
  assert.match(await text(page, '.book-play'), /Fortsetzen \(Welle 1\)/);
  assert.equal(await page.locator('.book-new[data-run="new"]').count(), 1);
  assert.match(await text(page, '.book-new'), /Neuer Lauf/);
  const fresh = await box(page, '.book-new[data-run="new"]');
  assert.deepEqual([Math.round(fresh.width), Math.round(fresh.height)], [356, 48]);
  assert.ok(inside(fresh, await box(page, '.map-book')), '„Neuer Lauf“ im Buch');
  await shot(page, 'endlos-1280-fortsetzen');
  page.once('dialog', (d) => d.accept());
  await page.click('.book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.deepEqual(await page.evaluate(() => [window.__game().mode, window.__game().wave]), ['endless', 1]);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-235/B-253 Handy quer 844x390 und 667x375: Endlos ohne Scrollen, „Weiter (12)“ und „Neu“ in einer Reihe, „Neu“ startet neu', async () => {
  for (const viewport of [{ width: 844, height: 390 }, { width: 667, height: 375 }]) {
    const { ctx, page, errors } = await open(viewport, { phone: true, run: savedRun(12) });
    const head = await box(page, '.start-head');
    const modes = await box(page, '.start-mode');
    assert.ok(inside(modes, head), `Umschalter in der Plakette (${viewport.width})`);
    for (const b of await page.locator('.start-mode button').all()) {
      const r = await b.boundingBox();
      assert.ok(inside(r, modes) && r.height >= 44, `Knopf ${r.width}x${r.height}`);
    }
    // Zähler: bei 667 laut Entwurf ausgeblendet; wo sichtbar, überlappt der Umschalter ihn nicht
    if (await page.locator('.badge-count').isVisible()) {
      const counter = await box(page, '.badge-count');
      assert.ok(modes.x + modes.width <= counter.x + 0.5, 'Umschalter überlappt den Zähler nicht');
    }
    // Buch und alle Reiter im Fenster
    const view = { x: 0, y: 0, width: viewport.width, height: viewport.height };
    assert.equal(await page.locator('.map-tabs .map-tab').count(), MAP_ORDER.length);
    for (const c of await page.locator('.map-tab').all()) assert.ok(inside(await c.boundingBox(), view), `Reiter im Fenster (${viewport.width})`);
    const book = await box(page, '.map-book');
    assert.ok(inside(book, view), `Buch im Fenster (${viewport.width})`);
    // „Weiter (12)“ und „Neu“ nebeneinander im Buch, beide >= 44
    const play = await box(page, '.book-play');
    const fresh = await box(page, '.book-new[data-run="new"]');
    for (const r of [play, fresh]) assert.ok(inside(r, book) && r.height >= 44 && r.width >= 44, `Endlos-Knöpfe ${JSON.stringify({ play, fresh, book })}`);
    assert.ok(Math.abs(play.y - fresh.y) <= 1 && fresh.x >= play.x + play.width, 'eine Reihe, „Neu“ rechts');
    if (viewport.width === 844) {
      assert.ok(Math.abs(play.height - 52) <= 1 && Math.abs(fresh.height - 52) <= 1 && Math.abs(fresh.width - 84) <= 1, `Höhe 52, „Neu“ 84 breit (${fresh.width})`);
      assert.ok(Math.abs(fresh.x - (play.x + play.width) - 8) <= 1, 'Lücke 8');
    }
    assert.equal(await text(page, '.book-play'), 'Weiter (12)');
    assert.equal(await text(page, '.book-new'), 'Neu');
    assert.ok(await oneLine(page), 'Reiter- und Buchzeilen einzeilig');
    assert.ok(await noScroll(page), 'kein Scrollen');
    await shot(page, `endlos-handy-${viewport.width}`);
    // Knopf „Neu“ startet von vorn (Welle 0) statt fortzusetzen
    await page.locator('.book-new[data-run="new"]').tap();
    await page.waitForSelector('#start-screen', { state: 'hidden' });
    assert.deepEqual(await page.evaluate(() => [window.__game().mode, window.__game().wave]), ['endless', 0]);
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
  await selectMap(page, M0); // B-253: Reiter wählen, der Goldknopf setzt den gespeicherten Lauf fort
  await page.click('.book-play');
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

// B-251: Welle 25 (Meilenstein) ist zugleich Bonus-Wahl: Meilenstein und Zinsen in einer Meldung, die über der Plakette liegt
test('B-251 Welle 25: Meldung mit Meilenstein und Zinsen über der Bonus-Wahl', async () => {
  for (const [viewport, phone] of [[{ width: 1280, height: 800 }, false], [{ width: 667, height: 375 }, true]]) {
    const { ctx, page, errors } = await open(viewport, { phone, run: savedRun(24) });
    await resumeRun(page);
    await finishWave(page);
    await page.waitForSelector('#bonus-pick:not([hidden])');
    assert.equal(await page.evaluate(() => window.__game().wave), 25);
    const interest = await page.evaluate(() => window.__game().lastInterest);
    assert.ok(interest > 0, `Zinsen ${interest}`);
    await page.waitForFunction(() => /Meilenstein/.test(document.getElementById('message').textContent));
    const text = await page.locator('#message').textContent();
    assert.ok(text.includes('Meilenstein: Welle 25') && text.includes(`Zinsen +${interest}`), text);
    const hit = await page.evaluate(() => {
      const m = document.getElementById('message'), r = m.getBoundingClientRect();
      m.style.pointerEvents = 'auto'; // nur für die Trefferprüfung, sonst klickt die Meldung nicht mit
      const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      m.style.pointerEvents = '';
      return m.contains(el);
    });
    assert.ok(hit, 'Meldung liegt über der Bonus-Wahl');
    await shot(page, `endlos-b251-${viewport.width}`);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});

test('B-250 Handy 667x375: Bonus-Karten mit Token-Schriften (15/14/13 px), "%" nie am Zeilenanfang, Plakette höchstens 180 px ohne Scrollen', async () => {
  const { ctx, page, errors } = await open({ width: 667, height: 375 }, { phone: true, run: savedRun(4) });
  await resumeRun(page);
  await finishWave(page);
  await page.waitForSelector('#bonus-pick:not([hidden])');
  const sizes = await page.$$eval('#bonus-cards .bonus-card', (cs) => cs.map((c) => ['.bc-name', '.bc-text', '.bc-stack']
    .map((sel) => getComputedStyle(c.querySelector(sel)).fontSize)));
  for (const s of sizes) assert.deepEqual(s, ['15px', '14px', '13px']);
  // "%" in derselben Zeile wie die Zahl davor
  const broken = await page.$$eval('#bonus-cards .bc-text', (ts) => ts.flatMap((t) => {
    const n = t.firstChild, txt = n?.textContent || '', out = [];
    for (let i = txt.indexOf('%'); i > 1; i = txt.indexOf('%', i + 1)) {
      const top = (a) => { const r = document.createRange(); r.setStart(n, a); r.setEnd(n, a + 1); return r.getClientRects()[0].top; };
      if (Math.abs(top(i) - top(i - 2)) > 1) out.push(txt);
    }
    return out;
  }));
  assert.deepEqual(broken, []);
  const panel = page.locator('.bonus-panel');
  assert.ok((await panel.boundingBox()).height <= 180, `Plakette ${(await panel.boundingBox()).height} px`);
  assert.ok(await panel.evaluate((p) => p.scrollHeight <= p.clientHeight + 1), 'Plakette ohne Scrollen');
  for (const c of await page.locator('#bonus-cards .bonus-card').all()) assert.ok(await c.evaluate((b) => b.scrollHeight <= b.clientHeight + 1), 'Text passt in die Karte');
  assert.ok(await noScroll(page), 'kein Scrollen');
  await shot(page, 'endlos-bonus-b250-667');
  assert.deepEqual(errors, []);
  await ctx.close();
});

// Tester-Randfall B-237: Handy quer mit Endlos-Abzeichen, nächstem Ziel und gespeichertem Lauf: alles im Buch,
// gesperrte Karte ohne Meilenstein-Ziel, kein Scrollen.
test('B-237/B-253 Handy quer 844x390 und 667x375: Endlos-Buch mit Abzeichen, Ziel und Fortsetzen passt, gesperrt ohne Ziel', async () => {
  const progress = { ...PROGRESS, endless: { [M0]: { bestWave: 52, badge: 2 } } };
  for (const viewport of [{ width: 844, height: 390 }, { width: 667, height: 375 }]) {
    const { ctx, page, errors } = await open(viewport, { phone: true, run: savedRun(53), progress });
    const book = await box(page, '.map-book');
    for (const part of ['.book-preview', '.book-name', '.book-rating', '.book-status', '.book-next', '.book-play']) {
      const r = await box(page, part);
      assert.ok(r && r.height > 0 && inside(r, book), `${part} im Buch (${viewport.width}): ${JSON.stringify({ r, book })}`);
    }
    assert.equal(await text(page, '.book-play'), 'Weiter (53)');
    assert.match(await text(page, '.book-next'), /Welle 75/);
    assert.equal(await page.locator('.book-rating svg').count(), ENDLESS_MILESTONES);
    // gesperrte Karte: kein Meilenstein-Ziel, sondern „Erst Normal gewinnen“
    await selectMap(page, M1);
    assert.equal(await page.locator(`${tab(M1)}.locked`).count(), 1);
    assert.match(await text(page, '.book-next'), /Erst Normal gewinnen/);
    assert.doesNotMatch(await text(page, '.book-next'), /Welle \d+/, 'gesperrt ohne Ziel');
    assert.ok(await oneLine(page), 'Reiter- und Buchzeilen einzeilig');
    assert.ok(await noScroll(page), 'kein Scrollen');
    await shot(page, `endlos-abzeichen-${viewport.width}`);
    // Fortsetzen per Reiter + Goldknopf lädt Welle 53
    await resumeRun(page);
    assert.deepEqual(await page.evaluate(() => [window.__game().mode, window.__game().wave]), ['endless', 53]);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});

// Tester-Fund: auf dem Handy wurden „Weiter ab Welle n“ und „Nächstes Ziel: Welle n“ mit … abgeschnitten,
// die Wellenzahl (die eigentliche Information) ist dann nicht lesbar. B-253: Goldknopf, Status und Kasten.
test('B-237/B-253 Handy quer 844x390 und 667x375: Fortsetzen-Knopf, Status und nächstes Ziel nicht abgeschnitten', async () => {
  const progress = { ...PROGRESS, endless: { [M0]: { bestWave: 52, badge: 2 } } };
  const cut = [];
  for (const viewport of [{ width: 844, height: 390 }, { width: 667, height: 375 }]) {
    const { ctx, page, errors } = await open(viewport, { phone: true, run: savedRun(53), progress });
    for (const part of ['.book-play', '.book-status', '.book-next']) {
      const el = page.locator(part).first();
      if (await el.evaluate((e) => e.scrollWidth > e.clientWidth + 1)) cut.push(`${viewport.width} ${part}: ${await el.innerText()}`);
    }
    assert.deepEqual(errors, []);
    await ctx.close();
  }
  assert.deepEqual(cut, [], 'abgeschnittene Zeilen');
});

// B-252: Auf dem Handy lief „115 Rekord 128“ aus der HUD-Plakette; der Rekord steht dort jetzt kleiner unter der Wellenzahl.
test('B-252 Handy quer 844x390 und 667x375: Welle 115 mit Rekord 128 bleibt in der HUD-Plakette', async () => {
  const progress = { ...PROGRESS, endless: { [M0]: { bestWave: 128, badge: 3 } } };
  for (const viewport of [{ width: 844, height: 390 }, { width: 667, height: 375 }]) {
    const { ctx, page, errors } = await open(viewport, { phone: true, run: savedRun(115), progress });
    await resumeRun(page);
    assert.deepEqual(await page.evaluate(() => [window.__game().mode, window.__game().wave]), ['endless', 115]);
    assert.match(await page.locator('#wave').textContent(), /^115\s*Rekord 128$/);
    const hud = await box(page, '#hud-bar');
    for (const sel of ['#wave', '#wave small', '#gold', '#lives']) {
      const r = await box(page, sel);
      assert.ok(r && r.height > 0 && inside(r, hud), `${sel} in der Plakette (${viewport.width}): ${JSON.stringify({ r, hud })}`);
    }
    const [w, s] = [await box(page, "#wave"), await box(page, "#wave small")];
    assert.ok(s.y >= w.y + 10, `Rekord unter der Zahl (${viewport.width})`);
    await shot(page, `endlos-hud-rekord-${viewport.width}`);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});
