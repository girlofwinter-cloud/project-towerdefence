// B-196: Eiswelt im Albtraum (Stil C kalt), Bauvorlage docs/design/elemente/Karte-Eiswelt-Albtraum.md. Nur Optik.
// Formen in Fläche-px der Bauvorlage, hier mit SC auf Entwurfs-px gebracht. Weg, Hindernisse und Bauplätze aus MAPS.ice.
import { MAPS, TILE, PAINTED_STYLE, PAINTED_PALETTE } from '../config.js';
import { flowLines, offsetLine } from './flow.js';

const SC = 1.1875;                  // Fläche-px -> Entwurfs-px
const U = PAINTED_STYLE.unit;       // Kachel in Entwurfs-px
const K = TILE / U;                 // Entwurfs-px -> Spiel-px
const OL = '#2b1a10';               // ink
const ex = (x) => (x - 160) * SC;   // Fläche-px -> Entwurfs-px (Feld ab 0,0)
const ey = (y) => (y - 64) * SC;
const r1 = (v) => Math.round(v * 10) / 10;

// Form aus Fläche-px; k = Maßstab Fläche -> Entwurf (Hindernisse: so, dass mit PAINTED_STYLE.obstacle* der Vorlagen-Maßstab entsteht)
const form = (w, h, body, eyes, k = SC) => ({ w: w * k, h: h * k, svg: () => `<g transform="scale(${k})">${body}</g>`, ...(eyes ? { eyes: eyes.map(([x, y]) => [x * k, y * k]) } : {}) });

