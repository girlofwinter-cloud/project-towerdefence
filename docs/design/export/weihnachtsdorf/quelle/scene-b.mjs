import fs from 'node:fs';
import { Scene, C, INK, f, rng, house, girlande, prop, zaun, tuft, pl } from './lib.mjs';
import { ground, groundDots, roads, xmasTree, gifts, snowman, gingerHouse, inField, PLAZA, drifts, pathEdges, filler } from './parts.mjs';

// Kamm des Hangs oben: y(x), rechts eine Mulde mit Mondhimmel
const ridge = (x) => -18 + 9 * Math.sin(x / 150 + 1) + 5 * Math.sin(x / 57) + 50 * Math.exp(-(((x - 960) / 150) ** 2)) + 26 * Math.exp(-(((x + 130) / 100) ** 2));
export function buildB() {
  const S = new Scene();
  const r = rng(33);
  PLAZA.h = 40; PLAZA.k = 20; // Marktplatz kleiner und offener
  ground(S, { seed: 8 });
  // Dämmerblau flächiger im Rand: weiche Schneeschatten und blaue Mulden, Boden im Feld bleibt hell
  const r2 = rng(14);
  for (let i = 0; i < 70; i++) {
    const x = -760 + r2() * 2500, y = -420 + r2() * 1250;
    if (inField(x, y, 40)) continue;
    S.ell(x, y, 70 + r2() * 110, 30 + r2() * 50, C.shade, { op: 0.55 });
    if (r2() < 0.5) S.ell(x + 20, y + 14, 50 + r2() * 70, 20 + r2() * 30, C.dusk, { op: 0.10 });
  }
  drifts(S, 43, 60);
  // Himmel mit Mond hinter dem Kamm
  const xs = []; for (let x = -900; x <= 1800; x += 20) xs.push([x, ridge(x)]);
  S.path(`M-900 -600 L1800 -600 L1800 ${f(ridge(1800))} ${xs.slice().reverse().map(([x, y]) => `L${x} ${f(y)}`).join(' ')} Z`, C.dusk, { stroke: null });
  const sr = rng(6);
  for (let i = 0; i < 90; i++) { const x = -700 + sr() * 2400, y = -380 + sr() * 400; if (y > ridge(x) - 8) continue; S.circ(x, y, 0.9 + sr() * 1.1, sr() < 0.7 ? '#ffffff' : C.light, { op: 0.9 }); }
  // Mond mit schmaler Sichel und weichem Ring
  S.circ(950, 6, 30, '#ffffff', { op: 0.08 }); S.circ(950, 6, 22, '#ffffff', { op: 0.12 });
  S.circ(950, 6, 15, '#f6edd0', { stroke: INK, sw: 2.6 });
  S.path('M944 -7 C951 -4 954 3 951 11 C947 16 939 17 934 15 C942 12 945 2 944 -7 Z', '#d8cfae', { stroke: null });
  // Kammlinie mit Kontur
  S.path(xs.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${f(y)}`).join(''), null, { stroke: INK, sw: 3.2 });
  // Hänge: weiße Schneehügel mit blauem Schatten, in Stufen (Kontur)
  const hill = (x, y, w, h, fill = C.white, sh = C.shade) => {
    S.shadow(x, y + 3, w * 0.5, 5);
    S.path(`M${f(x - w / 2)} ${f(y)} C${f(x - w / 2)} ${f(y - h * 0.75)} ${f(x - w * 0.22)} ${f(y - h)} ${f(x)} ${f(y - h)} C${f(x + w * 0.24)} ${f(y - h)} ${f(x + w / 2)} ${f(y - h * 0.7)} ${f(x + w / 2)} ${f(y)} Q${f(x)} ${f(y + 6)} ${f(x - w / 2)} ${f(y)} Z`, fill, { sw: 3 });
    S.path(`M${f(x + w * 0.16)} ${f(y - h * 0.92)} C${f(x + w * 0.38)} ${f(y - h * 0.8)} ${f(x + w / 2 - 1)} ${f(y - h * 0.5)} ${f(x + w / 2 - 1)} ${f(y - 1)} Q${f(x + w * 0.3)} ${f(y + 3.5)} ${f(x + w * 0.1)} ${f(y + 2)} C${f(x + w * 0.3)} ${f(y - h * 0.3)} ${f(x + w * 0.28)} ${f(y - h * 0.6)} ${f(x + w * 0.16)} ${f(y - h * 0.92)} Z`, sh, { stroke: null, op: 0.75 });
  };
  const items = [];
  const push = (y, fn) => items.push({ y, fn });
  const houses = [];
  const H = (x, y, w, h, R, o = {}) => push(y, () => { const g = house(S, { x, y, w, H: h, R, ...o }, r); houses.push({ x, y, w, ...g }); return g; });
  const tree = (x, y, s = 0.85) => push(y, () => S.add(prop('tanne', x, y, s, { variant: 'schnee', mode: 'nacht' })));
  const rock = (x, y, s = 0.9) => push(y, () => S.add(prop('fels', x, y, s, { variant: 'schnee', mode: 'nacht' })));
  const grove = (cx, cy, n, spread, s0 = 0.75, rr = rng(Math.round(cx + cy * 3))) => { for (let i = 0; i < n; i++) tree(cx + (rr() - 0.5) * spread, cy + (rr() - 0.5) * spread * 0.5, s0 * (0.7 + rr() * 0.6)); };
  // Hügel im Rand (hinter allem)
  push(-20, () => { hill(150, 50, 260, 32); hill(560, 52, 240, 26); hill(1080, 60, 280, 34); hill(-250, 50, 300, 40); hill(-640, 50, 300, 34); hill(1380, 50, 300, 36); });
  push(530, () => { hill(-110, 628, 250, 46); hill(1010, 628, 240, 44); });
  push(640, () => { hill(130, 690, 300, 50); hill(520, 700, 320, 52); hill(840, 690, 260, 40); hill(-380, 680, 300, 50); hill(1240, 690, 300, 50); });
  // Hütten, einzeln verstreut, wenige Fenster, zwei mit Kamin und Rauch
  H(-124, 116, 62, 30, 28, { roof: 'blau', lit: 0.6, smoke: true, wreath: true });
  H(-52, 392, 54, 28, 26, { roof: 'rot', lit: 0.5 });
  H(-150, 462, 68, 34, 30, { roof: 'blau', lit: 0.55 });
  H(-110, 300, 56, 28, 26, { roof: 'rot', lit: 0.5, door: true });
  H(988, 150, 66, 32, 28, { roof: 'rot', lit: 0.6, smoke: true });
  H(1010, 376, 62, 32, 28, { roof: 'blau', lit: 0.5 });
  H(944, 470, 56, 28, 26, { roof: 'rot', lit: 0.5 });
  H(150, 40, 54, 22, 22, { roof: 'rot', lit: 0.5 });
  H(610, 38, 58, 22, 22, { roof: 'blau', lit: 0.6, smoke: true, chimney: true });
  for (const [x, y] of [[-420, 210], [-520, 420], [1220, 130], [1300, 330], [1240, 500], [-340, 30]]) H(x, y, 60, 30, 26, { roof: x % 3 ? 'blau' : 'rot', lit: 0.5 });
  // Wälder in Gruppen und Felsen
  grove(-170, 220, 5, 70, 0.85); grove(-170, 575, 5, 80, 0.8); grove(30, 30, 3, 50, 0.6); grove(420, 28, 3, 60, 0.55);
  grove(880, 300, 4, 60, 0.8); grove(1060, 250, 4, 60, 0.9); grove(880, 585, 4, 70, 0.7); grove(1080, 580, 5, 70, 0.85);
  grove(300, 664, 3, 100, 0.65); grove(700, 660, 3, 120, 0.6);
  for (let i = 0; i < 9; i++) { grove(-780 + i * 60, 330 + ((i * 53) % 220), 4, 120, 0.9); grove(1240 + i * 60, 220 + ((i * 71) % 300), 4, 120, 0.9); }
  grove(-420, 560, 6, 200, 0.9); grove(1250, 600, 6, 200, 0.9); grove(-560, 60, 5, 200, 0.9); grove(1360, 60, 5, 200, 0.9);
  [[-40, 548, 0.85], [-60, 220, 0.8], [872, 420, 0.85], [872, 240, 0.7], [250, 40, 0.7], [790, 40, 0.8], [-220, 330, 0.9], [1150, 440, 0.9]].forEach(([x, y, s]) => rock(x, y, s));
  // Zuckerstangen-Zaun an einer Hütte
  for (let x = 940; x <= 1020; x += 40) push(428, () => S.add(zaun(x, 428, 0.7)));
  for (let x = -176; x <= -100; x += 40) push(352, () => S.add(zaun(x, 352, 0.7)));
  const fl = (k, x, y, s = 1) => push(y, () => filler(S, k, x, y, s));
  [['wood', -62, 100], ['sled', -190, 380], ['barrel', -26, 430], ['mound', -170, 300, 1.2], ['mound', -20, 250], ['mound', 60, 580, 1.1], ['crates', 1058, 420], ['barrel', 1070, 170], ['mound', 900, 330, 1.2], ['sled', 880, 560], ['mound', 1080, 330, 1.2], ['wood', -170, 520], ['mound', 20, 140], ['mound', 880, 180]].forEach(([k, x, y, s]) => fl(k, x, y, s));
  items.sort((a, b) => a.y - b.y).forEach((it) => it.fn());

  roads(S, { seed: 5 });
  pathEdges(S, 17);
  // Rand-Objekte, die vor dem Weg liegen dürfen (unten), nach dem Weg erneut? Nein: alle Objekte liegen abseits der Wege.
  xmasTree(S);
  // Kerzenlichter-Kette nur am Baum (in xmasTree); Rauch: statische Schwaden über den Kaminen
  houses.filter((h) => h.chim).forEach(() => {});
  gifts(S, [6, 4], 0); gifts(S, [17, 4], 1); snowman(S, [12, 8]); gingerHouse(S, [2, 9]);
  S.lights.kamine.forEach(({ x, y }) => {
    S.circ(x + 1, y - 7, 5.2, '#ffffff', { op: 0.85 }); S.circ(x + 6, y - 17, 6.8, '#ffffff', { op: 0.7 }); S.circ(x + 3, y - 29, 8.4, C.whiteD, { op: 0.55 });
  });
  return S;
}
export function svgOf(S, w = 1280, h = 680) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-190 -10 1280 680" width="${w}" height="${h}">\n${S.out.join('\n')}\n</svg>\n`;
}
if (process.argv[1].endsWith('scene-b.mjs')) {
  const S = buildB();
  fs.writeFileSync(process.argv[2] || 'b.svg', svgOf(S));
  console.log('elements', S.out.length, 'bytes', S.out.join('').length);
}
