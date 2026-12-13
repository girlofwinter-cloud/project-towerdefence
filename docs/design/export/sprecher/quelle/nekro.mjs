// Nekromantin: Formen 1:1 aus src/figures.js (NECRO_SVG, Box 76 x 92), nur groß und fein gemalt. fließender Umhang mit weiten Glockenärmeln, nur die geschlossenen Hände schauen heraus, Kapuzen-Öffnung mit
// Frauengesicht (Wunsch Mensch 13.12.), Leuchtaugen in Spielfarbe. Höflich = Phase-1-Grün, bedrohlich = Phase-2-Magenta mit kreisenden Schädeln (wie im Spiel).
import { K, P, L, E, G, lin, rad, svg, gripHand, fistHand } from './lib.mjs';
const SX = 8.8, SY = 9; // Figur-Punkt (38, 2) liegt bei (290, 30)
const O = .52;
const defs = (evil) => [
  lin('hood', ['#654595', '#4b3472', '#3d2a5c', '#271a40']),
  lin('skin', evil ? ['#e2ead2', '#bdd0b6', '#8fae92'] : ['#eef4dc', '#cfe2bf', '#a8c8a0'], .3, 0, .65, 1),
  lin('hair', ['#5a4272', '#2f2146', '#1c1230'], .2, 0, .8, 1),
  rad('cheek', '#c4689a', .5),
  lin('collar', ['#5a3f85', '#3d2a5c', '#281b42'], .3, 0, .6, 1),
  lin('robe', ['#7652a8', '#66459a', '#5b3d8a', '#3c2862']),
  lin('cloak', ['#3f2b60', '#2a1c40', '#180f28']),
  `<linearGradient id="drape" gradientUnits="userSpaceOnUse" x1="22" y1="40" x2="52" y2="88"><stop offset="0" stop-color="#513977"/><stop offset=".5" stop-color="#392756"/><stop offset="1" stop-color="#221638"/></linearGradient>`,
  lin('wood', ['#b27b47', '#8a5326', '#56311c'], 0, 0, 1, .3),
  lin('bone', ['#fffdf2', '#f2e9d8', '#c4b59c'], .25, 0, .7, 1),
  `<radialGradient id="void" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#0d0716"/><stop offset=".7" stop-color="#1a1226"/><stop offset="1" stop-color="#2b1d42"/></radialGradient>`,
  rad('glow', evil ? '#ff5fd0' : '#7dff9a', .8), rad('soft', evil ? '#ff5fd0' : '#7dff9a', .34),
];

