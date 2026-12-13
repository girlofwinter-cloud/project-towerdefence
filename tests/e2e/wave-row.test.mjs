// Browser-Test Leiste unten (Desktop): Fähigkeiten, Auto-Start, Wellenknopf und Plakette überlappen in keiner Fenstergröße
// und bleiben im Fenster: mit Vorschau, Sonderwelle, Finale und langem Knopftext. Ausführen: npm run test:e2e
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

const PARTS = ['#abilities', '#auto-wave', '#start-wave', '#wave-preview'];
const cut = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
// [Name, Welle, läuft]: läuft = alle Gegner gespawnt, Knopf zeigt „Nächste Welle +N“ (langer Text)
const STATES = [['Vorschau', 2, false], ['Sonderwelle', 6, false], ['Finale', 18, false], ['langer Knopftext', 17, true]];
const SIZES = [[760, 600], [800, 600], [900, 700], [1024, 600], [1280, 520], [1280, 720], [1920, 1080]];

for (const [width, height] of SIZES) {
  test(`Leiste unten ${width}x${height}: keine Überlappung, alles im Fenster`, async () => {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(url);
    await enterGame(page);
    for (const [name, wave, active] of STATES) {
      await page.evaluate(async ([w, a]) => {
        const { createGame } = await import('/src/game.js');
        const s = window.__game();
        Object.assign(s, createGame({ mapId: 'ice', seed: 1 }), { wave: w, lives: 999, autoWave: false });
        if (a) Object.assign(s, { waveActive: true, spawnQueue: [], enemies: [], paused: true });
      }, [wave, active]);
      await page.waitForTimeout(400);
      if (active) assert.match(await page.locator('#start-label').textContent(), /^Nächste Welle \+\d+/);
      const rects = await page.evaluate((list) => list.map((sel) => {
        const e = document.querySelector(sel);
        return e.checkVisibility() ? { sel, ...e.getBoundingClientRect().toJSON() } : null;
      }).filter(Boolean), PARTS);
      assert.ok(rects.length >= 3, `${name}: ${rects.length} Teile sichtbar`);
      for (const [i, a] of rects.entries()) {
        assert.ok(a.left >= 0 && a.top >= 0 && a.right <= width && a.bottom <= height, `${name}: ${a.sel} ragt aus dem Fenster`);
        for (const b of rects.slice(i + 1)) assert.ok(!cut(a, b), `${name}: ${a.sel} (bis ${Math.round(a.right)}) über ${b.sel} (ab ${Math.round(b.left)})`);
      }
    }
    await page.close();
  });
}