// ---------- Formen (Bauvorlage, statische Fassung) ----------
const FIR = `<ellipse cx="35" cy="128" rx="32" ry="6" fill="rgba(6,8,24,.35)"/><path d="M28 128 V104 H42 V128 Z" fill="#3a3046" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M2 108 L22 74 H14 L28 44 H20 L35 6 L50 44 H42 L56 74 H48 L68 108 Z" fill="url(#nm-fir)" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M35 6 L44 28 Q39 32 35 27 Q31 32 26 28 Z M20 44 Q28 50 35 45 Q42 51 50 44 L45 36 Q40 40 35 36 Q30 40 25 36 Z M14 74 Q24 81 35 75 Q46 81 56 74 L50 64 Q42 69 35 65 Q28 69 20 64 Z M2 108 Q18 116 35 109 Q52 116 68 108 L60 96 Q48 102 35 98 Q22 102 10 96 Z" fill="#eef4ff" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 50 l2 7 l2 -6 M44 49 l2 6 l2 -6 M18 80 l2 7 l2 -7 M48 80 l2 6 l2 -6 M10 113 l2 6 l2 -6 M56 113 l2 7 l2 -7" fill="#bfe8ff" stroke="${OL}" stroke-width="1.4" stroke-linejoin="round"/>`;
const FIR_EYES = '<circle cx="35" cy="88" r="10" fill="#9fe8ff" opacity=".25"/><path d="M28 86 L33 88 L31 91 Z M42 86 L37 88 L39 91 Z" fill="#9fe8ff"/>';
const FIR_SMALL = `<ellipse cx="20" cy="56" rx="18" ry="4" fill="rgba(6,8,24,.3)"/><path d="M17 56 V48 H23 V56 Z" fill="#3a3046" stroke="${OL}" stroke-width="2.4"/><path d="M2 50 L13 30 H9 L20 4 L31 30 H27 L38 50 Z" fill="url(#nm-fir)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M20 4 L26 18 Q23 21 20 18 Q17 21 14 18 Z M9 30 Q15 35 20 31 Q25 35 31 30 L28 24 Q24 27 20 24 Q16 27 12 24 Z M2 50 Q11 55 20 51 Q29 55 38 50 L33 43 Q26 47 20 44 Q14 47 7 43 Z" fill="#eef4ff" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`;
// Rune mit weichem Schein (Frostrune #7fe0ff, Kern weiß)
const rune = (x, y, s, d) => `<g transform="translate(${x},${y}) scale(${s})"><path d="${d}" fill="none" stroke="#7fe0ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".55" filter="url(#nm-soft)"/><path d="${d}" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const RUNE_X = 'M-5 -5 L5 5 M5 -5 L-5 5 M0 -7 V-3', RUNE_P = 'M-5 6 L-5 -6 L5 0 L-5 6', RUNE_V = 'M-5 -6 L0 6 L5 -6', RUNE_A = 'M0 -6 V6 M-5 -2 L0 -6 L5 -2';
const CRYSTAL = `<ellipse cx="30" cy="56" rx="26" ry="4" fill="rgba(6,8,24,.35)"/><ellipse cx="30" cy="40" rx="26" ry="20" fill="#7fe0ff" opacity=".25" filter="url(#nm-soft)"/><path d="M8 56 L4 34 L14 26 L18 56 Z" fill="url(#nm-ice)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M42 56 L46 30 L56 38 L52 56 Z" fill="url(#nm-ice)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 56 L22 14 L30 2 L38 14 L42 56 Z" fill="url(#nm-ice)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M28 8 L25 50" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>${rune(32, 34, 0.9, RUNE_A)}`;
// Schneehügel: Schnee, Linie, Schatten (Albtraum nm-snow-ice/nm-ice-rock-light; Normal-Look am See: snow, map-ice-2)
const mound = (snow, line, shadow) => `<ellipse cx="34" cy="26" rx="32" ry="4" fill="${shadow}"/><path d="M2 26 Q10 10 24 12 Q34 2 46 10 Q62 10 66 26 Z" fill="${snow}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 20 Q22 14 30 16 M42 12 Q50 12 56 18" stroke="${line}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
const MOUND = mound('#eef4ff', '#b8c8e6', 'rgba(6,8,24,.3)');
const RUNESTONE = `<ellipse cx="26" cy="46" rx="24" ry="4.5" fill="rgba(6,8,24,.35)"/><path d="M6 46 L8 20 Q10 8 26 6 Q42 8 44 20 L46 46 Z" fill="url(#nm-grave)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M8 20 Q10 8 26 6 Q42 8 44 20 Q38 15 32 19 Q26 13 19 18 Q13 15 8 20 Z" fill="#f2f8ff" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 42 L13 24" stroke="#d8e4f6" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>${rune(26, 31, 1, RUNE_P)}`;
const GRAVE_BASE = `<ellipse cx="30" cy="78" rx="30" ry="5" fill="rgba(4,4,16,.4)"/><path d="M0 78 Q30 64 60 78 Z" fill="#dfe8f8" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`;
const GRAVE_TAIL = `<path d="M16 70 V34 Q16 18 27 14" stroke="#d8dcec" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/><path d="M42 30 L38 38 L42 44" stroke="${OL}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
const GRAVE0 = `${GRAVE_BASE}<path d="M10 76 V32 Q10 8 30 8 Q50 8 50 32 V76 Z" fill="url(#nm-grave)" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M10 32 Q10 8 30 8 Q50 8 50 32 Q44 26 38 30 Q30 24 22 30 Q16 26 10 32 Z" fill="#f2f8ff" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${GRAVE_TAIL}${rune(30, 46, 1.4, RUNE_X)}`;
const GRAVE1 = `${GRAVE_BASE}<path d="M12 76 V20 L18 12 H42 L48 20 V76 Z" fill="url(#nm-grave)" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M12 20 L18 12 H42 L48 20 Q42 26 34 22 Q26 27 20 22 Q16 25 12 20 Z" fill="#f2f8ff" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${GRAVE_TAIL}${rune(30, 46, 1.4, RUNE_P)}`;
const OBELISK = `<ellipse cx="24" cy="100" rx="24" ry="5" fill="rgba(6,8,24,.4)"/><ellipse cx="24" cy="60" rx="26" ry="44" fill="#7fe0ff" opacity=".2" filter="url(#nm-soft)"/><path d="M8 100 L12 22 L24 4 L36 22 L40 100 Z" fill="url(#nm-grave)" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/><path d="M12 22 L24 4 L36 22 Q30 28 24 24 Q18 28 12 22 Z" fill="#f2f8ff" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M15 94 L17 30" stroke="#d8e4f6" stroke-width="2.6" stroke-linecap="round" opacity=".6"/>${rune(24, 44, 1.1, RUNE_V)}${rune(24, 68, 1.1, RUNE_P)}`;
// Relikt im Eisblock: Block, Inhalt (gedämpft), Glanz, Riss, Schneekappe, Glitzerstern
const relic = (inner) => `<ellipse cx="30" cy="52" rx="30" ry="5" fill="rgba(6,8,24,.3)"/><path d="M4 52 L2 18 Q2 6 14 4 L46 2 Q58 4 58 16 L56 52 Z" fill="#cfeaf8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g opacity=".75">${inner}</g><path d="M4 52 L2 18 Q2 6 14 4 L46 2 Q58 4 58 16 L56 52 Z" fill="#e8f8ff" opacity=".45"/><path d="M10 12 L22 6 M8 22 L14 18" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/><path d="M36 30 L42 40 L38 48 M42 40 L50 42" stroke="#7aa6c8" stroke-width="1.4" fill="none"/><path d="M2 18 Q2 6 14 4 L46 2 Q58 4 58 16 Q48 12 40 16 Q30 10 20 15 Q10 11 2 18 Z" fill="#f6fbff" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/><path d="M48 4.6 L49.17 8.83 L53.4 10 L49.17 11.17 L48 15.4 L46.83 11.17 L42.6 10 L46.83 8.83 Z" fill="#ffffff"/>`;
const SWORD = relic('<path d="M14 42 L46 14" stroke="#8a96a8" stroke-width="5" stroke-linecap="round"/><path d="M14 42 L46 14" stroke="#c9d2de" stroke-width="2" stroke-linecap="round"/><path d="M16 32 L24 40" stroke="#7a5230" stroke-width="5" stroke-linecap="round"/><circle cx="12" cy="44" r="3" fill="#c9a13f"/>');
const HELM = relic('<path d="M16 40 Q16 18 30 16 Q44 18 44 40 Z" fill="#8a96a8" stroke="#4a5468" stroke-width="2"/><path d="M28 16 V40 M20 30 H40" stroke="#4a5468" stroke-width="2"/><path d="M30 16 Q34 6 42 8" stroke="#a8463a" stroke-width="3" fill="none" stroke-linecap="round"/>');
const BONES = relic('<path d="M14 36 L44 24" stroke="#e6dcc6" stroke-width="5" stroke-linecap="round"/><circle cx="13" cy="33" r="3.4" fill="#e6dcc6"/><circle cx="15" cy="39" r="3.4" fill="#e6dcc6"/><circle cx="45" cy="21" r="3.4" fill="#e6dcc6"/><circle cx="47" cy="27" r="3.4" fill="#e6dcc6"/>');
const ROCK_SNOW = `<ellipse cx="20" cy="23" rx="15" ry="3.5" fill="rgba(6,4,14,.4)"/><path d="M3 22 L6 10 L16 3 L28 6 L33 17 L30 23 Z" fill="#6a7aa0" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M7 11 L16 5 L18 12 L8 20 Z" fill="#b8c8e6"/><path d="M5 12 L16 4 L28 7 L24 11 L16 8 L8 14 Z" fill="#f2f8ff" stroke="${OL}" stroke-width="1.6" stroke-linejoin="round"/>`;

