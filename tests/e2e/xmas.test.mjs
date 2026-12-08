// Browser-Test B-303b: Weihnachtsdorf (V4 Tannennacht) startet, die Welle läuft, die gemalte Szene lädt, kein Konsolenfehler.
// Ausführen: npm run test:e2e   (braucht Playwright). Testseite ?test: alle Karten frei.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { build } from './tile.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

let server, browser, page;
const errors = [];

before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  browser = await chromium.launch();
  page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`http://localhost:${server.address().port}/?test`);
  await page.waitForSelector('#tp-map');
  await page.selectOption('#tp-map', 'xmas');
  await page.click('#tp-new');
  await page.waitForTimeout(1200);
});

after(async () => {
  await browser?.close();
  server?.close();
});

test('Weihnachtsdorf: Karte startet mit 34 Hindernissen, Turm auf freier Kachel, Welle läuft ohne Konsolenfehler', async () => {
  const s = await page.evaluate(() => { const g = window.__game(); return { map: g.mapId, obstacles: g.obstacles.size }; });
  assert.equal(s.map, 'xmas');
  assert.equal(s.obstacles, 34);
  await build(page, 'arrow', 6, 3);
  await page.keyboard.press('Space');
  await page.waitForTimeout(3500);
  const g = await page.evaluate(() => { const st = window.__game(); return { towers: st.towers.length, enemies: st.enemies.length, active: st.waveActive, status: st.status }; });
  assert.equal(g.towers, 1);
  assert.ok(g.active && g.enemies > 0, `Welle läuft (${JSON.stringify(g)})`);
  assert.equal(g.status, 'playing');
  assert.deepEqual(errors, []);
});

test('Weihnachtsdorf: gemalte Szene sichtbar (Hintergrund hat Farbe der Nacht, nicht der Rückfall)', async () => {
  // Pixel auf der freien Kachel (13, 9) unter dem unteren Weg: Nachtboden, nie das helle Eis der alten Palette
  const px = await page.evaluate(() => {
    const c = document.querySelector('#game');
    const t = document.createElement('canvas'); t.width = 1; t.height = 1;
    t.getContext('2d').drawImage(c, c.width * (50 + 40 * 13.5) / 900, c.height * (50 + 40 * 9.5) / 660, 1, 1, 0, 0, 1, 1);
    return [...t.getContext('2d').getImageData(0, 0, 1, 1).data].slice(0, 3);
  });
  assert.ok(Math.max(...px) < 200, `Pixel ${px} zu hell für die Nacht-Szene`);
});
