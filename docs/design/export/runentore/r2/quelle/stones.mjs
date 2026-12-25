// Die sieben Steine des Runenhains, Pfade aus assets/welten/alte-welt/orte/runenhain.svg (Fusspunkt = untere Spitze).
import fs from 'fs';
import { C, S, f, poly, num, rng, rr } from './lib.mjs';
const src = fs.readFileSync('/private/tmp/claude-501/s/470520097575/scratchpad/wt/assets/welten/alte-welt/orte/runenhain.svg', 'utf8').replace(/<g [^>]*data-fx[^>]*>.*?<\/g>/gs, '');
const els = [...src.matchAll(/<(path|ellipse)\b[^>]*>/g)].map((m) => m[0]);
const d = (e) => e.match(/ d="([^"]*)"/)[1];
export const RAW = [];
els.forEach((e, i) => { if (e.includes('fill="#567378" stroke="#2b1a10"')) { const dot = els[i + 4]; const n = (k) => +dot.match(new RegExp(` ${k}="([^"]*)"`))[1]; RAW.push({ body: d(e), light: d(els[i + 1]), gold: d(els[i + 2]), rune: d(els[i + 3]), dot: [n('cx'), n('cy'), n('rx')] }); } });
if (RAW.length !== 7) throw new Error('Steine: ' + RAW.length);
export function geom(i, sx, sy, rot = 0, spitz = 0) {
  const raw = RAW[i], v = [...raw.body.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [+m[1], +m[2]]);
  const xc = v[6][0], yb = v[6][1], c = Math.cos(rot), s = Math.sin(rot);
  const hoch = (yb - Math.min(...v.map((p) => p[1]))) * sy;
  const T = (x, y) => { const b = (y - yb) * sy, a = (x - xc) * sx * (1 - spitz * Math.max(0, Math.min(1, (-b / hoch - .35) / .65))); return [a * c - b * s, a * s + b * c]; };
  const V = v.map(([x, y]) => T(x, y));
  const M = V.reduce((m, p) => [m[0] + p[0] / 7, m[1] + p[1] / 7], [0, 0]);
  return { V, M, T, tr: (p) => num(p, T), raw, sx, sy, h: -Math.min(...V.map((p) => p[1])), w: Math.max(...V.map((p) => p[0])) - Math.min(...V.map((p) => p[0])) };
}
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
// Stein in S zeichnen, Ursprung (ox,oy) = Spitze. runes: 'hell' | 'matt' | 'keine'
export function stein(s, g, ox, oy, { runes = 'hell', sw = 2.6, moos = false, risse = true, dim = 1, schein = true } = {}) {
  const P = (p) => [p[0] + ox, p[1] + oy], V = g.V.map(P), M = P(g.M);
  const tr = (path) => num(path, (x, y) => P(g.T(x, y)));
  s.p(poly(V), C.pet, sw * 1.25);
  s.p(poly([V[3], V[4], V[5], V[6], lerp(V[6], M, .2), lerp(V[5], M, .26), lerp(V[4], M, .26), lerp(V[3], M, .2)]), C.petD);
  s.p(tr(g.raw.light), C.petL);
  s.p(poly([V[1], V[2], V[3], V[4], lerp(V[4], M, .22), lerp(V[3], M, .12), lerp(V[2], M, .12), lerp(V[1], M, .22)]), C.petLL, 0, { op: .42 });
  s.l(poly([lerp(V[0], M, .26), lerp(V[1], M, .26), lerp(V[2], M, .22), lerp(V[3], M, .22), lerp(V[4], M, .26), lerp(V[5], M, .26), lerp(V[6], M, .2)]), C.petL, sw * .5, { op: .6 });
  if (risse) {
    const a = lerp(V[5], V[4], .35); s.l(poly([a, lerp(a, M, .22), [lerp(a, M, .3)[0] - g.w * .03, lerp(a, M, .3)[1] + g.h * .07]], false), C.petDD, sw * .65);
    const b = lerp(V[0], V[1], .22); s.l(poly([b, [b[0] + g.w * .13, b[1] + g.h * .03], [b[0] + g.w * .17, b[1] + g.h * .1]], false), C.petDD, sw * .55);
    const r = rng(Math.round(g.h * 7)); for (let i = 0; i < 16; i++) { const t = r(), u = r() * .75; const q = lerp(M, lerp(V[i % 7], V[(i + 1) % 7], t), u); s.c(q[0], q[1], rr(r, .7, 1.7) * (g.h / 110), i % 3 ? C.petDD : C.petLL, 0, { op: .55 }); }
  }
  // Tuerkisschein der Scheibe auf der Unterseite
  if (schein) for (const [k, op] of [[.5, .16], [.32, .18], [.16, .24]]) s.p(poly([V[6], lerp(V[6], V[0], k * 2 > 1 ? 1 : k * 2), lerp(M, V[6], 1 - k), lerp(V[6], V[5], k * 2 > 1 ? 1 : k * 2)]), C.mint, 0, { op });
  if (schein) s.l(poly([V[0], V[6], V[5]], false), C.mint, sw * .9, { op: .85 });
  const gw = sw * Math.min(2.5, g.sx + g.sy) * .36;
  s.l(tr(g.raw.gold), C.petDD, gw * 1.9, { op: .8 }); s.l(tr(g.raw.gold), C.gold, gw);
  if (runes !== 'keine') rune(s, g, ox, oy, sw, runes === 'hell', dim);
  if (moos) { const r = rng(9); for (const [i, j, t] of [[2, 3, .2], [1, 2, .7], [3, 4, .5]]) { const q = lerp(V[i], V[j], t); const pts = [q]; s.p(`M${f(q[0] - g.w * .12)} ${f(q[1] + 2)}q${f(g.w * .04)} -8 ${f(g.w * .1)} -5q${f(g.w * .08)} -5 ${f(g.w * .14)} 3q-3 7 -7 3q-2 9 -6 4q-4 7 -7 1z`, C.bush, 1.4); s.c(q[0] - 3, q[1] - 1, 1.6, C.cypL); s.c(q[0] + 4, q[1] + 1, 1.2, C.cypL); } }
}
export function rune(s, g, ox, oy, sw, hell, dim = 1) {
  const tr = (path) => num(path, (x, y) => { const p = g.T(x, y); return [p[0] + ox, p[1] + oy]; });
  const rw = sw * Math.min(2.6, g.sx + g.sy) * .66, dot = g.T(g.raw.dot[0], g.raw.dot[1]);
  const M = [g.M[0] + ox, g.M[1] + oy];
  if (hell) { s.e(M[0], M[1], g.w * .34, g.h * .27, C.tuerk, 0, { op: .2 * dim }); s.e(M[0], M[1], g.w * .24, g.h * .19, C.rune, 0, { op: .12 * dim }); s.l(tr(g.raw.rune), C.tuerk, rw * 2.2, { op: .35 * dim }); }
  s.l(tr(g.raw.rune), C.petDD, rw * 1.55, { op: .75 });
  s.l(tr(g.raw.rune), hell ? C.rune : '#8fb3ab', rw);
  s.c(dot[0] + ox, dot[1] + oy, g.raw.dot[2] * g.sx * .95, hell ? C.runeHi : '#8fb3ab');
}
export function brocken(s, x, y, k, seed) { const r = rng(seed); const pts = []; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; pts.push([x + Math.cos(a) * 7 * k * rr(r, .7, 1.2), y + Math.sin(a) * 4.5 * k * rr(r, .7, 1.2)]); } s.p(poly(pts), C.pet, 1.6); s.p(poly([pts[3], pts[4], pts[5], [x, y - 1]]), C.petL); }

