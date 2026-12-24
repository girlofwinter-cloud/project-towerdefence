// Figuren (eigener Ursprung), Positionen und Bewegungswerte
import fs from 'fs';
import { S, C, smooth, blob, rng, rr, f1 } from './lib.mjs';
import { D, GOD, WAX, CANDLES, BANNERS, RANDFIRE, SKYPOS, CONST, constPath, constColor, symbol, starD, cloud, cx, cy, HIND } from './gen.mjs';
const INK = C.ink;
const make = (fn) => { const s = new S(); fn(s); return s.toString(); };
const svgFile = (body, box) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}" width="${box[2]}" height="${box[3]}">\n${body}\n</svg>\n`;
export const FIG = {}, BOX = {};
const fig = (name, box, fn) => { FIG[name] = make(fn); BOX[name] = box; };

const flame = (s, k, lean) => {
  const n = (a, b) => `${f1(a * k)} ${f1(b * k)}`;
  s.path(`M${n(-13, 0)}C${n(-17, -10)} ${n(-6, -12)} ${n(-9, -23)}C${n(-2, -18)} ${n(-1 + lean, -30)} ${n(2 + lean, -36)}C${n(5, -24)} ${n(8, -22)} ${n(10, -26)}C${n(17, -14)} ${n(16, -6)} ${n(13, 0)}Q${n(0, 7)} ${n(-13, 0)}Z`, '#ff7a1f', { sw: 2 });
  s.path(`M${n(-8, 0)}C${n(-10, -8)} ${n(-3, -9)} ${n(-3, -17)}C${n(1, -12)} ${n(3 + lean * .6, -16)} ${n(3 + lean * .6, -22)}C${n(10, -12)} ${n(10, -5)} ${n(8, 0)}Q${n(0, 4)} ${n(-8, 0)}Z`, '#ffb02e', { nostroke: true });
  s.path(`M${n(-4, 1)}C${n(-5, -5)} ${n(0, -6)} ${n(1, -12)}C${n(5, -6)} ${n(5, -2)} ${n(4, 1)}Q${n(0, 3)} ${n(-4, 1)}Z`, '#fff0a0', { nostroke: true });
};
['flamme-a', 'flamme-b', 'flamme-c'].forEach((n, i) => fig(n, [-20, -40, 40, 48], (s) => flame(s, 1, [-4, 3, 0][i])));
fig('kerze-flamme', [-8, -16, 16, 20], (s) => { s.circ(0, -5, 7, '#ffd86a', { nostroke: true, op: .28 }); s.path('M0 -13C3 -8 4.5 -6 4 -3Q3 1 0 1Q-3 1 -4 -3C-4.5 -6 -2 -8 0 -13Z', '#ffb02e', { sw: 1.3 }); s.path('M0 -8Q2.5 -3 0 -1Q-2.5 -3 0 -8Z', '#fff6c0', { nostroke: true }); });
fig('funke', [-6, -6, 12, 12], (s) => s.path(starD(0, 0, 5, .3), '#ffe08a', { nostroke: true }));
fig('dampf', [-16, -40, 32, 42], (s) => { for (const [x, y, r] of [[0, -6, 6], [4, -17, 8], [-3, -29, 9.5]]) s.circ(x, y, r, '#fffaf0', { nostroke: true, op: .42 }); s.line('M-2 0C8 -8 -8 -16 2 -26C8 -31 -2 -34 2 -38', '#ffffff', 2.4, { op: .8 }); });
fig('stern', [-10, -10, 20, 20], (s) => { s.circ(0, 0, 7, '#dfe8ff', { nostroke: true, op: .25 }); s.path(starD(0, 0, 9, .18), '#ffffff', { nostroke: true }); });
fig('sternschnuppe', [-6, -30, 96, 36], (s) => { s.path('M0 0L86 -28L4 -4Z', '#cfdcff', { nostroke: true, op: .55 }); s.path('M0 0L48 -17L2 -3Z', '#ffffff', { nostroke: true, op: .9 }); s.path(starD(0, -1, 7), '#fff6c8', { nostroke: true }); });
fig('wolke', [-80, -46, 160, 72], (s) => cloud(s, 0, 0, 1, '#8a86c4', '#bdb8e4', .85));
fig('wellenring', [-22, -10, 44, 20], (s) => { s.ell(0, 0, 18, 7, null, { stroke: '#dff6ff', sw: 1.6 }); });
fig('note', [-10, -18, 20, 22], (s) => { s.ell(-3, 0, 4.6, 3.4, '#ffe08a', { stroke: INK, sw: 1.4 }); s.line('M1.4 0L1.4 -15', INK, 3.4); s.line('M1.4 0L1.4 -15', '#ffe08a', 1.6); s.path('M1.4 -15Q9 -13 7.5 -6Q7 -10 1.4 -11Z', '#ffe08a', { sw: 1.2 }); });
fig('tropfen', [-5, -8, 10, 12], (s) => s.path('M0 -7C3 -2 4 0 3.4 1.6Q0 5 -3.4 1.6C-4 0 -3 -2 0 -7Z', '#ffd86a', { sw: 1.1 }));
fig('staubkorn', [-4, -4, 8, 8], (s) => s.circ(0, 0, 2.2, '#f7efd2', { nostroke: true, op: .9 }));
fig('motte', [-7, -5, 14, 10], (s) => { s.path('M0 0C-3 -6 -8 -4 -5 1C-4 3 -1 2 0 0Z', '#ffd8ec', { sw: 1 }); s.path('M0 0C3 -6 8 -4 5 1C4 3 1 2 0 0Z', '#ffd8ec', { sw: 1 }); });
fig('fuchs-lid', [-12, -5, 24, 10], (s) => { for (const x of [-5.5, 5.5]) { s.ell(x, 0, 3, 3.2, '#e2722c', { nostroke: true }); s.line(`M${x - 2.6} 0q2.6 2 5.2 0`, INK, 1.5); } });
for (const k of ['anemor', 'selandra', 'pyrrheus', 'chionea', 'brontar']) fig('banner-' + k, [-16, -2, 32, 52], (s) => {
  const g = GOD[k]; s.path('M-13 0L13 0L13 40Q6 36 0 46Q-6 36 -13 40Z', g.c, { sw: 2.6 }); s.path('M-9 3L9 3L9 33Q4 31 0 37Q-4 31 -9 33Z', g.d, { sw: 1.4 }); s.line('M-12 3L12 3', '#f2c14e', 2.6); symbol(s, k, 0, 18, .9);
});
// Sternbilder: je eine Figur im Ursprung der Kachel
SKYPOS.forEach(([n, x, y, k], i) => fig(`sternbild-${i}`, [-12, -12, 90 * k + 24, 100 * k + 24], (s) => { s.line(constPath([n, 0, 0, k]), constColor(n), 2); for (const [a, b] of CONST[n].pts) { s.circ(a * k, b * k, 7, constColor(n), { nostroke: true, op: .28 }); s.path(starD(a * k, b * k, 6.5), '#ffffff', { nostroke: true }); } }));

