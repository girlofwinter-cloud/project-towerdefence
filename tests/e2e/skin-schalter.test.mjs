// Browser-Test B-301/B-305: Skin-Zeile im Menü „Aussehen“ (nur freigeschaltete Sätze, Wahl bleibt, Tastatur, Handy im Bild).
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { SKIN_SWITCH, PROGRESS_KEY } from '../../src/config.js';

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

// Freischalten simulieren: Fortschritt mit freigeschaltetem Satz (Datum fest, damit das Fenster keine Rolle spielt)
async function openWith(viewport, unlocked) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  await page.clock.setFixedTime(new Date('2026-07-04T12:00:00'));
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  if (unlocked) await page.addInitScript(([k, v]) => { if (!localStorage.getItem(k)) localStorage.setItem(k, v); }, [PROGRESS_KEY, JSON.stringify({ maps: {}, skins: { unlocked: ['test'] } })]);
  await page.goto(url);
  await page.waitForSelector('#start-screen:not([hidden])');
  return { page, errors };
}
const SW = '#cosmetics .sw[data-key="skin"]';
for (const [name, viewport] of [['Desktop', { width: 1280, height: 800 }], ['Handy', { width: 844, height: 390 }]]) {
  test(`Skin-Zeile im Menü Aussehen ${name}: freigeschaltet, schaltbar, Wahl bleibt, im Bild`, async () => {
    const { page, errors } = await openWith(viewport, true);
    assert.equal(await page.locator('#start-screen .skin-open').count(), 0, 'kein Knopf im Startmenü mehr');
    await page.locator('#start-screen .cos-open').click();
    const sw = page.locator(SW);
    await sw.waitFor({ state: 'attached' });
    await sw.scrollIntoViewIfNeeded();
    const box = await sw.boundingBox();
    assert.ok(box.height >= 44 && box.width >= 44, 'Tippziel groß genug');
    assert.ok(box.x >= 0 && box.x + box.width <= viewport.width && box.y >= 0 && box.y + box.height <= viewport.height, 'im Bild');
    assert.equal(await sw.getAttribute('aria-checked'), 'false');
    await sw.click();
    assert.equal(await sw.getAttribute('aria-checked'), 'true');
    assert.equal(await page.evaluate((k) => localStorage.getItem(k), SKIN_SWITCH.prefKey), 'test');
    if (process.env.SKIN_SHOT) await page.screenshot({ path: `${process.env.SKIN_SHOT}-${viewport.width}.png` });
    await page.reload();
    await page.waitForSelector('#start-screen:not([hidden])');
    await page.locator('#start-screen .cos-open').click();
    assert.equal(await page.locator(SW).getAttribute('aria-checked'), 'true', 'Wahl bleibt nach Neuladen');
    await page.locator(SW).focus();
    await page.keyboard.press('Enter'); // Tastatur wie die anderen Zeilen
    assert.equal(await page.locator(SW).getAttribute('aria-checked'), 'false');
    assert.deepEqual(errors, []);
  });
}
test('Skin-Zeile im Menü Aussehen: ohne Freischaltung keine Zeile, Geheimcode „hohoho“ gibt es nicht mehr', async () => {
  const { page, errors } = await openWith({ width: 1280, height: 800 }, false);
  await page.keyboard.type('hohoho');
  await page.locator('#start-screen .cos-open').click();
  await page.locator('#cosmetics .cos-row').first().waitFor({ state: 'attached' });
  assert.equal(await page.locator(SW).count(), 0);
  assert.equal(await page.locator('#start-screen .skin-open').count(), 0);
  assert.deepEqual(errors, []);
});
