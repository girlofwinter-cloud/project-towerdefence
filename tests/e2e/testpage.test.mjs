// Browser-Test der Testseite (test.html bzw. ?test): Panel, Karte/Welle wählen, Gold, kein Speichern.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { enterGame } from './tile.mjs';
import { TEST_TOOLS, PROGRESS_KEY } from '../../src/config.js';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

let server, browser, page, url;
const errors = [];

before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  url = `http://localhost:${server.address().port}/`;
  browser = await chromium.launch();
  page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
});

after(async () => {
  await browser?.close();
  server?.close();
});

test('Normale Seite hat kein Test-Panel', async () => {
  await page.goto(url);
  await enterGame(page);
  await page.waitForSelector('#shop .tower-btn', { state: 'attached' });
  assert.equal(await page.locator('#test-panel').count(), 0);
});

test('test.html leitet auf die Testseite, Panel da, Gold unbegrenzt', async () => {
  await page.goto(`${url}test.html`);
  await page.waitForSelector('#test-panel');
  assert.ok(page.url().endsWith('/?test'));
  // Unbegrenztes Gold ist standardmäßig aus und lässt sich einschalten
  assert.equal(await page.isChecked('#tp-gold'), false);
  await page.click('#tp-gold');
  await page.waitForFunction((g) => window.__game().gold >= g, TEST_TOOLS.gold);
  assert.deepEqual(errors, []);
});

test('Testseite: gesperrte Karte und Welle 15 wählen, Start ist Welle 15', async () => {
  await page.selectOption('#tp-map', 'fork');
  await page.fill('#tp-wave', '15');
  // Tippen im Panel darf keine Spiel-Taste auslösen (5 = Turm wählen)
  await page.press('#tp-wave', '5');
  assert.equal(await page.evaluate(() => window.__ui.buildType), null);
  await page.fill('#tp-wave', '15');
  await page.click('#tp-new');
  assert.deepEqual(await page.evaluate(() => [window.__game().mapId, window.__game().wave]), ['fork', 14]);
  await page.click('#start-wave');
  assert.equal(await page.evaluate(() => window.__game().wave), 15);
  await page.click('#tp-speeds button[data-speed="10"]');
  assert.equal(await page.evaluate(() => window.__ui.speed), 10);
});

test('Testseite: Sieg erzwingen zeigt Overlay und lässt echten Fortschritt unverändert', async () => {
  // Vorhandener echter Fortschritt darf durch die Testseite weder überschrieben noch gelöscht werden.
  const real = JSON.stringify({ maps: { meadow: { bestWave: 7, stars: 0 } } });
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [PROGRESS_KEY, real]);
  await page.click('#tp-win');
  await page.waitForSelector('#overlay:not([hidden])');
  assert.equal(await page.evaluate((k) => localStorage.getItem(k), PROGRESS_KEY), real);
  assert.deepEqual(errors, []);
});

test('Testseite: nach Spielende weiterspielen, Overlay verschwindet', async () => {
  await page.fill('#tp-wave', '4');
  await page.click('#tp-jump');
  await page.waitForSelector('#overlay', { state: 'hidden' });
  assert.deepEqual(await page.evaluate(() => [window.__game().status, window.__game().wave]), ['playing', 3]);
  assert.equal(await page.locator('#overlay-progress').textContent(), '');
});

// C4: Turmleiste entfällt (Bau-Ring an den Feldecken prüft tests/e2e/ring.test.mjs)
test('Testseite Desktop 1280x800: Panel im Spiel-Bereich', async () => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${url}?test`);
  await page.waitForSelector('#test-panel');
  assert.equal(await page.locator('.board #test-panel').count(), 1);
});

// B-383: Weltzustand-Knöpfe öffnen die passende Ansicht (Insel bzw. Welten-Ebene), Tippziele >= 44, kein Scrollen
for (const [width, height] of [[1280, 800], [1920, 1080], [2560, 1440], [844, 390], [667, 375]]) {
  test(`Testseite ${width}x${height}: Weltzustand-Knöpfe öffnen ihre Ansicht ohne Scrollen, Tippziele >= 44`, async () => {
    const errs = [];
    const ctxPage = await browser.newPage({ viewport: { width, height } });
    ctxPage.on('pageerror', (e) => errs.push(e.message));
    await ctxPage.goto(`${url}test.html`);
    await ctxPage.waitForSelector('#tp-world button');
    assert.deepEqual(await ctxPage.locator('#tp-world button').allTextContents(), ['Nichts gewonnen', 'Zwischenstand', 'Alles geschafft', 'Alles 3 Sterne', 'Akt 3 entdeckt']);
    for (const id of ['leer', 'zwischen', 'fertig', 'sterne', 'entdeckt']) {
      await ctxPage.evaluate(() => document.querySelector('#start-screen:not([hidden]) .start-back')?.click());
      await ctxPage.click(`#tp-world button[data-world="${id}"]`);
      await ctxPage.waitForSelector('#start-screen:not([hidden])');
      const atlas = id === 'entdeckt';
      await ctxPage.waitForFunction((a) => !document.querySelector('#worlds-view').hidden === a, atlas);
      const info = await ctxPage.evaluate((a) => {
        const scope = a ? '#worlds-view' : '#start-screen';
        const small = [...document.querySelectorAll(`${scope} button, ${scope} [role=button]`)].filter((e) => e.checkVisibility() && !e.closest('[inert]'))
          .map((e) => [e.className || e.id, e.getBoundingClientRect()]).filter(([, r]) => r.width < 43.5 || r.height < 43.5).map(([c]) => c);
        return { small, sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight };
      }, atlas);
      assert.equal(info.sw, width, id); assert.equal(info.sh, height, id);
      assert.deepEqual(info.small, [], id);
      if (atlas) assert.equal(await ctxPage.locator('#worlds-view .worlds-art').count() > 0, true);
      else assert.equal(await ctxPage.locator('#worlds-view').isHidden(), true, id);
    }
    assert.deepEqual(errs, []);
    await ctxPage.close();
  });
}
