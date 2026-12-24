// Statische Szene: Himmel, Wolkenmeer, Gipfelterrasse, Weg, Bauten, Bergwand mit Torrahmen. Ohne Torfluegel/Riegel (Figuren).
import fs from 'fs';
import { C, S, smooth, blob, rng, rr, f1, NO, flat, poly } from './lib.mjs';
import { CL, band, distToPath, normals } from './weg.mjs';
import { tuft } from './teile.mjs';
import { bauten } from './bauten.mjs';
import { berg, rand } from './berg.mjs';
const I = C.ink, D = new URL('../', import.meta.url).pathname;
const s = new S(), r = rng(11);

// ---------- Himmel und Wolkenmeer ----------
s.rect(-340, -10, 1580, 680, 0, C.sky, NO);
for (const [x, y, rx, ry, c, o] of [[-250, 40, 190, 26, C.skyL, 1], [-160, 90, 130, 14, C.far, 1], [-290, 140, 120, 12, C.cloudD, .7]]) flat(s, blob(x, y, rx, ry, 11, 0.18, r), c, o);
const peak = (x, y, w, h, col, lit) => {
  s.path(`M${x - w} ${y}Q${x - w * 0.5} ${y - h * 0.5} ${x - w * 0.18} ${y - h * 0.86}Q${x} ${y - h * 1.04} ${x + w * 0.16} ${y - h * 0.82}Q${x + w * 0.52} ${y - h * 0.44} ${x + w} ${y}Z`, col, { sw: 2.2 });
  flat(s, `M${x - w * 0.02} ${y - h * 0.97}Q${x + w * 0.16} ${y - h * 0.82} ${x + w * 0.52} ${y - h * 0.44}L${x + w * 0.86} ${y - h * 0.08}Q${x + w * 0.3} ${y - h * 0.3} ${x + w * 0.2} ${y - h * 0.5}Q${x + w * 0.02} ${y - h * 0.6} ${x - w * 0.02} ${y - h * 0.97}Z`, lit);
};
peak(-290, 250, 80, 130, C.far, C.farL); peak(-205, 232, 62, 96, C.far, C.farL); peak(-300, 560, 74, 118, C.far, C.farL);
s.path('M-304 122H-276V126H-304Z', C.cloudL, { sw: 1.6 }); for (const x of [-301, -294, -287, -280]) s.path(`M${x} 122V108H${x + 3}V122Z`, C.cloudL, { sw: 1.4 }); s.path('M-307 108L-290 98L-273 108Z', C.cloudLL, { sw: 1.6 });
export const wolke = (s, x, y, k, a = C.cloud, b = C.cloudL, c = C.cloudLL) => {
  s.path(`M${x - 90 * k} ${y}Q${x - 96 * k} ${y - 20 * k} ${x - 64 * k} ${y - 22 * k}Q${x - 62 * k} ${y - 46 * k} ${x - 30 * k} ${y - 40 * k}Q${x - 12 * k} ${y - 64 * k} ${x + 20 * k} ${y - 46 * k}Q${x + 52 * k} ${y - 56 * k} ${x + 60 * k} ${y - 28 * k}Q${x + 94 * k} ${y - 28 * k} ${x + 90 * k} ${y}Q${x} ${y + 16 * k} ${x - 90 * k} ${y}Z`, a, { sw: 2.4 });
  flat(s, `M${x - 70 * k} ${y - 20 * k}Q${x - 62 * k} ${y - 42 * k} ${x - 30 * k} ${y - 37 * k}Q${x - 12 * k} ${y - 60 * k} ${x + 18 * k} ${y - 43 * k}Q${x + 48 * k} ${y - 52 * k} ${x + 56 * k} ${y - 28 * k}Q${x + 20 * k} ${y - 34 * k} ${x} ${y - 30 * k}Q${x - 30 * k} ${y - 18 * k} ${x - 70 * k} ${y - 20 * k}Z`, b);
  flat(s, `M${x - 24 * k} ${y - 42 * k}Q${x - 8 * k} ${y - 55 * k} ${x + 10 * k} ${y - 45 * k}Q${x - 6 * k} ${y - 46 * k} ${x - 24 * k} ${y - 42 * k}Z`, c);
};
for (const [x, y, k] of [[-270, 300, 1], [-180, 345, .7], [-300, 420, 1.2], [-215, 455, .9], [-310, 640, 1.5], [-160, 660, 1.3], [-40, 690, 1.1], [120, 696, .9], [-250, 200, .8]]) wolke(s, x, y, k);

