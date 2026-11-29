// Browser-Test B-235: Endlos-Modus in der Kartenreihe (B-245) (nach einem Sieg wählbar), HUD ohne „/ 20“, Fortsetzen.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { PROGRESS_KEY, MAX_WAVES, ENDLESS_SAVE_KEY, MAPS, ENDLESS } from '../../src/config.js';
import { createGame } from '../../src/game.js';
import { snapshotRun } from '../../src/endless-save.js';
import { MAP_ORDER } from '../../src/progress.js';
const ENDLESS_MILESTONES = ENDLESS.milestones.length;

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
  await page.waitForSelector('#start-screen:not([hidden]) .map-card.current');
  await page.click('.start-mode [data-mode="endless"]');
  await page.waitForSelector('#start-screen.endless .map-card .map-name');
  return { ctx, page, errors };
}
const box = (page, sel) => page.locator(sel).first().boundingBox();
const inside = (a, b) => a.x >= b.x - 0.5 && a.y >= b.y - 0.5 && a.x + a.width <= b.x + b.width + 0.5 && a.y + a.height <= b.y + b.height + 0.5;
const noScroll = (page) => page.evaluate(() => document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth <= innerWidth);
const shot = (page, name) => page.screenshot({ path: `${process.env.SHOT_DIR || '/tmp'}/${name}.png` }).catch(() => {});

// Zeile .map-best einzeilig (Höhe höchstens eine Zeilenhöhe)
const oneLine = (page, sel) => page.$$eval(sel, (cs) => cs.every((c) => {
  const n = c.querySelector('.map-name');
  const b = c.querySelector('.map-best');
  return n.scrollHeight <= n.clientHeight + 1 && b.getBoundingClientRect().height <= parseFloat(getComputedStyle(b).lineHeight) + 1;
}));