const shapes = {
  iceFir: form(70, 132, FIR),
  iceFirEyes: form(70, 132, FIR + FIR_EYES, [[35, 88]]),
  iceFirSmall: form(40, 60, FIR_SMALL),
  iceCrystal: form(60, 60, CRYSTAL),
  snowMound: form(68, 30, MOUND),
  runeStone: form(52, 50, RUNESTONE),
  graveSnow0: form(60, 80, GRAVE0),
  graveSnow1: form(60, 80, GRAVE1),
  obelisk: form(48, 104, OBELISK),
  rockSnow: form(36, 26, ROCK_SNOW),
  // Hindernisse: Tanne s 0,52 und Fels s 1,25 (Fläche), umgerechnet auf obstacleTree/obstacleRock
  iceFirObstacle: form(70, 132, FIR, null, (SC * 0.52) / PAINTED_STYLE.obstacleTree),
  rockSnowObstacle: form(36, 26, ROCK_SNOW, null, (SC * 1.25) / PAINTED_STYLE.obstacleRock),
};

// Feste Landmarken im Rand (Fläche-px, Fuß unten Mitte): Relikte im Eis und Eis-Obelisk am Eingang
export const LANDMARKS = [
  { body: SWORD, w: 60, h: 56, x: 128, y: 244, s: 0.85 }, // über dem See (Lichtung)
  { body: HELM, w: 60, h: 56, x: 1212, y: 484, s: 0.8 },
  { body: BONES, w: 60, h: 56, x: 330, y: 798, s: 0.62 },
  { body: SWORD, w: 60, h: 56, x: 930, y: 796, s: 0.6 },
  { body: BONES, w: 60, h: 56, x: 1250, y: 120, s: 0.7 },
  { body: OBELISK, w: 48, h: 104, x: 44, y: 630, s: 0.8 },
].map((m) => ({ ...m, box: [ex(m.x) - (m.w / 2) * SC * m.s, ey(m.y) - m.h * SC * m.s, ex(m.x) + (m.w / 2) * SC * m.s, ey(m.y)] }));
const put = (m) => `<g transform="translate(${r1(m.box[0])} ${r1(m.box[1])}) scale(${r1(SC * m.s * 1000) / 1000})">${m.body}</g>`;

