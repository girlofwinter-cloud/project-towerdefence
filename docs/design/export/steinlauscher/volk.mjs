// Baukasten "Steinlauscher" (Runenhain): Kennzeichen = spitze Kapuze + grosser runder Lauschschal (korallrot/ocker) mit wehendem Ende.
// Teile um den Fusspunkt (0,0) bzw. Aufhaengepunkt, Rahmen-px. Menschen 20-23 px (Gegner 40-60 px).
import { S, C as B, smooth, rng } from './s.mjs';
export const INK = '#2b1a10';
export const V = {
  petrol: '#1f7480', petrolL: '#3aa0a0', moos: '#6e9a2c', moosL: '#9cc244', ocker: '#e09a2c', ockerL: '#f6c453', koralle: '#e2553a', koralleL: '#f5875c', pflaume: '#8a4a8c',
  skin: '#e8b084', hair: '#4a2a20', cr: '#f8ead0', crD: '#cfb48c', stein: '#9c9690', steinL: '#c9c2b4', steinD: '#6c6670', pet: '#567378', petL: '#8ab4ac', rune: '#fff6a1',
  holz: '#a4672f', holzD: '#6f4324', gras: '#7ea636', grasL: '#aecb4a', wolle: '#fff6e4', wolleS: '#d6c2b4', schatten: '#3a2a5a', wasserL: '#bff0e8', feuer: '#ff8a2a', feuerL: '#ffc55a',
};
export const F = {};
const fig = (n, fn) => { const s = new S(); fn(s); F[n] = s.toString(); };
const sw = 1.6;
const P = (s, d, col, w = sw, op) => s.path(d, col, { stroke: INK, sw: w, cap: 'round', op });
const flat = (s, d, col, op = 1) => s.path(d, col, { stroke: null, nostroke: true, op });
const L = (s, d, col, w = 2, op = 1) => s.line(d, col, w, { op });
const balken = (s, d, col, w = 1.8) => { L(s, d, INK, w + 2.2); L(s, d, col, w); };
const schatten = (s, rx = 7) => s.ell(2, 0, rx, rx * .36, V.schatten, { op: .32 });
const TRACHT = { petrol: [V.petrol, V.koralle, V.moos], moos: [V.moos, V.ockerL, V.petrol], ocker: [V.ocker, V.petrolL, V.moos], koralle: [V.koralle, V.cr, V.petrol] };
// Kopf mit Kapuze und Lauschschal; y = Kopfmitte
function kopf(s, x, y, kap, schal) {
  P(s, `M${x - 5.6} ${y + 2}C${x - 6} ${y - 5} ${x - 2} ${y - 8} ${x + 3} ${y - 12}C${x + 2.6} ${y - 8} ${x + 6} ${y - 5} ${x + 5.6} ${y + 2}Z`, kap);
  s.circ(x, y + .6, 3.6, V.skin, { stroke: INK, sw: 1.3 });
  flat(s, `M${x - 3.6} ${y}Q${x} ${y - 4} ${x + 3.6} ${y}Q${x} ${y - 1.6} ${x - 3.6} ${y}Z`, V.hair);
  // Ohrenschal: zwei grosse runde Ohrklappen und Halsbinde
  P(s, `M${x - 5} ${y + 3.6}Q${x} ${y + 7} ${x + 5} ${y + 3.6}L${x + 4.4} ${y + 6.4}Q${x} ${y + 9.4} ${x - 4.4} ${y + 6.4}Z`, schal, 1.3);
  for (const d of [-1, 1]) { s.ell(x + d * 5.4, y + 1.2, 2.6, 3.2, schal, { stroke: INK, sw: 1.3 }); s.circ(x + d * 5.6, y + 1.2, .9, V.cr); }
}
function mensch(s, { t = 'petrol', arm = 'ruhe', beine = false, k = 1, fahne = true }) {
  const [robe, schal, kap] = TRACHT[t];
  s.add(`<g transform="scale(${k})">`);
  if (beine) L(s, 'M-2.5 -5L-3.6 0M2.5 -5L3.4 0', INK, 3);
  if (fahne) P(s, 'M-3 -11C-9 -11 -11 -7 -14 -8L-12 -5L-14.6 -3C-10 -2 -7 -7 -2 -8Z', schal, 1.2);
  const b = beine ? -4 : -.5;
  P(s, `M-6 ${b}C-5.4 -9 -4.4 -13 0 -13C4.4 -13 5.4 -9 6 ${b}Q0 ${b + 2} -6 ${b}Z`, robe, 1.8);
  flat(s, `M1.4 -12C4.4 -10 5 -5 5.2 ${b - .6}L2 ${b}Z`, V.schatten, .28);
  L(s, `M-5 ${b - 2}Q0 ${b} 5 ${b - 2}`, V.cr, 1.2);
  if (arm === 'vor') { balken(s, 'M2 -9L9 -8', V.skin); }
  if (arm === 'hoch') for (const d of [-1, 1]) balken(s, `M${4 * d} -10L${8.4 * d} -18`, V.skin);
  if (arm === 'ohr') balken(s, 'M2 -9L9 -10L6.4 -15', V.skin);
  kopf(s, 0, -15.4, kap, schal);
  s.add('</g>');
}
for (const t of ['petrol', 'moos', 'ocker', 'koralle']) {
  fig('steht-' + t, (s) => { schatten(s); mensch(s, { t }); });
  fig('jubelt-' + t, (s) => { schatten(s); mensch(s, { t, arm: 'hoch' }); });
  // lauscht: kniet, Oberkoerper nach rechts geneigt, Ohr am Stein, Hand am Ohr (Fusspunkt links vom Stein)
  fig('lauscht-' + t, (s) => { const [robe, schal, kap] = TRACHT[t]; schatten(s, 9);
    P(s, 'M-9 0C-10 -5 -4 -8 1 -8C7 -8 9 -4 9 0Z', robe, 1.8);
    P(s, 'M-5 -5C-4 -12 2 -15 7 -13C9 -10 7 -5 3 -4Z', robe, 1.8); flat(s, 'M2 -5C6 -7 8 -10 7 -12L4 -4Z', V.schatten, .26);
    s.add('<g transform="translate(8 -15) rotate(24)">'); kopf(s, 0, 0, kap, schal); s.add('</g>'); balken(s, 'M2 -9L9 -5L12.6 -13', V.skin, 1.6); });
}
fig('meissler', (s) => { schatten(s, 8); mensch(s, { t: 'ocker', arm: 'vor', beine: true }); balken(s, 'M8 -8L13 -10', V.steinL, 1.2); });
fig('arm-meissel', (s) => { balken(s, 'M0 0L7 -5', V.skin); balken(s, 'M6 -4L11 -9', V.holz, 1.6); P(s, 'M8 -13L14 -8L11.6 -5.4L5.8 -10.4Z', V.holzD, 1.3); });
fig('seilzieher', (s) => { schatten(s, 8); mensch(s, { t: 'petrol', arm: 'vor', beine: true }); balken(s, 'M7 -8L18 -18', V.crD, 1.2); });
fig('hirte', (s) => { schatten(s); mensch(s, { t: 'moos', arm: 'vor', beine: true }); balken(s, 'M9 0V-21q0 -5 -5 -3', V.cr, 1.4); });
fig('hirtin', (s) => { schatten(s); mensch(s, { t: 'koralle', arm: 'vor', beine: true }); balken(s, 'M9 0V-21q0 -5 -5 -3', V.holz, 1.4); });
fig('traegerin', (s) => { schatten(s); mensch(s, { t: 'ocker', beine: true }); P(s, 'M-7 -30H7L5 -24H-5Z', V.holz, 1.5); for (const [x, c] of [[-3.4, V.steinL], [2, V.stein], [0, V.petL]]) s.circ(x, -30.6, 3, c, { stroke: INK, sw: 1.2 }); });
fig('kind', (s) => { schatten(s, 5); mensch(s, { t: 'koralle', arm: 'hoch', beine: true, k: .72 }); });
fig('spinnerin', (s) => { schatten(s, 10); P(s, 'M-8 0V-6H6V0Z', V.holz, 1.4); s.add('<g transform="translate(-1 -3)">'); mensch(s, { t: 'moos', arm: 'vor', k: .94 }); s.add('</g>'); balken(s, 'M10 -12V-3', V.holz, 1.2); s.ell(10, -6, 3, 4, V.wolle, { stroke: INK, sw: 1.3 }); });
fig('floete', (s) => { schatten(s); mensch(s, { t: 'petrol', arm: 'vor', beine: true }); balken(s, 'M2 -13L13 -9', V.holz, 1.4); });
// ---------- Tiere ----------
const schaf = (s, { wolle = V.wolle, gesicht = '#4a3a3a', ab = false, horn = false }) => {
  schatten(s, 10); L(s, 'M-5 -5V0M-1 -5V0M4 -5V0M7 -5V0', INK, 2.6);
  P(s, 'M-9 -8C-12 -12 -7 -16 -4 -14C-3 -18 4 -18 5 -15C10 -17 13 -11 10 -9C13 -5 7 -2 4 -4C1 -1 -5 -2 -5 -4C-10 -3 -12 -7 -9 -8Z', wolle, 1.6);
  flat(s, 'M-8 -6C-3 -3 6 -4 10 -8C10 -3 -4 -1 -8 -6Z', V.schatten, .2);
  const hx = -11, hy = ab ? -5 : -13; s.ell(hx, hy, 3.6, 3, gesicht, { stroke: INK, sw: 1.4 }); s.ell(hx + 2.8, hy - 2, 1.2, 2.2, gesicht, { stroke: INK, sw: 1 }); s.circ(hx - 1, hy - .6, .7, V.cr);
  s.circ(hx + 2, hy - 3.4, 2.6, wolle, { stroke: INK, sw: 1.1 });
  if (horn) { L(s, `M${hx + 1} ${hy - 3}c5 -5 9 1 4 3`, INK, 3.4); L(s, `M${hx + 1} ${hy - 3}c5 -5 9 1 4 3`, V.ockerL, 1.4); }
};
fig('schaf', (s) => schaf(s, {}));
fig('schaf-frisst', (s) => schaf(s, { ab: true }));
fig('schaf-dunkel', (s) => schaf(s, { wolle: '#8a6a5a', gesicht: '#3a2a2a', ab: true }));
fig('widder', (s) => schaf(s, { horn: true }));
fig('lamm', (s) => { s.add('<g transform="scale(.66)">'); schaf(s, { gesicht: '#6a5048' }); s.add('</g>'); });
fig('hund', (s) => { schatten(s, 8); L(s, 'M-4 -4V0M4 -4V0', INK, 2.6); P(s, 'M-6 -7C-4 -11 4 -10 6 -8L10 -12L9 -6C7 -2 -4 -2 -6 -7Z', '#c4863c'); s.circ(-7, -10, 3.4, '#d89a4c', { stroke: INK, sw: 1.4 }); P(s, 'M-9 -12L-9 -16L-6 -13Z', '#8a5a2c', 1.1); s.circ(-8, -10.4, .7, INK); });
fig('katze', (s) => { s.ell(1, 0, 10, 3, V.schatten, { op: .28 }); P(s, 'M-8 -1C-9 -9 4 -11 8 -5C10 -2 7 0 3 0H-6Z', '#e0903a'); s.circ(-6, -7, 4.2, '#e8a04a', { stroke: INK, sw }); P(s, 'M-10 -9L-9.6 -13.4L-6.4 -10.6ZM-5 -11L-2.4 -13.4L-2.4 -8.6Z', '#e8a04a', 1.3); L(s, 'M-8.4 -7h1.8M-5 -7h1.8M0 -9l1 3M3.6 -8l1 3', INK, 1.2); });
fig('vogel', (s) => { s.ell(1, 0, 5, 1.8, V.schatten, { op: .28 }); L(s, 'M-1 -2V0M2 -2V0', INK, 1.3); P(s, 'M-6 -7C-4 -10 0 -8 2 -7L8 -8L5 -4C3 -1 -3 -1 -4 -4Z', V.koralleL, 1.5); s.circ(-4.4, -8, 2.8, V.cr, { stroke: INK, sw: 1.5 }); flat(s, 'M-7 -8.4L-10 -7.4L-7 -6.6Z', V.ocker); s.circ(-5, -8.4, .7, INK); });
fig('vogel-flug', (s) => P(s, 'M-11 -3C-6 -9 -2 -5 0 -1C2 -5 6 -9 11 -3C6 -5 3 -2 0 3C-3 -2 -6 -5 -11 -3Z', V.cr, 1.5));
for (const [n, c] of [['falter-gelb', V.ockerL], ['falter-pink', '#e4489a'], ['falter-blau', '#4aa8e8']]) fig(n, (s) => { P(s, 'M0 0C-3 -7 -10 -6 -7 -1C-9 3 -3 5 0 0C3 5 9 3 7 -1C10 -6 3 -7 0 0Z', c, 1.3); L(s, 'M0 -3V3', INK, 1.6); });
// ---------- Stoff, Licht, Wasser, Klang ----------
for (const [n, c, d] of [['wimpel-koralle', V.koralle, V.ockerL], ['wimpel-moos', V.moos, V.cr], ['wimpel-petrol', V.petrolL, V.ockerL], ['wimpel-ocker', V.ocker, V.pflaume]]) fig(n, (s) => { P(s, 'M0 0C5 -2 9 2 15 1L12 4L16 7C10 7 5 5 0 8Z', c, 1.3); L(s, 'M1 4C5 3 8 5 13 4', d, 1.6); });
for (const [n, c, d] of [['tuch-koralle', V.koralle, V.ockerL], ['tuch-petrol', V.petrolL, V.cr], ['tuch-ocker', V.ockerL, V.koralle], ['tuch-pflaume', V.pflaume, V.ockerL]]) fig(n, (s) => { P(s, 'M-5 0H5L6 13Q0 10 -6 14Z', c, 1.4); L(s, 'M-5 9Q0 7 5 9', d, 1.6); s.ell(-4, 0, 1.2, 2, V.holz); s.ell(4, 0, 1.2, 2, V.holz); });
fig('laterne', (s) => { s.circ(0, 7, 11, V.feuerL, { op: .3 }); L(s, 'M0 0V3', INK, 1.4); P(s, 'M-4 3H4L5 10Q0 14 -5 10Z', V.ockerL, 1.5); s.ell(0, 7, 2, 3, '#fff3c0'); L(s, 'M-4 3H4', V.koralle, 2.4); });
fig('feuer', (s) => { for (const [w, h, c] of [[7, 16, V.feuer], [4.6, 11, V.feuerL], [2.4, 6, '#fff0b0']]) flat(s, `M0 ${-h}Q${w * .2} ${-h * .6} ${w} -4Q${w * .8} 1 0 1Q${-w * .8} 1 ${-w} -4Q${-w * .6} ${-h * .4} 0 ${-h}Z`, c); });
fig('rauch', (s) => { for (const [x, y, r] of [[0, 0, 10], [-6, 3, 7], [6, 2, 7], [1, -6, 6]]) for (let i = 0; i < 3; i++) s.ell(x, y, r * (1 - i * .24), r * .85 * (1 - i * .24), '#fff4ea', { op: .2 }); });
fig('wasserstrich', (s) => L(s, 'M-6 0q6 -2.4 12 0', '#ffffff', 2.2, .9));
fig('gischt', (s) => { for (const [x, y, r] of [[0, 0, 9], [-9, 2, 6], [9, 1, 7], [2, -6, 5]]) { s.ell(x, y, r, r * .66, '#ffffff', { op: .55 }); s.ell(x - 1, y - 1, r * .55, r * .36, '#ffffff', { op: .7 }); } });
fig('funkel', (s) => flat(s, 'M0 -6Q.8 -.8 6 0Q.8 .8 0 6Q-.8 .8 -6 0Q-.8 -.8 0 -6Z', '#ffffff'));
fig('seerosenring', (s) => s.ell(0, 0, 9, 4, 'none', { stroke: V.wasserL, sw: 1.6 }));
fig('fisch', (s) => { P(s, 'M-7 0C-3 -4 4 -3 6 0L10 -3V3L6 0C4 3 -3 4 -7 0Z', V.koralleL, 1.3); s.circ(-4, -.6, .8, INK); });
// Klang: drei Boegen, die vom Stein zum Ohr laufen (Art 'ring', zeigt "sie hoeren zu")
fig('klang', (s) => { for (const [r, o] of [[4, 1], [8, .85], [12, .6]]) { L(s, `M${-r * .7} ${-r * .7}Q${-r * 1.25} 0 ${-r * .7} ${r * .7}`, INK, 3, o * .55); L(s, `M${-r * .7} ${-r * .7}Q${-r * 1.25} 0 ${-r * .7} ${r * .7}`, V.rune, 1.6, o); } });
fig('bluetenblatt', (s) => s.path('M-4 0C-2 -4 3 -3 4 0C2 3 -2 3 -4 0Z', '#f06aa8', { stroke: '#aa2a6c', sw: 1 }));
fig('gluehwurm', (s) => { s.circ(0, 0, 6, '#ffe890', { op: .3 }); s.circ(0, 0, 2, '#fffbd0'); });
// ---------- Bauten und Bodenschmuck (statisch in der Szene) ----------
const mk = (fn) => (...a) => { const s = new S(); fn(s, ...a); return s.toString(); };
// runde Steinhuette mit Grasdach; (x,y) = Fuss Mitte, k = Massstab (k=1: 52 x 46 px)
export const huette = mk((s, x, y, k = 1, o = {}) => {
  const { tuer = V.koralle, seed = Math.abs(Math.round(x * 7 + y)) } = o, q = rng(seed);
  s.add(`<g transform="translate(${x} ${y}) scale(${k})">`);
  s.ell(8, 1, 34, 9, V.schatten, { op: .32 });
  P(s, 'M-24 -20V-4C-18 3 18 3 24 -4V-20Z', V.steinL, 2.6); flat(s, 'M8 -18H22V-5C18 -2 13 0 8 0Z', V.steinD, .45);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x0 = -22 + i * 8 + (r % 2) * 4, y0 = -16 + r * 6; if (x0 > 18) continue; P(s, `M${x0} ${y0}q3 -2 6 0q1 3 -1 4q-3 1 -5 0q-1 -2 0 -4z`, q() < .4 ? V.stein : '#ddd5c4', 1); }
  P(s, 'M-30 -17C-30 -30 -18 -46 0 -46C18 -46 30 -30 30 -17C20 -12 10 -19 0 -15C-10 -19 -20 -12 -30 -17Z', V.gras, 2.6);
  flat(s, 'M-25 -22C-22 -34 -12 -43 0 -43C-8 -36 -12 -28 -13 -19C-18 -20 -22 -20 -25 -22Z', V.grasL);
  flat(s, 'M8 -43C22 -38 28 -27 28 -19C22 -16 16 -18 12 -18C14 -26 13 -36 8 -43Z', V.schatten, .25);
  for (let i = 0; i < 9; i++) s.circ(-20 + q() * 40, -40 + q() * 20, 1.7, ['#ffe066', '#ff6fae', '#fff6e4'][i % 3], { stroke: INK, sw: .7 });
  P(s, 'M-4 -46h8v-6h-8z', V.stein, 1.6);
  P(s, 'M-9 1V-10Q-2 -19 5 -10V1Z', tuer, 2); s.circ(2, -6, 1.2, V.ockerL);
  s.circ(14, -10, 4.2, '#ffd56a', { stroke: INK, sw: 1.8 }); L(s, 'M14 -14v8M10 -10h8', INK, 1);
  s.add('</g>');
});
// Steinkran: Dreibein, Seil, haengender Block
export const kran = mk((s, x, y, k = 1) => { s.add(`<g transform="translate(${x} ${y}) scale(${k})">`); s.ell(6, 1, 24, 7, V.schatten, { op: .3 });
  balken(s, 'M-18 0L0 -48L18 0M0 -48L6 4', V.holz, 3); balken(s, 'M-11 -18L11 -18', V.holzD, 1.8);
  L(s, 'M0 -46V-24M0 -24L-8 -17M0 -24L8 -17', INK, 3); L(s, 'M0 -46V-24M0 -24L-8 -17M0 -24L8 -17', V.crD, 1.4);
  P(s, 'M-10 -17H9V-6H-10Z', V.steinL, 2.2); flat(s, 'M1 -16H8V-7H1Z', V.steinD, .5); L(s, 'M-6 -14l4 5M-2 -14l-4 5', V.pet, 1.4); s.add('</g>'); });
