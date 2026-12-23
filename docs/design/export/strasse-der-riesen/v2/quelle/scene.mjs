// Straße der Riesen V2 "Die Nacht nach Brontars Sturz / Gewitterabend": Generator der Szene-SVG
import fs from 'fs';
import { C, S, rng, rr, f1, smooth, blob, tc } from './lib.mjs';
import { weg, distToWeg } from './weg.mjs';
import * as O from './objekte.mjs';
const D = new URL('../', import.meta.url).pathname;
const s = new S(); const R = rng(5);
const free = { stroke: null, nostroke: true };
// ---------- Boden: Olivgrün, links golden (Abendsonne), rechts Regenschatten ----------
s.rect(-700, -320, 2300, 1320, 0, C.moos, free);
const patch = (x, y, rx, ry, col, op) => s.path(blob(x, y, rx, ry, 11, 0.28, R), col, { ...free, op });
for (const [x, y, rx, ry] of [[-220, 140, 260, 180], [-100, 430, 210, 150], [110, 40, 200, 110], [230, 450, 130, 90]]) { patch(x, y, rx, ry, C.moosL, 0.8); patch(x - 20, y - 15, rx * 0.6, ry * 0.6, C.gold, 0.26); }
for (const [x, y, rx, ry] of [[470, 130, 170, 100], [330, 560, 200, 80], [620, 430, 150, 110], [760, 200, 120, 90], [590, 60, 150, 70]]) patch(x, y, rx, ry, C.moosL, 0.55);
for (const [x, y, rx, ry] of [[900, 90, 260, 170], [1080, 420, 240, 200], [780, 590, 200, 100], [1000, 620, 260, 90]]) { patch(x, y, rx, ry, C.moosD, 0.8); patch(x + 30, y - 10, rx * 0.65, ry * 0.65, C.moosDD, 0.6); }
for (let i = 0; i < 70; i++) patch(rr(R, -340, 1240), rr(R, -10, 670), rr(R, 14, 46), rr(R, 9, 24), R() < 0.5 ? C.moosLL : C.moosD, 0.28);
// Halme, Blumen, Steinchen
for (let i = 0; i < 560; i++) { const x = rr(R, -340, 1240), y = rr(R, -5, 670); if (distToWeg(x, y) < 26) continue;
  const c = x < 420 && R() < 0.6 ? C.goldL : (R() < 0.5 ? C.moosLL : '#566a30');
  s.line(`M${f1(x - 4)} ${f1(y - 5)}Q${f1(x - 1)} ${f1(y - 2)} ${f1(x - 1)} ${f1(y + 2)}M${f1(x + 2)} ${f1(y - 7)}L${f1(x + 1)} ${f1(y + 2)}M${f1(x + 7)} ${f1(y - 4)}Q${f1(x + 3)} ${f1(y - 1)} ${f1(x + 3)} ${f1(y + 2)}`, c, 1.5, { op: 0.85 }); }
for (let i = 0; i < 90; i++) { const x = rr(R, -340, 1240), y = rr(R, -5, 670); if (distToWeg(x, y) < 28) continue; const col = [C.flower, C.flower2, C.flower3, C.marbL][Math.floor(R() * 4)];
  for (let k = 0; k < 4; k++) s.circ(x + rr(R, -9, 9), y + rr(R, -6, 6), rr(R, 1.4, 2.3), col); }
// alte Riesenmosaike im Gras (zerbrochener Boden aus der Riesenzeit), flach
const mosaik = (cx, cy, r0, seed) => { const q = rng(seed);
  for (let ring = 0; ring < 3; ring++) { const rad = r0 - ring * 12; const n = Math.round(rad / 4.4);
    for (let k = 0; k < n; k++) { if (q() < 0.32) continue; const a0 = k / n * 6.283 + 0.03, a1 = (k + 0.86) / n * 6.283;
      const p = (a, d) => `${f1(cx + Math.cos(a) * d)} ${f1(cy + Math.sin(a) * d * 0.7)}`;
      const col = ring === 1 ? [C.blue, '#6b9ab8'][k % 2] : [C.marb, C.marbM][k % 2];
      if (distToWeg(cx + Math.cos(a0) * rad, cy + Math.sin(a0) * rad * 0.7) < 24) continue;
      s.path(`M${p(a0, rad)}L${p(a1, rad)}L${p(a1, rad - 9)}L${p(a0, rad - 9)}Z`, col, { stroke: C.groove, sw: 1, op: 0.7 }); } } };
mosaik(590, 190, 52, 3); mosaik(270, 215, 44, 8); mosaik(350, 500, 40, 12); mosaik(-190, 330, 62, 19); mosaik(975, 370, 58, 23);
weg(s);
// Pfützen mit Regenbogenschimmer (nach dem Gewitter)
export const PUDDLES = [[252, 252, 17, 7], [476, 488, 20, 8], [610, 372, 15, 6], [352, 90, 16, 7], [712, 250, 18, 7], [96, 520, 22, 9], [940, 176, 30, 11], [-150, 560, 34, 12]];
for (const [x, y, rx, ry] of PUDDLES) { const q = rng(x + 999);
  s.path(blob(x, y, rx + 3, ry + 2.4, 9, 0.2, q), C.moosDD, { ...free, op: 0.8 });
  s.path(blob(x, y, rx, ry, 9, 0.18, rng(x)), C.waterD, { sw: 1.6 });
  s.ell(x - rx * 0.15, y - 1, rx * 0.66, ry * 0.55, C.sky, { op: 0.85 });
  ['#e86a5a', '#f6c54a', '#8fd07a', '#6fb6e0', '#b09ae0'].forEach((c, k) => s.line(`M${f1(x - rx * 0.55 + k * 1.6)} ${f1(y + ry * 0.2 + k * 0.9)}Q${f1(x)} ${f1(y - ry * 0.75 + k * 1.3)} ${f1(x + rx * 0.55 - k * 1.6)} ${f1(y + ry * 0.2 + k * 0.9)}`, c, 1.1, { op: 0.8 })); }
O.rand(s);
O.hain(s);
O.saeule(s);
O.zypressen(s, [[670, 88, 1], [710, 92, 0.86]]);
O.zypressen(s, [[830, 86, 0.95], [828, 128, 1.08]]);
O.kopf(s);
O.fussOben(s);
O.fussUnten(s);
O.schild(s);
O.blitz(s);
O.lager(s);
O.hand(s);
O.oliven(s, [[270, 562, 1], [312, 560, 0.9]]);
// Lichtbahnen der tiefen Sonne von links oben, Wolkenschatten abziehend rechts oben (flach, keine Vignette)
for (const [x, w, o] of [[-320, 60, 0.09], [-190, 34, 0.11], [-60, 80, 0.07], [150, 40, 0.08], [260, 90, 0.05]]) s.path(`M${x} -20L${x + w} -20L${x + w + 440} 690L${x + 440 - w * 0.6} 690Z`, C.light, { ...free, op: o });
for (const [x, y, rx, ry] of [[1060, 30, 230, 90], [1180, 130, 150, 80], [900, -20, 140, 50]]) s.path(blob(x, y, rx, ry, 12, 0.25, rng(x)), C.storm, { ...free, op: 0.17 });
fs.writeFileSync(D + 'strasse-der-riesen-scene.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${s}\n</svg>\n`);
console.log('Elemente', s.o.length);