test('B-235/B-245 1280x800: Endlos in der Kartenreihe, alle Karten, Rekord auf der Karte, Lauf gespeichert und per Klick fortsetzbar', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 });
  assert.equal(await page.locator('.start-mode [data-mode="endless"]').getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('#start-screen .start-title').textContent(), 'Endlos');
  assert.equal(await page.locator('#start-screen .start-sub').textContent(), 'Wie weit kommst du?');
  // drei Knöpfe passen in die Kopf-Plakette
  const head = await box(page, '.start-head');
  for (const b of await page.locator('.start-mode button').all()) assert.ok(inside(await b.boundingBox(), head));
  // alle Karten (mit Nachtfriedhof) in der Reihe, Seite 1 ohne Überlappung
  assert.equal(await page.locator('.map-track .map-card').count(), MAP_ORDER.length);
  assert.equal(await page.locator('.map-card[data-map="graveyard"] .map-name').textContent(), MAPS.graveyard.name);
  const row = await page.$$eval('.map-page:not([inert]) .map-card', (cs) => cs.map((c) => c.getBoundingClientRect().toJSON()));
  for (let i = 1; i < row.length; i++) assert.ok(row[i].left >= row[i - 1].right, 'Karten nebeneinander ohne Überlappung');
  assert.ok(await noScroll(page), 'kein Scrollen');
  // erste Karte gewählt: Rekord kurz auf der Karte, voll im Namen; ohne gespeicherten Lauf kein Knopf „neuer Lauf“
  assert.equal(await page.locator('.map-card.current').getAttribute('data-map'), M0);
  assert.equal(await page.locator(`.map-card[data-map="${M0}"] .map-best`).textContent(), 'Rekord: Welle 9');
  assert.match(await page.locator(`.map-card[data-map="${M0}"]`).getAttribute('aria-label'), /Rekord: Welle 9 \(mit Wiederholung\)/);
  assert.equal(await page.locator('.map-run').count(), 0);
  // zweite gesperrt mit Hinweis; Klick startet nicht
  const m1 = page.locator(`.map-card[data-map="${M1}"]`);
  assert.equal(await m1.getAttribute('aria-disabled'), 'true');
  assert.match(await m1.getAttribute('aria-label'), /Gewinne die Karte erst im Normalmodus/);
  assert.equal(await page.locator(`.map-card[data-map="${M1}"] .map-best`).textContent(), 'Normal-Sieg nötig');
  const b1 = await m1.boundingBox();
  await page.mouse.click(b1.x + b1.width / 2, b1.y + b1.height / 2); // aria-disabled: Playwright klickt sonst nicht
  assert.equal(await page.locator('#start-screen').isVisible(), true);
  // Karte: Name nicht gestaucht, Zeile darunter einzeilig
  assert.ok(await oneLine(page, '.map-page:not([inert]) .map-card'), 'Kartenzeilen passen');
  await shot(page, 'endlos-1280-gesperrt');
  // neuer Lauf per Klick auf die Karte: HUD zeigt die Welle ohne „/ 20“, dafür den Rekord
  await page.click(`.map-card[data-map="${M0}"]`);
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal(await page.evaluate(() => window.__game().mode), 'endless');
  const wave = await page.locator('#wave').textContent();
  assert.doesNotMatch(wave, new RegExp(`/ ${MAX_WAVES}`));
  assert.match(wave, /Rekord 9/);
  assert.match(await page.locator('#wave-preview').textContent(), /^Kommt: .+ – \d+× /);
  // eine Welle im Schnelldurchlauf beenden -> Lauf gespeichert, Karte zeigt „Weiter ab Welle 1“ und den Knopf „neuer Lauf“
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
  await page.waitForSelector('#start-screen:not([hidden]).endless .map-slot .map-run');
  const resume = page.locator(`.map-card[data-map="${M0}"]`);
  assert.equal(await page.locator(`.map-card[data-map="${M0}"] .map-best`).textContent(), 'Weiter ab Welle 1');
  assert.equal(await page.locator(`.map-slot .map-run[data-map="${M0}"][data-run="new"]`).count(), 1);
  const fresh = await box(page, '.map-run[data-run="new"]');
  assert.deepEqual([Math.round(fresh.width), Math.round(fresh.height)], [44, 44]);
  await shot(page, 'endlos-1280-fortsetzen');
  page.once('dialog', (d) => d.accept());
  await resume.click();
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.deepEqual(await page.evaluate(() => [window.__game().mode, window.__game().wave]), ['endless', 1]);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-235/B-245 Handy quer 844x390 und 667x375: Kartenreihe Endlos ohne Scrollen, Karte „Weiter ab Welle 12“, runder Knopf „neuer Lauf“ startet neu', async () => {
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
    // Karten der Seite im Fenster
    const view = { x: 0, y: 0, width: viewport.width, height: viewport.height };
    assert.equal(await page.locator('.map-track .map-card').count(), MAP_ORDER.length);
    for (const c of await page.locator('.map-page:not([inert]) .map-card').all()) assert.ok(inside(await c.boundingBox(), view), `Karte im Fenster (${viewport.width})`);
    // „Weiter ab Welle 12“ auf der Karte, runder Knopf „neuer Lauf“ 44 auf der Vorschau der Karte
    const card = await box(page, `.map-card[data-map="${M0}"]`);
    const thumb = await box(page, `.map-card[data-map="${M0}"] .map-thumb`);
    const fresh = await box(page, '.map-slot .map-run[data-run="new"]');
    const mid = { x: fresh.x + fresh.width / 2, y: fresh.y + fresh.height / 2, width: 0, height: 0 };
    assert.ok(inside(fresh, card) && inside(mid, thumb) && fresh.height >= 44 && fresh.width >= 44, `Endlos-Knopf ${JSON.stringify({ fresh, card, thumb })}`);
    assert.ok(Math.abs(card.x + card.width - (fresh.x + fresh.width) - 6) <= 1 && Math.abs(fresh.y - card.y - 6) <= 1, 'oben rechts, Abstand 6 zum Kartenrand');
    assert.equal(await page.locator(`.map-card[data-map="${M0}"] .map-best`).textContent(), 'Weiter ab Welle 12');
    assert.ok(await oneLine(page, '.map-page:not([inert]) .map-card'), 'Kartenzeilen einzeilig');
    assert.ok(await noScroll(page), 'kein Scrollen');
    await shot(page, `endlos-handy-${viewport.width}`);
    // Knopf „neuer Lauf“ startet von vorn (Welle 0) statt fortzusetzen
    await page.locator('.map-run[data-run="new"]').tap();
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
  await page.click(`.map-card[data-map="${M0}"]`); // B-245: die Karte setzt den gespeicherten Lauf fort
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

