import { C, S, f, rng, rr, hauch, stern4, smooth, blob, poly, taper } from './lib.mjs';
import { stein, rune, SIEBEN, MUTTER } from './stones.mjs';
import { RILLEN, BOGEN, ringPunkte, RING } from './scene.mjs';
export const FIG = {};
const fig = (n, fn) => { const s = new S(); fn(s); FIG[n] = s.toString(); };
for (const st of SIEBEN) {
  const g = st.g, M = [g.M[0], g.M[1]];
  fig(`stein-${st.nr}`, (s) => stein(s, g, 0, 0, { runes: 'matt', sw: 2.4 }));
  fig(`rune-${st.nr}`, (s) => { rune(s, g, 0, 0, 2.9, true, 1.6); s.l(poly([g.V[1], g.V[2], g.V[3]], false), '#fff6a1', 2.2, { op: .95 }); s.l(poly([g.V[3], g.V[4], g.V[5]], false), C.goldL, 1.8, { op: .8 }); });
  fig(`aura-${st.nr}`, (s) => { hauch(s, M[0], M[1], g.w * 1.25, g.h * .8, '#ffe98a', .55, 8); });
}
// Kreis der Wirkung (r = 104 = 2,6 Kacheln, echter Kreis wie im Spiel)
fig('kreis', (s) => { s.c(0, 0, 104, '#fff2a0', 0, { op: .08 }); s.c(0, 0, 96, null, 0, { stroke: '#fff2a0', sw: 12, op: .12 }); s.c(0, 0, 104, null, 0, { stroke: '#5a4410', sw: 3.6, op: .28 }); s.c(0, 0, 104, null, 0, { stroke: '#fff2a0', sw: 2, op: .95 });
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832; s.c(Math.cos(a) * 104, Math.sin(a) * 104, i % 2 ? 1.8 : 3, '#fffbe0'); } });
fig('kreis-fest', (s) => { s.c(0, 0, 104, '#ffd84a', 0, { op: .09 }); s.c(0, 0, 104, null, 0, { stroke: '#5a3d10', sw: 8, op: .85 }); s.c(0, 0, 104, null, 0, { stroke: '#f2c14e', sw: 4.4 }); s.c(0, 0, 97, null, 0, { stroke: '#fff2a0', sw: 1.6, op: .9 });
  for (let i = 0; i < 4; i++) { const a = i / 4 * 6.2832 + .785, x = Math.cos(a) * 104, y = Math.sin(a) * 104; s.p(`M${f(x)} ${f(y - 10)}L${f(x + 9)} ${f(y)}L${f(x)} ${f(y + 10)}L${f(x - 9)} ${f(y)}Z`, '#f2c14e', 2.6); s.c(x, y, 2.6, '#5a3d10'); } });
