// Oger-König: Formen 1:1 aus src/figures.js (TROLL + Krone, Box 96 x 104), nur groß und fein gemalt. Arme unter Schulterplatten und Armschienen, geschlossene ruhige Fäuste (Finger nur angedeutet).
import { K, P, L, E, G, lin, rad, svg, gripHand, fistHand } from './lib.mjs';
const S = 7.6; // px je Figur-Einheit; Figur-Punkt (48, -6) liegt bei (318, 30)
const defs = (evil) => [
  lin('body', evil ? ['#c5704a', '#a4542f', '#843b2c', '#592a29'] : ['#da8a5c', '#c0704a', '#b5663e', '#85442f']),
  lin('head', evil ? ['#d48257', '#b86240', '#964731', '#6b302b'] : ['#eea777', '#d4855a', '#c6744a', '#9a5138'], .3, 0, .65, 1),
  // Arme: gleicher Verlauf wie der Rumpf in Figur-Koordinaten, damit an der Schulter keine Naht entsteht
  `<linearGradient id="arm" gradientUnits="userSpaceOnUse" x1="14" y1="34" x2="66" y2="86">${(evil ? ['#c5704a', '#a4542f', '#843b2c', '#592a29'] : ['#da8a5c', '#c0704a', '#b5663e', '#85442f']).map((c, i) => `<stop offset="${(i / 3).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`,
  lin('iron', evil ? ['#9aa5b4', '#6c7686', '#4d5566'] : ['#aab5c3', '#8994a3', '#7d8896', '#57606f']),
  lin('legs', ['#a35a39', '#8a4a2e', '#5a2e24']),
  lin('horn', ['#fffbe8', '#f2e3b8', '#c7a777'], .2, 0, .8, 1),
  lin('gold', ['#ffe9a3', '#f2c14e', '#d0963a', '#96591f'], .15, .05, .75, .96),
  lin('leather', ['#a56a3e', '#7a472c', '#4b2a20']),
  lin('wood', ['#9a6c42', '#7a5230', '#4d3120'], 0, 0, 1, 1),
  rad('cheek', '#e05a48', .45), rad('shine', '#ffd9a8', .6), rad('yel', '#ffe266', .9), rad('red', '#d8301c', .5),
];
const O = .62; // Kontur in Einheiten (rund 4,7 px)

