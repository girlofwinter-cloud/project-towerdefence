// Browser-Test B-264: eigener Hintergrund der Kartenauswahl im Modus Endlos (Ebene #start-screen::after).
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../../scripts/serve.mjs';
import { PROGRESS_KEY, MAX_WAVES } from '../../../src/config.js';
import { MAP_ORDER } from '../../../src/progress.js';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
let server, browser, url;
before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  url = `http://localhost:${server.address().port}/?endlos`; // Endlos für Spieler noch gesperrt (ENDLESS_RELEASED)
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

// Erste Karte gewonnen: Albtraum und Endlos dort offen
const [M0] = MAP_ORDER;
const PROGRESS = { maps: { [M0]: { bestWave: MAX_WAVES, stars: 3 } } };
const afterOpacity = (page) => page.evaluate(() => getComputedStyle(document.querySelector('#start-screen'), '::after').opacity);

test('B-264: Endlos-Hintergrund (::after) nur im Modus Endlos sichtbar', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
  await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('seeded', '1'); } }, [PROGRESS_KEY, JSON.stringify(PROGRESS)]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#start-screen:not([hidden]) .map-tab.current');
  await page.click('.start-mode [data-mode="normal"]');
  await page.waitForSelector('#start-screen:not(.endless):not(.nightmare)');
  assert.equal(await afterOpacity(page), '0', 'Normal: Endlos-Ebene unsichtbar');
  await page.click('.start-mode [data-mode="nightmare"]');
  await page.waitForSelector('#start-screen.nightmare');
  assert.equal(await afterOpacity(page), '0', 'Albtraum: Endlos-Ebene unsichtbar');
  await page.click('.start-mode [data-mode="endless"]');
  await page.waitForSelector('#start-screen.endless');
  assert.equal(await afterOpacity(page), '1', 'Endlos: Endlos-Ebene sichtbar');
  // Bilder der Ebene laden fehlerfrei (data-URI gültig): 2 Bäume, Streifen (B-265), 5 Sterne, Himmel
  const layers = await page.evaluate(() => getComputedStyle(document.querySelector('#start-screen'), '::after').backgroundImage.split(/,\s*(?=url\(|radial-gradient|linear-gradient)/).length);
  assert.equal(layers, 9);
  assert.deepEqual(errors, []);
  await ctx.close();
});
