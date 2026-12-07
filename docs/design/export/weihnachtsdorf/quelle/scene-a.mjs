import fs from 'node:fs';
import { Scene, C, INK, f, rng, house, girlande, prop, zaun, laterne, tuft } from './lib.mjs';
import { ground, groundDots, roads, xmasTree, gifts, snowman, gingerHouse, pathBlocked, inField, drifts, pathEdges, filler } from './parts.mjs';

export function buildA() {
  const S = new Scene();
  const r = rng(21);
  ground(S, { seed: 3 });
  // Rand: Dämmerblau als sehr weiche Schattenflächen im Schnee (nur außerhalb des Feldes)
  const r2 = rng(9);
  for (let i = 0; i < 46; i++) {
    const x = -760 + r2() * 2500, y = -420 + r2() * 1200;
    if (inField(x, y, 60)) continue;
    S.ell(x, y, 60 + r2() * 90, 26 + r2() * 40, C.dusk, { op: 0.07 });
  }
  drifts(S, 41, 90);
  groundDots(S);
  roads(S, { seed: 5 });
  pathEdges(S, 17);

  // ---- Rand-Objekte, nach Fußpunkt (y) sortiert gezeichnet ----
  const items = [];
  const push = (y, fn) => items.push({ y, fn });
  const houses = [];
  const H = (x, y, w, h, R, o = {}) => push(y, () => { const g = house(S, { x, y, w, H: h, R, ...o }, r); houses.push({ x, y, w, ...g }); return g; });
  const tree = (x, y, s = 0.85) => push(y, () => S.add(prop('tanne', x, y, s, { variant: 'schnee', mode: 'nacht' })));
  const rock = (x, y, s = 0.9) => push(y, () => S.add(prop('fels', x, y, s, { variant: 'schnee', mode: 'nacht' })));
  const lamp = (x, y) => push(y, () => laterne(S, x, y, 0.8));
  const fence = (x0, x1, y) => { for (let x = x0; x <= x1; x += 40) push(y, () => S.add(zaun(x, y, 0.7))); };

  // oben: zwei Reihen (hinten höher, vorn kleine Hütten); Fenster meist beleuchtet
  const topX = [];
  for (let x = -560; x <= 1420; x += 96 + Math.round(r() * 14)) topX.push(x);
  topX.forEach((x, i) => {
    const w = 58 + Math.round(r() * 18), roof = i % 3 === 1 ? 'blau' : 'rot';
    if (x > 60 && x < 790) H(x, 44, w, 22 + Math.round(r() * 3), 22, { roof, wreath: i % 2 === 0, lit: 0.9 });
    H(x + 48, 6, 70 + Math.round(r() * 14), 32, 32, { roof: i % 3 === 0 ? 'blau' : 'rot', floors: 1, lit: 0.85, door: false });
    H(x + 24, -52, 80, 36, 34, { roof: roof === 'rot' ? 'blau' : 'rot', lit: 0.8, door: false });
  });
  // links oben und unten vom Weg A, Mitte, unten
  H(-122, 118, 82, 38, 32, { roof: 'rot', wreath: true, lit: 1, smoke: true });
  H(-24, 116, 58, 30, 26, { roof: 'blau', lit: 1 });
  H(-120, 312, 114, 66, 50, { roof: 'rot', floors: 2, wreath: true, lit: 0.95 });
  H(-14, 372, 56, 30, 26, { roof: 'blau', lit: 1 });
  H(-118, 470, 88, 46, 36, { roof: 'blau', lit: 0.9, floors: 1, wreath: true, smoke: true });
  for (const x of [-260, -350, -450]) { H(x, 118, 70 + (x % 7), 38, 30, { roof: x % 3 ? 'rot' : 'blau', lit: 0.9 }); H(x - 20, 330, 90, 52, 40, { roof: 'rot', floors: 2, lit: 0.9 }); H(x, 468, 76, 40, 32, { roof: 'blau', lit: 0.9 }); }
  // rechts
  H(952, 160, 86, 40, 34, { roof: 'blau', wreath: true, lit: 1 });
  H(1054, 154, 64, 34, 28, { roof: 'rot', lit: 1 });
  H(960, 338, 118, 68, 52, { roof: 'rot', floors: 2, wreath: true, lit: 0.95, smoke: true });
  H(1058, 474, 82, 44, 34, { roof: 'blau', lit: 0.9, wreath: true });
  for (const x of [1170, 1260, 1360]) { H(x, 160, 72 + (x % 9), 38, 30, { roof: x % 3 ? 'rot' : 'blau', lit: 0.9 }); H(x + 10, 340, 92, 54, 40, { roof: 'rot', floors: 2, lit: 0.9 }); H(x, 472, 78, 40, 32, { roof: 'blau', lit: 0.9 }); }
  // unten: Dächer lugen über den Rand
  for (let x = -560; x <= 1420; x += 90 + Math.round(r() * 16)) H(x, 710 + (x % 2 ? 4 : 0), 72 + Math.round(r() * 20), 40, 40, { roof: Math.abs(Math.round(x / 90)) % 3 === 1 ? 'blau' : 'rot', lit: 0.9, door: false });
  // Bäume (wenige) und Felsen in den Ecken
  [[-176, 200, 0.95], [-158, 252, 0.7], [20, 262, 0.7], [-182, 392, 0.85], [-168, 560, 0.9], [18, 566, 0.62], [874, 262, 0.8], [1080, 252, 0.9], [872, 566, 0.62], [1076, 560, 0.85], [-640, 200, 1], [1560, 260, 1]].forEach(([x, y, s]) => tree(x, y, s));
  [[-30, 548, 0.8], [888, 410, 0.85]].forEach(([x, y, s]) => rock(x, y, s));
  // Laternen mit Kranz an den Wegen (nur nördlich der Wege, sie ragen nach oben)
  lamp(28, 112); lamp(28, 480); lamp(872, 160); lamp(872, 480);
  // Zuckerstangen-Zaun: unten am Feldrand und kleine Vorgärten
  fence(60, 820, 644);
  fence(-176, -96, 330 + 40);
  fence(912, 1000, 424);
  const fl = (k, x, y, s = 1) => push(y, () => filler(S, k, x, y, s));
  [['wood', -30, 238], ['crates', 22, 330], ['sled', -28, 436], ['barrel', -190, 420], ['mound', -62, 262, 1.1], ['mound', 34, 206], ['mound', -150, 150, 1.2], ['mound', -60, 560, 1.1], ['barrel', -140, 560],
    ['crates', 890, 262], ['sled', 886, 438], ['barrel', 1010, 236], ['wood', 1080, 420], ['mound', 1030, 520, 1.1], ['mound', 880, 330], ['mound', 1072, 236, 1.2], ['wood', 920, 568], ['barrel', 1060, 572], ['mound', 30, 590]].forEach(([k, x, y, s]) => fl(k, x, y, s));
  items.sort((a, b) => a.y - b.y).forEach((it) => it.fn());

  // Lichterketten an den Dachkanten (zwischen Nachbarhäusern der oberen Reihe und an zwei Häuserfronten)
  const topRow = houses.filter((h) => h.y === 44 && h.x > 60 && h.x < 790).sort((a, b) => a.x - b.x);
  for (let i = 0; i + 1 < topRow.length; i++) girlande(S, [[topRow[i].rx - 4, topRow[i].ey + 6], [topRow[i + 1].lx + 4, topRow[i + 1].ey + 6]], { sag: 9, gap: 13 });
  houses.filter((h) => h.w > 100 && Math.abs(h.x) < 200 || h.w > 100 && h.x > 900 && h.x < 1020).forEach((h) => { girlande(S, [[h.lx + 4, h.ey + 4], [h.x, h.ey + 5], [h.rx - 4, h.ey + 4]], { sag: 2.5, gap: 14 }); });
  // Girlande am Eingang oben links zwischen Haus und Laterne
  girlande(S, [[10, 118 - 36 + 6], [28, 112 - 62]], { sag: 4, gap: 12 });

  S.lights.kamine.forEach(({ x, y }) => { S.circ(x + 1, y - 7, 5, '#ffffff', { op: 0.85 }); S.circ(x + 6, y - 17, 6.6, '#ffffff', { op: 0.7 }); S.circ(x + 3, y - 29, 8, C.whiteD, { op: 0.55 }); });
  // ---- im Feld: Marktplatz-Baum und Hindernisse ----
  xmasTree(S);
  gifts(S, [6, 4], 0); gifts(S, [17, 4], 1); snowman(S, [12, 8]); gingerHouse(S, [2, 9]);
  return S;
}
export function svgOf(S, w = 1280, h = 680) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-190 -10 1280 680" width="${w}" height="${h}">\n${S.out.join('\n')}\n</svg>\n`;
}
if (process.argv[1].endsWith('scene-a.mjs')) {
  const S = buildA();
  fs.writeFileSync(process.argv[2] || 'a.svg', svgOf(S));
  console.log('elements', S.out.length, 'bytes', S.out.join('').length);
}
