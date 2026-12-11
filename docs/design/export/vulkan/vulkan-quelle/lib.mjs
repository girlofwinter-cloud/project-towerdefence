// Vulkan neu "Der Drachenhort von Glutfels": gemeinsame Bausteine (nur path, ellipse, circle, rect)
// Wiederverwendet: Scene/rng/f/pl/INK/tileX/tileY/tc (Weihnachtsdorf lib.mjs), edges/poly/at/halo (Zangenangriff lib-b.mjs), Props aus src/props.js.
import { Scene, rng, f, pl, INK, tileX, tileY, tc } from '../../weihnachtsdorf/quelle-4/lib.mjs';
import { edges, poly, at, halo } from '../../zangenangriff/zangenangriff-b-quelle/lib-b.mjs';
import { PROPS, propPalette, moveElements } from '../../../../../src/props.js';
export { Scene, rng, f, pl, INK, tileX, tileY, tc, edges, poly, at, halo };

export const WP = [[-1, 11], [3, 11], [3, 2], [10, 2], [10, 11], [16, 11], [16, 3], [20, 3]];
// Palette (Glutabend: Basalt-Kruste, Ascheweg, Lava, Gold). Ausgang: MAPS.volcano.theme.painted (Kruste #6b5a55 -> #2d1f20, Lava #ff7a1f)
export const C = {
  g0: '#5d4640', gL: '#765a51', gLL: '#8a6b5f', gD: '#47342f', gDD: '#382826', gW: '#6b4a3f',
  pa: '#c2a58e', paL: '#dcc6b0', paD: '#8a6b5a', paDD: '#5f4639',
  lv: '#ff7a1f', lvD: '#e0541a', lvC: '#ffc23a', lvH: '#ffe58a', crust: '#2a1a17', plate: '#4a2a22', plateL: '#6a3e30', glow: '#ff5a1a',
  gold: '#f2c14e', goldL: '#ffe27a', goldD: '#b9851d', goldDD: '#7a5410',
  rock: '#7b6a66', rockL: '#a69590', rockD: '#54453f', rockDD: '#3b2d2a', basalt: '#4a3a38', basaltL: '#6a5654',
  stone: '#a89890', stoneL: '#cdbfb6', stoneD: '#7d6e68', stoneDD: '#54463f',
  skin: '#d4503a', skinL: '#ee7a56', skinD: '#9a3326', belly: '#f2c98a', bellyD: '#d9a468',
  bone: '#e8dcc2', boneD: '#b5a488', boneDD: '#8a7a62',
  wood: '#a8703a', woodL: '#c88a4c', woodD: '#7a4d27', plank: '#b98048', iron: '#6c6f7a', ironL: '#9a9ea8', ironD: '#44464e',
  red: '#c8553d', redL: '#e27a5a', redD: '#8e3a2a', cream: '#fff3d2', ruby: '#d83a4a', rubyL: '#ff7a86', amber: '#ffb02a',
  trunk0: '#241a18', trunk1: '#3a2a26', ash: '#8a7c78', smoke: '#9a8c88',
  shade: 'rgba(30,12,10,.34)', shadeS: 'rgba(30,12,10,.22)',
};
const VPAL = { rock: ['#5a4a48', '#8a7a76'], pine: [C.trunk0, C.trunk1, '#4a3b38', '#6a5450'], trunk: [C.trunk0, C.trunk1], bridge: [C.stone, C.stoneD, C.stoneDD, '#54463f'], bridgeMoss: null, crystal: ['#ffd0d0', '#ff7a86', '#d83a4a'] };
const rnd1 = (t) => t.replace(/(\d+\.\d{2,})/g, (m) => String(Math.round(parseFloat(m) * 10) / 10));
export function prop(name, x, y, scale = 1, variant = null, over = {}) {
  const pal = { ...propPalette('tag', variant), ...VPAL, ...over };
  const svg = PROPS[name].shape.svg(pal);
  const [fx, fy] = PROPS[name].foot;
  return rnd1(moveElements(svg, x - fx * scale, y - fy * scale, scale));
}
export const P = (d, S, fill, o) => S.path(d, fill, o);
export const anim = (S, fig, x, y, klasse, extra = {}) => { (S.anims ||= []).push({ figur: fig, x: f(x), y: f(y), klasse, ...extra }); };
export const shadow = (S, x, y, rx, ry = rx * 0.28, dx = 0.18) => S.ell(x + rx * dx, y + ry * 0.2, rx, ry, C.shade);
export const wiggle = (r, a) => (r() - 0.5) * 2 * a;
// Weiche Blob-Form (geschlossener Pfad durch Mittelpunkte der Kanten), jit = Unregelmäßigkeit
export function blob(cx, cy, rx, ry, seed = 1, n = 9, jit = 0.16, rot = 0) {
  const r = rng(seed * 9973 + 11), pts = [];
  for (let i = 0; i < n; i++) { const a = rot + (i / n) * Math.PI * 2, k = 1 + (r() - 0.5) * 2 * jit; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${f(m(pts[n - 1], pts[0])[0])} ${f(m(pts[n - 1], pts[0])[1])}`;
  for (let i = 0; i < n; i++) { const p = pts[i], q = m(p, pts[(i + 1) % n]); d += `Q${f(p[0])} ${f(p[1])} ${f(q[0])} ${f(q[1])}`; }
  return d + 'Z';
}
// Gerundete Polylinie (Ecken mit Radius R), liefert Punkte mit Länge s (wie centerline)
export function rpoly(pts, R = 20, step = 8) {
  const out = [pts[0]];
  const seg = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.max(1, Math.round(L / step)); const r = []; for (let k = 1; k <= n; k++) r.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); return r; };
  let cur = pts[0];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], q = pts[i + 1];
    const l1 = Math.hypot(p[0] - cur[0], p[1] - cur[1]), l2 = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const r1 = Math.min(R, l1 / 2), r2 = Math.min(R, l2 / 2);
    const d1 = [(p[0] - cur[0]) / l1, (p[1] - cur[1]) / l1], d2 = [(q[0] - p[0]) / l2, (q[1] - p[1]) / l2];
    const a = [p[0] - d1[0] * r1, p[1] - d1[1] * r1], b = [p[0] + d2[0] * r2, p[1] + d2[1] * r2];
    out.push(...seg(cur, a));
    for (let k = 1; k <= 8; k++) { const t = k / 8, u = 1 - t; out.push([u * u * a[0] + 2 * u * t * p[0] + t * t * b[0], u * u * a[1] + 2 * u * t * p[1] + t * t * b[1]]); }
    cur = b;
  }
  out.push(...seg(cur, pts[pts.length - 1]));
  let s = 0; return out.map((p, i) => { if (i) s += Math.hypot(p[0] - out[i - 1][0], p[1] - out[i - 1][1]); return { x: p[0], y: p[1], s }; });
}
export const sparkle = (S, x, y, r = 2, col = '#ffffff') => S.path(`M${f(x - r)} ${f(y)} L${f(x)} ${f(y - r * 0.35)} L${f(x + r)} ${f(y)} L${f(x)} ${f(y + r * 0.35)} Z M${f(x)} ${f(y - r)} L${f(x + r * 0.3)} ${f(y)} L${f(x)} ${f(y + r)} L${f(x - r * 0.3)} ${f(y)} Z`, col, { stroke: null });

// Gemalter Felsbrocken (Basalt): Körper, helle Facette oben links, dunkle Kante unten, Kontur
export function brocken(S, x, y, w, h, seed = 1, col = C.rock, lt = C.rockL, dk = C.rockD) {
  const r = rng(seed * 131 + 7), n = 7, pts = [];
  for (let i = 0; i < n; i++) { const a = Math.PI + (i / (n - 1)) * Math.PI; const k = 0.82 + r() * 0.22; pts.push([x + Math.cos(a) * w * k, y + Math.sin(a) * h * k * (i === 0 || i === n - 1 ? 0.3 : 1)]); }
  S.ell(x + w * 0.12, y + 1.5, w * 1.02, h * 0.2, C.shade);
  let d = `M${f(x - w)} ${f(y)}`; pts.forEach(([px, py]) => { d += `L${f(px)} ${f(py)}`; }); d += `L${f(x + w)} ${f(y)}Q${f(x)} ${f(y + h * 0.28)} ${f(x - w)} ${f(y)}Z`;
  S.path(d, col, { sw: 2.4 });
  S.path(`M${f(x - w * 0.8)} ${f(y - h * 0.12)} L${f(pts[2][0])} ${f(pts[2][1] + 2)} L${f(x - w * 0.05)} ${f(y - h * 0.3)} L${f(x - w * 0.4)} ${f(y + 1)} Z`, lt, { stroke: null, op: 0.9 });
  S.path(`M${f(x + w * 0.2)} ${f(y - h * 0.5)} L${f(x + w * 0.85)} ${f(y - h * 0.1)} L${f(x + w * 0.9)} ${f(y)} L${f(x + w * 0.35)} ${f(y + 1)} Z`, dk, { stroke: null, op: 0.55 });
}
// Verkohlter Baum (Prop kahlbaum, Vulkan-Palette)
export function baum(S, x, y, s = 1, augen = false) { S.add(prop('kahlbaum', x, y, 0.86 * s, augen ? 'augen' : null)); }
// Glutkristall (Prop kristall, rote Palette)
export function kristall(S, x, y, s = 1) { S.add(prop('kristall', x, y, 0.7 * s)); }
// Gold: Münzhaufen-Hügel mit Glanz (Mitte x, Fuß y)
export function muenzen(S, x, y, rx, ry) {
  S.ell(x + 2, y + ry * 0.1, rx * 1.05, ry * 0.3, C.shade);
  S.path(`M${f(x - rx)} ${f(y)} Q${f(x - rx * 0.8)} ${f(y - ry * 0.7)} ${f(x - rx * 0.3)} ${f(y - ry * 0.95)} Q${f(x)} ${f(y - ry * 1.15)} ${f(x + rx * 0.35)} ${f(y - ry * 0.9)} Q${f(x + rx * 0.9)} ${f(y - ry * 0.6)} ${f(x + rx)} ${f(y)} Q${f(x)} ${f(y + ry * 0.22)} ${f(x - rx)} ${f(y)} Z`, C.gold, { sw: 2.2 });
  S.path(`M${f(x - rx * 0.7)} ${f(y - ry * 0.35)} Q${f(x - rx * 0.4)} ${f(y - ry * 0.85)} ${f(x - rx * 0.05)} ${f(y - ry * 0.95)} Q${f(x - rx * 0.4)} ${f(y - ry * 0.5)} ${f(x - rx * 0.55)} ${f(y - ry * 0.2)} Z`, C.goldL, { stroke: null, op: 0.9 });
  S.path(`M${f(x + rx * 0.2)} ${f(y - ry * 0.4)} Q${f(x + rx * 0.7)} ${f(y - ry * 0.5)} ${f(x + rx * 0.9)} ${f(y - ry * 0.05)} Q${f(x + rx * 0.5)} ${f(y + 1)} ${f(x + rx * 0.2)} ${f(y - ry * 0.4)} Z`, C.goldD, { stroke: null, op: 0.7 });
  const r = rng(Math.round(x + y));
  for (let i = 0; i < Math.max(4, Math.round(rx / 4)); i++) { const px = x + (r() - 0.5) * rx * 1.5, py = y - r() * ry * 0.85; S.ell(px, py, 2.6, 1.6, C.goldL, { stroke: C.goldDD, sw: 0.9 }); }
}
// Edelstein (Raute) mit Licht
export const gem = (S, x, y, s = 3, col = C.ruby, lt = C.rubyL) => { S.path(`M${f(x)} ${f(y - s)} L${f(x + s)} ${f(y)} L${f(x)} ${f(y + s * 0.9)} L${f(x - s)} ${f(y)} Z`, col, { sw: 1.4 }); S.path(`M${f(x - s * 0.5)} ${f(y - s * 0.1)} L${f(x)} ${f(y - s * 0.7)} L${f(x + s * 0.2)} ${f(y - s * 0.1)} Z`, lt, { stroke: null, op: 0.9 }); };
// Schatzkiste (offen, Gold quillt)
export function kiste(S, x, y, s = 1, offen = true) {
  S.ell(x + 2 * s, y + 1, 15 * s, 3.4 * s, C.shade);
  S.path(`M${f(x - 12 * s)} ${f(y)} L${f(x - 12 * s)} ${f(y - 11 * s)} L${f(x + 12 * s)} ${f(y - 11 * s)} L${f(x + 12 * s)} ${f(y)} Z`, C.wood, { sw: 2.2 });
  S.path(`M${f(x - 12 * s)} ${f(y - 6 * s)} H${f(x + 12 * s)}`, null, { stroke: C.woodD, sw: 1.4 });
  S.path(`M${f(x - 7 * s)} ${f(y)} V${f(y - 11 * s)} M${f(x + 7 * s)} ${f(y)} V${f(y - 11 * s)}`, null, { stroke: C.iron, sw: 2.4 * s });
  if (offen) {
    S.path(`M${f(x - 12 * s)} ${f(y - 11 * s)} Q${f(x)} ${f(y - 26 * s)} ${f(x + 12 * s)} ${f(y - 11 * s)} Z`, C.gold, { sw: 2 });
    S.ell(x, y - 13 * s, 10 * s, 3.4 * s, C.goldL, { stroke: C.goldDD, sw: 1.2 });
    gem(S, x - 4 * s, y - 15 * s, 2.6 * s); gem(S, x + 4 * s, y - 14 * s, 2.2 * s, '#3fa0d8', '#9ee0ff');
  } else {
    S.path(`M${f(x - 12 * s)} ${f(y - 11 * s)} Q${f(x - 12 * s)} ${f(y - 20 * s)} ${f(x)} ${f(y - 20 * s)} Q${f(x + 12 * s)} ${f(y - 20 * s)} ${f(x + 12 * s)} ${f(y - 11 * s)} Z`, C.woodL, { sw: 2.2 });
    S.path(`M${f(x - 7 * s)} ${f(y - 11 * s)} V${f(y - 19 * s)} M${f(x + 7 * s)} ${f(y - 11 * s)} V${f(y - 19 * s)}`, null, { stroke: C.iron, sw: 2.4 * s });
  }
  S.rect(x - 2.2 * s, y - 9 * s, 4.4 * s, 5.2 * s, 1, C.gold, { stroke: INK, sw: 1.2 });
}
// Kegelrauch/Glutstaub-Akzente am Boden (flach)
export const tuft = (S, x, y, s = 1, c = C.gD) => S.path(`M${f(x)} ${f(y)} q${f(1.4 * s)} ${f(-5 * s)} ${f(2.4 * s)} ${f(-6 * s)} M${f(x + 1)} ${f(y)} q${f(2.6 * s)} ${f(-3.4 * s)} ${f(5 * s)} ${f(-3.8 * s)} M${f(x - 0.6)} ${f(y)} q${f(-2 * s)} ${f(-3 * s)} ${f(-4.4 * s)} ${f(-3.4 * s)}`, null, { stroke: c, sw: 1.6, cap: 'round' });
export const MODE = {};
