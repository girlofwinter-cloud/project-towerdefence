// Browser-Test B-317 (Tester): die Ankündigungs-Plakette passt sich der Fenstergröße an: nach dem Verkleinern nicht
// abgeschnitten, nach dem Vergrößern wieder mit voller zweiter Zeile. Ausführen: npm run test:e2e
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { enterGame } from './tile.mjs';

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

const WIDE = { width: 1280, height: 720 };
const NARROW = { width: 760, height: 700 };

async function announced(viewport) {
  const page = await browser.newPage({ viewport });
  await page.goto(url);
  await enterGame(page);
  await page.evaluate(async () => {
    const { createGame } = await import('/src/game.js');
    Object.assign(window.__game(), createGame({ mapId: 'ice', seed: 1 }), { wave: 5 });
  });
  await page.locator('#wave-preview.heavy').waitFor({ state: 'visible' });
  await page.waitForTimeout(400);
  return page;
}
const plaque = (page) => page.locator('#wave-preview').evaluate((e) => ({ text: e.textContent, over: e.scrollWidth - e.clientWidth }));

test('Plakette nach dem Verkleinern nicht abgeschnitten', async () => {
  const page = await announced(WIDE);
  await page.setViewportSize(NARROW);
  await page.waitForTimeout(500);
  const { over, text } = await plaque(page);
  await page.close();
  assert.ok(over <= 0, `${over} px abgeschnitten: ${text}`);
});

test('Plakette nach dem Vergrößern wieder vollständig', async () => {
  const wide = await announced(WIDE);
  const full = (await plaque(wide)).text;
  await wide.close();
  const page = await announced(NARROW);
  await page.setViewportSize(WIDE);
  await page.waitForTimeout(500);
  const { text } = await plaque(page);
  await page.close();
  assert.equal(text, full);
});

test('Finale in schmalen Fenstern: lange Überschrift und Boss-Zeichen nicht abgeschnitten', async () => {
  for (const viewport of [{ width: 800, height: 600 }, NARROW]) {
    const page = await announced(viewport);
    for (const wave of [18, 19]) {
      await page.evaluate((w) => { window.__game().wave = w; }, wave);
      await page.waitForTimeout(400);
      const { over, text } = await plaque(page);
      assert.ok(over <= 0 && text.includes('Das große Finale'), `${viewport.width} Welle ${wave + 1}: ${over} px: ${text}`);
      assert.equal(await page.locator('#wave-preview .boss-chip').count() > 0, true);
    }
    await page.close();
  }
});

// Höhenbegrenztes Feld: beim Schmalerziehen ändern sich weder Feldspalte noch Knopf, nur der rechte Rand
test('Plakette bei höhenbegrenztem Feld: nur der Seitenrand ändert sich', async () => {
  const high = { width: 1600, height: 700 };
  const slim = { width: 1040, height: 700 };
  const page = await announced(high);
  const set = (w) => page.evaluate((v) => { window.__game().wave = v; }, w);
  await set(8);
  await page.waitForTimeout(400);
  const full = (await plaque(page)).text;
  await page.setViewportSize(slim);
  await page.waitForTimeout(500);
  const narrow = await plaque(page);
  await page.setViewportSize(high);
  await page.waitForTimeout(500);
  const back = (await plaque(page)).text;
  await page.setViewportSize(slim);
  await page.waitForTimeout(500);
  await page.close();
  assert.ok(narrow.over <= 0, `${narrow.over} px abgeschnitten: ${narrow.text}`);
  assert.equal(back, full);
  // frisch im schmalen Fenster gebaut und dann verbreitert: kein hängendes „+N“
  const other = await announced(slim);
  await other.evaluate(() => { window.__game().wave = 8; });
  await other.waitForTimeout(400);
  await other.setViewportSize(high);
  await other.waitForTimeout(500);
  const widened = (await plaque(other)).text;
  await other.close();
  assert.equal(widened, full);
});