// ---------- Mechanik: Zustaende je Gott (Ursprung = Kachelmitte des Stuhls) ----------
const ring = (s, col, light) => { s.ell(0, 8, 29, 18, col, { nostroke: true, op: .22 }); s.ell(0, 9, 28, 17, null, { stroke: col, sw: 4 }); s.ell(0, 9, 28, 17, null, { stroke: light, sw: 1.4 }); };
for (const k of Object.keys(GOD)) fig('ring-' + k, [-34, -14, 68, 46], (s) => ring(s, k === 'orogas' ? '#ffd86a' : GOD[k].c, k === 'orogas' ? '#fff6d0' : GOD[k].l));
fig('fx-anemor', [-34, -30, 68, 60], (s) => { for (const [d, w] of [['M-30 6C-30 -10 -8 -18 10 -14C24 -10 22 0 14 -2', 3], ['M30 12C30 26 6 32 -12 28C-26 24 -22 14 -14 17', 3], ['M-22 -20C-8 -28 14 -28 24 -18', 2]]) { s.line(d, '#33704f', w + 2.2); s.line(d, '#d8fbe6', w); } for (const [x, y] of [[26, -8], [-28, 18], [4, 30]]) s.path(`M${x} ${y}q6 -6 11 0q-5 5 -11 0Z`, '#8fe0a8', { sw: 1.2 }); });
fig('fx-pyrrheus', [-34, -34, 68, 68], (s) => { for (const [x, y, k] of [[-27, 14, .5], [27, 14, .5], [-24, -4, .34], [24, -4, .34], [-12, 27, .36], [12, 27, .36]]) { const n = (a, b) => `${f1(x + a * k)} ${f1(y + b * k)}`; s.path(`M${n(-12, 0)}C${n(-16, -12)} ${n(-4, -16)} ${n(0, -34)}C${n(8, -18)} ${n(17, -12)} ${n(12, 0)}Q${n(0, 8)} ${n(-12, 0)}Z`, '#ff7a1f', { sw: 1.5 }); s.path(`M${n(-5, 0)}Q${n(-6, -10)} ${n(1, -18)}Q${n(9, -5)} ${n(5, 0)}Z`, '#ffe08a', { nostroke: true }); } for (const [x, y] of [[-18, -24], [20, -20], [30, 0], [-31, -6]]) s.path(starD(x, y, 3.6), '#ffc27a', { nostroke: true }); });
fig('fx-chionea', [-36, -38, 72, 76], (s) => { for (const [x, y, z] of [[-27, -14, .72], [28, -20, .55], [26, 18, .66], [-24, 24, .5], [2, -33, .46]]) { symbol(s, 'chionea', x, y, z + .06, '#2f6aa4'); symbol(s, 'chionea', x, y, z, '#ffffff'); } for (const [x, y] of [[-30, 14], [-20, 20], [22, 26], [30, 8]]) s.path(`M${x} ${y}l3 -10l4 10l-3 4Z`, '#dff6ff', { sw: 1.3 }); });
fig('fx-selandra', [-34, -44, 68, 80], (s) => { s.path('M-10 -44L10 -44L27 12Q0 24 -27 12Z', '#d9ccff', { nostroke: true, op: .28 }); for (const [x, y, z] of [[-24, -16, .8], [25, -6, .65]]) symbol(s, 'selandra', x, y, z, '#f3eeff'); for (const [x, y, r] of [[-14, -30, 4.6], [16, -28, 3.6], [28, 16, 4], [-28, 12, 3.4], [0, 30, 3]]) s.path(starD(x, y, r), '#ffffff', { stroke: '#5e449e', sw: .8 }); });
fig('fx-brontar', [-36, -34, 72, 66], (s) => { for (const d of ['M-20 -28L-30 -8L-22 -9L-31 16', 'M22 -26L31 -6L23 -5L30 20', 'M-6 -32L2 -25L-4 -22L5 -16', 'M-22 26L-10 22L-8 29L6 24']) { s.line(d, '#2f55c0', 5.4); s.line(d, '#fff2b0', 2.6); } for (const [x, y] of [[-32, 18], [32, 22], [14, -31]]) s.path(starD(x, y, 4.6), '#ffffff', { nostroke: true }); });
fig('fx-orogas', [-36, -40, 72, 76], (s) => { for (const [x, y, r] of [[-28, -14, 5], [27, -20, 4], [30, 14, 5], [-30, 18, 3.6], [-8, -34, 4.4], [12, 28, 3.6]]) s.path(starD(x, y, r), '#fff0b0', { stroke: '#8d7f66', sw: .8 }); });
fig('matt', [-24, -20, 48, 40], (s) => { s.ell(0, 3, 23, 17, '#4a4a60', { nostroke: true, op: .42 }); s.circ(19, -14, 8.5, '#d8d4e0', { stroke: INK, sw: 1.8 }); s.line('M15 -18L23 -10M23 -18L15 -10', '#6a4a6a', 2.6); });
fig('frei-zeiger', [-9, -12, 18, 16], (s) => { s.path('M0 2L-7 -9L-2.5 -8L0 -11L2.5 -8L7 -9Z', '#fff6d0', { sw: 1.6 }); });
fig('strahlen', [-130, -130, 260, 260], (s) => { for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, w = i % 2 ? .07 : .11, r = i % 2 ? 92 : 128; s.path(`M0 0L${f1(Math.cos(a - w) * r)} ${f1(Math.sin(a - w) * r)}L${f1(Math.cos(a + w) * r)} ${f1(Math.sin(a + w) * r)}Z`, '#ffe08a', { nostroke: true, op: .34 }); } s.circ(0, 0, 46, '#fff0b0', { nostroke: true, op: .3 }); });
// Orogas setzt sich (Ursprung = Sitzmitte)
fig('orogas', [-62, -122, 124, 160], (s) => {
  const st = '#c3ad92', stL = '#ddcbb0', stD = '#94806c', hair = '#cdb995', moss = '#8a9c3a', mossL = '#b4c25a', cloth = '#6f8036', cream = '#f4e8cc';
  s.ell(0, 28, 46, 10, '#2c2550', { nostroke: true, op: .4 });
  s.path('M-38 -38C-52 -20 -46 16 -38 26Q0 40 38 26C46 16 52 -20 38 -38Q0 -56 -38 -38Z', cream, { sw: 3 });
  s.path('M-38 -38C-52 -20 -46 16 -38 26Q-26 31 -14 31C-24 6 -10 -20 14 -44Q-14 -52 -38 -38Z', cloth, { sw: 2.6 });
  s.line('M-12 29C-20 6 -8 -18 16 -42', '#f2c14e', 3.6); s.circ(-22, -34, 7, '#f2c14e', { stroke: INK, sw: 2 }); s.circ(-22, -34, 3, '#b9772f', { nostroke: true });
  for (const m of [-1, 1]) { // Arme und Haende auf den Knien
    s.path(`M${34 * m} -38C${56 * m} -34 ${56 * m} -8 ${46 * m} 6L${30 * m} 10C${36 * m} -6 ${34 * m} -16 ${28 * m} -26Z`, st, { sw: 2.8 });
    s.line(`M${32 * m} -1L${50 * m} -5`, INK, 8); s.line(`M${32 * m} -1L${50 * m} -5`, '#f2c14e', 5);
    s.path(`M${26 * m} 6Q${44 * m} 0 ${48 * m} 12Q${44 * m} 22 ${28 * m} 20Q${20 * m} 14 ${26 * m} 6Z`, stL, { sw: 2.6 }); for (const a of [30, 36, 42]) s.line(`M${a * m} 13l${m} 7`, stD, 1.6);
    s.path(blob(40 * m, -34, 9, 6, 8, .25, rng(3 + m)), moss, { sw: 1.6 });
  }
  s.path('M-34 -80C-44 -100 -20 -118 0 -116C24 -118 44 -100 34 -78C44 -66 36 -52 28 -52L-28 -52C-38 -54 -44 -66 -34 -80Z', hair, { sw: 3 });
  s.path('M-23 -84Q-26 -108 0 -108Q26 -108 23 -84Q24 -66 0 -60Q-24 -66 -23 -84Z', stL, { sw: 2.6 });
  s.path('M-25 -74C-30 -56 -20 -38 -8 -36Q-4 -30 0 -34Q4 -28 9 -36C22 -40 30 -56 25 -74Q12 -66 0 -68Q-12 -66 -25 -74Z', hair, { sw: 2.8 });
  for (const d of ['M-14 -60q2 10 -2 16', 'M-3 -55q3 9 0 17', 'M10 -58q3 8 -1 15']) s.line(d, stD, 1.8);
  s.path('M-16 -68Q-8 -75 0 -69Q8 -75 16 -68Q8 -62 0 -65Q-8 -62 -16 -68Z', hair, { sw: 2 });
  s.line('M-9 -61Q0 -57 9 -61', INK, 2.2);
  for (const m of [-1, 1]) { s.line(`M${4 * m} -88q${6 * m} -5 ${13 * m} -1`, INK, 2.8); s.line(`M${6 * m} -82q${4 * m} -4 ${9 * m} 0`, INK, 2.4); s.circ(17 * m, -73, 3.6, '#e8957a', { nostroke: true, op: .65 }); }
  s.path('M-3 -84Q-7 -71 0 -71Q7 -71 3 -84', st, { sw: 2 });
  s.line('M-24 -100Q0 -112 24 -100', '#5e7428', 3);
  for (let i = 0; i < 11; i++) { const x = -25 + i * 5, y = -101 - Math.sin(i / 10 * Math.PI) * 9; s.path(`M${x} ${y}q3 -8 8 -6q-1 8 -8 6Z`, i % 2 ? moss : mossL, { sw: 1.3 }); }
  for (const [x, y] of [[-18, -108], [2, -113], [20, -106]]) { s.circ(x, y, 3.6, '#fff8e8', { stroke: INK, sw: 1.2 }); s.circ(x, y, 1.3, '#f2c14e', { nostroke: true }); }
  for (const [x, y, a, b] of [[-30, -66, 7, 5], [27, -46, 9, 5], [-14, -44, 6, 4]]) s.path(blob(x, y, a, b, 8, .3, rng(9)), mossL, { sw: 1.3 });
});

