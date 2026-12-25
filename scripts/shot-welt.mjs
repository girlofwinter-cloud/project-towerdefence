// Screenshots der Weltkarte (Karte der Welten und Insel der Alten Welt) mit gesetztem Spielstand, ohne laufenden Server.
// node scripts/shot-welt.mjs <zielordner> [--offen=N] [--size=1600x950 ...]
// --offen=N: die ersten N Karten der Alten Welt sind geschafft (ohne: alle).
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { createServer } from './serve.mjs';
import { OLD_WORLD_ROUTE, PROGRESS_KEY, MAX_WAVES } from '../src/config.js';
import '../src/maps/index.js';
import { nightmareRoute } from '../src/progress.js';

const args = process.argv.slice(2);
const out = args.find((a) => !a.startsWith('--'));
if (!out) throw new Error('Aufruf: node scripts/shot-welt.mjs <zielordner> [--offen=N] [--size=BxH]');
const option = (name) => args.filter((a) => a.startsWith(`--${name}=`)).map((a) => a.split('=')[1]);
const done = Number(option('offen')[0] ?? OLD_WORLD_ROUTE.length);
const sizes = option('size').length ? option('size') : ['1600x950'];

const save = {
  tutorialDone: true,
  maps: Object.fromEntries(OLD_WORLD_ROUTE.slice(0, done).map((r) => [r.map, { bestWave: MAX_WAVES, stars: 1 }])),
  nightmare: { [nightmareRoute().at(-1).map]: { bestWave: MAX_WAVES, won: true } }, // Akt III offen
};

fs.mkdirSync(out, { recursive: true });
const server = createServer();
await new Promise((r) => server.listen(0, r));
const browser = await chromium.launch();
try {
  for (const size of sizes) {
    const [width, height] = size.split('x').map(Number);
    const page = await browser.newPage({ viewport: { width, height } });
    page.on('pageerror', (e) => console.error('Seitenfehler:', e.message));
    await page.addInitScript(([k, v]) => localStorage.setItem(k, v), [PROGRESS_KEY, JSON.stringify(save)]);
    await page.goto(`http://localhost:${server.address().port}/`);
    await page.waitForSelector('#start-screen:not([hidden])');
    await page.waitForTimeout(1500); // Erzähl-Tafeln und Einblendungen
    const skip = page.getByRole('button', { name: /Überspringen/ });
    for (let i = 0; i < 8 && await skip.isVisible(); i++) { await skip.click(); await page.waitForTimeout(500); }
    const shot = async (name) => {
      await page.waitForTimeout(1000);
      const file = path.join(out, `${name}-${size}.png`);
      await page.screenshot({ path: file });
      console.log(file, await page.$$eval('.world-place', (e) => e.map((x) => x.dataset.map).join(' ')));
    };
    await shot('welten');
    await page.getByText('Akt III', { exact: true }).first().click();
    await shot('alte-welt');
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
