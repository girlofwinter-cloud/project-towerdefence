// Browser-Test Zangenangriff "Erntefest": Normal und Albtraum "Fest verwüstet" starten mit 56 Hindernissen, Welle läuft, gemalte Szene lädt,
// kein Konsolenfehler. Ausführen: npm run test:e2e   (braucht Playwright). Testseite ?test: alle Karten frei.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { build } from './tile.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

let server, browser, page, url;
const errors = [];

before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  browser = await chromium.launch();
  page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  url = `http://localhost:${server.address().port}/?test`;
});

after(async () => {
  await browser?.close();
  server?.close();
});

// Pixel auf der freien Kachel (c, r) des #game
const pixelAt = (c, r) => page.evaluate(([cc, rr]) => {
  const g = document.querySelector('#game');
  const t = document.createElement('canvas'); t.width = 1; t.height = 1;
  t.getContext('2d').drawImage(g, g.width * (50 + 40 * (cc + 0.5)) / 900, g.height * (50 + 40 * (rr + 0.5)) / 660, 1, 1, 0, 0, 1, 1);
  return [...t.getContext('2d').getImageData(0, 0, 1, 1).data].slice(0, 3);
}, [c, r]);

async function start(value) {
  await page.goto(url); // frisch laden: Kartenwechsel ist nach Wellenstart gesperrt
  await page.waitForSelector('body.test-mode');
  await page.selectOption('#map-select', value);
  await page.waitForTimeout(1500);
}

test('Zangenangriff Normal: 56 Hindernisse, Turm auf freier Kachel, Welle läuft, warme Herbst-Szene', async () => {
  await start('fork');
  const s = await page.evaluate(() => { const g = window.__game(); return { map: g.mapId, mode: g.mode, obstacles: g.obstacles.size }; });
  assert.deepEqual([s.map, s.obstacles], ['fork', 56]);
  const px = await pixelAt(4, 10);
  assert.ok(px[0] >= px[2], `Pixel ${px} nicht warm`);
  await build(page, 'arrow', 4, 10);
  await page.keyboard.press('Space');
  await page.waitForTimeout(3500);
  const g = await page.evaluate(() => { const st = window.__game(); return { towers: st.towers.length, enemies: st.enemies.length, active: st.waveActive, status: st.status }; });
  assert.equal(g.towers, 1);
  assert.ok(g.active && g.enemies > 0, `Welle läuft (${JSON.stringify(g)})`);
  assert.equal(g.status, 'playing');
  assert.deepEqual(errors, []);
});

test('Zangenangriff Albtraum: gleiche 56 Hindernisse, Mondnacht-Szene (blau statt warm), Welle läuft', async () => {
  await start('fork:nightmare');
  const s = await page.evaluate(() => { const g = window.__game(); return { map: g.mapId, mode: g.mode, obstacles: g.obstacles.size }; });
  assert.deepEqual([s.map, s.mode, s.obstacles], ['fork', 'nightmare', 56]);
  const px = await pixelAt(4, 10);
  assert.ok(px[2] > px[0] && Math.max(...px) < 160, `Pixel ${px} nicht Nachtblau`);
  await build(page, 'arrow', 4, 10);
  await page.keyboard.press('Space');
  await page.waitForTimeout(3500);
  const g = await page.evaluate(() => { const st = window.__game(); return { towers: st.towers.length, enemies: st.enemies.length, active: st.waveActive }; });
  assert.equal(g.towers, 1);
  assert.ok(g.active && g.enemies > 0, `Welle läuft (${JSON.stringify(g)})`);
  assert.deepEqual(errors, []);
});
