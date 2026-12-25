// Gemeinsames Akteur-Modul aller drei Götterberg-Karten. Format wie drei-tore/r3/quelle/leben.mjs:
// { fig, x, y, art, p, ph, amp, ... } und pose(a, t, knockAge). Neu: a.hide (zieht sich während einer Welle zurück),
// a.schreck (Ersatzfigur beim Klopfen) und art 'klopf'.
import { rng, rr } from './lib.mjs';
import { TRACHT, TN } from './volk.mjs';
const TAU = Math.PI * 2, wrap = (v) => v - Math.floor(v), clamp = (v) => Math.max(0, Math.min(1, v));
const along = (pts, u) => { const l = [0]; for (let i = 1; i < pts.length; i++) l.push(l[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const d = u * l.at(-1); let i = 1; while (i < pts.length - 1 && l[i] < d) i++; const k = (d - l[i - 1]) / (l[i] - l[i - 1]); const a = pts[i - 1], b = pts[i]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, b[0] - a[0], b[1] - a[1], l.at(-1)]; };
export const SCHRECK_S = 1.1;
export function pose(a, t, knockAge = Infinity) {
  const q = { fig: a.fig, x: a.x, y: a.y, sx: a.sx ?? 1, sy: 1, s: a.s ?? 1, rot: 0, al: 1 };
  const w = a.p ? (TAU * t) / a.p + (a.ph ?? 0) : 0;
  switch (a.art) {
    case 'atmen': q.sy = 1 + a.amp * Math.sin(w); break;
    case 'huepfen': { const v = Math.max(0, Math.sin(w)); q.y -= a.amp * v * v; q.sy = 1 + .04 * Math.sin(w * 2); break; }
    case 'wiegen': q.rot = a.amp * Math.sin(w); break;
    case 'wehen': q.sx *= 1 + .16 * Math.sin(w); q.rot = 6 * Math.sin(w * .5 + 1) + (a.tilt ?? 0); break;
    case 'nicken': q.rot = -a.amp * Math.max(0, Math.sin(w)); break;
    case 'steigen': { const u = wrap(t / a.p + a.ph); q.y -= a.h * u; q.x += a.drift * u + 3 * Math.sin(u * 7); q.s *= .35 + .75 * u; q.al = a.al * (1 - u) * clamp(u * 6); break; }
    case 'flackern': q.sy = 1 + .14 * Math.sin(w) + .06 * Math.sin(w * 2.7); break;
    case 'gehen': { // pendel: hin und zurück, sonst Schleife mit Ein-/Ausblenden
      const len = along(a.pts, 0)[4]; const u = wrap(t * a.v / len / (a.pendel ? 2 : 1) + a.ph); const back = a.pendel && u > .5;
      const [x, y, dx] = along(a.pts, a.pendel ? (back ? 2 - 2 * u : 2 * u) : u); q.x = x; q.y = y - 1.6 * Math.abs(Math.sin(t * 6 + a.ph * 40)); q.sx = (back ? -dx : dx) < -2 ? -1 : 1; if (!a.pendel) q.al = clamp(Math.min(u, 1 - u) * 16); break; }
    case 'schwarm': { const v = wrap(t / a.p + (a.ph ?? 0)) / .34; if (v > 1) q.al = 0; else { q.x = a.x + 620 * v - a.i * 19; q.y = a.y - 30 * Math.sin(Math.PI * v) + (a.i % 3) * 11; q.sy = .35 + .65 * Math.abs(Math.sin(t * 11 + a.i)); q.al = clamp(Math.min(v, 1 - v) * 6); q.s = .7; } break; }
    case 'klopf': q.al = knockAge < SCHRECK_S ? 1 - (knockAge / SCHRECK_S) ** 2 : 0; q.y -= 4 * Math.min(1, knockAge / .2); break;
  }
  if (a.schreck && knockAge < SCHRECK_S) { q.fig = a.schreck; q.y -= (a.hops ?? 6) * Math.abs(Math.sin(Math.PI * knockAge / .45)) * (1 - knockAge / SCHRECK_S); }
  return q;
}
const BAND = { '#e8455c': 'korall', '#2790d4': 'himmel', '#eca81c': 'gold' };
export function liste(seed) {
  const A = [], Q = rng(seed);
  const ph = () => Math.round(Q() * 628) / 100, per = (a, b) => Math.round(rr(Q, a, b) * 100) / 100;
  const add = (fig, x, y, art = 'still', o = {}) => { const a = { fig, x, y, art, ...o }; A.push(a); return a; };
  const tracht = (fig) => TN.find((n) => fig.endsWith('-' + n)) ?? 'flieder';
  // Mensch: hide (Standard true), schal (Standard false, nur einzelne), huepf, schreck
  const M = (fig, x, y, o = {}) => {
    const { schal = false, huepf = false, schreck = false, hide = true, ...rest } = o;
    const k = rest.s ?? 1;
    const extra = schreck ? { schreck: fig.startsWith('kind') ? 'kind-schreck' : 'schreck-' + tracht(fig) } : {};
    if (schal) add('schal-' + BAND[TRACHT[tracht(fig)][2]], x + (rest.sx === -1 ? -3 : 3), y - 11 * k, 'wehen', { p: per(1.8, 2.5), ph: ph(), sx: rest.sx ?? 1, tilt: 8, s: k * .9, z: y - .1, hide });
    return add(fig, x, y, huepf ? 'huepfen' : 'atmen', { p: huepf ? per(2, 2.8) : per(2.8, 3.8), ph: ph(), amp: huepf ? 4 : .05, hide, ...extra, ...rest });
  };
  const ziege = (fig, x, y, o = {}) => add(fig, x, y, fig === 'zicklein' ? 'huepfen' : 'nicken', { p: per(4, 7), ph: ph(), amp: fig === 'zicklein' ? 6 : fig.includes('grast') ? 8 : -5, ...o });
  const rauch = (x, y, o = {}) => { for (let i = 0; i < 2; i++) add('rauch', x, y, 'steigen', { p: 6, ph: i / 2, h: 40, drift: 12, al: .7, z: y + 40, ...o }); };
  const herd = (x, y) => { add('herd', x, y); add('flamme', x, y - 15, 'flackern', { p: .6, ph: ph(), s: .6, z: y + .1 }); rauch(x, y - 26); };
  const gang = (fig, pts, v, ph0, o = {}) => add(fig, pts[0][0], pts[0][1], 'gehen', { pts, v, ph: ph0, hide: true, ...o });
  const SEILE = [];
  const leine = (p0, p1, sag, { art = 'fahne', abstand = 15, z } = {}) => {
    const mid = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + sag * 2];
    SEILE.push({ p0, mid, p1 });
    const n = Math.max(2, Math.floor(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / abstand));
    const cols = ['viol', 'gold', 'weiss', 'korall', 'himmel'];
    for (let i = 1; i < n; i++) { const u = i / n, x = (1 - u) ** 2 * p0[0] + 2 * u * (1 - u) * mid[0] + u * u * p1[0], y = (1 - u) ** 2 * p0[1] + 2 * u * (1 - u) * mid[1] + u * u * p1[1];
      const o = { p: per(2.2, 3.2), ph: Math.round((i * .7 + Math.abs(p0[0])) % 6.28 * 100) / 100, z: z ?? y + 8 };
      if (art === 'fahne') add('fahne-' + cols[i % 5], Math.round(x), Math.round(y), 'wiegen', { ...o, amp: 11 }); else add('laterne', Math.round(x), Math.round(y), 'wiegen', { ...o, amp: 6 }); }
  };
  const schwarm = (x, y, n = 4, p = 24) => { for (let i = 0; i < n; i++) add('vogel-flug', x, y, 'schwarm', { p, i, luft: true, z: 2000 }); };
  const fertig = () => A.sort((a, b) => (a.z ?? (a.pts ? a.pts[0][1] : a.y)) - (b.z ?? (b.pts ? b.pts[0][1] : b.y)));
  return { A, SEILE, add, M, ziege, rauch, herd, gang, leine, schwarm, ph, per, Q, fertig };
}
