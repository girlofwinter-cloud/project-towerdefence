import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createServer } from '../../scripts/serve.mjs';

test('Entwurfsbuch zeigt die gewählte Szene und verlinkt ihre Einzelansicht', async t => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const browser = await chromium.launch();
  t.after(() => browser.close());
  for (const [width, height] of [[1280, 800], [844, 390]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(`http://127.0.0.1:${server.address().port}/docs/design/prototypen/index.html`);
    for (const name of ['Eiswelt', 'Wiese']) {
      const link = page.getByRole('link', { name, exact: true });
      await link.focus();
      await page.keyboard.press('Enter');
      const url = await link.evaluate(a => a.href);
      const frame = page.frame({ name: 'vorschau' });
      await frame.waitForURL(url);
      await frame.locator(':root:is(svg)').waitFor();
      assert.equal(await page.locator('#open').evaluate(a => a.href), url);
      assert.equal(await page.locator('[aria-current]').textContent(), name);
      assert.ok(await frame.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      assert.ok(await page.evaluate(() => document.body.scrollHeight <= innerHeight));
    }
    await page.close();
  }
});
