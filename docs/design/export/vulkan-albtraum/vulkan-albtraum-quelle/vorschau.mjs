// Prüfbild wie im Spiel gesehen: Szene + Figuren (Standbild, Feuer zeigt auf Wunsch) + Türme/Gegner-Platzhalter. node vorschau.mjs <ordner export> <prefix> [tuerme] [feuer]
import fs from 'node:fs'; import { createRequire } from 'node:module';
import { blockedSet, pathSet, lavaSet } from '../../vulkan/vulkan-quelle/boden.mjs';
const require = createRequire(new URL('../../../../../package.json', import.meta.url).pathname); const { chromium } = require('playwright');
const [dir, prefix, tw, feuer] = process.argv.slice(2);
const M = JSON.parse(fs.readFileSync(`${dir}/vulkan-albtraum-motion.json`, 'utf8'));
let body = fs.readFileSync(`${dir}/vulkan-albtraum-scene.svg`, 'utf8').replace(/ width="\d+" height="\d+"/, '');
const skip = feuer ? [] : ['feuerstoss', 'puff', 'funke'];
const figs = M.positionen.filter((a) => !skip.includes(a.klasse)).map((a) => { const s = (a.scale || 1) * 140; const src = fs.readFileSync(`${dir}/vulkan-albtraum-figures/${a.figur}.svg`, 'utf8').replace(/ width="\d+" height="\d+"/, ` width="${s}" height="${s}" x="${a.x - s / 2}" y="${a.y - s / 2}"`); return src.replace('<svg ', `<svg overflow="visible" ${a.rot ? `style="transform-origin:${a.x}px ${a.y}px;transform:rotate(${a.rot}deg)" ` : ''}`); }).join('\n');
let over = '';
if (tw) {
  const P = pathSet(), B = blockedSet(), L = lavaSet();
  for (let c = 0; c < 20; c++) for (let r = 0; r < 14; r++) {
    const k = c + ',' + r; const x = 50 + 40 * c, y = 50 + 40 * r;
    if (P.has(k)) { if (!(c === 13 && r === 11) && (c + r) % 3 === 0) over += `<circle cx="${x + 20}" cy="${y + 20}" r="8" fill="#5fbf3a" stroke="#222" stroke-width="2.4"/>`; continue; }
    if (B.has(k) || L.has(k) || (c === 0 && r === 9)) continue;
    let adj = false; for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) if (P.has((c + dx) + ',' + (r + dy))) adj = true;
    if (adj && (c + r) % 2 === 0) over += `<rect x="${x + 6}" y="${y + 6}" width="28" height="28" rx="5" fill="#d8c08a" stroke="#222" stroke-width="2.6"/><circle cx="${x + 20}" cy="${y + 20}" r="46" fill="none" stroke="#fff" stroke-width="1" opacity="0"/>`;
  }
  over += `<circle cx="390" cy="190" r="60" fill="rgba(255,255,255,.08)" stroke="#fff" stroke-width="2" opacity=".7"/>`;
}
const sizes = { 1280: [1056, -78, 1280], 1920: [1173.3, -136.7, 1920], 2560: [1173.3, -136.7, 2560], 844: [1428, -264, 844] };
const b = await chromium.launch();
for (const k of (process.env.SIZES || '1280,1920,2560,844').split(',')) {
  const [vw, vx, pw] = sizes[k]; const sc = pw / vw, h = Math.round(660 * sc);
  const svg = body.replace('</svg>', figs + over + '</svg>').replace(/viewBox="[^"]*"/, `viewBox="${vx} 0 ${vw} 660" width="${pw}" height="${h}"`);
  const p = await b.newPage({ viewport: { width: pw, height: h } }); await p.setContent(`<body style="margin:0">${svg}</body>`); await p.screenshot({ path: `${prefix}-${k}.jpg`, type: 'jpeg', quality: 82 }); await p.close();
}
await b.close();
