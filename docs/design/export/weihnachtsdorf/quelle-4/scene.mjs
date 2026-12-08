import fs from 'node:fs';
import { Scene, C, INK, f, rng, girlande, prop, zaun, laterne, shifted, pool, halo, PROTECT } from './lib.mjs';
import { riesenLebkuchen, karussell, eisbahn, riesenBaum, riesenSchneemann, bigStall, schlitten, lagerfeuer } from './big.mjs';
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
  let tk = 0;
  const tree = (x, y, s = 0.85) => push(y, () => { S.add(prop('tanne', x, y, s, { variant: 'schnee', mode: 'nacht' })); if (tk++ % 3 === 0) { girlande(S, [[x - 13 * s, y - 24 * s], [x + 12 * s, y - 24 * s]], { sag: 5 * s, gap: 9, r: 2, colors: [C.light, C.bulbR, C.sun] }); girlande(S, [[x - 9 * s, y - 40 * s], [x + 8 * s, y - 40 * s]], { sag: 4 * s, gap: 8, r: 1.9, colors: [C.light, C.sun] }); } });
  const lamp = (x, y) => push(y, () => laterne(S, x, y, 0.8));
  const stl = (x, y, o) => push(y, () => stall(S, x, y, o));
  const SNOW = (x, y) => push(y, () => snowman(S, { px: [x, y] }));
  const GIFT = (x, y, v = 0) => push(y, () => gifts(S, { px: [x, y] }, v));
  const fence = (x0, x1, y) => { for (let x = x0; x <= x1; x += 40) push(y, () => S.add(zaun(x, y, 0.7))); };

  // ---- Marktstraße oben: Laternen und Stände, dahinter Häuser ----
  [100, 300, 500, 700].forEach((x) => lamp(x, 46));
  const SK = [{ stripes: [C.red, C.white], kind: 'plain' }, { stripes: [C.teal, C.white], kind: 'toys', body: '#7a5a3a' }, { stripes: ['#e8ac4a', '#fff0cf'], kind: 'ginger', body: '#a8703a' }, { stripes: [C.pist, C.white], kind: 'plain' }, { stripes: [C.rose, C.light], kind: 'wine', body: '#6a4a4a' }, { stripes: [C.rose, C.white], kind: 'toys' }];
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
  // ---- Marktplatz in der Mitte bleibt frei: warme Lichtpfütze, Sternintarsie ----
  pool(S, 450, 330, 92, 40, C.sun, 0.8);
  plazaStar(S, 450, 330);
  // ---- große Elemente (Kacheln: siehe COVER, Datei -verdeckt.json), jeweils mit eigener Lichtquelle ----
  pool(S, 190, 292, 96, 22, C.sun, 1.2); // Lebkuchenhaus: Fenster und Tür
  riesenLebkuchen(S);
  halo(S, 163, 262, 22, C.sun, 1.4); halo(S, 217, 262, 22, C.sun, 1.4);
  pool(S, 265, 468, 92, 30, C.sun, 1.1); // Karussell: Lämpchen
  shifted(S, karussell, 17, 102, 0.92);
  pool(S, 135, 452, 100, 36, '#7fe0ff', 1.0); // Eisbahn: kaltes Licht, Gegenpol zum warmen
  shifted(S, eisbahn, 19.2, 128.8, 0.72);
  iceGlints(S);
  pool(S, 450, 250, 96, 24, C.sun, 1.2); // Baum: warmer Schein am Fuß
  shifted(S, riesenBaum, -217.8, -141.05, 1.05);
  halo(S, 450, 58, 46, C.light, 1.2); halo(S, 450, 130, 44, C.sun, 0.6); halo(S, 450, 190, 56, C.sun, 0.55);
  S.lights.baum = [{ x: 450, y: 58 }];
  pool(S, 790, 290, 80, 16, C.sun, 0.8); // Schlitten: Laterne am Bug
  schlitten(S);
  halo(S, 742, 262, 18, C.sun, 1.2);
  pool(S, 710, 484, 60, 12, '#cfe6e0', 0.5); // Schneemann im Mondlicht
  riesenSchneemann(S);
  gifts(S, [16, 5], 1); gifts(S, [3, 8], 0);
  lagerfeuer(S, 650, 362);
  // Nebelbänder: Geometrie 1:1 aus Index 2c (Küstenwacht-Geisterflotte, figures/nebel-band.svg: vier gestapelte Ellipsen, Skala 1,6),
  // nur im Außenrand, Farbe kühles Mondsilber statt Geistergrün; die Bewegung (drift/atem) kommt als CSS
  const nebel = (x, y, k = 1.8, sk = 1.6) => [[0, 0, 150, 15, 0.074], [-34, -4, 104, 11, 0.081], [46, 4, 88, 10, 0.074], [-6, 1, 58, 7, 0.066]].forEach(([dx, dy, rx, ry, o]) => S.ell(x + dx * sk, y + dy * sk, rx * sk, ry * sk, '#cfe6e0', { op: Math.min(0.2, o * k) }));
  [[80, 8], [480, 2], [870, 10], [1150, 20], [-210, 14], [20, 654], [430, 662], [840, 654], [1150, 650], [-230, 648], [-150, 250], [-170, 405], [1010, 262], [1020, 420]].forEach(([x, y]) => nebel(S, x, y));
  // Mond-Halo der Karte ist der Baumstern: dünne Ringe wie beim Mond der Geisterflotte
  [[64, 0.38], [88, 0.24], [112, 0.14]].forEach(([r, o]) => S.circ(450, 58, r, 'none', { stroke: '#e8f1ec', sw: 1.6, op: o }));
  M('end'); return S;
}
// Sternintarsie im Marktplatz (nur Bodenmalerei, kein Hindernis): rosa Zuckerguss mit Sahnering und goldener Mitte
function plazaStar(S, x, y) {
  const pts = (R, r, n, rot) => { const p = []; for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r : R; p.push(`${i ? 'L' : 'M'}${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr * 0.62)}`); } return p.join('') + 'Z'; };
  S.ell(x, y, 38, 24, '#4a4036', { stroke: INK, sw: 1.6, op: 0.95 });
  S.path(pts(34, 13, 8, -Math.PI / 2), '#c9973a', { sw: 1.8, stroke: 'rgba(43,26,16,.55)' });
  S.path(pts(22, 9, 8, -Math.PI / 2 + Math.PI / 8), '#f0d890', { sw: 1.4, stroke: 'rgba(43,26,16,.45)' });
  S.ell(x, y, 8, 5, C.gold, { stroke: 'rgba(43,26,16,.6)', sw: 1.6 });
}
const R = (c0, c1, r0, r1) => { const o = []; for (let c = c0; c <= c1; c++) for (let r = r0; r <= r1; r++) o.push([c, r]); return o; };
// Kacheln [Spalte, Zeile], die große Elemente verdecken (später Hindernisse, Entscheidung des Menschen)
function iceGlints(S) { // Reflexe auf dem Eis (Lampenschein): helle Striche und Funkeln
  [[104, 442, 14], [140, 436, 20], [168, 452, 16], [118, 462, 12]].forEach(([x, y, w]) => S.path(`M${x} ${y} q${w / 2} -3 ${w} 0`, null, { stroke: '#ffffff', sw: 1.8, op: 0.85 }));
  [[130, 446], [176, 440]].forEach(([x, y]) => S.path(`M${x - 4} ${y} H${x + 4} M${x} ${y - 4} V${y + 4}`, null, { stroke: '#ffffff', sw: 1.4 }));
}
export const COVER_TILES = {
  riesenLebkuchenhaus: R(2, 4, 3, 5).filter(([c, r]) => !(c === 2 && r === 3)), // Tür auf Hindernis [3,5]
  karussell: R(4, 6, 8, 10),
  lagerfeuer: [[14, 7], [15, 7]],
  eisbahn: R(1, 3, 9, 10),
  riesenWeihnachtsbaum: [...R(9, 10, 0, 3), ...R(8, 11, 4, 4)],
  weihnachtsschlitten: [...R(17, 19, 4, 5), [18, 3], [19, 3]], // dazu Geschenkestapel auf Hindernis [16,5]
  riesenSchneemann: [[16, 8], [16, 9], [16, 10], [15, 9], [17, 9], [17, 10]], // Kopf auf Hindernis [16,8]
};
// Nachtfarbton: alle Farben der übernommenen Teile (Tag-Farben aus V1/-3) dunkler Richtung Tannennacht; Licht, Lämpchen, Weg ausgenommen
const KEEP = new Set([...PROTECT, '#8fdcf5', '#dff8ff', '#7fe0ff', '#bfe6ff', '#eef6f2']);
const T = [10, 22, 18];
export function grade(svg) {
  return svg.replace(/#([0-9a-fA-F]{6})\b/g, (m) => {
    if (KEEP.has(m.toLowerCase())) return m;
    const c = [1, 3, 5].map((i) => parseInt(m.slice(i, i + 2), 16));
    return '#' + c.map((v, i) => Math.round(v * 0.72 + T[i] * 0.28).toString(16).padStart(2, '0')).join('');
  });
}
export function svgOf(S, w = 1280, h = 680) {
  return grade(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-190 -10 1280 680" width="${w}" height="${h}">\n${S.out.join('\n')}\n</svg>\n`);
}
if (process.argv[1].endsWith('scene.mjs')) {
  const S = build();
  const out = process.argv[2] || 'scene.svg';
  fs.writeFileSync(out, svgOf(S));
  fs.writeFileSync(out.replace('-scene.svg', '-lichter.json').replace(/scene\.svg$/, 'lichter.json'), JSON.stringify({ ...S.lights }));
  console.log(S.marks.map(([n, c, b], i) => n + ' ' + (c - (S.marks[i - 1]?.[1] || 0)) + ' el ' + (b - (S.marks[i - 1]?.[2] || 0)) + ' B').join(' | '));
  const COVER = COVER_TILES;
  fs.writeFileSync(out.replace('-scene.svg', '-verdeckt.json'), JSON.stringify(COVER));
  console.log('Elemente', S.out.length, 'Bytes', S.out.join('').length, 'Fenster', S.lights.fenster.length, 'Ketten', S.lights.ketten.length);
}