// ---------- Hilfen: Weg und freie Kacheln (aus MAPS.ice, Entwurfs-px) ----------
const MAP = MAPS.ice;
const WAY = MAP.waypoints.map(([c, r]) => [(c + 0.5) * U, (r + 0.5) * U]);
// Punkt und Normale bei Weglänge d (Entwurfs-px)
function along(pts, d) {
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1], L = Math.hypot(bx - ax, by - ay);
    if (d <= L || i + 2 === pts.length) { const v = Math.min(d, L) / L; return { x: ax + (bx - ax) * v, y: ay + (by - ay) * v, nx: -(by - ay) / L, ny: (bx - ax) / L }; }
    d -= L;
  }
  return null;
}
function pathCells(pts) {
  const out = new Set();
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay) / (U / 4));
    for (let k = 0; k <= n; k++) out.add(`${Math.floor((ax + ((bx - ax) * k) / n) / U)},${Math.floor((ay + ((by - ay) * k) / n) / U)}`);
  }
  return out;
}
// Freie Kacheln (kein Weg, kein Hindernis, keine Fahne), Reihenfolge fest
export function freeTiles() {
  const taken = pathCells(WAY);
  for (const [c, r] of [...(MAP.obstacles || []), ...(MAP.flagTiles || [])]) taken.add(`${c},${r}`);
  const out = [];
  for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) if (!taken.has(`${c},${r}`)) out.push([c, r]);
  return out;
}
// Deterministischer Zufall (fest je Karte)
function rnd(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// ---------- Gemalte Schichten ----------
// Gefrorener See in einer Lichtung (linker Rand) und offenes Wasser (rechts unten), Bauvorlage docs/design/elemente/Karten-Eiswelt-See.md.
// Pfade in Entwurfs-px (Feld ab 0,0), alles außerhalb des Feldes; kein Zufluss
export const LAKE = 'M-154.4 280.2 C-135.4 249.4 -66.5 239.9 -40.4 268.4 C-21.4 289.8 -30.9 330.1 -33.2 361 C-35.6 394.2 -23.8 434.6 -38 472.6 C-57 513 -114 522.5 -144.9 498.8 C-171 477.4 -166.2 437 -163.9 408.5 C-161.5 377.6 -173.4 315.9 -154.4 280.2 Z';
const LUMPS = [[-152, 275.5, 11.9], [-45.1, 261.2, 10.7], [-28.5, 363.4, 8.3], [-33.2, 467.9, 10.7], [-135.4, 513, 13.1], [-168.6, 403.8, 9.5]]; // Schneeklumpen am Ufer [x, y, r]
// Offenes Wasser als Fläche; Mittellinie (Fläche-px) für Strömung und Schollen
// B-286: beide Enden laufen (rechts nach einem Bogen) gerade weit über den Entwurfsrand hinaus (breite Fenster: kein abgeschnittenes Ende)
const WATER_FAR = 4000;
export const WATER_SHAPE = `M${1365.6 + WATER_FAR} 410 L1700 410 C1550 420 1450 480 1365.6 496.4 C1330 503.5 1308.6 510.6 1287.2 524.9 C1254 546.2 1227.9 572.4 1220.8 603.2 C1211.2 641.2 1204.1 669.8 1208.9 695.9 C1213.6 731.5 1239.8 755.2 1235 779 C1230.2 812.2 1208.9 836 1206.5 862.1 C1204.1 883.5 1197 904.9 1194.6 933.4 L1194.6 ${933.4 + WATER_FAR} L1235 ${933.4 + WATER_FAR} L1235 933.4 C1237.4 904.9 1242.1 883.5 1246.9 864.5 C1254 838.4 1289.6 812.2 1287.2 783.8 C1284.9 755.2 1263.5 741 1265.9 717.2 C1268.2 684 1270.6 660.2 1268.2 641.2 C1265.9 612.8 1287.2 591.4 1308.6 579.5 C1325.2 570 1344.2 555.8 1365.6 548.6 C1460 532 1560 468 1710 462 L${1365.6 + WATER_FAR} 462 Z`;
const WATER = [[1310, 504], [1262, 520], [1214, 550], [1206, 600], [1198, 650], [1230, 720], [1184, 850]].map(([x, y]) => [ex(x), ey(y)]);
const WLUMPS = [[1199.4, 643.6, 10.7], [1280.1, 510.6, 10.7], [1287.2, 641.2, 11.9], [1218.4, 783.8, 9.5], [1270.6, 862.1, 10.7], [1187.5, 916.8, 9.5]];
const SHELF = 'M1230.2 589 L1242.1 574.8 L1251.6 584.2 L1239.8 596.1 Z M1218.4 667.4 L1225.5 650.8 L1235 662.6 L1225.5 676.9 Z M1277.8 684 L1270.6 669.8 L1261.1 684 L1270.6 695.9 Z M1242.1 764.8 L1251.6 750.5 L1258.8 764.8 L1249.2 774.2 Z M1216 874 L1223.1 859.8 L1232.6 871.6 L1223.1 883.5 Z'; // Schelfeis-Schollen am Rand
const HOLES = 'M-90.2 425.1 C-85.5 408.5 -57 406.1 -46.3 420.4 C-36.8 434.6 -51.1 452.4 -71.2 451.2 C-87.9 450.1 -95 438.2 -90.2 425.1 Z M-71.2 308.8 C-68.9 299.2 -52.2 296.9 -47.5 306.4 C-43.9 315.9 -54.6 323 -61.8 321.8 C-70.1 320.6 -73.6 315.9 -71.2 308.8 Z';
const CRACKS = 'M-71.2 434.6 L-92.6 410.9 L-99.8 380 M-92.6 410.9 L-125.9 422.8 L-144.9 413.2 M-57 422.8 L-42.8 394.2 L-47.5 361 M-76 448.9 L-87.9 482.1 L-80.8 505.9 M-49.9 441.8 L-33.2 446.5';
const GLARE = [['M-161.5 365.8 L-71.2 275.5 M-149.6 380 L-61.8 292.1', 14, 0.5], ['M-137.8 396.6 L-52.2 311.1', 5, 0.6], ['M-116.4 501.1 L-42.8 427.5', 9.5, 0.35]]; // [d, Breite, Deckkraft]
const HOLE_GLOSS = 'M-83.1 420.4 Q-71.2 414.5 -57 419.2 M-64.1 305.2 Q-57 301.6 -49.9 304';
// Lichtung und Wasserufer: [x, y Fuß in Fläche-px, Art, Größe]; P Tanne, S kleine Tanne, B kahler Baum, R Fels, M Schneehügel,
// Q Schilf, X Normal kleine Tanne / Albtraum Relikt SWORD (Landmarke)
export const LAKE_DECO = [[64, 116, 'P', 0.92], [112, 128, 'B', 1], [18, 140, 'P', 1], [146, 150, 'S', 1], [86, 192, 'M', 1], [36, 206, 'P', 0.95], [128, 244, 'X', 1], [12, 262, 'R', 1], [74, 268, 'Q', 1], [138, 334, 'Q', 0.9], [-2, 356, 'P', 0.92], [144, 404, 'R', 0.85], [6, 452, 'S', 0.9], [8, 470, 'Q', 1], [102, 508, 'M', 0.8], [40, 512, 'Q', 1.05], [70, 566, 'B', 0.95], [22, 584, 'P', 1.02], [50, 628, 'S', 0.9],
  // Wasser rechts unten
  [1282, 470, 'P', 0.95], [1160, 560, 'R', 0.9], [1236, 596, 'Q', 1], [1284, 610, 'P', 1], [1166, 646, 'Q', 0.9], [1150, 690, 'S', 0.9], [1276, 700, 'P', 0.95], [1214, 702, 'R', 0.7], [1252, 764, 'M', 0.9], [1150, 806, 'P', 1], [1266, 812, 'B', 0.95]]; // Fels (1214, 702) liegt im Wasser
// Schilf (Box 28 x 32, Fuß 14, 30): Farben c.reed, c.reedHead, c.snow, c.shadow
const REED_ST = 'M6 30 Q4 18 7 9 M12 30 Q12 16 14 4 M18 30 Q20 20 24 12 M10 30 Q16 24 26 23';
const reed = (c) => `<ellipse cx="15" cy="30" rx="13" ry="2.6" fill="${c.shadow}"/><path d="${REED_ST}" stroke="${OL}" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="${REED_ST}" stroke="${c.reed}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
  + `<path d="M4.6 9 a2.6 5.4 0 1 0 5.2 0 a2.6 5.4 0 1 0 -5.2 0 M11.4 4.5 a2.6 5.4 0 1 0 5.2 0 a2.6 5.4 0 1 0 -5.2 0 M21.6 12 a2.4 5 0 1 0 4.8 0 a2.4 5 0 1 0 -4.8 0" fill="${c.reedHead}" stroke="${OL}" stroke-width="2"/>`
  + `<path d="M5 4 a2.2 1.5 0 1 0 4.4 0 a2.2 1.5 0 1 0 -4.4 0 M11.8 -0.6 a2.2 1.5 0 1 0 4.4 0 a2.2 1.5 0 1 0 -4.4 0 M22 7.4 a2 1.4 0 1 0 4 0 a2 1.4 0 1 0 -4 0" fill="${c.snow}" stroke="${OL}" stroke-width="1.4"/>`;
const bez = (p, t) => { const u = 1 - t; return [0, 1].map((i) => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i]); };
// Punkte entlang des offenen Wassers (Entwurfs-px)
export const waterSamples = (n = 12) => Array.from({ length: n + 1 }, (_, i) => { const v = (2 * i) / n, seg = Math.min(1, Math.floor(v)); return bez(WATER.slice(seg * 3, seg * 3 + 4), v - seg); });

function svgUnder(sc, c = {}) {
  const out = [];
  const lines = sc.paths.map((pts) => 'M ' + pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join(' L ')).join(' ');
  // Schneewall am Weg: Schatten, darüber weicher Schnee (liegt unter dem Weg)
  out.push(`<g id="nm-snow-wall"><path d="${lines}" fill="none" stroke="#1c2050" stroke-width="${r1(84 * SC)}" stroke-linejoin="round" opacity=".25" transform="translate(0 ${r1(6 * SC)})" filter="url(#nm-soft)"/>`
    + `<path d="${lines}" fill="none" stroke="#eef4ff" stroke-width="${r1(96 * SC)}" stroke-linejoin="round" opacity=".42" filter="url(#nm-soft)"/></g>`);
  // Bodentextur auf freien Kacheln: Schneewehen, Eisrisse, Kristallsplitter
  const R = rnd(4242), free = freeTiles(), tex = [];
  for (let i = 0; i < 26; i++) {
    const [c, r] = free[Math.floor(R() * free.length)];
    const x = r1((c + 0.5) * U), y = r1((r + 0.5) * U), rx = r1((36 + R() * 60) * SC * 0.5), ry = r1((9 + R() * 9) * SC * 0.5);
    tex.push(`<ellipse cx="${x}" cy="${r1(y + 7 * SC)}" rx="${rx}" ry="${ry}" fill="#1c2050" opacity=".32"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#eef4ff" opacity=".42" filter="url(#nm-soft)"/>`);
  }
  for (const [c, r] of free) {
    const v = R(), x = (c + 0.2 + R() * 0.6) * U, y = (r + 0.2 + R() * 0.6) * U;
    if (v < 0.13) {
      const d = `M${r1(x)} ${r1(y)} l${r1(12 * R() - 6)} ${r1(-8 - 6 * R())} M${r1(x)} ${r1(y)} l${r1(8 + 6 * R())} ${r1(4 * R())} M${r1(x)} ${r1(y)} l${r1(-6 - 6 * R())} ${r1(6 * R())}`;
      tex.push(`<path d="${d}" stroke="#1c2050" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#dff4ff" stroke-width="1.1" fill="none" stroke-linecap="round"/>`);
    } else if (v < 0.3) tex.push(`<path d="M${r1(x)} ${r1(y - 5)} l3 5 l-3 5 l-3 -5 Z" fill="#bff0ff" opacity=".7"/>`);
  }
  out.push(`<g id="nm-ice-ground">${tex.join('')}</g>`);
  // Fußspuren am Wegrand, abwechselnd links/rechts
  const prints = [];
  for (const [a, b] of [[1.2, 9.5], [21.5, 27.5], [35.5, 41]]) {
    for (let d = a, k = 0; d <= b; d += 0.42, k++) {
      const p = along(WAY, d * U);
      if (!p) continue;
      const off = (k % 2 ? 1 : -1) * (38 + 5 * Math.sin(d * 7)) * SC;
      prints.push(`<ellipse cx="${r1(p.x + p.nx * off)}" cy="${r1(p.y + p.ny * off)}" rx="${r1(1.5 * SC)}" ry="${r1(2.3 * SC)}" fill="#1c2050" opacity=".38"/>`);
    }
  }
  out.push(`<g id="nm-prints">${prints.join('')}</g>`);
  // See und offenes Wasser in nm-Tokens (Lichtung: svgDeco)
  out.push(iceWater(NM_LAKE));
  return out.join('');
}