export function ogre(mood) {
  const evil = mood === 'boese';
  let b = '';

  // ---- Beine ----
  b += P('M26 76 L22 98 H42 L42 78 M56 78 L56 98 H76 L70 76', 'url(#legs)', K, O);
  b += L('M29 88 L27 96 M63 88 L64 96', '#4a2620', .5);

  // ---- Rumpf ----
  b += P('M14 44 Q10 84 48 86 Q86 84 82 44 Q70 28 48 28 Q26 28 14 44 Z', 'url(#body)', K, O + .08);
  b += P('M14.6 45 Q11 70 27 80 Q19 66 19.6 54 Q20 43 27 35 Q19 38 14.6 45Z M81.4 45 Q85 70 69 80 Q77 66 76.4 54 Q76 43 69 35 Q77 38 81.4 45Z', '#5e2627', null, 0, 'opacity=".4"');
  b += L('M18.5 42.5 Q24 35 32 32 M77.5 42.5 Q72 35 64 32', evil ? '#ea9a6c' : '#ffc08a', 1) + L('M25 70 Q35 75 46 75 M71 70 Q61 75 50 75', '#7a3629', .5, 'opacity=".75"');
  b += L('M27 66 Q37 70 46 66 M69 66 Q59 70 50 66', '#e2946a', .7, 'opacity=".55"');
  for (const [x, y, r] of [[21, 66, .55], [23.4, 68.6, .4], [72, 70, .5], [74.6, 66.4, .35], [40, 63.6, .3], [61, 64.4, .35]]) b += E(x, y, r, r * .85, '#7a3629', null, 0, 'opacity=".7"');
  // Ledergürtel mit Schnalle
  b += P('M15.8 68.6 Q48 79.6 80.2 68.6 L78.4 75 Q48 87 17.6 75 Z', 'url(#leather)', K, O);
  b += L('M17.4 70.4 Q48 81.2 78.6 70.4 M18.8 73.6 Q48 84.6 77.2 73.6', '#d7a268', .3, 'stroke-dasharray="1.1 1"');
  for (const [x, y] of [[24, 74.4], [32, 76.8], [64, 76.8], [72, 74.4]]) b += E(x, y, 1, 1, '#c7d0da', K, .25) + E(x - .3, y - .3, .3, .3, '#fff');
  b += P('M42.4 72.6 Q48 74 53.6 72.6 L53 82.4 Q48 84 43 82.4 Z', 'url(#gold)', K, .5) + P('M45 74.8 Q48 75.4 51 74.8 L50.6 80 Q48 80.8 45.4 80 Z', '#7a472c', K, .3) + L('M43.6 74 Q48 75 52.4 74', '#fff3bd', .4) + E(48, 77.5, 1.3, 1.3, '#d6483a', K, .28);

  // ---- Eisenband ----
  b += P('M18 50 Q30 38 48 42 Q66 38 78 50 L74 62 Q48 54 22 62 Z', 'url(#iron)', K, O);
  b += L('M20.4 49.6 Q31 40 48 43.8 Q65 40 75.6 49.6', '#e1e8f0', .65, 'opacity=".85"');
  b += P('M22.6 60.4 Q48 52.4 73.6 60.4 L74 62 Q48 54 22 62 Z', '#434b5b');
  b += L('M23 57.6 Q35 51.8 48 50.6 Q61 51.8 73 57.6', '#5b6474', .38) + L('M23 58.2 Q35 52.4 48 51.2 Q61 52.4 73 58.2', '#cfd8e2', .22);
  for (const x of [31.5, 64.5]) b += P(`M${x} 52.6 l2.2 2 l-2.2 2 l-2.2 -2 Z`, '#f2c14e', K, .24) + E(x - .5, 54.1, .34, .3, '#fff3bd');
  // die drei hellen Nieten-Striche aus dem Spiel
  const slat = (d, d2) => L(d, '#3d4455', 1.9) + L(d, '#c7d0da', 1.25) + L(d2, '#f4f8fc', .45);
  b += slat('M26 52 L30 60', 'M25.9 52.4 L28 56.6') + slat('M48 46 V56', 'M47.7 46.4 V51') + slat('M70 52 L66 60', 'M69.7 52.2 L68 55.6');
  for (const [x, y] of [[21.4, 52.6], [35, 45.2], [61, 45.2], [74.6, 52.6], [37, 53.8], [59, 53.8]])
    b += E(x, y + .2, 1.15, 1.15, '#414a5a') + E(x, y, .95, .95, '#c7d0da', K, .22) + E(x - .3, y - .3, .32, .28, '#fff');
  b += L('M40 47 l3 -1.6 M55 50 l3.6 1.4 M31 49 l2 -1', '#4b5364', .3);

  // ---- Arme: ganz unter Rüstung (Schulterplatte und Armschiene im Stil des Eisenbands), nur die Fäuste schauen heraus ----
  const skin = evil ? '#a04a33' : '#c2714b', hi = evil ? '#ea9a6c' : '#ffc08a';
  const arm = (d) => {
    // Punkte für den linken Arm; der rechte ist gespiegelt (x -> 96 - x)
    const X = (x) => (d < 0 ? x : 96 - x);
    const p = (s) => s.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => `${+X(+x).toFixed(2)} ${y}`);
    const rivet = (x, y) => E(X(x), y, .95, .95, '#c7d0da', K, .22) + E(X(x) - .3, y - .3, .3, .28, '#fff');
    // Armschiene: vom Ellbogen bis zum Handgelenk, mit Goldrand
    let s = P(p('M8.2 50 Q15 47.6 23 50.4 C22.4 55 21.6 60 20.8 64.4 Q15 67 9.6 65 C8.8 60 8.2 55 8.2 50 Z'), 'url(#iron)', K, O);
    s += L(p('M10.2 52 C10.2 56 10.8 60 11.4 63'), '#e1e8f0', .7, 'opacity=".85"') + L(p('M15.6 52 V61'), '#4b5364', .4) + L(p('M16.2 52.4 V61'), '#cfd8e2', .25);
    s += P(p('M9.3 60.8 Q15 63.2 21.4 60.4 L20.8 64.4 Q15 67 9.6 65 Z'), 'url(#gold)', K, O * .7);
    s += rivet(12.4, 55) + rivet(19, 55.4);
    // untere Lamelle der Schulterplatte
    s += P(p('M8 43 C7.4 47 7.4 51 7.8 54.4 Q15.4 50.4 24.4 53.6 L25 43 Z'), 'url(#iron)', K, O);
    s += L(p('M8.8 52.4 Q15.6 49 23.6 51.4'), '#e1e8f0', .5, 'opacity=".8"');
    s += rivet(11, 50.6) + rivet(21.4, 50.4);
    // obere Schulterplatte: Kuppel mit Goldrand und Raute wie auf dem Eisenband
    const dome = 'M30 33.6 C19 30.6 7.2 37.4 7 48.6 Q15.6 43.2 26.6 46.8 C26 41 27.2 36.8 30 33.6 Z';
    s += P(p(dome), 'url(#iron)', K, O);
    s += L(p('M25.4 34.6 C17.4 34.4 10.6 38.8 9.2 44.8'), '#f4f8fc', .8, 'opacity=".85"');
    s += P(p('M7 48.6 Q15.6 43.2 26.6 46.8 L26.4 43.8 Q15.8 40.4 7.4 45.2 Z'), 'url(#gold)', K, O * .7);
    s += P(p('M16.4 36 L18.7 38.2 L16.4 40.4 L14.1 38.2 Z'), '#f2c14e', K, .24) + E(X(16.4) - .5, 37.5, .36, .32, '#fff3bd');
    s += rivet(11.2, 42.4) + rivet(23.2, 39.6);
    return evil ? G(`translate(${d * .6} -1.4)`, s) : s;
  };
  // weicher Schatten der Arme auf Rumpf und Eisen
  b += L('M27 46 C25 52 24 58 22.6 66 M69 46 C71 52 72 58 73.4 66', '#2e1420', 2.4, 'opacity=".28"');
  b += arm(-1) + arm(1);
  // ---- Keule: der schräge Keil aus dem Spiel, wie dort VOR dem Arm, unten von der rechten Faust umschlossen ----
  let c = P('M78.6 75 L79.2 62 L81 25 L92.4 20.6 L85 62 L84 75 Q81.2 76.8 78.6 75 Z', 'url(#wood)', K, O);
  c += P('M92.4 20.6 L85 62 L82.8 62 L88.6 22.2 Z', '#3d2619', null, 0, 'opacity=".45"');
  c += P('M81.6 25.4 L91.4 21.6 L90.9 24 L81.5 27.6 Z', '#c29262');
  c += L('M82.6 30 Q82.6 40 81 50 M87.4 27 Q86 36 86.4 42 M84.4 43 Q83 50 82 56', '#3f2619', .42) + L('M82 29 Q81.2 38 80.4 46', '#cf9c66', .65);
  c += E(85.2, 36, 1.3, 2, '#5a3a24', K, .25) + L('M85.2 34.9 v2', '#cf9c66', .25);
  b += G(evil ? 'translate(81.5 69) rotate(1) scale(1 1.09) translate(-81.5 -69)' : '', c);
  // Fäuste direkt an den Armschienen; die rechte greift den Keulenschaft
  b += G('translate(14.8 69) scale(.8)', fistHand(skin, hi, .7));
  b += G('translate(81.2 69) scale(.8)', gripHand(skin, hi, .7));

  // ---- Kopf (mit Hörnern und Krone) ----
  let h = '';
  const hornL = P('M34 26 L28 8 L40 20 Z', 'url(#horn)', K, O) + L('M29.6 11 L33.4 22', '#fffef2', .55) + L('M31.4 15.2 q2 -.2 3.2 -1.2 M32.8 19 q2 0 3.6 -1.4', '#a8875c', .34);
  h += hornL + G('translate(96 0) scale(-1 1)', hornL);
  h += E(48, 30.6, 17.6, 16.6, '#5e2627', null, 0, 'opacity=".4"'); // Kopfschatten auf dem Eisen
  h += E(48, 28, 17, 17, 'url(#head)', K, O + .08);
  h += P('M31.8 27 Q31 40 43 44 Q35 38 35.6 30 Q36 20 41 14 Q33 18 31.8 27Z M64.2 27 Q65 40 53 44 Q61 38 60.4 30 Q60 20 55 14 Q63 18 64.2 27Z', '#6a2b29', null, 0, 'opacity=".36"');
  h += P('M31.7 21 Q39 17 48 18 Q57 17 64.3 21 Q60 13 48 12 Q36 13 31.7 21Z', '#6a2b29', null, 0, 'opacity=".4"'); // Kronenschatten
  h += E(36.6, 33, 4.6, 3.4, 'url(#cheek)') + E(59.4, 33, 4.6, 3.4, 'url(#cheek)') + E(48, 30, 5, 4, 'url(#shine)');
  if (evil) h += E(48, 27, 15, 9, 'url(#red)');

  const eye = (x, d) => {
    if (!evil) return E(x, 28.2, 4.5, 4.2, '#7a352c', null, 0, 'opacity=".45"') + E(x, 28, 3.7, 3.6, '#ffe266', K, .42) + E(x, 28.9, 3, 2.4, '#ffc93c')
      + E(x - d * .5, 28.3, 1.5, 1.8, '#2a1a17') + E(x - d * .5 - .55, 27.4, .7, .66, '#fffdf0') + E(x - d * .5 + .7, 29.3, .3, .3, '#fffdf0')
      + L(`M${x - 3.4} 32.8 Q${x} 34 ${x + 3.4} 32.8`, '#7d3830', .45);
    return E(x, 28.6, 7, 5.4, 'url(#yel)', null, 0, 'opacity=".55"') + P(`M${x - 4 * d} 27 L${x + 3.6 * d} 29.6 Q${x + 2.6 * d} 32 ${x - .6 * d} 31.6 Q${x - 4 * d} 30.8 ${x - 4 * d} 27Z`, '#ffe266', K, .45)
      + E(x - .2 * d, 29.6, .85, 1.3, '#2a1a17') + E(x - .5 * d - .2, 29, .34, .34, '#fffdf0') + L(`M${x - 3.4} 33.4 Q${x} 34.6 ${x + 3.4} 33.4`, '#5c2428', .5);
  };
  h += eye(41, -1) + eye(55, 1);
  // Brauen: die zwei dunklen Striche aus dem Spiel; gemütlich entspannt und hochgezogen, böse steil
  const brow = (d) => P(d, '#3a2024', K, .34);
  h += evil
    ? brow('M34.6 20.6 Q36 19.6 38 20.8 L45.4 25.6 Q45.6 27.6 43.8 27.4 L35.4 23.4 Q34 22 34.6 20.6Z') + brow('M61.4 20.6 Q60 19.6 58 20.8 L50.6 25.6 Q50.4 27.6 52.2 27.4 L60.6 23.4 Q62 22 61.4 20.6Z') + L('M46.6 21.8 L47 25 M49.4 21.8 L49 25', '#5c2428', .5)
    : brow('M35.6 23.2 Q38.6 19.4 44.6 21 Q46 22.8 44.2 23.2 Q40 21.8 36.8 24.6 Q35.2 24.8 35.6 23.2Z') + brow('M60.4 23.2 Q57.4 19.4 51.4 21 Q50 22.8 51.8 23.2 Q56 21.8 59.2 24.6 Q60.8 24.8 60.4 23.2Z') + L('M42 17.8 Q48 16.6 54 17.8', '#8a3f34', .4, 'opacity=".6"');
  // nur angedeutete Nase
  h += L('M46 32.4 Q48 33.8 50 32.4', '#7d3830', .65) + E(48, 30.6, 1.5, 1.1, '#ffd0a6', null, 0, 'opacity=".7"');

  // Maul (Form aus dem Spiel) und die zwei Hauer
  if (!evil) {
    h += P('M38 36 Q48 41.4 58 36 Q57.4 39.4 56 41.4 Q48 43.6 40 41.4 Q38.6 39.4 38 36Z', '#7a2f22', K, .55);
    h += P('M43.5 41.2 Q48 38.6 52.5 41.2 Q48 43 43.5 41.2Z', '#c8584a') + L('M45 40.2 Q48 39.2 51 40.2', '#f09080', .35);
    // Zunge leckt sich den Mundwinkel (hungrig)
    h += P('M50.6 40.6 Q53 37.4 57 36.8 Q59.4 37.6 58.6 40.2 Q56.8 43 53.4 42.6 Z', '#d86a5c', K, .42) + L('M52.8 40.8 Q55.2 39 57.4 38.4', '#8f3a32', .3) + L('M55.6 37.8 Q57.4 37.6 58 38.8', '#ffb8a4', .4);
    h += P('M38.6 42.4 q-1.6 2.6 0 3.4 q1.8 -.6 0 -3.4Z', '#dff1ff', '#4a7a9a', .3);
    h += L('M36.4 35 Q37.6 35.4 38.2 37 M59.6 35 Q58.4 35.4 57.8 37', K, .5) + L('M43 44 Q48 45 53 44', '#8a3f34', .45);
  } else {
    h += P('M37.4 36.4 Q42 34.4 48 36.4 Q54 34.4 58.6 36.4 Q58 41 56 42.8 Q48 44.2 40 42.8 Q38 41 37.4 36.4Z', '#4f1a1c', K, .6);
    h += P('M38.4 37 Q43 35.6 48 37.4 Q53 35.6 57.6 37 L57.2 39 Q48 38.4 38.8 39Z', '#f6edd0', K, .25) + P('M39.8 41.4 Q48 40.4 56.2 41.4 L55.4 42.6 Q48 43.6 40.6 42.6Z', '#e6d8b2', K, .25);
    h += L('M45.4 37 v2 M48 37.6 v1.4 M50.6 37 v2 M45 41 v1.8 M48 40.8 v2.2 M51 41 v1.8', '#8a6d50', .26);
    h += L('M35.6 34.4 Q34.6 36.4 36 38.4 M60.4 34.4 Q61.4 36.4 60 38.4', K, .5);
  }
  const tusk = (x0, y0, x1, y1, bend) => P(`M${x0 - 2.1} ${y0} Q${x0 - 1.6 + bend} ${(y0 + y1) / 2} ${x1} ${y1 - 1.6} Q${x0 + 1.9 + bend} ${(y0 + y1) / 2} ${x0 + 2} ${y0} Q${x0} ${y0 + 1.4} ${x0 - 2.1} ${y0}Z`, 'url(#horn)', K, .5) + L(`M${x0 - .6} ${y0 - 1} Q${x0 - .7 + bend} ${(y0 + y1) / 2 + .4} ${x1 + (x0 - x1) * .25} ${y1 + .8}`, '#fffef4', .5);
  h += tusk(41, 38.4, 42.4, 32.6, -.3) + tusk(55, 38.4, 53.6, 32.6, .3);
  for (const [x, y] of [[36, 39], [37.4, 41.2], [59.8, 39.2], [58.4, 41.4], [46, 44], [50, 44]]) h += E(x, y, .3, .28, '#6a302a');

  // Krone (Form aus dem Spiel)
  h += P('M33 16 L31 -2 L40 7 L48 -6 L56 7 L65 -2 L63 16 Q48 10 33 16 Z', 'url(#gold)', K, O);
  h += P('M32.4 10.6 Q48 4.8 63.6 10.6 L63 16 Q48 10 33 16 Z', '#c58a2c', K, .34);
  h += L('M32.6 1.6 L33.6 9 M40 8.8 L47.6 -3.6 M57.4 7 L63.4 1.2', '#fff3bd', .6) + L('M34 13.6 Q48 8.2 62 13.6', '#ffe08a', .42);
  h += P('M56 7 L65 -2 L63 16 Q60 14.6 57.6 13.9 Z', '#9a6220', null, 0, 'opacity=".4"');
  h += E(48, 6, 3.2, 3.2, '#d6483a', K, .48) + E(46.9, 4.9, 1.05, .9, '#ffc2b4') + L('M46.6 8 Q48.6 8.8 50.4 7', '#9c2a22', .4);
  for (const [x, col] of [[37.6, '#5aa9d6'], [58.4, '#5aa9d6']]) h += E(x, 12, 1.7, 1.9, col, K, .34) + E(x - .5, 11.4, .5, .5, '#fff');
  for (const x of [34.6, 42.4, 53.6, 61.4]) h += E(x, x < 40 || x > 56 ? 13.5 : 11.3, .55, .55, '#fff3bd', K, .18);
  for (const [x, y] of [[31, -2], [48, -6], [65, -2]]) h += E(x, y, 1.5, 1.5, 'url(#gold)', K, .36) + E(x - .4, y - .4, .42, .4, '#fff');
  h += E(61.4, 33.4, .9, .8, '#b35f40', K, .24) + E(33.6, 24.6, .55, .5, '#b35f40', K, .2);
  b += G(evil ? 'translate(0 3)' : '', h);

  return svg(`Oger-König, ${evil ? 'nicht mehr nett' : 'gemütlich'}`, defs(evil), G(`translate(${318 - 48 * S} ${30 + 6 * S}) scale(${S})`, b));
}
