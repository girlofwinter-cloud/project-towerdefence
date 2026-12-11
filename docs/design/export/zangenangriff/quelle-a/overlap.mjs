import fs from 'node:fs';
import { parseFigure } from '/Users/yuki/project-towerdefence/src/svg-figure.js';
const els = parseFigure(fs.readFileSync('a.svg', 'utf8')).all;
// Wegkacheln und Hindernisse/Fahnen aus der Konfiguration
const { MAPS } = await import('/Users/yuki/project-towerdefence/src/config.js');
const m = MAPS.fork; const P = new Set();
for (const w of [m.waypoints, ...m.extraPaths]) for (let i = 1; i < w.length; i++) { const [a, b] = w[i - 1], [c, d] = w[i]; for (let x = Math.min(a, c); x <= Math.max(a, c); x++) for (let y = Math.min(b, d); y <= Math.max(b, d); y++) P.add(x + ',' + y); }
const free = (c, r) => !P.has(c + ',' + r) && !m.obstacles.some(([a, b]) => a === c && b === r) && !m.flagTiles.some(([a, b]) => a === c && b === r);
const out = [];
els.forEach((el, i) => {
  if (!el.stroke || !/43,26,16|#2b1a10/i.test(el.stroke) && el.stroke !== '#2b1a10') return;
  const [x0, y0, x1, y1] = el.box; if (x1 - x0 > 600) return;
  // Kachelbereiche, die der Kasten deckt (nur freie Bauplätze), Überdeckung > 3 px
  const hits = [];
  for (let c = 0; c < 20; c++) for (let r = 0; r < 14; r++) { if (!free(c, r)) continue; const tx = 50 + 40 * c, ty = 50 + 40 * r; const ox = Math.min(x1, tx + 40) - Math.max(x0, tx), oy = Math.min(y1, ty + 40) - Math.max(y0, ty); if (ox > 3 && oy > 3) hits.push(c + ',' + r); }
  if (hits.length) out.push({ i, tag: el.tag, w: +(x1 - x0).toFixed(0), h: +(y1 - y0).toFixed(0), at: [x0 | 0, y0 | 0], hits: hits.slice(0, 4).join(' ') });
});
console.log(out.length); out.slice(0, 60).forEach((o) => console.log(JSON.stringify(o)));
