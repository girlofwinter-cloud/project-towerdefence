// Mondspiegel Runde 4: das Quellenvolk ist das Publikum des Mondtheaters. Steinbauten aus dem Gelaende, kein Fluss, keine Wiesenflecken.
import * as G from './volk/gemein.mjs';
import * as KT from './kit.mjs';
const { S, C, INK, str, hauch, ln, ink, flat, nacht, stand, krugreihe, segel } = G;
export const gruen = () => str((s) => { // nur der Nachtton auf dem Boden
  flat(s, 'M-340 130H1240V680H-340Z', '#3b3a9a', .14);
  hauch(s, 800, 250, 300, 190, '#6a48b0', .12, 8); hauch(s, 780, 600, 260, 140, '#b0407a', .08, 8);
  flat(s, 'M-340 -10H1240V70H-340Z', '#5a6488', .2);
});
// Plaetze auf den Sitzreihen im Rand: bogen(k) wie teil1 (Mitte 450/522)
const sitz = (k, a) => { const t = a * Math.PI / 180, rx = 126 + k * 67, ry = 92 + k * 46; return [Math.round(450 + Math.cos(t) * (rx - 3)), Math.round(522 + Math.sin(t) * (ry - 3))]; };
export const PUBLIKUM = [
  ...[183, 188, 193].map((a) => sitz(5, a)), ...[184.5, 189.5, 194.5].map((a) => sitz(6, a)), ...[186, 190].map((a) => sitz(7, a)),
  ...[357, 352, 347].map((a) => sitz(5, a)), ...[355.5, 350.5, 345.5].map((a) => sitz(6, a)), ...[354, 350].map((a) => sitz(7, a))];
