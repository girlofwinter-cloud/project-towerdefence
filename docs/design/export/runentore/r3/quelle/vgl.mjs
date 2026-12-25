// orogas-vergleich.png: links Szene, rechts Original (beide 5-fach Spielmass = 2-fach groesser als bei 1280 mit Luft), unten 844x390 mit echter Knopfleiste. Port 8111.
import fs from 'fs'; import http from 'http'; import path from 'path';
import { chromium, shots, view } from './render.mjs';
import { compose, D } from './compose.mjs';
const REPO = '/private/tmp/claude-501/s/470520097575/scratchpad/wt/';
const svg = compose({ tor: 'laedt' });
// Ausschnitt in Spielkoordinaten und derselbe im Original (X = 783 + (820-u)*0.44, Y = 20 + (v-302)*0.44)
const c = [775, 0, 200, 112], o = [820 - (c[0] + c[2] - 783) / .44, 302 + (c[1] - 20) / .44, c[2] / .44, c[3] / .44];
await shots([{ svg, out: D + 'shots/v-neu.png', clip: c, scale: 4 }, { svg, out: D + 'shots/v-844.png', ...view(844, 390) }]);
const src = fs.readFileSync(REPO + 'assets/welten/alte-welt/insel-grund.svg', 'utf8');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
const T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html'; fs.readFile(path.join(REPO, u), (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': T[path.extname(u)] || 'application/octet-stream' }); r.end(d); } }); }).listen(8111);
const url = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
try {
  await p.goto('http://localhost:8111/test.html'); await p.waitForTimeout(1500);
  // Testfeld ausblenden, Leinwand durch die neue Szene ersetzen; die Knoepfe bleiben die echten
  await p.evaluate((u) => { for (const e of document.querySelectorAll('body *')) if (getComputedStyle(e).borderStyle === 'dashed') e.style.display = 'none';
    const cs = [...document.querySelectorAll('canvas')], cv = cs[0]; for (const k of cs) if (k.getBoundingClientRect().width > 300) k.style.visibility = 'hidden'; const i = new Image(); i.src = u; i.style.cssText = 'position:fixed;left:0;top:0;width:844px;height:390px'; cv.parentNode.insertBefore(i, cv); }, url(D + 'shots/v-844.png'));
  await p.waitForTimeout(300); await p.screenshot({ path: D + 'shots/v-844-hud.png' });
  const q = await b.newPage({ viewport: { width: 1699, height: 900 } });
  const orig = (st) => src.replace(/<svg([^>]*)>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o.join(' ')}" width="545" height="305" style="${st}">`);
  await q.setContent(`<body style="margin:0;padding:16px;width:1667px;background:#f4ecd8;font:600 18px system-ui;color:#2b1c12"><div style="display:flex;gap:16px"><div>Runentore (neu, gespiegelt)<br><img src="${url(D + 'shots/v-neu.png')}" width="545" height="305"></div><div>Original, zum Vergleich gespiegelt<br>${orig('transform:scaleX(-1)')}</div><div>Original wie auf der Weltkarte<br>${orig('')}</div></div><div style="margin-top:14px">844x390 mit den Knopfleisten des Spiels (2-fach)<br><img src="${url(D + 'shots/v-844-hud.png')}" width="1667" height="770"></div></body>`);
  await q.screenshot({ path: D + 'orogas-vergleich.png', fullPage: true });
} finally { await b.close(); srv.close(); }
