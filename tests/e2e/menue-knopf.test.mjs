// Browser-Test: Aus dem laufenden Spiel zur Kartenauswahl (Home-Knopf im HUD, immer sichtbar),
// zurück ohne Verlust und Rückfrage, bevor eine neue Karte das Spiel ersetzt.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { openSheet } from './tile.mjs';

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

test('Kartenauswahl mitten im Spiel: zurück behält das Spiel, neue Karte fragt nach', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(url);
  await openSheet(page);
  await page.click('.book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  await page.click('#start-wave');
  await page.keyboard.press('p');
  await page.click('#menu-maps');
  await page.waitForSelector('#start-screen', { state: 'visible' });
  // Zurück: Spiel unverändert und weiter pausiert
  await page.click('.start-back');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  const s = await page.evaluate(() => { const g = window.__game(); return { wave: g.wave, paused: g.paused }; });
  assert.deepEqual(s, { wave: 1, paused: true });
  // Neue Karte: Rückfrage abgelehnt -> Spiel bleibt, Auswahl bleibt offen
  await page.click('#menu-maps');
  await openSheet(page); // Home-Knopf öffnet das Regal, Buch der Karte aufschlagen
  await page.click('.book-play');
  await page.click('#leave-cancel');
  assert.equal(await page.isVisible('#leave-confirm'), false);
  assert.equal(await page.isVisible('#start-screen'), true);
  assert.equal(await page.evaluate(() => window.__game().wave), 1);
  // Rückfrage bestätigt -> neues Spiel
  await page.click('.book-play');
  await page.click('#leave-ok');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal(await page.evaluate(() => window.__game().wave), 0);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('Home-Knopf im HUD: im laufenden Spiel sichtbar, Klick pausiert und öffnet die Kartenauswahl', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(url);
  await openSheet(page); // B-284: über das Regal
  await page.click('.book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  await page.click('#start-wave');
  assert.equal(await page.evaluate(() => window.__game().paused), false);
  assert.equal(await page.isVisible('#menu-maps'), true);
  const b = await page.locator('#menu-maps').boundingBox();
  assert.ok(b.x >= 0 && b.y >= 0, `Home-Knopf im Fenster: ${JSON.stringify(b)}`);
  await page.click('#menu-maps');
  await page.waitForSelector('#start-screen', { state: 'visible' });
  assert.equal(await page.evaluate(() => window.__game().paused), true);
  // Home führt zur Weltkarte (Akt I), ohne offene Ort-Tafel
  assert.equal(await page.isVisible('#world-card'), false);
  assert.equal(await page.locator('.world-acts [data-act="1"]').getAttribute('aria-checked'), 'true');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('Home-Knopf im Kompakt-Layout 390x844: sichtbar, im Fenster, öffnet die Kartenauswahl', async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(url);
  await openSheet(page); // B-284: über das Regal
  await page.click('.book-play');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  assert.equal(await page.isVisible('#menu-maps'), true);
  const b = await page.locator('#menu-maps').boundingBox();
  assert.ok(b.x >= 0 && b.y >= 0 && b.x + b.width <= 390 && b.y + b.height <= 844, `Home-Knopf im Fenster: ${JSON.stringify(b)}`);
  await page.click('#menu-maps');
  await page.waitForSelector('#start-screen', { state: 'visible' });
  assert.deepEqual(errors, []);
  await ctx.close();
});
