// Browser-Test B-332: Story-Tafeln in Akt II (Verdrahtung in main.js/screens.js) und Ergebniskarte mit Alvas Laterne.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { PROGRESS_KEY, MAX_WAVES, START_LIVES, maxWavesFor, ALVA } from '../../src/config.js';
import { MAP_ORDER, nightmareRoute, recordResult, sanitizeProgress } from '../../src/progress.js';
import { WORLD_STORY_ACT2, SPEAKERS } from '../../src/world-story.js';
import { selectMap } from './tile.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const NIGHT = nightmareRoute().map((s) => s.map);

let server, browser, url;
before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  // ?geschichte: Story-Tafeln im automatisierten Browser; ?fuehrung: Alva an der Ergebniskarte
  url = `http://localhost:${server.address().port}/?geschichte&fuehrung`;
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  server?.close();
});

// Akt I komplett gewonnen, Wende gesehen; dazu die Albträume in nightWon
function save(nightWon = []) {
  const progress = sanitizeProgress({ maps: Object.fromEntries(MAP_ORDER.map((id) => [id, { bestWave: MAX_WAVES, stars: 3 }])), actTwoSeen: true, tutorialDone: true });
  for (const id of nightWon) recordResult(progress, { mapId: id, status: 'won', wave: maxWavesFor(id, 'nightmare'), lives: START_LIVES, mode: 'nightmare' });
  return progress;
}
async function open(viewport, progress) {
  const ctx = await browser.newContext({ viewport });
  await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('e2e-seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('e2e-seeded', '1'); } }, [PROGRESS_KEY, JSON.stringify(progress)]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(url);
  await page.waitForSelector('#start-screen:not([hidden]) .world-place.current');
  return { ctx, page, errors };
}
const stored = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), PROGRESS_KEY);
const tileOpen = (page) => page.isVisible('#world-story');
async function startNight(page, id) {
  await page.click('[data-act="2"]');
  await selectMap(page, id);
  await page.click('#world-card .book-play');
}
// Tafel bis zum Ende blättern, sammelt je Seite Name, Text, Bild
async function readAll(page) {
  const lines = [];
  while (await tileOpen(page)) {
    lines.push(await page.evaluate(() => {
      const box = [...document.querySelectorAll('#world-story .alva')].at(-1);
      return { name: box.querySelector('.alva-name').textContent, text: box.querySelector('.alva-text').textContent,
        figure: !!box.querySelector('.alva-fig'), next: box.querySelector('.alva-next').textContent };
    }));
    assert.ok(lines.length < 20, 'Tafel endet');
    await page.click('#world-story .alva-next');
  }
  return lines;
}
const finish = (page, status) => page.evaluate(([s, waves]) => {
  const game = window.__game();
  Object.assign(game, { wave: waves, lives: s === 'won' ? game.lives : 0, status: s });
}, [status, MAX_WAVES]);

for (const viewport of [{ width: 1280, height: 800 }, { width: 844, height: 390 }]) {
  test(`B-332 ${viewport.width}x${viewport.height}: Tafel vor dem ersten Albtraum und nach dem Sieg je einmal, gespeichert`, async () => {
    const first = NIGHT[0];
    const { ctx, page, errors } = await open(viewport, save());
    await startNight(page, first);
    await page.waitForSelector('#world-story:not([hidden])');
    await page.click('#world-story .alva-skip');
    await page.waitForSelector('#start-screen', { state: 'hidden' });
    assert.ok((await stored(page)).seenNightStory.includes(`${first}:before`));

    await finish(page, 'won');
    await page.waitForFunction(() => document.getElementById('restart').textContent === 'Weiter');
    assert.equal((await stored(page)).nightStoryDue, first);
    await page.click('#restart');
    await page.waitForSelector('#world-story:not([hidden])');
    const lines = await readAll(page);
    const tile = WORLD_STORY_ACT2[first].after[0];
    assert.equal(lines.map((l) => l.text).join(' '), tile.text);
    assert.equal(lines[0].name, SPEAKERS[tile.speaker].name);
    assert.equal(lines.at(-1).next, 'Zur Karte');
    const after_ = await stored(page);
    assert.ok(after_.seenNightStory.includes(`${first}:after`));
    assert.equal(after_.nightStoryDue, undefined);

    // Neu laden: nichts kommt von selbst, „Geschichte lesen“ zeigt Anfang und Ende
    await page.reload();
    await page.waitForSelector('#start-screen:not([hidden]) .world-place.current');
    await page.click('[data-act="2"]');
    assert.equal(await tileOpen(page), false);
    await selectMap(page, first);
    await page.click('#world-card .wc-story');
    const read = await readAll(page);
    assert.ok(read.map((l) => l.text).join(' ').startsWith(WORLD_STORY_ACT2[first].before[0].text));
    assert.ok(read.map((l) => l.text).join(' ').endsWith(tile.text));
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

test('B-332 Ergebniskarte: Alvas Laterne solange sie fehlt, im Normalmodus und nach dem Vulkan mit ihr', async () => {
  const { until } = ALVA.away;
  const { ctx, page, errors } = await open({ width: 1280, height: 800 }, save());
  const id = NIGHT[0];
  await startNight(page, id);
  await page.click('#world-story .alva-skip');
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  await finish(page, 'lost');
  await page.waitForSelector('#overlay:not([hidden]) #restart');
  await page.waitForFunction(() => document.getElementById('restart').textContent === 'Nochmal versuchen');
  await page.waitForSelector('.alva-end');
  assert.equal(await page.textContent('.alva-end .alva-name'), SPEAKERS.laterne.name);
  assert.equal(await page.getAttribute('.alva-end .alva-fig', 'src'), SPEAKERS.laterne.figures.verlassen);
  // dasselbe Ende im Normalmodus: Alva ist da
  await page.click('#to-maps');
  await page.click('[data-act="1"]');
  await selectMap(page, id);
  await page.click('#world-card .book-play');
  const confirm = page.locator('#leave-ok');
  if (await confirm.isVisible()) await confirm.click();
  await page.waitForSelector('#start-screen', { state: 'hidden' });
  await finish(page, 'lost');
  await page.waitForSelector('.alva-end');
  assert.equal(await page.textContent('.alva-end .alva-name'), SPEAKERS.alva.name);
  assert.deepEqual(errors, []);
  await ctx.close();

  // Vulkansieg: vier Tafeln mit mehreren Stimmen, Alva steht wieder an der Ergebniskarte
  const last = await open({ width: 844, height: 390 }, save(NIGHT.slice(0, NIGHT.indexOf(until))));
  await startNight(last.page, until);
  const before_ = await readAll(last.page);
  assert.deepEqual([...new Set(before_.map((l) => l.name))], WORLD_STORY_ACT2[until].before.map((t) => SPEAKERS[t.speaker].name));
  await last.page.waitForSelector('#start-screen', { state: 'hidden' });
  await finish(last.page, 'won');
  await last.page.waitForSelector('.alva-end');
  await last.page.click('#restart');
  await last.page.waitForSelector('#world-story:not([hidden])');
  const lines = await readAll(last.page);
  assert.equal(lines.map((l) => l.text).join(' '), WORLD_STORY_ACT2[until].after.map((t) => t.text).join(' '));
  assert.equal(new Set(lines.map((l) => l.name)).size, 3);
  assert.deepEqual(last.errors, []);
  await last.ctx.close();
});
