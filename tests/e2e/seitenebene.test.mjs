// Browser-Test B-333: Die Bewegungsebene der Seitenzonen (#backdrop-motion) wird je Frame ganz geleert, auch unter dem
// Spiel-Canvas. Sonst summieren sich dort durchsichtige Figuren und bluten an der Canvas-Kante als Naht durch.
// Ausführen: npm run test:e2e   (braucht Playwright)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createServer } from '../../scripts/serve.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

let server, browser;
before(async () => {
  server = createServer();
  await new Promise((r) => server.listen(0, r));
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

test('B-333: Rest auf der Bewegungsebene unter dem Canvas verschwindet im nächsten Frame', async () => {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto(`http://localhost:${server.address().port}/?test`);
  await page.waitForFunction(() => window.__painted && window.__painted() === 'ready'
    && document.getElementById('backdrop-motion').width > 300);
  const left = await page.evaluate(async () => {
    const cv = document.getElementById('backdrop-motion'), c = cv.getContext('2d');
    const frame = () => new Promise((r) => requestAnimationFrame(r));
    const x = Math.round(cv.width / 2) - 50, y = Math.round(cv.height / 2) - 50;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = '#ff00ff';
    c.fillRect(x, y, 100, 100);
    for (let i = 0; i < 4; i++) await frame();
    const d = c.getImageData(x, y, 100, 100).data;
    let n = 0;
    for (let p = 0; p < d.length; p += 4) if (d[p] === 255 && d[p + 1] === 0 && d[p + 2] === 255 && d[p + 3] === 255) n++;
    return n;
  });
  assert.equal(left, 0, 'Markierung in der Mitte geleert');
  await page.close();
});
