// Browser-Test B-329a: geführter Einstieg mit Alvas Sprachbox (?fuehrung) von 1a bis fertig, Desktop und Handy quer.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { enterGame, clickTile, ringSettled, wakeAlbtraum } from './tile.mjs';
import { TUTORIAL_TEXTS as TEXTS } from '../../src/texts.js';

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

// Maße der Bauvorlage: [x, y, Breite, Höhe]
const SIZES = {
  '1280x800': { fuehrung: [20, 624, 500, 100], gespraech: [80, 632, 1120, 152] },
  '844x390': { fuehrung: [8, 305, 360, 77], gespraech: [8, 257, 828, 125] },
};

async function open(size) {
  const [width, height] = size.split('x').map(Number);
  const touch = height < 520;
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(`${url}?fuehrung`);
  await enterGame(page, 'meadow');
  return { ctx, page, errors, touch };
}

const rect = (page, sel) => page.locator(sel).first().evaluate((e) => {
  const r = e.getBoundingClientRect();
  return [r.x, r.y, r.width, r.height];
});
const settle = (page) => page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running' || a.effect.getTiming().iterations === Infinity));
const overlaps = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
function near(got, want, name) {
  got.forEach((v, i) => assert.ok(Math.abs(v - want[i]) <= 2, `${name}: ${got.map(Math.round)} statt ${want}`));
}
// Box, Figur, Schild und Überspringen decken das Ziel (Zielring) nie zu
async function freeTarget(page, step) {
  const target = await rect(page, '.tut-ring');
  for (const sel of ['.alva-box', '.alva-fig', '.alva-name', '.alva-skip']) {
    assert.ok(!overlaps(await rect(page, sel), target), `${step}: ${sel} über dem Ziel`);
  }
}
const textIs = (page, start) => page.waitForFunction((s) => document.querySelector('.alva:not(.is-leaving) .alva-text')?.textContent.startsWith(s), start);
const scrolls = (page) => page.evaluate(() => document.documentElement.scrollWidth > innerWidth || document.documentElement.scrollHeight > innerHeight);
const locked = (page, sel) => page.locator(sel).evaluate((e) => e.classList.contains('tut-locked'));

