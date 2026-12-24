// Zustands- und Effektfiguren. Alles in Rahmen-px (Ursprung 0,0). Schreibt figures/*.svg.
import fs from 'fs';
import { C, S, smooth, blob, rng, rr, f1 } from './lib.mjs';
import * as O from './objekte.mjs';
import { G, yArch, GAP, BOLTS, GODC } from './geo.mjs';
import { auge, finger, gesicht, locke, O as OC } from './orogas.mjs';
import { wolke, funke } from './teile.mjs';
import { WC, ringPunkt } from './ring.mjs';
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
const DOOR = { m: '#4d7478', l: '#649092', d: '#38575e', line: '#243a42' };
const B = G.bottom;
const archSeg = (x0, x1) => { const p = []; for (let x = x0; x < x1; x += 6) p.push([x, yArch(x)]); p.push([x1, yArch(x1)]); return p; };
const leaf = (x0, x1) => poly([[x0, B], ...archSeg(x0, x1), [x1, B]]);

// ---------- Licht im Spalt ----------
const B2 = G.bottom;
function innen(s, g) {
  const x0 = G.cx - g / 2, x1 = G.cx + g / 2;
  flat(s, leaf(x0, x1), '#ffc24a');
  if (g > 8) { flat(s, leaf(x0 + g * 0.1, x1 - g * 0.1), '#ffdc80'); flat(s, leaf(x0 + g * 0.26, x1 - g * 0.26), '#fff2bc', 0.95); }
}
// ---------- Ein Fluegel: petrolfarbener Stein mit goldenem Ring der Sechs ----------
function fluegel(s, side, g) {
  const edge = G.cx + side * g / 2, far = side < 0 ? G.xL : G.xR, x0 = Math.min(edge, far), x1 = Math.max(edge, far);
  if (x1 - x0 < 6) return;
  s.path(leaf(x0, x1), DOOR.m, { sw: 3 });
  flat(s, poly([[x0 + 2, B - 2], ...archSeg(x0 + 2, Math.min(x0 + 11, x1 - 2)).map(([x, y]) => [x, y + 3]), [Math.min(x0 + 11, x1 - 2), B - 2]]), DOOR.l);
  if (x1 - x0 > 26) flat(s, poly([[x1 - 10, B - 2], ...archSeg(x1 - 10, x1 - 2).map(([x, y]) => [x, y + 3]), [x1 - 2, B - 2]]), DOOR.d);
  for (const y of [148, 184, 220, 254]) { s.line(`M${x0 + 3} ${y + 1}H${x1 - 3}`, DOOR.line, 2); s.line(`M${x0 + 5} ${y + 4}H${x1 - 5}`, DOOR.l, 1.6, { op: 0.8 }); }
  const rx = G.cx + side * g / 2, cy = 196;
  for (const rad of [46, 26]) { const p = []; for (let t = 0; t <= 180; t += 15) { const a = (-90 + t) * Math.PI / 180, x = rx + side * Math.cos(a) * rad; if (x >= x0 + 3 && x <= x1 - 3) p.push([x, cy + Math.sin(a) * rad]); } if (p.length > 2) { const d = 'M' + p.map((q) => `${f1(q[0])} ${f1(q[1])}`).join('L'); s.line(d, DOOR.line, 5); s.line(d, '#f2c14e', 2.2); } }
  for (let i = 0; i < 3; i++) { const a = (-60 + i * 60) * Math.PI / 180, x = rx + side * Math.cos(a) * 36; if (x > x0 + 6 && x < x1 - 6) O.glyphs(s, [[x, cy + Math.sin(a) * 36]], 1.3, '#ffe2a0', 0.95); }
  if (x1 - x0 > 36) { const mx = side < 0 ? x0 + 18 : x1 - 18; O.glyphs(s, [[mx, 268], [mx, 284]], 1.1, '#e9c47a', 0.9); s.line(`M${mx - 6} 116l5 14l-5 10l6 16`, DOOR.line, 1.8); }
  if (g > 10) s.path(poly([[edge, B - 1], [edge, yArch(edge)], [edge - side * 7, yArch(edge) + 5], [edge - side * 7, B - 1]]), '#d9a441', { sw: 1.8 });
}
// Gesichtsausschnitt hinter dem Spalt
function dahinter(s, g) {
  const x0 = G.cx - g / 2 + 2, x1 = G.cx + g / 2 - 2, top = 124;
  s.path(`M${x0} ${B}V${top + 18}Q${x0 + 2} ${top} ${G.cx} ${top}Q${x1 - 2} ${top} ${x1} ${top + 18}V${B}Z`, OC.haut, { sw: 2.2 });
  flat(s, `M${x0 + 2} ${top + 24}Q${G.cx} ${top + 2} ${x1 - 2} ${top + 24}V${top + 36}Q${G.cx} ${top + 24} ${x0 + 2} ${top + 36}Z`, OC.hautL, 0.8);
  const n = Math.max(1, Math.round((x1 - x0) / 20)), w = (x1 - x0) / n;
  for (let row = 0; row < 5; row++) for (let i = 0; i < n; i++) locke(s, x0 + w * (i + 0.5) + (row % 2 ? 2 : -2), 207 + row * 19, Math.min(11, w * 0.56), row % 2 ? 1 : -1, row * 7 + i + 5);
  for (let i = 0; i < n; i++) locke(s, x0 + w * (i + 0.5), top - 4, Math.min(12, w * 0.56), i % 2 ? 1 : -1, i + 60, '#ad9a8d');
  s.path(`M${x0} ${top + 17}Q${G.cx} ${top + 3} ${x1} ${top + 17}V${top + 9}Q${G.cx} ${top - 7} ${x0} ${top + 9}Z`, '#f2c14e', { sw: 1.8 });
}
for (let n = 0; n <= 5; n++) save(`tor-${n}`, (s) => {
  const g = GAP[n];
  if (n === 0) { innen(s, G.xR - G.xL); return; }
  innen(s, g);
  if (g >= 40) dahinter(s, g);
  fluegel(s, -1, g); fluegel(s, 1, g);
});
// Glut entlang der Ritzen (pulsiert) und Schein vor dem Tor
for (let n = 1; n <= 5; n++) save(`ritzen-${n}`, (s) => {
  const g = GAP[n], k = [0, 1.3, 1.15, 1, 0.9, 0.8][n];
  for (const side of [-1, 1]) { const x = G.cx + side * g / 2, d = `M${f1(x)} ${B}V${f1(yArch(x))}`; s.line(d, '#ffc84a', 12 * k, { op: 0.34 }); s.line(d, '#ffd469', 5 * k, { op: 0.5 }); s.line(d, '#fff6c8', 2.4); }
  const bogen = 'M' + [...Array(17)].map((_, i) => { const x = G.xL + i * 8; return `${x} ${f1(yArch(x))}`; }).join('L');
  s.line(bogen, '#ffc84a', 9, { op: 0.3 }); s.line(bogen, '#fff2bc', 2);
  s.line(`M${G.xL} ${B}H${G.xR}`, '#ffc84a', 9 * k, { op: 0.5 }); s.line(`M${G.xL + 6} ${B}H${G.xR - 6}`, '#fff6c8', 2.4);
  for (const [x, y0, y1] of [[806, 150, 190], [912, 204, 250], [824, 236, 276], [894, 130, 164], [800, 226, 250]].slice(0, 1 + (5 - n))) if (x < G.cx - g / 2 - 6 || x > G.cx + g / 2 + 6) { const d = `M${x} ${y0}l3 ${(y1 - y0) / 2}l-5 ${(y1 - y0) / 2}`; s.line(d, '#ffc84a', 6, { op: 0.4 }); s.line(d, '#ffe9a0', 1.8); }
  // Schein um die Ritzen
  for (const [rx, ry, o] of [[30, 112, 0.1], [17, 104, 0.14]]) s.ell(G.cx, 206, rx + g / 2, ry, '#ffd469', { op: o });
});
// ---------- Licht am Boden: weich, mit ausgefransten Enden ----------
// [Winkel (180 = links, 90 = unten), Laenge, halbe Breite am Ende]
const RAYS = [[163, 640, 46], [146, 470, 38], [186, 500, 30], [124, 380, 34], [103, 320, 28], [172, 900, 30], [199, 360, 24], [152, 820, 30]];
for (let n = 0; n <= 5; n++) save(`strahlen-${n}`, (s, r) => {
  const cnt = [8, 7, 6, 5, 4, 3][n], wk = [1.25, 1.12, 1, 0.9, 0.78, 0.66][n], lk = [1.1, 1.02, 0.94, 0.84, 0.72, 0.6][n], hell = [1.2, 1.12, 1.04, 0.96, 0.9, 0.84][n];
  const x0 = 858, y0 = 322;
  RAYS.slice(0, cnt).forEach(([deg, len, hw], j) => {
    const a = deg * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a) * 0.9, nx = -uy, ny = ux;
    const P = (d, q) => `${f1(x0 + ux * d + nx * q)} ${f1(y0 + uy * d + ny * q)}`;
    [[1, 1, '#ffc95c'], [0.9, 0.82, '#ffd065'], [0.76, 0.64, '#ffd870'], [0.6, 0.47, '#ffe288'], [0.44, 0.31, '#ffeca6'], [0.3, 0.18, '#fff8d4']].forEach(([fl, fw, col], k) => {
      const L = len * lk * fl * rr(r, 0.92, 1.08), W = hw * wk * fw;
      let d = `M${P(10, -5)}Q${P(L * 0.5, -W * rr(r, 0.45, 0.65))} ${P(L * rr(r, 0.82, 0.9), -W * rr(r, 0.8, 1))}`;
      const zacken = 5; for (let i = 0; i < zacken; i++) { const q = -W * 0.9 + (i + 0.5) / zacken * W * 1.8; d += `Q${P(L * rr(r, 0.96, 1.12), q - W * 0.12)} ${P(L * rr(r, 0.8, 0.9), q + W * 0.2)}`; }
      d += `Q${P(L * 0.5, W * rr(r, 0.45, 0.65))} ${P(10, 5)}Z`;
      flat(s, d, col, [0.13, 0.13, 0.14, 0.17, 0.2, 0.24][k] * hell);
    });
    // verwehte Lichtflecken hinter dem Ende
    for (let i = 0; i < 5; i++) { const d = len * lk * rr(r, 0.86, 1.14), q = rr(r, -hw, hw) * wk; const [px, py] = P(d, q).split(' ').map(Number); s.ell(px, py, rr(r, 4, 13), rr(r, 1.4, 3), '#ffe288', { op: 0.55 }); }
  });
  const gr = 70 + (5 - n) * 14;
  for (const [k, o] of [[1.5, 0.14], [1.15, 0.18], [0.82, 0.24], [0.52, 0.32]]) flat(s, blob(852, 326, gr * k, 24 * k + (5 - n) * 2, 14, 0.2, r), '#ffdc80', o * hell);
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
  s.path(poly([at(0, -8), at(L * 0.3, -9), at(L * 0.62, -7), at(L, -8), at(L, 7), at(L * 0.55, 9), at(L * 0.22, 7), at(0, 8)]), '#6e4a46', { sw: 3.2 });
  flat(s, q(3, L - 3, -7, -3), '#97685a'); flat(s, q(3, L - 3, 3, 7), '#4a2e38');
  s.line(`M${at(14, 0).join(' ')}Q${at(L * 0.3, 3).join(' ')} ${at(L * 0.42, -1).join(' ')}M${at(L * 0.58, 2).join(' ')}Q${at(L * 0.75, -3).join(' ')} ${at(L - 14, 1).join(' ')}`, '#4a2e38', 1.8);
  for (const t of [9, L - 9]) { s.path(q(t - 8, t + 8, -11, 11), ST.mm, { sw: 3 }); flat(s, q(t - 6, t + 6, -9, -6), ST.l); flat(s, q(t + 2, t + 6, -6, 9), ST.d); }
  const [px, py] = at(L / 2);
  s.circ(px, py, 17, GODC[god], { op: 0.3 }); s.circ(px, py, 12, '#3a2030', { stroke: INK, sw: 2.8 }); s.circ(px, py, 9.4, '#3a2030', { stroke: ST.d, sw: 1.6 });
  sym(s, god, px, py, GODC[god]);
}
for (const b of BOLTS) save(`riegel-${b.god}`, (s) => riegel(s, b.god, 790, b.y, 926, b.y));
const LIEGT = { anemor: [800, 356, 920, 366], pyrrheus: [872, 410, 982, 392], chionea: [812, 438, 912, 456], selandra: [884, 500, 986, 516], brontar: [846, 388, 952, 340] };
for (const b of BOLTS) save(`liegt-${b.god}`, (s) => riegel(s, b.god, ...LIEGT[b.god]));
// ---------- Orogas ----------
const AUG = { 3: [[858, 164, 0.95, 1]], 2: [[843, 168, 1, -1], [873, 168, 1, 1]], 1: [[843, 168, 1, -1], [873, 168, 1, 1]] };
for (const [n, l] of Object.entries(AUG)) { save(`auge-${n}`, (s) => { l.forEach(([x, y, k, side]) => auge(s, x, y, k, false, side)); s.path(`M${l[0][0] + 9 - (l.length > 1 ? -6 : 9)} 176q-3 14 0 18q9 4 12 -2`, null, { stroke: OC.hautD, sw: 1.8 }); }); save(`lid-${n}`, (s) => l.forEach(([x, y, k, side]) => auge(s, x, y, k, true, side))); }
save('finger-2', (s) => [[216, 22], [230, 27], [244, 23]].forEach(([y, l]) => finger(s, G.cx - GAP[2] / 2 - 4, y, l, 13)));
save('finger-1', (s) => [[210, 26], [224, 33], [238, 35], [252, 28]].forEach(([y, l]) => finger(s, G.cx - GAP[1] / 2 - 4, y, l, 13)));
save('gesicht', (s) => gesicht(s));
save('lid-0', (s) => { auge(s, 843, 168, 1, true, -1); auge(s, 873, 168, 1, true, 1); });
// ---------- Klopfen ----------
const RAD = [170, 292, 432, 580, 742, 930];
RAD.forEach((rad, i) => save(`welle-${i + 1}`, (s, r) => {
  const pts = []; for (let a = 96; a <= 224; a += 3) { const [x, y] = ringPunkt(a, rad); if (x > -10 && y > 58 && y < 600) pts.push([x, y]); }
  if (pts.length < 3) return;
  s.line(smooth(pts, false), '#ffd469', 16, { op: 0.2 }); s.line(smooth(pts, false), '#ffd469', 7, { op: 0.45 }); s.line(smooth(pts, false), '#fff6c8', 2.6);
  // Goldstaub springt aus den Rissen
  pts.forEach(([x, y], j) => { if (j % 2) return; const h = rr(r, 8, 26); s.line(`M${f1(x)} ${f1(y)}q${f1(rr(r, -4, 4))} ${f1(-h * 0.6)} ${f1(rr(r, -7, 3))} ${f1(-h)}`, '#ffd469', 1.6, { op: 0.6 }); for (let k = 0; k < 3; k++) s.circ(x + rr(r, -10, 10), y - rr(r, 4, h + 8), rr(r, 1.2, 3), k ? '#ffe9a0' : '#fffaf0', N); if (j % 8 === 0) funke(s, x - 6, y - h - 8, 0.8, '#fff6a1'); });
}));
save('staubwolke', (s, r) => { for (const [x, y, rx] of [[-16, 0, 13], [0, -5, 16], [15, 2, 11], [3, 7, 10]]) s.path(blob(x, y, rx, rx * 0.68, 9, 0.2, r), '#f4dde0', { stroke: '#a78ab0', sw: 1.4, op: 0.8 }); });
save('kiesel', (s) => { s.path('M-4 1L-2 -4L4 -3L5 3L0 5Z', C.flL, { sw: 1.8 }); s.path('M7 -9l4 1l-1 4l-4 -1z', C.gold, { sw: 1.4 }); });
// schwebende Goldkiesel: Orogas' Klopfen hebt sie an
save('schwebstein', (s) => { s.ell(0, 0, 13, 13, '#ffd469', { op: 0.18 }); s.path('M-9 1L-5 -7L4 -8L10 -1L6 6L-3 7Z', C.flL, { sw: 2 }); flat(s, 'M-8 0L-4 -6L3 -7L0 -1Z', C.flLL); s.line('M-3 7L6 6L10 -1', '#ffd469', 2.2); funke(s, 9, -11, 0.6); });
for (const [n, w, h] of [['wolke-a', 170, 36], ['wolke-b', 120, 28], ['wolke-c', 230, 44]]) save(n, (s) => wolke(s, 0, 0, w, h, w, { saum: false, col: '#fdeee4', op: 0.92 }));
save('klopfstern', (s) => { s.path('M0 -15L4 -5L15 0L4 5L0 15L-4 5L-15 0L-4 -5Z', '#fff0b0', { stroke: '#b98526', sw: 1.8 }); });
save('bereit-ring', (s) => { s.circ(0, 0, 24, null, { stroke: '#ffc84a', sw: 8, op: 0.45 }); s.circ(0, 0, 23, null, { stroke: '#fff0b0', sw: 2.8 }); });
save('taumel', (s) => { for (const [x, y, k] of [[-10, 2, 0.8], [0, -5, 1], [11, 1, 0.75]]) s.path(`M${x} ${y - 6 * k}L${x + 1.8 * k} ${y - 2 * k}L${x + 6 * k} ${y}L${x + 1.8 * k} ${y + 2 * k}L${x} ${y + 6 * k}L${x - 1.8 * k} ${y + 2 * k}L${x - 6 * k} ${y}L${x - 1.8 * k} ${y - 2 * k}Z`, '#ffe08a', { stroke: INK, sw: 1.4 }); });
// ---------- Stimmung ----------
save('flamme', (s) => { s.path('M-13 -2Q-17 -20 -4 -30Q-6 -18 2 -24Q2 -36 6 -42Q17 -24 14 -2Q0 4 -13 -2Z', C.flame, { sw: 2.6 }); flat(s, 'M-7 -1Q-9 -14 -1 -20Q1 -28 4 -30Q11 -16 8 -1Q0 2 -7 -1Z', C.flameM); flat(s, 'M-3 0Q-4 -8 1 -12Q5 -6 3 0Z', C.flameC); });
save('wimpel', (s) => { s.path('M0 0L0 -22', null, { stroke: INK, sw: 3.4, cap: 'round' }); s.path('M0 0L0 -22', null, { stroke: C.woodD, sw: 1.6, cap: 'round' }); s.path('M0 -22Q10 -26 18 -22Q10 -20 18 -14Q8 -18 0 -14Z', '#da5340', { sw: 2 }); });
save('funkel', (s) => flat(s, 'M0 -6Q0.8 -0.8 6 0Q0.8 0.8 0 6Q-0.8 0.8 -6 0Q-0.8 -0.8 0 -6Z', '#fff3b8'));
save('staubschleier', (s) => { s.line('M-70 6Q-30 -8 6 0Q40 8 74 -4', '#ffd593', 5, { op: 0.35 }); s.line('M-40 14Q-6 6 30 12', '#fff0c8', 3, { op: 0.4 }); s.line('M-20 -8Q6 -14 28 -8', '#ffd593', 3, { op: 0.35 }); });
console.log('figuren', fs.readdirSync(D + 'figures').length);
