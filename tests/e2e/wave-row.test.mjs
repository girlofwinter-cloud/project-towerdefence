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
      await page.waitForTimeout(120);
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

const TOP = ['#menu-maps', '#hud-bar', '.help > summary', '#sound', '#fullscreen', '#speed', '#pause', '.map-pick', '#nm-plaque'];
// [Name, Karte, Modus, Welle, Gold]: vor Welle 1 steht die Kartenwahl, im Albtraum die Gold-Bedingung in der Leiste
const TOP_STATES = [['vor Welle 1', 'meadow', 'normal', 0, 99999], ['große Werte', 'ice', 'normal', 17, 99999],
  ['Albtraum', 'meadow', 'nightmare', 17, 99999], ['Albtraum vor Welle 1', 'ice', 'nightmare', 0, 99999]];

for (const [width, height] of SIZES) {
  test(`Leiste oben ${width}x${height}: kein Knopf über Leiste oder Knopf, alles im Fenster`, async () => {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(url);
    await enterGame(page);
    for (const [name, mapId, mode, wave, gold] of TOP_STATES) {
      await page.evaluate(async ([m, md, w, g]) => {
        const { createGame } = await import('/src/game.js');
        Object.assign(window.__game(), createGame({ mapId: m, mode: md, seed: 1 }), { wave: w, gold: g, lives: 999, autoWave: false });
      }, [mapId, mode, wave, gold]);
      await page.waitForTimeout(150);
      assert.equal(await page.locator('#lives').textContent(), '999');
      const rects = await page.evaluate((list) => list.map((sel) => {
        const e = document.querySelector(sel);
        return e && e.checkVisibility() ? { sel, ...e.getBoundingClientRect().toJSON() } : null;
      }).filter(Boolean), TOP);
      assert.ok(rects.length >= 6, `${name}: ${rects.length} Teile sichtbar`);
      for (const [i, a] of rects.entries()) {
        assert.ok(a.left >= 0 && a.top >= 0 && a.right <= width && a.bottom <= height, `${name}: ${a.sel} ragt aus dem Fenster`);
        for (const b of rects.slice(i + 1)) assert.ok(!cut(a, b), `${name}: ${a.sel} (bis ${Math.round(a.right)}) über ${b.sel} (ab ${Math.round(b.left)})`);
      }
      // der Inhalt der Holzleiste ragt nicht aus ihr heraus
      const out = await page.locator('#hud-bar').evaluate((hud) => {
        const h = hud.getBoundingClientRect();
        return [...hud.querySelectorAll('.hud-item, .gold-goal')].filter((e) => e.checkVisibility())
          .filter((e) => { const r = e.getBoundingClientRect(); return r.right > h.right + 0.5 || r.left < h.left - 0.5; }).map((e) => e.id);
      });
      assert.deepEqual(out, [], name);
    }
    await page.close();
  });
}

// Enge Holzleiste: die Gold-Bedingung ist nur ein Zeichen, dafür Startmeldung und Hinweis beim Darüberfahren
test('Albtraum in der engen Leiste: Gold-Bedingung als Startmeldung und Tooltip erreichbar', async () => {
  for (const [viewport, tight] of [[{ width: 800, height: 600 }, true], [{ width: 1280, height: 720 }, false]]) {
    const page = await browser.newPage({ viewport });
    await page.goto(url);
    await enterGame(page);
    await page.evaluate(async () => {
      const { createGame } = await import('/src/game.js');
      (await import('/src/config.js')).NIGHTMARE.active = true; // B-394: Gold-Bedingung ruht sonst
      Object.assign(window.__game(), createGame({ mapId: 'meadow', mode: 'nightmare', seed: 1 }), { autoWave: false });
    });
    await page.waitForTimeout(150);
    const chip = page.locator('#gold-goal');
    assert.equal(await page.locator('#hud-bar').evaluate((e) => e.classList.contains('tight')), tight);
    const condition = await chip.getAttribute('title');
    const message = await page.locator('#message').textContent();
    if (tight) {
      assert.ok(message.startsWith('Gold:'), `Startmeldung fehlt: „${message}“ (${condition})`);
      const hit = await chip.locator('.gg-mark').evaluate((e) => {
        const r = e.getBoundingClientRect();
        return Boolean(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('#gold-goal'));
      });
      assert.ok(hit, 'Zeichen nimmt den Zeiger an (Tooltip)');
    } else assert.equal(message, '', 'mit sichtbarem Text keine zusätzliche Meldung');
    await page.close();
  }
});
