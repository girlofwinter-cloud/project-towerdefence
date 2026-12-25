// Der sechste Stuhl: Szene (Himmel, Terrasse, Weg, Bauten, Tafel, Stuehle) als flaches SVG in Rahmen-px.
import { S, C, smooth, blob, rng, rr, f1, T } from './lib.mjs';
export const D = new URL('../', import.meta.url).pathname;
const INK = C.ink, R = rng(61);
export const GOD = {
  anemor: { c: '#5fbd86', l: '#c4f0d2', d: '#33704f', tile: [7, 5], tower: 'arrow', name: 'Anemor' },
  pyrrheus: { c: '#f07a2c', l: '#ffc27a', d: '#9c3c18', tile: [10, 5], tower: 'cannon', name: 'Pyrrheus' },
  chionea: { c: '#74c8f0', l: '#dff6ff', d: '#2f6aa4', tile: [13, 5], tower: 'frost', name: 'Chionea' },
  selandra: { c: '#b094ee', l: '#e8ddff', d: '#5e449e', tile: [7, 9], tower: 'sniper', name: 'Selandra' },
  brontar: { c: '#ffd23f', l: '#fff2b0', d: '#2f55c0', tile: [10, 9], tower: 'lightning', name: 'Brontar' },
  orogas: { c: '#d9c9a0', l: '#f3ead0', d: '#8d7f66', tile: [13, 9], tower: null, name: 'Orogas' },
};
export const WP = [[-1, 3], [16, 3], [16, 11], [3, 11], [3, 7], [5, 7]];
const X = (c) => 50 + T * c, Y = (r) => 50 + T * r, cx = (c) => X(c) + 20, cy = (r) => Y(r) + 20;

const box = (c, r, w, h) => Array.from({ length: w * h }, (_, i) => [c + i % w, r + Math.floor(i / w)]);
export const HIND = [
  ['Göttertafel', box(6, 6, 8, 3)],
  ['Sternenkluft links', box(0, 0, 2, 2)], ['Sternenkluft rechts', box(18, 0, 2, 2)],
  ['Weinkrüge der Riesen', box(2, 1, 3, 2)], ['Anrichte', box(0, 4, 3, 2)],
  ['Feuerschale Eingang oben', box(5, 2, 1, 1)], ['Feuerschale Eingang unten', box(5, 4, 1, 1)],
  ['Spielende Götterinstrumente', box(8, 0, 4, 2)],
  ['Goldapfelbaum', box(17, 4, 3, 3)],
  ['Kerzenberg der tausend Jahre', [...box(18, 8, 2, 1), ...box(17, 9, 3, 3)]],
  ['Nektarbrunnen', box(0, 8, 3, 3)],
  ['Umgekippter Krug und Weinsee', box(5, 12, 4, 2)],
  ['Große Feuerschale Südwest', box(0, 12, 2, 2)], ['Große Feuerschale Südost', box(18, 12, 2, 2)],
  ['Feuerschale Tafel NW', box(5, 5, 1, 1)], ['Feuerschale Tafel SW', box(5, 9, 1, 1)], ['Feuerschale Tafel NO', box(14, 5, 1, 1)], ['Feuerschale Tafel SO', box(14, 9, 1, 1)],
].map(([name, kacheln]) => ({ name, kacheln }));

// ---------- Helfer ----------
const el = (s, x, y, rx, ry, fill, op) => s.ell(x, y, rx, ry, fill, op);
const P = (pts) => 'M' + pts.map((p) => f1(p[0]) + ' ' + f1(p[1])).join('L') + 'Z';
const starD = (x, y, r, k = 0.28) => { const s = r * k; return `M${f1(x)} ${f1(y - r)}Q${f1(x + s)} ${f1(y - s)} ${f1(x + r)} ${f1(y)}Q${f1(x + s)} ${f1(y + s)} ${f1(x)} ${f1(y + r)}Q${f1(x - s)} ${f1(y + s)} ${f1(x - r)} ${f1(y)}Q${f1(x - s)} ${f1(y - s)} ${f1(x)} ${f1(y - r)}Z`; };
const wob = (a) => (R() - 0.5) * 2 * a;
export function symbol(s, k, x, y, z, col = '#fff') {
  const q = (d, sw = 2.4) => s.line(d, col, sw * z);
  const n = (a, b) => `${f1(x + a * z)} ${f1(y + b * z)}`;
  if (k === 'anemor') { q(`M${n(-7, -2)}C${n(-2, -2)} ${n(5, -1)} ${n(5, -5)}C${n(5, -8)} ${n(0, -8)} ${n(0, -5)}`); q(`M${n(-7, 2)}C${n(0, 2)} ${n(8, 1)} ${n(7, 5)}C${n(6, 8)} ${n(2, 8)} ${n(2, 5)}`); }
  if (k === 'pyrrheus') { s.path(`M${n(0, -9)}C${n(2, -4)} ${n(8, -2)} ${n(6, 4)}C${n(5, 9)} ${n(-5, 9)} ${n(-6, 4)}C${n(-7, 0)} ${n(-4, -2)} ${n(-3, -4)}C${n(-2, -1)} ${n(0, -1)} ${n(0, -9)}Z`, col, { stroke: INK, sw: 1.2 }); s.path(`M${n(0, -1)}C${n(3, 2)} ${n(3, 7)} ${n(0, 7)}C${n(-3, 7)} ${n(-3, 2)} ${n(0, -1)}Z`, '#d4541c', { nostroke: true }); }
  if (k === 'chionea') for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3 + Math.PI / 2, dx = Math.cos(a) * 8, dy = Math.sin(a) * 8; q(`M${n(-dx, -dy)}L${n(dx, dy)}`, 2); for (const m of [1, -1]) q(`M${n(dx * m * .55 - dy * .25, dy * m * .55 + dx * .25)}L${n(dx * m * .72, dy * m * .72)}L${n(dx * m * .55 + dy * .25, dy * m * .55 - dx * .25)}`, 1.4); }
  if (k === 'selandra') s.path(`M${n(3, -8)}C${n(-10, -8)} ${n(-10, 9)} ${n(4, 8)}C${n(-3, 4)} ${n(-3, -4)} ${n(3, -8)}Z`, col, { stroke: INK, sw: 1.2 });
  if (k === 'brontar') s.path(`M${n(2, -10)}L${n(-6, 2)}L${n(-1, 2)}L${n(-3, 10)}L${n(6, -3)}L${n(1, -3)}L${n(5, -10)}Z`, col, { stroke: INK, sw: 1.3 });
  if (k === 'orogas') s.path(`M${n(-9, 6)}Q${n(-4, -2)} ${n(-3, -4)}Q${n(0, -9)} ${n(3, -4)}Q${n(5, 0)} ${n(9, 6)}Z`, col, { stroke: INK, sw: 1.2 });
}

