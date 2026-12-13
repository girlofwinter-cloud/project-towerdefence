// Browser-Test B-317: Warnung vor einer Sonderwelle auf Desktop und Handy quer: sichtbar, im Fenster, verdeckt keine Bedienung,
// fängt keine Klicks. Ausführen: npm run test:e2e
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { enterGame } from './tile.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const CONTROLS = ['#hud-bar', '#menu-maps', '#sound', '#speed', '#pause', '#fullscreen', '#abilities .ab', '#start-wave', '#auto-wave'];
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

const cut = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;

const CASES = [
  { name: 'Desktop 1280x720', viewport: { width: 1280, height: 720 }, mobile: false },
  { name: 'Handy quer 844x390', viewport: { width: 844, height: 390 }, mobile: true },
  { name: 'Handy quer 667x375', viewport: { width: 667, height: 375 }, mobile: true },
];

for (const c of CASES) {
  test(`Sonderwellen-Warnung ${c.name}`, async () => {
    const ctx = await browser.newContext({ viewport: c.viewport, hasTouch: c.mobile, isMobile: c.mobile });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(url);
    await enterGame(page);
    await page.evaluate(async () => {
      const { createGame } = await import('/src/game.js');
      const s = window.__game();
      Object.assign(s, createGame({ mapId: 'ice' }), { wave: 17 });
    });
    const warn = page.locator('#wave-preview.heavy');
    await warn.waitFor({ state: 'visible' });
    const text = await warn.textContent();
    for (const part of ['Schwere Welle', 'Eiserne Kolonne', '+200 Gold']) assert.ok(text.includes(part), text);
    const box = await warn.evaluate((e) => e.getBoundingClientRect().toJSON());
    assert.ok(box.left >= 0 && box.top >= 0 && box.right <= c.viewport.width && box.bottom <= c.viewport.height, 'im Fenster');
    assert.equal(await warn.evaluate((e) => getComputedStyle(e).pointerEvents), 'none', 'fängt keine Klicks');
    for (const sel of CONTROLS) {
      const rects = await page.$$eval(sel, (list) => list.filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect().toJSON()));
      for (const r of rects) assert.ok(!cut(box, r), `verdeckt ${sel}`);
    }
    // Kopf und Nachschub nie abgeschnitten
    for (const sel of ['.ww-name', '.ww-supply']) {
      const r = await page.locator(`#wave-preview ${sel}`).evaluate((e) => e.getBoundingClientRect().toJSON());
      assert.ok(r.left >= box.left - 0.5 && r.right <= box.right + 0.5, `${sel} abgeschnitten`);
    }
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}