// ---------- Gipfelterrasse ----------
const edge = [[-90, -40], [-106, 40], [-92, 110], [-128, 180], [-118, 250], [-150, 320], [-132, 390], [-146, 450], [-112, 510], [-120, 560], [-70, 612], [-20, 650], [60, 642], [150, 656], [260, 646], [380, 660], [520, 646], [660, 658], [780, 642], [900, 660], [1060, 648], [1270, 662], [1270, -40]];
s.path(smooth(edge.map(([x, y]) => [x - 6, y + 46])), C.rockD, { sw: 3.2 });
for (let i = 1; i < 11; i++) { const [x, y] = edge[i]; flat(s, blob(x + 2, y + 28, 10, 17, 7, .35, r), C.rock); s.line(`M${x - 3} ${y + 10}Q${x - 12} ${y + 26} ${x - 8} ${y + 42}`, C.rockDD, 3); }
for (let x = -20; x < 940; x += 54) { flat(s, blob(x + 24, 668, 18, 9, 7, .3, r), C.rock); s.line(`M${x} 662q6 6 3 16`, C.rockDD, 3); }
s.path(smooth(edge), C.ground, { sw: 3.4 });
s.line(smooth(edge.slice(0, 22), false), C.groundLL, 3.5, { op: 0.75 });
for (let i = 0; i < 74; i++) { const x = rr(r, -70, 930), y = rr(r, 20, 620); flat(s, blob(x, y, rr(r, 26, 66), rr(r, 14, 34), 10, 0.3, r), [C.groundL, C.groundD, C.groundL, C.groundD][i % 4], 0.45); }
for (let i = 0; i < 100; i++) {
  const x = rr(r, -84, 930), y = rr(r, 12, 626), w = rr(r, 15, 27), h = rr(r, 10, 17);
  const q = [[x - w, y - h + rr(r, -3, 3)], [x + w + rr(r, -4, 4), y - h + rr(r, -2, 4)], [x + w, y + h + rr(r, -3, 3)], [x - w + rr(r, -3, 5), y + h]];
  s.path(smooth(q.flatMap(([ax, ay], j) => { const [nx, ny] = q[(j + 1) % 4]; return [[ax, ay], [(ax + nx) / 2, (ay + ny) / 2]]; })), i % 3 ? C.groundL : C.groundD, { stroke: C.groundDD, sw: 1.3, op: 0.34 });
  if (i % 4 === 0) s.line(`M${f1(x - w + 6)} ${f1(y - h + 3)}Q${f1(x)} ${f1(y - h + 1)} ${f1(x + w - 8)} ${f1(y - h + 3)}`, C.groundLL, 1.6, { op: 0.6 });
}
for (let i = 0; i < 260; i++) {
  const x = rr(r, -100, 930), y = rr(r, 14, 632);
  if (distToPath(x, y) < 26) continue;
  const t = r();
  if (t < 0.36) tuft(s, x, y, r() < 0.5 ? C.mossD : C.moss, rr(r, 0.6, 0.95));
  else if (t < 0.5) { flat(s, blob(x, y, rr(r, 5, 11), rr(r, 3, 6), 8, 0.4, r), C.moss, 0.75); flat(s, blob(x - 2, y - 1, 3.5, 2.2, 6, .3, r), C.mossL, 0.8); }
  else if (t < 0.72) s.ell(x, y, rr(r, 2.2, 4), rr(r, 1.6, 2.8), C.rockLL, { stroke: C.rockDD, sw: 1.2 });
  else if (t < 0.8) { for (const [dx, dy] of [[0, 0], [5, 3], [-3, 4]]) { s.circ(x + dx, y + dy, 1.9, C.cream, NO); s.circ(x + dx, y + dy, 0.7, C.gold, NO); } }
  else s.circ(x, y, rr(r, 0.9, 1.8), C.cloudLL, { ...NO, op: 0.75 });
}
// Lichtfaecher aus dem Tor auf dem Boden
for (const [w, o] of [[1, .1], [.72, .11], [.45, .13]]) flat(s, smooth([[780, 318 - 112 * w], [650, 318 - 118 * w - 10], [480 + 190 * (1 - w), 318 - 50 * w], [430 + 220 * (1 - w), 318 + 12], [500 + 180 * (1 - w), 318 + 66 * w], [660, 318 + 124 * w], [780, 318 + 118 * w]]), C.glow, o);

// ---------- Weg ----------
s.path(band(25, 2.6, 1), C.shade, { ...NO, op: 0.3 });
s.path(band(21.5, 2.2, 2), I, NO);
s.path(band(18.8, 2.1, 2), C.pathEdge, NO);
s.path(band(15.6, 2.4, 4), C.pathEarth, NO);
s.path(band(9, 4, 7), C.pathMid, { ...NO, op: 0.85 });
{ const n = normals(CL);
  for (let i = 3; i < CL.length - 3; i += 5) { const [x, y] = CL[i]; const o = rr(r, -8, 8); s.path(blob(x + n[i][0] * o, y + n[i][1] * o, rr(r, 5, 8.5), rr(r, 4, 6.5), 6, 0.3, r), C.flag, { stroke: C.flagD, sw: 1.4, op: 0.95 }); }
  for (let i = 1; i < CL.length - 2; i += 2) { const [x, y] = CL[i]; const o = rr(r, -14, 14); s.circ(x + n[i][0] * o, y + n[i][1] * o, rr(r, 0.8, 1.9), r() < 0.5 ? C.pathEdge : C.cream, { ...NO, op: 0.8 }); }
  for (let i = 8; i < CL.length - 8; i += 13) { const [x, y] = CL[i]; const tx = n[i][1], ty = -n[i][0]; for (const side of [-1, 1]) s.ell(x + n[i][0] * side * 6 + tx * side * 4, y + n[i][1] * side * 6 + ty * side * 4, 2.6, 2.1, C.pathEdge, { ...NO, op: 0.55 }); }
}
for (let y = -8; y < 46; y += 11) { s.line(`M${133 + (y % 3)} ${y}Q150 ${y + 2.5} ${167 - (y % 2)} ${y}`, C.pathGroove, 2.6); s.line(`M135 ${y + 3}Q150 ${y + 5} 165 ${y + 3}`, C.cream, 1.6, { op: 0.8 }); }

rand(s, rng(41));
bauten(s, rng(5));
berg(s, rng(29));
const all = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${s}\n</svg>\n`;
fs.writeFileSync(D + 'orogas-klopft-scene.svg', all);
console.log('scene', all.length, 'Elemente', (all.match(/<(path|circle|ellipse|rect)/g) || []).length);