const TUCH = [C.wine, C.terra, '#23899a'];
export const LAMPEN = []; // Laternen an den Girlanden
const BOGEN = [[-66, 432, 26, 436], [874, 436, 966, 432]]; // Mastpaare [x0, y0, x1, y1] (Fusspunkte)
export const dorf = () => {
  const bauten = str((s) => {
    PUBLIKUM.forEach(([x, y], i) => KT.matte(s, x, y + 1, TUCH[(i * 2) % 3], 19));
    // Sonnensegel = Theatersegel zwischen zwei Steinmasten
    BOGEN.forEach(([x0, y0, x1, y1], i) => { KT.mast(s, x0, y0, 76); KT.mast(s, x1, y1, 76); KT.segeltuch(s, x0, y0 - 78, x1, y1 - 78, i ? '#23899a' : C.wine); });
    // Ausschank links unten, Maskenstand rechts unten
    KT.podest(s, -22, 588, 92, 40, 10); stand(s, -28, 590, C.wine, 'krug'); krugreihe(s, 6, 604, 2);
    KT.podest(s, 924, 588, 96, 40, 10); KT.masken(s, 920, 592); krugreihe(s, 946, 606, 2);
    // nur breit: Schauspielerhaeuser auf Terrassen
    KT.podest(s, -206, 476, 110, 46, 12); KT.steinhaus(s, -220, 474, 64, 48, C.wine);
    KT.podest(s, 1106, 476, 110, 46, 12); KT.steinhaus(s, 1120, 474, 64, 48, '#23899a');
    for (const [a, b, n] of [[-340, -175, 21], [-50, 985, 4], [1130, 1240, 8]]) KT.gang(s, a, b, 636, n, .42);
  });
  const licht = str((s) => {
    for (const [x, y, w, h] of [[-220, 474, 64, 48], [1120, 474, 64, 48]]) { const wx = x + w * .14, wy = y - h * .66; hauch(s, wx + 5, wy + 5, 22, 17, C.sun, .55, 5); s.path(`M${wx} ${wy}h10v11h-10Z`, '#ffd86a', { stroke: INK, sw: 2 }); }
    // warmes Licht nur an den Gruppen
    for (const [x, y] of [[-20, 462], [920, 462], [-22, 578], [920, 578], [-20, 368], [920, 368]]) hauch(s, x, y, 52, 32, '#ff9a3c', .26, 7);
  });
  return nacht(bauten, [.82, .75, .74]) + licht;
};
export const FIG = {};
const tag = ['steht-wein', 'steht-terra', 'steht-tuerkis', 'sitzt-wein', 'sitzt-terra', 'sitzt-tuerkis', 'jubelt-wein', 'jubelt-terra', 'traegerin', 'traeger', 'pilger', 'deuterin', 'kind', 'toepfer', 'katze', 'katze-schwanz', 'wimpel-wein', 'wimpel-terra'];
for (const n of tag) FIG['n-' + n] = nacht(G.F[n], [.8, .8, .94]);
for (const n of ['herdfeuer', 'rauch-warm', 'laterne']) FIG[n] = G.F[n];
FIG.himmelslampe = str((s) => { s.circ(0, 0, 11, '#ffb050', { op: .3 }); s.path('M-5 -6Q0 -9 5 -6L4 5H-4Z', '#ff9a3c', { stroke: INK, sw: 1.3 }); s.ell(0, 1, 2.2, 3.6, '#fff0b0'); });
FIG.gluehwurm = str((s) => { s.circ(0, 0, 6, '#d8ff8a', { op: .28 }); s.circ(0, 0, 2.2, '#f4ffc0'); });
const L = G.liste(11); export const A = L.A;
// Publikum: sitzt zum Spiegel gewandt, jeder Dritte jubelt ab und zu
PUBLIKUM.forEach(([x, y], i) => {
  const c = ['wein', 'terra', 'tuerkis'][i % 3];
  if (i % 7 === 3) L.add('n-jubelt-' + (i % 2 ? 'wein' : 'terra'), x, y, 'huepfen', { p: 3 + (i % 3) * .4, ph: i, amp: 4 });
  else L.mensch('n-sitzt-' + c, x, y);
});
// Laternen an den Segelmasten
BOGEN.forEach(([x0, y0, x1, y1]) => [.2, .5, .8].forEach((u, i) => L.add('laterne', Math.round(x0 + (x1 - x0) * u), Math.round(y0 - 78 + (y1 - y0) * u + Math.sin(Math.PI * u) * 14 + 18), 'wiegen', { p: 3.4 + i * .4, ph: i * 1.7, amp: 6 })));
// an den Orten im Feld: Dreifuss, Nabelstein, Pilgerzelt, Kruege
L.mensch('n-deuterin', 690, 488, { p: 4.2 });
L.mensch('n-sitzt-wein', 334, 488);
L.mensch('n-steht-tuerkis', 560, 570); L.mensch('n-kind', 578, 571, { amp: .09 });
L.mensch('n-toepfer', 340, 567);
L.rauch(690, 432);
// Ausschank und Masken
L.mensch('n-steht-terra', -4, 594); L.mensch('n-pilger', 22, 598, { sx: -1 }); L.add('n-katze', -52, 604, 'atmen', { p: 3, ph: 2, amp: .06 });
L.mensch('n-steht-wein', 894, 596); L.mensch('n-kind', 960, 598, { amp: .09 });
L.add('herdfeuer', 960, 570, 'flackern', { p: .7, ph: 1, s: .6 });
L.mensch('n-steht-tuerkis', -192, 492); L.mensch('n-steht-wein', 1092, 492);
// Laternenzug unten: eine Gruppe, dicht hintereinander
[['n-pilger', 0], ['n-kind', .017], ['n-traegerin', .034], ['n-pilger', .052], ['n-traeger', .5], ['n-pilger', .518]].forEach(([n, p]) => L.add(n, 0, 0, 'gehen', { pts: [[-330, 636], [120, 638], [450, 635], [760, 638], [1230, 636]], v: 12, ph: p }));
[[-112, 330, 0], [1010, 320, .5]].forEach(([x, y, ph]) => L.add('himmelslampe', x, y, 'steigen', { p: 16, ph, h: 130, drift: 26, al: 1, s: 1.3, luft: true }));
[[-90, 560], [990, 540], [-200, 540], [1100, 550]].forEach(([x, y], i) => L.add('gluehwurm', x, y, 'flattern', { p: 8 + (i % 4), ph: L.ph(), rx: 20, ry: 11, luft: true }));
G.rueckzug(A);
for (const a of A) if (a.fig === 'n-katze') a.hide = false;
