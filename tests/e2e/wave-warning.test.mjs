// Browser-Test B-317: Warnung und Banner vor einer Sonderwelle auf Desktop und Handy quer: sichtbar, im Fenster, verdecken
// keine Bedienung, fangen keine Klicks; die Warnung steht schon während der Welle davor (Auto-Start, frühes Rufen). Ausführen: npm run test:e2e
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
  { name: 'Desktop 1280x720', viewport: { width: 1280, height: 720 }, mobile: false, banner: true },
  { name: 'Handy quer 844x390', viewport: { width: 844, height: 390 }, mobile: true, banner: false },
  { name: 'Handy quer 667x375', viewport: { width: 667, height: 375 }, mobile: true, banner: false },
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
    for (const part of ['Nächste Welle', 'Eiserne Kolonne', '+200 Gold']) assert.ok(text.includes(part), text);
    const box = await warn.evaluate((e) => e.getBoundingClientRect().toJSON());
    assert.ok(box.left >= 0 && box.top >= 0 && box.right <= c.viewport.width && box.bottom <= c.viewport.height, 'im Fenster');
    // Desktop: Zeiger erlaubt (title-Hinweis), die Plakette liegt unter dem Feld; Handy: fängt keine Klicks
    if (c.mobile) assert.equal(await warn.evaluate((e) => getComputedStyle(e).pointerEvents), 'none', 'fängt keine Klicks');
    assert.ok((await warn.getAttribute('aria-label')).includes('Eiserne Kolonne'));
    for (const sel of CONTROLS) {
      const rects = await page.$$eval(sel, (list) => list.filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect().toJSON()));
      for (const r of rects) assert.ok(!cut(box, r), `verdeckt ${sel}`);
    }
    // Kopf und Nachschub nie abgeschnitten
    for (const sel of ['.ww-name', '.ww-supply']) {
      const r = await page.locator(`#wave-preview ${sel}`).evaluate((e) => e.getBoundingClientRect().toJSON());
      assert.ok(r.left >= box.left - 0.5 && r.right <= box.right + 0.5, `${sel} abgeschnitten`);
    }
    assert.ok(await warn.evaluate((e) => e.scrollWidth <= e.clientWidth), 'Plakette schneidet nichts ab');
    // Banner: nie über dem Spielfeld und über keiner Bedienung; ist außen kein Platz, pulsiert die Plakette
    const banner = page.locator('#wave-banner');
    const field = await page.evaluate(async () => {
      const { FRAME_MARGIN, VIEW_WIDTH, VIEW_HEIGHT } = await import('/src/config.js');
      const r = document.getElementById('game').getBoundingClientRect();
      const kx = r.width / VIEW_WIDTH, ky = r.height / VIEW_HEIGHT;
      return { left: r.left + FRAME_MARGIN * kx, top: r.top + FRAME_MARGIN * ky, right: r.right - FRAME_MARGIN * kx, bottom: r.bottom - FRAME_MARGIN * ky };
    });
    // Plakette samt Zeichen liegt außerhalb des Spielfelds
    for (const sel of ['#wave-preview', '#wave-preview .ww-icon']) {
      const r = await page.locator(sel).evaluate((e) => e.getBoundingClientRect().toJSON());
      assert.ok(!r.width || !cut(r, field), `${sel} über dem Spielfeld: ${JSON.stringify(r)}`);
    }
    const checkBanner = async () => {
      if (!c.banner) {
        assert.equal(await banner.isVisible(), false, 'kein Banner ohne Platz');
        assert.ok(await warn.evaluate((e) => e.classList.contains('pulse')), 'Plakette hervorgehoben');
        return;
      }
      await banner.waitFor({ state: 'visible' });
      await page.waitForTimeout(600); // Einblende-Bewegung vorbei
      const b = await banner.evaluate((e) => e.getBoundingClientRect().toJSON());
      assert.ok(b.left >= 0 && b.top >= 0 && b.right <= c.viewport.width && b.bottom <= c.viewport.height, 'im Fenster');
      assert.ok(!cut(b, field), `Banner über dem Spielfeld: ${JSON.stringify(b)}`);
      assert.equal(await banner.evaluate((e) => getComputedStyle(e).pointerEvents), 'none');
      for (const sel of [...CONTROLS, '#wave-preview', '#boss-bars']) {
        const rects = await page.$$eval(sel, (list) => list.filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect().toJSON()));
        for (const r of rects) assert.ok(!cut(b, r), `Banner verdeckt ${sel}`);
      }
    };
    await checkBanner();
    await banner.waitFor({ state: 'hidden', timeout: 10000 });
    // während der Welle davor (Welle 6 läuft) steht die Warnung schon, mit Boss-Leiste darüber kein Überlappen
    await page.evaluate(async () => {
      const { createGame, startWave, spawnEnemy } = await import('/src/game.js');
      const s = window.__game();
      Object.assign(s, createGame({ mapId: 'ice' }), { wave: 8, lives: 999 });
      startWave(s); // Welle 9 läuft, Welle 11 ist eine Sonderwelle: zwei Wellen vorher
      s.enemies.push(spawnEnemy(s, 'boss', 9));
    });
    await page.locator('#boss-bars').waitFor({ state: 'visible' });
    assert.ok(await page.evaluate(() => window.__game().waveActive));
    assert.ok(await warn.isVisible(), 'Ankündigung bei laufender Welle');
    assert.ok((await warn.textContent()).includes('In 2 Wellen'));
    assert.ok(await warn.evaluate((e) => e.scrollWidth <= e.clientWidth), 'Plakette schneidet nichts ab');
    await page.waitForTimeout(400); // Boss-Leiste eingeblendet
    await checkBanner();
    await page.evaluate(() => { window.__game().paused = true; });
    await banner.waitFor({ state: 'hidden' });
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