// Anordnung wie auf der Weltkarte: grosser Stein hinten Mitte, je zwei hohe, mittlere und kleine im Halbkreis.
export const STEINE = [
  { id: 'gross', src: 2, x: 450, y: 446, hover: 30, sx: 1.66, sy: 1.6, spitz: .46, sw: 3.8, phase: 0 },
  { id: 'n1', src: 1, x: 310, y: 210, hover: 14, sx: 1.0, sy: .77, sw: 2.6, phase: 1.1 },
  { id: 'n2', src: 3, x: 590, y: 210, hover: 14, sx: 1.0, sy: .77, sw: 2.6, phase: 2.3 },
  { id: 'w', src: 0, x: 230, y: 322, hover: 13, sx: 1.16, sy: .86, sw: 2.6, phase: 3.0 },
  { id: 'o', src: 4, x: 670, y: 322, hover: 13, sx: 1.3, sy: .96, sw: 2.6, phase: .6 },
  { id: 's1', src: 5, x: 310, y: 558, hover: 11, sx: 1.45, sy: 1.1, sw: 2.3, phase: 1.8 },
  { id: 's2', src: 6, x: 590, y: 558, hover: 11, sx: 1.45, sy: 1.1, sw: 2.3, phase: 4.0 },
];
// Ladereihenfolge (im Uhrzeigersinn um den Kreis)
export const RUNDE = ['n1', 'n2', 'o', 's2', 's1', 'w'];
export const geomOf = (st) => geom(st.src, st.sx, st.sy, 0, st.spitz || 0);
