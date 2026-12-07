import fs from 'node:fs';
import { Scene, C, INK, f, rng, girlande, prop, zaun, laterne } from './lib.mjs';
import { riesenLebkuchen, karussell, eisbahn, riesenBaum, kirche, riesenSchneemann, bigStall } from './big.mjs';
import { turmhaus, ground, groundDots, roads, drifts, xmasTree, gifts, snowman, gingerHouse, stall, gluehwein, house2, WALLS, ROOFS, hitsPath, PLAZA } from './parts.mjs';

const wallKeys = Object.keys(WALLS), roofKeys = Object.keys(ROOFS);
export function build() {
  const S = new Scene();
  const r = rng(21), rr = rng(77);
  ground(S, { seed: 3 });
  const M = (n) => (S.marks ??= []).push([n, S.out.length, S.out.join('').length]);
  M('ground');
  drifts(S, 41, 24); M('drifts');
  groundDots(S); M('dots');
  roads(S, { seed: 5, pools: [[30, 150, 52], [870, 150, 52], [30, 490, 52], [870, 490, 52], [430, 270, 64], [470, 390, 64]] });

  const items = []; const push = (y, fn) => items.push({ y, fn });
  const houses = [];
  const pick = (a) => a[Math.floor(rr() * a.length)];
  const H = (x, y, w, h, R, o = {}) => push(y, () => { const g = house2(S, { x, y, w, H: h, R, ...o, wall: WALLS[o.wall ?? pick(wallKeys)], roof: ROOFS[o.roof ?? pick(roofKeys)], lean: o.lean ?? (rr() - 0.5) * 8 }, r); houses.push({ x, y, w, ...g }); (globalThis.__hs ??= []).push([o.lod ? 1 : 0, S.out.length]); });
  const tree = (x, y, s = 0.85) => push(y, () => S.add(prop('tanne', x, y, s, { variant: 'schnee', mode: 'nacht' })));
  const lamp = (x, y) => push(y, () => { if (x < 50 || x > 850) { S.ell(x, y + 2, 30, 8.5, '#ffcf70', { op: 0.26 }); S.ell(x, y + 2, 18, 5.5, '#ffcf70', { op: 0.3 }); } laterne(S, x, y, 0.8); });
  const stl = (x, y, o) => push(y, () => stall(S, x, y, o));
  const SNOW = (x, y) => push(y, () => snowman(S, { px: [x, y] }));
  const GIFT = (x, y, v = 0) => push(y, () => gifts(S, { px: [x, y] }, v));
  const fence = (x0, x1, y) => { for (let x = x0; x <= x1; x += 40) push(y, () => S.add(zaun(x, y, 0.7))); };

  // ---- Marktstraße oben: Laternen und Stände, dahinter Häuser ----
  [100, 300, 500, 700].forEach((x) => lamp(x, 46));
  const SK = [{ stripes: [C.red, C.white], kind: 'plain' }, { stripes: [C.blue, C.white], kind: 'toys', body: '#7a5a3a' }, { stripes: ['#e8ac4a', '#fff0cf'], kind: 'ginger', body: '#a8703a' }, { stripes: [C.green, C.light], kind: 'plain' }, { stripes: ['#9a5a96', C.light], kind: 'wine', body: '#6a4a4a' }, { stripes: [C.rose, C.white], kind: 'toys' }];
  [160, 230, 360, 430, 560, 630, 765, 835].forEach((x, i) => stl(x, 46, SK[i % SK.length]));
  // ---- links ----
  H(-130, 116, 84, 36, 30, { wall: 'plum', roof: 'red', wreath: true, smoke: true, lit: 1 });
  H(-36, 114, 56, 28, 24, { wall: 'teal', roof: 'blue', lit: 1 });
  H(-140, 326, 116, 66, 50, { wall: 'mustard', roof: 'red', floors: 2, wreath: true, lit: 0.95 });
  H(-36, 382, 58, 32, 26, { wall: 'rose', roof: 'green', lit: 1, smoke: true });
  stl(-60, 266, SK[2]); SNOW(-4, 300);
  H(-132, 606, 88, 40, 34, { wall: 'teal', roof: 'blue', wreath: true, lit: 0.95 });
  H(-36, 600, 56, 28, 24, { wall: 'plum', roof: 'red', lit: 1 });
  GIFT(-170, 436, 1);
  tree(18, 336, 0.7); tree(26, 392, 0.55);
  // ---- rechts ----
  push(124, () => turmhaus(S, 962, 124));
  H(1062, 112, 62, 30, 26, { wall: 'rose', roof: 'green', lit: 1, smoke: true });
  H(958, 342, 120, 68, 52, { wall: 'plum', roof: 'blue', floors: 2, wreath: true, lit: 0.95, smoke: true });
  H(1058, 400, 62, 34, 28, { wall: 'mustard', roof: 'red', lit: 1 });
  H(960, 604, 86, 40, 34, { wall: 'green', roof: 'red', wreath: true, lit: 0.95 });
  H(1062, 598, 58, 30, 26, { wall: 'teal', roof: 'plum', lit: 1 });
  GIFT(1010, 440, 0);
  tree(884, 336, 0.7); tree(878, 392, 0.55);
  // Laternen an den Eingängen und Ausgängen (nördlich und südlich der Wegbänder)
  [116, 240, 456, 584].forEach((y) => { lamp(22, y); if (y !== 240) lamp(878, y); });
  // Ecken: Tannen
  [[40, 46, 0.62], [860, 46, 0.62], [40, 664, 0.7], [860, 664, 0.7]].forEach(([x, y, s]) => tree(x, y, s));
  // unten: Zuckerstangen-Zaun
  fence(60, 820, 640);
  // ---- weiter außen: Häuser in versetzten Reihen (einfacher gezeichnet), dazwischen Tannen ----
  const near = (x, y) => x > -205 && x < 1105 && y > 20 && y < 690;
  for (let row = 0, y = -80; y <= 770; y += 70, row++) {
    for (let x = -380 + (row % 2) * 60; x <= 1290; x += 120) {
      const gx = x + (rr() - 0.5) * 18, gy = y + (rr() - 0.5) * 10;
      if (near(gx, gy)) continue;
      const w = 66 + Math.round(rr() * 22), h = 30 + Math.round(rr() * 12), R = 28 + Math.round(rr() * 10);
      if (hitsPath(gx - w / 2 - 8, gy - h - R - 8, gx + w / 2 + 8, gy + 4, 6)) continue;
      const lod = gx < -240 || gx > 1140 || gy < -40 || gy > 740;
      if (rr() < 0.16) { tree(gx, gy, 0.8 + rr() * 0.3); continue; }
      if (rr() < 0.5) continue;
      H(gx, gy, w, h, R, { lod, lit: 0.85, door: !lod && rr() < 0.7, wreath: !lod && rr() < 0.4, smoke: !lod && rr() < 0.12 });
    }
  }
  M('roads'); items.sort((a, b) => a.y - b.y).forEach((it) => it.fn()); M('items');

  // ---- Lichterketten: Laternen oben, Dachkanten großer Häuser, Zaun unten ----
  [100, 300, 500, 700].forEach((x, i, a) => { if (i + 1 < a.length) girlande(S, [[x, -8], [a[i + 1], -8]], { sag: 10, gap: 16 }); });
  girlande(S, [[100, -8], [30, -4]], { sag: 4, gap: 14 });
  girlande(S, [[700, -8], [800, -4], [870, -6]], { sag: 5, gap: 14 });
  for (let x = 60; x < 820; x += 40) girlande(S, [[x, 624], [x + 40, 624]], { sag: 5, gap: 10, r: 2.3 });
  houses.filter((h) => h.w > 100 && h.x > -200 && h.x < 1100).forEach((h) => girlande(S, [[h.lx + 4, h.ey + 4], [h.x, h.ey + 6], [h.rx - 4, h.ey + 4]], { sag: 3, gap: 13 }));
  // ---- Marktplatz in der Mitte (zwischen den Bögen, nur ca. 70 px hoch): kleiner Baum, zwei Stände ----
  stall(S, 391, 364, { stripes: [C.red, C.white], kind: 'ginger', body: '#a8703a', w: 38 });
  gluehwein(S, 509, 364);
  miniBaum(S, 450, 363);
  girlande(S, [[450, 305], [391, 322]], { sag: 3, gap: 10, r: 2 });
  girlande(S, [[450, 305], [506, 318]], { sag: 3, gap: 10, r: 2 });
  // ---- große Elemente im Feld (Kacheln: siehe COVER, Datei -verdeckt.json) ----
  riesenLebkuchen(S); karussell(S); eisbahn(S);
  riesenBaum(S); kirche(S); riesenSchneemann(S);
  bigStall(S, 770, 366, { stripes: ['#e8ac4a', '#fff0cf'], kind: 'ginger', body: '#a8703a' });
  bigStall(S, 410, 126, { stripes: [C.bulbB, C.white], kind: 'sweets', body: '#7a5a3a' });
  gifts(S, [16, 5], 1); gifts(S, [3, 8], 0);
  M('end'); return S;
}
function miniBaum(S, x, y) {
  S.shadow(x + 3, y + 1, 30, 4); S.rect(x - 4, y - 9, 8, 9, 1.5, C.trunk, { stroke: INK, sw: 2.4 });
  [[y - 6, 31, 24], [y - 24, 25, 22], [y - 40, 18, 20]].forEach(([by, hw, h]) => { const ty = by - h;
    S.path(`M${x} ${ty} Q${f(x - hw * 0.5)} ${f(ty + h * 0.55)} ${x - hw} ${by} Q${x} ${by + 4} ${x + hw} ${by} Q${f(x + hw * 0.5)} ${f(ty + h * 0.55)} ${x} ${ty} Z`, '#2a9a5e', { sw: 2.8 });
    S.path(`M${x + 1} ${ty + 3} Q${f(x + hw * 0.45)} ${f(ty + h * 0.55)} ${x + hw - 1.5} ${by - 1} Q${f(x + hw * 0.5)} ${by + 2} ${x + 1} ${by + 3} Z`, '#1a6a42', { stroke: null }); });
  [[-17, y - 14, C.red], [15, y - 15, C.light], [-6, y - 28, C.bulbB], [8, y - 30, C.red], [0, y - 44, C.pink]].forEach(([dx, by, c]) => { S.circ(x + dx, by, 3.6, c, { stroke: INK, sw: 1.5 }); });
  const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 3.6 : 8; p.push(`${i ? 'L' : 'M'}${f(x + Math.cos(a) * rr)} ${f(y - 62 + 2 + Math.sin(a) * rr)}`); }
  S.path(p.join('') + 'Z', C.gold, { sw: 2.2 }); S.lights.baum = [{ x, y: y - 60 }];
}
export function svgOf(S, w = 1280, h = 680) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-190 -10 1280 680" width="${w}" height="${h}">\n${S.out.join('\n')}\n</svg>\n`;
}
if (process.argv[1].endsWith('scene.mjs')) {
  const S = build();
  const out = process.argv[2] || 'scene.svg';
  fs.writeFileSync(out, svgOf(S));
  fs.writeFileSync(out.replace('-scene.svg', '-lichter.json').replace(/scene\.svg$/, 'lichter.json'), JSON.stringify({ ...S.lights }));
  console.log(S.marks.map(([n, c, b], i) => n + ' ' + (c - (S.marks[i - 1]?.[1] || 0)) + ' el ' + (b - (S.marks[i - 1]?.[2] || 0)) + ' B').join(' | '));
  const R = (c0, c1, r0, r1) => { const o = []; for (let c = c0; c <= c1; c++) for (let r = r0; r <= r1; r++) o.push([c, r]); return o; };
  const COVER = { riesenLebkuchenhaus: R(2, 4, 3, 5), karussell: R(4, 6, 6, 8), eisbahn: R(1, 4, 9, 10), riesenWeihnachtsbaum: R(13, 15, 3, 7), kirche: R(17, 19, 3, 5), riesenSchneemann: R(15, 17, 8, 10), lebkuchenbude: R(17, 18, 6, 7), marktBaum: R(9, 10, 6, 7), marktStaende: [[8, 7], [11, 7]], zuckerwattestand: R(8, 9, 0, 1) };
  fs.writeFileSync(out.replace('-scene.svg', '-verdeckt.json'), JSON.stringify(COVER));
  console.log('Elemente', S.out.length, 'Bytes', S.out.join('').length, 'Fenster', S.lights.fenster.length, 'Ketten', S.lights.ketten.length);
}
