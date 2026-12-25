// Belebte Teile der Runentore (Steinlauscher). Eine Liste, Bewegung in ../../steinlauscher/pose.mjs.
// hide: true = zieht sich waehrend einer Welle zurueck.
import { liste } from '../../steinlauscher/akteure.mjs';
const { A, add, mensch, lauscht, meissel, rauch, gang, schaf, ph } = liste(77);
const H = { hide: true };
// Lauschende an den Kreissteinen (Hindernisse)
lauscht('petrol', 140, 244, 1, H); lauscht('ocker', 203, 244, -1, H);
lauscht('koralle', 420, 162, 1, H); lauscht('moos', 481, 162, -1, H);
lauscht('ocker', 462, 296, 1, H);
lauscht('moos', 700, 254, 1, H);
// Steinmetze: gestuerzter Stein und Ruine
meissel(131, 416, 1, H);
meissel(724, 410, 1, H);
mensch('seilzieher', 766, 408, { sx: -1, ...H }); mensch('traegerin', 188, 404, H);
// Haustueren und Feuer
mensch('spinnerin', 36, 190, H); mensch('steht-petrol', 18, 600, { s: .95, ...H }); add('jubelt-koralle', 44, 608, 'huepfen', { p: 2.8, ph: ph(), amp: 3, ...H }); mensch('steht-ocker', 884, 326, H);
add('feuer', 33, 589, 'flackern', { p: .7, ph: 0 });
rauch(6, 144); rauch(884, 262); rauch(16, 540, 2);
// Hirten: je ein Gang am Rand
gang('hirte', [[-14, 214], [16, 290], [-16, 360], [4, 420]], 8, .2, H);
gang('hirtin', [[896, 340], [880, 410], [902, 466]], 8, .6, H);
// Herden: Pferch rechts, Raender, Inseln
schaf('schaf-frisst', 858, 546); schaf('schaf', 886, 536); schaf('lamm', 872, 556);
schaf('schaf-frisst', 2, 236); schaf('lamm', 30, 244);
schaf('schaf', 424, 444, H); schaf('lamm', 442, 450, H);
schaf('schaf-frisst', -170, 254); schaf('widder', 1124, 400, { sx: -1 }); schaf('schaf-dunkel', -128, 594);
add('hund', 864, 576, 'atmen', { p: 3, ph: 1, amp: .05, sx: -1 });
add('katze', 724, 368, 'atmen', { p: 3.4, ph: 2, amp: .06 });
// Stoff an Leinen
[['tuch-koralle', -16], ['tuch-ocker', 0], ['tuch-petrol', 16]].forEach(([n, x], i) => add(n, x, 95, 'wiegen', { p: 3, ph: i * 1.3, amp: 8 }));
add('wimpel-koralle', 24, 154, 'wehen', { p: 2.2, ph: 0 }); add('wimpel-ocker', 728, 352, 'wehen', { p: 2.4, ph: 2 });
// Wasserfaelle in den Rissen
for (const x of [312, 630]) { for (let i = 0; i < 7; i++) add('wasserstrich', 0, 0, 'fliessen', { pts: [[x - 2, 56], [x, 200], [x + 2, 360], [x, 500], [x + 2, 620]], v: 74, ph: (i + (x > 400 ? .5 : 0)) / 7, s: .62, al: .85 });
  add('gischt', x, 628, 'atmen', { p: 1.8, ph: x, amp: .12 }); }
// Voegel und Falter
add('vogel', 46, 340, 'atmen', { p: 3, ph: 0, amp: .08 });
[[60, 120, 'gelb'], [880, 210, 'pink'], [110, 540, 'blau']].forEach(([x, y, c], i) => add('falter-' + c, x, y, 'flattern', { p: 8 + i, ph: ph(), rx: 20, ry: 10, s: .8 }));
for (let i = 0; i < 4; i++) add('vogel-flug', -80, 260, 'schwarm', { p: 23, i, dx: 700, dy: -230, luft: true });
export { A };