fig('klangring', (s) => { s.e(0, 0, 100, 48, null, 0, { stroke: '#8a6a18', sw: 8, op: .2 }); s.e(0, 0, 100, 48, null, 0, { stroke: '#fff6b8', sw: 5 }); });
fig('siegel', (s) => { s.c(0, 0, 17, '#ffd84a', 0, { op: .3 }); s.p('M0 -13L12 0L0 13L-12 0Z', '#f2c14e', 2.6); s.p('M-5 -1H5V6H-5Z', C.petDD, 1.4); s.l('M-3 -1V-3Q-3 -6 0 -6Q3 -6 3 -3V-1', C.petDD, 2); });
fig('halte-reif', (s) => { s.e(0, 0, 24, 10, null, 0, { stroke: C.ink, sw: 7 }); s.e(0, 0, 24, 10, null, 0, { stroke: '#f2c14e', sw: 3.6 }); for (const [x, y] of [[-24, 0], [24, 0], [0, 10]]) s.p(`M${x} ${y - 6}L${x + 5} ${y}L${x} ${y + 6}L${x - 5} ${y}Z`, '#f2c14e', 2); });
// Klangsplitter: kleine Lichtrauten mit Schweif steigen aus dem Stein
[[5, 8], [4, 7], [3.5, 6]].forEach(([w, h], i) => fig(`splitter-${i}`, (s) => { s.c(0, 0, 10, '#ffe98a', 0, { op: .28 }); s.p(taper([[0, 3], [1, 10], [-1, 18]], 2.4, 2.4, .6), '#fff6a1', 0, { op: .6 }); s.p(`M0 ${-h}L${w} 0L0 ${h}L${-w} 0Z`, '#fffbe0', 1.4, { stroke: '#8a6a18' }); }));
fig('funke', (s) => { s.c(0, 0, 8, '#ffe98a', 0, { op: .3 }); s.p(stern4(0, 0, 7), '#fffbe0', 1.2, { stroke: '#a07a18' }); });
fig('lied-funke', (s) => { s.c(0, 0, 11, '#ffe98a', 0, { op: .35 }); s.p(stern4(0, 0, 9), '#fff6a1', 1.4, { stroke: '#8a6a18' }); });
fig('turm-schein', (s) => { s.e(0, 0, 25, 11, '#ffe98a', 0, { op: .4 }); s.e(0, 0, 20, 8.5, null, 0, { stroke: '#fff2a0', sw: 2.4 }); s.p(stern4(19, -8, 5), '#fffbe0', 1, { stroke: '#a07a18' }); });
// Mutterstein
fig('mutter-glanz', (s) => { hauch(s, 0, -68, 54, 86, '#ffe98a', .09, 6); rune(s, MUTTER.g, 0, 0, 3.4, true, 1.4); });
fig('mutter-welle', (s) => { s.e(0, 0, 100, 42, null, 0, { stroke: '#4a3a10', sw: 6, op: .18 }); s.e(0, 0, 100, 42, null, 0, { stroke: '#fff6b8', sw: 4 }); });
// Die Klangrillen leuchten der Reihe nach (grosser Moment)
for (let i = 0; i < RILLEN.length; i++) fig(`rille-${i}`, (s) => { for (const [j, a0, a1] of BOGEN) { if (j !== i) continue; const l = ringPunkte(j, a0, a1, 9); s.p(taper(l, 7, 7, .8), '#ffe98a', 0, { op: .4 }); s.p(taper(l, 2.6, 2.6, .8), '#fffbe0', 0, { op: .95 }); } });
fig('klopf', (s) => { s.e(0, 2, 30, 9, null, 0, { stroke: '#f0e4c6', sw: 3, op: .8 }); for (const [x, y, r] of [[-24, -5, 3], [-13, -11, 2], [15, -9, 2.6], [27, -3, 2], [3, -13, 1.6]]) s.c(x, y, r, '#d9cbab', 1.2); });
// der eine Finger der Riesenhand, der klopft (Drehpunkt = Gelenk, Ursprung)
fig('finger', (s) => { const st = '#c4b89e', hi = '#ded2b6'; s.p('M3 -8C-16 -13 -46 -10 -55 -6Q-66 0 -55 8C-40 11 -14 8 3 8Z', st); s.l('M2 -8C-16 -13 -46 -10 -55 -6Q-66 0 -55 8C-40 11 -14 8 2 8', C.ink, 2.6); s.p('M-2 -6C-18 -10 -44 -8 -52 -4L-50 0C-34 -3 -12 -3 -2 0Z', hi); s.l('M-39 -8q3 7 -1 15M-20 -10q3 9 0 18', C.line, 1.7); s.p('M-55 -3q7 -3 9 2q-3 5 -9 3q-3 -2 0 -5z', C.crL, 1.4); });
fig('pollen', (s) => { s.c(0, 0, 5, '#ffe98a', 0, { op: .35 }); s.c(0, 0, 2, '#fffbe0'); });
fig('glanz', (s) => { s.c(0, 0, 7, '#ffe98a', 0, { op: .25 }); s.p(stern4(0, 0, 8), '#fffbe6'); });
fig('falter', (s) => { s.p('M0 0Q-9 -10 -11 -3Q-10 3 0 1Q-7 8 -3 9Q1 8 1 2Q10 3 11 -3Q9 -10 0 0Z', '#fff3d2', 1.4); s.l('M0 -1V4', C.ink, 1.6); });
fig('blatt', (s) => { s.p('M-6 0Q0 -5 6 0Q0 4 -6 0Z', '#fff3e6', 1.2); });
fig('dunst', (s) => { hauch(s, 0, 0, 90, 11, '#fff0c4', .13, 9); hauch(s, 50, 5, 70, 9, '#fff0c4', .09, 8); hauch(s, -55, -3, 62, 8, '#fff0c4', .08, 8); });
fig('strahl', (s) => { for (const k of [1, .65, .35]) s.p(taper([[0, 0], [-90, 74], [-200, 140]], 30 * k, 30 * k, 1), '#ffe79a', 0, { op: .07 }); });
