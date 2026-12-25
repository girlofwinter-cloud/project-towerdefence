// Animierte und spielabhaengige Teile (je eigener Ursprung) + positions.json + motion.json
import fs from 'fs';
import { S, C, f1, blob, rng, rr, OX, OY } from './lib.mjs';
import { INK, N, funke, flat } from './teile.mjs';
import { GODC, GODD, sigil, sessel } from './teile2.mjs';
import { SEATS } from './geo.mjs';
import { dreh } from './dreh.mjs';
import { orogasBueste, hand } from './orogas2.mjs';
const D = new URL('../', import.meta.url).pathname;
export const F = {};
const fig = (n, fn) => { const s = new S(); fn(s); F[n] = s.toString(); };
const R = rng(77);
fig('flamme', (s) => { s.path('M0 -30Q4 -20 10 -15Q15 -5 9 1Q4 5 0 5Q-6 5 -10 1Q-15 -6 -8 -14Q-5 -10 -4 -9Q-6 -20 0 -30Z', C.glutL, { nostroke: true, stroke: null, op: 0.001 }); s.path('M0 -28Q3 -19 9 -13Q14 -5 8 0Q4 3 0 3Q-6 3 -9 0Q-13 -6 -8 -13Q-5 -9 -4 -8Q-5 -18 0 -28Z', '#ff7a1f', { stroke: INK, sw: 1.8 }); flat(s, 'M0 -18Q2 -11 6 -7Q8 -2 4 0Q0 2 -4 0Q-8 -3 -4 -9Q-2 -6 -1 -5Q-2 -12 0 -18Z', '#ffb02e'); flat(s, 'M0 -9Q4 -4 2 -1Q0 1 -2 -1Q-4 -4 0 -9Z', '#fff0a0'); });
fig('funke', (s) => { s.circ(0, 0, 2.2, '#ffd469', N); s.circ(0, 0, 4.4, '#ffd469', { ...N, op: 0.3 }); });
fig('stern', (s) => { funke(s, 0, 0, 1, '#fff6a1'); s.circ(0, 0, 8, '#fff6a1', { ...N, op: 0.12 }); });
fig('glitzer', (s) => { funke(s, 0, 0, 0.55, '#fffbe0'); s.circ(0, 0, 4.5, '#8fe6e0', { ...N, op: 0.28 }); });
fig('dampf', (s) => { s.line('M0 0Q-6 -7 0 -13Q6 -19 1 -26', '#fffaf0', 3.2, { op: 0.6 }); });
fig('nebel', (s) => { const q = rng(5); for (const [x, y, rx, ry, o] of [[0, 0, 96, 15, 0.07], [-38, -5, 56, 14, 0.07], [44, 4, 62, 11, 0.07], [6, -7, 40, 9, 0.08], [-60, 6, 40, 8, 0.06]]) s.path(blob(x, y, rx, ry, 14, 0.24, q), '#f0e2f8', { ...N, op: o }); });
fig('wolke', (s) => { s.path('M-60 0C-58 -20 -34 -26 -24 -16C-16 -36 18 -38 28 -18C40 -28 58 -18 60 0Q30 10 0 7Q-34 10 -60 0Z', '#b7a0c8', { stroke: '#55487c', sw: 1.8 }); flat(s, 'M-52 1Q-28 -8 -2 -1Q22 -10 52 1Q10 12 -52 1Z', '#7d6fa4', 0.9); s.line('M-20 -20C-12 -32 14 -34 24 -20', '#ffd469', 2.2); });
fig('sternschnuppe', (s) => { for (let i = 0; i < 10; i++) s.circ(-i * 5.5, -i * 1.8, 2.2 - i * 0.2, '#fff6d8', { ...N, op: 1 - i * 0.095 }); });
fig('frei-zeiger', (s) => { s.path('M0 -10L7 0L0 9L-7 0Z', C.gold, { stroke: INK, sw: 2 }); flat(s, 'M0 -7L4 0L0 2L-4 0Z', C.glutL); });
for (const g of Object.keys(GODC)) fig('ring-' + g, (s) => { for (const [rx, o] of [[36, 0.18], [28, 0.22]]) s.ell(0, 0, rx, rx * 0.56, g === 'orogas' ? '#ffe08a' : GODC[g], { ...N, op: o }); s.ell(0, 0, 29, 17, null, { stroke: g === 'orogas' ? '#ffd469' : GODC[g], sw: 3 }); s.ell(0, 0, 34, 21, null, { stroke: '#fffaf0', sw: 1.2, dash: '3 7' }); });
// Wirkung je Gott (Ursprung = Kachelmitte; liegt neben und ueber dem Turm, deckt ihn nicht zu)
fig('fx-anemor', (s) => { for (const [d, w] of [['M-30 6C-36 -14 -20 -30 -6 -26', 3], ['M30 -4C36 -24 22 -40 8 -36', 3], ['M-24 -34Q-14 -48 0 -44', 2.2]]) s.line(d, '#bff5dd', w, { op: 0.9 }); for (const [x, y] of [[-32, -10], [30, -30], [4, -50], [-14, -40]]) s.path(`M${x} ${y}q6 -6 10 -1q-4 6 -10 1Z`, '#7fd6ae', { sw: 1.4 }); });
fig('fx-pyrrheus', (s) => { for (const x of [-25, 25]) s.path(`M${x} -20Q${x + 6} -8 ${x + 4} -2Q${x} 4 ${x - 4} -2Q${x - 7} -10 ${x} -20Z`, '#ff8a48', { sw: 1.8 }); for (const [x, y, r] of [[-30, -32, 2.4], [28, -40, 2], [-18, -48, 1.6], [16, -54, 2.2], [34, -20, 1.6]]) s.circ(x, y, r, '#ffd469', { ...N }); });
fig('fx-chionea', (s) => { for (const [x, y, k] of [[-28, -28, 1], [26, -38, 0.8], [-10, -52, 0.6], [32, -8, 0.6], [-34, -2, 0.7]]) sigil(s, 'chionea', x, y, k * 0.8, '#eaf9ff', 1.8); for (const q of [-1, 1]) s.path(`M${q * 24} 10L${q * 29} -4L${q * 33} 10Z`, '#bfeaff', { sw: 1.6 }); });
fig('fx-selandra', (s) => { for (const [w, o] of [[26, 0.1], [16, 0.14], [8, 0.18]]) s.path(`M-3 -84Q-${w * 0.6} -40 -${w} 0Q0 ${w * 0.4} ${w} 0Q${w * 0.6} -40 3 -84Z`, '#e3d4ff', { ...N, op: o }); for (const [x, y] of [[-24, -30], [22, -46], [28, -14], [-18, -56]]) funke(s, x, y, 0.7, '#f0e6ff'); });
fig('fx-brontar', (s) => { for (const [x, y, k] of [[-28, -26, 1.1], [28, -34, 0.9]]) sigil(s, 'brontar', x, y, k, '#ffd23f'); for (const [x, y] of [[-16, -46], [18, -52], [32, -6], [-32, -4]]) funke(s, x, y, 0.65, '#fff0a0'); });
fig('fx-orogas', (s) => { for (const [x, y, k] of [[-34, -20, 1], [32, -34, 0.8], [0, -52, 0.9], [34, 6, 0.6], [-30, -44, 0.6]]) funke(s, x, y, k, '#fff6a1'); });
fig('matt', (s) => { s.ell(0, 2, 26, 15, '#6b6a80', { ...N, op: 0.45 }); s.circ(19, 12, 8, C.cr, { stroke: INK, sw: 2 }); s.line('M16 9l6 6M22 9l-6 6', '#8a3424', 2.6); });
// Lichtbahn: Sternentritte vom Gott-Stuhl zum sechsten Stuhl (Rahmen-px), ueber die Tafel
const seatC = Object.fromEntries(SEATS.map(([g, c, r]) => [g, [OX + c * 40 + 20, OY + r * 40 + 20]]));
for (const g of ['anemor', 'pyrrheus', 'chionea', 'selandra', 'brontar']) fig('bahn-' + g, (s) => { const [x0, y0] = seatC[g], [x1, y1] = seatC.orogas; const mx = (x0 + x1) / 2, my = g === 'chionea' ? 350 : g === 'selandra' ? 392 : g === 'brontar' ? 404 : (y0 + y1) / 2 - 14; const P = (t) => [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * my + t * t * y1]; const d = 'M' + Array.from({ length: 25 }, (_, i) => P(i / 24).map(f1).join(' ')).join('L'); s.line(d, GODC[g], 7, { op: 0.28 }); s.line(d, '#fff6d8', 1.6, { op: 0.85 }); for (let i = 3; i < 23; i += 4) { const [x, y] = P(i / 24); funke(s, +f1(x), +f1(y), 0.7, GODC[g]); } });
// Sternbild "Der Stuhl" (Ursprung = Mitte), erscheint mit allen fuenf Goettern
fig('sternbild', (s) => { const P = [[-26, -34], [-24, 0], [-28, 34], [20, 4], [22, 34], [-6, -36], [-2, -2]]; s.line('M-26 -34L-24 0L-28 34M-24 0L20 4L22 34M-26 -34L-6 -36L-2 -2', '#8fe6e0', 1.6, { op: 0.8 }); for (const [x, y] of P) { s.circ(x, y, 7, '#fff6a1', { ...N, op: 0.2 }); funke(s, x, y, 0.8, '#fff6a1'); } });
// Finale: Licht vom sechsten Stuhl (weich, ohne harte Enden)
fig('glanz', (s) => { for (const [rx, ry, o] of [[150, 110, 0.07], [112, 92, 0.09], [78, 70, 0.12], [50, 50, 0.16]]) s.ell(0, -50, rx, ry, '#ffe3a0', { ...N, op: o }); for (let i = 0; i < 26; i++) funke(s, +f1(rr(R, -100, 100)), +f1(rr(R, -170, 20)), +f1(rr(R, 0.4, 1)), '#fff6a1'); });
// Orogas sitzt an der Tafel (Ursprung = Gesichtsmitte); nach orogas-klopft/r3 und orogas-gemuetlich
fig('orogas', (s) => { const L = new S(); orogasBueste(L); dreh(L, [858, 168], [0, 0]).forEach((e) => s.add(e)); });
// Tafel samt oberer Stuehle liegt vor ihm, darauf seine Haende (Rahmen-px)
fig('tafel-vorn', (s) => { for (const [g, c, r] of SEATS) if (r === 5) sessel(s, g, OX + c * 40, OY + r * 40); tafel(s); hand(s, 432, 303, 1, 1.15); hand(s, 620, 303, -1, 1.15); });
// ---- Positionen ----
import { RANDSCHALEN, tafel } from './scene.mjs';
const schalen = [[310, 57, 0.82], [590, 57, 0.82], [340, 521, 0.62], [480, 521, 0.62], [270, 302, 1.05], [270, 382, 1.05], ...RANDSCHALEN.map(([x, y, k]) => [x, y - 34 * k, k])];
export const POS = {
  flamme: schalen.map(([x, y, k], i) => [x, y - 2, +(k * 0.95).toFixed(2), +(i * 0.23).toFixed(2)]),
  funke: schalen.flatMap(([x, y, k], i) => [[x - 4, y - 24 * k, k, +(i * 0.37).toFixed(2)], [x + 5, y - 30 * k, k * 0.8, +(i * 0.37 + 1.3).toFixed(2)]]),
  stern: [[36, 8, 1, 0], [182, 4, 1.2, 1.1], [724, 6, 1.1, 2.2], [868, 18, 0.8, 0.6], [-120, 6, 1.2, 1.7], [1050, 4, 1.3, 2.9], [256, 392, 0.8, 0.4], [622, 414, 0.7, 2.0], [288, 290, 0.6, 1.4], [640, 362, 0.9, 3.1], [396, 456, 0.7, 2.5], [522, 248, 0.6, 0.9], [928, 8, 0.8, 3.4]],
  dampf: [[398, 318, 0.9, 0], [450, 320, 1.2, 0.9], [552, 353, 0.8, 1.7], [650, 258, 1.3, 0.4], [496, 312, 0.6, 2.2]],
  nebel: [[-170, 560, 1.3, 0], [1060, 540, 1.2, 8], [-160, 150, 0.9, 4], [1050, 110, 1, 12], [250, 662, 1.6, 6], [700, 664, 1.4, 17]],
  wolke: [[-160, 90, 1.1, 0], [1060, 230, 1.2, 20], [-200, 470, 1.4, 9], [1080, 520, 1, 31], [-90, 660, 1.2, 14], [760, 690, 1.3, 25]],
  sternschnuppe: [[180, 6, 1, 0], [760, 2, 0.9, 7]],
};
export const MOTION = {
  flamme: { periodeS: 0.9, skalaX: [1, 0.86], skalaY: [1, 1.18] },
  funke: { periodeS: 2.6, hubPx: 46, driftPx: 7 },
  stern: { periodeS: 3.6, skala: [0.45, 1.2], deckkraft: [0.25, 1] },
  dampf: { periodeS: 3.4, hubPx: 18, deckkraft: 0.8 },
  nebel: { periodeS: 26, hubPx: 36, deckkraft: [0.55, 1] },
  wolke: { periodeS: 40, hubPx: 30 },
  sternschnuppe: { periodeS: 14, wegPx: [110, 36], dauerAnteil: 0.09 },
  sternenbahn: { cx: 450, cy: 350, rx: 207, ry: 113, anzahl: 26, schweif: 5, umlaufS: 46, funkelS: 2.4, figur: 'glitzer' },
  stuhl: { ringPulsS: 1.8, zeigerHubPx: 6, zeigerS: 1.4, wirkungS: 2.2, bahnPulsS: 2.4, gottNacheinanderS: 0.35 },
  finale: { glanzEinblendenS: 1.2, orogasEinblendenS: 2, orogasSkala: 1.3, sternbildPulsS: 2.6 },
  gegner: { tempoPxProS: 46, abstandS: 1.1 },
  reducedMotion: 'Flammen, Steine, Sterne, Nebel, Wolken, Bahnen stehen; Funken, Dampf, Sternschnuppe aus.',
};
export function write() {
  fs.mkdirSync(D + 'figures', { recursive: true });
  for (const [n, b] of Object.entries(F)) fs.writeFileSync(D + `figures/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" ${/^(bahn-|tafel-vorn)/.test(n) ? 'viewBox="0 0 900 660" width="900" height="660"' : 'viewBox="-190 -200 380 360" width="380" height="360"'}>\n${b}\n</svg>\n`);
  fs.writeFileSync(D + 'sechster-stuhl-positions.json', JSON.stringify({ hinweis: '[x, y, Massstab, Verzug s] in Rahmen-px', ...POS, sternbild: [450, 250, 0.9], glanz: [522, 300], orogas: [522, 160], stuehle: SEATS.map(([gott, c, r]) => ({ gott, kachel: [c, r], mitte: [OX + c * 40 + 20, OY + r * 40 + 20] })) }, null, 1));
  fs.writeFileSync(D + 'sechster-stuhl-motion.json', JSON.stringify(MOTION, null, 1));
}
