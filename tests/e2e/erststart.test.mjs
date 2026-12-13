// Browser-Test Erststart (B-313, B-314): Verdrahtung in main.js mit echtem Spielstand (ohne ?test):
// Hinweis bis zum ersten Turm, Wellenstart zählt als gespielt, beides übersteht das Neuladen.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { enterGame, build } from './tile.mjs';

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

async function freshPage() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  return { ctx, page, errors };
}
const hint = (page) => page.evaluate(() => window.__ui.towerHint);
const nextTag = async (page) => {
  await page.waitForSelector('#start-screen:not([hidden]) .world-place.current');
  return page.locator('.world-place.current').getAttribute('aria-label');
};

test('B-313 Hinweis verschwindet mit dem ersten Turm und bleibt nach dem Neuladen weg', async () => {
  const { ctx, page, errors } = await freshPage();
  await enterGame(page);
  await page.waitForFunction(() => window.__ui.towerHint === true);
  await build(page, 'arrow', 0, 0);
  await page.waitForFunction(() => window.__ui.towerHint === false);
  await page.reload();
  await enterGame(page);
  assert.equal(await page.evaluate(() => window.__game().towers.length), 0);
  await page.waitForTimeout(200);
  assert.equal(await hint(page), false);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-314 Wellenstart ohne Turm: danach „Weiter hier“, Hinweis bleibt', async () => {
  const { ctx, page, errors } = await freshPage();
  assert.match(await nextTag(page), /Hier starten$/);
  await enterGame(page);
  await page.click('#start-wave'); // der Hinweis verhindert den Wellenstart nicht
  await page.waitForFunction(() => window.__game().wave === 1);
  await page.reload();
  assert.match(await nextTag(page), /Weiter hier$/);
  await enterGame(page);
  await page.waitForFunction(() => window.__ui.towerHint === true);
  assert.deepEqual(errors, []);
  await ctx.close();
});
