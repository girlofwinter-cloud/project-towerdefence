// Prüfbild der Lava-Fließbewegung zu einem Zeitpunkt t: node anim-vorschau.mjs <export-ordner> <png> t x y w h scale
import fs from 'node:fs'; import { createRequire } from 'node:module';
const require = createRequire(new URL('../../../../../package.json', import.meta.url).pathname); const { chromium } = require('playwright');
const [dir, png, ts, x, y, w, h, sc] = process.argv.slice(2); const t = +ts;
const M = JSON.parse(fs.readFileSync(`${dir}/vulkan-albtraum-motion.json`, 'utf8')); const G = M.effekte.lavaGlint;
let body = fs.readFileSync(`${dir}/vulkan-albtraum-scene.svg`, 'utf8').replace(/ width="\d+" height="\d+"/, '');
const figs = M.positionen.filter((a) => !['feuerstoss', 'puff', 'funke', 'ringe'].includes(a.klasse)).map((a) => { const s = (a.scale || 1) * 140; const src = fs.readFileSync(`${dir}/vulkan-albtraum-figures/${a.figur}.svg`, 'utf8').replace(/ width="\d+" height="\d+"/, ` width="${s}" height="${s}" x="${a.x - s / 2}" y="${a.y - s / 2}"`); return src.replace('<svg ', `<svg overflow="visible" ${a.rot ? `style="transform-origin:${a.x}px ${a.y}px;transform:rotate(${a.rot}deg)" ` : ''}`); }).join('\n');
let o = '';
const pd = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join('');
for (const s of G.straehnen) { const per = s.strich[0] + s.strich[1]; const off = -((t * s.tempo_px_s) % per); o += `<path d="${pd(s.punkte)}" fill="none" stroke="${s.farbe}" stroke-width="${s.breite}" stroke-linecap="round" stroke-dasharray="${s.strich.join(' ')}" stroke-dashoffset="${off}" opacity="${s.deckkraft}"/>`; }
for (const b of G.lavaBaender) {
  const P = b.punkte, S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const L = S[S.length - 1];
  for (let k = 0; k * b.abstand_px < L + b.laenge_px; k++) {
    const head = (t * b.tempo_px_s + k * b.abstand_px) % (L + b.laenge_px), tail = head - b.laenge_px; const seg = [];
    for (let i = 0; i < P.length; i++) if (S[i] >= tail && S[i] <= head) seg.push(P[i]);
    if (seg.length > 1) o += `<path d="${pd(seg)}" fill="none" stroke="${b.farbe}" stroke-width="${b.breite_px}" stroke-linecap="round" opacity="${b.deckkraft}"/>`;
  }
}
for (const a of M.positionen.filter((a) => a.klasse === 'ringe')) { const u = ((t + a.phase_s) % 3) / 3; o += `<ellipse cx="${a.x}" cy="${a.y}" rx="${14 * (0.3 + 2.1 * u)}" ry="${6 * (0.3 + 2.1 * u)}" fill="none" stroke="#ffe58a" stroke-width="1.6" opacity="${0.9 * (1 - u)}"/>`; }
body = body.replace('</svg>', figs + o + fs.readFileSync(`${dir}/vulkan-albtraum-bruecke.svg`, 'utf8').replace(/^<svg[^>]*>/, '').replace('</svg>', '') + '</svg>').replace(/viewBox="[^"]*"/, `viewBox="${x} ${y} ${w} ${h}" width="${w * sc}" height="${h * sc}"`);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: Math.round(w * sc), height: Math.round(h * sc) } });
await p.setContent(`<body style="margin:0">${body}</body>`); await p.screenshot({ path: png }); await b.close();
