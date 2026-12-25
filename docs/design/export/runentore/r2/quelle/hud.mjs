// Echtes Spiel bei 844x390 oeffnen (nur lesen), Knopfleisten ausmessen. Port 8111.
import fs from 'fs'; import http from 'http'; import path from 'path';
import { chromium } from './render.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/';
const T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html'; fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(u)] || 'application/octet-stream' }); r.end(b); } }); }).listen(8111);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
try {
  await p.goto('http://localhost:8111/test.html'); await p.waitForTimeout(1500);
  await p.screenshot({ path: '../shots/hud-a.png' });
  console.log((await p.locator('button:visible').allInnerTexts()).slice(0, 40).join(' | '));
} finally { await b.close(); srv.close(); }
