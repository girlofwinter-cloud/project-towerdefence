// Belebte Teile: eine Liste "Akteure" und eine Funktion pose(a, t). Szene, Vorschau, Flaeche und Spiel nutzen dieselben Werte.
import { rng, rr } from './lib.mjs';
export const A = [];
const add = (fig, x, y, art = 'still', o = {}) => A.push({ fig, x, y, art, ...o });
const Q = rng(2024);
const ph = () => Math.round(Q() * 628) / 100;
const per = (a, b) => Math.round(rr(Q, a, b) * 100) / 100;
const mensch = (fig, x, y, o = {}) => add(fig, x, y, 'atmen', { p: per(2.6, 3.8), ph: ph(), amp: .05, ...o });
const F = ['wein', 'terra', 'tuerkis'];
// Zuschauer auf der Galerie hinter den fuenf steinernen (oberer Rand)
[112, 190, 206, 266, 334, 352, 372, 578, 596, 618, 692, 712, 778, 796].forEach((x, i) => {
  const c = F[(i * 2 + 1) % 3];
  if (i % 4 === 1) add('jubelt-' + c, x, 49, 'huepfen', { p: per(2.4, 3.4), ph: ph(), amp: 5 }); else mensch('sitzt-' + c, x, 49);
});
// auf den Seitenraengen (nur in breiten Fenstern)
[[-112, 300], [-126, 372], [-162, 420], [-158, 476], [-214, 500], [1014, 302], [1030, 372], [1066, 424], [1060, 478], [1116, 500]].forEach(([x, y], i) => (i % 3 ? mensch('sitzt-' + F[i % 3], x, y) : add('jubelt-' + F[i % 3], x, y, 'huepfen', { p: 3, ph: ph(), amp: 4 })));
[[140, 8], [246, 6], [318, 10], [588, 10], [682, 6], [762, 8]].forEach(([x, y], i) => add(['wimpel-terra', 'wimpel-wein', 'wimpel-tuerkis'][i % 3], x, y, 'wehen', { p: 2.2, ph: ph() }));
// Meer und Himmel
[[34, 24, 40], [262, 29, 26], [624, 26, 34], [806, 30, 22], [-200, 26, 30], [1070, 24, 30]].forEach(([x, y, amp], i) => add('boot', x, y, 'treiben', { p: 26 + i * 3, ph: ph(), amp, s: .7 }));
[[80, 8], [430, 2], [690, 16], [980, 10]].forEach(([x, y], i) => add('moewe', x, y, 'kreisen', { p: 13 + i * 2, ph: ph(), rx: 46, ry: 7, luft: true }));
// Bewohner auf den Hindernissen
mensch('deuterin', 449, 206, { p: 4.2 });
mensch('steht-tuerkis', 372, 205);
for (let i = 0; i < 4; i++) add('rauch-warm', 410, 134, 'steigen', { p: 5, ph: i / 4, h: 62, drift: 14, al: .75 });
mensch('pilger', 247, 210);
mensch('kind', 216, 209, { amp: .09, p: 1.8 });
mensch('steht-wein', 537, 247); mensch('steht-terra', 604, 248);
add('ziege-frisst', 265, 289, 'nicken', { p: 4.5, ph: ph(), amp: 8 });
add('zicklein', 320, 289, 'huepfen', { p: 2.6, ph: ph(), amp: 7 });
add('vogel', 312, 244, 'aufflug', { p: 11, ph: .05 });
add('katze-schwanz', 280, 336, 'wiegen', { p: 3, ph: 0, amp: 16 }); add('katze', 272, 337, 'atmen', { p: 3.4, ph: 1, amp: .06 });
add('vogel', 549, 188, 'aufflug', { p: 9, ph: .4 });
mensch('steht-wein', 661, 256, { s: .95 }); for (let i = 0; i < 3; i++) add('rauch-warm', 634, 232, 'steigen', { p: 4.5, ph: i / 3, h: 44, drift: 10, al: .6, s: .7 });
add('vogel', 565, 345, 'aufflug', { p: 13, ph: .2 });
add('vogel', 309, 99, 'aufflug', { p: 10, ph: .55 });
add('laterne', 322, 108, 'wiegen', { p: 3.6, ph: 2, amp: 7 }); add('laterne', 682, 140, 'wiegen', { p: 4, ph: 4, amp: 7 });
mensch('pilger', 139, 208, { s: .95 });                                        // bringt den Honigkuchen
// Haus der Toepfer (5..6, 10..11)
mensch('toepfer', 258, 530); add('herdfeuer', 306, 527, 'flackern', { p: .7, ph: 0 });
for (let i = 0; i < 3; i++) add('rauch-warm', 317, 478, 'steigen', { p: 6, ph: i / 3, h: 54, drift: 16, al: .7, s: .8 });
add('kind', 328, 530, 'huepfen', { p: 1.6, ph: 0, amp: 5 });
[['tuch-wein', 312], ['tuch-saffran', 327]].forEach(([n, x], i) => add(n, x, 483, 'wiegen', { p: 2.8, ph: i * 1.4, amp: 9 }));
add('laterne', 624, 462, 'wiegen', { p: 3.8, ph: 1, amp: 6 });
// Doerfer im Rand: links Haeuser am Bach, Weberin, Waesche, Ziegen
mensch('weberin', -76, 474, { amp: .03 });
mensch('steht-terra', -54, 589); add('tuch-tuerkis', -46, 532, 'wiegen', { p: 3, ph: .4, amp: 8 }); add('tuch-wein', -30, 534, 'wiegen', { p: 3, ph: 1.6, amp: 8 }); add('tuch-saffran', -14, 532, 'wiegen', { p: 3.2, ph: 2.6, amp: 8 });
add('ziege', 30, 362, 'nicken', { p: 6, ph: 2, amp: -6 }); add('ziege-frisst', 34, 420, 'nicken', { p: 5, ph: 0, amp: 8 }); mensch('hirte', 31, 449);
add('kind', 30, 562, 'huepfen', { p: 1.9, ph: 1, amp: 6 });
for (let i = 0; i < 3; i++) add('rauch-warm', -56, 348, 'steigen', { p: 7, ph: i / 3, h: 56, drift: 18, al: .65, s: .8 });
// rechts: Markt
mensch('steht-wein', 888, 449); mensch('steht-tuerkis', 946, 455, { s: .95 }); mensch('steht-terra', 944, 567); mensch('pilger', 884, 572, { sx: -1 }); mensch('kind', 872, 540, { amp: .09, p: 1.7 });
add('katze', 966, 598, 'atmen', { p: 3, ph: 2, amp: .06 }); add('ziege', 958, 308, 'nicken', { p: 6.5, ph: 1, amp: -7 }); add('zicklein', 928, 322, 'huepfen', { p: 3.1, ph: 0, amp: 6 });
for (let i = 0; i < 3; i++) add('rauch-warm', 972, 344, 'steigen', { p: 6.5, ph: i / 3, h: 50, drift: 14, al: .6, s: .7 });
mensch('steht-wein', -196, 424); mensch('traeger', -150, 606); mensch('steht-terra', 1096, 412); mensch('weberin', 1022, 606, { amp: .03 });
// Gaenge der Wassertraegerinnen (nie auf dem Gegnerweg)
const gang = (fig, pts, v, ph0) => add(fig, 0, 0, 'gehen', { pts, v, ph: ph0 });
[0, .27, .5, .74].forEach((p, i) => gang(i % 2 ? 'pilger' : 'traegerin', [[-70, 642], [180, 648], [420, 640], [640, 646], [860, 638], [975, 622]], 13, p));
gang('traeger', [[12, 596], [36, 522], [24, 478]], 11, .1); gang('traegerin', [[858, 624], [854, 572], [862, 530]], 10, .6);
// Wasser
export const BACH_L = [[22, 322], [2, 356], [-12, 396], [8, 440], [14, 478], [-6, 516], [-22, 556], [-14, 592]];
export const BACH_R = [[884, 322], [900, 356], [914, 386], [898, 414], [862, 446], [876, 492]];
for (const [pts, n] of [[BACH_L, 9], [BACH_R, 5]]) for (let i = 0; i < n; i++) add('wasserstrich', 0, 0, 'fliessen', { pts, v: 20, ph: i / n });
[[-8, 610], [-30, 602], [10, 616], [4, 380], [-4, 530], [902, 374], [890, 500], [20, 462]].forEach(([x, y]) => add('wasserfunkel', x, y, 'glitzern', { p: 2.4, ph: ph(), s: .8 }));
add('seerosenring', -20, 614, 'ring', { p: 3, ph: 0 }); add('seerosenring', 886, 504, 'ring', { p: 2.6, ph: .5 });
add('fisch', -16, 614, 'kreisen', { p: 9, ph: 0, rx: 22, ry: 6, dreh: true, s: .8 });
// Falter, Blueten im Wind, Vogelschwarm
[[136, 290, 'gelb'], [182, 470, 'pink'], [330, 455, 'blau'], [628, 300, 'pink'], [700, 462, 'gelb'], [560, 500, 'blau'], [796, 560, 'gelb'], [40, 620, 'pink'], [150, 560, 'gelb']].forEach(([x, y, c], i) => add('falter-' + c, x, y, 'flattern', { p: 7 + (i % 4), ph: ph(), rx: 24, ry: 12, s: .85 }));
for (let i = 0; i < 8; i++) add('bluetenblatt', -60 + i * 8, 260 + i * 40, 'wehtfort', { p: 14, ph: i / 8, dx: 190, dy: 60, s: .8 });
for (let i = 0; i < 6; i++) add('vogel-flug', 0, 0, 'schwarm', { p: 19, i, luft: true });

