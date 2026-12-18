// Rasterbild des Weges (Kachelfarben: Weg, Hindernis, Fahne).
// Aufruf: node tools/raster-weg.mjs <ziel.png|ziel.svg> <kachelpx> <kartenId | weg.json>
// weg.json (Konzepte ohne config.js-Eintrag, z. B. im Nachtlauf): { "waypoints": [[c,r],...], "extraPaths": [[[c,r],...]], "obstacles": [[c,r],...], "flagTiles": [[c,r],...] }
// Zweck: "Weg als Bild" für designer-Auftrag und Konzepte. Ziel .svg braucht keinen Browser (GitHub zeigt es an),
// Ziel .png braucht Playwright (vorhanden).
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { MAPS } from '../src/config.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [out, tileArg, src] = process.argv.slice(2);
const m = src.endsWith('.json') ? JSON.parse(readFileSync(src, 'utf8')) : MAPS[src];
if (!m) throw new Error(`Karte oder Datei nicht gefunden: ${src}`);
const T = +tileArg;
const lines = [m.waypoints, ...(m.extraPaths || [])];
const path = new Set(); const tag = new Map();
lines.forEach((wp, li) => { for (let i = 1; i < wp.length; i++) { let [a, b] = wp[i - 1], [c, d] = wp[i];
  const n = Math.max(Math.abs(c - a), Math.abs(d - b)); for (let k = 0; k <= n; k++) { const x = a + Math.sign(c - a) * k, y = b + Math.sign(d - b) * k; path.add(x + ',' + y); if (!tag.has(x + ',' + y)) tag.set(x + ',' + y, li); } } });
const obs = new Set((m.obstacles || []).map(o => o.join(','))); const flags = new Set((m.flagTiles || []).map(o => o.join(',')));
let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${20 * T + 30}" height="${14 * T + 30}" font-family="sans-serif" font-size="${T / 3}"><rect width="100%" height="100%" fill="#fff"/>`;
for (let y = 0; y < 14; y++) for (let x = 0; x < 20; x++) { const k = x + ',' + y; let f = '#e8d9a8';
  if (path.has(k)) f = tag.get(k) ? '#9aa7d8' : '#d8a07a'; if (obs.has(k)) f = '#6a8f4a'; if (flags.has(k)) f = '#e6a0b0';
  s += `<rect x="${15 + x * T}" y="${15 + y * T}" width="${T}" height="${T}" fill="${f}" stroke="#777"/>`; }
for (let x = 0; x < 20; x++) s += `<text x="${15 + x * T + T / 2}" y="11" text-anchor="middle">${x}</text>`;
for (let y = 0; y < 14; y++) s += `<text x="1" y="${15 + y * T + T / 2 + 4}">${y}</text>`;
s += `<text x="${15}" y="${14 * T + 27}">Hauptweg: orange · weitere Wege: blau · Hindernis: grün · Fahnenkachel: rosa</text></svg>`;

if (out.endsWith('.svg')) writeFileSync(out, s);
else {
  const { chromium } = createRequire(join(root, '/'))('playwright');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 20 * T + 30, height: 14 * T + 30 } });
  await p.setContent(s); await p.screenshot({ path: out }); await b.close();
}
