import fs from 'fs';
import { INK, f, R, rr, smooth, sample, inside, distPoly, clip, ellPoly, polyD, path, ink, ell, circ, inkE, rect, shadow, prop, blob } from './lib.mjs';
import { PLACES } from './places.mjs';
const OUT = new URL('../', import.meta.url).pathname;
fs.mkdirSync(OUT + 'orte', { recursive: true });
const VB = [0, -100, 2400, 1200];

// ---------- Orte ----------
const P = {
  meadow: [1180, 540], ice: [860, 270], volcano: [1390, 200], graveyard: [1790, 340], fork: [1760, 650],
  race: [1470, 800], mine: [1030, 790], coast: [700, 600], pirates: [520, 320], xmas: [500, 740],
};
const ORDER = ['meadow', 'ice', 'volcano', 'graveyard', 'fork', 'race', 'mine', 'coast', 'pirates'];
const NAMES = { meadow: 'Wiese', ice: 'Eiswelt', volcano: 'Vulkan', graveyard: 'Nachtfriedhof', fork: 'Erntefest', race: 'Grand-Prix-Ring', mine: 'Zwergenmine', coast: 'Küstenwache', pirates: 'Pirateninseln', xmas: 'Weihnachtsdorf' };
// Weg (Wegpunkte, Catmull-Rom)
const ROUTE = [
  [[1180, 540], [1090, 470], [1010, 405], [935, 345], [860, 270]],
  [[860, 270], [980, 215], [1100, 262], [1235, 232], [1390, 200]],
  [[1390, 200], [1520, 262], [1640, 245], [1735, 300], [1790, 340]],
  [[1790, 340], [1862, 440], [1836, 548], [1760, 650]],
  [[1760, 650], [1690, 742], [1600, 792], [1470, 800]],
  [[1470, 800], [1345, 866], [1205, 828], [1105, 806], [1030, 790]],
  [[1030, 790], [930, 732], [842, 690], [762, 640], [700, 600]],
  [[700, 600], [622, 524], [566, 440], [520, 320]],
];
const routePoly = ROUTE.flatMap((s) => sample(s, false, 10));
const patchR = (id) => String(id).startsWith('frei') ? [118, 56] : id === 'pirates' ? [96, 46] : id === 'xmas' ? [86, 40] : [118, 56];
const trimmed = ROUTE.map((seg, i) => {
  const [a, b] = [ORDER[i], ORDER[i + 1]]; const pl = sample(seg, false, 14);
  const outside = pl.filter(([x, y]) => [a, b].every((id) => { const [px, py] = P[id], [rx, ry] = patchR(id); return ((x - px) / rx) ** 2 + ((y - py) / ry) ** 2 > 1; }));
  const dec = outside.filter((_, k) => k % 3 === 0 || k === outside.length - 1);
  return { d: smooth(dec), from: dec[0], to: dec[dec.length - 1], pts: dec };
});

// V3b: neue Route ohne Ring, freie Gebiete, Inselplaetze
const ORDER_NEU = ['meadow', 'ice', 'volcano', 'graveyard', 'fork', 'mine', 'coast', 'pirates'];
const FREI_LAND = { 'frei-ost': [1505, 440], 'frei-sued': [1515, 718], 'frei-west': [935, 545] };
// Inselplaetze im Meer: [x, y, rx, ry, Massstab der Miniatur, Boden]
const INSELN = { race: [1888, 848, 106, 52, 0.76, 'gras'], 'frei-nw': [478, 150, 72, 36, 0.62, 'schnee'], 'frei-no': [1944, 196, 56, 30, 0.5, 'sand'], 'frei-sw': [650, 896, 68, 34, 0.58, 'sand'] };
// P.race bleibt fuer die Streu-Deko an der alten Ringstelle (gleiche Zufallsfolge wie V3), die Insel-Lage kommt erst bei den Orten
const ROUTE_NEU = [ROUTE[0], ROUTE[1], ROUTE[2], ROUTE[3],
  [[1760, 650], [1700, 768], [1590, 848], [1466, 880], [1345, 866], [1205, 828], [1105, 806], [1030, 790]],
  ROUTE[6], ROUTE[7]];
const routeNeu = ROUTE_NEU.flatMap((s) => sample(s, false, 10));
// Vorbereitete Abzweigungen: beginnen auf der Route, enden am Anker unter der Wolkenbank
const onRoute = (x, y) => routeNeu.reduce((b, [a, c]) => { const d = Math.hypot(a - x, c - y); return d < b[0] ? [d, [a, c]] : b; }, [1e9, null])[1];
const STUBS = {
  'frei-ost': [onRoute(1500, 258), [1478, 320], [1514, 378], FREI_LAND['frei-ost']],
  'frei-sued': [onRoute(1610, 838), [1604, 786], [1556, 756], FREI_LAND['frei-sued']],
  'frei-west': [onRoute(842, 690), [884, 646], [878, 590], FREI_LAND['frei-west']],
};
const stubPoly = Object.values(STUBS).flatMap((s) => sample(s, false, 10));
const STEINE = [1138, 374];
const drop = (x, y) => Object.values(FREI_LAND).some(([ax, ay]) => ((x - ax) / 138) ** 2 + ((y - ay + 18) / 94) ** 2 < 1)
  || ((x - STEINE[0]) / 64) ** 2 + ((y - STEINE[1]) / 36) ** 2 < 1
  || distPoly(stubPoly, x, y) < 28 || distPoly(routeNeu, x, y) < 30;

const placeAvoid = (x, y, k = 1) => Object.values(P).some(([px, py]) => ((x - px) / (150 * k)) ** 2 + ((y - py + 10) / (92 * k)) ** 2 < 1);

// ---------- Land ----------
const COAST = [[610, 330], [640, 250], [700, 170], [790, 120], [900, 95], [1010, 70], [1130, 85], [1260, 60], [1390, 75], [1500, 60], [1620, 90], [1730, 140], [1830, 210], [1890, 300], [1920, 400], [1900, 500], [1930, 600], [1900, 700], [1830, 790], [1740, 860], [1620, 915], [1490, 935], [1380, 905], [1290, 930], [1170, 950], [1050, 925], [940, 940], [830, 905], [740, 840], [690, 770], [640, 730], [610, 660], [650, 590], [610, 520], [585, 440]];
const landD = smooth(COAST, true); const landPoly = sample(COAST, true, 8);
const PIR = [[420, 300], [450, 250], [520, 235], [590, 262], [610, 320], [585, 375], [520, 395], [450, 375]];
const pirD = smooth(PIR, true); const pirPoly = sample(PIR, true, 8);
const XM = [[430, 740], [455, 703], [505, 693], [555, 715], [565, 750], [530, 780], [470, 780]];
const xmD = smooth(XM, true);
const onLand = (x, y, m = 20) => (inside(landPoly, x, y) && distPoly(landPoly, x, y) > m);

const L = []; // Szene
const OBJ = []; // {y, svg} nach y sortiert
const lights = []; const anims = [];
const addAnim = (a) => anims.push(a);

