// Gemeinsam fuer die Orakel-Karten: Akteur-Format und pose() wie drei-tore-r3, ruhige Wiesen, Wasser, Bauten, Nachtton.
import { F, haus, stand, leine, herd, ofen, krugreihe, segel } from './volk.mjs';
import { S, C, INK, sm, poly, flat, ink, ln, hauch, stern4, blob, rng, rr, f1 } from './lib.mjs';
export { F, haus, stand, leine, herd, ofen, krugreihe, segel, S, C, INK, sm, poly, flat, ink, ln, hauch, stern4, blob, rng, rr, f1 };
export const str = (fn) => { const s = new S(); fn(s); return s.toString(); };
const TAU = Math.PI * 2, wrap = (v) => v - Math.floor(v), clamp = (v) => Math.max(0, Math.min(1, v));
const along = (pts, u) => { const l = [0]; for (let i = 1; i < pts.length; i++) l.push(l[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const d = u * l.at(-1); let i = 1; while (i < pts.length - 1 && l[i] < d) i++; const k = (d - l[i - 1]) / (l[i] - l[i - 1]); const a = pts[i - 1], b = pts[i]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, b[0] - a[0], b[1] - a[1], l.at(-1)]; };
export function pose(a, t, welle = false) {
  const q = { x: a.x, y: a.y, sx: a.sx ?? 1, sy: 1, s: a.s ?? 1, rot: 0, al: 1 };
  const w = a.p ? (TAU * t) / a.p + (a.ph ?? 0) : 0;
  if (welle && a.hide) { q.al = 0; return q; }
  switch (a.art) {
    case 'atmen': q.sy = 1 + a.amp * Math.sin(w); break;
    case 'huepfen': { const v = Math.max(0, Math.sin(w)); q.y -= a.amp * v * v; q.sy = 1 + .04 * Math.sin(w * 2); break; }
    case 'wiegen': q.rot = a.amp * Math.sin(w); break;
    case 'wehen': q.sx = 1 + .16 * Math.sin(w); q.rot = 6 * Math.sin(w * .5 + 1); break;
    case 'nicken': q.rot = -a.amp * Math.max(0, Math.sin(w)); break;
    case 'treiben': q.x += a.amp * Math.sin(w); q.rot = 3 * Math.sin(w * 7); break;
    case 'kreisen': q.x += a.rx * Math.cos(w); q.y += a.ry * Math.sin(w); if (a.dreh) q.sx = Math.sin(w) > 0 ? 1 : -1; break;
    case 'steigen': { const u = wrap(t / a.p + a.ph); q.y -= a.h * u; q.x += a.drift * u + 3 * Math.sin(u * 7); q.s *= .35 + .75 * u; q.al = a.al * (1 - u) * clamp(u * 6); break; }
    case 'flackern': q.sy = 1 + .14 * Math.sin(w) + .06 * Math.sin(w * 2.7); break;
    case 'gehen': { const len = along(a.pts, 0)[4], u = wrap(t * a.v / len + a.ph); const [x, y, dx] = along(a.pts, u); q.x = x; q.y = y - 1.6 * Math.abs(Math.sin(t * 6 + a.ph * 40)); q.sx = dx < -2 ? -1 : 1; q.al = clamp(Math.min(u, 1 - u) * 16); break; }
    case 'fliessen': { const len = along(a.pts, 0)[4], u = wrap(t * a.v / len + a.ph); const [x, y, dx, dy] = along(a.pts, u); q.x = x; q.y = y; q.rot = Math.atan2(dy, dx) * 180 / Math.PI; q.al = clamp(Math.min(u, 1 - u) * 7); break; }
    case 'glitzern': { const v = Math.max(0, Math.sin(w)); q.al = v * v; q.s *= .5 + .7 * v; break; }
    case 'ring': { const u = wrap(t / a.p + a.ph); q.s *= .5 + 1.2 * u; q.al = 1 - u; break; }
    case 'flattern': q.x += a.rx * Math.sin(w) + 6 * Math.sin(w * 3); q.y += a.ry * Math.sin(w * 2) - 3 * Math.abs(Math.sin(t * 9 + a.ph)); q.sx = .25 + .75 * Math.abs(Math.sin(t * 13 + a.ph)); break;
    case 'wehtfort': { const u = wrap(t / a.p + a.ph); q.x += a.dx * u; q.y += a.dy * u + 14 * Math.sin(u * 14); q.rot = 720 * u; q.al = clamp(Math.min(u, 1 - u) * 6); break; }
    case 'aufflug': if (wrap(t / a.p + a.ph) >= .72) q.al = 0; break;
    case 'aufflug-flug': { const u = wrap(t / a.p + a.ph); if (u < .72) q.al = 0; else { const v = (u - .72) / .28; q.x += 46 * Math.sin(TAU * v); q.y -= 8 + 58 * Math.sin(Math.PI * v); q.sy = .45 + .55 * Math.abs(Math.sin(t * 14)); q.sx = Math.cos(TAU * v) < 0 ? -1 : 1; } break; }
    case 'schwarm': { const v = wrap(t / a.p) / .34; if (v > 1) q.al = 0; else { q.x = 250 + 520 * v - a.i * 19 - (a.i % 2) * 8; q.y = 400 - 410 * v + (a.i % 3) * 17 - 60 * Math.sin(Math.PI * v); q.sy = .35 + .65 * Math.abs(Math.sin(t * 11 + a.i)); q.al = clamp(Math.min(v, 1 - v) * 6); q.s = .75; } break; }
  }
  return q;
}

export const liste = (seed = 7) => {
  const A = [], Q = rng(seed), ph = () => Math.round(Q() * 628) / 100, per = (a, b) => Math.round(rr(Q, a, b) * 100) / 100;
  const add = (fig, x, y, art = 'still', o = {}) => A.push({ fig, x, y, art, ...o });
  const mensch = (fig, x, y, o = {}) => add(fig, x, y, 'atmen', { p: per(2.6, 3.8), ph: ph(), amp: .05, ...o });
  const aufflug = (x, y, p, phase) => { add('vogel', x, y, 'aufflug', { p, ph: phase }); add('vogel-flug', x, y, 'aufflug-flug', { p, ph: phase, s: .7, luft: true }); };
  const rauch = (x, y, o = {}) => { for (let i = 0; i < 3; i++) add('rauch-warm', x, y, 'steigen', { p: 6, ph: i / 3, h: 50, drift: 14, al: .6, s: .75, ...o }); };
  const fluss = (pts, n, v = 20) => { for (let i = 0; i < n; i++) add('wasserstrich', 0, 0, 'fliessen', { pts, v, ph: i / n }); };
  return { A, add, mensch, aufflug, rauch, fluss, ph, per };
};
export const akteur = (a, t, FIG = F, welle = false) => { const q = pose(a, t, welle); if (q.al < .02) return ''; return `<g transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${q.rot.toFixed(1)}) scale(${(q.s * q.sx).toFixed(2)} ${(q.s * q.sy).toFixed(2)})"${q.al < 1 ? ` opacity="${q.al.toFixed(2)}"` : ''}>${FIG[a.fig]}</g>`; };
export const leben = (A, t = 2.2, luft = false, FIG = F, welle = false) => A.filter((a) => !!a.luft === luft).sort((a, b) => a.y - b.y).map((a) => akteur(a, t, FIG, welle)).join('');
// ruhige Wiese: eine weiche Flaeche, Kante, wenige Bueschel; nahe am Weg nichts
export function wiese(s, x, y, rx, ry, seed, [kante, gras, licht], dist, op = .9) {
  flat(s, blob(x, y + 2.5, rx * 1.04, ry * 1.07, 16, .12, rng(seed)), kante, .45 * op);
  flat(s, blob(x, y, rx, ry, 16, .12, rng(seed)), gras, op);
  const q = rng(seed + 9);
  for (let i = 0; i < Math.round(rx / 18); i++) { const px = x + rr(q, -rx * .7, rx * .7), py = y + rr(q, -ry * .6, ry * .6); if (dist(px, py) > 32) ln(s, `M${f1(px - 4)} ${f1(py)}q1 -3 2 -5M${f1(px)} ${f1(py)}v-6M${f1(px + 4)} ${f1(py)}q-1 -3 -2 -5`, licht, 1.6, .9); }
}
export function blumen(s, cx, cy, n, col, seed, dist, mitte = C.saff) {
  const q = rng(seed);
  for (let i = 0; i < n; i++) { const x = cx + rr(q, -22, 22), y = cy + rr(q, -10, 10); if (dist(x, y) < 30) continue; for (let k = 0; k < 5; k++) s.circ(x + Math.cos(k * 1.256) * 2.6, y + Math.sin(k * 1.256) * 2, 2, col, {}); s.circ(x, y, 1.3, mitte, {}); }
}
export function bach(s, pts, w, [rand, tief, wasser, hell]) { const d = sm(pts, false); ln(s, d, INK, w + 9); ln(s, d, rand, w + 6); ln(s, d, tief, w); ln(s, d, wasser, w * .7); ln(s, d, hell, w * .18, .8); }
export function becken(s, x, y, rx, ry, [rand, tief, wasser, hell]) { s.ell(x, y + 3, rx + 7, ry + 6, C.shade, { op: .3 }); s.ell(x, y, rx + 5, ry + 4, rand, { stroke: INK, sw: 2.6 }); s.ell(x, y + 1, rx, ry, tief, { stroke: INK, sw: 2 }); s.ell(x, y + 2.5, rx - 4, ry - 3, wasser, {}); s.ell(x - rx * .25, y, rx * .4, ry * .35, hell, { op: .8 }); }
export function steg(s, x, y) { ink(s, `M${x - 24} ${y - 5}Q${x} ${y - 19} ${x + 28} ${y - 5}V${y + 5}Q${x} ${y - 8} ${x - 24} ${y + 5}Z`, C.cr, 2.4); ln(s, `M${x - 12} ${y - 10}v8M${x + 2} ${y - 12}v8M${x + 16} ${y - 10}v8`, C.brown, 1.4); }
export function busch(s, x, y, k, col, seed) { const q = rng(seed); s.ell(x + 8 * k, y + 3, 19 * k, 6 * k, C.shade, { op: .28 }); for (const [dx, dy, r] of [[-11, -5, 10], [10, -5, 10], [0, -12, 12], [0, -3, 11]]) s.circ(x + dx * k, y + dy * k, r * k, C.leaf, { stroke: INK, sw: 2 }); for (let i = 0; i < 12; i++) { const a = q() * 6.28, d = q(); s.circ(x + Math.cos(a) * d * 17 * k, y - 8 * k + Math.sin(a) * d * 11 * k, rr(q, 2, 3.4) * k, col, {}); } }
export function ranke(s, x, y, len, seed) { const q = rng(seed); ln(s, `M${x} ${y}q${f1(rr(q, -8, 8))} ${f1(len / 2)} ${f1(rr(q, -4, 4))} ${len}`, C.grassD, 2.6); for (let i = 1; i < len / 6; i++) s.ell(x + rr(q, -5, 5), y + i * 6, 3.6, 2.4, i % 2 ? C.grass : C.leafL, { stroke: INK, sw: 1 }); }
export function ruine(s, x, y, w, h, seed) { // verlassenes Haus des Quellenvolks
  const l = x - w / 2, r = x + w / 2, t = y - h;
  s.ell(x + w * .22, y + 1, w * .66, 7, C.shade, { op: .28 });
  s.path(`M${l} ${y}V${t + 3}L${l + w * .3} ${t}L${l + w * .45} ${t + 9}L${l + w * .6} ${t + 4}L${r} ${t + 14}V${y}Z`, C.crD, { stroke: INK, sw: 2.6 });
  s.path(`M${l - 3} ${t - 3}L${l + w * .3} ${t - 6}V${t + 1}L${l - 3} ${t + 4}Z`, '#b9785c', { stroke: INK, sw: 2 });
  s.path(`M${l + 6} ${y}V${y - h * .46}Q${l + 11} ${y - h * .66} ${l + 16} ${y - h * .46}V${y}Z`, C.qX, { stroke: INK, sw: 2 });
  s.path(`M${r - 13} ${y - h * .5}h8v9h-8Z`, C.qX, { stroke: INK, sw: 1.6 });
  ranke(s, l + 4, t + 2, h * .7, seed); ranke(s, r - 9, t + 12, h * .5, seed + 1);
  for (const [dx, k] of [[w * .5 + 6, 1], [w * .5 + 15, .7]]) s.path(`M${x + dx - 7 * k} ${y + 1}l${3 * k} ${-8 * k}l${8 * k} ${k}l${3 * k} ${7 * k}Z`, C.crD, { stroke: INK, sw: 1.8 });
}
// Nachtton fuer Figuren und Bauten; Lichtquellen bleiben
const LICHT = new Set([C.ember, C.emberL, C.emberC, C.sun, '#fff0b0', '#fff3c0', C.saff, INK].map((c) => c.toLowerCase()));
export const nacht = (svg, k = [.64, .66, .86], add = [6, 10, 26]) => svg.replace(/#[0-9a-fA-F]{6}\b/g, (h) => { if (LICHT.has(h.toLowerCase())) return h; const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); return '#' + v.map((c, i) => Math.max(0, Math.min(255, Math.round(c * k[i] + add[i]))).toString(16).padStart(2, '0')).join(''); });
// Rueckzug waehrend der Welle: Menschen, Falter, Blueten, Himmelslaternen
export const rueckzug = (A) => { for (const a of A) if (/^(n-)?(steht|sitzt|jubelt|fackel)-|^(n-)?(traegerin|traeger|pilger|hirte|deuterin|kind|toepfer|weberin)$|^falter|^bluete|^himmels|^gluehwurm/.test(a.fig)) a.hide = true; return A; };