// ---------- Positionen ----------
// Eintrag: [figur, x, y, massstab, verzoegerungS]
const R = rng(5);
const fires = [];
for (const [x, y, k] of RANDFIRE) fires.push([x, y - 34 * k, k * 1.02]);
for (const x of [90, 810]) fires.push([x, 592 - 34 * 1.7, 1.75]);
for (const [c, r] of [[5, 2], [5, 4], [5, 5], [5, 9], [14, 5], [14, 9]]) fires.push([cx(c), cy(r) + 17 - 33, 1]);
export const FIRES = fires.map(([x, y, k]) => [+x.toFixed(1), +y.toFixed(1), k]);
export const POS = {
  flamme: FIRES.map(([x, y, k], i) => [['flamme-a', 'flamme-b', 'flamme-c'][i % 3], x, y, k, +(i * .23 % 1.1).toFixed(2)]),
  funke: FIRES.flatMap(([x, y, k], i) => [0, 1, 2].map((j) => ['funke', +(x + (j - 1) * 9 * k).toFixed(1), +(y - 16 * k).toFixed(1), +(.55 + .25 * k).toFixed(2), +((i * .41 + j * .9) % 2.6).toFixed(2)])),
  kerze: [...CANDLES.map(([x, y], i) => ['kerze-flamme', x, y - 23, 1, +(i * .3).toFixed(2)]), ...WAX.map(([x, y, h], i) => ['kerze-flamme', x, y - h - 3, .92, +((i * .37) % 1.3).toFixed(2)])],
  dampf: [[336, 312], [360, 352], [533, 362], [546, 303], [113, 232], [448, 326]].map(([x, y], i) => ['dampf', x, y, i === 5 ? .7 : .85, +(i * .7).toFixed(2)]),
  wellenring: [[436, 340], [466, 343], [340, 568], [372, 580], [96, 458], [124, 460]].map(([x, y], i) => ['wellenring', x, y, i < 2 ? .9 : .8, +(i * .65).toFixed(2)]),
  tropfen: [[86, 410], [134, 410], [72, 446], [148, 446], [348, 586]].map(([x, y], i) => ['tropfen', x, y, 1, +(i * .31).toFixed(2)]),
  note: [[398, 86], [452, 58], [508, 68], [470, 84]].map(([x, y], i) => ['note', x, y, 1, i * .9]),
  banner: BANNERS.map(([x, y, k], i) => ['banner-' + k, x, y - 8, 1, +(i * .5).toFixed(2)]),
  wolke: [[-250, 352, 1], [1150, 118, .8], [-40, 668, 1.1], [420, 676, 1.4], [850, 668, 1], [-290, 605, .9]].map(([x, y, k], i) => ['wolke', x, y, k, i * 4]),
  sternbild: SKYPOS.map(([, x, y], i) => [`sternbild-${i}`, x, y, 1, +(i * 1.3).toFixed(1)]),
  stern: Array.from({ length: 34 }, (_, i) => { const side = i % 3; const x = side === 0 ? rr(R, -330, -80) : side === 1 ? rr(R, 985, 1230) : rr(R, 150, 750); const y = side === 2 ? rr(R, 4, 30) : rr(R, 6, 560); return ['stern', +x.toFixed(0), +y.toFixed(0), +rr(R, .5, 1).toFixed(2), +rr(R, 0, 3).toFixed(2)]; }),
  staub: Array.from({ length: 9 }, (_, i) => ['staubkorn', +(590 + rr(R, -30, 30)).toFixed(0), +(440 + rr(R, -10, 16)).toFixed(0), +rr(R, .7, 1.2).toFixed(2), +(i * .55).toFixed(2)]),
  motte: [[793, 366], [760, 450], [838, 420], [450, 58]].map(([x, y], i) => ['motte', x, y, 1, i * .8]),
  sternschnuppe: [['sternschnuppe', -130, 130, 1, 2], ['sternschnuppe', 1040, 60, .8, 9]],
  fuchs: [['fuchs-lid', 513.5, 413, 1, 0]],
};
export const MOTION = {
  flamme: { periodeS: .7, skalaX: [1, .86], skalaY: [1, 1.18] }, funke: { periodeS: 2.6, hubPx: 46, driftPx: 8 }, kerze: { periodeS: .55, skalaY: [.86, 1.14] },
  dampf: { periodeS: 4.2, hubPx: 26, skala: [.5, 1.3], deckkraft: .85 }, wellenring: { periodeS: 3.2, skala: [.2, 1.25] }, tropfen: { periodeS: 1.5, fallPx: 16 },
  note: { periodeS: 3.6, hubPx: 34, driftPx: 14 }, banner: { periodeS: 2.4, skewDeg: 4 }, wolke: { periodeS: 26, wegPx: 46 },
  sternbild: { periodeS: 9, wegPx: [8, 5], deckkraft: [.45, 1] }, stern: { periodeS: 3, deckkraft: [.15, 1] }, staub: { periodeS: 5, hubPx: 40 },
  motte: { periodeS: 4, radiusPx: 14 }, sternschnuppe: { periodeS: 11, sichtbarAnteil: .12, wegPx: [-230, 78] }, fuchs: { periodeS: 6.5, zuAnteil: .06 },
  mechanik: { ringPulsS: 1.6, fxDrehungS: { anemor: 3, pyrrheus: .6, chionea: 4, selandra: 3, brontar: .5, orogas: 6 }, endeStrahlenS: 24, orogasEinblendenS: 1.6, matt: 'statisch', freiZeigerS: 1.2 },
  gegner: { tempoPxProS: 52, abstandS: 2.1 },
};
export function writeFigures() {
  for (const [n, b] of Object.entries(FIG)) fs.writeFileSync(D + `figures/${n}.svg`, svgFile(b, BOX[n]));
  const pos = { _info: 'Eintrag [figur,x,y,massstab,verzoegerungS] in Rahmen-px (Kachel 40, Feld ab 50,50). stuehle: Kachel, Gott, passender Turm.', ...POS, stuehle: Object.entries(GOD).map(([id, g]) => ({ id, kachel: g.tile, mitte: [cx(g.tile[0]), cy(g.tile[1])], turm: g.tower ?? 'jeder', farbe: g.c })) };
  fs.writeFileSync(D + 'sechster-stuhl-positions.json', JSON.stringify(pos).replace(/\],\[/g, '],\n['));
  fs.writeFileSync(D + 'sechster-stuhl-motion.json', JSON.stringify(MOTION, null, 1));
}
export const put = (n, x, y, k = 1, op = 1) => { const g = `<g transform="translate(${x} ${y}) scale(${k})">${FIG[n]}</g>`; return op < 1 ? `<g opacity="${op}">${g}</g>` : g; };
export function still({ t = true } = {}) {
  let o = '';
  for (const [key, list] of Object.entries(POS)) {
    if (['fuchs', 'sternschnuppe', 'wellenring', 'funke'].includes(key) && !t) continue;
    if (key === 'fuchs') continue;
    list.forEach(([n, x, y, k], i) => {
      if (key === 'funke') o += put(n, x, y - (i * 13 % 34), k);
      else if (key === 'note') o += put(n, x, y - (i % 3) * 8, k);
      else if (key === 'sternschnuppe') { if (i === 0) o += put(n, x, y, k); }
      else if (key === 'sternbild') o += put(n, x, y, k, .7);
      else o += put(n, x, y, k);
    });
  }
  return o;
}
export function chairState(id, state) {
  const [x, y] = [cx(GOD[id].tile[0]), cy(GOD[id].tile[1])];
  if (state === 'passend') return put('ring-' + id, x, y) + put('fx-' + id, x, y);
  if (state === 'matt') return put('matt', x, y);
  return put('frei-zeiger', x, y - 4);
}