// ---------- Himmel ----------
function sky(s) {
  s.rect(-344, -14, 1588, 688, 0, '#26346e', { nostroke: true });
  for (const [x, y, rx, ry, c, op] of [[-180, 120, 260, 120, '#3b4f9c', .7], [1080, 90, 280, 130, '#4a4a9a', .65], [450, -20, 560, 90, '#3b4f9c', .8], [-220, 450, 230, 140, '#5a4a92', .55], [1130, 480, 240, 150, '#35589c', .6], [450, 670, 640, 80, '#6a62a8', .8]]) s.path(blob(x, y, rx, ry, 14, .18, R), c, { nostroke: true, op });
  for (let i = 0; i < 150; i++) { const t = R(); el(s, -340 + t * 560, 300 - t * 330 + wob(60), rr(R, .6, 1.7), rr(R, .6, 1.7), '#dfe6ff', { op: rr(R, .3, .8) }); }
  for (let i = 0; i < 520; i++) el(s, rr(R, -340, 1240), rr(R, -10, 670), .9, .9, R() > .8 ? '#ffe9b0' : '#e6ecff', { op: rr(R, .35, .95) });
  for (let i = 0; i < 46; i++) s.path(starD(rr(R, -330, 1230), rr(R, -4, 660), rr(R, 2.6, 6)), R() > .5 ? '#fff4c8' : '#ffffff', { nostroke: true, op: .85 });
  s.circ(-205, 66, 56, '#fff6d8', { nostroke: true, op: .1 }); s.circ(-205, 66, 46, '#fff6d8', { nostroke: true, op: .16 });
  s.circ(-205, 66, 36, '#fdf2cc', { stroke: INK, sw: 3 });
  for (const [a, b, r] of [[-14, -10, 8], [10, 6, 11], [-6, 18, 5], [14, -17, 5]]) s.circ(-205 + a, 66 + b, r, '#e6d3a4', { nostroke: true });
}
export const CONST = {
  anemor: { pts: [[0, 40], [18, 26], [34, 8], [58, 0], [50, 20], [62, 30], [40, 34], [22, 44]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [1, 6]] },
  selandra: { pts: [[36, 0], [14, 8], [4, 28], [12, 48], [34, 58], [24, 40], [22, 22]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]] },
  pyrrheus: { pts: [[30, 0], [40, 26], [58, 44], [44, 70], [18, 70], [6, 46], [22, 34]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]] },
  chionea: { pts: [[34, 0], [34, 70], [4, 18], [64, 52], [64, 18], [4, 52], [34, 35]], e: [[0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6]] },
  brontar: { pts: [[48, 0], [12, 40], [34, 42], [20, 88], [62, 30], [40, 30], [62, 0]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]] },
  stuhl: { pts: [[0, 0], [2, 34], [44, 34], [46, 62], [4, 62], [-2, 0], [22, 34]], e: [[5, 1], [1, 6], [6, 2], [2, 3], [1, 4]] },
};
export const SKYPOS = [['anemor', 56, 58, .95], ['selandra', 800, 54, 1.05], ['pyrrheus', -270, 210, 1.3], ['chionea', -200, 420, 1.3], ['brontar', 1140, 330, 1.2], ['stuhl', 1150, 40, 1.1], ['anemor', -330, 20, 1.1], ['selandra', 1170, 180, .9]];
export const constPath = ([n, x, y, k]) => CONST[n].e.map(([a, b]) => { const p = CONST[n].pts[a], q = CONST[n].pts[b]; return `M${f1(x + p[0] * k)} ${f1(y + p[1] * k)}L${f1(x + q[0] * k)} ${f1(y + q[1] * k)}`; }).join('');
export const constColor = (n) => (GOD[n] ?? GOD.orogas).l;
function constStatic(s) { for (const e of SKYPOS) { const [n, x, y, k] = e; s.line(constPath(e), constColor(n), 1.3, { op: .5 }); for (const [px, py] of CONST[n].pts) { el(s, x + px * k, y + py * k, 5.5, 5.5, constColor(n), { op: .22 }); s.path(starD(x + px * k, y + py * k, 4.6), '#ffffff', { nostroke: true }); } } }

