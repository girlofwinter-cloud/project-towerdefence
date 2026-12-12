// Browser-Test B-306/B-311c: Weihnachts-Hinweis im Event (Datum fest) in der Ort-Tafel, kein Scrollen; außerhalb des Fensters nichts davon.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { openSheet, enterGame } from './tile.mjs';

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

async function open(viewport, date) {
  const ctx = await browser.newContext({ viewport, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.clock.setFixedTime(new Date(date));
  await page.goto(url);
  await page.waitForSelector('.world-place.current');
  return { ctx, page, errors };
}
for (const [width, height] of [[1280, 800], [844, 390]]) {
  test(`Event ${width}x${height}: Weihnachtsdorf-Tafel mit Band, kein Scrollen, „Spielen“ startet die Karte`, async () => {
    const { ctx, page, errors } = await open({ width, height }, '2026-12-08T12:00:00');
    await openSheet(page, 'xmas');
    assert.equal(await page.isVisible('#world-card .xmas-ribbon'), true);
    const play = await page.locator('.book-play').boundingBox();
    assert.ok(play.height >= 44 && play.x >= 0 && play.y >= 0 && play.x + play.width <= width && play.y + play.height <= height);
    assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth <= innerWidth, document.documentElement.scrollHeight <= innerHeight]), [true, true]);
    await enterGame(page, 'xmas');
    assert.equal(await page.evaluate(() => window.__game().mapId), 'xmas');
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

test('außerhalb des Fensters (07.01.): Weihnachtsdorf ohne Band', async () => {
  const { ctx, page } = await open({ width: 1280, height: 800 }, '2027-01-07T12:00:00');
  await openSheet(page, 'xmas');
  assert.equal(await page.locator('.xmas-ribbon').count(), 0);
  await ctx.close();
});
