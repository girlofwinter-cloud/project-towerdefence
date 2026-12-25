// Lage der Knopfleisten im echten Spiel (nur lesen).
import fs from 'fs'; import http from 'http'; import path from 'path';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt';
const T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.json': 'application/json' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(u)] || 'application/octet-stream' }); r.end(b); } }); }).listen(8140);
const b = await chromium.launch();
for (const [w, h] of [[1280, 800], [844, 390]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 900 });
  await p.goto('http://localhost:8140/test.html'); await p.waitForTimeout(800);
  const r = await p.evaluate(() => [...document.querySelectorAll('#hud-bar,.top-buttons,#abilities,canvas#game,#menu-maps')].map((e) => { e.hidden = false; const q = e.getBoundingClientRect(); return [e.id || e.className, Math.round(q.x), Math.round(q.y), Math.round(q.width), Math.round(q.height)]; }));
  await p.screenshot({ path: new URL(`../tmp/hud-${w}.png`, import.meta.url).pathname });
  console.log(w, JSON.stringify(r)); await p.close();
}
await b.close(); srv.close();
