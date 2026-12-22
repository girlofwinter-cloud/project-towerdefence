// Browser-Test B-395: Aufbruch in die Alte Welt (Ablauf, Speichern, Überspringen, Wiederholen, Handy)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';
import { PROGRESS_KEY, MAX_WAVES, maxWavesFor } from '../../src/config.js';
import { MAP_ORDER, markStoryDue, nightmareRoute, recordResult, sanitizeProgress } from '../../src/progress.js';

const { chromium } = createRequire(import.meta.url)('playwright');
let server, browser, url;
before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  url = `http://localhost:${server.address().port}/?geschichte`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

function save() {
  const progress = sanitizeProgress({ maps: Object.fromEntries(MAP_ORDER.filter((id) => id !== 'caravan').map((id) => [id, { bestWave: MAX_WAVES, stars: 1 }])), actTwoSeen: true, tutorialDone: true });
  for (const { map } of nightmareRoute()) recordResult(progress, { mapId: map, status: 'won', wave: maxWavesFor(map, 'nightmare'), lives: 5, mode: 'nightmare' });
  return progress;
}
async function open(viewport, reducedMotion = 'reduce', data = save()) {
  const ctx = await browser.newContext({ viewport, reducedMotion });
  await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('s')) { localStorage.setItem(k, v); sessionStorage.setItem('s', '1'); } }, [PROGRESS_KEY, JSON.stringify(data)]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(url);
  return { ctx, page, errors };
}
const seen = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)).voyageSeen, PROGRESS_KEY);
const atCaravan = async (page) => {
  await page.waitForSelector('#voyage', { state: 'hidden' });
  await page.waitForSelector('#start-screen.on-old-island #world-card:not([hidden]) .book-play');
  assert.match(await page.textContent('#world-card'), /Karawanenrast/);
};
const inView = (page, sel) => page.evaluate((s) => {
  const r = document.querySelector(s).getBoundingClientRect();
  return r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight;
}, sel);

for (const viewport of [{ width: 1280, height: 800 }, { width: 844, height: 390 }]) {
  test(`B-395 ${viewport.width}x${viewport.height}: alter Spielstand sieht den Aufbruch, landet an der Karawanenrast, danach nie wieder von selbst`, async () => {
    const { ctx, page, errors } = await open(viewport);
    await page.waitForSelector('#voyage:not([hidden]) .vy-picture');
    assert.ok(await inView(page, '#voyage .alva-box'));
    await page.click('#voyage .alva-next');
    await page.click('#voyage .alva-next');
    await page.waitForSelector('#voyage .vy-go');
    assert.ok(await inView(page, '#voyage .vy-go') && await inView(page, '#voyage .vy-ship') && await inView(page, '#voyage .vy-target'));
    await page.click('#voyage .vy-go');
    await page.waitForSelector('#voyage .arrived .vy-go:not([hidden])');
    await page.click('#voyage .vy-go');
    await page.click('#voyage .alva-next');
    await atCaravan(page);
    assert.equal(await seen(page), true);

    await page.reload();
    await page.waitForSelector('.voyage-replay', { state: 'attached' });
    assert.equal(await page.isVisible('#voyage'), false);
    if (!await page.isVisible('.voyage-replay')) await page.click('.worlds-open');
    await page.click('.voyage-replay');
    await page.waitForSelector('#voyage:not([hidden])');
    await page.keyboard.press('Escape');
    await page.waitForSelector('#voyage', { state: 'hidden' });
    assert.ok(await page.isVisible('.voyage-replay'), 'nach der Wiederholung bleibt die Karte der Welten');
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

test('B-395: Überspringen gilt als gesehen und führt ebenfalls zur Karawanenrast', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 });
  await page.click('#voyage .alva-skip');
  await atCaravan(page);
  assert.equal(await seen(page), true);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-395: Überspringen mitten in der Fahrt hinterlässt keine laufende Fahrt', async () => {
  const { ctx, page, errors } = await open({ width: 1280, height: 800 }, 'no-preference');
  await page.click('#voyage .alva-next');
  await page.click('#voyage .alva-next');
  await page.click('#voyage .vy-go');
  await page.waitForFunction(() => Number(document.querySelector('.vy-ship')?.getAttribute('x')) > 1000);
  await page.click('#voyage .vy-skip');
  await atCaravan(page);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('B-395: zweimal Enter auf "Segel setzen" bricht den Aufbruch nicht ab', async () => {
  const { ctx, page } = await open({ width: 1280, height: 800 }, 'no-preference');
  await page.click('#voyage .alva-next');
  await page.click('#voyage .alva-next');
  await page.waitForSelector('#voyage .vy-go');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  assert.equal(await page.isVisible('#voyage'), true, 'Fokus liegt nach dem Start der Fahrt auf "Überspringen"');
  await ctx.close();
});

test('B-395: eine noch offene Vulkan-Tafel geht dem Aufbruch voraus (auch nach Neuladen)', async () => {
  const data = save();
  markStoryDue(data, nightmareRoute().at(-1).map, 2);
  const { ctx, page } = await open({ width: 1280, height: 800 }, 'reduce', data);
  await page.waitForSelector('#start-screen:not([hidden])');
  await page.waitForTimeout(500);
  assert.equal(await page.isVisible('#voyage'), false, 'Aufbruch läuft vor der Tafel am Vulkan');
  await page.click('#world-story .alva-skip');
  await page.waitForSelector('#voyage:not([hidden])');
  await ctx.close();
});

for (const viewport of [{ width: 1280, height: 800 }, { width: 844, height: 390 }]) {
  test(`Alte Welt ${viewport.width}x${viewport.height}: ganze Insel und Akt III führen hin, Akt I zurück`, async () => {
    const { ctx, page, errors } = await open(viewport, 'reduce', { ...save(), voyageSeen: true });
    const island = '.atlas-island-hit[aria-label="Die Alte Welt öffnen"]';
    if (!await page.isVisible(island)) await page.click('.worlds-open');
    await page.click(island);
    await page.waitForSelector('#start-screen.on-old-island');
    const checked = (n) => page.getAttribute(`.world-acts [data-act="${n}"]`, 'aria-checked');
    assert.equal(await checked(3), 'true');
    await page.click('.world-acts [data-act="1"]');
    await page.waitForSelector('#start-screen:not(.on-old-island) .world-place');
    assert.equal(await checked(1), 'true');
    await page.click('.world-acts [data-act="3"]');
    await page.waitForSelector('#start-screen.on-old-island');
    for (const b of await page.locator('.world-acts button').all()) assert.ok(await inView(page, '.world-acts') && (await b.boundingBox()).width >= 44);
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}
