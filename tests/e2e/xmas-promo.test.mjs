// Browser-Test B-306: Weihnachts-Start-Promo im Event (Datum fest auf 08.12.), kein Scrollen, Schild/Siegel nicht über Bedienelementen,
// kein Dekoteil über Kapitelbuch-Inhalt oder Namensfeldern; außerhalb des Fensters nichts davon.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';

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
  await page.waitForSelector('.shelf-book');
  return { ctx, page, errors };
}
const rect = (page, sel) => page.evaluate((s) => { const r = document.querySelector(s)?.getBoundingClientRect(); return r && { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }, sel);
const gap = (a, b) => Math.max(a.l - b.r, b.l - a.r, a.t - b.b, b.t - a.b);

test('Event 1280x800: Schild 470 breit bei x 485, Knopf >= 44, Abstand zu Bedienknöpfen >= 8, Seite scrollt nicht', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 }, '2026-12-08T12:00:00');
  const sign = await rect(page, '.xmas-sign');
  assert.ok(sign, 'Schild da');
  assert.ok(Math.abs(sign.l + 10 - 485) <= 2 && Math.abs(sign.w - 490) <= 2, `Schild ${JSON.stringify(sign)}`);
  assert.ok((await rect(page, '.xs-go')).h >= 44);
  for (const s of ['.start-head .cos-open']) assert.ok(gap(sign, await rect(page, s)) >= 8, s);
  const sc = await page.evaluate(() => [document.documentElement.scrollWidth <= innerWidth, document.documentElement.scrollHeight <= innerHeight]);
  assert.deepEqual(sc, [true, true]);
  // Dekoteile nur über Rändern: nicht über Namensfeld der Lesezeichen (bm-label) und Kapiteltext
  const bad = await page.evaluate(() => {
    const boxes = [...document.querySelectorAll('.bm-label, .sb-content')].map((e) => e.getBoundingClientRect());
    const over = [];
    for (const d of document.querySelectorAll('.xmas-cap, .xmas-deco, .xmas-hat, .xmas-lamp')) {
      const r = d.getBoundingClientRect();
      if (boxes.some((b) => r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top)) over.push(d.className.baseVal ?? d.className);
    }
    return over;
  });
  assert.deepEqual(bad, []);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('Event 844x390: Siegel Tippziel >= 44, kein Schild, kein horizontales Scrollen; Siegel öffnet Kapitel 3 mit Weihnachtsdorf', async () => {
  const { ctx, page, errors } = await open({ width: 844, height: 390 }, '2026-12-08T12:00:00');
  const seal = await rect(page, '.xmas-seal');
  assert.ok(seal.w >= 44 && seal.h >= 44);
  assert.equal(await page.isVisible('.xmas-sign'), false);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await page.click('.xmas-seal');
  await page.waitForSelector('.map-tab.current[data-map="xmas"]');
  assert.equal(await page.isVisible('.xmas-ribbon'), true);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('außerhalb des Fensters (07.01.): keine Promo im DOM, Pflanze und Sanduhr da', async () => {
  const { ctx, page } = await open({ width: 1280, height: 800 }, '2027-01-07T12:00:00');
  assert.equal(await page.locator('[class*="xmas-"]').count(), 0);
  assert.equal(await page.locator('.shelf-plant, .shelf-hourglass').count(), 2);
  await ctx.close();
});
