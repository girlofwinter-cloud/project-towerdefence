// Naeherung der Zeichenflaeche zum Ansehen: Holes einsetzen, Assets durch lokale Dateien ersetzen
import fs from 'fs';
const D = new URL('../', import.meta.url).pathname;
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
let h = fs.readFileSync(D + 'flaeche/project/Szene.dc.html', 'utf8');
const style = h.match(/<style>([\s\S]*?)<\/style>/)[1];
let body = h.split('</helmet>')[1].split('</x-dc>')[0];
const run = async (pour, out, wait) => {
  const v = { mirrorClass: pour < 0 ? 'ruhe' : 'bruch' };
  for (let i = 0; i < 2; i++) { const c = pour === i ? 0 : i ? 0.6 : 1; Object.assign(v, { ['wach' + i]: c >= 1, ['zu' + i]: c < 1, ['ready' + i]: c >= 1, ['pour' + i]: pour === i, ['tilt' + i]: pour === i, ['still' + i]: pour !== i, ['fill' + i]: `translate(0 ${(9 - 8 * c) * .9}) scale(${c > 0 ? (.45 + .55 * c) * .9 : 0})` }); for (let j = 0; j < 5; j++) { v['p' + i + j] = c >= (j + 1) / 5; v['q' + i + j] = !v['p' + i + j]; } }
  let b = body.replace(/<sc-if value="\{\{ (\w+) \}\}"[^>]*>([\s\S]*?)<\/sc-if>/g, (m, k, inner) => v[k] ? inner : '');
  b = b.replace(/\{\{ (\w+) \}\}/g, (m, k) => v[k] ?? '').replace(/\/_blob\/2f1d878a2161ce3a5042d8352b2ab5fd/g, 'file://' + D + 'hallen-v2-scene.svg');
  fs.writeFileSync(D + 'vorschau/sim.html', `<!doctype html><meta charset="utf-8"><style>${style}</style>${b}`);
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1580, height: 680 } });
  await p.goto('file://' + D + 'vorschau/sim.html'); await p.waitForTimeout(wait); await p.screenshot({ path: D + 'vorschau/' + out }); await br.close();
};
await run(-1, 'sim-ruhe.png', 1200); await run(0, 'sim-guss.png', 620); await run(1, 'sim-guss2.png', 850);