// Banner-Karte gegen jede bebaubare Kachel (samt Turm-Überstand) aller Karten mit Horde
for (const viewport of [{ width: 1280, height: 720 }, { width: 1920, height: 1080 }]) {
  test(`Sonderwellen-Banner ${viewport.width}x${viewport.height}: über keiner bebaubaren Kachel`, async () => {
    const page = await browser.newPage({ viewport });
    await page.goto(url);
    await enterGame(page);
    const maps = await page.evaluate(async () => {
      const { MAPS } = await import('/src/config.js');
      return Object.keys(MAPS).filter((id) => MAPS[id].horde);
    });
    for (const mapId of maps) {
      // erst eine andere Ankündigung (Welle 11), dann Welle 7: so erscheint das Banner je Karte neu
      for (const wave of [9, 5]) {
        await page.evaluate(async ([id, w]) => {
          const { createGame } = await import('/src/game.js');
          Object.assign(window.__game(), createGame({ mapId: id, seed: 1 }), { wave: w });
        }, [mapId, wave]);
        await page.waitForTimeout(250);
      }
      await page.locator('#wave-banner').waitFor({ state: 'visible' });
      await page.waitForTimeout(600);
      const hits = await page.evaluate(async () => {
        const C = await import('/src/config.js');
        const { canBuild } = await import('/src/game.js');
        const s = window.__game();
        const r = document.getElementById('game').getBoundingClientRect();
        const k = r.width / C.VIEW_WIDTH;
        const b = document.getElementById('wave-banner').getBoundingClientRect();
        const out = [];
        for (let col = 0; col < C.COLS; col++) for (let row = 0; row < C.ROWS; row++) {
          if (!canBuild(s, col, row).ok) continue;
          const left = r.left + (C.FRAME_MARGIN + col * C.TILE - C.WAVE_BANNER.towerOverhang) * k;
          const right = left + (C.TILE + 2 * C.WAVE_BANNER.towerOverhang) * k;
          const bottom = r.top + (C.FRAME_MARGIN + (row + 1) * C.TILE) * k;
          const top = r.top + (C.FRAME_MARGIN + (row - 1) * C.TILE) * k; // Turm ragt nach oben
          if (b.left < right && left < b.right && b.top < bottom && top < b.bottom) out.push(`${col},${row}`);
        }
        return out;
      });
      assert.deepEqual(hits, [], mapId);
    }
    if (process.env.BANNER_SHOT) {
      await page.evaluate(async () => {
        const { createGame, buildTower } = await import('/src/game.js');
        const s = window.__game();
        Object.assign(s, createGame({ mapId: 'volcano', seed: 1 }), { gold: 1e5, wave: 9 });
        await new Promise((r) => setTimeout(r, 250));
        s.wave = 5;
        for (const col of [0, 1, 19]) for (let row = 0; row < 14; row++) buildTower(s, 'arrow', col, row);
      });
      await page.waitForTimeout(900);
      await page.screenshot({ path: `${process.env.BANNER_SHOT}/rand-${viewport.width}-volcano.png` });
    }
    await page.close();
  });
}