// Farben je Look (keine neuen Tokens). Albtraum: nm-Tokens der Eiswelt
const NM_LAKE = {
  id: 'nm', look: 'nightmare', bank: '#eef4ff', shade: '#a8c2e2', rim: '#e6f6ff', ice: ['#d8f0ff', '#9cc8ea', '#6a98c8', '#3a4a7a'], dash: '#9cc8ea',
  halo: '#e6f6ff', crack: '#1c2244', glare: '#bff0ff', hole: ['#1e3a6a', '#1c2244'], glow: '#7fe0ff', ring: '#7fe0ff',
  deco: { snow: '#eef4ff', shadow: 'rgba(6,8,24,.3)', mound: '#b8c8e6', reed: '#a8c2e2', reedHead: '#6a7494', bare: { trunk: ['#3a3046', '#3a3046'], pine: [0, 0, 0, '#bfe8ff'] } },
};
// Normal: Eiswelt-Palette (map-ice-1..3, Weg-Fuge/-Kante, Tupfen), Schilf dunkles Holz und trunk[1]
const DAY_PAL = { ...PAINTED_PALETTE, ...MAP.theme.painted };
const dayLake = (c) => ({
  id: 'day', look: 'normal', bank: c.snow, shade: c.ground[1], rim: c.ground[0], ice: [c.ground[0], c.ground[1], c.ground[2], c.path[0]], dash: c.ground[1],
  halo: '#ffffff', crack: c.path[2], glare: '#ffffff', hole: [c.path[2], c.path[1]], glow: c.dots[2], ring: null,
  deco: { snow: c.snow, shadow: 'rgba(38,64,108,.18)', mound: c.ground[1], reed: '#6a7f96', reedHead: c.trunk[1], pal: c },
});
const circles = (l, add, fill) => l.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r1(r + add)}" fill="${fill}"/>`).join('');

