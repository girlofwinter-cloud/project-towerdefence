// Zangenangriff Variante B "Erntefest im Feld": Bausteine (nur path, ellipse, circle, rect; keine Verläufe, kein <g>/<use>)
// Wiederverwendet aus Weihnachtsdorf quelle-4/lib.mjs: Scene, rng, f, pl, INK; Props laubbaum, tanne, fels, busch, zaun, laterne aus src/props.js.
import { Scene, rng, f, pl, INK, tileX, tileY, tc } from '../../weihnachtsdorf/quelle-4/lib.mjs';
import { PROPS, propPalette, moveElements } from '../../../../../src/props.js';
export { Scene, rng, f, pl, INK, tileX, tileY, tc };

// Kernfarben Albtraum "Fest verwüstet" (Mondnacht): Boden Nachtblau-Indigo, Laub kühl-violett, Putz bläulich, Ziegel dunkelrot, Weg heller als Boden.
// Warm bleiben nur Lichtquellen (LIGHT). Token map-fork-b-nm-* siehe Bauvorlage.
export const LIGHT = { kb: '#ff9a3c', kbL: '#ffc060', lamp: '#ffd36a', glow: '#ffcf70', ember: '#ff9f2e', face: '#ffe27a', core: '#fff1b8' };
export const C = {
  gold: '#232d63', goldD: '#1d2655', goldDD: '#141b42', goldL: '#34417f', goldLL: '#6773ae', rust: '#33265f',
  gras: '#222b5f', gras2: '#1e2757', grasD: '#161d48', grasL: '#2b3670', olive: '#262d63',
  path: '#575872', pathL: '#6d6c88', pathD: '#2c2a45', pathLL: '#85839f', pathF: '#5f6078',
  platz: '#2d3976', platzL: '#37447f',
  laubR: '#52296a', laubO: '#6a3d86', laubG: '#8a5fa6', laubL: '#aa88c4', laubD: '#38204c',
  kb: '#a8531f', kbL: '#d0782c', kbD: '#6b2e15', stiel: '#4c5f66',
  wood: '#4f4268', woodL: '#6c5c88', woodD: '#352b4b', trunk: '#3f3254', plank: '#5b4c78',
  roof: '#7a2a36', roofL: '#9a3c48', roofD: '#4c1a28', stroh: '#7f7a9c', strohL: '#a09cba', strohD: '#575270',
  putz: '#7681b0', putzD: '#59638f', stone: '#7b7e9c', stoneL: '#9fa3c0', stoneD: '#555874', fels: '#686b88',
  red: '#8e2f42', redL: '#b04656', gelb: '#c4ad5e', gelbL: '#e0cc84', moos: '#4d6679', blau: '#3d52a6', blauD: '#2a3a78', burg: '#6a2c4a', creme: '#a7aed2', skin: '#9d8fa8', skinD: '#7d7290',
  glow: '#ffcf70', ember: '#ff9f2e',
  shade: 'rgba(6,8,34,.42)', shadeS: 'rgba(6,8,34,.28)',
};
export const WP_A = [[-1, 2], [5, 2], [5, 5], [10, 5], [10, 7]];
export const WP_B = [[-1, 12], [3, 12], [3, 9], [10, 9], [10, 7]];
export const WP_S = [[10, 7], [15, 7], [15, 2], [18, 2], [18, 12], [20, 12]];

// ---- Props mit Herbstfarben (Palette aus MAPS.fork.theme.painted) ----
const HERBST = {
  round: ['#52296a', '#6a3d86', '#8a63a6'], fruit: '#c4ad5e',
  pine: ['#2a2556', '#3a3470', '#4d478a', '#8c88b8'], trunk: ['#352b4b', '#4f4268'],
  rock: ['#5a5d78', '#8a8eaa'],
};
const rnd1 = (t) => t.replace(/(\d+\.\d{2,})/g, (m) => String(Math.round(parseFloat(m) * 10) / 10));
export function prop(name, x, y, scale = 1, over = {}, flip = false) {
  const pal = { ...propPalette(name === 'laterne' ? 'nacht' : 'tag', null), ...HERBST, ...over };
  let svg = PROPS[name].shape.svg(pal);
  const [fx, fy] = PROPS[name].foot;
  if (flip) { /* Spiegeln nicht nötig: Props sind ungefähr symmetrisch */ }
  return rnd1(moveElements(svg, x - fx * scale, y - fy * scale, scale));
}