export function necro(mood) {
  const evil = mood === 'bedrohlich';
  const G1 = evil ? '#ff5fd0' : '#7dff9a', G2 = evil ? '#ffd8f4' : '#e2ffe8', G3 = evil ? '#b8268e' : '#2e9c62';
  const skull = (x, y, r, rot = 0) => G(`translate(${x} ${y}) rotate(${rot}) scale(${r / 4.5})`,
    E(0, 0, 4.5, 4.5, 'url(#bone)', K, .46) + E(-1.6, -.4, 1.2, 1.35, '#2b1a10') + E(1.6, -.4, 1.2, 1.35, '#2b1a10')
    + E(-1.6, -.2, .42, .46, G1) + E(1.6, -.2, .42, .46, G1) + P('M0 1 L-.6 2.1 H.6Z', '#4a3a30') + L('M-1.7 3 H1.7 M-.7 2.6 V3.5 M.7 2.6 V3.5', '#6e5c4c', .26)
    + L('M-3 -2.2 Q-1.8 -3.7 .2 -3.8', '#fffef8', .5) + L('M1.8 -4 L1.2 -2.6 L2.2 -1.9', '#948676', .24));
  let b = '';
  b += E(64, 9, 12, 12, 'url(#soft)');
  if (evil) b += E(38, 25, 36, 30, 'url(#soft)');

  // ---- Umhang: EIN weich fallender Stoff (Mensch 13.12.), Silhouette wie im Spiel, mit S-Schwung und Wellensaum ----
  const outL = evil ? 'C20 39.4 14.4 44 13.4 52 C12.4 59 14.6 63 11.8 69.6 C9 76 6.4 77 2.4 82' : 'C20 39.4 14.4 44 13.4 52 C12.6 59 14.4 63.6 12 70.6 C9.6 77.6 8 80.6 4.6 86';
  const outR = evil ? 'C74 80.6 68 76 66 70 C63.6 63 66 58.6 63.4 51 C61 43.4 55 39.2 44 38.6' : 'C69 80 66.4 76.4 64.6 70 C62.6 63 64.8 58.6 62.8 51 C60.8 43.4 55 39.2 44 38.6';
  const hemL = evil ? 'C8 80.4 11 82 13 85.4 C16 80.6 21 82 23 88' : 'C9 82 13 83 15.6 87.6 C18 83 23 82.6 26 87';
  const hemR = evil ? 'C57 83 61.6 80 65.4 83.6 C67.6 80.4 71 80 74.6 81.6' : 'C54.6 83 59 81.6 62 86.6 C64 83 68 82.6 71.4 85.6';
  const back = `M32 38.6 ${outL} ${hemL} C30 83 34 83 38 88 C42 83 46 83 ${evil ? '50 88' : '51 87'} ${hemR} ${outR} Z`;
  b += P(back, 'url(#cloak)', K, O + .06);

  const rune = (x, y, s) => P(`M${x} ${y - s} L${x + s * .65} ${y} L${x} ${y + s} L${x - s * .65} ${y} Z`, 'none', '#8667b4', .32);

  // ---- Robe ----
  b += P('M25 42 Q23 64 25 86 H51 Q53 64 51 42 Z', 'url(#robe)', K, O);
  b += P('M25.4 44 Q23.6 64 25.4 85.6 H29.6 Q27.6 64 29.6 46Z M50.6 44 Q52.4 64 50.6 85.6 H46.4 Q48.4 64 46.4 46Z', '#2c1c4c', null, 0, 'opacity=".55"');
  b += L('M30.6 45 Q32 50 30.4 55 M45.4 45 Q44 50 45.6 55 M31 63 Q30 74 28.6 84.6 M45 63 Q46 74 47.4 84.6 M34 66 L33 85 M42 66 L43 85', '#38245e', .55);
  b += L('M32.4 64 Q31.8 72 30.8 80', '#9a74cc', .4);
  b += L('M38 62 V86', G1, 2.6, 'opacity=".22"') + L('M38 40 V55.6 M38 62.4 V85.6', G1, .7);

  for (const x of [31, 45]) for (const y of [68, 74, 80]) b += rune(x, y, 1.5) + E(x, y, .3, .3, G1, null, 0, 'opacity=".75"');
  b += L('M26.4 78 Q38 80 49.6 78', '#b9a6dc', .34, 'stroke-dasharray=".9 1"');

  // ---- Gürtel und Stein ----
  b += P('M25 56 Q38 57.4 51 56 V62 Q38 63.4 25 62 Z', 'url(#collar)', K, O * .9);
  b += L('M25.8 57.2 Q38 58.6 50.2 57.2', '#8667b4', .38) + L('M25.8 60.8 Q38 62.2 50.2 60.8', '#1d1232', .38);
  for (const x of [28, 31.6, 44.4, 48]) b += E(x, 59.3, .75, .75, '#b9a6dc', K, .2) + E(x - .2, 59.1, .22, .22, '#fff');
  b += E(38, 59.4, 4, 4.1, '#b9a6dc', K, .42);
  b += E(38, 59.4, 6, 6, 'url(#glow)') + E(38, 59.4, 3, 3, G1, K, .5) + E(38.3, 60.3, 1.6, 1.3, G3) + E(36.9, 58.3, .85, .75, '#fff');

  // ---- Vorderseiten desselben Umhangs: Kanten in langen S-Bögen, Falten von den Schultern nach unten ----
  const fold = (d, fill, op) => P(d, fill, null, 0, `opacity="${op}"`);
  const frontL = `M32 39.6 ${outL} ${hemL} C28.6 84 29.4 85 31 86 C27.4 76 29.8 68 31.4 60 C33 52 33.8 46 34.6 40 Z`;
  const frontR = `M44 39.6 C42 46 43.6 53 45 60 C46.8 69 49.4 76 45.6 86 C47.6 85 49 84.4 ${evil ? '50 88' : '51 87'} ${hemR} ${outR} Z`;
  b += P(frontL, 'url(#drape)', K, O) + P(frontR, 'url(#drape)', K, O);
  const dk = '#140b24', lt = '#8a6bbb';
  // links: drei Falten
  b += fold('M27 42 C20.6 50 23.6 61 20 71 C18 77 16.6 81 15.8 86.4 C20 80 23.4 76 24.4 69 C25.8 60 22.6 51 27 42Z', dk, .62);
  b += fold('M31 43.6 C27.6 52 29.6 60 27.4 68 C25.6 75 25 80 26.2 85.6 C28 79 29.6 75 30 68 C30.6 60 29.4 52 31 43.6Z', dk, .55);
  b += fold('M22.6 42.6 C15.6 47 15 54 16.6 61 C18 67 14.6 75 9.4 81 C15.6 76.6 20 68.6 19 61 C18 53.6 18 48 22.6 42.6Z', lt, .55);
  b += fold('M29.4 44 C24.6 52 27 61 24.4 69 C22.8 74 21.4 77.4 21 82 C23.6 77 26 74 26.8 68 C27.8 60 26.4 52 29.4 44Z', lt, .42);
  // rechts: gespiegelt im Schwung, nicht deckungsgleich
  b += fold('M49 42 C55.6 50 52.4 60 55.6 70 C57.6 76 59.6 80 60.4 85.4 C56.6 80 52.8 76 51.8 69 C50.6 60 53.6 51 49 42Z', dk, .62);
  b += fold('M45.4 44 C48.4 53 46.6 61 48.6 69 C50.2 75 50.8 79 49.8 85.4 C48.4 79 46.6 75 46.4 68 C45.8 60 46.8 52 45.4 44Z', dk, .55);
  b += fold('M54 42.8 C60.8 47 61.6 54 59.8 61 C58.4 68 61.6 75 67 81 C60.6 76.6 56.2 69 57.4 61 C58.4 54 58.6 48 54 42.8Z', lt, .5);
  b += fold('M46.8 44 C51 52 49.2 61 51.6 69 C53.2 74 54.6 77.4 55 82 C52.4 77 50.2 74 49.2 68 C48 60 49.4 52 46.8 44Z', lt, .38);
  // feiner Saumglanz und gestickte Rauten entlang der Vorderkanten
  b += L('M33.4 45 C32.4 52 30.8 59 29.6 65 C28.4 71.6 27.8 77 29.2 83 M43 45 C43 52 44.6 59 45.8 65 C47.4 72 48.4 77 47 83', '#b9a6dc', .34, 'stroke-dasharray=".9 1"');
  for (const [x, y] of [[27.6, 75.4], [28.4, 67.6], [48.4, 75.4], [47.6, 67.6]]) b += rune(x, y, 1.3) + E(x, y, .28, .28, G1, null, 0, 'opacity=".8"');

  // ---- Stab: Holz, Schädel, Sichelhalter, Kugel (vor dem Umhang) ----
  b += P('M60.9 90 L62.9 14 H65.2 L63.2 90Z', 'url(#wood)', K, O);
  b += L('M62.1 86 L63.6 30', '#d49a60', .36) + L('M63 36 q.5 4 0 8 M62.2 66 q.3 5 -.2 9', '#4d2a18', .3);
  b += P('M64 17 Q54 14 55 4 Q59 10 64 11 Q69 10 73 4 Q74 14 64 17 Z', 'url(#wood)', K, O);
  b += L('M55.9 7.4 Q56.6 13 62.6 15.6 M72.2 7.4 Q71.6 11.6 68.6 14', '#d49a60', .5);
  b += E(64, 9, evil ? 12 : 9, evil ? 12 : 9, 'url(#glow)') + E(64, 9, 5, 5, G1, K, O) + E(64.3, 9.8, 3.5, 3.3, G3, null, 0, 'opacity=".55"') + E(64, 9.6, 2.3, 2.1, G2)
    + E(62.4, 7.3, 1.45, 1.3, '#fff') + L('M61.4 11.6 Q64 13.6 67 11.4', G2, .45);
  for (const y of [28.4, 30.4, 32.4]) b += L(`M61.9 ${y} Q63.6 ${y + 1.5} 65.4 ${y - .1}`, K, 1.35) + L(`M61.9 ${y} Q63.6 ${y + 1.5} 65.4 ${y - .1}`, '#b9a6dc', .75);
  b += L('M65.4 32.3 q3 2.4 2.4 7', '#1d1232', .5) + P('M67.8 39 l1.3 2.2 l-1.3 2.2 l-1.3 -2.2 Z', G1, K, .3);
  b += skull(64, 22, 4.5);

  // ---- Weite Ärmel aus demselben Stoff: oben ohne Naht im Faltenwurf, unten offene Glocke, die Hand kommt heraus ----
  const inside = (cx, cy, rx, ry, rot) => E(cx, cy, rx, ry, '#120a22', K, O * .8, `transform="rotate(${rot} ${cx} ${cy})"`);
  const bell = (fill, edge, lights, shades) => P(fill, 'url(#drape)') + shades + L(edge, K, O) + lights;
  // links: Ärmel fällt nach unten, Zipfel schwingt nach außen
  b += inside(18.6, 62.6, 6.4, 3.2, -10);
  b += G('translate(18.4 65) scale(.54)', fistHand('#a8c8a0', '#e4f2d8', .95));
  b += G('translate(0 43) scale(1 .84) translate(0 -43)', bell('M27.6 42.6 C19.6 45 15 51 13.8 58 C12.8 65 11 71 6.8 75.6 C11 75 13.4 72 14 68.4 C17.6 70.4 22 68.4 25.2 63.8 C24.4 57 26 50.6 30.4 45 Z',
    'M27.6 42.6 C19.6 45 15 51 13.8 58 C12.8 65 11 71 6.8 75.6 C11 75 13.4 72 14 68.4 C17.6 70.4 22 68.4 25.2 63.8 C24.8 60.4 24.8 57 25.4 54',
    L('M25 45.6 C19 49 16.4 54 15.6 60 C15 65 13.6 69 11.4 72.4', lt, .7) + L('M14.6 66.2 C18.2 68.2 21.6 66.4 24.4 62.6', '#b9a6dc', .5),
    fold('M26.6 47 C21 54 22 61 16.6 67 C22.6 65 24.4 58 26.6 47Z', dk, .55)));
  // rechts: Ärmel schwingt vom Körper zum Stab, der Zipfel hängt weich darunter
  b += inside(58.6, 61.6, 2.8, 6.2, -8);
  b += G('translate(62.6 61.8) scale(.56)', gripHand('#a8c8a0', '#e4f2d8', .9));
  b += bell('M48.4 42.4 C55 43.6 59.6 49 60.6 55.2 C58.6 58 58 62 59 66.4 C58 69 58.6 73.6 61 78 C55.6 76.4 52.6 70.6 51.6 64 C50.6 56 49 50 45.6 45 Z',
    'M48.4 42.4 C55 43.6 59.6 49 60.6 55.2 C58.6 58 58 62 59 66.4 C58 69 58.6 73.6 61 78 C55.6 76.4 52.6 70.6 51.6 64 C51 59 50.4 55.6 49.6 53',
    L('M50 45.4 C55 47.6 57.8 51 58.6 55.2 M54 66 C55 70.6 56.8 73.4 58.8 75.4', lt, .7) + L('M59 55.8 C57.2 58.8 56.8 62.6 57.6 65.8', '#b9a6dc', .5),
    fold('M48 47 C53 53 52.4 61 56.8 67.6 C51.6 65 50 57 48 47Z', dk, .55));

  // Irrlicht über der linken Hand (im Spiel der grüne Punkt)
  const wx = evil ? 11 : 11.4, wy = evil ? 38 : 45;
  b += E(wx, wy, evil ? 9 : 7, evil ? 9 : 7, 'url(#glow)') + E(wx, wy, evil ? 3.8 : 3, evil ? 3.8 : 3, G1, null, 0, 'opacity=".8"') + E(wx, wy, 1.7, 1.7, G2)
    + L(`M${wx - 2.4} ${wy - 3.4} q-1.4 -2.4 .2 -4.4 M${wx + 2.4} ${wy - 3.4} q1.8 -1.6 1.4 -3.8`, G1, .5);

  // ---- Kragen: die Zacken aus dem Spiel ----
  b += P('M25 31 H51 L55 41 H21 Z', '#1d1232'); // Nackenschatten: kein Durchblick zwischen Kapuze und Kragen
  b += P('M17.4 42.4 C21.4 39.4 22.6 33.6 23 28 C24.6 33 27 36.4 30 38 C33.4 37.2 35.8 35 38 32 C40.2 35 42.6 37.2 46 38 C49 36.4 51.4 33 53 28 C53.4 33.6 54.6 39.4 58.6 42.4 C52 45.6 45 42.4 38 43.8 C31 42.4 24 45.6 17.4 42.4Z', 'url(#collar)', K, O);
  b += L('M20.4 40.6 C22.6 38.4 23.4 35 23.6 32 C25 35.6 27 38.4 29.6 40 M55.6 40.6 C53.4 38.4 52.6 35 52.4 32 C51 35.6 49 38.4 46.4 40', '#8667b4', .45) + L('M19.6 41.6 C26 43.8 31.6 41 38 42.4 C44.4 41 50 43.8 56.4 41.6', '#1d1232', .5);

  // ---- Kapuze mit eingerollter Spitze ----
  let h = P('M24 32 Q24 10 38 8 Q52 10 52 32 Q46 36 38 36 Q30 36 24 32 Z', 'url(#hood)', K, O + .08);
  h += P(evil ? 'M37 8.6 Q45 1 53.6 6.4 Q46 6.4 43.4 11 Z' : 'M38 8 Q46 2 52 7 Q45 7 43 11 Z', 'url(#hood)', K, O);
  h += L('M26 26 Q26.6 13.6 36 10.4 M40.6 7.6 Q45 4.6 49.4 6', '#9a74cc', .75) + L('M49.6 15 Q51 22 50.4 30 M28.4 33.4 Q33 35 38 35 M41 11.4 Q45 13 47.4 17', '#24173c', .7);
  // Kapuzeninneres (dunkel wie im Spiel) mit Frauengesicht
  h += E(38, 25.2, 10.4, 9.4, '#24173c', K, .42) + E(38, 25, 9.2, 8.3, 'url(#void)');
  h += L('M28.6 24 Q29.6 16.4 38 15.2 Q46.4 16.4 47.4 24', '#6e4f9c', .5);
  const facePath = 'M31.2 22.4 Q31.6 17.8 38 17.6 Q44.4 17.8 44.8 22.4 Q45 27.4 41.8 30.8 Q39.8 33 38 33 Q36.2 33 34.2 30.8 Q31 27.4 31.2 22.4 Z';
  h += P(facePath, 'url(#skin)', K, .34);
  h += P('M31.3 22.4 Q31.6 18 38 17.8 Q44.4 18 44.7 22.4 Q41.6 20.6 38 20.8 Q34.4 20.6 31.3 22.4Z', '#2b2448', null, 0, 'opacity=".4"'); // Kapuzenschatten
  h += P('M31.4 23.6 Q31.6 28 34.2 30.6 Q36 32.8 37.6 32.9 Q35.4 30.8 33.6 28.4 Q31.8 26 31.4 23.6Z', '#4f6f70', null, 0, 'opacity=".45"');
  h += E(34, 27.6, 2, 1.3, 'url(#cheek)') + E(42, 27.6, 2, 1.3, 'url(#cheek)');
  if (!evil) {
    // höflich: halb gesenkte Lider, grün leuchtende Augen, feines Lächeln
    for (const [x, d] of [[35.1, -1], [40.9, 1]]) {
      h += E(x, 24.6, 3.6, 2.8, 'url(#glow)', null, 0, 'opacity=".7"')
        + P(`M${x - 2.3} 25 Q${x - .2} 23 ${x + 2.3} 24.6 Q${x + .9} 26.4 ${x - .6} 26.2 Q${x - 1.8} 26 ${x - 2.3} 25Z`, G1, '#2e6a48', .2)
        + E(x, 25.1, .62, .85, '#12301f') + E(x - .45, 24.7, .34, .3, '#fff')
        + L(`M${x - 2.5} 25 Q${x - .2} 22.7 ${x + 2.5} 24.6`, K, .62) + L(`M${x + 2.3 * d} ${d < 0 ? 24.9 : 24.6} l${1 * d} -.9`, K, .36)
        + L(`M${x - 2.4} 22.3 Q${x} 20.9 ${x + 2.3} 22`, '#2f2146', .42);
    }
    h += P('M35.8 29.6 Q37 29 38 29.5 Q39 29 40.2 29.4 Q39 30 38 30 Q37 30 35.8 29.6Z', '#8a3f6e')
      + P('M36.2 30 Q38 30.4 39.8 29.8 Q39 31.4 38 31.4 Q36.9 31.4 36.2 30Z', '#a9548a') + L('M37.3 30.8 Q38 31 38.8 30.7', '#e3a3cc', .26)
      + L('M35.4 29.1 q.2 .5 .7 .6 M40.7 28.8 q-.1 .5 -.6 .7', '#6e2e58', .28);
  } else {
    // bedrohlich: die schrägen Schlitze aus dem Spiel, gesenkte Brauen, breites Lächeln
    for (const [x, d] of [[35, 1], [41, -1]]) h += E(x, 24.6, 4.4, 3.6, 'url(#glow)')
      + P(`M${x - 2.6 * d} 22.9 Q${x + .5 * d} 23.4 ${x + 2.1 * d} 25.6 Q${x + 1.6 * d} 26.6 ${x + .4 * d} 26.5 Q${x - 2.2 * d} 25.8 ${x - 2.6 * d} 22.9Z`, G1, K, .32)
      + P(`M${x - 1.3 * d} 24.1 Q${x + .3 * d} 24.6 ${x + 1.3 * d} 25.8 Q${x - .9 * d} 25.8 ${x - 1.3 * d} 24.1Z`, '#ffffff')
      + L(`M${x - 3 * d} 21 Q${x + .2 * d} 21.8 ${x + 2.4 * d} 23.9`, '#2f2146', .7);
    h += P('M34.6 28.6 Q36.4 29.8 38 29.4 Q39.6 29.8 41.6 28.2 Q40.8 31.8 38 31.9 Q35.4 31.7 34.6 28.6Z', '#2c0f2c', '#6e1f58', .42)
      + P('M35.2 29.2 Q36.6 30.2 38 29.9 Q39.4 30.2 41 28.9 L40.5 30 Q39.2 30.7 38 30.6 Q36.8 30.7 35.7 30Z', '#fbf6e6')
      + P('M35.8 29.6 L36.4 31 L37 29.9Z M39 29.9 L39.7 31 L40.2 29.4Z', '#fbf6e6')
      + L('M33.6 24.8 l1 2.2 l-.5 1.4 M42.6 27 l-.6 1.6', '#b8268e', .26);
  }
  h += L('M38.1 25 Q37.8 27 37.2 27.8 Q37.7 28.3 38.5 28.1', '#5f7c70', .3) + L('M38.4 24.8 Q38.4 26.4 38.8 27.4', '#f7faea', .4);
  // Haarsträhnen (Mittelscheitel, eine helle Strähne) und Stirnstein
  h += P('M38 17.4 Q31 17.8 30.2 23.4 Q29.4 28 30.4 31 Q29.6 33.4 27.8 34.8 Q31.8 35 33.2 31.8 Q30.4 27.8 31.4 23.2 Q33.2 19 38 17.4Z', 'url(#hair)', K, .32);
  h += P('M38 17.4 Q45 17.8 45.8 23.4 Q46.6 28 45.6 31 Q46.4 33.4 48.2 34.8 Q44.2 35 42.8 31.8 Q45.6 27.8 44.6 23.2 Q42.8 19 38 17.4Z', 'url(#hair)', K, .32);
  h += G('translate(1.1 0)', P('M38.6 17.8 Q43 19 44 23 Q44.8 27 43.8 30 Q44.4 32.4 46.4 34 Q43.6 33.6 43 31 Q43.6 27 42.8 23.4 Q41.6 19.8 38.6 17.8Z', '#e6e0f4', '#7c6a9e', .2));
  h += L('M35.6 18.8 Q32 20.8 31.4 25 M31 28 Q31 30.6 30.2 32.6 M41 18.8 Q44 20.6 44.8 24', '#8a6cae', .28);
  h += P('M38 17.6 L39.2 19.2 L38 21 L36.8 19.2 Z', '#b9a6dc', K, .24) + E(38, 19.2, .48, .66, G1);
  h += L('M26.4 31.6 Q31 34 38 34.1 Q45 34 49.6 31.6', '#b9a6dc', .36, 'stroke-dasharray=".9 1"');
  b += G(evil ? 'translate(0 1.6)' : 'rotate(-6 38 34)', h);
  // Brosche am Kragen: kleiner Stein in der Leuchtfarbe
  b += E(38, 40, 4, 4, 'url(#glow)') + P('M38 36.8 L41 39.8 L38 43.2 L35 39.8 Z', '#b9a6dc', K, .34) + E(38, 40, 1.35, 1.7, G1, K, .24) + E(37.5, 39.3, .42, .4, '#fff')
    + L('M35 39.8 Q30 40.6 27 37.6 M41 39.8 Q46 40.6 49 37.6', '#b9a6dc', .34, 'stroke-dasharray=".8 .8"');

  if (evil) {
    // Phase 2 im Spiel: zwei Schädel kreisen um den Kopf
    b += L('M13 20 Q17 8 30 5.4', G1, .9, 'opacity=".5"') + L('M59 36 Q60 39.6 56.4 41', G1, .9, 'opacity=".5"');
    b += E(14, 24, 9, 9, 'url(#soft)') + skull(13.6, 24, 5.2, -18) + E(53, 40, 8, 8, 'url(#soft)') + skull(52.6, 40.4, 4.4, 16);
    for (const [x, y, r] of [[6, 14, .55], [20, 11, .4], [9, 37, .45], [52, 2.6, .4], [72, 24, .5], [30, 3, .35], [73, 40, .35]]) b += E(x, y, r * 2.6, r * 2.6, 'url(#glow)') + E(x, y, r, r, G2);
  }
  return svg(`Nekromantin, ${evil ? 'bedrohlich' : 'höflich'}`, defs(evil), G(`translate(${290 - 38 * SX} ${30 - 2 * SY}) scale(${SX} ${SY})`, b));
}