// Runde 4: ein Drittel weniger, Horizont ruhig; hide = zieht sich waehrend einer Welle zurueck
{
  const zaehler = {};
  const weg = (a) => {
    const n = (zaehler[a.fig.replace(/-(wein|terra|tuerkis|gelb|pink|blau|saffran)$/, '')] = (zaehler[a.fig.replace(/-(wein|terra|tuerkis|gelb|pink|blau|saffran)$/, '')] ?? -1) + 1);
    if (a.y > 0 && a.y < 60 && a.art !== 'kreisen') return true;          // Galerie, Boote, Fahnen am Horizont
    if (a.fig === 'moewe') return n % 2 === 1;
    if (a.fig.startsWith('falter') || a.fig === 'bluetenblatt') return a.x % 3 !== 0 && !(a.x > 700 && a.y < 320);
    if (a.fig.startsWith('wimpel')) return true;
    if (/^(sitzt|jubelt)-/.test(a.fig)) return n % 2 === 1;
    if (a.art === 'gehen') return a.ph > .2 && a.fig !== 'traeger';
    if (a.fig === 'wasserfunkel') return n % 2 === 1;
    if (a.art === 'schwarm') return a.i > 3;
    return false;
  };
  for (let k = A.length - 1; k >= 0; k--) if (weg(A[k])) A.splice(k, 1);
  const MENSCH = /^(steht|sitzt|jubelt)-|^(traegerin|traeger|pilger|hirte|deuterin|kind|toepfer|weberin)$/;
  for (const a of A) if (MENSCH.test(a.fig) || a.art === 'schwarm' || a.fig.startsWith('falter') || a.fig === 'bluetenblatt') a.hide = true;
}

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
