import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createServer } from '../../scripts/serve.mjs';
import { ENEMY_TYPES, PROGRESS_KEY, enemyCatalog } from '../../src/config.js';
import { ENEMY_TEXTS, ENEMY_BOOK_TIPS } from '../../src/texts.js';
import { enterGame } from './tile.mjs';

for (const viewport of [{ width: 1280, height: 800 }, { width: 667, height: 375 }]) {
  test(`Gegnerbuch in beiden Akten und ohne abgeschnittene Texte bei ${viewport.width}×${viewport.height}`, async t => {
    const server = createServer();
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    t.after(() => server.close());
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport });
    const types = Object.keys(enemyCatalog()); // Typen und Aussehen (Akt III)
    await page.addInitScript(([key, enemies]) => localStorage.setItem(key, JSON.stringify({ maps: {}, actTwoSeen: true, encounteredEnemies: enemies })), [PROGRESS_KEY, types]);
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    await page.waitForSelector('#worlds-view:not([hidden])');
    for (const act of [1, 2]) {
      if (act === 2) await page.locator(`.world-acts [data-act="${act}"]`).click();
      assert.equal(await page.locator(`.world-acts [data-act="${act}"]`).getAttribute('aria-checked'), 'true');
      const trigger = page.locator('#enemy-book-open');
      await trigger.click();
      const dialog = page.locator('#enemy-book');
      assert.equal(await dialog.evaluate(el => el.open), true);
      if (act === 2) {
        assert.equal(await dialog.locator('.eb-next').isDisabled(), true, 'zuletzt geöffnete Seite bleibt erhalten');
        while (await dialog.locator('.eb-prev').isEnabled()) await dialog.locator('.eb-prev').click();
      }
      assert.equal(await dialog.locator('.eb-prev').isDisabled(), true);
      for (let i = 0; i < types.length; i++) {
        if (i && i % 9 === 0) await dialog.locator('.eb-next').click();
        await dialog.locator('.eb-tiles button').nth(i % 9).click();
        const type = types[i];
        assert.equal(await dialog.locator('.eb-entry h3').textContent(), enemyCatalog()[type].name);
        assert.equal(await dialog.locator('.eb-advice p').textContent(), ENEMY_BOOK_TIPS[type] ?? ENEMY_TEXTS[type] ?? 'Beobachtet, welche Türme ihn treffen. Baut diese an einer Biegung aus.');
        const issues = await dialog.evaluate(el => {
          const box = el.getBoundingClientRect();
          const nodes = [...el.querySelectorAll('.eb-entry h3, .eb-weak, .eb-advice, .eb-advice p, .eb-pages, .eb-close')];
          return nodes.filter(n => { const r = n.getBoundingClientRect(); return r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1 || n.scrollHeight > n.clientHeight + 1 || n.scrollWidth > n.clientWidth + 1; }).map(n => n.className || n.tagName);
        });
        assert.deepEqual(issues, [], `${type}: Inhalt abgeschnitten`);
        const separated = await dialog.evaluate(el => el.querySelector('.eb-weak').getBoundingClientRect().bottom <= el.querySelector('.eb-advice').getBoundingClientRect().top + 1);
        assert.equal(separated, true, `${type}: Schwäche und Rat überlappen`);
      }
      assert.equal(await dialog.locator('.eb-next').isDisabled(), true);
      await page.keyboard.press('Escape');
      assert.equal(await trigger.evaluate(el => document.activeElement === el), true);
    }
  });
}

test('Unbekannte Gegner bleiben Schattenrisse ohne Namen oder Schwächen', async t => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.waitForSelector('#worlds-view:not([hidden])');
  await page.locator('#enemy-book-open').click();
  const dialog = page.locator('#enemy-book');
  assert.equal(await dialog.locator('.eb-tiles button').first().getAttribute('aria-label'), 'Unbekannter Gegner');
  assert.equal(await dialog.locator('.eb-entry h3').textContent(), 'Unbekannt');
  assert.equal(await dialog.locator('.eb-weak').textContent(), 'Noch nicht begegnet');
  const content = await dialog.innerText();
  for (const { name } of Object.values(enemyCatalog())) assert.equal(content.includes(name), false, name);
});

test('Erster Gegner ohne Alva bleibt nach dem Laden im Buch', async t => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 667, height: 375 } });
  await page.addInitScript(key => {
    localStorage.setItem('td-alva', '0');
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify({ maps: {}, tutorialDone: true, actTwoSeen: true }));
    }
  }, PROGRESS_KEY);
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await enterGame(page, 'meadow');
  await page.locator('#start-wave').click();
  await page.waitForFunction(key => JSON.parse(localStorage.getItem(key))?.encounteredEnemies?.includes('grunt'), PROGRESS_KEY);

  await page.locator('#menu-maps').click();
  await page.locator('.start-back').waitFor();
  await page.locator('.world-acts [data-act="2"]').click();
  assert.equal(await page.locator('.world-acts [data-act="2"]').getAttribute('aria-checked'), 'true');
  await page.locator('#enemy-book-open').click();
  const goblin = page.locator('#enemy-book .eb-tiles').getByRole('button', { name: 'Goblin', exact: true });
  assert.equal(await goblin.count(), 1);
  await page.reload();
  await page.locator('#enemy-book-open').click();
  assert.equal(await goblin.count(), 1);
});
