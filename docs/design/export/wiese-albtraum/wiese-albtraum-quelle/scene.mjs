// Wiese Albtraum "Der Fluch von Lindenbach": Szene bauen. Aufruf: node scene.mjs <szene.svg> <anims.json>
import fs from 'node:fs';
import { Scene } from './lib.mjs';
import { ground, wasser, buildPath } from './boden.mjs';
import * as O from './objekte.mjs';
import * as R from './rand.mjs';
import { C, INK, LIGHT, P, rng, anim, f } from './lib.mjs';
import { augen, busch, pilzGruppe, moosFaden, insel } from './nacht.mjs';
import { nachtFarben } from './grade.mjs';
import { RIVER, LAKE, blockedSet } from './boden.mjs';

// Holzbrücke bei Kachel [1,2] (Mitte 110,150): morsch, bemoost, eine Planke fehlt, am Geländer hängen Moosfäden
function bruecke(S) {
  const x0 = 82, x1 = 138, y0 = 127, y1 = 173;
  S.ell(110, 176, 34, 4, C.shade);
  [[x0 - 2, y0 - 2], [x1 + 2, y0 - 2], [x0 - 2, y1 + 2], [x1 + 2, y1 + 2]].forEach(([x, y]) => S.ell(x, y, 6, 4.4, C.stone, { stroke: INK, sw: 1.8 }));
  P(`M${x0} ${y0 + 2} Q110 ${y0 - 2} ${x1} ${y0 + 2} L${x1} ${y1 - 2} Q110 ${y1 + 2} ${x0} ${y1 - 2} Z`, S, C.plank, { sw: 2.6 });
  for (let x = x0 + 8; x < x1 - 4; x += 8) P(`M${x} ${y0 + 3} V${y1 - 3}`, S, null, { stroke: C.woodD, sw: 1.3, op: 0.9 });
  S.rect(x0 + 29, y0 + 4, 7, 38, 0, '#161222', { op: 0.9 }); // fehlende Planke
  S.ell(x0 + 14, y1 - 7, 9, 3, C.mossD, { op: 0.85 }); S.ell(x1 - 12, y0 + 9, 8, 2.6, C.moss, { op: 0.7 });
  P(`M${x0 + 4} ${y0 + 4} V${y1 - 4}`, S, null, { stroke: C.woodL, sw: 2, op: 0.5 });
  for (const [y, k] of [[y0 - 1, 0], [y1 + 1, 1]]) {
    P(`M${x0 - 3} ${y} Q110 ${y - 3} ${x1 + 3} ${y}`, S, null, { stroke: INK, sw: 7.4 }); P(`M${x0 - 3} ${y} Q110 ${y - 3} ${x1 + 3} ${y}`, S, null, { stroke: C.woodL, sw: 4 });
    [x0 - 2, 96, 124, x1 + 2].forEach((x, i) => { const lean = (i + k) % 3 === 0 ? 2 : 0; P(`M${x} ${y + 3} L${x + lean} ${y - 7}`, S, null, { stroke: INK, sw: 6 }); P(`M${x} ${y + 3} L${x + lean} ${y - 7}`, S, null, { stroke: C.woodD, sw: 3 }); S.circ(x + lean, y - 7, 2.4, C.woodL, { stroke: INK, sw: 1.2 }); });
  }
  moosFaden(S, 100, y1 + 2, 3, 12); moosFaden(S, 122, y1 + 2, 2, 9);
  insel(S, 110, 150, 18, LIGHT.shroom, 0.5);
}
export function build() {
  const S = new Scene(); S.anims = [];
  ground(S); R.randGrund(S); wasser(S);
  const cl = buildPath(S);
  R.randBlumen(S, cl); R.eingang(S); R.steg(S);
  // Büsche mit Augen an den blinzelnden Stellen (die Augen selbst sind animierte Figuren)
  [[-236, 346], [-120, 604], [1134, 336], [484, 650], [-300, 410]].forEach(([x, y]) => busch(S, x, y, 0.9, false));
  R.randBaeume(S, cl);
  bruecke(S);
  R.dorf(S);
  O.muehle(S); O.findling(S); O.linde(S); O.bienenstand(S); O.kirsche(S); O.koppel(S); O.lindentor(S);
  bewegung(S);
  return S;
}
function bewegung(S) {
  const r = rng(505);
  anim(S, 'muehlrad-kaputt', 118, 97, 'spin', { periode_s: 40, scale: 0.88 });
  anim(S, 'schaukel-alt', 616, 52, 'swing', { phase_s: -0.8 });
  anim(S, 'fahne-zerfetzt', 833, 334, 'wave', { phase_s: -0.2, scale: 1.3 });
  // blinzelnde Augen: See, Koppel, Uferbusch, Rand
  [[142, 534, 1.4], [372, 561, 1.1], [351, 586, 0.9], [-236, 342, 1], [-120, 600, 1], [1134, 332, 1], [484, 646, 1], [-300, 406, 1]].forEach(([x, y, s], i) => anim(S, 'augenpaar', x, y, 'blink', { phase_s: -i * 1.7, scale: s * 0.9 }));
  // Krähen und Fledermäuse statt Schwalben und Schmetterlingen
  [[200, 16, -1], [640, 22, -4], [1000, 60, -7]].forEach(([x, y, ph]) => anim(S, 'kraehe', x, y, 'gull', { phase_s: ph, scale: 1.2 }));
  [[-60, 296, -1], [590, 96, -4], [905, 300, -2.5], [470, 14, -5.5], [-120, 520, -8], [740, 560, -3.4]].forEach(([x, y, ph]) => anim(S, 'fledermaus', x, y, 'gull', { phase_s: ph, scale: 1.6 }));
  // Geisterbienen am Stand, Irrlichter am Fluss, Geisterblätter vom toten Kirschbaum
  [[782, 300], [800, 292], [790, 310]].forEach(([x, y], i) => anim(S, 'biene-geist', x, y, 'summ', { phase_s: -i * 0.4 }));
  [[112, 20], [64, 246], [-90, 266], [250, 120]].forEach(([x, y], i) => anim(S, 'irrlicht', x, y, 'bob', { phase_s: -i * 0.9, scale: 1 }));
  [[540, 506], [560, 514], [572, 498], [534, 520], [552, 528], [566, 534]].forEach(([x, y], i) => anim(S, 'blatt-geist', x, y, 'blatt', { phase_s: -i * 1.1 }));
  [[-90, 330], [-50, 360], [-140, 420]].forEach(([x, y], i) => anim(S, 'blatt-geist', x, y, 'blatt', { phase_s: -i * 2 - 0.5 }));
  // Pilzschein (atmet): Pilzring am Eingang, Lindenmutter, Findling, Brunnen
  [[-112, 104, 1.4], [612, 134, 0.8], [330, 128, 0.7], [1012, 486, 1.2], [972, 342, 0.7], [-30, 130, 1]].forEach(([x, y, s], i) => anim(S, 'pilzschein', x, y, 'atem', { phase_s: -i * 0.7, periode_s: 2.6, scale: s }));
  // Nebelbänder: nur dünner Hauch im Außenrand und über Wasser (nie über Weg, Bauplätzen, Hindernissen); deckkraft = Faktor auf die Figur-Deckkraft (Figur 0.074 bzw. 0.027 je Schicht)
  [[-120, 270, 'nebel-band-duenn', 'drift2', 1.2, 1], [-260, 450, 'nebel-band', 'drift', 1.0, 0.4], [-100, 560, 'nebel-band-duenn', 'drift', 0.7, 1], [-200, 100, 'nebel-band-duenn', 'drift2', 1.0, 1], [180, 650, 'nebel-band-duenn', 'drift2', 1.0, 1], [700, 648, 'nebel-band-duenn', 'drift', 1.0, 1],
    [1120, 160, 'nebel-band', 'drift2', 0.9, 0.4], [1130, 480, 'nebel-band-duenn', 'drift', 1.0, 1], [600, 12, 'nebel-band-duenn', 'drift', 1.2, 1]]
    .forEach(([x, y, fig, k, s, d], i) => anim(S, fig, x, y, k, { phase_s: -i * 1.9, scale: s, deckkraft: d }));
  // Glitzer: Wasserglanz auf Fluss und See
  const riverPts = [[110, 20], [108, 90], [110, 200], [76, 220], [20, 238], [-60, 252], [-140, 262], [-230, 254], [-310, 248]];
  riverPts.forEach(([x, y], i) => anim(S, 'glitzer', x + (r() - 0.5) * 16, y + (r() - 0.5) * 8, 'glitzer', { phase_s: -r() * 3, scale: 0.8 + r() * 0.5 }));
  [[100, 520], [130, 512], [160, 540], [90, 540], [190, 526], [120, 548]].forEach(([x, y]) => anim(S, 'glitzer', x, y, 'glitzer', { phase_s: -r() * 3, scale: 0.9 + r() * 0.5 }));
  // Glühwürmchen und Sporen (steigen): im Rand und über Hindernis-Kacheln, nie als Flächenlicht
  const blk = blockedSet();
  for (let i = 0; i < 16; i++) { const x = 60 + r() * 780, y = 70 + r() * 540, c = Math.floor((x - 50) / 40), rw = Math.floor((y - 50) / 40); if (!blk.has(c + ',' + rw)) continue; anim(S, 'gluehwuermchen', x, y, 'ember', { phase_s: -r() * 4.5, periode_s: 4.5 }); }
  for (let i = 0; i < 18; i++) { const side = r(); const x = side < 0.5 ? -130 + r() * 170 : 860 + r() * 170, y = 40 + r() * 600; anim(S, 'gluehwuermchen', x, y, 'ember', { phase_s: -r() * 4.5, periode_s: 4.5 }); }
  for (let i = 0; i < 8; i++) anim(S, 'gluehwuermchen', 80 + r() * 760, 20 + r() * 20, 'ember', { phase_s: -r() * 4.5, periode_s: 4.5 });
}
if (process.argv[2]) {
  const S = build();
  const svg = nachtFarben(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">\n${S.out.join('\n')}\n</svg>\n`);
  fs.writeFileSync(process.argv[2], svg);
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(S.anims, null, 1));
  console.log('bytes', svg.length, 'anims', S.anims.length);
}
