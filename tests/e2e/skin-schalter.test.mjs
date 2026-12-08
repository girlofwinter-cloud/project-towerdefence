// Browser-Test B-301: Skin-Schalter im Startmenü (verborgen ohne Code, Code „hohoho“ zeigt ihn, Wahl bleibt, Handy lesbar).
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { SKIN_SWITCH } from '../../src/config.js';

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

// Datum fest, damit der Test nicht vom echten Tag abhängt (Zeitfenster „weihnacht“ 01.12.–06.01.).
async function open(viewport, fixed = '2026-07-04T12:00:00') {
  const page = await (await browser.newContext({ viewport })).newPage();
  await page.clock.setFixedTime(new Date(fixed));
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#start-screen:not([hidden])');
  return { page, errors };
}

for (const [name, viewport] of [['Desktop', { width: 1280, height: 800 }], ['Handy', { width: 844, height: 390 }]]) {
  test(`Skin-Schalter ${name}: ohne Code verborgen, mit Code sichtbar und schaltbar, Wahl bleibt`, async () => {
    const { page, errors } = await open(viewport);
    const btn = page.locator('#start-screen .skin-open');
    assert.equal(await btn.isVisible(), false, 'außerhalb des Fensters verborgen');
    await page.keyboard.type('hohoho');
    await btn.waitFor({ state: 'visible' });
    const box = await btn.boundingBox();
    assert.ok(box.width >= 40 && box.height >= 40, 'Knopf groß genug');
    assert.ok(box.x >= 0 && box.x + box.width <= viewport.width && box.y + box.height <= viewport.height, 'im Bild');
    assert.equal(await btn.getAttribute('aria-pressed'), 'false');
    await btn.click();
    assert.equal(await btn.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.evaluate((k) => localStorage.getItem(k), SKIN_SWITCH.prefKey), 'test');
    await page.reload();
    await page.waitForSelector('#start-screen:not([hidden])');
    assert.equal(await btn.getAttribute('aria-pressed'), 'true', 'Wahl bleibt nach Neuladen');
    // Der Knopf schaltet durch alle Sätze (Testsatz, Weihnachten) und dann wieder aus.
    await btn.click();
    assert.equal(await btn.getAttribute('aria-pressed'), 'true', 'zweiter Satz');
    assert.equal(await page.evaluate((k) => localStorage.getItem(k), SKIN_SWITCH.prefKey), 'weihnacht');
    await btn.click();
    assert.equal(await btn.getAttribute('aria-pressed'), 'false', 'nach dem letzten Satz aus');
    await page.keyboard.type('hohoho');
    assert.equal(await btn.isVisible(), false, 'derselbe Code schließt wieder');
    assert.deepEqual(errors, []);
  });
}

test('Skin-Schalter im Zeitfenster: ohne Code sichtbar, außerhalb am 07.01. verborgen', async () => {
  const inside = await open({ width: 1280, height: 800 }, '2026-12-24T12:00:00');
  assert.equal(await inside.page.locator('#start-screen .skin-open').isVisible(), true, 'im Fenster ohne Code sichtbar');
  assert.deepEqual(inside.errors, []);
  const after = await open({ width: 1280, height: 800 }, '2027-01-07T12:00:00');
  assert.equal(await after.page.locator('#start-screen .skin-open').isVisible(), false, 'nach dem Fenster verborgen');
});
