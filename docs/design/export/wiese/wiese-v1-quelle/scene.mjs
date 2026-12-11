// Wiese neu V1: Szene bauen. Aufruf: node scene.mjs <szene.svg> <anims.json>
import fs from 'node:fs';
import { Scene } from './lib.mjs';
import { ground, wasser, buildPath } from './boden.mjs';
import * as O from './objekte.mjs';
import * as R from './rand.mjs';
import { C, INK, P } from './lib.mjs';
// Holzbrücke über den Fluss bei Kachel [1,2] (Mitte 110,150): gemalt, Planken quer zur Laufrichtung, Geländer, Steinfüße
function bruecke(S) {
  const x0 = 82, x1 = 138, y0 = 127, y1 = 173;
  S.ell(110, 176, 34, 4, C.shade);
  [[x0 - 2, y0 - 2], [x1 + 2, y0 - 2], [x0 - 2, y1 + 2], [x1 + 2, y1 + 2]].forEach(([x, y]) => S.ell(x, y, 6, 4.4, C.stone, { stroke: INK, sw: 1.8 }));
  P(`M${x0} ${y0 + 2} Q110 ${y0 - 2} ${x1} ${y0 + 2} L${x1} ${y1 - 2} Q110 ${y1 + 2} ${x0} ${y1 - 2} Z`, S, C.plank, { sw: 2.6 });
  for (let x = x0 + 8; x < x1 - 4; x += 8) P(`M${x} ${y0 + 3} V${y1 - 3}`, S, null, { stroke: C.woodD, sw: 1.3, op: 0.9 });
  P(`M${x0 + 4} ${y0 + 4} V${y1 - 4}`, S, null, { stroke: '#e0a868', sw: 2, op: 0.6 });
  for (const [y, k] of [[y0 - 1, 0], [y1 + 1, 1]]) {
    P(`M${x0 - 3} ${y} Q110 ${y - 3} ${x1 + 3} ${y}`, S, null, { stroke: INK, sw: 7.4 }); P(`M${x0 - 3} ${y} Q110 ${y - 3} ${x1 + 3} ${y}`, S, null, { stroke: C.woodL, sw: 4 });
    [x0 - 2, 96, 124, x1 + 2].forEach((x) => { P(`M${x} ${y + 3} V${y - 7}`, S, null, { stroke: INK, sw: 6 }); P(`M${x} ${y + 3} V${y - 7}`, S, null, { stroke: C.woodD, sw: 3 }); S.circ(x, y - 7, 2.4, C.woodL, { stroke: INK, sw: 1.2 }); });
  }
}
export function build() {
  const S = new Scene(); S.anims = [];
  ground(S); R.randGrund(S); wasser(S);
  const cl = buildPath(S);
  R.randBlumen(S, cl); R.eingang(S); R.steg(S);
  R.randBaeume(S, cl);
  bruecke(S);
  R.dorf(S);
  O.muehle(S); O.findling(S); O.linde(S); O.bienenstand(S); O.kirsche(S); O.koppel(S); O.lindentor(S);
  bewegung(S);
  return S;
}
if (process.argv[2]) {
  const S = build();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${S.out.join('\n')}\n</svg>\n`;
  fs.writeFileSync(process.argv[2], svg);
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(S.anims, null, 1));
  console.log('bytes', svg.length, 'anims', S.anims.length);
}

import { rng, anim } from './lib.mjs';
import { RIVER, LAKE, blockedSet } from './boden.mjs';
function bewegung(S) {
  const r = rng(404);
  anim(S, 'muehlrad', 118, 97, 'spin', { periode_s: 14, scale: 0.88 });
  anim(S, 'schaukel', 616, 51, 'swing', { phase_s: -0.8 });
  anim(S, 'fahne-linde', 833, 334, 'wave', { phase_s: -0.2, scale: 1.3 });
  [[168, 516, 0], [186, 528, -3], [150, 542, -6]].forEach(([x, y, ph], i) => anim(S, 'ente', x, y, 'drift', { phase_s: ph, scale: i === 2 ? 0.8 : 1 }));
  anim(S, 'ente', -210, 262, 'drift', { phase_s: -2 }); anim(S, 'ente', -184, 268, 'drift', { phase_s: -5, scale: 0.8 });
  [[-60, 296, 'rosa', -1], [590, 96, 'gelb', -4], [716, 112, 'rosa', -7], [905, 300, 'gelb', -2.5], [470, 14, 'rosa', -5.5], [-120, 520, 'gelb', -8], [740, 560, 'rosa', -3.4]].forEach(([x, y, c, ph]) => anim(S, 'schmetterling-' + c, x, y, 'gull', { phase_s: ph, scale: 0.7 }));
  [[782, 300], [800, 292], [790, 310]].forEach(([x, y], i) => anim(S, 'biene', x, y, 'summ', { phase_s: -i * 0.4 }));
  [[540, 506], [560, 514], [572, 498], [534, 520], [552, 528], [566, 534]].forEach(([x, y], i) => anim(S, 'blatt', x, y, 'blatt', { phase_s: -i * 1.1 }));
  [[-90, 330], [-50, 360], [-140, 420]].forEach(([x, y], i) => anim(S, 'blatt', x, y, 'blatt', { phase_s: -i * 2 - 0.5 }));
  [[112, 20], [64, 246], [-90, 266]].forEach(([x, y], i) => anim(S, 'libelle', x, y, 'summ', { phase_s: -i * 0.9, scale: 1 }));
  [[200, 16, -1], [640, 22, -4], [1000, 60, -7]].forEach(([x, y, ph]) => anim(S, 'moewe', x, y, 'gull', { phase_s: ph }));
  // Glitzer: Wasserglanz auf Fluss und See, Tau auf der Wiese (Deckkraft-Schimmer, keine Fläche)
  const riverPts = [[110, 20], [108, 90], [110, 200], [76, 220], [20, 238], [-60, 252], [-140, 262], [-230, 254], [-310, 248]];
  riverPts.forEach(([x, y], i) => anim(S, 'glitzer', x + (r() - 0.5) * 16, y + (r() - 0.5) * 8, 'glitzer', { phase_s: -r() * 3, scale: 0.8 + r() * 0.5 }));
  [[100, 520], [130, 512], [160, 540], [90, 540], [190, 526], [120, 548]].forEach(([x, y]) => anim(S, 'glitzer', x, y, 'glitzer', { phase_s: -r() * 3, scale: 0.9 + r() * 0.5 }));
  const blk = blockedSet();
  for (let i = 0; i < 26; i++) { const x = 60 + r() * 780, y = 56 + r() * 548, c = Math.floor((x - 50) / 40), rw = Math.floor((y - 50) / 40); if (blk.has(c + ',' + rw)) continue; anim(S, 'glitzer', x, y, 'glitzer', { phase_s: -r() * 3, scale: 0.5 + r() * 0.3, tau: true }); }
  for (let i = 0; i < 18; i++) { const side = r(); const x = side < 0.5 ? -130 + r() * 170 : 860 + r() * 170, y = 20 + r() * 630; anim(S, 'glitzer', x, y, 'glitzer', { phase_s: -r() * 3, scale: 0.6 + r() * 0.3, tau: true }); }
}
