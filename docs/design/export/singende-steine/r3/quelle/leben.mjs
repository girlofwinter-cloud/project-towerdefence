// Belebte Teile der singenden Steine (Steinlauscher). Eine Liste, Bewegung in ../../steinlauscher/pose.mjs.
import { liste } from '../../steinlauscher/akteure.mjs';
import { SIEBEN } from './stones.mjs';
const { A, add, mensch, lauscht, meissel, rauch, gang, schaf, ph } = liste(91);
const H = { hide: true };
// Lauschende an vier der sieben Steine und an der Klangscheibe
const T = ['ocker', 'koralle', 'petrol', 'moos'];
[0, 2, 4, 6].forEach((n, i) => { const st = SIEBEN[n]; lauscht(T[i], st.x - 14, st.y + 6, 1, H); });
lauscht('koralle', 466, 196, 1, H); lauscht('petrol', 597, 196, -1, H);
// Kind an der klopfenden Riesenhand, Lauschende am liegenden Riesenstein
mensch('kind', 786, 566, { amp: .09, p: 1.8, ...H }); lauscht('ocker', 290, 608, 1, H);
// Steinmetze
meissel(346, 286, 1, H);
meissel(668, 434, 1, H);
// Lager und Dorf
mensch('spinnerin', 62, 594, H); mensch('floete', 128, 590, { sx: -1, ...H }); add('jubelt-koralle', 100, 608, 'huepfen', { p: 2.8, ph: ph(), amp: 3, ...H });
add('feuer', 108, 587, 'flackern', { p: .7, ph: 0 }); rauch(80, 522);
mensch('steht-petrol', -12, 366, H); mensch('steht-ocker', 910, 318, H); mensch('traegerin', 900, 540, H);
rauch(-42, 298); rauch(936, 258); rauch(942, 486, 2);
add('katze', -72, 462, 'atmen', { p: 3.4, ph: 2, amp: .06 });
// Hirten
gang('hirte', [[-36, 150 + 70], [-44, 290], [-26, 330]], 7, .3, H);
gang('hirtin', [[868, 380], [862, 450], [872, 530], [866, 600]], 8, .55, H);
// Herden: Pferch, Buschreihe, Raender
schaf('schaf-frisst', 866, 424); schaf('schaf', 892, 416); schaf('lamm', 878, 434);
schaf('schaf', 76, 210, H); schaf('schaf-frisst', 122, 208, H); schaf('lamm', 100, 208, H);
schaf('schaf-frisst', 484, 290, H); schaf('lamm', 530, 288, H);
schaf('widder', -8, 500, { sx: -1 }); schaf('schaf-dunkel', 964, 620);
add('hund', 858, 436, 'atmen', { p: 3, ph: 1, amp: .05, sx: -1 });
// Stoff
[['tuch-koralle', -96], ['tuch-ocker', -80], ['tuch-petrol', -64]].forEach(([n, x], i) => add(n, x, 503, 'wiegen', { p: 3, ph: i * 1.3, amp: 8 }));
add('wimpel-ocker', 44, 540, 'wehen', { p: 2.2, ph: 1 }); add('wimpel-koralle', 936, 258, 'wehen', { p: 2.4, ph: 2 });
// Wasser
const L = [[-20, 236], [6, 290], [-6, 350], [24, 410], [2, 470], [-28, 530], [-18, 600]], R = [[962, 90], [930, 170], [950, 240], [906, 330], [930, 420], [902, 500], [928, 580], [912, 660]];
for (const [pts, n] of [[L, 6], [R, 8]]) for (let i = 0; i < n; i++) add('wasserstrich', 0, 0, 'fliessen', { pts, v: 18, ph: i / n, s: .75, al: .85 });
add('seerosenring', -24, 608, 'ring', { p: 3, ph: 0 }); add('seerosenring', 916, 350, 'ring', { p: 2.6, ph: .5 });
add('fisch', -18, 608, 'kreisen', { p: 9, ph: 0, rx: 18, ry: 5, dreh: true, s: .8 });
// Falter, Gluehwuermchen, Vogelschwarm
[[110, 310, 'gelb'], [560, 560, 'blau'], [730, 196, 'pink']].forEach(([x, y, c], i) => add('falter-' + c, x, y, 'flattern', { p: 8 + i, ph: ph(), rx: 20, ry: 10, s: .8 }));
[[-60, 560], [20, 470], [940, 600], [880, 180], [200, 620], [-30, 300]].forEach(([x, y]) => add('gluehwurm', x, y, 'kreisen', { p: 9, ph: ph(), rx: 14, ry: 8, luft: true }));
for (let i = 0; i < 4; i++) add('vogel-flug', -80, 300, 'schwarm', { p: 23, i, dx: 760, dy: -260, luft: true });
export { A };
