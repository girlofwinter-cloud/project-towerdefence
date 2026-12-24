// Bewegte Teile: Steine, Wind auf der aktiven Haelfte, Nebel auf der ruhenden, Runenpfeile, Anemor, Windfuchs, Stimmung.
import { C, S, f, rr, rng, smooth, blob, poly, taper, sample, num, hauch, schwade, stern4 } from './lib.mjs';
import { HALF, band } from './weg.mjs';
import { STEINE, RUNDE, geomOf, stein, rune, brocken } from './stones.mjs';
import { tuft } from './obj.mjs';
import { schleier, FARBEN } from './schleier.mjs';
import { stimmung } from './licht.mjs';
export const FIG = {};
const HELL = /^(aura|rune|glanz|tau|leuchtpunkt|kranz|spirale|runenbild|stern|funkel|lichtstaub|bereit|pfeilrune|anemor|fuchs)/;
const fig = (name, fn) => { const s = new S(); fn(s); FIG[name] = HELL.test(name) ? s.toString() : stimmung(s.toString()); };
// ---- Steine (Ursprung = untere Spitze) ----
for (const st of STEINE) { const g = geomOf(st);
  fig(`stein-${st.id}`, (s) => { stein(s, g, 0, 0, { sw: st.sw, runes: st.id === 'gross' ? 'hell' : 'matt' });
    if (st.id === 'gross') { brocken(s, -30, -2, .95, 5); brocken(s, 33, 4, .7, 8); brocken(s, 8, 13, .45, 2); } else brocken(s, g.w * .34, 3, .55, st.src + 3); });
  if (st.id !== 'gross') fig(`rune-${st.id}`, (s) => rune(s, g, 0, 0, st.sw, true));
  fig(`aura-${st.id}`, (s) => { const big = st.id === 'gross'; for (const [k, op] of [[1.5, .09], [1.15, .14], [.85, .2]]) s.e(g.M[0], g.M[1], g.w * .62 * k, g.h * .58 * k, big ? C.rune : C.tuerk, 0, { op }); rune(s, g, 0, 0, st.sw * (big ? 1.15 : 1), true, 2); });
}
fig('blatt', (s) => { s.p('M-7 0Q-1 -6 8 -1Q1 5 -7 0Z', C.bushL, 1.4); s.l('M-6 0Q0 -1 6 -1', C.cypD, 1); });
fig('blatt-gold', (s) => { s.p('M-6 0Q0 -5 7 0Q0 4 -6 0Z', C.gold, 1.4); s.l('M-5 0H5', '#b98425', 1); });
fig('halm', (s) => { s.l('M-5 8Q-2 -2 11 -5M0 9Q4 0 16 0M-9 7Q-9 0 0 -6', C.cypD, 3.4); s.l('M-5 8Q-2 -2 11 -5M0 9Q4 0 16 0M-9 7Q-9 0 0 -6', C.cypL, 1.8); });
// Punkte entlang eines Wegstuecks
export function along(l, d) { let a = 0; for (let i = 1; i < l.length; i++) { const [x0, y0] = l[i - 1], [x1, y1] = l[i], L = Math.hypot(x1 - x0, y1 - y0); if (a + L >= d) { const t = (d - a) / (L || 1); return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI]; } a += L; } const [x, y] = l[l.length - 1]; return [x, y, 0]; }
export const laenge = (l) => l.reduce((a, p, i) => a + (i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
export const ABSTAND = 160, SCHLEIER = { len: 140, breite: 14 };
export const WIND = {};
for (const k of ['a', 'b']) {
  const fahnen = [], rand = []; const r = rng(k === 'a' ? 3 : 4);
  HALF[k].forEach((l, li) => { const L = laenge(l); const n = Math.max(1, Math.round((L - 40) / ABSTAND)); for (let i = 0; i < n; i++) fahnen.push([li, Math.round(150 + i * (L - 175) / Math.max(1, n - .4))]);
    for (let d = 45; d < L - 20; d += 62) { const [x, y, a] = along(l, d), side = r() < .5 ? -1 : 1; rand.push([f(x - Math.sin(a * Math.PI / 180) * 24 * side), f(y + Math.cos(a * Math.PI / 180) * 24 * side), Math.round(a), r() < .62 ? 'halm' : r() < .6 ? 'blatt' : 'blatt-gold']); } });
  WIND[k] = { fahnen, rand };
}
// Standbild/Figur aus den Schleier-Formen
export function malSchleier(haelfte, d, { len = SCHLEIER.len, breite = SCHLEIER.breite, art = 'aktiv', phase = d * .05, rueck = false } = {}) {
  const P = rueck ? [...haelfte].reverse() : haelfte; const Lg = []; let a = 0; P.forEach((p, i) => { if (i) a += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]); Lg.push(a); });
  const g = schleier(P, Lg, d, len, breite, phase), F = FARBEN[art], s = new S();
  for (const [k, op] of [[1.45, .6], [.95, 1], [.5, 1.4]]) s.c(g.kopf[0], g.kopf[1], breite * k, F.kopf[0], 0, { op: F.kopf[1] * op });
  for (const e of ['aussen', 'mitte', 'kern']) s.p(g[e], F[e][0], 0, { op: F[e][1] });
  s.l(g.f1, F.faden[0], 1.3, { op: F.faden[1] }); s.l(g.f2, F.faden[0], 1, { op: F.faden[1] * .7 });
  for (const [x, y, r] of g.staub) s.c(x, y, r, F.staub[0], 0, { op: F.staub[1] });
  return s.toString();
}
const gekappt = (l, a, b) => { const L = laenge(l); const out = []; for (let d = a; d <= L - b; d += 14) out.push(along(l, d).slice(0, 2)); return out; };
for (const k of ['a', 'b']) {
  fig(`glanz-${k}`, (s) => HALF[k].forEach((l) => { const p = gekappt(l, 4, 4); const d = 'M' + p.map((q) => `${f(q[0])} ${f(q[1])}`).join('L'); s.l(d, C.mint, 52, { op: .09 }); s.l(d, C.mint, 40, { op: .13 }); s.l(d, '#fff0c8', 28, { op: .2 }); s.l(d, '#fffbe6', 14, { op: .2 }); }));
  // ruhende Haelfte: dunkler, kuehler Erdweg (Platten bleiben sichtbar), darueber lueckenhafte Schwaden bis auf die Wiese
  fig(`ruht-${k}`, (s) => HALF[k].forEach((l, li) => { const p = gekappt(l, 24, 24); const d = 'M' + p.map((q) => `${f(q[0])} ${f(q[1])}`).join('L');
    for (const [w, op] of [[40, .12], [34, .15], [24, .12]]) s.l(d, '#0e1a2c', w, { op });
    const r = rng(li + (k === 'a' ? 20 : 30)), L = laenge(l); for (let dd = 50 + rr(r, 0, 30); dd < L - 30; dd += rr(r, 92, 140)) { const [x, y, a] = along(l, dd), w = a * Math.PI / 180, nx = -Math.sin(w), ny = Math.cos(w), seite = r() < .5 ? -1 : 1, tx = Math.cos(w), ty = Math.sin(w);
      schwade(s, [[x - tx * 42 + nx * 30 * seite, y - ty * 42 + ny * 30 * seite], [x - tx * 8, y - ty * 8], [x + tx * 40 - nx * 22 * seite, y + ty * 40 - ny * 22 * seite]], rr(r, 20, 28), '#d9ece6', rr(r, .2, .3), Math.round(dd) + li, .62); } }));
}
// ---- Runenpfeil im Boden: alte Steinplatte, eingelegtes Zeichen; zeigt nach +x ----
fig('pfeilplatte', (s) => { s.p('M-20 -13Q-6 -21 13 -17L22 -5Q25 6 15 15Q0 21 -15 17L-23 4Z', C.petDD, 0, { op: .9 }); s.p('M-19 -15Q-5 -22 13 -19L21 -7Q23 4 14 13Q-1 19 -15 15L-22 2Z', C.pet, 2.8); s.l('M-15 -12Q-4 -18 11 -15', C.petL, 2.4); s.l('M-11 14l3 -6l-4 -3', C.petDD, 1.6); });
fig('pfeilrune', (s) => { s.e(1, -2, 24, 19, C.tuerk, 0, { op: .24 }); const d = 'M-12 -2H9M1 -11L12 -2L1 7M-12 -8L-7 -2L-12 4'; s.l(d, C.tuerk, 9, { op: .45 }); s.l(d, C.petDD, 6.2); s.l(d, C.rune, 4); });
// ---- Scheibe: bereit / Stoss ----
fig('bereit-ring', (s) => { for (const [w, op] of [[30, .2], [17, .42], [7, .95], [2.6, 1]]) s.e(0, 0, 246, 192, null, 0, { stroke: w < 5 ? '#ffffff' : w < 10 ? C.rune : C.mint, sw: w, op }); });
fig('stern', (s) => { s.c(0, 0, 25, C.rune, 0, { op: .25 }); s.p('M0 -26Q4 -5 34 0Q4 5 0 26Q-4 5 -34 0Q-4 -5 0 -26Z', C.runeHi, 1.6, { stroke: C.gold }); });
fig('funkel', (s) => s.p('M0 -7Q1 -1 7 0Q1 1 0 7Q-1 1 -7 0Q-1 -1 0 -7Z', C.runeHi, 1, { stroke: C.tuerk }));
fig('lichtstaub', (s) => { s.c(0, 0, 6, C.tuerk, 0, { op: .3 }); s.c(0, 0, 2.6, C.rune); });
fig('rauch', (s) => { s.p('M-2 0C-14 -10 2 -16 -4 -26C-10 -36 6 -42 2 -52C14 -44 4 -36 8 -26C13 -15 1 -11 6 0Z', '#eef4e8', 0, { op: .5 }); });
fig('nebelbank', (s) => schwade(s, [[-120, 4], [-50, -9], [30, 6], [120, -3]], 46, '#eaf6e6', .34, 7, .34));
fig('schwade-tief', (s) => schwade(s, [[-96, 8], [-40, -8], [24, 8], [92, -6]], 34, '#d4efe6', .36, 11, .4));
fig('schwade-fuss', (s) => { hauch(s, 0, 4, 52, 15, '#cdf3e6', .34, 7); hauch(s, -30, 0, 30, 11, '#e6f8ee', .3); hauch(s, 30, 8, 34, 11, '#e6f8ee', .3); });
// Glitzer: Vierstrahl-Funken, Tau, Leuchtpunkte, Runenstaub
fig('glanz-gross', (s) => { s.c(0, 0, 9, C.mint, 0, { op: .2 }); s.c(0, 0, 4.5, C.mint, 0, { op: .3 }); s.p(stern4(0, 0, 9), '#ffffff'); });
fig('glanz-gold', (s) => { s.c(0, 0, 6, C.rune, 0, { op: .26 }); s.p(stern4(0, 0, 6.5), C.rune); s.c(0, 0, 1.4, '#ffffff'); });
fig('tau', (s) => { s.p(stern4(0, 0, 4), '#f4fffa'); });
fig('leuchtpunkt', (s) => { s.c(0, 0, 8, C.rune, 0, { op: .13 }); s.c(0, 0, 4.2, '#d8ffd8', 0, { op: .3 }); s.c(0, 0, 1.8, '#fffde0'); });
// Staubkranz um den grossen Stein (Ursprung = Bahnmitte), hinten und vorn getrennt
const kranz = (s, von, bis, seed) => { const r = rng(seed); for (const [rx, ry, n] of [[76, 24, 17], [62, 19, 9]]) for (let i = 0; i < n; i++) { const a = von + (bis - von) * (i + r() * .7) / n, x = Math.cos(a) * rx, y = Math.sin(a) * ry + Math.cos(a) * 7; s.l(`M${f(Math.cos(a - .22) * rx)} ${f(Math.sin(a - .22) * ry + Math.cos(a - .22) * 7)}Q${f(Math.cos(a - .1) * rx * 1.02)} ${f(Math.sin(a - .1) * ry * 1.04 + Math.cos(a - .1) * 7)} ${f(x)} ${f(y)}`, C.mint, 1.6, { op: .55 }); if (i % 4 === 0) s.p(stern4(x, y, rr(r, 4, 6.5)), i % 8 ? C.rune : '#ffffff'); else s.c(x, y, rr(r, 1.1, 2.3), i % 3 ? '#f2fffa' : C.rune); } };
fig('kranz-hinten', (s) => kranz(s, 3.3, 6.1, 3));
fig('kranz-vorn', (s) => kranz(s, .15, 3.0, 4));
// Drehen: Staubspirale und das ganze Runenbild auf der Scheibe
fig('spirale', (s) => { const r = rng(12); for (let arm = 0; arm < 3; arm++) { const pts = []; for (let i = 0; i <= 22; i++) { const t = i / 22, a = arm * 2.094 + t * 4.4, R = 36 + t * 190; pts.push([Math.cos(a) * R, Math.sin(a) * R * .72]); } s.p(taper(pts.filter((_, i) => i % 3 === 0), 6, 6, 1), C.mint, 0, { op: .34 }); s.p(taper(pts.filter((_, i) => i % 3 === 0), 2, 2, 1), '#ffffff', 0, { op: .8 }); pts.forEach(([x, y], i) => { if (i % 2) { const dx = rr(r, -12, 12), dy = rr(r, -10, 10); if (i % 6 === 1) s.p(stern4(x + dx, y + dy, rr(r, 4, 8)), C.rune); else s.c(x + dx, y + dy, rr(r, 1.2, 2.8), '#f2fffa'); } }); } });
fig('runenbild', (s) => { const ring = (rx, ry, w) => { s.e(0, 0, rx, ry, null, 0, { stroke: C.tuerk, sw: w * 3.4, op: .28 }); s.e(0, 0, rx, ry, null, 0, { stroke: C.rune, sw: w }); };
  ring(208, 160, 2.6); ring(150, 114, 2); ring(78, 58, 1.6);
  const P6 = [[-140, -170], [140, -170], [220, -54], [140, 178], [-140, 178], [-220, -54]].map(([x, y]) => [x * .9, y * .9]);
  for (const [a, b] of [[0, 2], [2, 4], [4, 0], [1, 3], [3, 5], [5, 1]]) { const d = `M${f(P6[a][0])} ${f(P6[a][1])}L${f(P6[b][0])} ${f(P6[b][1])}`; s.l(d, C.tuerk, 6, { op: .26 }); s.l(d, '#eafff6', 1.6, { op: .85 }); }
  const G = ['M-7 -6L0 -10L9 -4L-3 4L7 9', 'M-7 3Q-3 -12 9 -4L3 0L9 7', 'M-7 -7L6 -7L-4 1L7 1L3 9'];
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832 + .2, x = Math.cos(a) * 180, y = Math.sin(a) * 138, d = num(G[i % 3], (u, v) => [x + u, y + v]); s.l(d, C.tuerk, 8, { op: .35 }); s.l(d, C.rune, 2.8); } });
// Windstoss beim Drehen: breite Fahne
// ---- Anemor: ein Gott aus Wind, halb durchscheinend. Kontur nur an Gesicht und Hand; Zuege nach dem Portraet. Ursprung = Gesicht ----
const anemor = (s, pustet) => {
  const L = '#2c5258', haut = '#f4e6cf', schatten = '#d2b79c', haar = '#a9805e', haarL = '#e8d3ae', salbei = '#a9d3b4', salbeiD = '#6fae9c', mist = '#e2f7ee', gold = '#f2c14e';
  const b = (pts, w, col, op, ex = .8) => s.p(taper(pts, w, w, ex), col, 0, { op });
  // Schein
  hauch(s, -20, 20, 190, 130, '#64dcd0', .2, 8); hauch(s, -6, -6, 92, 78, '#d8fff0', .22, 7);
  // Unterkoerper: Wirbel aus Nebel und Staub
  b([[20, 120], [-6, 178], [-70, 214], [-150, 198], [-196, 236], [-262, 228]], 40, mist, .2);
  b([[-2, 112], [-44, 168], [-108, 176], [-148, 142], [-204, 150], [-250, 120]], 25, salbei, .3);
  b([[30, 130], [24, 190], [-26, 236], [-96, 244], [-140, 280]], 20, mist, .3);
  b([[-30, 130], [-80, 150], [-120, 126], [-138, 96], [-176, 84], [-214, 52]], 12, salbei, .34);
  // Gewand: weiche, durchscheinende Bahnen ohne Kontur
  s.p('M-70 66C-44 44 -12 46 8 56C38 50 70 62 82 90C88 116 74 138 54 148C62 170 46 196 14 206C30 184 16 172 -4 182C-30 196 -62 216 -108 204C-82 190 -80 176 -92 168C-116 182 -150 172 -164 154C-128 158 -112 140 -114 122C-110 98 -92 78 -70 66Z', mist, 0, { op: .42 });
  s.p('M-70 66C-40 56 -18 72 0 96C22 124 52 128 80 104C78 132 60 146 40 150C46 166 32 184 10 192C16 172 0 166 -16 176C-42 192 -68 202 -96 196C-74 184 -70 170 -82 160C-104 170 -134 166 -150 152C-120 150 -106 136 -108 120C-104 96 -90 78 -70 66Z', salbei, 0, { op: .5 });
  b([[-66, 72], [-30, 82], [-6, 112], [28, 130], [72, 112]], 6.5, salbeiD, .6); b([[-86, 96], [-54, 114], [-40, 146], [-64, 180], [-112, 194]], 8, salbeiD, .42); b([[-10, 108], [0, 142], [-24, 170], [-60, 176]], 5, mist, .7);
  s.l('M-68 66C-40 58 -20 74 -2 97C20 122 50 126 76 108', gold, 2.6, { op: .85 });
  // Brosche mit Dreiwirbel
  s.c(-44, 58, 17, gold, 0, { op: .25 }); s.c(-44, 58, 11, gold, 0, { op: .9 }); s.l('M-44 58q6 -5 5 3q-5 8 -10 1M-44 58q-7 0 -3 -7q9 -4 10 3M-44 58q0 8 -8 4q-4 -9 3 -10', '#8a5e14', 1.5);
  // Schulter und Arm, die Hand oeffnet sich und entlaesst den Wind
  const arm = pustet ? 'M36 66C62 76 82 72 100 54C108 46 116 38 126 34' : 'M36 66C58 86 90 90 112 70C122 60 128 50 132 40';
  s.l(arm, haut, 19, { op: .7 }); s.l(arm, haut, 11, { op: .8 });
  const hx = pustet ? 122 : 128, hy = pustet ? 36 : 42;
  s.p(`M${hx - 6} ${hy + 8}C${hx - 8} ${hy - 2} ${hx} ${hy - 9} ${hx + 8} ${hy - 12}L${hx + 24} ${hy - 22}C${hx + 29} ${hy - 23} ${hx + 29} ${hy - 18} ${hx + 26} ${hy - 16}L${hx + 17} ${hy - 9}L${hx + 33} ${hy - 13}C${hx + 38} ${hy - 12} ${hx + 36} ${hy - 7} ${hx + 32} ${hy - 6}L${hx + 20} ${hy - 2}L${hx + 33} ${hy - 1}C${hx + 37} ${hy + 1} ${hx + 35} ${hy + 5} ${hx + 31} ${hy + 5}L${hx + 17} ${hy + 5}C${hx + 24} ${hy + 8} ${hx + 24} ${hy + 12} ${hx + 19} ${hy + 12}C${hx + 10} ${hy + 14} ${hx + 2} ${hy + 14} ${hx - 6} ${hy + 8}Z`, haut, 1.7, { stroke: L, op: .94 });
  s.l(pustet ? 'M97 47l8 11' : 'M108 64l11 8', gold, 6, { op: .9 });
  // Haar: kurze, wirre braune Locken (Portraet), deren Enden nach hinten in den Wind verwehen
  b([[-6, -44], [-44, -66], [-92, -50], [-136, -70], [-190, -54], [-232, -70]], 16, mist, .34);
  b([[-14, -40], [-46, -44], [-78, -24], [-120, -32], [-156, -12]], 11, haar, .5);
  b([[-20, -18], [-40, -2], [-68, -2], [-92, 14], [-128, 8]], 8, haar, .42);
  const locke = (x, y, r, dreh, col = haar, op = .95) => { s.c(x, y, r, col, 0, { op }); const c = Math.cos(dreh), si = Math.sin(dreh); s.l(`M${f(x + c * r * .9)} ${f(y + si * r * .9)}Q${f(x - si * r * 1.5)} ${f(y + c * r * 1.5)} ${f(x - c * r)} ${f(y - si * r)}Q${f(x + si * r * .9)} ${f(y - c * r * .9)} ${f(x + c * r * .2)} ${f(y - si * r * .1)}`, haarL, 1.9, { op: op * .9 }); };
  for (const [x, y, r, d, op] of [[-34, -26, 14, 2.4, .9], [-30, -4, 11, 1.4, .85], [-34, 14, 8, .6, .7], [-20, -42, 14, 3.4, .95], [0, -48, 13, 4.2, .95], [18, -46, 11, 5.0, .95], [-48, -36, 10, 3, .65], [-52, -12, 8, 2, .55], [-62, -46, 7, 3.6, .4]]) locke(x, y, r, d, haar, op);
  // Hals: kraeftig
  s.p('M-10 24C-8 40 -14 52 -26 60C-8 72 18 70 30 56C22 50 20 42 21 36Z', haut, 0, { op: .85 }); s.p('M-9 28C0 42 12 44 21 36L19 48C8 56 -6 48 -10 40Z', schatten, 0, { op: .7 });
  // Gesicht: junger Mann im Dreiviertelprofil (gerade Nase, kantiger Kiefer, festes Kinn)
  const gesicht = 'M-16 -20C-8 -38 20 -38 29 -22C32 -16 31 -12 32 -9L40 9C40 11 37 12 34 13C35 16 35 18 34 20C35 22 34 24 32 26C34 31 33 37 27 39L14 39L-4 26C-12 16 -20 -4 -16 -20Z';
  s.p(gesicht, haut, 0, { op: .93 });
  s.p('M-15 -14C-10 4 -4 20 12 34L26 38L14 39L-4 27C-13 15 -18 -4 -15 -14Z', schatten, 0, { op: .75 });
  s.l('M-10 18L-4 27L14 39L27 39C33 37 34 31 32 26C34 24 35 22 34 20C35 18 35 16 34 13C37 12 40 11 40 9L32 -9C31 -12 32 -16 29 -22', L, 1.8, { op: .9 });
  s.p('M-14 0C-22 -6 -24 8 -15 11', haut, 1.4, { stroke: L, op: .9 }); s.c(-15, 14, 2.6, gold);
  // Augen ruhig und wach (gruen), gerade kraeftige Brauen
  if (pustet) s.l('M2 -4Q8 -2 15 -4M24 -5Q28 -3 31 -5', '#3a2a22', 2.2);
  else { s.p('M3 -4Q9 -7 15 -4Q9 -1 3 -4Z', '#fdf6e6'); s.c(10, -4, 2.3, '#5f8f5a'); s.c(10, -4, 1, '#2b1a10'); s.l('M2 -5Q9 -8 16 -5', '#3a2a22', 1.8); s.p('M24 -5Q28 -7 31 -5Q28 -3 24 -5Z', '#fdf6e6'); s.c(28, -5, 1.6, '#4c7a4a'); s.l('M23 -6Q27 -8 32 -5', '#3a2a22', 1.6); }
  s.p('M-1 -11Q8 -16 18 -13L17 -10Q8 -12 0 -9Z', '#6b472e'); s.p('M23 -13Q29 -15 32 -12L31 -10Q28 -12 23 -10Z', '#6b472e');
  s.l('M29 -8L34 7Q35 9 31 10', '#b08a6c', 1.3);
  if (pustet) s.e(30, 21, 2.8, 3.2, '#8a4a44', 1.2, { stroke: L });
  else { s.l('M20 20Q27 23 33 18.5', '#8a4a3c', 1.8); s.l('M23 27Q27 28 30 26', '#c99a80', 1.4); }
  for (const [x, y] of [[13, 7], [18, 5], [17, 10], [23, 8]]) s.c(x, y, 1, '#c98f6c', 0, { op: .7 });
  // Stirnlocken
  for (const [x, y, r, d] of [[24, -34, 7, 5.6], [10, -34, 8, 4.8], [-6, -32, 9, 3.8], [-18, -20, 8, 2.6]]) locke(x, y, r, d);
  // Goldreif mit Spirale und Fluegel
  s.l('M-24 -20Q2 -38 31 -24', gold, 5); s.c(16, -32, 7, '#ffe4a0'); s.l('M16 -32q4 -3 3 2q-4 5 -7 0q0 -7 7 -6', '#8a5e14', 1.5);
  s.p('M-18 -22C-30 -24 -46 -34 -54 -52C-45 -48 -39 -47 -34 -44C-40 -52 -42 -60 -41 -66C-30 -58 -20 -46 -14 -28Z', '#fbf8ea', 0, { op: .92 });
  s.l('M-46 -48Q-34 -38 -22 -26M-38 -60Q-30 -46 -19 -28M-32 -44L-24 -36', '#9cc9bc', 1.4, { op: .9 }); s.c(-19, -23, 4.4, gold);
  // Aufloesung: Nebel und Staub ueber Schultern und Haarenden
  for (const [x, y, rx, ry, op] of [[-120, -30, 66, 34, .26], [-70, 170, 84, 40, .34], [20, 196, 70, 34, .3], [-150, 120, 70, 40, .26], [60, 138, 40, 24, .3], [-52, 34, 40, 26, .2]]) hauch(s, x, y, rx, ry, mist, op, 7);
  const q = rng(88); for (let i = 0; i < 70; i++) { const u = Math.pow(q(), .8), x = 20 - u * 250 + rr(q, -34, 34), y = rr(q, -80, 240) * (.4 + u * .6) + 40 * (1 - u); if (x > -30 && x < 48 && y > -46 && y < 48) continue; if (i % 8 === 0) s.p(stern4(x, y, rr(q, 4, 7)), '#ffffff'); else s.c(x, y, rr(q, .8, 2.2), i % 3 ? '#f2fffa' : '#fff6a1', 0, { op: .85 }); }
};
fig('anemor', (s) => anemor(s, false));
fig('anemor-pustet', (s) => anemor(s, true));
// ---- Versteck: ein kleiner Windfuchs schlaeft auf dem gestuerzten Riesenstein ----
const fuchs = (s, wach) => { const W = '#f4f7ec', S2 = '#c9dbd2', L = '#3f5a5c';
  s.e(2, 1, 24, 5, C.shade, 0, { op: .35 });
  s.p('M-18 0C-24 -12 -12 -20 2 -20C16 -20 24 -10 22 0Z', W, 2, { stroke: L });
  s.p('M22 -4C32 -6 30 8 14 7C0 6 -12 6 -22 1C-14 -3 -2 -1 8 -1C16 -1 22 -1 22 -4Z', W, 2, { stroke: L }); s.p('M-22 1C-17 -1 -13 -1 -9 0C-11 3 -13 4 -15 4C-18 3 -20 2 -22 1Z', C.tuerk);
  s.l('M-6 -15Q6 -18 16 -10M4 5Q16 4 24 -1', S2, 2.4);
  const hy = wach ? -16 : -7, hx = wach ? -16 : -14;
  s.p(`M${hx - 11} ${hy + 2}L${hx - 10} ${hy - 14}L${hx - 3} ${hy - 7}Q${hx + 2} ${hy - 9} ${hx + 5} ${hy - 7}L${hx + 11} ${hy - 14}L${hx + 11} ${hy - 1}Q${hx + 9} ${hy + 8} ${hx} ${hy + 9}Q${hx - 8} ${hy + 8} ${hx - 11} ${hy + 2}Z`, W, 2, { stroke: L });
  s.p(`M${hx - 8} ${hy - 9}L${hx - 5} ${hy - 6}L${hx - 8} ${hy - 4}ZM${hx + 9} ${hy - 9}L${hx + 6} ${hy - 6}L${hx + 9} ${hy - 4}Z`, '#e8a88c');
  if (wach) { s.c(hx - 4, hy, 1.9, C.ink); s.c(hx + 5, hy, 1.9, C.ink); } else s.l(`M${hx - 6} ${hy}q2.5 2 5 0M${hx + 3} ${hy}q2.5 2 5 0`, L, 1.6);
  s.c(hx, hy + 5, 1.7, L);
};
fig('fuchs', (s) => fuchs(s, false)); fig('fuchs-wach', (s) => fuchs(s, true));