// Tester-Randfall B-237: Handy quer mit Endlos-Abzeichen, nächstem Ziel und gespeichertem Lauf: alles in der Karte,
// Ziel einzeilig, gesperrte Karte ohne Ziel, kein Scrollen.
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

test('B-237 Handy quer 844x390 und 667x375: Endlos-Karte mit Abzeichen, Ziel und Fortsetzen passt, gesperrt ohne Ziel', async () => {
  const progress = { ...PROGRESS, endless: { [M0]: { bestWave: 52, badge: 2 } } };
  for (const viewport of [{ width: 844, height: 390 }, { width: 667, height: 375 }]) {
    const { ctx, page, errors } = await open(viewport, { phone: true, run: savedRun(53), progress });
    const sel = `.map-card[data-map="${M0}"]`;
    const card = await box(page, sel);
    for (const part of ['.map-thumb', '.map-name', '.map-minibadges', '.map-best', '.map-goal']) {
      const r = await box(page, `${sel} ${part}`);
      assert.ok(r && r.height > 0 && inside(r, card), `${part} in der Karte (${viewport.width}): ${JSON.stringify({ r, card })}`);
    }
    assert.equal(await page.locator(`${sel} .map-best`).textContent(), 'Weiter ab Welle 53');
    assert.equal(await page.locator(`${sel} .map-goal`).textContent(), 'Nächstes Ziel: Welle 75');
    assert.ok(await page.locator(`${sel} .map-goal`).evaluate((g) => g.getBoundingClientRect().height <= parseFloat(getComputedStyle(g).lineHeight) + 1), 'Ziel einzeilig');
    assert.equal(await page.locator(`${sel} .map-minibadges svg`).count(), ENDLESS_MILESTONES);
    assert.equal(await page.locator(`.map-card[data-map="${M1}"] .map-goal`).count(), 0, 'gesperrt ohne Ziel');
    assert.equal(await page.locator(`.map-card[data-map="${M1}"]`).getAttribute('aria-disabled'), 'true');
    assert.ok(await oneLine(page, '.map-page:not([inert]) .map-card'), 'Kartenzeilen einzeilig');
    assert.ok(await noScroll(page), 'kein Scrollen');
    await shot(page, `endlos-abzeichen-${viewport.width}`);
    // Fortsetzen per Karte lädt Welle 53
    await resumeRun(page);
    assert.deepEqual(await page.evaluate(() => [window.__game().mode, window.__game().wave]), ['endless', 53]);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});

// Tester-Fund: auf dem Handy werden „Weiter ab Welle n“ und „Nächstes Ziel: Welle n“ mit … abgeschnitten,
// die Wellenzahl (die eigentliche Information) ist dann nicht lesbar.
test('B-237 Handy quer 844x390 und 667x375: Fortsetzen-Zeile und nächstes Ziel nicht abgeschnitten', async () => {
  const progress = { ...PROGRESS, endless: { [M0]: { bestWave: 52, badge: 2 } } };
  const cut = [];
  for (const viewport of [{ width: 844, height: 390 }, { width: 667, height: 375 }]) {
    const { ctx, page, errors } = await open(viewport, { phone: true, run: savedRun(53), progress });
    for (const part of ['.map-best', '.map-goal']) {
      const el = page.locator(`.map-card[data-map="${M0}"] ${part}`);
      if (await el.evaluate((e) => e.scrollWidth > e.clientWidth + 1)) cut.push(`${viewport.width} ${part}: ${await el.textContent()}`);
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
