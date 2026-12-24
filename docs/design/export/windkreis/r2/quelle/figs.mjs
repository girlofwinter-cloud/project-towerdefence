// Bewegte Teile: Steine, Wind auf der aktiven Haelfte, Nebel auf der ruhenden, Runenpfeile, Anemor, Windfuchs, Stimmung.
import { C, S, f, rr, rng, smooth, blob, poly, taper, sample, num, hauch, schwade, stern4 } from './lib.mjs';
import { HALF, band } from './weg.mjs';
import { STEINE, RUNDE, geomOf, stein, rune, brocken } from './stones.mjs';
import { tuft } from './obj.mjs';
export const FIG = {};
const fig = (name, fn) => { const s = new S(); fn(s); FIG[name] = s.toString(); };
// ---- Steine (Ursprung = untere Spitze) ----
for (const st of STEINE) { const g = geomOf(st);
  fig(`stein-${st.id}`, (s) => { stein(s, g, 0, 0, { sw: st.sw, runes: st.id === 'gross' ? 'hell' : 'matt' });
    if (st.id === 'gross') { brocken(s, -30, -2, .95, 5); brocken(s, 33, 4, .7, 8); brocken(s, 8, 13, .45, 2); } else brocken(s, g.w * .34, 3, .55, st.src + 3); });
  if (st.id !== 'gross') fig(`rune-${st.id}`, (s) => rune(s, g, 0, 0, st.sw, true));
  fig(`aura-${st.id}`, (s) => { const big = st.id === 'gross'; for (const [k, op] of [[1.5, .09], [1.15, .14], [.85, .2]]) s.e(g.M[0], g.M[1], g.w * .62 * k, g.h * .58 * k, big ? C.rune : C.tuerk, 0, { op }); rune(s, g, 0, 0, st.sw * (big ? 1.15 : 1), true, 2); });
}
// ---- Wind: leuchtender Nebel- und Staubfaden, heller Kopf vorn (+x), der Schweif verweht nach hinten ----
const faden = (s, glut, kern, k, welle) => {
  const pts = (a, dy) => [[-58 * k, 4 * welle + dy], [-38 * k, -5 * welle + dy], [-16 * k, 3 * welle + dy], [4 * k, -2 * welle + dy], [a, dy]];
  s.p(taper([[-58 * k, 5], [-36 * k, -6], [-10, 4], [14, -1], [26, 0]], 9, 9, 1.1), glut, 0, { op: .24 });
  for (const [ab, w, op] of [[-60, 1.6, .5], [-42, 2.8, .65], [-24, 4.2, .95]]) { const p = [[ab * k, pts(0, 0)[ab === -60 ? 0 : 1][1] * .8], [ab * k * .55, 2.5 * welle], [0, -2 * welle], [20, 0]]; s.p(taper([...p], w * .5, w * .5, .55), kern, 0, { op }); }
  s.l(`M${f(-44 * k)} ${f(9 * welle)}Q${f(-24 * k)} ${f(3 * welle)} -6 ${f(8 * welle)}`, glut, 1.6, { op: .8 });
  s.c(17, 0, 6.5, glut, 0, { op: .4 }); s.p(stern4(18, 0, 6.5), '#ffffff'); s.c(-30 * k, -9 * welle, 1.5, kern); s.c(-50 * k, 8 * welle, 1.1, kern, 0, { op: .8 }); s.c(2, -9 * welle, 1.2, kern);
};
fig('windfahne', (s) => faden(s, C.mint, '#f6fffb', 1, 1));
fig('windhauch', (s) => faden(s, C.tuerk, '#e8fff4', .72, -.8));
fig('windfahne-geist', (s) => faden(s, C.tuerk, C.mint, .9, .9));
fig('blatt', (s) => { s.p('M-7 0Q-1 -6 8 -1Q1 5 -7 0Z', C.bushL, 1.4); s.l('M-6 0Q0 -1 6 -1', C.cypD, 1); });
fig('blatt-gold', (s) => { s.p('M-6 0Q0 -5 7 0Q0 4 -6 0Z', C.gold, 1.4); s.l('M-5 0H5', '#b98425', 1); });
fig('halm', (s) => { s.l('M-5 8Q-2 -2 11 -5M0 9Q4 0 16 0M-9 7Q-9 0 0 -6', C.cypD, 3.4); s.l('M-5 8Q-2 -2 11 -5M0 9Q4 0 16 0M-9 7Q-9 0 0 -6', C.cypL, 1.8); });
// Punkte entlang eines Wegstuecks
export function along(l, d) { let a = 0; for (let i = 1; i < l.length; i++) { const [x0, y0] = l[i - 1], [x1, y1] = l[i], L = Math.hypot(x1 - x0, y1 - y0); if (a + L >= d) { const t = (d - a) / (L || 1); return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI]; } a += L; } const [x, y] = l[l.length - 1]; return [x, y, 0]; }
export const laenge = (l) => l.reduce((a, p, i) => a + (i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
export const ABSTAND = 88;
export const WIND = {};
for (const k of ['a', 'b']) {
  const fahnen = [], rand = []; const r = rng(k === 'a' ? 3 : 4);
  HALF[k].forEach((l, li) => { const L = laenge(l); const n = Math.round((L - 70) / ABSTAND); for (let i = 0; i < n; i++) { const d = 62 + i * (L - 90) / Math.max(1, n - 1); const [x, y, a] = along(l, d); const off = (i % 2 ? 5 : -5); fahnen.push([li, Math.round(d), f(x - Math.sin(a * Math.PI / 180) * off), f(y + Math.cos(a * Math.PI / 180) * off), Math.round(a), i % 3 === 1 ? 'windhauch' : 'windfahne', [1.3, 1.22, 1.05, 1.15][(i + li * 2) % 4]]); }
    for (let d = 45; d < L - 20; d += 46) { const [x, y, a] = along(l, d), side = r() < .5 ? -1 : 1; rand.push([f(x - Math.sin(a * Math.PI / 180) * 24 * side), f(y + Math.cos(a * Math.PI / 180) * 24 * side), Math.round(a), r() < .62 ? 'halm' : r() < .6 ? 'blatt' : 'blatt-gold']); } });
  WIND[k] = { fahnen, rand };
}
const gekappt = (l, a, b) => { const L = laenge(l); const out = []; for (let d = a; d <= L - b; d += 14) out.push(along(l, d).slice(0, 2)); return out; };
for (const k of ['a', 'b']) {
  fig(`glanz-${k}`, (s) => HALF[k].forEach((l) => { const p = gekappt(l, 4, 4); const d = 'M' + p.map((q) => `${f(q[0])} ${f(q[1])}`).join('L'); s.l(d, C.mint, 52, { op: .09 }); s.l(d, C.mint, 40, { op: .13 }); s.l(d, '#fff0c8', 28, { op: .2 }); s.l(d, '#fffbe6', 14, { op: .2 }); }));
  // ruhende Haelfte: eine zusammenhaengende Nebeldecke, der Weg bleibt darunter sichtbar
  fig(`ruht-${k}`, (s) => HALF[k].forEach((l, li) => { const p = gekappt(l, 20, 20); const d = 'M' + p.map((q) => `${f(q[0])} ${f(q[1])}`).join('L');
    for (const [w, op] of [[50, .14], [42, .22], [33, .24], [22, .14]]) s.l(d, '#4f6f7e', w, { op });
    s.l(d, '#c3dad6', 30, { op: .14 });
    const r = rng(li + (k === 'a' ? 20 : 30)), L = laenge(l); for (let dd = 24; dd < L - 16; dd += 25) { const [x, y] = along(l, dd); hauch(s, x + rr(r, -9, 9), y + rr(r, -9, 9), rr(r, 24, 38), rr(r, 17, 24), r() < .7 ? '#d9ece6' : '#eef7ee', .17, 6); } }));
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
fig('stoss', (s) => { const P = (d) => [[-118, 16 + d], [-76, -6 + d], [-28, 6 + d], [16, -6 + d], [46, -1]];
  s.p(taper(P(0), 19, 19, 1), C.mint, 0, { op: .26 }); s.p(taper(P(0), 11, 11, .9), '#d8fff0', 0, { op: .42 }); s.p(taper(P(1), 4.5, 4.5, .7), '#ffffff', 0, { op: .95 });
  s.p(taper([[-96, -16], [-60, -24], [-20, -12], [24, -18]], 2.6, 2.6, .9), C.mint, 0, { op: .85 }); s.p(taper([[-86, 28], [-48, 18], [-10, 24], [30, 14]], 2.2, 2.2, .9), '#f4fffa', 0, { op: .8 });
  s.c(36, -1, 11, C.mint, 0, { op: .35 }); s.p(stern4(38, -1, 12), '#ffffff'); for (const [x, y, r] of [[-70, -22, 4.5], [-22, 22, 3.5], [6, -26, 5.5], [-112, 2, 3]]) s.p(stern4(x, y, r), x % 3 ? C.rune : '#ffffff'); });
// ---- Anemor: Gestalt aus Wind und Nebel (Stirnreif mit Fluegeln und Spirale aus dem Portraet). Ursprung = Gesicht ----
const anemor = (s, pustet) => {
  const L = '#3f6a66', haut = '#eee3c9', hautS = '#d3c4ab', salbei = '#a9c99a', salbeiD = '#7fa882', mist = '#e6f6e6';
  // Windschleppe: der Koerper loest sich auf
  s.p(taper([[30, 66], [-4, 112], [-64, 118], [-118, 88], [-168, 98], [-216, 70]], 34, 30, .75), mist, 0, { op: .34 });
  s.p(taper([[-30, 104], [-52, 134], [-90, 130], [-108, 112]], 10, 10, .7), salbei, 0, { op: .6 });
  s.p(taper([[24, 60], [-14, 96], [-60, 98], [-104, 66], [-150, 62], [-188, 36]], 19, 17, .7), mist, 0, { op: .55 });
  s.p(taper([[10, 78], [-20, 130], [-76, 148], [-130, 130], [-180, 144]], 13, 13, .7), salbei, 0, { op: .48 });
  s.l('M-18 110C-60 128 -104 108 -120 92C-140 74 -170 80 -168 96C-166 108 -150 106 -152 98M-40 88C-74 82 -90 54 -118 46C-136 42 -146 54 -138 62', '#f8fffb', 3.2, { op: .8 });
  // Gewand (Salbei ueber Creme): weht aus und loest sich in Zipfeln auf
  s.p('M-40 44C-26 30 -6 28 6 34C22 30 46 40 52 60C56 76 44 88 30 92C36 104 28 116 14 120C18 108 10 102 0 104C-14 112 -34 126 -62 122C-48 116 -44 106 -48 100C-62 106 -84 104 -96 92C-76 94 -62 86 -58 74C-60 60 -52 50 -40 44Z', C.cr, 2.4, { stroke: L, op: .94 });
  s.p('M-40 44C-22 36 -12 42 -2 56C12 76 34 80 52 66C52 80 40 90 26 92C30 100 24 108 14 112C16 100 6 96 -6 100C-22 108 -38 118 -56 119C-42 108 -40 98 -46 92C-58 100 -76 100 -92 92C-74 90 -62 82 -58 72C-60 60 -52 50 -40 44Z', salbei, 2.2, { stroke: L, op: .94 });
  s.l('M-36 62C-20 68 -6 84 14 92M-44 78C-36 86 -40 100 -52 108M4 44C10 58 22 68 38 70M-10 80C-18 92 -30 98 -44 96', salbeiD, 3);
  s.l('M-40 46C-22 38 -12 44 -2 58C12 76 32 80 50 68', C.gold, 3);
  s.c(-22, 40, 9, C.gold, 2.2, { stroke: L }); s.l('M-22 40q4 -3 3 2q-4 5 -7 0q0 -8 8 -7', '#9a6c1c', 1.6);
  // Arm und Hand, die den Wind anschnippt
  const arm = pustet ? 'M36 48C54 58 68 56 78 42C82 36 88 32 96 30C100 32 98 36 92 38C100 38 103 42 98 44C102 46 100 51 92 50C92 54 86 55 81 53C70 70 52 76 34 68Z' : 'M36 48C52 60 66 66 72 56C76 46 72 34 76 24C80 16 86 16 84 24L83 30C88 22 94 24 90 32C96 28 99 34 92 40C90 52 84 62 76 70C64 82 46 78 32 68Z';
  s.p(arm, haut, 2.4, { stroke: L, op: .95 });
  s.p(pustet ? 'M34 62C50 68 66 66 77 52C70 68 52 76 34 68Z' : 'M32 66C48 74 66 74 80 58C74 74 54 84 32 68Z', hautS);
  s.l(pustet ? 'M62 57l8 9' : 'M68 62l10 6', C.gold, 6);
  // Hals
  s.p('M-12 18C-11 28 -16 34 -20 38C-8 46 8 44 14 34C9 32 8 26 9 20Z', haut, 2.2, { stroke: L }); s.p('M-11 22C-4 30 4 30 9 23L9 28C2 34 -6 33 -12 28Z', hautS);
  // Locken hinten
  const locke = (x, y, r, dir = 1) => { s.c(x, y, r, mist, 2.2, { stroke: L, op: .97 }); s.l(`M${f(x - r * .55 * dir)} ${f(y + r * .1)}c0 ${f(-r * .7)} ${f(r * 1.1 * dir)} ${f(-r * .7)} ${f(r * 1.05 * dir)} 0c0 ${f(r * .55)} ${f(-r * .65 * dir)} ${f(r * .55)} ${f(-r * .6 * dir)} ${f(r * .05)}`, '#8fbfae', 1.8); };
  // Haar weht nach links
  s.p('M6 -34C-20 -46 -52 -30 -52 -4C-70 -10 -86 -2 -96 -14C-92 8 -72 14 -56 10C-62 22 -74 26 -86 24C-72 40 -44 36 -30 18L-14 -6Z', mist, 2.4, { stroke: L, op: .9 });
  for (const [x, y, r] of [[-38, 14, 11], [-46, -4, 12], [-38, -23, 13]]) locke(x, y, r, -1);
  // Gesicht (dreiviertel nach rechts)
  s.p('M-24 -12C-24 -34 20 -38 26 -16C28 -8 27 -5 30 1C34 5 32 8 26 9C26 14 25 17 23 19C20 27 12 30 2 26C-14 22 -24 6 -24 -12Z', haut, 2.6, { stroke: L });
  s.p('M-22 -8C-20 8 -10 20 2 25C-8 24 -22 10 -23 -6Z', hautS);
  s.c(-20, 0, 5.4, haut, 2, { stroke: L }); s.c(-20, 9, 2.6, C.gold, 1.4, { stroke: L });
  s.e(8, 7, 5.5, 3, '#e8a88c', 0, { op: .55 });
  // Augen: eines zwinkert, eine Braue hoch
  s.l('M-3 -11Q4 -17 12 -13M19 -15Q23 -17 27 -14', '#6d5444', 2.6);
  if (pustet) { s.l('M-1 -4Q5 -8 11 -4M19 -6Q22 -9 26 -6', C.ink, 2.4); }
  else { s.l('M-1 -3Q5 -8 11 -3', C.ink, 2.4); s.e(22, -6, 2.6, 3.2, '#4f7a58'); s.l('M18 -8Q22 -12 26 -8', C.ink, 2); }
  s.l('M24 -2Q28 4 24 6', '#a8876a', 1.8);
  if (pustet) { s.e(14, 9, 9, 7.5, haut); s.e(13, 9, 5, 3.6, '#e8a88c', 0, { op: .7 }); s.e(25, 15, 3, 3.6, '#8a4a44', 1.6, { stroke: L }); }
  else s.l('M10 15Q18 21 25 13M25 13l2 -2', '#7a3f38', 2.4);
  // Stirnlocken, Reif mit Spirale und Fluegeln
  for (const [x, y, r] of [[-22, -27, 12], [-6, -34, 12], [11, -33, 11]]) locke(x, y, r, 1);
  s.p('M-27 -18Q0 -32 27 -22L26 -16Q0 -25 -26 -11Z', C.gold, 2, { stroke: L });
  s.c(8, -25, 6.4, C.goldL, 2, { stroke: L }); s.l('M8 -25q3 -2 2 2q-3 3 -5 0q0 -6 6 -5', '#9a6c1c', 1.4);
  s.p('M-22 -16C-32 -18 -46 -26 -52 -40C-42 -37 -38 -37 -34 -35C-38 -40 -40 -45 -40 -50C-30 -44 -20 -34 -16 -20Z', '#fbf8ea', 2.2, { stroke: L });
  s.l('M-44 -37Q-34 -30 -24 -21M-36 -45Q-30 -36 -21 -25', '#b8cfc4', 1.6); s.c(-19, -18, 4, C.gold, 1.6, { stroke: L });
  s.p('M24 -23C28 -30 34 -36 42 -37C40 -33 40 -31 40 -30C43 -30 45 -29 46 -28C39 -23 34 -20 26 -18Z', '#fbf8ea', 1.8, { stroke: L });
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
