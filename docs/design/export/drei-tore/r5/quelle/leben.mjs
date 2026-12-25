// Belebte Teile: eine Liste "Akteure" und eine Funktion pose(a, t). Szene, Vorschau, Flaeche und Spiel nutzen dieselben Werte.
import { rng, rr } from './lib.mjs';
export const A = [];
const add = (fig, x, y, art = 'still', o = {}) => A.push({ fig, x, y, art, ...o });
const Q = rng(2024);
const ph = () => Math.round(Q() * 628) / 100;
const per = (a, b) => Math.round(rr(Q, a, b) * 100) / 100;
const mensch = (fig, x, y, o = {}) => add(fig, x, y, 'atmen', { p: per(2.6, 3.8), ph: ph(), amp: .05, ...o });
const F = ['wein', 'terra', 'tuerkis'];
// Runde 5: wenige Gruppen mit Grund. (1) Zuschauer: Galerie oben und je vier auf den Seitenraengen
[112, 134, 190].forEach((x, i) => mensch('sitzt-' + F[i], x, 49));
[692, 712, 778].forEach((x, i) => mensch('sitzt-' + F[(i + 1) % 3], x, 49));
[[-108, 372], [-112, 402], [-108, 432], [-96, 458]].forEach(([x, y], i) => mensch('sitzt-' + F[i % 3], x, y));
[[1010, 372], [1014, 402], [1008, 432], [996, 458]].forEach(([x, y], i) => mensch('sitzt-' + F[(i + 2) % 3], x, y));
[[1016, 330], [-112, 330]].forEach(([x, y], i) => add(['wimpel-wein', 'wimpel-tuerkis'][i], x, y, 'wehen', { p: 2.4, ph: i * 2 }));
// Meer und Himmel
[[34, 24, 40], [806, 30, 22], [-200, 26, 30], [1070, 24, 30]].forEach(([x, y, amp], i) => add('boot', x, y, 'treiben', { p: 26 + i * 3, ph: ph(), amp, s: .7 }));
[[80, 8], [690, 16]].forEach(([x, y], i) => add('moewe', x, y, 'kreisen', { p: 13 + i * 2, ph: ph(), rx: 46, ry: 7, luft: true }));
// (2) An den Orten im Feld: Dreifuss, Opfergaben, Schatzhaus, Toepferhaus
mensch('deuterin', 449, 206, { p: 4.2 }); mensch('steht-tuerkis', 372, 206);
for (let i = 0; i < 4; i++) add('rauch-warm', 410, 134, 'steigen', { p: 5, ph: i / 4, h: 62, drift: 14, al: .75 });
mensch('pilger', 139, 208, { s: .95 });
mensch('steht-wein', 537, 247); mensch('steht-terra', 604, 248);
mensch('toepfer', 256, 530); add('kind', 328, 530, 'huepfen', { p: 1.6, ph: 0, amp: 5 });
add('herdfeuer', 306, 527, 'flackern', { p: .7, ph: 0 });
for (let i = 0; i < 3; i++) add('rauch-warm', 318, 484, 'steigen', { p: 6, ph: i / 3, h: 54, drift: 16, al: .7, s: .8 });
add('katze-schwanz', 280, 336, 'wiegen', { p: 3, ph: 0, amp: 16 }); add('katze', 272, 337, 'atmen', { p: 3.4, ph: 1, amp: .06 });
add('vogel', 549, 188, 'aufflug', { p: 9, ph: .4 }); add('vogel', 565, 345, 'aufflug', { p: 13, ph: .2 });
add('laterne', 322, 108, 'wiegen', { p: 3.6, ph: 2, amp: 7 }); add('laterne', 682, 140, 'wiegen', { p: 4, ph: 4, amp: 7 });
// (3) Links an der Quelle: waschen, schoepfen, Ziegen
mensch('steht-terra', -60, 546); mensch('weberin', -74, 494, { amp: .03 });
add('krug', -12, 548, 'still', { s: .9 }); mensch('steht-wein', 24, 530, { sx: -1 });
add('tuch-tuerkis', -66, 567, 'wiegen', { p: 3, ph: .4, amp: 8 }); add('tuch-wein', -52, 570, 'wiegen', { p: 3, ph: 1.6, amp: 8 }); add('tuch-saffran', -38, 567, 'wiegen', { p: 3.2, ph: 2.6, amp: 8 });
add('ziege-frisst', 30, 414, 'nicken', { p: 5, ph: 0, amp: 8 }); mensch('hirte', 27, 440);
for (let i = 0; i < 3; i++) add('rauch-warm', -66, 398, 'steigen', { p: 7, ph: i / 3, h: 56, drift: 18, al: .65, s: .8 });
// (4) Rechts der Opfermarkt: Verkaeuferin, Schlange der Pilger, Ofen
mensch('steht-wein', 880, 562); mensch('steht-tuerkis', 912, 578); mensch('pilger', 892, 594, { sx: -1 }); mensch('steht-terra', 872, 590);
mensch('kind', 942, 540, { amp: .09, p: 1.7 }); mensch('traeger', 884, 448);
add('katze', 952, 598, 'atmen', { p: 3, ph: 2, amp: .06 });
add('herdfeuer', 952, 572, 'flackern', { p: .7, ph: 1, s: .7 });
for (let i = 0; i < 3; i++) add('rauch-warm', 952, 540, 'steigen', { p: 6.5, ph: i / 3, h: 50, drift: 14, al: .6, s: .7 });
mensch('steht-terra', -268, 486); mensch('steht-tuerkis', 1164, 486);
// (5) Pilgergang: zwei kleine Zuege auf den Platten
const zug = (fig, v, ph0) => add(fig, 0, 0, 'gehen', { pts: [[-330, 646], [200, 648], [640, 645], [1230, 647]], v, ph: ph0 });
[['pilger', 0], ['traegerin', .018], ['kind', .033], ['traegerin', .5], ['traeger', .518]].forEach(([n, p]) => zug(n, 13, p));
// Wasser: fliesst vom Quellmund bis aus dem Bild
export const BACH_L = [[-14, 368], [-13, 380], [-4, 402], [0, 424], [-14, 456], [-12, 478], [-2, 508], [-4, 528], [10, 566], [8, 624], [15, 672]];
for (let i = 0; i < 6; i++) add('wasserstrich', 0, 0, 'fliessen', { pts: BACH_L, v: 20, ph: i / 6 });
[[-14, 362], [-44, 520], [2, 424], [10, 570]].forEach(([x, y]) => add('wasserfunkel', x, y, 'glitzern', { p: 2.4, ph: ph(), s: .7 }));
[[136, 290, 'gelb'], [628, 300, 'pink'], [330, 455, 'blau'], [796, 560, 'gelb'], [40, 620, 'pink']].forEach(([x, y, c], i) => add('falter-' + c, x, y, 'flattern', { p: 7 + (i % 4), ph: ph(), rx: 24, ry: 12, s: .85 }));
for (let i = 0; i < 4; i++) add('vogel-flug', 0, 0, 'schwarm', { p: 19, i, luft: true });
{ const MENSCH = /^(steht|sitzt|jubelt)-|^(traegerin|traeger|pilger|hirte|deuterin|kind|toepfer|weberin)$/;
  for (const a of A) if (MENSCH.test(a.fig) || a.art === 'schwarm' || a.fig.startsWith('falter')) a.hide = true; }

// ---------- pose: die ganze Bewegung in einer Funktion (Vorlage fuer das Spiel) ----------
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
for (const a of [...A]) if (a.art === 'aufflug') A.push({ fig: 'vogel-flug', x: a.x, y: a.y, art: 'aufflug-flug', p: a.p, ph: a.ph, s: .7, luft: true });