// ---- Wegband: Mittellinie mit gerundeten Ecken, Ränder mit wechselnder Breite ----
export function centerline(wp, { R = 24, x0 = -700, x1 = 1000 } = {}) {
  let pts = wp.map(([c, r]) => [tileX(c) + 20, tileY(r) + 20]);
  if (wp[0][0] === -1) pts[0] = [x0, pts[0][1]];
  const last = wp[wp.length - 1];
  if (last[0] === 20) pts[pts.length - 1] = [x1, pts[pts.length - 1][1]];
  const out = [pts[0]];
  const seg = (a, b, step = 8) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.max(1, Math.round(L / step)); const r = []; for (let k = 1; k <= n; k++) r.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); return r; };
  let cur = pts[0];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], q = pts[i + 1];
    const d1 = [Math.sign(p[0] - cur[0]), Math.sign(p[1] - cur[1])], d2 = [Math.sign(q[0] - p[0]), Math.sign(q[1] - p[1])];
    const a = [p[0] - d1[0] * R, p[1] - d1[1] * R], b = [p[0] + d2[0] * R, p[1] + d2[1] * R];
    out.push(...seg(cur, a));
    for (let k = 1; k <= 8; k++) { const t = k / 8, u = 1 - t; out.push([u * u * a[0] + 2 * u * t * p[0] + t * t * b[0], u * u * a[1] + 2 * u * t * p[1] + t * t * b[1]]); }
    cur = b;
  }
  out.push(...seg(cur, pts[pts.length - 1]));
  // Länge je Punkt
  let s = 0; const res = out.map((p, i) => { if (i) s += Math.hypot(p[0] - out[i - 1][0], p[1] - out[i - 1][1]); return { x: p[0], y: p[1], s }; });
  return res;
}
export function edges(cl, seed, extra = 0, hw0 = 19) {
  // Randbreite hängt nur von der Weltlage ab (u = x + y) und von der Weltseite (nord/ost = +, süd/west = -), nicht von der Laufrichtung:
  // so passen die Ränder an der Einmündung bei [10,7] ohne Sprung zusammen.
  const ph = [1.3, 3.1, 4.7, 0.6, 2.2];
  const L = [], Rr = [];
  for (let i = 0; i < cl.length; i++) {
    const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)];
    const tl = Math.hypot(b.x - a.x, b.y - a.y) || 1, tx = (b.x - a.x) / tl, ty = (b.y - a.y) / tl;
    const nx = -ty, ny = tx, u = cl[i].x * 0.8 + cl[i].y * 1.0;
    const w = (side) => { const k = side > 0 ? 0 : 2; return hw0 + 1.5 * Math.sin(u * 0.045 + ph[k]) + 0.9 * Math.sin(u * 0.13 + ph[k + 1]) + extra; };
    const sg = (nx + ny) >= 0 ? 1 : -1;
    const off = 0.9 * Math.sin(u * 0.021 + ph[4]);
    const cx = cl[i].x + nx * sg * off, cy = cl[i].y + ny * sg * off;
    L.push([cx + nx * w(sg), cy + ny * w(sg)]); Rr.push([cx - nx * w(-sg), cy - ny * w(-sg)]);
  }
  return { L, R: Rr };
}
export const poly = (L, R) => `M${L.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}L${R.slice().reverse().map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`;
// Punkt und Richtung auf einer Mittellinie bei Länge s
export function at(cl, s) {
  let i = 1; while (i < cl.length - 1 && cl[i].s < s) i++;
  const a = cl[i - 1], b = cl[i], t = (s - a.s) / ((b.s - a.s) || 1);
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, ang: Math.atan2(b.y - a.y, b.x - a.x) };
}

