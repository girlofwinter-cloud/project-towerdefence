// Zustands- und Effektfiguren. Alles in Rahmen-px (Ursprung 0,0). Schreibt figures/*.svg.
import fs from 'fs';
import { C, S, smooth, blob, rng, rr, f1 } from './lib.mjs';
import * as O from './objekte.mjs';
import { G, yArch, GAP, BOLTS, GODC } from './geo.mjs';
import { auge, finger, gesicht } from './orogas.mjs';
import { C as OC } from './r1/lib.mjs';
import { dreh } from './dreh.mjs';
const D = new URL('../', import.meta.url).pathname, INK = C.ink, DUNE = C.dune, N = { stroke: null, nostroke: true };
fs.mkdirSync(D + 'figures', { recursive: true });
for (const f of fs.readdirSync(D + 'figures')) fs.unlinkSync(D + 'figures/' + f);
const save = (name, fn, wrap) => {
  const s = new S(); fn(s, rng(name.length * 97 + name.charCodeAt(name.length - 1)));
  const body = wrap ? `<g transform="translate(${wrap[0]} ${wrap[1]}) scale(${wrap[2]})">\n${s}\n</g>` : `${s}`;
  fs.writeFileSync(D + `figures/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">\n${body}\n</svg>\n`);
};
const flat = (s, d, col, op = 1) => s.path(d, col, { ...N, op });
const poly = (pts) => 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
const ST = { l: '#fff6e0', m: '#f6e8cd', mm: '#e3cba6', d: '#c7ad88', dd: '#a78a86', line: '#7a5f66' };
const DOOR = { m: '#8d5a5c', l: '#a86e66', d: '#6e4252', line: '#4c2a3a' };
const B = G.bottom;
const archSeg = (x0, x1) => { const p = []; for (let x = x0; x < x1; x += 6) p.push([x, yArch(x)]); p.push([x1, yArch(x1)]); return p; };
const leaf = (x0, x1) => poly([[x0, B], ...archSeg(x0, x1), [x1, B]]);