// Meer
L.push(rect(-500, -400, 3400, 1900, '#a6c9bd'));
[[300, 100, 420, 220, '#93b9ae', .5], [2100, 150, 380, 240, '#93b9ae', .45], [1200, 1060, 700, 120, '#93b9ae', .5], [2150, 800, 300, 260, '#b9d4c6', .5], [300, 800, 360, 220, '#b9d4c6', .5], [1200, -70, 800, 80, '#b9d4c6', .5], [2000, 520, 200, 150, '#93b9ae', .35]].forEach(([x, y, a, b, c, o]) => L.push(ell(x, y, a, b, c, { opacity: o })));
// Pergament-Flecken (alt, warm) über Meer
[[210, 40, 120, 60], [2260, 1030, 140, 70], [1750, 1050, 110, 40], [390, 1000, 100, 50], [2300, 330, 90, 120]].forEach(([x, y, a, b]) => L.push(ell(x, y, a, b, '#d9b97a', { opacity: 0.14 })));
// Höhenlinien im Wasser um das Land (alte Karte): Tintenring, darüber Wasserfarbe
const wl = (d, k) => { const sea = k.c; return path(d, 'none', { stroke: INK, 'stroke-width': k.w * 2 + 2, 'stroke-linejoin': 'round', opacity: k.o }) + path(d, 'none', { stroke: sea, 'stroke-width': k.w * 2 - 0.5, 'stroke-linejoin': 'round' }); };
[[96, '#b4d0c2', 0.28], [66, '#c0d9c9', 0.34], [40, '#cfe3d2', 0.42], [18, '#e0eed6', 0.5]].forEach(([w, c, o]) => { L.push(wl(landD, { w, c, o })); L.push(wl(pirD, { w: w * 0.8, c, o })); L.push(wl(xmD, { w: w * 0.75, c, o })); });
const insRng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const insD = Object.fromEntries(Object.entries(INSELN).map(([id, [x, y, rx, ry]], n) => { const r = insRng(41 + n); return [id, smooth(Array.from({ length: 13 }, (_, i) => { const a = i / 13 * 6.2832, k = 1 + (r() - 0.5) * 0.16; return [x + rx * k * Math.cos(a), y + ry * k * Math.sin(a)]; }), true)]; }));
[[50, '#c0d9c9', 0.34], [30, '#cfe3d2', 0.42], [14, '#e0eed6', 0.5]].forEach(([w, c, o]) => Object.values(insD).forEach((d) => L.push(wl(d, { w, c, o }))));
// Wellen
for (let i = 0; i < 230; i++) { const x = rr(-300, 2700), y = rr(-250, 1350); if (inside(landPoly, x, y) || distPoly(landPoly, x, y) < 44 || inside(pirPoly, x, y) || distPoly(pirPoly, x, y) < 40) continue; if (x > 380 && x < 640 && y > 660 && y < 820) continue; const s = rr(0.8, 1.5); L.push(path(`M${f(x - 14 * s)} ${f(y)}Q${f(x - 7 * s)} ${f(y - 7 * s)} ${f(x)} ${f(y)}Q${f(x + 7 * s)} ${f(y + 7 * s)} ${f(x + 14 * s)} ${f(y)}`, 'none', { stroke: '#f2fbf6', 'stroke-width': 2.6, 'stroke-linecap': 'round', opacity: rr(0.35, 0.7) })); }
// Land
L.push(path(landD, '#e9d29a', { stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round' }));
L.push(path(pirD, '#f0d890', { stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }));
L.push(path(xmD, '#fbfdff', { stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }));
// Inselplaetze fuer Specials (erste: Grand-Prix)
Object.entries(INSELN).forEach(([id, [x, y, rx, ry, , boden]]) => {
  const [c, c2] = { gras: ['#e9d29a', '#8cc457'], schnee: ['#fbfdff', '#e3eff7'], sand: ['#f0d890', '#cfd27a'] }[boden];
  L.push(path(insD[id], c, { stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }), ell(x - rx * 0.04, y - ry * 0.08, rx * 0.8, ry * 0.7, c2, { opacity: 0.75 }), ell(x + 4, y + ry * 0.42, rx * 0.66, ry * 0.26, '#8a6a30', { opacity: 0.14 }));
  [[-1.08, 0.5], [1.06, 0.55], [0.3, 1.14]].forEach(([a, b]) => L.push(path(`M${f(x + a * rx - 8)} ${f(y + b * ry)}Q${f(x + a * rx)} ${f(y + b * ry - 5)} ${f(x + a * rx + 8)} ${f(y + b * ry)}`, 'none', { stroke: '#ffffff', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0.7 })));
});
// Küstenlinien-Schraffur (Wellenstriche am Ufer)
for (let i = 0; i < landPoly.length; i += 3) { const [x, y] = landPoly[i]; const [x2, y2] = landPoly[(i + 1) % landPoly.length]; const nx = -(y2 - y), ny = x2 - x; const l = Math.hypot(nx, ny) || 1; const sgn = inside(landPoly, x + nx / l * 6, y + ny / l * 6) ? -1 : 1; const ax = x + sgn * nx / l * 14, ay = y + sgn * ny / l * 14; L.push(path(`M${f(ax - 8)} ${f(ay)}Q${f(ax)} ${f(ay - 5)} ${f(ax + 8)} ${f(ay)}`, 'none', { stroke: '#ffffff', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0.55 })); }
// Biome (weich gestapelt, am Ufer abgeschnitten)
const BIOMES = [
  [1180, 560, 340, 240, '#8cc457', '#a8d878'], [1160, 300, 330, 120, '#a8d878', '#c8e898'],
  [880, 255, 270, 200, '#f1f8f6', '#ffffff'], [1400, 195, 290, 150, '#c08a66', '#d9a47e'],
  [1780, 380, 230, 220, '#3f7a5a', '#4f8f6a'], [1760, 660, 240, 180, '#e8c060', '#f2d680'],
  [1480, 800, 240, 140, '#7fbf55', '#9fd070'], [1030, 790, 250, 150, '#c3b08c', '#d9c8a4'],
  [700, 600, 150, 190, '#d8cc90', '#ece0a8'], [1020, 560, 160, 110, '#66a840', '#7fb852'],
];
BIOMES.forEach(([cx, cy, rx, ry, c1, c2]) => { [[1, 0.5], [0.8, 0.55], [0.6, 0.6]].forEach(([k, o], i) => { const cp = clip(landPoly, ellPoly(cx, cy, rx * k, ry * k, 44)); if (cp.length > 2) L.push(path(polyD(cp), i === 2 ? c2 : c1, { opacity: o })); }); });
// Pergament-Maserung auf Land
for (let i = 0; i < 90; i++) { const x = rr(560, 1940), y = rr(60, 950); if (!onLand(x, y, 30)) continue; L.push(ell(x, y, rr(20, 60), rr(8, 22), i % 2 ? '#ffffff' : '#a8803a', { opacity: 0.07 })); }
L.push(path(landD, 'none', { stroke: '#7a5a2a', 'stroke-width': 18, 'stroke-linejoin': 'round', opacity: 0.12 }));
L.push(path(landD, 'none', { stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round' }));
L.push(path(pirD, 'none', { stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }), path(xmD, 'none', { stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }));

// Flüsse
const RIV = [
  [[1300, 255], [1330, 380], [1275, 480], [1335, 620], [1300, 720], [1350, 830], [1335, 935], [1330, 1010]],
  [[820, 345], [765, 380], [690, 400], [600, 425], [500, 450]],
  [[1540, 150], [1560, 100], [1570, 60], [1575, 0]],
];
// Gezeichnet wird ein eigener Verlauf; RIV bleibt für Abstände und Brücken, damit die übrige Deko gleich bleibt
const RIV_BILD = [
  [[1296, 312], [1326, 372], [1275, 480], [1335, 620], [1300, 720], [1350, 830], [1335, 935], [1330, 1010]],
  [[722, 268], [768, 352], [690, 400], [600, 425], [500, 450]],
];
const rivers = RIV.map((pts) => smooth(pts));
// Flüsse werden zur Mündung breiter und enden genau an der Küste; der Anfang liegt unter einem Berg.
// Eigene Wasserfarbe und Uferlinie, damit sie nicht wie Wege aussehen.
const WASSER = '#6cc4e0', UFER = '#2a6780';
RIV_BILD.forEach((pts) => {
  const pl = sample(pts, false, 40), out = pl.findIndex(([x, y]) => !inside(landPoly, x, y));
  const run = out < 0 ? pl : pl.slice(0, out), [ex, ey] = run[run.length - 1];
  const q = run.findLast(([x, y]) => Math.hypot(x - ex, y - ey) > 34) ?? run[0];
  const len = Math.hypot(ex - q[0], ey - q[1]) || 1, ux = (ex - q[0]) / len, uy = (ey - q[1]) / len;
  const P = (along, side) => `${f(ex + ux * along - uy * side)} ${f(ey + uy * along + ux * side)}`;
  const body = run.filter(([x, y]) => Math.hypot(x - ex, y - ey) > 24);
  const bank = (sign) => body.map(([x, y], i) => {
    const [ax, ay] = body[Math.max(0, i - 1)], [bx, by] = body[Math.min(body.length - 1, i + 1)];
    const l = Math.hypot(bx - ax, by - ay) || 1, h = (2.5 + 6.5 * i / (body.length - 1)) * sign;
    return `${f(x - (by - ay) / l * h)} ${f(y + (bx - ax) / l * h)}`;
  });
  const li = bank(1), re = bank(-1), rund = { stroke: UFER, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  L.push(path(`M${[...li, ...[...re].reverse()].join('L')}Z`, WASSER));
  L.push(path(`M${li.join('L')}`, 'none', rund), path(`M${re.join('L')}`, 'none', rund));
  L.push(path('M' + body.map(([x, y]) => `${f(x)} ${f(y)}`).join('L'), 'none', { stroke: '#dff6fb', 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: 0.8, 'stroke-dasharray': '5 48' }));
  const bankA = `M${P(-30, 9)}Q${P(-9, 10)} ${P(2, 21)}`, bankB = `M${P(-30, -9)}Q${P(-9, -10)} ${P(2, -21)}`;
  L.push(path(`${bankA}Q${P(9, 0)} ${P(2, -21)}Q${P(-9, -10)} ${P(-30, -9)}Z`, WASSER));
  L.push(path(bankA, 'none', rund), path(bankB, 'none', rund), path(`M${P(-4, 6)}Q${P(3, 0)} ${P(-4, -6)}`, 'none', { stroke: '#dff6fb', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
});
const trimNeu = ROUTE_NEU.map((seg, i) => {
  const [a, b] = [ORDER_NEU[i], ORDER_NEU[i + 1]]; const pl = sample(seg, false, 14);
  const outside = pl.filter(([x, y]) => [a, b].every((id) => { const [px, py] = P[id], [rx, ry] = patchR(id); return ((x - px) / rx) ** 2 + ((y - py) / ry) ** 2 > 1; }));
  const dec = outside.filter((_, k) => k % 3 === 0 || k === outside.length - 1);
  return { d: smooth(dec), from: dec[0], to: dec[dec.length - 1], pts: dec };
});
const landWege = trimNeu.slice(0, 6).map((t) => t.d);
const stubD = Object.values(STUBS).map((s) => smooth(s));
const strich = (d, c, w, o = {}) => path(d, 'none', { stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o });
stubD.forEach((d) => L.push(strich(d, INK, 17)));
landWege.forEach((d) => L.push(strich(d, INK, 21)));
stubD.forEach((d) => L.push(strich(d, '#e4cc94', 11)));
landWege.forEach((d) => { L.push(strich(d, '#ecd8a6', 15)); L.push(strich(d, '#f8ecc8', 3, { opacity: 0.7, 'stroke-dasharray': '2 11' })); });

// ---------- Objekte ----------
const O = (y, svg, x) => { if (x !== undefined && drop(x, y)) return; OBJ.push({ y, svg }); };
const nearRoute = (x, y, d = 36) => distPoly(routePoly, x, y) < d;
const free = (x, y, m = 22, rd = 38) => onLand(x, y, m) && !nearRoute(x, y, rd) && !placeAvoid(x, y) && !RIV.some((r) => distPoly(sample(r, false, 6), x, y) < 22);
function scatter(n, cx, cy, rx, ry, fn, { minD = 26, tries = 400, rd = 38, m = 22 } = {}) {
  const got = [];
  for (let t = 0; t < tries && got.length < n; t++) {
    const a = R() * 6.2832, r = Math.sqrt(R()); const x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r;
    if (!free(x, y, m, rd)) continue; if (got.some(([a2, b2]) => Math.hypot(a2 - x, b2 - y) < minD)) continue;
    got.push([x, y]); fn(x, y);
  }
  return got;
}
function mountain(x, y, w, h, base, dark, cap) {
  const j = rr(-0.1, 0.1) * w; let s = '';
  s += shadowOf(x + w * 0.1, y + 3, w * 0.5);
  s += ink(`M${f(x - w / 2)} ${f(y)}Q${f(x - w * 0.22)} ${f(y - h * 0.62)} ${f(x + j)} ${f(y - h)}Q${f(x + w * 0.2)} ${f(y - h * 0.6)} ${f(x + w / 2)} ${f(y)}Q${f(x)} ${f(y + 6)} ${f(x - w / 2)} ${f(y)}Z`, base, 3.2);
  s += path(`M${f(x + j)} ${f(y - h)}Q${f(x - w * 0.2)} ${f(y - h * 0.6)} ${f(x - w / 2 + 3)} ${f(y - 2)}L${f(x - w * 0.22)} ${f(y - 2)}Q${f(x - w * 0.1)} ${f(y - h * 0.5)} ${f(x + j)} ${f(y - h)}Z`, '#ffffff', { opacity: 0.3 });
  s += path(`M${f(x + j)} ${f(y - h)}Q${f(x + w * 0.2)} ${f(y - h * 0.6)} ${f(x + w / 2)} ${f(y)}Q${f(x + w * 0.2)} ${f(y + 4)} ${f(x - w * 0.02)} ${f(y + 3)}Q${f(x + w * 0.08)} ${f(y - h * 0.5)} ${f(x + j)} ${f(y - h)}Z`, dark, { opacity: 0.62 });
  if (cap) s += ink(`M${f(x + j - w * 0.16)} ${f(y - h * 0.68)}Q${f(x + j - w * 0.06)} ${f(y - h * 0.9)} ${f(x + j)} ${f(y - h)}Q${f(x + j + w * 0.08)} ${f(y - h * 0.84)} ${f(x + j + w * 0.13)} ${f(y - h * 0.66)}L${f(x + j + w * 0.05)} ${f(y - h * 0.72)}L${f(x + j - w * 0.02)} ${f(y - h * 0.62)}L${f(x + j - w * 0.08)} ${f(y - h * 0.72)}Z`, '#ffffff', 2.4);
  return s;
}
const shadowOf = (x, y, rx) => ell(x, y, rx, rx * 0.16, INK, { opacity: 0.2 });
// Gebirge Nord
const mound = (x, y, w, h) => shadowOf(x + w * 0.1, y + 3, w * 0.5) + ink(`M${f(x - w / 2)} ${f(y)}Q${f(x - w * 0.4)} ${f(y - h)} ${f(x - w * 0.05)} ${f(y - h * 0.95)}Q${f(x + w * 0.36)} ${f(y - h * 1.0)} ${f(x + w / 2)} ${f(y)}Q${f(x)} ${f(y + 6)} ${f(x - w / 2)} ${f(y)}Z`, '#c4b88a', 3) + path(`M${f(x + w * 0.1)} ${f(y - h * 0.9)}Q${f(x + w * 0.4)} ${f(y - h * 0.8)} ${f(x + w / 2)} ${f(y)}Q${f(x + w * 0.2)} ${f(y + 3)} ${f(x - w * 0.05)} ${f(y + 2)}Q${f(x + w * 0.3)} ${f(y - h * 0.4)} ${f(x + w * 0.1)} ${f(y - h * 0.9)}Z`, '#8a7e56', { opacity: 0.5 }) + path(`M${f(x - w * 0.3)} ${f(y - h * 0.55)}Q${f(x - w * 0.15)} ${f(y - h * 0.85)} ${f(x + w * 0.05)} ${f(y - h * 0.85)}`, 'none', { stroke: '#f0e6c0', 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: 0.8 }) + tuftS(x - w * 0.2, y - 6) + tuftS(x + w * 0.12, y - 10);
const tuftS = (x, y) => path(`M${f(x - 4)} ${f(y)}Q${f(x - 3)} ${f(y - 6)} ${f(x - 5)} ${f(y - 9)}Q${f(x - 1)} ${f(y - 6)} ${f(x)} ${f(y - 10)}Q${f(x + 1)} ${f(y - 5)} ${f(x + 5)} ${f(y - 8)}Q${f(x + 3)} ${f(y - 3)} ${f(x + 4)} ${f(y)}Z`, '#7a9a4a', { opacity: 0.9 });
const mt = (x, y, w, h, kind) => { if (kind === 'hill') { O(y, mound(x, y, w, h), x); return; } const c = { snow: ['#cdd8e0', '#6f8aa0', true], rock: ['#b0a898', '#6a6458', true], ash: ['#9a6a58', '#4a2a24', false], hill: ['#b8b078', '#6a6a3a', false] }[kind]; O(y, mountain(x, y, w, h, c[0], c[1], c[2]), x); };
[[760, 190, 120, 95, 'snow'], [800, 330, 100, 72, 'snow'], [930, 165, 110, 90, 'snow'], [980, 330, 86, 60, 'snow'], [700, 280, 90, 66, 'snow'], [1030, 140, 120, 80, 'rock'], [1130, 170, 140, 105, 'rock'], [1240, 130, 120, 84, 'rock'], [1210, 300, 100, 70, 'rock'], [1090, 330, 90, 58, 'rock'], [1490, 140, 120, 90, 'ash'], [1580, 170, 100, 74, 'ash'], [1520, 330, 100, 70, 'ash'], [1290, 330, 70, 50, 'rock'], [1660, 180, 110, 70, 'rock'], [680, 200, 80, 58, 'snow']].forEach((m) => { if (onLand(m[0], m[1] - 10, 6) && !placeAvoid(m[0], m[1] - 10, 0.85) && distPoly(routePoly, m[0], m[1]) > 26) mt(...m); });
// Hügel Südwest (Mine)
[[880, 800, 110, 56], [940, 870, 100, 50], [820, 840, 80, 46], [1120, 880, 90, 44], [880, 700, 90, 50], [770, 760, 80, 44]].forEach(([x, y, w, h]) => { if (onLand(x, y, 8) && !placeAvoid(x, y, 0.9) && distPoly(routePoly, x, y) > 30) mt(x, y, w, h, 'hill'); });
// Bäume
const T = [];
const tree = (name, x, y, s, o = {}) => { if (drop(x, y)) return; O(y, prop(name, x, y, s, o)); T.push({ name, x, y, s, o }); };
const grp = (nG, per, cx, cy, rx, ry, fn, o = {}) => scatter(nG, cx, cy, rx, ry, (x, y) => { for (let k = 0; k < per; k++) { const gx = x + rr(-30, 30), gy = y + rr(-20, 20); if (free(gx, gy, 20, 36)) fn(gx, gy); } }, { minD: 120, ...o });
// Wiese: Baumgruppen statt Einzelbäume
grp(7, 4, 1180, 560, 360, 250, (x, y) => tree(R() < 0.7 ? 'laubbaum' : 'busch', x, y, rr(0.42, 0.55)));
scatter(5, 1180, 560, 360, 250, (x, y) => tree('laubbaum', x, y, rr(0.45, 0.55)), { minD: 90 });
grp(2, 3, 1040, 600, 120, 100, (x, y) => tree('laubbaum', x, y, rr(0.42, 0.5)));
grp(6, 4, 880, 262, 270, 170, (x, y) => tree('tanne', x, y, rr(0.44, 0.55), { variant: 'schnee' }));
scatter(5, 880, 300, 220, 120, (x, y) => O(y, prop('fels', x, y, rr(0.5, 0.8), { variant: 'schnee' }), x), { minD: 60 });
scatter(7, 1400, 215, 290, 130, (x, y) => tree('kahlbaum', x, y, rr(0.38, 0.5)), { minD: 70 });
scatter(30, 1790, 380, 190, 240, (x, y) => tree(R() < 0.8 ? 'tanne' : 'kahlbaum', x, y, rr(0.46, 0.6), { mode: 'nacht', variant: null }), { minD: 34 });
scatter(4, 1790, 380, 150, 200, (x, y) => tree('kahlbaum', x, y, 0.5, { mode: 'nacht', variant: 'augen' }), { minD: 80 });
scatter(7, 1760, 660, 250, 170, (x, y) => O(y, (() => { const c = [['#e8741a', '#f2a83a'], ['#f2b02a', '#ffd45a']][R() < 0.5 ? 0 : 1]; const s = rr(0.6, 0.8); return shadow(x, y, 13 * s, 3.5, 0.25) + ink(`M${x - 3 * s} ${y}L${x - 2 * s} ${y - 14 * s}H${x + 3 * s}L${x + 4 * s} ${y}Z`, '#6b4524', 2.2) + inkE(x, y - 24 * s, 16 * s, 14 * s, c[0], 2.6) + ell(x - 5 * s, y - 28 * s, 8 * s, 6 * s, c[1]); })(), x), { minD: 60 });
grp(4, 3, 1480, 800, 240, 120, (x, y) => tree('laubbaum', x, y, rr(0.42, 0.5)));
grp(1, 4, 1520, 590, 40, 40, (x, y) => tree(R() < 0.7 ? 'laubbaum' : 'busch', x, y, rr(0.42, 0.55)), { minD: 10 });
grp(1, 4, 1130, 930, 40, 30, (x, y) => tree('laubbaum', x, y, rr(0.42, 0.52)), { minD: 10 });
grp(1, 3, 800, 560, 30, 30, (x, y) => tree('palme', x, y, rr(0.42, 0.52)), { minD: 10 });
scatter(5, 700, 610, 120, 170, (x, y) => tree('palme', x, y, rr(0.42, 0.55)), { minD: 70 });
scatter(8, 1030, 800, 220, 110, (x, y) => O(y, prop('fels', x, y, rr(0.5, 0.8)), x), { minD: 60 });
// Felder (Erntefest)
for (let i = 0; i < 6; i++) { const x = 1880 - i * 0, y = 520 + i * 0; }
const fields = [[1640, 560, 120, 60], [1840, 740, 80, 44], [1622, 626, 56, 32]];
fields.forEach(([x, y, w, h]) => { if (!onLand(x, y, 10)) return; let s = ink(`M${x - w} ${y}Q${x} ${y - h} ${x + w} ${y}Q${x} ${y + h * 0.8} ${x - w} ${y}Z`, '#f0cf6a', 3); for (let k = -4; k <= 4; k++) s += path(`M${f(x + k * w / 5 - 6)} ${f(y + 6)}Q${f(x + k * w / 5)} ${f(y - h * 0.6 * (1 - Math.abs(k) / 5))} ${f(x + k * w / 5 + 8)} ${f(y - h * 0.2)}`, 'none', { stroke: '#c8962a', 'stroke-width': 2.2, opacity: 0.9 }); O(y - 30, s); });
// Hütten und Weiler
const cottage = (x, y, w = 30, wall = '#fff3d2', roof = '#c2352b') => { const h = 20; let s = shadow(x + 5, y + 2, w * 0.6, 4.5, 0.28) + ink(`M${x - w / 2} ${y}L${x - w / 2} ${y - h}L${x + w / 2} ${y - h}L${x + w / 2} ${y}Z`, wall, 2.8) + ink(`M${x - w / 2 - 5} ${y - h + 3}L${x} ${y - h - 18}L${x + w / 2 + 5} ${y - h + 3}Z`, roof, 2.8) + ink(`M${x - 4} ${y}V${y - 11}H${x + 4}V${y}Z`, '#7a4520', 2) + rect(x + w / 2 - 12, y - 16, 6, 6, '#fff3d2', { stroke: INK, 'stroke-width': 1.6 }); lights.push([x + w / 2 - 9, y - 13]); return s; };
O(610, cottage(1010, 612, 28)); O(460, cottage(1335, 452, 30, '#fff3d2', '#2a6ab0'));
// Ruinen: verbrannte Höfe, Spuren der Horde
const ruin = (x, y, burning) => { let s = shadow(x + 4, y + 2, 20, 4, 0.3) + ink(`M${x - 18} ${y}L${x - 18} ${y - 12}L${x - 10} ${y - 20}L${x - 4} ${y - 10}L${x + 2} ${y - 16}L${x + 8} ${y - 8}L${x + 18} ${y - 12}L${x + 18} ${y}Z`, '#5a4a40', 2.8) + path(`M${x - 18} ${y}L${x - 18} ${y - 12}L${x - 10} ${y - 20}L${x - 6} ${y - 6}Z`, '#3a2a24', { opacity: 0.7 }) + path(`M${x - 22} ${y - 10}L${x + 4} ${y - 24}L${x + 20} ${y - 8}`, 'none', { stroke: '#2a1a14', 'stroke-width': 3, 'stroke-linecap': 'round' }); if (burning) { s += ink(`M${x + 4} ${y - 8}Q${x - 2} ${y - 18} ${x + 4} ${y - 28}Q${x + 6} ${y - 20} ${x + 12} ${y - 22}Q${x + 14} ${y - 14} ${x + 8} ${y - 8}Z`, '#ff8a2a', 1.6); addAnim({ kind: 'flame', x: x + 7, y: y - 9, s: 0.5 }); addAnim({ kind: 'rise', x: x + 6, y: y - 26, dark: 1 }); } return s; };
O(470, ruin(1085, 470, true)); O(752, ruin(1660, 760, true));
// Goblin-Lager (Zelte, Banner)
const tent = (x, y, c1, c2) => shadow(x + 3, y + 2, 20, 4, 0.3) + ink(`M${x - 20} ${y}L${x} ${y - 28}L${x + 20} ${y}Z`, c1, 2.8) + path(`M${x} ${y - 28}L${x + 20} ${y}L${x + 4} ${y}Z`, c2, { opacity: 0.5 }) + ink(`M${x - 5} ${y}Q${x} ${y - 12} ${x + 5} ${y}Z`, '#1a1010', 2);
const camp = (x, y) => { let s = tent(x - 24, y + 4, '#6a8a3a', '#2a4a1a') + tent(x + 18, y - 4, '#8a3a2a', '#4a1a14') + ink(`M${x} ${y + 16}V${y - 30}`, 'none', 3.5) + ink(`M${x} ${y - 30}L${x + 18} ${y - 25}L${x} ${y - 18}Z`, '#3d6a1a', 2.4) + circ(x + 7, y - 24, 2.2, '#fff3d2') + ink(`M${x + 30} ${y + 12}l4 -9l4 9z`, '#ff8a2a', 1.4); addAnim({ kind: 'flame', x: x + 34, y: y + 12, s: 0.45 }); addAnim({ kind: 'flag', x, y: y - 24, c: '#3d6a1a', s: 0.9 }); return s; };
O(300, camp(1600, 300)); O(700, camp(1250, 700));
// Fußspuren der Horde (grüne Abdrücke entlang des Wegs)
for (let i = 0; i < routeNeu.length - 1; i += 4) { if (Math.floor(i / 4) % 5 > 2) continue; const [x, y] = routeNeu[i], [x2, y2] = routeNeu[i + 1]; const nx = -(y2 - y), ny = x2 - x, l = Math.hypot(nx, ny) || 1; const s = (i / 4) % 2 ? 1 : -1; const px = x + nx / l * 22 * s, py = y + ny / l * 22 * s; if (!onLand(px, py, 12) || placeAvoid(px, py, 0.8)) continue; O(py - 2, `<path d="M${f(px - 3)} ${f(py)}l-3 -5M${f(px)} ${f(py)}l0 -7M${f(px + 3)} ${f(py)}l3 -5" fill="none" stroke="#3d6a1a" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>` + ell(px, py + 2, 4, 2.6, '#3d6a1a', { opacity: 0.7 })); }
// Wegweiser
const post = (x, y, dir = 1) => shadow(x, y + 1, 8, 2.5, 0.3) + ink(`M${x} ${y}V${y - 28}`, 'none', 3.5) + ink(`M${x - 2} ${y - 26}H${x + 16 * dir}L${x + 20 * dir} ${y - 21}L${x + 16 * dir} ${y - 16}H${x - 2}Z`, '#c88a4c', 2.2) + ink(`M${x + 2} ${y - 13}H${x - 14 * dir}L${x - 18 * dir} ${y - 8}L${x - 14 * dir} ${y - 3}H${x + 2}Z`, '#a9703d', 2.2);
[[1010, 410, 1], [1180, 245, -1], [1835, 520, -1], [1628, 830, 1], [826, 684, 1], [1468, 248, -1], [1120, 490, -1]].forEach(([x, y, d]) => O(y, post(x, y, d)));
// Brücken (über Flüsse, Weg kreuzt)
const bridgeAt = (rv, rpts) => { let best = [1e9, null]; const rs = sample(rv, false, 12); for (const [x, y] of routeNeu) { for (const [a, b] of rs) { const d = Math.hypot(x - a, y - b); if (d < best[0]) best = [d, [x, y]]; } } return best; };
const bridges = RIV.map((r) => bridgeAt(r)).filter((b) => b[0] < 14 && onLand(b[1][0], b[1][1], 30)).map((b) => b[1]);
bridges.forEach(([x, y]) => O(y + 1, shadow(x + 3, y + 22, 34, 6, 0.3) + ink(`M${x - 34} ${y - 19}H${x + 34}V${y + 19}H${x - 34}Z`, '#c88a4c', 2.8) + [1, 2, 3, 4, 5, 6, 7].map((k) => path(`M${x - 34 + k * 8.5} ${y - 16}V${y + 16}`, 'none', { stroke: '#7a4d27', 'stroke-width': 1.8, opacity: 0.8 })).join('') + ink(`M${x - 37} ${y - 23}H${x + 37}V${y - 17}H${x - 37}Z`, '#8a5326', 2.2) + ink(`M${x - 37} ${y + 17}H${x + 37}V${y + 23}H${x - 37}Z`, '#a9703d', 2.2) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => circ(x + a * 36, y + b * 21, 3.6, '#6e4528', { stroke: INK, 'stroke-width': 1.8 })).join('')));
// Lagerfeuer der Reisenden (zwischen Orten)
const campfire = (x, y) => { addAnim({ kind: 'flame', x, y: y - 2, s: 0.6 }); lights.push([x, y - 6, 'fire']); return shadow(x, y + 1, 9, 3, 0.3) + ink(`M${x - 8} ${y}L${x + 8} ${y - 4}M${x - 8} ${y - 4}L${x + 8} ${y}`, 'none', 3, { stroke: '#6e4528' }) + `<ellipse cx="${x - 12}" cy="${y + 4}" rx="3" ry="2" fill="#fff3d2" stroke="${INK}" stroke-width="1.4"/>`; };
O(300, campfire(1132, 244)); O(500, campfire(1815, 482));
// Steinkreis (uralte Steine, Hinweis auf den Fluch)
{ let s = ell(STEINE[0], STEINE[1], 44, 14, '#7a6a5c', { opacity: 0.35 }); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.2832, x = STEINE[0] + Math.cos(a) * 38, y = STEINE[1] + Math.sin(a) * 12; s += shadow(x + 2, y + 1, 7, 2.4, 0.3) + ink(`M${x - 5} ${y}L${x - 4} ${y - 17 - (i % 3) * 4}L${x + 1} ${y - 21 - (i % 2) * 3}L${x + 5} ${y - 14}L${x + 5} ${y}Z`, '#9a9486', 2.4); } O(STEINE[1] + 12, s); lights.push([STEINE[0], STEINE[1] - 6, 'curse']); }
// Kleines Ruinen-Tor / Brunnen am Weg Erntefest-Ring (Rastplatz)
// Pirat/Hafen: Segelschiffe, Seeungeheuer, Kompass, Wale
const ship = (x, y, s = 1, sail = '#fff3d2') => ({ kind: 'bob', x, y, s, parts: [['M-30 0Q0 22 30 0L24 -8H-24Z', '#8a5326', INK, 3], ['M-1 -8V-58', 'none', INK, 3.5], ['M-1 -54Q24 -42 22 -16H-1Z', sail, INK, 2.8], ['M-1 -50Q-22 -40 -20 -18H-1Z', sail, INK, 2.8], ['M-1 -58L-14 -62L-1 -66Z', '#c2352b', INK, 2]] });
[[330, 640, 0.9, '#fff3d2'], [420, 560, 0.85, '#fff3d2'], [2160, 780, 1, '#fff3d2'], [2250, 300, 0.9, '#fff3d2'], [300, 220, 0.9, '#fff3d2'], [1500, 1040, 0.9, '#fff3d2'], [760, 1010, 0.85, '#d9b0a0']].forEach(([x, y, s, c]) => addAnim(ship(x, y, s, c)));
// Seeungeheuer (Schlange) unten
{ let s = ''; const x0 = 1500, y0 = 985; s += ell(x0 + 40, y0 + 8, 120, 14, '#6faba2', { opacity: 0.6 }); [[0, 0, 26], [64, 4, 30], [128, 0, 24]].forEach(([dx, dy, r]) => { s += ink(`M${x0 + dx - r} ${y0 + 8}Q${x0 + dx} ${y0 - r * 1.6} ${x0 + dx + r} ${y0 + 8}Z`, '#4fa088', 3) + path(`M${x0 + dx - r * 0.5} ${y0 - r * 0.5}Q${x0 + dx} ${y0 - r * 1.2} ${x0 + dx + r * 0.2} ${y0 - r * 0.9}`, 'none', { stroke: '#9fe0c0', 'stroke-width': 3, 'stroke-linecap': 'round' }); }); s += ink(`M${x0 + 172} ${y0 + 8}Q${x0 + 170} ${y0 - 46} ${x0 + 190} ${y0 - 54}Q${x0 + 214} ${y0 - 56} ${x0 + 210} ${y0 - 40}Q${x0 + 192} ${y0 - 40} ${x0 + 196} ${y0 + 8}Z`, '#4fa088', 3) + circ(x0 + 198, y0 - 48, 3.2, '#fff3d2', { stroke: INK, 'stroke-width': 1.6 }) + circ(x0 + 199, y0 - 48, 1.2, INK); L.push(s); }
// Wal im Westen (Rücken)
L.push(ell(300, 500, 70, 12, '#6faba2', { opacity: 0.5 }), ink('M232 504Q262 470 322 478Q362 484 372 504Z', '#5a7a98', 3), path('M262 482Q300 474 338 484', 'none', { stroke: '#a9c8de', 'stroke-width': 3, 'stroke-linecap': 'round' }), ink('M356 484Q376 462 392 470Q378 482 376 496Z', '#5a7a98', 2.6));
addAnim({ kind: 'rise', x: 300, y: 474, water: 1 });
// Kompassrose
{ let s = ell(480, 965, 82, 82, '#fff3d2', { opacity: 0.5 }) + circ(480, 965, 70, 'none', { stroke: INK, 'stroke-width': 3 }) + circ(480, 965, 56, 'none', { stroke: INK, 'stroke-width': 2 });
  const pts = (a, r) => [480 + Math.sin(a) * r, 965 - Math.cos(a) * r];
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; const t = pts(a, 78), l = pts(a - 0.32, 16), r = pts(a + 0.32, 16); s += ink(`M${f(t[0])} ${f(t[1])}L${f(r[0])} ${f(r[1])}L480 965Z`, i % 2 ? '#c88a4c' : '#c2352b', 2.4) + ink(`M${f(t[0])} ${f(t[1])}L${f(l[0])} ${f(l[1])}L480 965Z`, '#fff3d2', 2.4); }
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; const t = pts(a, 50), l = pts(a - 0.3, 12), r = pts(a + 0.3, 12); s += ink(`M${f(t[0])} ${f(t[1])}L${f(l[0])} ${f(l[1])}L480 965L${f(r[0])} ${f(r[1])}Z`, '#d9b868', 2); }
  s += circ(480, 965, 6, '#f2c14e', { stroke: INK, 'stroke-width': 2.5 }) + ink('M480 881L473 897H487Z', '#2a6ab0', 2.4); L.push(s); }
// Kleine Inseln und Eisberge am Rand (für breite Fenster)
[[2210, 560, 70, 30, '#f0d890'], [250, 880, 56, 24, '#f0d890'], [2230, 130, 80, 30, '#fbfdff'], [150, 330, 70, 28, '#fbfdff'], [1420, 1060, 0, 0, null]].forEach(([x, y, a, b, c]) => { if (!c) return; L.push(ell(x, y + 6, a * 1.3, b * 1.4, '#bfe8dc', { opacity: 0.55 }), ink(blob(x, y, a, b, 10, 0.08), c, 3.2)); if (c === '#f0d890') L.push(prop('palme', x - 10, y + 2, 0.5)); else L.push(prop('tanne', x, y + 2, 0.4, { variant: 'schnee' })); });
// Orte: Miniaturen NICHT in der Szene, sondern je Ort eine Datei (Ursprung = Anker)
const SVGKOPF = (vb) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${vb[2]}" height="${vb[3]}">`;
const MINI_VB = [-180, -170, 360, 260];
const placeLights = {}; const orteAnims = {};
for (const id of [...ORDER, 'xmas']) {
  const r = PLACES[id]();
  fs.writeFileSync(OUT + `orte/${id}.svg`, `${SVGKOPF(MINI_VB)}\n${r.svg}\n</svg>\n`);
  placeLights[id] = r.lights.map(([a, b, k]) => [f(a), f(b), k || 'win']);
  orteAnims[id] = r.anims;
}
placeLights.race = [[-76, -46, 'win'], [76, -46, 'win'], [88, 4, 'win'], [-40, -38, 'win'], [40, -38, 'win']];
P.race = [INSELN.race[0], INSELN.race[1]];
OBJ.sort((a, b) => a.y - b.y).forEach((o) => L.push(o.svg));
fs.writeFileSync(OUT + 'weltkarte-scene.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(' ')}" width="2400" height="1200">\n${L.join('\n')}\n</svg>\n`);
console.log('scene', L.join('').length, 'objs', OBJ.length, 'anims', anims.length, 'bridges', bridges.length);

// ---------- Akt-2-Delta ----------
const D = { props: [], wash: [], light: [], curse: [] };
T.forEach(({ name, x, y, s, o }) => { if ((o.mode ?? 'tag') === 'tag') D.props.push(prop(name, x, y, s, { ...o, mode: 'nacht' })); });
D.wash.push(rect(-500, -400, 3400, 1900, '#1a1650', { opacity: 0.58 }));
D.wash.push(ell(1200, 520, 800, 480, '#4a1a78', { opacity: 0.12 }));
// Mond
D.light.push(circ(900, 30, 44, '#fff3c8', { opacity: 0.16 }), circ(900, 30, 30, '#fff3c8', { opacity: 0.22 }), circ(900, 30, 22, '#fff8dc', { stroke: INK, 'stroke-width': 3 }), circ(893, 24, 4, '#e8dca8', { opacity: 0.7 }), circ(908, 37, 3, '#e8dca8', { opacity: 0.7 }));
// Fluchrisse vom Vulkan zu allen Orten (breiten sich aus)
const vein = (id, i) => { const [vx, vy] = P.volcano, [tx, ty] = P[id]; const ang = Math.atan2(ty - vy, tx - vx); const sx = vx + Math.cos(ang) * 60, sy = vy + 40 + Math.sin(ang) * 14; const L2 = Math.hypot(tx - sx, ty - sy) - 95; const pts = [[sx, sy]]; for (let k = 1; k <= 6; k++) { const t = k / 6; const w = Math.sin(t * 9 + i * 2) * 26 * Math.min(1, t * 3); pts.push([sx + Math.cos(ang) * L2 * t - Math.sin(ang) * w, sy + Math.sin(ang) * L2 * t + Math.cos(ang) * w]); } return smooth(pts); };
['graveyard', 'ice', 'meadow', 'fork', 'mine', 'coast'].forEach((id, i) => { const d = vein(id, i); D.curse.push(path(d, 'none', { stroke: '#7a2ab8', 'stroke-width': 16, 'stroke-linecap': 'round', opacity: 0.28 }), path(d, 'none', { stroke: '#b060ff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.75 }), path(d, 'none', { stroke: '#f0d0ff', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0.9, 'stroke-dasharray': '30 14' })); });
// Lichter: Fenster/Feuer warm, Fluch violett, Friedhof grün
const warm = [];
lights.forEach(([x, y, k]) => { if (k === 'curse') D.light.push(circ(x, y, 26, '#b060ff', { opacity: 0.3 }), circ(x, y, 8, '#f0d0ff', { opacity: 0.8 })); else if (k === 'fire') D.light.push(circ(x, y, 26, '#ff9a2a', { opacity: 0.25 })); else D.light.push(circ(x, y, 10, '#ffb84a', { opacity: 0.22 }), circ(x, y, 3.6, '#ffd45a')); });
// Augenpaare im Wald, Irrlichter, verfluchte Pfützen
for (let i = 0; i < 16; i++) { const x = rr(1650, 1920), y = rr(260, 520); if (!onLand(x, y, 20) || placeAvoid(x, y, 0.8)) { i--; continue; } D.light.push(circ(x - 3, y, 2.2, '#e6ff6a'), circ(x + 3, y, 2.2, '#e6ff6a'), circ(x, y, 8, '#9be85a', { opacity: 0.18 }));
  if (i > 12) break; }
for (let i = 0; i < 18; i++) { const x = rr(700, 1900), y = rr(120, 920); if (!onLand(x, y, 24) || placeAvoid(x, y, 0.8) || nearRoute(x, y, 30)) continue; D.curse.push(ell(x, y, rr(20, 44), rr(6, 12), '#6a2ab0', { opacity: 0.35 })); }
// Nacht-Aufsatz je Ort (Ursprung = Anker)
function nachtOrt(id) {
  const o = [], [rx, ry] = id === 'race' ? [118, 56] : patchR(id);
  o.push(ell(0, 6, rx + 20, ry + 18, '#ffb347', { opacity: 0.1 }), ell(0, 6, rx * 0.6, ry * 0.6, '#ffb347', { opacity: 0.1 }));
  placeLights[id].forEach(([x, y, k]) => { if (k === 'win') o.push(circ(x, y, 12, '#ffb84a', { opacity: 0.22 }), circ(x, y, 4.5, '#ffd45a')); else if (k === 'green') o.push(circ(x, y, 18, '#9be85a', { opacity: 0.25 }), circ(x, y, 5, '#d8ff8a')); else if (k === 'beam') o.push(path(`M${x} ${y}L${x - 170} ${y - 34}L${x - 170} ${y + 10}Z`, '#ffe27a', { opacity: 0.2 }), path(`M${x} ${y}L${x + 150} ${y - 24}L${x + 150} ${y + 8}Z`, '#ffe27a', { opacity: 0.12 }), circ(x, y, 14, '#ffe27a', { opacity: 0.5 })); else if (k === 'star') o.push(circ(x, y, 16, '#ffd45a', { opacity: 0.4 })); });
  if (id === 'volcano') o.push(ell(-74, 8, 50, 26, '#4a3430', { stroke: INK, 'stroke-width': 3 }), ell(-74, 12, 30, 12, '#2a1a16'), circ(-86, 10, 4, '#f2c14e', { stroke: INK, 'stroke-width': 1.2 }), circ(-66, 14, 3.4, '#ffe27a', { stroke: INK, 'stroke-width': 1.2 }), circ(0, -96, 60, '#ff7a1f', { opacity: 0.3 }), circ(0, -96, 30, '#ffb84a', { opacity: 0.5 }), ell(0, -98, 24, 8, '#ffd45a'), ell(-12, 6, 34, 10, '#ff7a1f', { opacity: 0.35 }), ink('M-62 12Q-56 6 -48 12', 'none', 2.2, { stroke: '#ffd45a' }), circ(-44, 11, 2.8, '#ffd45a'), circ(-44, 11, 6, '#ff9a2a', { opacity: 0.4 }));
  else if (id !== 'xmas') o.push(ell(0, 6, 124, 52, '#7a2ab8', { opacity: 0.16 }));
  fs.writeFileSync(OUT + `orte/${id}-nacht.svg`, `${SVGKOPF(MINI_VB)}\n${o.join('\n')}\n</svg>\n`);
}
[...ORDER, 'xmas'].forEach(nachtOrt);
const delta = (name, arr) => `<g data-part="${name}">\n${arr.join('\n')}\n</g>`;
fs.writeFileSync(OUT + 'weltkarte-akt2-delta.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(' ')}" width="2400" height="1200">\n${delta('props-nacht', D.props)}\n${delta('wash', D.wash)}\n${delta('lichter', D.light)}\n${delta('fluch', D.curse)}\n</svg>\n`);

// ---------- Daten ----------
// Wolken
const cloudD = (cx, cy, r) => [[-1.1, 0.2, 0.7], [-0.4, -0.35, 0.9], [0.5, -0.2, 0.85], [1.2, 0.2, 0.65], [0, 0.35, 0.95]].map(([a, b, k]) => { const rr2 = r * k, x = cx + a * r, y = cy + b * r; return `M${f(x - rr2)} ${f(y)}a${f(rr2)} ${f(rr2)} 0 1 0 ${f(2 * rr2)} 0a${f(rr2)} ${f(rr2)} 0 1 0 ${f(-2 * rr2)} 0Z`; }).join('');
[[560, 60, 34], [1700, 30, 40], [250, 560, 30], [2200, 150, 36], [330, 980, 34], [2150, 470, 38], [1000, 1040, 32], [2050, 1000, 30]].forEach(([x, y, r], i) => anims.push({ kind: 'cloud', x, y, s: 1, dur: 60 + i * 9, delay: -i * 11, parts: [[cloudD(0, 0, r), '#fffaf0', 'none', 0, 0.78]], shade: [cloudD(14, 52, r), '#2b1a10', 0.1] }));
const PARTS = {
  rise: (a) => [[`M-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z M3 -7a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z`, a.ghost ? '#d8ffd0' : a.dark ? '#4a4040' : a.big ? '#8a7a70' : '#e9e0d0', 'none', 0, a.ghost ? 0.7 : 0.9]],
  flame: () => [['M0 0Q-9 -8 -3 -22Q0 -13 6 -16Q11 -6 0 0Z', '#ff8a2a', INK, 2.4], ['M0 -1Q-4 -5 -1 -12Q2 -8 4 -9Q5 -3 0 -1Z', '#ffd45a', 'none', 0]],
  flag: (a) => [['M0 0L18 5L0 12Z', a.c || '#ff8a2a', INK, 2.2]],
};
const anims2 = anims.map((a, i) => { const k = a.kind; const o = { id: 'a' + i, ...a }; if (!o.parts) o.parts = PARTS[k](a); o.parts = o.parts.map(([d, fill, stroke, sw, op]) => ({ d, f: fill, s: stroke, w: sw || 0, o: op ?? 1 })); o.s = a.s ?? (a.big ? 2.4 : a.small ? 0.7 : 1); o.dur = a.dur ?? ({ rise: 4.5, flame: 0.9, flag: 1.4, bob: 4.2, spin: 6, cloud: 60 }[k]); o.delay = a.delay ?? -Math.round(R() * 40) / 10; if (a.shade) o.shade = { d: a.shade[0], f: a.shade[1], o: a.shade[2] }; return o; });
// Wolkenbänke (V2-Idee, hier variiert je Ort): Nebel Tag, Fluchwolke mit roten Augen Akt 2
const TINT = { ice: ['#f4f8fb', '#e1ebf3'], volcano: ['#f6efe6', '#e8dccf'], graveyard: ['#eef0f1', '#d9dee3'], fork: ['#fbf3e0', '#efe3c4'], race: ['#fbf7ee', '#e9ecf0'], mine: ['#f1f1ee', '#dcdcd6'], pirates: ['#f2fafb', '#d9ecf0'], coast: ['#f9f5ef', '#e6e8ee'], meadow: ['#fbf7ee', '#e9ecf0'], 'frei-ost': ['#f4efe0', '#e2dac4'], 'frei-sued': ['#f4efe0', '#e2dac4'], 'frei-west': ['#f4efe0', '#e2dac4'] };
function wolkenbank(id, akt) {
  const [x, y] = P[id] ?? FREI_LAND[id], [rx] = patchR(id); const r = (() => { let a = (x * 7 + y * 3 + 17) >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })();
  const o = [], spread = Math.max(88, Math.min(128, rx * 0.8 + 10)), flat = id === 'race' || id === 'coast', tint = TINT[id];
  const top = akt === 1 ? tint[0] : '#7a6a9a', mid = akt === 1 ? tint[1] : '#54447a', low = akt === 1 ? '#c3d0db' : '#3a2e58';
  const puffs = [], n = 6 + Math.floor(r() * 5);
  for (let k = 0; k < n; k++) { const t = k / (n - 1), arch = Math.sin(t * Math.PI); puffs.push([x + (t - 0.5) * spread * 2.1 + (r() - 0.5) * 30, y + 14 - arch * (flat ? 18 : 34) + (r() - 0.5) * 16, (flat ? 30 : 36) + r() * 28 + arch * 14]); }
  puffs.push([x + (r() - 0.5) * 50, y - (flat ? 8 : 24) - r() * 14, 48 + r() * 24]);
  const sat = []; for (let k = 0; k < 2 + Math.floor(r() * 3); k++) { const a = r() * 6.28; sat.push([x + Math.cos(a) * (spread * 1.2 + 20 + r() * 34), y + Math.sin(a) * 30 + 22, 13 + r() * 14]); }
  const all = [...puffs, ...sat];
  o.push(ell(x + 16, y + 70, spread * 1.1, 22, akt === 1 ? '#3c5064' : '#0a051e', { opacity: akt === 1 ? 0.16 : 0.3 }));
  o.push(ell(x, y + 30, spread * 1.05 + 6, 36, INK)); all.forEach(([a, b, c]) => o.push(circ(a, b, c + 3.5, INK)));
  o.push(ell(x, y + 30, spread * 1.05 + 2, 32, low)); all.forEach(([a, b, c]) => o.push(circ(a, b, c, low)));
  all.forEach(([a, b, c]) => o.push(circ(a - c * 0.06, b - c * 0.14, c * 0.9, mid)));
  all.forEach(([a, b, c]) => o.push(circ(a - c * 0.16, b - c * 0.3, c * 0.62, top)));
  if (akt === 2 && !id.startsWith('frei')) { const m = 3 + Math.floor(r() * 4); puffs.slice(0, m + 2).forEach(([a, b, c], k) => { const e = 2.6 + (k % 3); [0, 11].forEach((dx) => o.push(circ(a + c * 0.2 + dx, b + c * 0.2, e, '#ff5a6a', { stroke: INK, 'stroke-width': 1.1 }))); }); }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(' ')}" width="2400" height="1200">\n${o.join('\n')}\n</svg>\n`;
}
ORDER_NEU.slice(1).forEach((id) => { fs.writeFileSync(OUT + `nebel-${id}.svg`, wolkenbank(id, 1)); fs.writeFileSync(OUT + `fluch-${id}.svg`, wolkenbank(id, 2)); });
// Freie Gebiete im Land: duenner Dunst ohne Kontur, damit sie hinter gesperrte Orte zuruecktreten (das Schild ist orte/frei-insel.svg)
function freiDunst(id, nacht) {
  const [x, y] = FREI_LAND[id], c = nacht ? '#b9a8e0' : '#f6efdc', w = nacht ? '#d8ccf4' : '#ffffff', k = nacht ? 0.62 : 1;
  const o = [[0, 12, 96, 30, 0.3], [-46, 2, 48, 16, 0.34], [40, 20, 56, 17, 0.34], [10, -14, 40, 13, 0.24], [-92, 28, 24, 8, 0.32], [100, -2, 22, 7, 0.3]].map(([dx, dy, rx, ry, op]) => ell(x + dx, y + dy, rx, ry, c, { opacity: Math.round(op * k * 100) / 100 }));
  [[-70, 6, 1], [26, 30, 1], [44, -10, 0.8]].forEach(([dx, dy, s]) => o.push(path(`M${f(x + dx)} ${f(y + dy)}q${f(12 * s)} ${f(-9 * s)} ${f(24 * s)} 0t${f(24 * s)} 0`, 'none', { stroke: w, 'stroke-width': 3, 'stroke-linecap': 'round', opacity: Math.round(60 * k) / 100 })));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(' ')}" width="2400" height="1200">\n${o.join('\n')}\n</svg>\n`;
}
Object.keys(FREI_LAND).forEach((id) => { fs.writeFileSync(OUT + `nebel-${id}.svg`, freiDunst(id, false)); fs.writeFileSync(OUT + `fluch-${id}.svg`, freiDunst(id, true)); });
// Dunst ueber gesperrten Inseln (Ursprung = Anker): Miniatur bleibt schemenhaft sichtbar
function dunst(nacht) {
  const [c, c2, rand] = nacht ? ['#54447a', '#7a6a9a', '#3a2e58'] : ['#f6efdc', '#fffaf0', '#c3d0db'];
  const o = [ell(0, -14, 108, 58, c, { opacity: 0.45 }), ell(-12, -26, 80, 36, c2, { opacity: 0.4 })];
  const puffs = [[-92, 20, 24], [-62, 32, 30], [-24, 40, 24], [34, 40, 28], [72, 30, 32], [100, 14, 22]];
  puffs.forEach(([x, y, r]) => o.push(circ(x, y, r + 3, INK)));
  puffs.forEach(([x, y, r]) => o.push(circ(x, y, r, rand)));
  puffs.forEach(([x, y, r]) => o.push(circ(x - 2, y - 4, r * 0.86, c), circ(x - 5, y - 8, r * 0.55, c2)));
  [[-70, -38, 30, 0.55], [52, -52, 36, 0.5], [6, -22, 34, 0.42], [86, -18, 24, 0.55], [-30, 4, 30, 0.4]].forEach(([x, y, r, op]) => o.push(ell(x, y, r * 1.35, r * 0.62, c2, { opacity: op })));
  return `${SVGKOPF(MINI_VB)}\n${o.join('\n')}\n</svg>\n`;
}
fs.writeFileSync(OUT + 'dunst-insel.svg', dunst(false)); fs.writeFileSync(OUT + 'dunst-insel-nacht.svg', dunst(true));
// Freier Inselplatz: Wegweiser mit Fragezeichen, etwas Dunst
{ const o = [ell(0, 4, 46, 12, '#f6efdc', { opacity: 0.55 }), shadow(4, 8, 14, 4, 0.3), ink('M0 8V-30', 'none', 6), path('M0 8V-30', 'none', { stroke: '#a0683c', 'stroke-width': 2.5 }), ink('M-17 -52Q0 -57 17 -52L16 -28Q0 -24 -16 -28Z', '#c88a4c', 3), path('M-6 -44Q-6 -50 0 -50Q7 -50 7 -44Q7 -40 1 -38L1 -35', 'none', { stroke: INK, 'stroke-width': 3.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }), circ(1, -30.5, 2.4, INK), ink('M16 8Q18 -1 26 2Q33 3 32 9Q24 12 16 8Z', '#b0a898', 2.4), ink('M-30 9Q-28 3 -21 5Q-17 7 -18 10Q-25 12 -30 9Z', '#b0a898', 2.2), ell(-26, 10, 20, 7, '#f6efdc', { opacity: 0.7 }), ell(30, 11, 18, 6, '#f6efdc', { opacity: 0.6 })];
  fs.writeFileSync(OUT + 'orte/frei-insel.svg', `${SVGKOPF(MINI_VB)}\n${o.join('\n')}\n</svg>\n`); }
// Fackeln am Weg (Akt 2)
const fackeln = trimNeu.map((t) => { const pl = sample(t.pts, false, 6); const out = []; let acc = 0; for (let i = 1; i < pl.length; i++) { const dx = pl[i][0] - pl[i - 1][0], dy = pl[i][1] - pl[i - 1][1], l = Math.hypot(dx, dy); acc += l; if (acc > 92) { acc = 0; out.push([f(pl[i][0] - dy / l * 18), f(pl[i][1] + dx / l * 18)]); } } return out; });
// Ortsdaten: Anker, Typ, Datei, Animationen und Lichter relativ zum Anker
const fertig = (a, i) => { const o = { ...a }; o.parts = (o.parts ?? PARTS[o.kind](o)).map((p) => Array.isArray(p) ? { d: p[0], f: p[1], s: p[2], w: p[3] || 0, o: p[4] ?? 1 } : p); o.s = a.s ?? (a.big ? 2.4 : a.small ? 0.7 : 1); o.dur = a.dur ?? { rise: 4.5, flame: 0.9, flag: 1.4, bob: 4.2, spin: 6, cloud: 60 }[a.kind]; o.delay = a.delay ?? -((i * 7) % 40) / 10; return o; };
const orteDaten = {};
[...ORDER_NEU, 'race', 'xmas'].forEach((id) => { orteDaten[id] = { x: P[id][0], y: P[id][1], name: id === 'race' ? 'Grand-Prix-Insel' : NAMES[id], typ: id === 'race' ? 'special' : id === 'xmas' ? 'event' : 'route', patch: id === 'race' ? [92, 44] : patchR(id), massstab: id === 'race' ? INSELN.race[4] : 1, datei: `orte/${id}.svg`, nachtDatei: `orte/${id}-nacht.svg`, nebel: ORDER_NEU.indexOf(id) > 0 ? `nebel-${id}.svg` : null, animationen: orteAnims[id].map(fertig), lichter: placeLights[id] }; });
Object.entries(INSELN).forEach(([id, [x, y, rx, ry, m]]) => { if (id !== 'race') orteDaten[id] = { x, y, typ: 'frei-insel', patch: [rx, ry], massstab: m, datei: 'orte/frei-insel.svg' }; });
const motion = { hinweis: 'Weltkarte V3b "Das Lindenreich" (erweiterbar). Ebenen: Szene, Miniaturen nach y sortiert (orte[id].datei am Anker, Massstab), Delta (Akt 2), Nacht-Aufsaetze (orte[id].nachtDatei), Wege/Animationen/Fahnen, Wolken/Dunst, Schilder. Koordinaten in Szene-Einheiten, viewBox 0 -100 2400 1200; sichere Zone 400..2000 x 0..1000 (alle Orte, Wege, Beschriftung). Skalierung s = min(W/1600, H/1000), die Szene wird mittig auf (1200,500) gelegt. Animationen: Klassen wie Wiese/Küstenwacht (spin, rise, flame, flag, bob), neu: cloud, fogdrift, march. prefers-reduced-motion: alle stehen.', szene: 'weltkarte-scene.svg', delta: 'weltkarte-akt2-delta.svg', viewBox: VB,
  klassen: { spin: { periode_s: 6, bewegung: '360 Grad linear, Pivot (0,0) der Figur; je Eintrag dur', quelle: 'Wiese motion.json (spin)' }, rise: { periode_s: 4.5, bewegung: 'Deckkraft 0 -> 0.9 (bei 15 %) -> 0; Verschiebung (0,0) -> (6,-40); Maßstab 0.6 -> 1.6', quelle: 'Wiese rise' }, flame: { periode_s: 0.9, bewegung: 'Maßstab (1,1) -> (0.85,1.2) -> (1.1,0.9), Pivot unten', quelle: 'Lagerfeuer-Flackern' }, flag: { periode_s: 1.4, bewegung: 'Maßstab (1,1) -> (0.88,1.1)', pivot: 'Mastseite (0,0)', quelle: 'Wiese wave' }, bob: { periode_s: 4.2, bewegung: 'Verschiebung y 0 -> 4 px, Drehung -2 -> 2 Grad', quelle: 'Piraten Schiff' }, cloud: { periode_s: '60-120', bewegung: 'Verschiebung x -60 -> +60 px linear hin und zurück, Deckkraft 0.82, Schatten 0.1 unter der Wolke', quelle: 'neu' }, fogdrift: { periode_s: 9, bewegung: 'Verschiebung x -10 -> 10 Einheiten, Deckkraft 0.62-0.95', quelle: 'neu (Nebel)' }, march: { periode_s: 1.2, bewegung: 'stroke-dashoffset 0 -> -27 (Strichfolge 16 11), nur der nächste Wegabschnitt', quelle: 'neu' } },
  miniaturViewBox: MINI_VB, orte: orteDaten,
  freieGebiete: Object.fromEntries(Object.entries(FREI_LAND).map(([id, [x, y]]) => [id, { x, y, typ: 'frei-land', patch: [118, 56], datei: 'orte/frei-insel.svg', massstab: 0.8, nebel: `nebel-${id}.svg`, fluch: `fluch-${id}.svg`, abzweigung: smooth(STUBS[id]) }])),
  specials: { race: { bonusNachSiegen: 3, hinweisGesperrt: 'Nach 3 Siegen', dunst: 'dunst-insel.svg', dunstNacht: 'dunst-insel-nacht.svg' } },
  route: trimNeu.map((t, i) => ({ von: ORDER_NEU[i], nach: ORDER_NEU[i + 1], d: t.d, von_punkt: t.from.map(f), nach_punkt: t.to.map(f), wagen: (t.pts[Math.min(5, t.pts.length - 1)] || t.from).map(f), fackeln: fackeln[i] })), animationen: anims2.filter((a) => !a.place),
  drache: { datei: 'figures/drache.svg (V2)', viewBox: '-100 -76 214 96', massstab: 1.5, bahn: { mitte: [1330, 330], rx: 340, ry: 70, periode_s: 20, x: 'cos, ease-in-out sinus, alternate je Halbperiode, Verzögerung 0', y: 'cos, Verzögerung -3/4 Periode', spiegeln: 'scaleX(-1) in der zweiten Halbperiode (er fliegt nach links)' }, wippen: { dy: 6, periode_s: 1.2 }, vorbote_akt1: { art: 'schwarzer Schatten, Deckkraft 0.14, Maßstab 0.9, quert die Karte in 50 s von x 700 nach x 2100 bei y 330, nur Silhouette, kein Feuer', quelle: 'dieselbe Figur' }, feuer: { datei: 'figures/feuer-stoss.svg (Index Vulkan neu)', viewBox: '-70 -70 140 140', anker_im_drachen: [86, 4], takt_s: 10, quelle: 'config.js VOLCANO_MOTION.feuerstoss, painted-volcano.js', keys: [[0, 0, 0.2], [0.06, 0, 0.2], [0.2, 1, 1], [0.25, 1, 1.06], [0.3, 1, 1], [0.4, 0, 0.8], [1, 0, 0.8]], keys_form: 'Anteil des Takts -> [Deckkraft, Maßstab]', laenge_einheiten: 84, massstab: 1.2, lichthof: { radius_einheiten: 64, farbe: 'rgba(255,170,60,.5)', folgt: 'Deckkraft des Feuerstoßes', nie_ueber: 'Plaketten und Schilder (liegt unter ihnen), verdeckt keinen Ort' }, nur: 'Akt 2 regelmäßig; Akt 1 kein Feuer' }, reducedMotion: 'Drache und Feuer stehen still, Drache in Akt 2 an Position (1330,330), kein Feuer, Schatten in Akt 1 entfällt' },
  figuren_v2: { siegesfahne: 'v2 figures/siegesfahne.svg, Fuß (14,72) von 70x78, Maßstab 0.8', wagen: 'v2 figures/wagen.svg, Fuß (44,70) von 108x80, Maßstab 0.85, wippt 3 px / 0.6 s', leuchtfeuer: 'v2 figures/leuchtfeuer.svg, Fuß (62,96) von 124x100, Maßstab 0.8 (Akt 2 statt Fahne)' }, nebel_dateien: 'nebel-<anker>.svg und fluch-<anker>.svg (Wolkenbank, ink-Kontur, absolute Szene-Koordinaten), Drift dx 14 in 22 s, je Anker +2.6 s Versatz; Dunst-Dateien (Anker-Koordinaten) gleiche Drift',
  weg_stil: { fertig: 'Rand ink 10, Linie #d8362b 6, Strichfolge 16 11, runde Enden', naechster: 'wie fertig, Striche laufen (march), Goldglanz um das Ziel', gesperrt: 'cream 0.35, Strichfolge 4 12, unter dem Nebel' },
};
fs.writeFileSync(OUT + 'weltkarte-motion.json', JSON.stringify(motion, null, 1));
fs.writeFileSync(OUT + 'data.json', JSON.stringify({ viewBox: VB, places: Object.fromEntries(Object.entries(orteDaten).map(([id, o]) => [id, [o.x, o.y]]).concat(Object.entries(FREI_LAND))), order: ORDER_NEU, specials: ['race', 'xmas'], frei: { land: Object.keys(FREI_LAND), inseln: ['frei-nw', 'frei-no', 'frei-sw'] }, names: { ...NAMES, race: 'Grand-Prix-Insel' }, bridges }, null, 1));