// Gefrorener See (linker Rand) und offenes Wasser (rechts unten), Entwurfs-px. Albtraum und Normal-Look (B-262), Farben k
function iceWater(k) {
  const out = [], id = k.id;
  const [i1, i2, i3, i4] = k.ice;
  out.push(`<g id="${id}-frozen-lake"><defs><radialGradient id="${id}-froz" cx=".56" cy=".58" r=".62"><stop offset="0" stop-color="${i4}"/><stop offset=".5" stop-color="${i3}"/><stop offset=".8" stop-color="${i2}"/><stop offset="1" stop-color="${i1}"/></radialGradient>`
    + `<linearGradient id="${id}-hole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k.hole[0]}"/><stop offset="1" stop-color="${k.hole[1]}"/></linearGradient>`
    + `<clipPath id="${id}-lake-clip"><path d="${LAKE}"/></clipPath></defs>`
    // Schneeufer mit Kontur und Klumpen, Uferschatten
    + `<path d="${LAKE}" fill="${OL}" stroke="${OL}" stroke-width="40.4" stroke-linejoin="round"/>${circles(LUMPS, 4.2, OL)}${circles(LUMPS, 0, k.bank)}`
    + `<path d="${LAKE}" fill="${k.bank}" stroke="${k.bank}" stroke-width="32" stroke-linejoin="round"/>`
    + `<path d="${LAKE}" fill="none" stroke="${k.shade}" stroke-width="14.3" stroke-linejoin="round" transform="translate(3.6 5.9)" opacity=".8"/>`
    // Eis: Verlauf, innen Schatten, Eiskante, Glanz und Risse
    + `<path d="${LAKE}" fill="url(#${id}-froz)"/><g clip-path="url(#${id}-lake-clip)">`
    + `<path d="${LAKE}" fill="none" stroke="${k.shade}" stroke-width="26" transform="translate(4.8 10.7)" opacity=".55"/>`
    + `<path d="${LAKE}" fill="none" stroke="${k.rim}" stroke-width="18" opacity=".95"/>`
    + GLARE.map(([d, w, a]) => `<path d="${d}" stroke="${k.glare}" stroke-width="${w}" stroke-linecap="round" opacity="${a}"/>`).join('')
    + `<path d="${CRACKS}" fill="none" stroke="${k.halo}" stroke-width="4.3" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`
    + `<path d="${CRACKS}" fill="none" stroke="${k.crack}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></g>`
    + `<path d="${LAKE}" fill="none" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`
    // Zwei Eislöcher mit Eiskante, Glanzbogen; im Albtraum weicher Leuchtring um das große Loch
    + `<path d="${HOLES}" fill="${k.rim}" stroke="${k.rim}" stroke-width="8" stroke-linejoin="round"/>`
    + `<path d="${HOLES}" fill="url(#${id}-hole)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
    + `<path d="${HOLE_GLOSS}" fill="none" stroke="${k.glow}" stroke-width="1.9" stroke-linecap="round" opacity=".8"/>`
    + (k.ring ? `<ellipse cx="-68.9" cy="431.1" rx="19" ry="11.9" fill="none" stroke="${k.ring}" stroke-width="3.6" opacity=".8" filter="url(#nm-soft)"/>` : '')
    + '</g>');
  // Offenes Wasser: Schneeufer mit Kontur, Wasser quer (Rand dunkel, Mitte hell), gezacktes Schelfeis, Schollen am Rand
  out.push(`<g id="${id}-open-water"><defs><linearGradient id="${id}-water" gradientUnits="userSpaceOnUse" x1="1194.6" y1="0" x2="1365.6" y2="0"><stop offset="0" stop-color="${k.hole[1]}"/><stop offset=".5" stop-color="${k.hole[0]}"/><stop offset="1" stop-color="${k.hole[1]}"/></linearGradient>`
    + `<clipPath id="${id}-water-clip"><path d="${WATER_SHAPE}"/></clipPath></defs>`
    + `<path d="${WATER_SHAPE}" fill="${OL}" stroke="${OL}" stroke-width="35.6" stroke-linejoin="round"/>${circles(WLUMPS, 4.2, OL)}${circles(WLUMPS, 0, k.bank)}`
    + `<path d="${WATER_SHAPE}" fill="${k.bank}" stroke="${k.bank}" stroke-width="28.5" stroke-linejoin="round"/>`
    + `<path d="${WATER_SHAPE}" fill="none" stroke="${k.shade}" stroke-width="11.9" stroke-linejoin="round" transform="translate(3.6 5.9)" opacity=".8"/>`
    + `<path d="${WATER_SHAPE}" fill="url(#${id}-water)" stroke="${OL}" stroke-width="3.6" stroke-linejoin="round"/>`
    + `<g clip-path="url(#${id}-water-clip)"><path d="${WATER_SHAPE}" fill="none" stroke="${k.rim}" stroke-width="11.9" stroke-linejoin="round"/>`
    + `<path d="${WATER_SHAPE}" fill="none" stroke="${k.dash}" stroke-width="11.9" stroke-dasharray="10.7 16.6" stroke-linejoin="round" opacity=".9"/></g>`
    + `<path d="${SHELF}" fill="${k.rim}" stroke="${OL}" stroke-width="1.9" stroke-linejoin="round"/></g>`);
  return out.join('');
}
// Figur mit Fußpunkt (x, y) in Fläche-px; (ax, ay) Fuß in Form-Koordinaten, s Maßstab in Fläche-px
const place = (x, y, ax, ay, s, body) => `<g transform="translate(${r1(ex(x) - ax * s * SC)} ${r1(ey(y) - ay * s * SC)}) scale(${r1(s * SC * 1000) / 1000})">${body}</g>`;
// Lichtung um den See und Ufer des Wassers (nach y sortiert, in der Figuren-Ebene wie die Randbäume); shapes: pine, bare, rock aus render-painted.js
function lakeDeco(k, shapes = {}) {
  const d = k.deco, nm = k.look === 'nightmare', out = [];
  const tree = (name, c) => (shapes[name] ? shapes[name].svg(c) : '');
  for (const [x, y, kind, g] of [...LAKE_DECO].sort((a, b) => a[1] - b[1])) {
    if (nm) {
      if (kind === 'P') out.push(place(x, y, 35, 128, 0.55 * g, FIR));
      else if (kind === 'S') out.push(place(x, y, 20, 56, 0.85 * g, FIR_SMALL));
      else if (kind === 'R') out.push(place(x, y, 18, 23, 0.95 * g, ROCK_SNOW));
      else if (kind === 'B') out.push(place(x, y, 37, 86, 0.62 * g, tree('bare', d.bare)));
      // X: Relikt SWORD, gezeichnet mit den Landmarken (svgOver)
    } else if (kind === 'P') out.push(place(x, y, 31, 92, 0.7 * g, tree('pine', d.pal)));
    else if (kind === 'S' || kind === 'X') out.push(place(x, y, 31, 92, 0.5 * g, tree('pine', d.pal)));
    else if (kind === 'R') out.push(place(x, y, 18, 23, 0.95 * g, tree('rock', d.pal)));
    else if (kind === 'B') out.push(place(x, y, 37, 86, 0.62 * g, tree('bare', d.pal)));
    if (kind === 'M') out.push(place(x, y, 34, 26, 0.72 * g, mound(d.snow, d.mound, d.shadow)));
    else if (kind === 'Q') out.push(place(x, y, 14, 30, g, reed(d)));
  }
  if (nm) out.push(place(150, 300, 30, 56, 0.55, CRYSTAL));
  return `<g id="${k.id}-lake-deco">${out.join('')}</g>`;
}
// B-262: Normal-Look: gleiche Formen und Lagen, Farben der normalen Eiswelt-Palette
export const daySvgUnder = (sc, c = DAY_PAL) => iceWater(dayLake(c));
export const daySvgDeco = (sc, c = DAY_PAL, shapes = {}) => lakeDeco(dayLake(c), shapes);

// Runen am Weg (14 Lagen an der Wegkante, auf der Wegkachel) und Landmarken im Rand
export const pathRunes = () => {
  const total = WAY.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - WAY[i][0], p[1] - WAY[i][1]), 0);
  return Array.from({ length: 14 }, (_, i) => {
    const p = along(WAY, ((i + 0.5) / 14) * total), off = (i % 2 ? 1 : -1) * 22;
    return [r1(p.x + p.nx * off), r1(p.y + p.ny * off)];
  });
};
function svgOver() {
  const runes = pathRunes().map(([x, y], i) => rune(x, y, 0.9, [RUNE_X, RUNE_P, RUNE_V, RUNE_A][i % 4]));
  return `<g id="nm-path-runes">${runes.join('')}</g><g id="nm-relics">${LANDMARKS.map(put).join('')}</g>`;
}

const DEFS = '<linearGradient id="nm-fir" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a5a78"/><stop offset="1" stop-color="#1e2e4a"/></linearGradient>'
  + '<linearGradient id="nm-grave" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8c4dc"/><stop offset="1" stop-color="#6a7494"/></linearGradient>'
  + '<linearGradient id="nm-ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8fbff"/><stop offset=".5" stop-color="#8fd8f2"/><stop offset="1" stop-color="#3b8fcb"/></linearGradient>'
  + '<filter id="nm-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>';

// Spiel-px der Bewegungsschicht
const toGame = ([x, y]) => [r1(x * K), r1(y * K)];
const FLOES = waterSamples(10).filter((_, i) => i % 2 === 1).slice(0, 4).map(toGame);
// Glitzern: über Relikten und Obelisk, auf dem gefrorenen See (Spiel-px)
const LAKE_SPARKLE = [[-95, 200], [-58.3, 188.3], [-28.3, 328.3], [-80, 343.3]];
const HOLE = [-46.7, 305]; // großes Eisloch (Spiel-px)
const SPARKLE = [...LANDMARKS.map((m) => toGame([(m.box[0] + m.box[2]) / 2, m.box[1] + (m.box[3] - m.box[1]) * 0.3])), ...LAKE_SPARKLE];
const lakeBox = (d, pad) => { const n = d.match(/-?\d+(\.\d+)?/g).map(Number), xs = n.filter((_, i) => !(i % 2)), ys = n.filter((_, i) => i % 2); return [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) + pad, Math.max(...ys) + pad]; };
// Gefrorener See und offenes Wasser ohne Rand-Deko (Seitenzonen); dort steht LAKE_DECO
// Wasser: Entwurfsteil plus Bahnen der Verlängerungen (rechts Bogen, dann waagerecht; unten gerade)
const WATER_RUNS = [[1345, 440, 1560, 568], [1540, 390, 1730, 520], [1700, 390, 1385.6 + WATER_FAR, 482], [1174.6, 913, 1255, 953.4 + WATER_FAR]];
const RESERVE = [lakeBox(LAKE, 30), [1174.6, 476.4, 1385.6, 953.4], ...WATER_RUNS];

export default {
  painted: {
    ground: ['#6a74aa', '#454e86', '#323a6e'],
    mottle: [0.14, 0.14, 0.34], mottleOpacity: 0.55,
    lit: [0.86, 0.92, 1.00], litOpacity: 0.3,
    sun: ['#bff0ff', '#8a4aff'],
    path: ['#1c2244', '#2b1a10', '#3a4a7a', '#a8c2e2', '#d6e6f6'], pathDots: ['#ffffff', '#3a4a7a'],
    dotKind: 'crystal', dots: ['#e6f2ff', '#bff0ff', '#ffffff'],
    pineShare: 1,
    pine: ['#1e2e4a', '#3a5a78', '#3a5a78', '#bfe8ff'], snow: '#eef4ff',
    rock: ['#6a7aa0', '#b8c8e6'],
    water: ['#9cc8ea', '#1e3a6a'], // nm-froz-b, nm-ice-water
  },
  shapes,
  frame: {
    big: ['iceFir', 'iceFir', 'iceFir', 'iceFirEyes', 'obelisk'],
    mid: ['iceFir', 'iceFirSmall', 'graveSnow0', 'graveSnow1', 'runeStone', 'iceCrystal'],
    small: ['iceCrystal', 'snowMound', 'runeStone', 'iceFirSmall', 'rockSnow', 'graveSnow0', 'graveSnow1'],
    edge: ['snowMound', 'iceFirSmall', 'rockSnow', 'iceCrystal', 'runeStone'],
  },
  noCliffs: true,
  obstacle: { rock: 'rockSnowObstacle', tree: 'iceFirObstacle' },
  defs: DEFS,
  svgUnder,
  svgOver,
  svgDeco: (sc, c, shapes) => lakeDeco(NM_LAKE, shapes),
  reserve: RESERVE,
  // B-262: See und offenes Wasser auch im Normal-Look (gleiche Lage, Normal-Palette, Rand dort frei)
  daySvgUnder,
  daySvgDeco,
  dayReserve: RESERVE,
  // Bewegung (Spiel-px, Feld ab 0,0), Reihenfolge = Wichtigkeit; Summe Desktop 59, Handy 28
  motion: [
    { kind: 'fall', count: [10, 6], color: '#ffffff', alpha: 0.95, r: [2.4, 4], period: 5 },
    { kind: 'fall', count: [17, 8], color: '#ffffff', alpha: 0.55, r: [0.9, 1.8], period: 11 },
    { kind: 'twinkle', count: [10, 4], color: '#ffffff', at: SPARKLE },
    { kind: 'pulse', count: [7, 4], color: '#7fe0ff', r: 12, at: pathRunes().filter((_, i) => i % 2).map(toGame) }, // nm-frost-rune, jede zweite Rune
    { kind: 'fog', count: [5, 2], color: '#ffffff', alpha: [0.08, 0.12] },
    { kind: 'bob', count: [4, 2], color: '#f6fbff', shape: 'floe', scale: r1(SC * K * 100) / 100, at: FLOES },
    { kind: 'glint', count: [1, 1], color: '#9fe8ff', points: waterSamples(12).map(toGame) },
    { kind: 'ripple', count: [1, 1], color: '#7fe0ff', at: [...HOLE, 16, 6] },
    { kind: 'ripple', count: [1, 0], color: '#7fe0ff', at: [-41.7, 218.3, 8, 3] }, // zweites Eisloch
    { kind: 'pulse', count: [1, 0], color: '#7fe0ff', r: 12, at: [HOLE] }, // Leuchtring nm-frost-rune
    { kind: 'blink', count: [2, 0], color: '#9fe8ff' },
  ],
  // B-261/B-262: Normal-Look, freundlich: offenes Wasser strömt (rechter Rand -> unten), Schollen wippen, Glitzer auf
  // dem gefrorenen See und im Schnee, leichter Schneefall, Wellenringe und Scholle in den Eislöchern.
  // Farben: painted.dots[2], map-ice-1. Summe Desktop 24, Handy 14
  day: [
    ...flowLines('water', [-6, 0, 6].map((d) => offsetLine(waterSamples(12).map(toGame), d)), MAP.theme.painted.dots[2]),
    { kind: 'bob', count: [4, 2], color: MAP.theme.painted.ground[0], shape: 'floe', scale: r1(SC * K * 100) / 100, at: FLOES },
    { kind: 'twinkle', count: [4, 2], color: '#ffffff', at: LAKE_SPARKLE },
    { kind: 'twinkle', count: [4, 2], color: '#ffffff', alpha: [0.1, 0.9] },
    { kind: 'fall', count: [6, 4], color: '#ffffff', alpha: 0.85, r: [1.2, 2.4], period: 9 },
    { kind: 'ripple', count: [1, 1], color: '#ffffff', at: [...HOLE, 12, 5] },
    { kind: 'ripple', count: [1, 0], color: '#ffffff', at: [-41.7, 218.3, 7, 3] },
    { kind: 'bob', count: [1, 1], color: MAP.theme.painted.ground[0], shape: 'floe', scale: r1(SC * K * 50) / 100, at: [[-50, 303.3]] }, // Scholle im Loch
  ],
};