// ---------- Terrasse ----------
const TERR = [[-58, 44], [40, 40], [48, 46], [46, 90], [58, 128], [100, 134], [134, 124], [132, 80], [138, 44], [300, 38], [450, 42], [600, 37], [762, 42], [770, 80], [766, 126], [800, 134], [842, 128], [856, 90], [852, 46], [870, 40], [968, 44], [976, 200], [964, 340], [978, 480], [962, 626], [820, 642], [640, 634], [450, 646], [260, 634], [80, 642], [-54, 628], [-66, 480], [-52, 330], [-64, 190]];
const inTerr = (x, y) => { let c = false; for (let i = 0, j = TERR.length - 1; i < TERR.length; j = i++) { const [a, b] = TERR[i], [d, e] = TERR[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
export function cloud(s, x, y, k, col = '#8f8cc6', top = '#c9c4ea', op = 1) {
  const g = [[-48, 6, 20], [-22, -6, 27], [8, -12, 31], [38, -2, 24], [58, 8, 15]];
  for (const [a, b, r] of g) el(s, x + a * k, y + b * k, (r + 3) * k, (r * .7 + 3) * k, INK, { op: op * .55 });
  for (const [a, b, r] of g) el(s, x + a * k, y + b * k, r * k, r * .7 * k, col, { op });
  el(s, x + 5 * k, y + 8 * k, 66 * k, 12 * k, col, { op });
  for (const [a, b, r] of g) el(s, x + (a - 4) * k, y + (b - 5) * k, r * .62 * k, r * .34 * k, top, { op });
}
export function glowPool(s, x, y, r) { for (const [k, op] of [[1, .12], [.72, .13], [.46, .15]]) el(s, x, y, r * k, r * k * .68, '#ffab4a', { op }); }
function terrace(s) {
  s.path(P([[-58, 600], [-30, 668], [40, 650], [110, 674], [230, 652], [330, 674], [470, 660], [600, 674], [720, 650], [860, 672], [940, 648], [962, 610]]), '#4d426e', { sw: 3 });
  for (const [x, y] of [[20, 646], [180, 652], [390, 656], [540, 650], [780, 652], [900, 640]]) s.line(`M${x} ${y}l${f1(wob(9))} 14`, '#2f2848', 3);
  s.path(P(TERR.map(([x, y]) => [x, y + 11])), '#8d7ea6', { sw: 3.4 });
  s.path(P(TERR), '#6d70a6', { sw: 3.4 });
  const cols = ['#767ab0', '#67699d', '#7d7fb2', '#7174a7', '#7a7aab', '#6b73a6'];
  const J = []; for (let j = 0; j <= 11; j++) { J[j] = []; for (let i = 0; i <= 17; i++) J[j][i] = [-70 + i * 64 + wob(12) + (j % 2) * 26, 38 + j * 57 + wob(9)]; }
  for (let j = 0; j < 11; j++) for (let i = 0; i < 17; i++) {
    const q = [J[j][i], J[j][i + 1], J[j + 1][i + 1], J[j + 1][i]];
    const mx = (q[0][0] + q[2][0]) / 2, my = (q[0][1] + q[2][1]) / 2;
    const k = q.map(([x, y]) => [mx + (x - mx) * .93, my + (y - my) * .91]);
    if (!k.every(([x, y]) => inTerr(x, y))) continue;
    const mid = (a, b, dx, dy) => [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy];
    s.path(smooth([k[0], mid(k[0], k[1], 0, wob(2)), k[1], mid(k[1], k[2], wob(2), 0), k[2], mid(k[2], k[3], 0, wob(2)), k[3], mid(k[3], k[0], wob(2), 0)]), cols[Math.floor(R() * cols.length)], { stroke: '#5c5e92', sw: 1.6 });
    if (R() > .45) s.line(`M${f1(mx - 16 + wob(6))} ${f1(my - 14)}q${f1(10 + wob(4))} ${f1(wob(5))} 22 ${f1(wob(3))}`, '#a9abd4', 1.6, { op: .7 });
    if (R() > .7) s.line(`M${f1(mx + wob(14))} ${f1(my + wob(10))}l${f1(wob(7))} ${f1(wob(7) + 3)}l${f1(wob(6))} ${f1(wob(6) + 2)}`, '#5c5e92', 1.3);
  }
  // Sternenmosaik um die Tafel
  for (const [rx, ry, w, c, op] of [[224, 118, 9, '#4d4f8c', .75], [224, 118, 2.2, '#f2c14e', .85], [212, 108, 1.4, '#f2c14e', .6]]) s.line(`M${450 - rx} 350a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0`, c, w, { op });
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2 + .12; s.path(starD(450 + Math.cos(a) * 224, 350 + Math.sin(a) * 118, i % 4 ? 4 : 8), '#ffe08a', { stroke: INK, sw: 1 }); }
  for (let i = 0; i < 400; i++) { const x = rr(R, -50, 960), y = rr(R, 52, 626); if (!inTerr(x, y)) continue; if (i % 9 === 0) s.path(starD(x, y, rr(R, 3, 5)), '#ffe08a', { nostroke: true, op: .75 }); else el(s, x, y, rr(R, .8, 2), rr(R, .7, 1.5), i % 2 ? '#c8c6ee' : '#56588a', { op: .7 }); }
  // Konfetti und Bluetenblaetter vom Fest
  for (let i = 0; i < 170; i++) { const x = rr(R, 40, 860), y = rr(R, 60, 615); s.path(`M${f1(x)} ${f1(y)}q3 -3 6 0q-2 4 -6 0Z`, ['#ff9ab5', '#ffd86a', '#8fe0c8', '#f4ecff'][i % 4], { nostroke: true, op: .8 }); }
  s.line(P(TERR.map(([x, y]) => [x + (450 - x) * .012, y + (340 - y) * .022])), '#e7b64c', 2.4, { op: .9 });
}
// ---------- Weg ----------
export function centerline() {
  const pts = WP.map(([c, r]) => [cx(c), cy(r)]); pts[0] = [-344, cy(3)]; pts[pts.length - 1] = [288, cy(7)];
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (i === 0 || i === pts.length - 1) { out.push(p); continue; }
    const u = (q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) / l * 20, p[1] + (q[1] - p[1]) / l * 20]; };
    const e = u(pts[i - 1]), g = u(pts[i + 1]);
    for (let t = 0; t <= 1.001; t += .2) out.push([(1 - t) ** 2 * e[0] + 2 * t * (1 - t) * p[0] + t * t * g[0], (1 - t) ** 2 * e[1] + 2 * t * (1 - t) * p[1] + t * t * g[1]]);
  }
  const d = [out[0]];
  for (let i = 1; i < out.length; i++) { const a = d[d.length - 1], b = out[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 14)); for (let k = 1; k <= n; k++) d.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); }
  return d;
}
function band(line, w, j) {
  const L = [], Rr = [];
  line.forEach((p, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)]; let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    const k1 = w / 2 + wob(j) + Math.sin(i * .9) * j * .5, k2 = w / 2 + wob(j) + Math.cos(i * .7) * j * .5; L.push([p[0] - ty * k1, p[1] + tx * k1]); Rr.push([p[0] + ty * k2, p[1] - tx * k2]); });
  return [L, Rr];
}
function road(s) {
  const line = centerline();
  for (let x = -330; x < -130; x += 66) s.path(`M${x} 208Q${x + 4} 248 ${x - 6} 272L${x + 22} 272Q${x + 14} 244 ${x + 36} 232Q${x + 58} 244 ${x + 50} 272L${x + 72} 272Q${x + 62} 248 ${x + 68} 208Z`, '#9b8cb4', { sw: 2.6 });
  s.path('M-344 160L-56 166L-52 222L-344 224Z', '#cbb9a6', { sw: 3 });
  for (let x = -336; x < -70; x += 34) for (const y of [158, 222]) s.path(`M${x} ${y - 8}q7 -7 14 0l-2 13l-10 0z`, '#f0e2c4', { sw: 2 });
  const sh = band(line, 46, 1.6); s.path(P([...sh[0], ...sh[1].slice().reverse()]), '#453f72', { nostroke: true, op: .45 });
  const [L, Rr] = band(line, 37, 2.2); s.path(P([...L, ...Rr.slice().reverse()]), '#caa471', { stroke: INK, sw: 3.4 });
  const [a, b] = band(line, 29, 2.4); s.path(P([...a, ...b.slice().reverse()]), '#ecd29a', { nostroke: true });
  line.forEach(([x, y], i) => {
    if (i % 2 === 0) s.path(blob(x + wob(7), y + wob(7), rr(R, 7, 13), rr(R, 4, 8), 7, .3, R), R() > .5 ? '#f5e2b4' : '#e0c085', { nostroke: true, op: .85 });
    for (let k = 0; k < 3; k++) el(s, x + wob(14), y + wob(14), rr(R, 1, 2.6), rr(R, .9, 1.9), ['#a9825a', '#fff0cc', '#8f7a9e'][k], { op: .8 });
    if (i % 9 === 4) s.path(blob(x + wob(6), y + wob(6), 8, 6, 6, .25, R), '#f0d8a6', { stroke: '#a9825a', sw: 1.4 });
    if (i % 13 === 7) s.path(starD(x + wob(8), y + wob(8), 3.6), '#f2b53e', { nostroke: true });
    if (i % 5 === 2) { const q = line[Math.min(line.length - 1, i + 1)], dx = q[0] - x, dy = q[1] - y, l = Math.hypot(dx, dy) || 1, m = i % 10 < 5 ? 5 : -5; el(s, x - dy / l * m, y + dx / l * m, Math.abs(dx) > Math.abs(dy) ? 3.6 : 2.4, Math.abs(dx) > Math.abs(dy) ? 2.4 : 3.6, '#b08a5c', { op: .65 }); }
  });
  s.path('M254 310Q270 307 291 311L292 350Q272 354 253 349Z', '#a8323e', { sw: 2.6 });
  s.path('M259 315L286 316L287 345L259 344Z', null, { stroke: '#f2c14e', sw: 2.2 });
  for (let y = 312; y <= 348; y += 6) s.line(`M253 ${y}l-7 1`, '#f2c14e', 2);
  s.path(starD(272, 330, 9, .35), '#ffe08a', { stroke: INK, sw: 1.4 });
}
// ---------- kleine Bauteile ----------
export function brazier(s, x, y, k) {
  const n = (a, b) => `${f1(x + a * k)} ${f1(y + b * k)}`;
  el(s, x, y, 19 * k, 6 * k, '#2c2550', { op: .45 });
  s.path(`M${n(-13, 0)}Q${n(-14, -6)} ${n(-7, -7)}L${n(-5, -20)}L${n(5, -20)}L${n(7, -7)}Q${n(14, -6)} ${n(13, 0)}Q${n(0, 5)} ${n(-13, 0)}Z`, '#e9d9b8', { sw: 2.4 });
  s.path(`M${n(1, -19)}L${n(5, -19)}L${n(7, -7)}Q${n(12, -5)} ${n(12, -1)}L${n(3, 2)}Z`, '#b9a283', { nostroke: true });
  s.path(`M${n(-20, -34)}Q${n(-18, -17)} ${n(0, -17)}Q${n(18, -17)} ${n(20, -34)}Z`, '#c9852f', { sw: 2.6 });
  s.path(`M${n(5, -32)}L${n(17, -32)}Q${n(15, -21)} ${n(4, -19)}Z`, '#94581f', { nostroke: true });
  s.line(`M${n(-16, -28)}Q${n(-12, -22)} ${n(-6, -20)}`, '#ffd98a', 2.2 * k);
  el(s, x, y - 34 * k, 21 * k, 6.5 * k, '#e6ab50', { stroke: INK, sw: 2.4 });
  el(s, x, y - 34 * k, 15 * k, 4 * k, '#6a2a16');
  for (const a of [-8, 0, 7]) el(s, x + a * k, y - 34 * k, 4 * k, 2.2 * k, '#ff9a2e');
}
function amphora(s, x, y, k, body, band1) {
  const n = (a, b) => `${f1(x + a * k)} ${f1(y + b * k)}`;
  el(s, x + 3, y, 22 * k, 7 * k, '#2c2550', { op: .45 });
  for (const m of [-1, 1]) { s.line(`M${n(8 * m, -62)}C${n(30 * m, -66)} ${n(28 * m, -42)} ${n(18 * m, -40)}`, INK, 7 * k); s.line(`M${n(8 * m, -62)}C${n(30 * m, -66)} ${n(28 * m, -42)} ${n(18 * m, -40)}`, body, 3.4 * k); }
  s.path(`M${n(-8, -2)}C${n(-20, -10)} ${n(-27, -30)} ${n(-21, -45)}C${n(-17, -55)} ${n(-8, -55)} ${n(-7, -66)}L${n(-11, -72)}Q${n(0, -76)} ${n(11, -72)}L${n(7, -66)}C${n(8, -55)} ${n(17, -55)} ${n(21, -45)}C${n(27, -30)} ${n(20, -10)} ${n(8, -2)}Q${n(0, 2)} ${n(-8, -2)}Z`, body, { sw: 2.8 });
  s.path(`M${n(10, -52)}C${n(24, -42)} ${n(25, -20)} ${n(8, -3)}L${n(4, -3)}C${n(16, -20)} ${n(18, -38)} ${n(10, -52)}Z`, '#000', { nostroke: true, op: .2 });
  s.path(`M${n(-23, -38)}Q${n(0, -31)} ${n(23, -38)}L${n(23, -26)}Q${n(0, -19)} ${n(-23, -26)}Z`, band1, { sw: 2 });
  for (let i = -2; i <= 2; i++) s.line(`M${n(i * 9 - 3, -27)}L${n(i * 9 - 3, -32)}L${n(i * 9 + 2, -31)}L${n(i * 9 + 2, -26)}`, INK, 1.4 * k);
  el(s, x, y - 72 * k, 11 * k, 3.6 * k, '#5a2a20', { stroke: INK, sw: 2 });
  s.line(`M${n(-16, -46)}Q${n(-20, -30)} ${n(-12, -14)}`, '#fff0d0', 3 * k, { op: .6 });
}
function grapes(s, x, y, k, col = '#8a4fb0', light = '#bd86dc') {
  el(s, x, y + 22 * k, 24 * k, 7 * k, '#2c2550', { op: .35 });
  for (const [a, b] of [[-16, -8], [0, -12], [16, -8], [-8, 2], [8, 2], [22, 2], [-20, 6], [0, 10], [14, 14], [-10, 16], [2, 22]]) { s.circ(x + a * k, y + b * k, 8.6 * k, col, { stroke: INK, sw: 1.8 }); s.circ(x + (a - 2.6) * k, y + (b - 3) * k, 2.6 * k, light, { nostroke: true }); }
  s.line(`M${f1(x)} ${f1(y - 18 * k)}q${f1(4 * k)} ${f1(-10 * k)} ${f1(13 * k)} ${f1(-9 * k)}`, '#5a3a20', 3.2 * k);
  s.path(`M${f1(x)} ${f1(y - 18 * k)}q${f1(-20 * k)} ${f1(-14 * k)} ${f1(-26 * k)} ${f1(2 * k)}q${f1(14 * k)} ${f1(10 * k)} ${f1(26 * k)} ${f1(-2 * k)}Z`, '#6f9e47', { sw: 1.8 });
}
function fruit(s, x, y, r, col, light, leaf = true) {
  el(s, x + 2, y + r * .85, r * 1.1, r * .35, '#2c2550', { op: .35 });
  s.path(blob(x, y, r, r * .93, 10, .05, R), col, { sw: 2.4 });
  s.path(`M${f1(x + r * .2)} ${f1(y + r * .85)}Q${f1(x + r * 1.05)} ${f1(y + r * .4)} ${f1(x + r * .75)} ${f1(y - r * .5)}Q${f1(x + r * .55)} ${f1(y + r * .45)} ${f1(x + r * .2)} ${f1(y + r * .85)}Z`, '#000', { nostroke: true, op: .2 });
  el(s, x - r * .38, y - r * .4, r * .26, r * .18, light);
  if (leaf) { s.line(`M${f1(x)} ${f1(y - r * .85)}q1 -6 5 -8`, '#5a3a20', 2.6); s.path(`M${f1(x + 3)} ${f1(y - r - 2)}q10 -9 17 -2q-8 9 -17 2Z`, '#6f9e47', { sw: 1.6 }); }
}
function cheese(s, x, y, k) { const n = (a, b) => `${f1(x + a * k)} ${f1(y + b * k)}`; s.path(`M${n(-22, -4)}L${n(-22, 10)}Q${n(-2, 20)} ${n(22, 8)}L${n(22, -6)}Z`, '#e8a83c', { sw: 2.4 }); s.path(`M${n(-22, -4)}Q${n(-14, -18)} ${n(6, -18)}Q${n(22, -16)} ${n(22, -6)}L${n(2, 0)}Z`, '#ffd86a', { sw: 2.4 }); for (const [a, b, r] of [[-12, 6, 3], [6, 9, 2.4], [-4, -8, 2.6], [10, -10, 2]]) el(s, x + a * k, y + b * k, r * k, r * .8 * k, '#b97a22'); }
function bread(s, x, y, k) { el(s, x + 2, y + 7 * k, 22 * k, 7 * k, '#2c2550', { op: .3 }); s.path(`M${f1(x - 22 * k)} ${f1(y + 4 * k)}C${f1(x - 24 * k)} ${f1(y - 17 * k)} ${f1(x + 24 * k)} ${f1(y - 17 * k)} ${f1(x + 22 * k)} ${f1(y + 4 * k)}Q${f1(x)} ${f1(y + 12 * k)} ${f1(x - 22 * k)} ${f1(y + 4 * k)}Z`, '#c9873c', { sw: 2.4 }); for (const a of [-10, 0, 10]) s.line(`M${f1(x + (a - 3) * k)} ${f1(y - 10 * k)}q${f1(5 * k)} ${f1(4 * k)} ${f1(7 * k)} ${f1(10 * k)}`, '#ffdd98', 2.6 * k); }
function goblet(s, x, y, k, gem) {
  const n = (a, b) => `${f1(x + a * k)} ${f1(y + b * k)}`;
  el(s, x + 4, y + 1, 17 * k, 6 * k, '#2c2550', { op: .35 });
  el(s, x, y - 3 * k, 14 * k, 5 * k, '#d99a2e', { stroke: INK, sw: 2.2 });
  s.path(`M${n(-4, -5)}Q${n(-2, -16)} ${n(-6, -20)}Q${n(-2, -25)} ${n(-4, -29)}L${n(4, -29)}Q${n(2, -25)} ${n(6, -20)}Q${n(2, -16)} ${n(4, -5)}Z`, '#f2c14e', { sw: 2.2 });
  s.path(`M${n(-19, -62)}C${n(-20, -38)} ${n(-10, -28)} ${n(0, -28)}C${n(10, -28)} ${n(20, -38)} ${n(19, -62)}Z`, '#f2c14e', { sw: 2.6 });
  s.path(`M${n(8, -60)}L${n(17, -60)}C${n(17, -42)} ${n(11, -33)} ${n(3, -30)}C${n(9, -38)} ${n(10, -50)} ${n(8, -60)}Z`, '#b9772f', { nostroke: true });
  s.line(`M${n(-14, -56)}C${n(-14, -46)} ${n(-11, -40)} ${n(-7, -36)}`, '#fff3c0', 3 * k);
  el(s, x, y - 62 * k, 19 * k, 5.6 * k, '#ffe08a', { stroke: INK, sw: 2.4 }); el(s, x, y - 62 * k, 14 * k, 3.6 * k, '#8a2446');
  for (const a of [-9, 0, 9]) s.circ(x + a * k, y - (a ? 48 : 46) * k, 2.8 * k, gem, { stroke: INK, sw: 1.2 });
}
export const CANDLES = [[410, 318], [490, 318], [318, 327], [584, 352]];
function candle(s, x, y) { el(s, x, y + 2, 10, 4, '#d99a2e', { stroke: INK, sw: 1.8 }); s.path(`M${x - 4} ${y}L${x - 3.4} ${y - 20}Q${x} ${y - 23} ${x + 3.4} ${y - 20}L${x + 4} ${y}Z`, '#fff1d2', { sw: 1.8 }); s.line(`M${x} ${y - 21}l0 -3`, INK, 1.4); }
function plate(s, x, y, rim = '#f2c14e') { el(s, x + 1, y + 2, 19, 8, '#2c2550', { op: .25 }); el(s, x, y, 18, 8, rim, { stroke: INK, sw: 2 }); el(s, x, y, 12, 5, '#fbe9bc', { stroke: '#b9772f', sw: 1.2 }); }
// ---------- Tafel ----------
function table(s) {
  el(s, 454, 412, 180, 20, '#2c2550', { op: .5 });
  for (const x of [302, 372, 528, 598]) { s.path(`M${x - 8} 392L${x + 8} 392L${x + 6} 416Q${x + 11} 420 ${x + 9} 424L${x - 9} 424Q${x - 11} 420 ${x - 6} 416Z`, '#d9c49a', { sw: 2.6 }); s.line(`M${x + 3} 396l-1 22`, '#a98c62', 3); }
  s.path('M291 298Q300 291 330 293Q450 288 568 292Q600 290 609 298Q613 320 610 345Q613 372 608 396Q560 403 450 400Q340 404 292 396Q287 372 290 346Q287 320 291 298Z', '#fbf0d6', { sw: 3.4 });
  let d = 'M292 395Q450 405 608 395L609 406'; for (let x = 609; x > 292; x -= 22.65) d += `Q${f1(x - 11)} 419 ${f1(x - 22.65)} 406`; d += 'Z';
  s.path(d, '#e6d3ae', { sw: 2.8 }); s.line('M296 401Q450 410 604 401', '#f2c14e', 3);
  for (let x = 303.6; x < 600; x += 22.65) s.path(starD(x, 407, 3.4), '#7a4aa0', { nostroke: true });
  s.path('M299 303Q450 297 601 303L601 387Q450 393 299 388Z', null, { stroke: '#f2c14e', sw: 2.6 });
  s.path('M294 325Q450 320 607 325L607 366Q450 371 294 367Z', '#3c3a7e', { sw: 2.4 });
  s.line('M298 330Q450 325 603 330M298 361Q450 366 603 361', '#f2c14e', 1.8);
  for (let x = 306; x < 600; x += 19) s.path(starD(x, x % 38 > 19 ? 338 : 354, 3), '#ffe08a', { nostroke: true, op: .9 });
  for (const x of [350, 470, 590]) plate(s, x, 307);
  for (const x of [350, 470]) plate(s, x, 384);
  el(s, 590, 384, 18, 8, '#b9b2b8', { stroke: INK, sw: 2 }); el(s, 590, 384, 12, 5, '#d4cdd0'); s.line('M578 380q8 6 12 3t10 4', '#8d8496', 1.2);
  el(s, 452, 368, 56, 14, '#2c2550', { op: .35 });
  s.path('M398 340C398 372 420 378 450 378C480 378 502 372 502 340Z', '#c9852f', { sw: 3 });
  s.path('M478 372C492 366 499 356 500 344L486 346C486 358 482 366 478 372Z', '#94581f', { nostroke: true });
  for (const x of [414, 432, 450, 468, 486]) s.path(starD(x, 364 - Math.abs(x - 450) * .1, 4), '#ffe08a', { nostroke: true });
  el(s, 450, 340, 54, 22, '#e6ab50', { stroke: INK, sw: 3 }); el(s, 450, 340, 47, 17.5, '#2f7f9e', { stroke: INK, sw: 2 }); el(s, 447, 342, 36, 12, '#4ab2c4');
  for (const [x, y, r] of [[424, 336, 8], [474, 348, 9], [466, 331, 6]]) s.path(`M${x} ${y}l${r} -${r * .35}A${r} ${r * .55} 0 1 1 ${x + r * .6} ${y - r * .5}Z`, '#6f9e47', { sw: 1.5 });
  for (const a of [-2, -1, 0, 1, 2]) s.path(`M474 346q${a * 3 - 3} -6 ${a * 4.4} -10q${-a * 1.4 + 3} 4 ${-a * 4.4} 10Z`, '#ffc2d8', { sw: 1.2 });
  s.path('M432 348q8 -6 15 0q-7 5 -15 0l-6 4l1 -8Z', '#f07a2c', { sw: 1.3 });
  goblet(s, 398, 334, 1.02, '#5fbd86'); goblet(s, 510, 334, 1.02, '#74c8f0');
  fruit(s, 318, 366, 21, '#c23a42', '#ff8f86'); s.path('M311 346l3 7l4 -5l3 6l5 -6l0 9l-13 0Z', '#c23a42', { sw: 1.6 });
  fruit(s, 344, 378, 11, '#e8b23c', '#fff0a0');
  cheese(s, 373, 360, .95); bread(s, 532, 372, 1.05);
  grapes(s, 575, 325, .82); fruit(s, 556, 345, 12, '#8fbf4a', '#e2f7a8'); fruit(s, 594, 368, 13, '#e2632c', '#ffb27a');
  s.path('M313 318C312 340 326 345 336 345C348 345 360 340 359 318Z', '#8a5a3a', { sw: 2.6 }); el(s, 336, 318, 25, 8, '#c9794a', { stroke: INK, sw: 2.4 }); el(s, 336, 318, 19, 5.4, '#f2b53e'); for (const x of [328, 340, 345]) el(s, x, 317 + (x % 3), 2.4, 1.5, '#d4541c');
  s.path('M528 318Q528 330 546 331Q564 330 564 318Z', '#b9772f', { sw: 2.2 }); el(s, 546, 318, 18, 6, '#ffd86a', { stroke: INK, sw: 2 }); s.path('M534 318q12 -20 24 0q-12 5 -24 0Z', '#e8a04c', { sw: 2 }); el(s, 546, 306, 3.4, 3.4, '#c23a42', { stroke: INK, sw: 1.4 });
  fruit(s, 420, 381, 8, '#7a3f78', '#c48ac2', false); fruit(s, 435, 385, 7, '#7a3f78', '#c48ac2', false); fruit(s, 488, 383, 9, '#d8433a', '#ff9a8a');
  for (const [x, y] of CANDLES) candle(s, x, y);
}
// ---------- Stuehle ----------
export function chair(s, key) {
  const g = GOD[key], [c, r] = g.tile, x = cx(c), y = cy(r), up = r < 7, big = key === 'orogas';
  const k = big ? 1.22 : 1, n = (a, b) => `${f1(x + a * k)} ${f1(y + b * k)}`;
  const gold = big ? '#b8ab86' : '#f2c14e', stone = big ? '#b7afbf' : '#f6e6c0', cush = big ? '#8d86a0' : g.c, dk = big ? '#645e7c' : g.d;
  el(s, x, y + 4, 31 * k, 24 * k, big ? '#e9dfbf' : g.c, { op: .24 });
  if (up) {
    s.path(`M${n(-22, -10)}L${n(-24, -44)}Q${n(-25, -52)} ${n(-16, -54)}Q${n(0, -68)} ${n(16, -54)}Q${n(25, -52)} ${n(24, -44)}L${n(22, -10)}Z`, stone, { sw: 3 });
    s.path(`M${n(-17, -12)}L${n(-18, -45)}Q${n(0, -61)} ${n(18, -45)}L${n(17, -12)}Z`, dk, { sw: 2.2 });
    s.path(`M${n(-14, -13)}L${n(-15, -43)}Q${n(0, -55)} ${n(12, -46)}L${n(10, -13)}Z`, cush, { nostroke: true });
    s.circ(x, y - 40 * k, 13 * k, dk, { stroke: gold, sw: 2.6 });
    symbol(s, key, x, y - 40 * k, 1.12 * k);
    s.circ(x, y - 62 * k, 4.6 * k, gold, { stroke: INK, sw: 2 });
  }
  s.path(`M${n(-21, -15)}Q${n(0, -19)} ${n(21, -15)}Q${n(24, 0)} ${n(21, 17)}Q${n(0, 21)} ${n(-21, 17)}Q${n(-24, 0)} ${n(-21, -15)}Z`, stone, { sw: 3 });
  s.path(`M${n(-16, -11)}Q${n(0, -14)} ${n(16, -11)}Q${n(18, 1)} ${n(16, 12)}Q${n(0, 15)} ${n(-16, 12)}Q${n(-18, 0)} ${n(-16, -11)}Z`, cush, { sw: 2.2 });
  s.path(`M${n(-13, -8)}Q${n(0, -11)} ${n(12, -8)}Q${n(4, -2)} ${n(-12, 1)}Z`, '#fff', { nostroke: true, op: .28 });
  for (const m of [-1, 1]) { s.path(`M${n(20 * m, -12)}Q${n(30 * m, -14)} ${n(29 * m, -5)}L${n(28 * m, 16)}Q${n(24 * m, 20)} ${n(20 * m, 17)}Z`, stone, { sw: 2.4 }); s.circ(x + 25 * m * k, y - 11 * k, 5 * k, big ? '#cfc6cd' : g.l, { stroke: INK, sw: 2 }); s.circ(x + 25 * m * k, y + 16 * k, 4 * k, gold, { stroke: INK, sw: 1.8 }); }
  if (!up) {
    s.path(`M${n(-24, 13)}Q${n(0, 19)} ${n(24, 13)}L${n(22, 30)}Q${n(12, 32)} ${n(9, 37)}Q${n(0, 43)} ${n(-9, 37)}Q${n(-12, 32)} ${n(-22, 30)}Z`, stone, { sw: 3 });
    s.path(`M${n(-19, 18)}Q${n(0, 23)} ${n(19, 18)}L${n(17, 27)}Q${n(0, 30)} ${n(-17, 27)}Z`, cush, { sw: 1.8 });
    s.circ(x, y + 29 * k, 11.5 * k, dk, { stroke: gold, sw: 2.4 });
    symbol(s, key, x, y + 29 * k, .98 * k);
  }
  if (big) {
    for (const a of [-29, 29]) { const b = -16, m = a < 0 ? 1 : -1; for (const [p, q] of [[22, 2], [17, 13], [5, 20]]) s.line(`M${n(a, b)}L${n(a + p * m, b + q)}`, '#f4f1ff', 1, { op: .85 }); s.line(`M${n(a + 12 * m, b + 1)}Q${n(a + 9 * m, b + 7)} ${n(a + 3 * m, b + 12)}M${n(a + 18 * m, b + 2)}Q${n(a + 13 * m, b + 11)} ${n(a + 4 * m, b + 17)}`, '#f4f1ff', .9, { op: .8 }); }
    for (let i = 0; i < 26; i++) el(s, x + wob(24), y + wob(17), rr(R, .8, 2), rr(R, .7, 1.4), '#e4ddd2', { op: .75 });
  }
}
// ---------- grosse Bauten ----------
function chasm(s, x0, y0) {
  for (const [a, b] of [[-2, 36], [-2, 72], [6, 90], [42, 94], [80, 80], [82, 38], [82, 4]]) { const px = x0 + a, py = y0 + b; el(s, px + 2, py + 3, 9, 4, '#2c2550', { op: .4 }); s.path(`M${px - 8} ${py}L${px - 6} ${py - 5}Q${px - 7} ${py - 14} ${px - 4} ${py - 18}L${px + 4} ${py - 18}Q${px + 7} ${py - 14} ${px + 6} ${py - 5}L${px + 8} ${py}Q${px} ${py + 4} ${px - 8} ${py}Z`, '#f0e2c4', { sw: 2 }); s.circ(px, py - 21, 4.2, '#f2c14e', { stroke: INK, sw: 1.8 }); }
}
function pedestal(s, x, y, w, h = 14) { // Marmorsockel, y = Unterkante
  el(s, x + 3, y + 1, w * .56, 9, '#2c2550', { op: .45 });
  s.path(`M${x - w / 2} ${y - h - 8}Q${x} ${y - h - 20} ${x + w / 2} ${y - h - 8}L${x + w / 2 - 2} ${y - 5}Q${x} ${y + 7} ${x - w / 2 + 2} ${y - 5}Z`, '#cbb6a8', { sw: 3 });
  s.path(`M${x - w / 2 + 3} ${y - h - 7}Q${x} ${y - h - 17} ${x + w / 2 - 3} ${y - h - 7}Q${x} ${y - h + 6} ${x - w / 2 + 3} ${y - h - 7}Z`, '#f0e2c4', { sw: 2 });
  s.line(`M${x - w / 2 + 6} ${y - 9}Q${x} ${y + 1} ${x + w / 2 - 6} ${y - 9}`, '#f2c14e', 2.4);
}
function instruments(s) { // [8..11 x 0..1] = x370..530, y50..130
  pedestal(s, 450, 128, 156, 12);
  // Pauke
  s.path('M376 92Q378 122 398 122Q418 122 420 92Z', '#b4493a', { sw: 2.8 }); for (let x = 382; x < 418; x += 9) s.line(`M${x} 95L${x + 5} 117L${x + 9} 95`, '#f2c14e', 1.6); el(s, 398, 92, 23, 8, '#f3dcc0', { stroke: INK, sw: 2.6 });
  // Leier
  for (const m of [-1, 1]) { const d = `M${452 + 8 * m} 110C${452 + 32 * m} 106 ${452 + 36 * m} 78 ${452 + 20 * m} 66C${452 + 14 * m} 56 ${452 + 26 * m} 46 ${452 + 32 * m} 56`; s.line(d, INK, 11); s.line(d, '#f2c14e', 6); }
  s.path('M430 66Q452 60 474 66L473 73Q452 68 431 73Z', '#e6ab50', { sw: 2.2 }); for (let x = 440; x <= 464; x += 6) s.line(`M${x} 69L${f1(452 + (x - 452) * .5)} 104`, '#fff6d8', 1.4); el(s, 452, 108, 16, 8, '#d99a2e', { stroke: INK, sw: 2.2 });
  // Panfloete
  for (let i = 0; i < 6; i++) s.path(`M${486 + i * 7} 70l6 0l0 ${44 - i * 5}q-3 4 -6 0Z`, i % 2 ? '#d9b36a' : '#e8c884', { sw: 1.8 }); s.line('M486 82L527 79', '#a8323e', 4);
}
function goldTree(s) { // [17..19 x 4..6] = x730..850, y210..330
  glowPool(s, 792, 296, 88);
  el(s, 796, 326, 56, 11, '#2c2550', { op: .45 });
  s.path('M756 296L830 296Q836 318 818 330Q794 338 770 330Q752 318 756 296Z', '#b4493a', { sw: 3 }); s.line('M757 304Q793 314 829 304', '#f2c14e', 4); el(s, 793, 296, 39, 9, '#d56a50', { stroke: INK, sw: 2.6 }); el(s, 793, 296, 31, 6, '#4f3222');
  s.path('M784 298C792 278 776 266 782 250C770 240 766 234 760 228L770 224C778 232 786 236 790 240C792 228 794 222 800 214L808 218C800 230 800 236 800 244C810 238 818 232 828 232L828 242C818 244 808 250 804 260C798 272 806 286 804 298Z', '#9a744c', { sw: 2.8 });
  const L = [[758, 234, 27, 20], [830, 236, 25, 20], [794, 208, 34, 26], [770, 214, 24, 19], [820, 214, 25, 20], [794, 238, 28, 18]];
  for (const [x, y, a, b] of L) el(s, x, y, a + 3, b + 3, INK);
  for (const [x, y, a, b] of L) el(s, x, y, a, b, '#3f8a72');
  for (const [x, y, a, b] of L) el(s, x - 5, y - 6, a * .66, b * .55, '#62b08a');
  for (let i = 0; i < 60; i++) s.path(`M${f1(752 + R() * 84)} ${f1(196 + R() * 52)}q5 -5 9 0q-4 5 -9 0Z`, i % 2 ? '#8ed0a0' : '#2f6a58', { nostroke: true });
  for (const [x, y] of [[752, 240], [772, 210], [794, 194], [818, 208], [838, 232], [800, 230], [774, 246], [820, 248]]) { el(s, x, y, 12, 12, '#ffe08a', { op: .25 }); s.circ(x, y, 6.6, '#ffc93c', { stroke: INK, sw: 1.8 }); el(s, x - 2, y - 2.4, 2, 1.6, '#fff8d0'); s.line(`M${x} ${y - 6}l2 -4`, '#5a3a20', 1.6); }
  fruit(s, 748, 320, 8, '#ffc93c', '#fff8d0', false); fruit(s, 843, 324, 9, '#ffc93c', '#fff8d0', false);
}
export const WAX = [[748, 508, 8], [764, 494, 13], [782, 512, 9], [794, 470, 16], [812, 492, 10], [830, 508, 14], [766, 462, 9], [778, 436, 14], [806, 444, 11], [824, 464, 13], [838, 484, 9], [794, 410, 17], [812, 420, 9], [780, 396, 10], [802, 372, 22], [745, 524, 7], [840, 524, 10], [800, 522, 11], [818, 392, 8], [762, 520, 14]];
function candleMountain(s) { // [17..19 x 9..11] + [18..19 x 8]
  glowPool(s, 795, 470, 110);
  el(s, 795, 524, 66, 12, '#2c2550', { op: .45 });
  s.path('M732 522C728 506 742 500 744 488C748 474 760 480 762 462C762 444 772 446 776 432C778 414 786 414 790 400C792 384 800 380 808 386C820 394 812 412 822 422C836 432 826 450 838 460C850 472 840 486 848 496C858 508 852 522 842 526Q820 534 804 528Q786 536 766 528Q742 532 732 522Z', '#f3e2bd', { sw: 3.2 });
  s.path('M808 388C826 410 820 420 832 438C840 452 838 466 846 480C852 496 858 512 842 526C836 508 822 500 824 484C826 468 812 460 816 444C818 424 800 408 808 388Z', '#d3b98c', { nostroke: true });
  for (const [x, y, w, h] of [[744, 500, 14, 22], [762, 466, 12, 30], [776, 434, 11, 26], [790, 402, 10, 34], [826, 440, 12, 28], [842, 492, 11, 22], [798, 456, 13, 32], [772, 492, 12, 26], [818, 500, 13, 22]]) s.path(`M${x - w / 2} ${y}Q${x} ${y - 8} ${x + w / 2} ${y}L${x + w / 2 - 2} ${y + h - 7}Q${x + 1} ${y + h + 2} ${x - w / 2 + 2} ${y + h - 7}Z`, '#fbf0d6', { stroke: '#b99d70', sw: 1.6 });
  for (const [x, y, h] of WAX.slice().sort((a, b) => a[1] - b[1])) {
    el(s, x, y, 7, 3.4, '#fbf0d6', { stroke: '#a98c62', sw: 1.4 });
    s.path(`M${x - 4} ${y}L${x - 3.4} ${y - h}Q${x} ${y - h - 3} ${x + 3.4} ${y - h}L${x + 4} ${y}Q${x} ${y + 3} ${x - 4} ${y}Z`, '#fff6e0', { sw: 1.8 });
    s.line(`M${x + 1.6} ${y - h + 2}L${x + 1.8} ${y - 1}`, '#d8c39c', 1.6);
  }
  for (const [x, y] of [[738, 528], [854, 524], [760, 534]]) s.path(`M${x - 8} ${y}q4 -9 12 -5q9 1 6 7q-10 5 -18 -2Z`, '#f3e2bd', { sw: 1.8 });
}
function fountain(s) { // [0..2 x 8..10] = x50..170, y370..490
  glowPool(s, 110, 455, 86);
  el(s, 114, 482, 62, 12, '#2c2550', { op: .45 });
  s.path('M54 458Q54 488 110 490Q166 488 166 458Z', '#cbb6a8', { sw: 3 }); el(s, 110, 458, 57, 17, '#f0e2c4', { stroke: INK, sw: 3 }); el(s, 110, 458, 48, 12.5, '#e59a22', { stroke: INK, sw: 1.8 }); el(s, 104, 459, 32, 7, '#ffc93c');
  for (const x of [64, 84, 110, 136, 156]) s.path(starD(x, 478 - Math.abs(x - 110) * .12, 4.4), '#8a6fc0', { stroke: INK, sw: 1 });
  s.path('M100 460L104 424L116 424L120 460Q110 465 100 460Z', '#e9d9b8', { sw: 2.6 });
  s.path('M76 420Q80 440 110 440Q140 440 144 420Z', '#cbb6a8', { sw: 2.8 }); el(s, 110, 420, 34, 10, '#f0e2c4', { stroke: INK, sw: 2.6 }); el(s, 110, 420, 26, 6.6, '#ffb52e', { stroke: INK, sw: 1.4 });
  s.path('M104 420L106 394L114 394L116 420Z', '#e9d9b8', { sw: 2.4 });
  s.path('M90 390Q94 404 110 404Q126 404 130 390Z', '#cbb6a8', { sw: 2.6 }); el(s, 110, 390, 20, 6.5, '#f0e2c4', { stroke: INK, sw: 2.2 }); el(s, 110, 390, 14, 4, '#ffc93c');
  s.circ(110, 378, 8, '#f2c14e', { stroke: INK, sw: 2.2 }); el(s, 107, 375, 2.6, 2, '#fff6c0');
  for (const m of [-1, 1]) { for (const [a, y0, y1, w] of [[18, 392, 418, 5], [31, 424, 455, 6]]) { s.line(`M${110 + a * m} ${y0}Q${110 + (a + 8) * m} ${y0 + 6} ${110 + (a + 7) * m} ${y1}`, INK, w + 2.6); s.line(`M${110 + a * m} ${y0}Q${110 + (a + 8) * m} ${y0 + 6} ${110 + (a + 7) * m} ${y1}`, '#ffc93c', w); } }
  goblet(s, 158, 490, .46, '#5fbd86'); grapes(s, 62, 482, .42);
}
function wineLake(s) { // [5..8 x 12..13] = x250..410, y530..610
  s.path('M300 562Q310 540 346 544Q380 534 398 552Q418 566 404 590Q394 610 358 604Q330 614 312 598Q286 586 300 562Z', '#8a2a5e', { sw: 3 });
  s.path('M314 566Q334 550 360 554Q390 554 394 574Q382 594 352 592Q322 598 314 566Z', '#a93a74', { nostroke: true });
  for (const [x, y, rx] of [[336, 566, 15], [374, 580, 11], [356, 556, 8]]) s.line(`M${x - rx} ${y}q${rx} -6 ${rx * 2} 0`, '#e884b4', 2);
  // liegender Riesenkrug
  el(s, 286, 594, 40, 10, '#2c2550', { op: .4 });
  s.path('M252 572C250 544 280 536 298 546C310 552 312 558 322 556L330 552Q340 566 334 582L322 576C312 576 310 584 298 592C280 602 254 596 252 572Z', '#e0864a', { sw: 3 });
  s.path('M254 578C262 596 284 598 298 590C308 584 310 578 320 576C304 574 296 584 282 586C270 588 260 586 254 578Z', '#a8542c', { nostroke: true });
  s.path('M272 543Q263 568 274 596L289 596Q280 569 288 543Z', '#3c3a7e', { sw: 2 }); for (const y of [552, 566, 580]) s.path(starD(277, y, 4), '#ffe08a', { nostroke: true });
  el(s, 332, 567, 7, 15, '#5a1a40', { stroke: INK, sw: 2.6 });
  s.path('M332 572Q346 572 350 588L338 592Q336 580 330 578Z', '#8a2a5e', { sw: 2 });
  for (const [x, y] of [[398, 602], [262, 603]]) grapes(s, x, y - 12, .36);
  fruit(s, 385, 562, 8, '#e8b23c', '#fff0a0', false);
}
// Fuchs, der unter der Tischdecke hervorlugt (kleiner Moment)
function fox(s) {
  s.path('M500 414Q494 400 500 394L507 402Q513 399 519 402L527 394Q531 404 526 414Q521 426 513 428Q505 426 500 414Z', '#e2722c', { sw: 2.2 });
  s.path('M504 418Q513 411 523 418Q518 427 513 428Q508 427 504 418Z', '#fff1d2', { nostroke: true });
  for (const x of [508, 519]) el(s, x, 413, 1.8, 2.2, INK); el(s, 513.5, 424, 2.6, 2, INK);
  for (const [a, b] of [[512, 431], [517, 433], [513, 436]]) s.circ(a, b, 3.4, '#8a4fb0', { stroke: INK, sw: 1.2 });
  s.path('M530 414Q552 414 556 426Q546 432 536 424Q532 422 528 422Z', '#e2722c', { sw: 2 }); s.path('M549 421Q556 422 556 426Q551 429 546 428Z', '#fff1d2', { sw: 1.2 });
}
function decorBig(s) {
  chasm(s, 52, 48); chasm(s, 766, 48);
  for (const x of [90, 810]) { glowPool(s, x, 590, 90); pedestal(s, x, 608, 76); brazier(s, x, 592, 1.7); }
  // Weinkruege
  el(s, 190, 162, 66, 12, '#2c2550', { op: .35 });
  s.path('M132 150Q136 136 156 138L226 137Q250 140 248 156Q190 172 132 150Z', '#cbb6a8', { sw: 2.8 });
  amphora(s, 157, 153, 1.02, '#d0703c', '#f3dcc0'); amphora(s, 224, 152, .94, '#b9567a', '#f2c14e'); amphora(s, 190, 162, 1.22, '#e0864a', '#3c3a7e');
  grapes(s, 140, 148, .5); fruit(s, 243, 152, 10, '#e8b23c', '#fff0a0');
  // Anrichte
  el(s, 113, 284, 64, 12, '#2c2550', { op: .4 });
  for (const x of [62, 162]) s.path(`M${x - 7} 250L${x + 7} 250L${x + 5} 282L${x - 5} 282Z`, '#a4672f', { sw: 2.6 });
  s.path('M52 232Q110 224 172 231L173 258Q112 266 53 259Z', '#f3dcc0', { sw: 3 });
  s.path('M53 258Q112 266 173 258L172 272Q158 262 142 274Q126 264 110 276Q94 265 80 274Q66 264 54 271Z', '#a8323e', { sw: 2.4 });
  cheese(s, 74, 240, .85); bread(s, 113, 244, .95); goblet(s, 147, 250, .62, '#b094ee'); fruit(s, 163, 243, 11, '#d8433a', '#ff9a8a'); grapes(s, 103, 219, .55, '#6f9e47', '#c9e88a');
  for (const [c, r] of [[5, 2], [5, 4], [5, 5], [5, 9], [14, 5], [14, 9]]) { glowPool(s, cx(c), cy(r) + 8, 56); brazier(s, cx(c), cy(r) + 17, .98); }
  instruments(s); goldTree(s); candleMountain(s); fountain(s); wineLake(s);
}
// ---------- Rand ----------
function column(s, x, y, h) {
  el(s, x + 4, y, 26, 8, '#1d1a40', { op: .4 });
  s.path(`M${x - 20} ${y}L${x - 18} ${y - 12}L${x + 18} ${y - 12}L${x + 20} ${y}Q${x} ${y + 5} ${x - 20} ${y}Z`, '#e9d9b8', { sw: 2.6 });
  s.path(`M${x - 13} ${y - 12}L${x - 11} ${y - h}L${x + 11} ${y - h}L${x + 13} ${y - 12}Z`, '#fbf0d6', { sw: 2.8 });
  s.path(`M${x + 4} ${y - 14}L${x + 4} ${y - h + 2}L${x + 10} ${y - h + 2}L${x + 12} ${y - 14}Z`, '#c4a984', { nostroke: true });
  for (const a of [-6, 0]) s.line(`M${x + a} ${y - 16}L${x + a * .9} ${y - h + 6}`, '#d8c39c', 2);
  s.path(`M${x - 17} ${y - h}Q${x - 24} ${y - h - 14} ${x - 12} ${y - h - 10}L${x + 12} ${y - h - 10}Q${x + 24} ${y - h - 14} ${x + 17} ${y - h}Z`, '#f2c14e', { sw: 2.4 });
  s.path(`M${x - 20} ${y - h - 12}L${x + 20} ${y - h - 12}L${x + 18} ${y - h - 19}L${x - 18} ${y - h - 19}Z`, '#fbf0d6', { sw: 2.4 });
}
export const BANNERS = [[-30, 80, 'anemor'], [-30, 400, 'selandra'], [925, 392, 'pyrrheus'], [-200, 540, 'chionea'], [1100, 540, 'brontar']];
function temple(s) {
  const x = 1016, y = 262;
  s.path(`M${x - 112} ${y + 34}L${x - 100} ${y}L${x + 100} ${y}L${x + 112} ${y + 34}Z`, '#e3d0ac', { sw: 3 });
  for (const i of [1, 2]) s.line(`M${x - 100 - i * 4} ${y + i * 11}L${x + 100 + i * 4} ${y + i * 11}`, '#a98c62', 2);
  for (const m of [-1, 1]) { const p = (a, b) => `${x + a * m} ${y + b}`;
    s.path(`M${p(56, -120)}C${p(90, -170)} ${p(130, -176)} ${p(168, -172)}Q${p(150, -156)} ${p(152, -146)}Q${p(132, -140)} ${p(136, -128)}Q${p(114, -124)} ${p(118, -110)}Q${p(96, -108)} ${p(96, -92)}Q${p(72, -88)} ${p(56, -74)}Z`, '#f2c14e', { sw: 3 });
    s.line(`M${p(70, -116)}C${p(96, -148)} ${p(124, -158)} ${p(152, -164)}M${p(72, -102)}C${p(92, -122)} ${p(112, -134)} ${p(134, -142)}`, '#fff0b0', 3); }
  s.path(`M${x - 56} ${y - 122}C${x - 54} ${y - 188} ${x + 54} ${y - 188} ${x + 56} ${y - 122}Z`, '#4e9c8c', { sw: 3 });
  for (const a of [-28, 0, 28]) s.line(`M${x + a} ${y - 123}Q${x + a * .9} ${y - 156} ${x + a * .2} ${y - 171}`, '#83c4ae', 3);
  s.circ(x, y - 177, 7, '#f2c14e', { stroke: INK, sw: 2.4 }); s.line(`M${x} ${y - 184}L${x} ${y - 200}`, '#f2c14e', 3); s.path(starD(x, y - 204, 8), '#ffe08a', { stroke: INK, sw: 1.4 });
  s.path(`M${x - 74} ${y}L${x - 74} ${y - 96}L${x + 74} ${y - 96}L${x + 74} ${y}Z`, '#4d466e', { sw: 2.6 });
  s.path(`M${x - 24} ${y}L${x - 24} ${y - 52}Q${x} ${y - 88} ${x + 24} ${y - 52}L${x + 24} ${y}Z`, '#ffcf6a', { sw: 3 });
  s.path(`M${x - 14} ${y}L${x - 14} ${y - 48}Q${x} ${y - 70} ${x + 14} ${y - 48}L${x + 14} ${y}Z`, '#fff0b0', { nostroke: true });
  for (const a of [-70, -42, 42, 70]) column(s, x + a, y, 78);
  s.path(`M${x - 92} ${y - 96}L${x + 92} ${y - 96}L${x + 88} ${y - 112}L${x - 88} ${y - 112}Z`, '#fbf0d6', { sw: 2.8 });
  s.path(`M${x - 92} ${y - 112}L${x} ${y - 144}L${x + 92} ${y - 112}Z`, '#fbf0d6', { sw: 3 }); s.path(`M${x - 66} ${y - 116}L${x} ${y - 138}L${x + 66} ${y - 116}Z`, '#4e9c8c', { sw: 2 });
  s.circ(x, y - 122, 9, '#f2c14e', { stroke: INK, sw: 2.2 });
}
function cypress(s, x, y, k) { el(s, x + 4, y, 16 * k, 5 * k, '#1d1a40', { op: .4 }); s.line(`M${x} ${y}L${x} ${y - 10 * k}`, '#6f4f30', 6 * k); s.path(`M${f1(x)} ${f1(y - 88 * k)}C${f1(x + 22 * k)} ${f1(y - 58 * k)} ${f1(x + 21 * k)} ${f1(y - 14 * k)} ${f1(x)} ${f1(y - 7 * k)}C${f1(x - 21 * k)} ${f1(y - 14 * k)} ${f1(x - 22 * k)} ${f1(y - 58 * k)} ${f1(x)} ${f1(y - 88 * k)}Z`, '#3f6a55', { sw: 2.8 }); s.path(`M${f1(x - 2 * k)} ${f1(y - 76 * k)}C${f1(x - 15 * k)} ${f1(y - 52 * k)} ${f1(x - 14 * k)} ${f1(y - 26 * k)} ${f1(x - 6 * k)} ${f1(y - 16 * k)}C${f1(x - 8 * k)} ${f1(y - 36 * k)} ${f1(x - 2 * k)} ${f1(y - 56 * k)} ${f1(x - 2 * k)} ${f1(y - 76 * k)}Z`, '#6f9e72', { nostroke: true }); for (let i = 0; i < 8; i++) el(s, x + wob(9 * k), y - rr(R, 20, 66) * k, 2.2 * k, 3.4 * k, i % 2 ? '#2e4f46' : '#5c8a62'); }
export const RANDFIRE = [[-108, 130, 1.6], [-108, 320, 1.6], [-240, 144, 1.1], [906, 460, 1.5], [906, 118, 1.3], [1120, 288, 1.2], [-100, 590, 1.3], [1010, 600, 1.4]];
function isle(s, x, y, rx) { s.path(`M${x - rx} ${y - 6}Q${x - rx * .7} ${y + rx * .55} ${x - rx * .1} ${y + rx * .75}Q${x + rx * .6} ${y + rx * .5} ${x + rx} ${y - 6}Z`, '#4d426e', { sw: 3 }); el(s, x, y - 4, rx, rx * .26, '#8d7ea6', { stroke: INK, sw: 3 }); el(s, x, y - 9, rx - 4, rx * .22, '#8387b8', { stroke: INK, sw: 2 }); }
function rand(s) {
  for (const [x, y, rx] of [[-240, 146, 44], [1120, 290, 52], [-236, 610, 66], [1140, 600, 62], [1024, 620, 70], [-112, 600, 40]]) isle(s, x, y - 2, rx);
  for (const [x, y, r] of RANDFIRE) { glowPool(s, x, y, 56 * r); brazier(s, x, y, r); }
  temple(s);
  amphora(s, -262, 606, 1.3, '#d0703c', '#f3dcc0'); amphora(s, -218, 614, .9, '#b9567a', '#f2c14e');
  cypress(s, 1160, 596, 1.25); cypress(s, 1122, 602, .9); cypress(s, -30, 150, .72); cypress(s, -34, 470, .9); cypress(s, -10, 605, .7);
  column(s, 920, 560, 84); column(s, 945, 118, 52); cypress(s, 955, 612, .85); cypress(s, 900, 360, .7);
  for (const [x, y] of BANNERS) { el(s, x + 3, y + 62, 10, 4, '#1d1a40', { op: .4 }); s.line(`M${x} ${y + 62}L${x} ${y - 14}`, INK, 7); s.line(`M${x} ${y + 62}L${x} ${y - 14}`, '#e6ab50', 3.4); s.line(`M${x - 15} ${y - 8}L${x + 15} ${y - 8}`, INK, 5); s.circ(x, y - 17, 4.6, '#f2c14e', { stroke: INK, sw: 2 }); }
  for (const [x, y] of [[-20, 250], [-40, 540], [896, 190], [930, 250], [886, 620], [20, 108], [200, 636], [660, 630]]) { grapes(s, x, y - 14, .42); fruit(s, x + 24, y - 6, 9, '#e8b23c', '#fff0a0'); }
  for (const [x, y] of [[-30, 300], [916, 500], [470, 640], [590, 628]]) { amphora(s, x, y, .52, '#d0703c', '#f3dcc0'); amphora(s, x + 22, y + 4, .4, '#b9567a', '#f2c14e'); }
  for (const [x, y, k] of [[-120, 40, 1], [-290, 330, 1.2], [1070, 440, 1.1], [1200, 90, .9], [-100, 658, 1.1], [230, 668, 1], [640, 670, 1.3], [1010, 664, 1], [-330, 520, 1]]) cloud(s, x, y, k, '#7f7cbc', '#aca8da', .88);
}

export function scene() {
  const s = new S();
  sky(s); constStatic(s); terrace(s); rand(s); road(s);
  decorBig(s); table(s); fox(s);
  for (const k of Object.keys(GOD)) chair(s, k);
  return s.toString();
}
export const wrap = (body, vb = '-340 -10 1580 680', w = 1580, h = 680) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">\n${body}\n</svg>\n`;
export { starD, el, P, X, Y, cx, cy };
