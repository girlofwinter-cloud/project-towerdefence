// Wetterschleier, Teilchen, Hilfen und der grosse Moment. Jede Figur sitzt um (0,0).
import fs from 'fs';
import { S, C, f1, blob, rng } from './lib.mjs';
import { N, INK, funke, wolke } from './teile.mjs';
import { GODC, NAMES } from './gods.mjs';
import { GOTT } from './layout.mjs';
const D = new URL('../figures/', import.meta.url).pathname;
const save = (n, f) => { const s = new S(); f(s); fs.writeFileSync(D + 'fx-' + n + '.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680">\n${s}\n</svg>\n`); };
const flat = (s, d, col, op = 1) => s.path(d, col, { ...N, op });
const soft = (s, cx, cy, rx, ry, col, op, k = 6) => { for (let i = 0; i < k; i++) s.ell(cx, cy, rx * (1 - i / (k + 1)), ry * (1 - i / (k + 1)), col, { ...N, op }); };
for (const n of NAMES) { const [g, gl] = GODC[n]; save('schleier-' + n, (s) => soft(s, 0, 0, 108, 82, n === 'chionea' ? '#ffffff' : g, .055, 7)); save('hauch-' + n, (s) => soft(s, 0, 0, 58, 26, gl, .07, 5)); }
// Band: an beiden Enden spitz, weich (Wind)
const band = (s, col, op, l = 56) => { flat(s, `M${-l} 6C${-l * .5} -8 ${-l * .1} -10 ${l * .3} -3C${l * .6} 2 ${l * .85} -2 ${l * .82} -10C${l * .8} -15 ${l * .66} -13 ${l * .68} -9C${l * 1.02} -16 ${l * 1.04} 8 ${l * .6} 7C${l * .3} 6 ${-l * .2} -8 ${-l} 6Z`, col, op); };
save('boee', (s) => { band(s, '#ffffff', .85); band(s, '#8fd6a8', .5, 40); });
save('blatt', (s) => { s.path('M-7 2Q-2 -7 8 -4Q3 6 -7 2Z', '#7fbf6a', { stroke: INK, sw: 1.2 }); s.line('M-7 2Q0 -1 6 -3', '#3f6a30', 1); });
save('bluete', (s) => { for (let i = 0; i < 5; i++) { const a = i * 1.2566; s.circ(Math.cos(a) * 3.4, Math.sin(a) * 3.4, 2.8, '#fff6f0', { stroke: '#8a5a6a', sw: .8 }); } s.circ(0, 0, 2, C.gold, N); });
save('glut', (s) => { s.circ(0, 0, 6, '#ffb02e', { ...N, op: .3 }); s.circ(0, 0, 2.8, '#ff7a1f', { stroke: '#8a3414', sw: .8 }); s.circ(-.6, -.8, 1.1, '#fff0a0', N); });
save('hitze', (s) => { for (const [x, o] of [[-9, .45], [8, .32]]) flat(s, `M${x} 22C${x - 9} 10 ${x + 8} 2 ${x} -10C${x - 5} -17 ${x - 1} -23 ${x + 1} -26C${x + 2} -20 ${x + 2} -16 ${x + 6} -10C${x + 14} 2 ${x - 1} 11 ${x} 22Z`, '#ff9a3c', o); });
save('flocke', (s) => { for (const [col, w] of [['#5f8fbe', 3.2], ['#ffffff', 1.6]]) s.line('M0 -6V6M-5.2 -3L5.2 3M-5.2 3L5.2 -3', col, w); });
save('reif', (s) => { const q = rng(5); flat(s, blob(0, 0, 34, 13, 12, .24, q), '#ffffff', .5); flat(s, blob(-4, -2, 20, 7, 9, .2, q), '#d8f3ff', .7); for (const [x, y, k] of [[-18, -2, .6], [12, 3, .5], [20, -6, .4]]) funke(s, x, y, k, '#ffffff'); });
save('kristall', (s) => { s.path('M-7 6L-9 -3L-4 -14L1 -2L-1 6Z', '#d8f3ff', { stroke: '#4a7ea8', sw: 1.4 }); s.path('M1 6L3 -6L7 -9L10 0L7 6Z', '#a8daf2', { stroke: '#4a7ea8', sw: 1.4 }); });
save('mond', (s) => { s.circ(0, 0, 8, '#ffffff', { ...N, op: .3 }); flat(s, 'M2 -6C-7 -5 -7 6 2.6 6C-2 3 -2 -3 2 -6Z', '#ffffff'); s.line('M2 -6C-7 -5 -7 6 2.6 6C-2 3 -2 -3 2 -6Z', '#7a62b0', 1.1); });
save('mondsee', (s) => { soft(s, 0, 0, 44, 17, '#ffffff', .12, 5); s.ell(0, 0, 34, 12, null, { stroke: '#ffffff', sw: 2, op: .65 }); });
save('wolke', (s) => { wolke(s, 0, 0, 70, 24, 7, { col: '#8c80ae', unter: '#665a8c', linie: '#3f3560', saum: false, sw: 2 }); s.line('M-30 -2Q-20 -18 -6 -14Q4 -26 18 -18', '#ffe27a', 2, { op: .9 }); });
save('blitz', (s) => { s.circ(0, 4, 16, '#fff2a8', { ...N, op: .28 }); s.path('M3 -12L-9 8H-1L-5 22L10 1H2L7 -12Z', '#ffe259', { stroke: '#6a4a10', sw: 1.8 }); });
save('funke', (s) => funke(s, 0, 0, .9, '#ffffff'));
save('goldfunke', (s) => { s.circ(0, 0, 7, '#ffd469', { ...N, op: .3 }); funke(s, 0, 0, 1.1, '#f2a82e'); funke(s, 0, 0, .6, '#fff6c8'); });
for (const n of NAMES) save('spur-' + n, (s) => { const [g, gl] = GODC[n]; s.circ(0, 0, 9, gl, { ...N, op: .45 }); funke(s, 0, 0, 1.15, g); funke(s, 0, 0, .6, '#ffffff'); });
save('freundring', (s) => { s.ell(0, 0, 66, 17, null, { stroke: '#fff6c8', sw: 6, op: .6 }); s.ell(0, 0, 66, 17, null, { stroke: '#f2a82e', sw: 2.6 }); });
// Hilfen
save('rueckenwind', (s) => { band(s, '#ffffff', .95, 62); band(s, '#6fbf8c', .65, 44); s.path('M-58 -3L-72 6L-56 12L-61 5Z', '#ffffff', { stroke: '#4a8a66', sw: 1.6 }); });
save('hammer', (s) => { s.path('M-4 -6H4L5 30H-5Z', '#8a5a2c', { sw: 2.2 }); s.path('M-22 -24Q-24 -8 -22 -4H22Q24 -14 22 -24Z', C.gold, { sw: 2.6 }); s.line('M-18 -19H16', '#fff6c8', 2.6); });
save('schlagring', (s) => { s.ell(0, 0, 34, 13, null, { stroke: '#ffd469', sw: 6, op: .8 }); s.ell(0, 0, 34, 13, null, { stroke: '#e8742c', sw: 2 }); });
save('eisbluete', (s) => { s.circ(0, 0, 18, '#ffffff', { ...N, op: .3 }); for (let i = 0; i < 6; i++) { const a = i * 1.0472, c = Math.cos(a), n = Math.sin(a), P = (u, v) => `${f1(u * c - v * n)} ${f1((u * n + v * c) * .8)}`; s.path(`M${P(2, 0)}L${P(9, -4)}L${P(17, 0)}L${P(9, 4)}Z`, '#eefaff', { stroke: '#3f7aaa', sw: 1.3 }); } s.circ(0, 0, 3.4, '#8fd0f2', { stroke: '#3f7aaa', sw: 1.2 }); });
save('mondblick', (s) => { soft(s, 0, -26, 24, 46, '#ffffff', .1, 5); soft(s, 0, 4, 34, 14, '#e6dcff', .2, 5); s.ell(0, 4, 24, 9, null, { stroke: '#8a72c0', sw: 2 }); flat(s, 'M3 -10C-11 -8 -11 10 4 10C-3 5 -3 -5 3 -10Z', '#ffffff'); });
save('kette', (s) => { s.circ(0, 0, 22, '#fff2a8', { ...N, op: .28 }); const d = 'M-23 0L-10 -8L-6 2L5 -6L9 6L23 0'; s.line(d, '#6a4a10', 7); s.line(d, '#ffe259', 4); s.line(d, '#ffffff', 1.4); s.line('M-6 2L-10 12', '#6a4a10', 3.6); s.line('M-6 2L-10 12', '#ffe259', 1.8); });
save('kette-v', (s) => { s.circ(0, 0, 22, '#fff2a8', { ...N, op: .28 }); const d = 'M0 -23L-8 -10L2 -6L-6 5L6 9L0 23'; s.line(d, '#6a4a10', 7); s.line(d, '#ffe259', 4); s.line(d, '#ffffff', 1.4); });
save('torlicht', (s) => { soft(s, 0, 0, 170, 100, '#fff3b0', .075, 7); s.ell(0, 0, 66, 44, null, { stroke: '#ffd469', sw: 3, op: .7 }); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; funke(s, +f1(Math.cos(a) * (i % 2 ? 108 : 84)), +f1(Math.sin(a) * (i % 2 ? 64 : 50)), i % 2 ? 1.2 : .8, '#fffaf0'); } });

// ---- Orte ----
const boden = {}, wetter = {};
for (const n of NAMES) { const [x, y] = GOTT[n]; boden[n] = [['fx-schleier-' + n, x, y - 55, 1, 'atmen', 0]]; wetter[n] = [['fx-hauch-' + n, x, y - 12, 1, 'nebeln', 0]]; }
const P = (n, fig, list, anim, sc = 1) => { const [x, y] = GOTT[n]; list.forEach(([dx, dy, k = 1], i) => wetter[n].push(['fx-' + fig, x + dx, y + dy, sc * k, anim, +(i * .61).toFixed(2)])); };
const B = (n, fig, list, anim) => { const [x, y] = GOTT[n]; list.forEach(([dx, dy, k = 1], i) => boden[n].push(['fx-' + fig, x + dx, y + dy, k, anim, +(i * .7).toFixed(2)])); };
P('anemor', 'boee', [[-62, -92, .8], [66, -44, .9], [-54, -20, .6]], 'wehen'); P('anemor', 'blatt', [[-76, -60], [-50, -124], [70, -106, 1.2], [88, -70], [-84, -14], [50, -4]], 'treiben'); P('anemor', 'bluete', [[-66, -100], [76, -24], [34, -138]], 'treiben');
P('pyrrheus', 'hitze', [[-64, -46], [66, -60], [-52, -100, .7]], 'flimmern'); P('pyrrheus', 'glut', [[-70, -20], [-58, -74, .8], [60, -28], [72, -88, .8], [-36, -130, .6], [44, -126, .7], [-78, -50, .7], [80, -52]], 'steigen'); B('pyrrheus', 'schlagring', [[0, -2, 1.9]], 'atmen');
B('chionea', 'reif', [[-58, -2], [58, -6, .9], [8, 16, 1.2], [-62, -46, .7]], 'atmen'); P('chionea', 'kristall', [[-58, -2], [-48, 4, .8], [56, -6], [64, 2, .7]], 'atmen'); P('chionea', 'flocke', [[-70, -120], [-48, -86, .8], [-78, -44], [-44, -140, .7], [50, -130], [72, -92, .8], [58, -52], [86, -36, .7], [-28, -160, .8], [30, -154], [80, -140, .7], [-84, -84, .6]], 'fallen');
B('selandra', 'mondsee', [[0, -4, 1.45]], 'atmen'); P('selandra', 'mond', [[-58, -96, 1.2], [-46, -130], [52, -124, 1.1], [64, -78], [-66, -40, .9], [58, -20, .8]], 'wiegen'); P('selandra', 'funke', [[-70, -70], [42, -148, .8], [76, -108], [-34, -150, .7], [70, -46, .7]], 'funkeln');
P('brontar', 'wolke', [[-56, -138, .82], [58, -118, .95]], 'wiegen'); P('brontar', 'blitz', [[-60, -116], [62, -96, .9]], 'zucken'); P('brontar', 'funke', [[-66, -48, .8], [56, -40, .7], [-30, -148, .6]], 'funkeln');
const freund = {}; for (const n of NAMES) { const [x, y] = GOTT[n]; freund[n] = [['fx-freundring', x, y + 3, 1, 'atmen', 0], ...[[-52, -20], [48, -34], [-40, -96], [54, -108], [6, -146]].map(([dx, dy], i) => ['fx-goldfunke', x + dx, y + dy, i % 2 ? .7 : 1, 'steigen', +(i * .5).toFixed(2)])]; }
const hilfe = {
  anemor: [[300, 430], [210, 430], [390, 424], [150, 500], [345, 440]].map(([x, y], i) => ['fx-rueckenwind', x, y, .9, 'schieben', i * .2]),
  pyrrheus: [[390, 540], [470, 552], [545, 540]].flatMap(([x, y], i) => [['fx-schlagring', x, y + 8, 1, 'ring', i * .35], ['fx-hammer', x, y - 34, 1, 'schlag', i * .35]]),
  chionea: [[550, 545], [545, 505], [556, 470], [548, 430], [552, 395], [590, 390]].map(([x, y], i) => ['fx-eisbluete', x, y, 1, 'spriessen', i * .2]),
  selandra: [[340, 230], [420, 230], [500, 230], [580, 230], [660, 230]].map(([x, y], i) => ['fx-mondblick', x, y, 1, 'aufscheinen', i * .18]),
  brontar: [[270, 130, 1], [270, 170, 1], [270, 214, 1], [312, 230, 0], [352, 230, 0], [392, 230, 0]].map(([x, y, v], i) => [v ? 'fx-kette-v' : 'fx-kette', x, y, 1, 'zucken', i * .09]),
};
// Lichtbahn: Gott -> sein Stuhl -> sein Siegel am Tempel
const bez = (a, b, c, t) => [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * b[k] + t * t * c[k]);
const STUHLX = (i) => [427 + i * 26.5, 290];
const bahn = {}; NAMES.forEach((n, i) => { const [x, y, k] = GOTT[n]; const a = [x, y - 140 * k], c = STUHLX(i), m = [(a[0] + c[0]) / 2, Math.min(a[1], c[1]) - 90]; const d = [506 + i * 22, 138], m2 = [(c[0] + d[0]) / 2 + (i - 2) * 30, (c[1] + d[1]) / 2];
  bahn[n] = [...Array.from({ length: 13 }, (_, j) => bez(a, m, c, j / 12)), ...Array.from({ length: 9 }, (_, j) => bez(c, m2, d, (j + 1) / 9))].map(([px, py], j) => ['fx-spur-' + n, +f1(px), +f1(Math.max(12, py)), +(.62 + .38 * ((j % 3) / 2)).toFixed(2), 'bahn', +(j * .075).toFixed(3)]); });
const stimm = [];
const S_ = (f, x, y, anim, delay, sc = 1) => stimm.push([f, x, y, anim, delay, sc]);
for (const [i, [x, y, k]] of [[-150, 240, 1.3], [-60, 486, 1], [1050, 190, 1.2], [1000, 510, 1.1], [330, 668, 1], [690, 668, .9]].entries()) S_('fx-schwade', x, y, 'ziehen', i * 4, k);
// Glitzern in Gruppen und Bahnen: Tempeltor, Treppe, Fluegel, Wolkenkante
[[496, 14], [604, 18], [420, 44], [680, 40], [550, 8]].forEach(([x, y], i) => S_('fx-funke', x, y, 'funkeln', i * .5, i === 4 ? 1.3 : .9));
[[550, 196], [536, 174], [562, 160], [548, 142]].forEach(([x, y], i) => S_('fx-goldfunke', x, y, 'funkeln', i * .35, .8));
[[50, 440], [86, 478], [42, 520], [100, 566], [68, 610]].forEach(([x, y], i) => S_('fx-funke', x, y, 'funkeln', i * .45, .8));
[[862, 180], [884, 196], [846, 200], [40, 190], [58, 200], [330, 118], [426, 196], [760, 440], [780, 452]].forEach(([x, y], i) => S_('fx-goldfunke', x, y, 'funkeln', i * .29, .6));
save('schwade', (s) => soft(s, 0, 0, 120, 22, '#ffffff', .11, 6));
fs.writeFileSync(D + 'fx-positions.json', JSON.stringify({ boden, wetter, freund, hilfe, bahn, stimmung: stimm }));
console.log('fx', stimm.length, Object.values(wetter).flat().length);