// ---- kleine Bausteine ----
export function shadow(S, x, y, rx, ry = rx * 0.28, dx = 0.18) { return S.ell(x + rx * dx, y + ry * 0.2, rx, ry, C.shade); }
// Kürbis (r = Radius)
export function kuerbis(S, x, y, r = 8, o = {}) {
  const { col = C.kb, lt = C.kbL, dk = C.kbD, stem = true, smashed = false } = o;
  if (smashed) {
    S.path(`M${f(x - r)} ${f(y)} Q${f(x - r * 0.7)} ${f(y - r * 0.5)} ${f(x - r * 0.2)} ${f(y - r * 0.2)} L${f(x + r * 0.2)} ${f(y - r * 0.55)} L${f(x + r * 0.5)} ${f(y - r * 0.1)} Q${f(x + r * 1.1)} ${f(y + r * 0.1)} ${f(x + r * 0.8)} ${f(y + r * 0.4)} Q${f(x)} ${f(y + r * 0.7)} ${f(x - r)} ${f(y)} Z`, col, { sw: 1.8 });
    S.ell(x - r * 0.1, y + r * 0.1, r * 0.35, r * 0.2, '#f4c25a', { op: 0.9 });
    S.circ(x + r * 1.1, y + r * 0.5, r * 0.22, dk, { sw: 1 }); S.circ(x - r * 0.9, y + r * 0.45, r * 0.18, lt, { sw: 1 });
    return;
  }
  S.ell(x, y + r * 0.78, r * 1.02, r * 0.3, C.shade);
  S.ell(x, y, r, r * 0.82, col, { stroke: INK, sw: 2 });
  S.path(`M${f(x - r * 0.45)} ${f(y - r * 0.74)} Q${f(x - r * 0.72)} ${f(y)} ${f(x - r * 0.45)} ${f(y + r * 0.72)}`, null, { stroke: dk, sw: 1.3, op: 0.9 });
  S.path(`M${f(x + r * 0.45)} ${f(y - r * 0.74)} Q${f(x + r * 0.72)} ${f(y)} ${f(x + r * 0.45)} ${f(y + r * 0.72)}`, null, { stroke: dk, sw: 1.3, op: 0.9 });
  S.path(`M${f(x - r * 0.62)} ${f(y - r * 0.38)} Q${f(x - r * 0.35)} ${f(y - r * 0.62)} ${f(x - r * 0.05)} ${f(y - r * 0.62)}`, null, { stroke: lt, sw: Math.max(1.5, r * 0.2), cap: 'round', op: 0.9 });
  if (stem) { S.path(`M${f(x - 1.4)} ${f(y - r * 0.78)} q${f(0.6)} ${f(-r * 0.4)} ${f(2.8)} ${f(-r * 0.5)} l${f(0.6)} ${f(r * 0.3)} Z`, C.stiel, { sw: 1.4 }); }
}
// Strohballen (rund, liegend)
export function ballen(S, x, y, r = 11, o = {}) {
  S.ell(x + 2, y + r * 0.62, r * 1.15, r * 0.3, C.shade);
  S.ell(x, y, r * 1.1, r * 0.95, C.stroh, { stroke: INK, sw: 2.2 });
  S.ell(x - r * 0.3, y - r * 0.28, r * 0.5, r * 0.3, C.strohL, { op: 0.9 });
  S.path(`M${f(x - r * 0.9)} ${f(y - r * 0.3)} Q${f(x)} ${f(y - r * 0.55)} ${f(x + r * 0.9)} ${f(y - r * 0.28)} M${f(x - r * 1)} ${f(y + r * 0.2)} Q${f(x)} ${f(y - r * 0.05)} ${f(x + r * 1)} ${f(y + r * 0.2)} M${f(x - r * 0.8)} ${f(y + r * 0.58)} Q${f(x)} ${f(y + r * 0.38)} ${f(x + r * 0.8)} ${f(y + r * 0.58)}`, null, { stroke: C.strohD, sw: 1.2, op: 0.9 });
  S.path(`M${f(x - r * 0.2)} ${f(y - r * 0.9)} V${f(y + r * 0.9)}`, null, { stroke: C.woodD, sw: 1.6, op: 0.85 });
}
// Dorfbewohner entfallen im Albtraum (geflohen); person() bleibt als Leerstelle, damit die Aufrufe der Normal-Szene gleich bleiben.
export function person() {}
// Wimpelkette: Durchhang zwischen Punkten, Dreiecke abwechselnd gefärbt
export function wimpel(S, pts, { sag = 9, gap = 12, colors = [C.red, C.gelb, C.moos, C.laubO, C.burg], size = 5.5, wire = INK, lamp = 0 } = {}) {
  sag *= 2.1;
  let d = ''; const flags = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const L = Math.hypot(x1 - x0, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + sag * Math.min(1.3, L / 70);
    d += `${i ? '' : `M${f(x0)} ${f(y0)}`}Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`;
    const n = Math.max(2, Math.round(L / gap));
    for (let k = 1; k < n; k++) { const t = k / n, u = 1 - t; flags.push([u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]); }
  }
  S.path(d, null, { stroke: wire, sw: 1.5 });
  flags.forEach(([x, y], i) => { if (lamp && i % lamp === 1) { halo(S, x, y + 9, 12, '#ffd36a', 1.5); (S.anims ||= []).push({ figur: 'lampion-nacht', x: f(x), y: f(y + 1), klasse: 'curl', phase_s: -((i * 1.1) % 3.2) }); return; } if (i % 5 === 3 || i % 11 === 6) return; S.path(`M${f(x - size * 0.6)} ${f(y)} L${f(x + size * 0.6)} ${f(y)} L${f(x)} ${f(y + size * 1.5)} Z`, colors[i % colors.length], { sw: 1.2 }); });
}
// Erntekranz (Ähren, Laub, Band)
export function erntekranz(S, x, y, r = 11) {
  S.ell(x, y, r, r * 0.95, 'none', { stroke: INK, sw: 6.4 });
  S.ell(x, y, r, r * 0.95, 'none', { stroke: C.stroh, sw: 4.2 });
  for (let k = 0; k < 11; k++) { const a = k * 0.571 + 0.2, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 0.95; S.path(`M${f(px)} ${f(py)} l${f(Math.cos(a) * 3.4)} ${f(Math.sin(a) * 3.4)}`, null, { stroke: k % 3 ? C.laubO : C.laubR, sw: 2.4, cap: 'round' }); }
  for (let k = 0; k < 6; k++) { const a = k * 1.05 + 0.4; S.circ(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.95, 1.8, k % 2 ? C.red : C.gelb, { stroke: INK, sw: 0.9 }); }
  S.path(`M${f(x)} ${f(y + r * 0.9)} l${f(-5)} ${f(8)} l${f(3)} ${f(-0.4)} l${f(2)} ${f(-6)} M${f(x)} ${f(y + r * 0.9)} l${f(5)} ${f(8)} l${f(-3)} ${f(-0.4)} l${f(-2)} ${f(-6)}`, C.red, { sw: 1.3 });
}
// Garbenhocke (Getreidegarben, Ähren oben)
export function garbe(S, x, y, s = 1) {
  S.ell(x + 3 * s, y + 1, 14 * s, 4 * s, C.shade);
  for (const k of [-1, 0, 1]) {
    const bx = x + k * 5 * s, tx = x + k * 3 * s;
    S.path(`M${f(bx - 4 * s)} ${f(y)} Q${f(tx - 3.4 * s)} ${f(y - 18 * s)} ${f(tx)} ${f(y - 27 * s)} Q${f(tx + 3.4 * s)} ${f(y - 18 * s)} ${f(bx + 4 * s)} ${f(y)} Z`, k === 0 ? C.goldL : C.stroh, { sw: 2 });
  }
  S.path(`M${f(x - 6 * s)} ${f(y - 11 * s)} Q${f(x)} ${f(y - 8.4 * s)} ${f(x + 6 * s)} ${f(y - 11 * s)}`, null, { stroke: C.woodD, sw: 2.2 });
  for (let k = -2; k <= 2; k++) S.path(`M${f(x + k * 2.2 * s)} ${f(y - 25 * s)} l${f(k * 1.3 * s)} ${f(-6 * s)}`, null, { stroke: C.strohD, sw: 1.5, cap: 'round' });
}
// Grasbüschel / Laub / Stoppeln (kleine Bodenakzente, nur Zeichnung)
export function tuft(S, x, y, s = 1, c = C.grasD) { S.path(`M${f(x)} ${f(y)} q${f(1.5 * s)} ${f(-6 * s)} ${f(2.6 * s)} ${f(-7 * s)} M${f(x + 1)} ${f(y)} q${f(3 * s)} ${f(-4 * s)} ${f(6 * s)} ${f(-4.6 * s)} M${f(x - 0.6)} ${f(y)} q${f(-2.4 * s)} ${f(-3.6 * s)} ${f(-5 * s)} ${f(-4 * s)}`, null, { stroke: c, sw: 1.7, cap: 'round' }); }
export function leaf(S, x, y, ang, s = 1, col = C.laubO) {
  const ca = Math.cos(ang), sa = Math.sin(ang), p = (u, v) => `${f(x + u * ca - v * sa)} ${f(y + u * sa + v * ca)}`;
  S.path(`M${p(-4.5 * s, 0)} Q${p(0, -3.6 * s)} ${p(4.5 * s, 0)} Q${p(0, 3.6 * s)} ${p(-4.5 * s, 0)} Z`, col, { stroke: 'rgba(43,26,16,.55)', sw: 0.9 });
}
export function claw(S, x, y, ang, s = 1, col = C.pathD) {
  const ca = Math.cos(ang), sa = Math.sin(ang), p = (u, v) => `${f(x + u * ca - v * sa)} ${f(y + u * sa + v * ca)}`;
  S.path(`M${p(-6 * s, 0)} Q${p(0, -4 * s)} ${p(5 * s, -3 * s)} M${p(-6 * s, 0)} Q${p(0, 0)} ${p(7 * s, 0)} M${p(-6 * s, 0)} Q${p(0, 4 * s)} ${p(5 * s, 3 * s)}`, null, { stroke: col, sw: 1.8 * s, cap: 'round', op: 0.75 });
  S.ell(x - 7 * ca * s, y - 7 * sa * s, 3.2 * s, 2.4 * s, col, { op: 0.6 });
}
export const flameFx = (S, x, y, s = 1) => { S.circ(x, y - 4, 9 * s, C.glow, { op: 0.16 }); S.circ(x, y - 4, 5 * s, C.glow, { op: 0.22 }); };
// Licht-Hof (sichtbare Quelle, klein)
export function halo(S, x, y, r, color = '#ffcf70', k = 1) { [[1, 0.07], [0.68, 0.1], [0.4, 0.16]].forEach(([m, o]) => S.circ(x, y, r * m, color, { op: Math.min(0.24, o * k) })); }
// Lichtpfütze am Boden (Index 2d pool), klein
export function pool(S, x, y, rx, ry, color = '#ffcf70', k = 1) { [[1, 0.05], [0.7, 0.07], [0.45, 0.1], [0.24, 0.13]].forEach(([m, o]) => S.ell(x, y, rx * m, ry * m, color, { op: Math.min(0.24, o * k) })); }