// ---------- Licht im Spalt ----------
function innen(s, g) {
  const x0 = G.cx - g / 2, x1 = G.cx + g / 2;
  flat(s, leaf(x0, x1), '#ffb13c');
  if (g > 8) { flat(s, leaf(x0 + g * 0.12, x1 - g * 0.12), '#ffd468'); flat(s, leaf(x0 + g * 0.28, x1 - g * 0.28), '#fff0b0', 0.9); }
}
// ---------- Ein Fluegel: verwitterter dunkler Stein mit dem Ring der sechs ----------
function fluegel(s, side, g) {
  const edge = G.cx + side * g / 2, far = side < 0 ? G.xL : G.xR, x0 = Math.min(edge, far), x1 = Math.max(edge, far);
  if (x1 - x0 < 6) return;
  s.path(leaf(x0, x1), DOOR.m, { sw: 3.6 });
  const top = (x) => yArch(x);
  // Lichtkante zur Sonne und Schattenkante
  flat(s, poly([[x0 + 2, B - 2], ...archSeg(x0 + 2, Math.min(x0 + 16, x1 - 2)).map(([x, y]) => [x, y + 4]), [Math.min(x0 + 16, x1 - 2), B - 2]]), DOOR.l);
  if (x1 - x0 > 30) flat(s, poly([[x1 - 15, B - 2], ...archSeg(x1 - 15, x1 - 2).map(([x, y]) => [x, y + 4]), [x1 - 2, B - 2]]), DOOR.d);
  // Quaderfugen (grob, alt)
  for (const [y, a] of [[60, 3], [162, -3], [262, 2]]) { s.line(`M${x0 + 3} ${y}Q${(x0 + x1) / 2} ${y + a * 2} ${x1 - 3} ${y - a}`, DOOR.line, 3); s.line(`M${x0 + 5} ${y + 5}Q${(x0 + x1) / 2} ${y + 5 + a * 2} ${x1 - 5} ${y + 5 - a}`, DOOR.l, 2, { op: 0.8 }); }
  // halber Ring mit drei Feldern je Fluegel (wandert mit dem Fluegel)
  const rx = G.cx + side * g / 2, cy = 112;
  const arc = (rad) => { const p = []; for (let t = 0; t <= 180; t += 15) { const a = (-90 + t) * Math.PI / 180; const x = rx + side * Math.cos(a) * rad; if (x >= x0 + 2 && x <= x1 - 2) p.push([x, cy + Math.sin(a) * rad]); } return p; };
  for (const rad of [72, 38]) { const p = arc(rad); if (p.length > 2) { const d = 'M' + p.map((q) => `${f1(q[0])} ${f1(q[1])}`).join('L'); s.line(d, DOOR.line, 7); s.line(d, ST.d, 3); } }
  for (let i = 0; i < 4; i++) { const a = (-90 + i * 60) * Math.PI / 180; const p = [38, 72].map((r) => [rx + side * Math.cos(a) * r, cy + Math.sin(a) * r]); if (p.every(([x]) => x >= x0 - 1 && x <= x1 + 1)) s.line(`M${f1(p[0][0])} ${f1(p[0][1])}L${f1(p[1][0])} ${f1(p[1][1])}`, ST.d, 3, { op: 0.9 }); }
  for (let i = 0; i < 3; i++) { const a = (-60 + i * 60) * Math.PI / 180, x = rx + side * Math.cos(a) * 55; if (x > x0 + 8 && x < x1 - 8) O.glyphs(s, [[x, cy + Math.sin(a) * 55]], 2, '#ffd593', 0.8); }
  // Runenspalte unten
  const mx = side < 0 ? x0 + 30 : x1 - 30;
  if (x1 - x0 > 44) O.glyphs(s, [[mx, 212], [mx + 2, 238], [mx - 1, 276]], 1.7, '#d3a590', 0.85);
  s.line(side < 0 ? `M${x0 + 20} 6l8 22l-7 16l9 24M${x0 + 34} 200l-5 16` : `M${x1 - 24} 196l-9 18l7 14l-5 26M${x1 - 40} -20l6 18`, DOOR.line, 2.4);
  // Kante (Dicke) am Spalt
  if (g > 12) s.path(poly([[edge, B - 1], ...[[edge, top(edge)], [edge - side * 9, top(edge) + 6]], [edge - side * 9, B - 1]]), DOOR.d, { sw: 2.6 });
}
for (let n = 0; n <= 5; n++) save(`tor-${n}`, (s) => {
  const g = GAP[n];
  if (n === 0) { innen(s, G.xR - G.xL); return; }
  innen(s, g);
  if (g >= 44) { // sein Gesicht dicht hinter dem Spalt
    const x0 = G.cx - g / 2 + 3, x1 = G.cx + g / 2 - 3;
    const w = x1 - x0, top = g >= 90 ? 58 : g >= 60 ? 58 : 34;
    s.path(`M${x0} ${B}V${top + 20}Q${x0 + 2} ${top} ${G.cx} ${top}Q${x1 - 2} ${top} ${x1} ${top + 20}V${B}Z`, OC.skin, { sw: 2.8 });
    flat(s, `M${x0 + 2} ${top + 28}Q${G.cx} ${top + 2} ${x1 - 2} ${top + 28}V${top + 44}Q${G.cx} ${top + 30} ${x0 + 2} ${top + 44}Z`, OC.skinL, 0.7);
    for (let y = top - 4, row = 0; y > -40; y -= 20, row++) for (let x = x0 + 9 + (row % 2) * 7; x < x1 - 5; x += 19) { s.path(blob(x, y, 12, 12, 8, 0.12, rng(x * 3 + y)), OC.beard, { sw: 2 }); s.line(`M${x - 4} ${y + 2}q0 -8 8 -5q4 3 0 7`, OC.beardD, 1.8); }
    s.path(`M${x0} ${top + 16}Q${G.cx} ${top - 6} ${x1} ${top + 16}V${top + 6}Q${G.cx} ${top - 18} ${x0} ${top + 6}Z`, '#f2c14e', { sw: 2.4 });
    for (let y = 158; y < B - 6; y += 26) for (let x = x0 + 12; x < x1 - 6; x += 22) { s.path(blob(x + (y % 3) * 2, y, 14, 15, 8, 0.12, rng(x + y)), OC.beard, { sw: 2 }); s.line(`M${x - 4} ${y + 2}q0 -9 9 -6q5 4 0 8`, OC.beardD, 1.8); }
    s.line(`M${x0 + 6} 138q${(x1 - x0) * 0.3} -9 ${(x1 - x0) * 0.6} 4`, OC.skinD, 2.2);
  }
  fluegel(s, -1, g); fluegel(s, 1, g);
});
// Glut entlang des Spalts (pulsiert)
for (let n = 1; n <= 5; n++) save(`ritzen-${n}`, (s) => {
  const g = GAP[n], k = [0, 1.3, 1.15, 1, 0.9, 0.8][n];
  for (const side of [-1, 1]) {
    const x = G.cx + side * g / 2, d = `M${f1(x)} ${B}V${f1(yArch(x))}`;
    s.line(d, '#ffc84a', 12 * k, { op: 0.4 }); s.line(d, '#fff0b0', 3.2);
  }
  s.line(`M${G.xL} ${B}H${G.xR}`, '#ffc84a', 8 * k, { op: 0.5 }); s.line(`M${G.xL + 6} ${B}H${G.xR - 6}`, '#fff0b0', 2.4);
  for (const [x, y0, y1] of [[808, 40, 104], [938, 122, 190], [826, 186, 236], [920, 226, 272], [806, 224, 250]].slice(0, 2 + (5 - n))) if (x < G.cx - g / 2 - 8 || x > G.cx + g / 2 + 8) { s.line(`M${x} ${y0}l3 ${(y1 - y0) / 2}l-5 ${(y1 - y0) / 2}`, '#ffc84a', 7, { op: 0.4 }); s.line(`M${x} ${y0}l3 ${(y1 - y0) / 2}l-5 ${(y1 - y0) / 2}`, '#ffe08a', 2); }
});
// ---------- Lichtstreifen in die Ebene: breiter mit jedem gefallenen Riegel ----------
const RAYS = [ // [Startpunkt y, Winkel, Laenge, halbe Breite am Ende]
  [276, 166, 760, 34], [288, 157, 560, 26], [240, 184, 640, 24], [290, 104, 380, 20], [180, 196, 520, 20], [292, 157, 900, 18], [270, 176, 980, 16], [292, 96, 340, 18],
];
for (let n = 0; n <= 5; n++) save(`strahlen-${n}`, (s) => {
  const cnt = [8, 7, 6, 5, 3, 2][n], w = [2.3, 2, 1.65, 1.3, 1, 0.65][n], lk = [1.15, 1.05, 0.96, 0.86, 0.72, 0.55][n];
  RAYS.slice(0, cnt).forEach(([y, deg, len, hw]) => {
    const a = deg * Math.PI / 180, x = G.cx - GAP[n] / 3, L = len * lk, ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L, nx = -Math.sin(a), ny = Math.cos(a);
    for (const [k, col, op] of [[1, '#ffd23f', 0.24], [0.42, '#fff6c8', 0.34]]) flat(s, poly([[x + nx * 4, y + ny * 4], [ex + nx * hw * w * k, ey + ny * hw * w * k], [ex + Math.cos(a) * 24, ey + Math.sin(a) * 24], [ex - nx * hw * w * k, ey - ny * hw * w * k], [x - nx * 4, y - ny * 4]]), col, op);
  });
  s.ell(G.cx - 30, 300, 90 + GAP[n] * 0.6, 26 + (5 - n) * 4, '#ffe08a', { op: 0.22 });
});
// ---------- Riegel: uralte Balken mit Steinschuhen, das Zeichen des Gottes glimmt ----------
function sym(s, god, x, y, col) {
  const d = { anemor: `M${x - 7} ${y - 3}H${x + 2}Q${x + 7} ${y - 3} ${x + 5} ${y - 7}M${x - 7} ${y + 2}H${x + 5}Q${x + 9} ${y + 3} ${x + 6} ${y + 6}M${x - 5} ${y - 8}H${x - 1}`,
    pyrrheus: `M${x} ${y - 8}Q${x + 8} ${y - 1} ${x + 5} ${y + 4}Q${x + 3} ${y + 8} ${x} ${y + 8}Q${x - 6} ${y + 7} ${x - 6} ${y + 1}Q${x - 3} ${y + 2} ${x - 2} ${y - 2}Q${x + 1} ${y - 4} ${x} ${y - 8}Z`,
    chionea: `M${x} ${y - 8}V${y + 8}M${x - 7} ${y - 4}L${x + 7} ${y + 4}M${x + 7} ${y - 4}L${x - 7} ${y + 4}`,
    selandra: `M${x + 3} ${y - 8}Q${x - 8} ${y - 6} ${x - 7} ${y + 1}Q${x - 5} ${y + 9} ${x + 5} ${y + 7}Q${x - 2} ${y + 4} ${x - 1} ${y - 1}Q${x - 1} ${y - 5} ${x + 3} ${y - 8}Z`,
    brontar: `M${x + 3} ${y - 9}L${x - 5} ${y + 1}H${x}L${x - 3} ${y + 9}L${x + 6} ${y - 2}H${x + 1}Z` }[god];
  s.line(d, col, 5, { op: 0.4 }); s.line(d, col, 2.2);
}
function riegel(s, god, x0, y0, x1, y1) {
  const L = Math.hypot(x1 - x0, y1 - y0), u = [(x1 - x0) / L, (y1 - y0) / L], n = [-u[1], u[0]];
  const at = (t, k = 0) => [x0 + u[0] * t + n[0] * k, y0 + u[1] * t + n[1] * k];
  const q = (t0, t1, k0, k1) => poly([at(t0, k0), at(t1, k0), at(t1, k1), at(t0, k1)]);
  flat(s, poly([at(4, 8), at(L + 2, 8), at(L + 20, 17), at(18, 19)]), DUNE, 0.42);
  s.path(poly([at(0, -11), at(L * 0.3, -12), at(L * 0.62, -10), at(L, -11), at(L, 10), at(L * 0.55, 12), at(L * 0.22, 10), at(0, 11)]), '#6a4238', { sw: 3.2 });
  flat(s, q(3, L - 3, -9, -4), '#8f6048'); flat(s, q(3, L - 3, 5, 9), '#4c2c30');
  s.line(`M${at(14, 0).join(' ')}Q${at(L * 0.3, 3).join(' ')} ${at(L * 0.42, -1).join(' ')}M${at(L * 0.58, 2).join(' ')}Q${at(L * 0.75, -3).join(' ')} ${at(L - 14, 1).join(' ')}`, '#4c2c30', 1.8);
  for (const t of [11, L - 11]) { s.path(q(t - 11, t + 11, -15, 15), ST.mm, { sw: 3 }); flat(s, q(t - 9, t + 9, -13, -8), ST.l); flat(s, q(t + 4, t + 9, -8, 13), ST.d); }
  const [px, py] = at(L / 2);
  s.circ(px, py, 21, GODC[god], { op: 0.3 }); s.circ(px, py, 14.5, '#3a2030', { stroke: INK, sw: 2.8 }); s.circ(px, py, 11.5, '#3a2030', { stroke: ST.d, sw: 1.6 });
  sym(s, god, px, py, GODC[god]);
}
for (const b of BOLTS) save(`riegel-${b.god}`, (s) => riegel(s, b.god, 752, b.y, 996, b.y));
const LIEGT = { anemor: [790, 342, 928, 350], pyrrheus: [900, 388, 1026, 372], chionea: [736, 414, 858, 428], selandra: [880, 440, 1016, 450], brontar: [752, 378, 882, 368] };
for (const b of BOLTS) save(`liegt-${b.god}`, (s) => riegel(s, b.god, ...LIEGT[b.god]));
// ---------- Orogas (Form aus Runde 1, nach Portraet) ----------
const AUG = { 3: [[873, 70, 34, 24]], 2: [[855, 106, 28, 20], [891, 106, 28, 20]], 1: [[850, 106, 34, 24], [896, 106, 34, 24]] };
for (const [n, l] of Object.entries(AUG)) { save(`auge-${n}`, (s) => l.forEach((a) => auge(s, ...a))); save(`lid-${n}`, (s) => l.forEach((a) => auge(s, ...a, true))); }
const fing = (s, r, x, side, ys) => { const loc = new S(); ys.forEach(([y, len]) => finger(loc, r, x, y, len, 23)); (side > 0 ? loc.o : dreh(loc, [x, 0], [x, 0], 0).map((e) => e.replace(/ d="([^"]*)"/, (m, d) => ` d="${d.replace(/([MLQCZ]?)(-?[\d.]+) (-?[\d.]+)/g, (mm, c, a, b) => `${c}${f1(2 * x - +a)} ${b}`)}"`))).forEach((e) => s.add(e)); };
save('finger-2', (s, r) => fing(s, r, G.cx - GAP[2] / 2 - 2, 1, [[176, 36], [200, 44], [224, 40]]));
save('finger-1', (s, r) => { fing(s, r, G.cx - GAP[1] / 2 - 2, 1, [[166, 42], [191, 52], [216, 55], [241, 44]]); });
const GS = 1.12, GT = [G.cx - GS * 854, 292 - GS * 440];
save('gesicht', (s, r) => gesicht(s, r), [GT[0], GT[1], GS]);
save('lid-0', (s) => { auge(s, 832, 270, 24, 17, true, false); auge(s, 876, 270, 24, 17, true, false); }, [GT[0], GT[1], GS]);
save('winkhand', (s) => {
  s.path('M924 396Q920 362 934 352H966Q978 366 972 398Q950 410 924 396Z', OC.skin, { sw: 3 });
  [[928, 352, 20], [942, 346, 30], [956, 346, 30], [969, 354, 20]].forEach(([x, y, h]) => s.path(`M${x - 6} ${y + 6}V${y - h + 6}Q${x} ${y - h - 3} ${x + 6} ${y - h + 6}V${y + 6}Z`, OC.skin, { sw: 2.4 }));
  flat(s, 'M928 366Q936 356 952 358Q938 368 934 388Q926 380 928 366Z', OC.skinL);
  s.path('M922 394Q948 406 974 396L972 410Q948 420 924 408Z', '#a9663a', { sw: 2.4 }); s.line('M928 402Q948 410 968 402', '#f2c14e', 3);
}, [-8, -150, 1]);
// ---------- Klopfen ----------
const RAD = [150, 260, 390, 540, 720, 920];
RAD.forEach((rad, i) => save(`welle-${i + 1}`, (s, r) => {
  const pts = []; for (let a = 96; a <= 232; a += 4) { const t = a * Math.PI / 180; const x = 890 + Math.cos(t) * rad, y = 280 + Math.sin(t) * rad; if (x > -300 && y > 0 && y < 660) pts.push([x, y]); }
  if (pts.length < 3) return;
  s.line(smooth(pts.map(([x, y]) => [x + 12, y]), false), DUNE, 11, { op: 0.34 });
  s.line(smooth(pts, false), '#ffd593', 13, { op: 0.5 }); s.line(smooth(pts, false), '#fff0c8', 4);
  pts.forEach(([x, y], j) => { if (j % 4 === 2) { s.path(blob(x - 8, y, 12, 7, 7, 0.35, r), '#ffd593', { ...N, op: 0.6 }); s.circ(x - 14, y - 8, 2.6, '#a78a86', { stroke: INK, sw: 1.4 }); } });
}));
save('staubwolke', (s, r) => { for (const [x, y, rx] of [[-16, 0, 13], [0, -5, 16], [15, 2, 11], [3, 7, 10]]) s.path(blob(x, y, rx, rx * 0.68, 9, 0.2, r), '#f6d2a8', { stroke: '#a78a86', sw: 1.4, op: 0.8 }); });
save('kiesel', (s) => { s.path('M-4 1L-2 -4L4 -3L5 3L0 5Z', ST.mm, { sw: 1.8 }); s.path('M7 -9l4 1l-1 4l-4 -1z', ST.d, { sw: 1.4 }); });
save('klopfstern', (s) => { s.path('M0 -15L4 -5L15 0L4 5L0 15L-4 5L-15 0L-4 -5Z', '#fff0b0', { stroke: '#b98526', sw: 1.8 }); });
save('bereit-ring', (s) => { s.circ(0, 0, 24, null, { stroke: '#ffc84a', sw: 8, op: 0.45 }); s.circ(0, 0, 23, null, { stroke: '#fff0b0', sw: 2.8 }); });
save('taumel', (s) => { for (const [x, y, k] of [[-10, 2, 0.8], [0, -5, 1], [11, 1, 0.75]]) s.path(`M${x} ${y - 6 * k}L${x + 1.8 * k} ${y - 2 * k}L${x + 6 * k} ${y}L${x + 1.8 * k} ${y + 2 * k}L${x} ${y + 6 * k}L${x - 1.8 * k} ${y + 2 * k}L${x - 6 * k} ${y}L${x - 1.8 * k} ${y - 2 * k}Z`, '#ffe08a', { stroke: INK, sw: 1.4 }); });
// ---------- Stimmung ----------
save('flamme', (s) => { s.path('M-13 -2Q-17 -20 -4 -30Q-6 -18 2 -24Q2 -36 6 -42Q17 -24 14 -2Q0 4 -13 -2Z', C.flame, { sw: 2.6 }); flat(s, 'M-7 -1Q-9 -14 -1 -20Q1 -28 4 -30Q11 -16 8 -1Q0 2 -7 -1Z', C.flameM); flat(s, 'M-3 0Q-4 -8 1 -12Q5 -6 3 0Z', C.flameC); });
save('wimpel', (s) => { s.path('M0 0L0 -22', null, { stroke: INK, sw: 3.4, cap: 'round' }); s.path('M0 0L0 -22', null, { stroke: C.woodD, sw: 1.6, cap: 'round' }); s.path('M0 -22Q10 -26 18 -22Q10 -20 18 -14Q8 -18 0 -14Z', C.tent, { sw: 2 }); });
save('funkel', (s) => flat(s, 'M0 -6Q0.8 -0.8 6 0Q0.8 0.8 0 6Q-0.8 0.8 -6 0Q-0.8 -0.8 0 -6Z', '#fff3b8'));
save('staubschleier', (s) => { s.line('M-70 6Q-30 -8 6 0Q40 8 74 -4', '#ffd593', 5, { op: 0.35 }); s.line('M-40 14Q-6 6 30 12', '#fff0c8', 3, { op: 0.4 }); s.line('M-20 -8Q6 -14 28 -8', '#ffd593', 3, { op: 0.35 }); });
console.log('figuren', fs.readdirSync(D + 'figures').length);
