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

async function open(viewport) {
  const page = await (await browser.newContext({ viewport })).newPage();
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
    await btn.click();
    assert.equal(await btn.getAttribute('aria-pressed'), 'false');
    await page.keyboard.type('hohoho');
    assert.equal(await btn.isVisible(), false, 'derselbe Code schließt wieder');
    assert.deepEqual(errors, []);
  });
}