// Werkstueck: halb behauener Block mit Rune, Splitter, Meissel
export const block = mk((s, x, y, k = 1) => { s.add(`<g transform="translate(${x} ${y}) scale(${k})">`); s.ell(5, 1, 20, 5, V.schatten, { op: .3 });
  P(s, 'M-12 0L-13 -14L-4 -19L12 -16L12 0Z', V.steinL, 2.4); flat(s, 'M3 -15L11 -15V-1H3Z', V.steinD, .45); L(s, 'M-8 -12h7l-7 7h7', V.pet, 1.8);
  for (const [a, b] of [[-19, 0], [-16, 4], [16, 2], [19, -2]]) P(s, `M${a} ${b}l4 -3l2 3z`, V.steinL, 1); balken(s, 'M14 2L24 -4', V.holz, 1.4); s.add('</g>'); });
export const seilrolle = mk((s, x, y) => { for (const r of [8, 5.4, 2.8]) { s.ell(x, y, r, r * .5, 'none', { stroke: INK, sw: 3 }); s.ell(x, y, r, r * .5, 'none', { stroke: '#e0bc78', sw: 1.4 }); } L(s, `M${x + 8} ${y}q8 0 10 5`, INK, 3); L(s, `M${x + 8} ${y}q8 0 10 5`, '#e0bc78', 1.4); });
export const cairn = mk((s, x, y, k = 1) => { s.ell(x + 3, y + 1, 9 * k, 3, V.schatten, { op: .3 }); let yy = y; for (const [w, h, c] of [[8, 4.6, V.stein], [6, 3.8, V.steinL], [4.4, 3, V.petL], [3, 2.4, V.cr]]) { s.ell(x, yy - h * k, w * k, h * k, c, { stroke: INK, sw: 1.6 }); yy -= h * 1.6 * k; } });
// Schafpferch: Trockensteinbogen (hinten)
export const pferch = mk((s, x, y, rx, ry) => { for (let i = 0; i <= 14; i++) { const a = Math.PI + i / 14 * Math.PI, px = x + Math.cos(a) * rx, py = y + Math.sin(a) * ry; s.ell(px, py, 7, 5, i % 2 ? V.stein : V.steinL, { stroke: INK, sw: 1.6 }); } });
export const pfosten = mk((s, x0, x1, y) => { for (const x of [x0, x1]) balken(s, `M${x} ${y + 22}V${y - 4}`, V.holz, 2); L(s, `M${x0} ${y}Q${(x0 + x1) / 2} ${y + 6} ${x1} ${y}`, INK, 1.8); });
export const feuerstelle = mk((s, x, y) => { s.ell(x, y + 1, 12, 5, V.steinD, { stroke: INK, sw: 1.8 }); for (let i = 0; i < 7; i++) s.circ(x + Math.cos(i * .9) * 9, y + 1 + Math.sin(i * .9) * 3.6, 2.5, V.steinL, { stroke: INK, sw: 1 }); s.ell(x, y, 6, 2.4, V.holzD); });
// Bluetengruppe: flach, bebaubar
export const blueten = mk((s, x, y, col, n = 6, sp = 14) => { const q = rng(Math.abs(Math.round(x * 13 + y * 7)) + 1); for (let i = 0; i < n; i++) { const a = x + (q() - .5) * sp * 2, b = y + (q() - .5) * sp; L(s, `M${a} ${b + 4}v-3`, '#3f6a30', 1.4);
  for (let j = 0; j < 5; j++) s.circ(a + Math.cos(j * 1.257) * 2.2, b + Math.sin(j * 1.257) * 2.2, 1.9, col, { stroke: INK, sw: .6 }); s.circ(a, b, 1.3, col === '#ffd23a' ? '#8a4a1c' : '#ffe066'); } });
export const bruecke = mk((s, x, y, w) => { s.ell(x, y + 6, w * .6, 5, V.schatten, { op: .28 }); P(s, `M${x - w / 2} ${y + 4}Q${x} ${y - 14} ${x + w / 2} ${y + 4}L${x + w / 2} ${y - 3}Q${x} ${y - 21} ${x - w / 2} ${y - 3}Z`, V.steinL, 2.2); for (let i = 1; i < 5; i++) L(s, `M${x - w / 2 + i * w / 5} ${y - 4 - Math.sin(i / 5 * Math.PI) * 9}v7`, V.steinD, 1.6); });
export const BAUTEN = { huette: huette(0, 0), kran: kran(0, 0), block: block(0, 0), cairn: cairn(0, 0), seilrolle: seilrolle(0, 0), feuerstelle: feuerstelle(0, 0) };