for (const size of Object.keys(SIZES)) {
  test(`Einstieg 1a bis fertig bei ${size}`, async () => {
    const want = SIZES[size];
    const { ctx, page, errors, touch } = await open(size);
    const act = (sel) => (touch ? page.locator(sel).tap() : page.locator(sel).click());

    // 1a
    await textIs(page, 'Willkommen');
    await settle(page);
    near(await rect(page, '.alva-box'), want.fuehrung, 'Box');
    await freeTarget(page, '1a');
    assert.equal(await scrolls(page), false);
    assert.equal(await locked(page, '#start-wave'), true);
    await page.keyboard.press(' '); // gesperrt
    await clickTile(page, 3, 0, { touch }); // falsche Kachel
    assert.deepEqual(await page.evaluate(() => [window.__game().wave, !!window.__ui.ring]), [0, false]);
    // 1b: genau zwei Tipps bis zum Turm
    await clickTile(page, 12, 5, { touch });
    await textIs(page, 'Sehr gut');
    await ringSettled(page);
    await settle(page);
    await freeTarget(page, '1b');
    assert.equal(await locked(page, '#shop .tower-btn[data-type="cannon"]'), true);
    await clickTile(page, 3, 0, { touch }); // Daneben tippen schließt nicht
    await page.keyboard.press('2');
    assert.deepEqual(await page.evaluate(() => [!!window.__ui.ring, window.__game().towers.length]), [true, 0]);
    await act('#shop .tower-btn[data-type="arrow"]');
    // 2
    await textIs(page, 'Goblins');
    await settle(page);
    await freeTarget(page, '2');
    await act('#start-wave');
    // Welle 1: nichts sichtbar, nichts baubar
    await page.waitForSelector('.alva', { state: 'detached' });
    assert.equal(await page.locator('.tut-arrow, .tut-ring').count(), 0);
    await clickTile(page, 3, 0, { touch });
    assert.equal(await page.evaluate(() => !!window.__ui.ring), false);
    await page.keyboard.press('f');
    await page.keyboard.press('f');
    // 3a
    await textIs(page, 'Wohl gehalten');
    await settle(page);
    await freeTarget(page, '3a');
    assert.deepEqual(await page.evaluate(() => [window.__game().lives, window.__game().autoWave]), [10, false]);
    const gold = await page.evaluate(() => window.__game().gold);
    assert.ok(gold >= 134, `Gold ${gold}`);
    // 3b
    await clickTile(page, 12, 5, { touch });
    await textIs(page, 'Baut ihn aus');
    await ringSettled(page);
    await settle(page);
    await freeTarget(page, '3b');
    for (const sel of ['#sell', '#target-mode', '#ti-close']) assert.equal(await locked(page, sel), true, sel);
    await act('#upgrade');
    // fertig
    await textIs(page, 'Prächtig');
    await settle(page);
    // Die Maßtabelle gilt für das längste Gespräch (Text „beispielLang“); in einem Schritt setzen und messen,
    // sonst schreibt der nächste Frame den Text zurück
    near(await page.evaluate((long) => {
      document.querySelector('.alva-text').textContent = long;
      const r = document.querySelector('.alva-box').getBoundingClientRect();
      return [r.x, r.y, r.width, r.height];
    }, TEXTS.beispielLang.text), want.gespraech, 'Gespräch');
    assert.equal(await scrolls(page), false);
    await page.keyboard.press(' '); // Weiter per Leertaste, startet keine Welle
    await page.waitForSelector('.alva', { state: 'detached' });
    assert.deepEqual(await page.evaluate(() => [window.__game().wave, window.__game().autoWave, document.body.classList.contains('tut-aktiv')]), [1, true, false]);
    assert.equal(await page.locator('.tut-locked').count(), 0);
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

test('B-329b: nach der Führung erklärt Alva den Flitzer, Countdown steht; Schalter im Menü gespeichert', async () => {
  const { ctx, page, errors } = await open('844x390');
  await textIs(page, 'Willkommen');
  await page.keyboard.press('Escape');
  await page.evaluate(() => { const s = window.__game(); s.wave = 2; s.autoWaveIn = 3; }); // nächste Welle bringt Flitzer
  await textIs(page, 'Seht, Flitzer');
  const countdown = await page.evaluate(() => window.__game().autoWaveIn);
  await page.keyboard.press('2');
  await page.waitForTimeout(300);
  assert.deepEqual(await page.evaluate(() => [window.__game().autoWaveIn, window.__ui.buildType]), [countdown, null]);
  await page.locator('#sound').tap();
  await page.locator('#alva-toggle').tap(); // bei offener Box ausschalten
  await page.waitForSelector('.alva', { state: 'detached' });
  assert.equal(await page.isVisible('#sound-pop'), true, 'Ton-Feld bleibt offen');
  const [, y, , h] = await rect(page, '#alva-toggle');
  assert.ok(y + h <= 390, 'Schalter im Bild');
  assert.equal(await page.evaluate(() => localStorage.getItem('td-alva')), '0');
  assert.deepEqual(errors, []);
  await ctx.close();
});

// B-329: Albtraum-Sieg mit Alva, Box und Figur decken weder Karte noch Band, Medaille oder Titel
for (const size of ['1280x800', '667x375']) {
  test(`B-329: Alva am Spielende bei ${size} ohne Überschneidung, beim Neustart weg`, async () => {
    const { ctx, page, errors } = await open(size);
    await textIs(page, 'Willkommen'); // Niederlage oder Sieg während der Führung: Führung endet
    await wakeAlbtraum(page); // B-394
    await page.evaluate(() => { const s = window.__game(); Object.assign(s, { mode: 'nightmare', wave: 20, lives: 5, status: 'won' }); });
    await page.waitForSelector('#overlay.nightmare-win.has-alva .alva-end');
    await page.waitForFunction(() => document.querySelectorAll('.alva').length === 1 && !document.body.classList.contains('tut-aktiv'));
    await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running'
      || a.effect.getTiming().iterations === Infinity || a.animationName === 'spin'));
    for (const mine of ['.alva-end .alva-box', '.alva-end .alva-fig']) {
      for (const other of ['.end-card', '#end-ribbon-band', '#end-badge', '.end-band-text']) {
        assert.ok(!overlaps(await rect(page, mine), await rect(page, other)), `${mine} über ${other}`);
      }
    }
    await page.locator('#restart').click();
    await page.waitForSelector('.alva-end', { state: 'detached' });
    assert.equal(await page.locator('#overlay.has-alva').count(), 0);
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}
