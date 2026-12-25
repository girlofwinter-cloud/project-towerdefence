import { A, pose } from './leben.mjs';
import { pruefe } from './hindernisse.mjs';
import { pathTiles, SPRING } from './geo.mjs';
const { seen } = pruefe(); const bad = {}, weg = {};
const frei = ['flattern', 'schwarm', 'wehtfort', 'aufflug-flug'];
for (const a of A) { if (frei.includes(a.art) || a.luft) continue; for (let t = 0; t < 90; t += 1) { const q = pose(a, t); if (q.al < .05) continue; const c = Math.floor((q.x - 50) / 40), r = Math.floor((q.y - 1 - 50) / 40); if (c < 0 || c > 19 || r < 0 || r > 13) continue; const k = c + ',' + r; if (pathTiles.has(k)) weg[a.fig + ' ' + k] = 1; else if (!seen.has(k) && !SPRING.includes(k)) bad[a.fig + ' ' + k] = 1; } }
console.log('auf Weg', Object.keys(weg), '\nauf Bauplatz', Object.keys(bad));
