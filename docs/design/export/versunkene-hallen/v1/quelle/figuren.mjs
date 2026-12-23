// Bewegte Figuren (Ursprung = Anker), Positionen und motion.json
import fs from 'fs';
import { C, S, f1, star4, blob, rng } from './lib.mjs';
import { schale, schaleKipp } from './riesen.mjs';
import * as B from './teile.mjs';

const OUT = new URL('../', import.meta.url).pathname;
const fig = (name, vb, fn) => { const s = new S(); fn(s); const [, , w, h] = vb.split(' '); fs.writeFileSync(`${OUT}figures/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">\n${s}\n</svg>\n`); };

for (const [n, low] of [['oben', false], ['unten', true]]) {
  const { back, vorn } = schale(low);
  fig(`schale-${n}`, '-80 -30 160 90', (s) => s.add(String(back)));
  fig(`schale-${n}-vorn`, '-80 -30 160 90', (s) => s.add(String(vorn)));
  fig(`schale-${n}-kipp`, '-80 -36 160 96', (s) => s.add(String(schaleKipp(low))));
  // Guss: Ursprung = Schalenmitte; oben fällt der Strahl nach unten zur Kachel 10,4 (+152), unten steigt er zu 10,9 (-126)
  const a = low ? -26 : 34, b = low ? -126 : 152, d = Math.sign(b - a), L = Math.abs(b - a);
  fig(`guss-${n}`, low ? '-40 -150 80 135' : '-40 25 80 150', (s) => {
    const P = (t, x) => `${f1(x)} ${f1(a + d * L * t)}`;
    s.path(`M${P(0, -12)}C${P(0.35, -9)} ${P(0.65, -20)} ${P(0.96, -19)}Q${P(1.02, 0)} ${P(0.96, 19)}C${P(0.65, 20)} ${P(0.35, 9)} ${P(0, 12)}Z`, '#6fd6cc', { sw: 3 });
    s.flat(`M${P(0.04, -6)}C${P(0.4, -4)} ${P(0.6, -12)} ${P(0.92, -10)}L${P(0.92, -2)}C${P(0.6, -4)} ${P(0.4, 2)} ${P(0.04, 1)}Z`, C.foam, 0.9);
    s.line(`M${P(0.1, 5)}C${P(0.4, 4)} ${P(0.6, 10)} ${P(0.86, 11)}`, C.foam, 2.6);
    for (const [x, t, r] of [[-24, 0.95, 9], [-12, 1.02, 11], [4, 1.04, 12], [18, 0.99, 10], [26, 0.92, 7]]) s.circ(x, a + d * L * t, r, C.foam, { stroke: C.seaD, sw: 2 });
  });
}
// Schwallkrone: Fahrtrichtung -x (nach vorn = links), wird an die Wegtangente gedreht; Breite quer zum Weg 44
fig('schwall-krone', '-26 -30 62 60', (s) => {
  s.path('M-4 -23Q-22 -14 -19 -3Q-25 6 -16 11Q-19 20 -4 23Q14 20 30 18Q22 8 32 0Q22 -8 30 -18Q14 -20 -4 -23Z', '#6fd6cc', { sw: 3 });
  s.path('M-6 -19Q-17 -10 -13 -3Q-19 6 -11 10Q-13 17 -3 19Q-2 8 3 0Q-3 -10 -6 -19Z', C.foam, { sw: 1.8 });
  for (const [x, y, r] of [[-18, -13, 3.6], [-22, 2, 3], [-17, 17, 3.2], [6, -10, 2.4], [8, 12, 2.6]]) s.circ(x, y, r, C.foam, { stroke: C.seaD, sw: 1.4 });
});
fig('schwall-spur', '-22 -24 44 48', (s) => { s.flat('M-20 -17Q0 -24 20 -17Q14 -8 20 0Q14 10 20 17Q0 24 -20 17Q-14 8 -20 0Q-14 -9 -20 -17Z', '#8fe3d6', 0.8); s.line('M-12 -9q10 4 22 0M-14 7q12 4 24 0', C.foam, 3); });
// Spiegelbild: heiler Tempel, sechs Throne (Ursprung = Beckenmitte)
fig('spiegelbild', '-118 -40 236 78', (s) => {
  const P = { stroke: '#cdebe0', sw: 1.6, op: 0.92 };
  s.path('M-108 -17L0 -37L108 -17Z', '#e8f6e2', { stroke: '#14606c', sw: 2.2, op: 0.9 });
  s.path('M-64 -20L0 -31L64 -20Z', '#56b8ac', { nostroke: true, op: 0.85 });
  s.circ(0, -24, 4.4, C.goldL, { stroke: '#14606c', sw: 1.4 });
  s.path('M-110 -17H110V-12H-110Z', '#f4eccc', { stroke: '#14606c', sw: 1.6, op: 0.95 });
  for (let i = 0; i <= 6; i++) { const x = -108 + i * 36; s.path(`M${x - 3.4} 27V-12H${x + 3.4}V27Z`, '#cfe9dc', { stroke: '#14606c', sw: 1.3, op: 0.85 }); s.path(`M${x - 6} -12h12v3h-12Z`, C.goldL, { stroke: '#14606c', sw: 1, op: 0.95 }); }
  ['#70bdb2', '#cd7756', '#9dc6d5', '#ae98bf', '#e4ac43', '#8fb45e'].forEach((c, i) => B.thron(s, -90 + i * 36, 27, 0.88, c, { gold: '#ffd766', body: '#f4f0d6', op: 0.97 }));
  s.path('M-112 27H112L106 33H-106Z', '#d9ead2', { stroke: '#14606c', sw: 1.6, op: 0.9 });
  for (const [x, y, w] of [[-116, -5, 30], [-52, 19, 26], [20, 5, 22], [74, -27, 24], [58, 36, 34], [-92, 36, 28]]) s.line(`M${x} ${y}q${w / 2} -3 ${w} 0`, C.foam, 2, 0.75);
});
fig('glitzer', '-10 -12 20 24', (s) => s.path(star4(0, 0, 10), '#fffbe0', { stroke: C.goldD, sw: 1.2 }));
fig('kringel', '-18 -8 36 16', (s) => { s.line('M-15 1Q-7 -6 0 0T15 -1', C.foam, 2.8); s.line('M-7 6Q0 3 6 6', C.seaLL, 2); });
fig('fisch', '-18 -10 36 20', (s) => { s.flat('M-14 0Q-4 -8 8 -1L15 -7L13 0L15 7L8 1Q-4 8 -14 0Z', '#17677a', 0.6); s.circ(-8, -1, 1.4, C.foam); });
fig('boot', '-24 -26 50 36', (s) => B.boot(s, 0, 0, 1));
fig('fallstrang', '-8 -16 16 32', (s) => { s.line('M0 -13Q2 0 -1 13', C.foam, 4); s.line('M5 -6v10', C.seaLL, 2.4); });
fig('tropfen', '-8 -12 16 22', (s) => s.path('M0 -9Q7 1 5 5Q0 11 -5 5Q-7 1 0 -9Z', '#7fe0d4', { sw: 1.8 }));
fig('flamme', '-12 -26 24 28', (s) => { s.path('M-7 0Q-11 -11 -2 -16Q-3 -9 2 -13Q1 -20 4 -23Q12 -11 8 0Q0 3 -7 0Z', '#ff8a1f', { sw: 2 }); s.flat('M-3 0Q-5 -8 1 -12Q6 -6 3 0Z', '#ffe27a'); });
fig('wimpel', '-6 -30 32 34', (s) => { s.line('M0 0V-22', C.ink, 3.4); s.line('M0 0V-22', C.woodD, 1.6); s.path('M0 -22Q10 -26 18 -22Q10 -20 18 -14Q8 -18 0 -14Z', C.gold, { sw: 2 }); });
fig('vogel', '-14 -10 28 18', (s) => s.path('M-11 -4Q-5 -8 0 0Q5 -8 11 -4Q5 -4 1 4Q-4 -4 -11 -4Z', '#fdf6e3', { sw: 1.8 }));

const R = rng(77);
export const positions = {
  _info: 'Rahmen-px (Kachel 40, Feld ab 50,50). Ursprung = Anker. Eintrag [Figur, x, y, Klasse, Phase s, Massstab]. Klassen und Werte in versunkene-hallen-motion.json. Schalen stehen nicht hier, sondern in motion.json "schalen".',
  spiegel: [['spiegelbild', 411, 331, 'spiegel', 0]],
  kringel: [[-240, 224], [-156, 300], [-300, 388], [-72, 130], [-190, 630], [-20, 656], [200, 8], [380, 655], [560, 6], [760, 658], [1060, 176], [1146, 256], [1092, 372], [1200, 440], [1030, 606], [958, 40], [330, 312], [500, 356], [90, 66], [786, 550]].map(([x, y], i) => ['kringel', x, y, 'kringel', +(R() * 3).toFixed(1), i > 15 ? 0.8 : 1]),
  glitzer: [[-262, 90], [-108, 340], [-28, 470], [316, 306], [508, 344], [88, 104], [806, 72], [802, 580], [92, 584], [920, 98], [1100, 130], [1196, 320], [990, 600], [-300, 560]].map(([x, y]) => ['glitzer', x, y, 'funkeln', +(R() * 2.6).toFixed(1), +(0.6 + R() * 0.4).toFixed(2)]),
  fische: [[-170, 250], [-250, 470], [1100, 312 + 130], [1000, 610], [100, 92], [802, 108]].map(([x, y], i) => ['fisch', x, y, 'fisch', i * 1.7, i > 3 ? 0.7 : 1]),
  strom: [[-222, 116, 0.95], [1176, 646, 0.8]].flatMap(([x, y, k]) => [-20, -8, 6, 18].map((dx, i) => ['fallstrang', +(x + dx * k).toFixed(1), +(y - 70 * k).toFixed(1), 'strom', +(i * 0.23).toFixed(2), k])),
  flammen: [['flamme', 814, 262, 'flackern', 0, 0.7], ['flamme', 814, 384, 'flackern', 0.3, 0.7]],
  wimpel: [[-118, 512, 0], [868, 184, 0.5], [982, 424, 0.9]].map(([x, y, d]) => ['wimpel', x, y, 'wimpel', d, 1]),
  voegel: [['vogel', 1090, 70, 'kreisen', 0, 1], ['vogel', 1090, 70, 'kreisen', 3.1, 0.85], ['vogel', -200, 250, 'kreisen', 1.4, 1]],
};
fs.writeFileSync(OUT + 'versunkene-hallen-positions.json', JSON.stringify(positions, null, 1));

export const motion = {
  _info: 'Animationswerte Versunkene Hallen. Zeiten s, Strecken Rahmen-px (Kachel 40, Feld ab 50,50), Winkel Grad. Statisch: versunkene-hallen-scene.svg. reduced motion: alles in Grundstellung, kringel/fisch/strom/vogel stehen, funkeln aus, Ring und Rippel ohne Pulsen.',
  kringel: { dxPx: [-4, 4], deckkraft: [0.35, 1], periodeS: 3.2 },
  funkeln: { scale: [0.2, 1], deckkraft: [0, 1, 0], periodeS: 2.6, sichtbarAnteil: 0.4 },
  fisch: { dxPx: [-22, 22], periodeS: 7, spiegelnBeiUmkehr: true },
  strom: { dyPx: [0, 62], deckkraft: [0, 1, 0], periodeS: 0.9 },
  flackern: { scaleY: [1, 1.18], scaleX: [1, 0.9], periodeS: 0.5 },
  wimpel: { scaleX: [1, 0.84], periodeS: 1.3 },
  kreisen: { radiusXPx: 36, radiusYPx: 12, periodeS: 9, flugelScaleY: [1, 0.55], flugelPeriodeS: 0.8 },
  spiegel: { hinweis: 'Figur in senkrechte Streifen schneiden (ctx.clip), jeder Streifen wird versetzt', viewBox: [-118, -40, 236, 78], streifen: 12, ruheDyPx: 1.2, ruheDxPx: 0, periodeS: 4, phaseJeStreifenS: 0.33,
    schwall: { dauerS: 1.6, versatzYPx: 11, versatzXPx: 7, deckkraftMin: 0.45, verlauf: 'k = sin(pi * t/dauer); Versatz = ruhe + k * versatz * (Streifen gerade ? 1 : -1); Deckkraft 1 -> deckkraftMin -> 1', ringe: { anzahl: 3, radiusXPx: [10, 120], radiusYPx: [4, 36], dauerS: 1.4, versatzS: 0.25, farbe: '#eafff2', breitePx: 3 } } },
  schalen: {
    _info: 'Ursprung = Mitte des Schalenrands. Malreihenfolge: figures/schale-X, Wasser (Ellipse, Code), figures/schale-X-vorn, Fuellsteine (Code), Ring (nur voll). Fuellsteine und Ring werden zusaetzlich nach den Tuermen gezeichnet. Beim Kippen: nur figures/schale-X-kipp, darueber figures/guss-X.',
    oben: { x: 470, y: 78, figur: 'oben', bahn: 'lane 0', farbe: '#f2c14e', form: 'Raute', gussEnde: [470, 230] },
    unten: { x: 470, y: 556, figur: 'unten', bahn: 'lane 1', farbe: '#d0603c', form: 'Kreis', gussEnde: [470, 430] },
    wasser: { hinweis: 'Ellipse (0, y) mit rx/ry; y und Groesse linear von leer (charge 0) zu voll (charge 1). Fuellung #59cfc6, Kontur ink 1.6, darauf Glanzbogen #eafff2 2.4 px', leer: { y: 10, rx: 20, ry: 4 }, voll: { y: 1, rx: 47, ry: 16.5 }, bewegungVollYPx: 1, periodeS: 1.6 },
    fuellsteine: { ebene: 'obenauf, NACH den Tuermen (Fuellstand bleibt lesbar)', anzahl: 6, orte: [[-37, 19.5], [-23, 23.5], [-8, 25.5], [8, 25.5], [23, 23.5], [37, 19.5]], radiusPx: 4.6, form: 'oben Raute, unten Kreis', an: 'Bahnfarbe', aus: '#8a7a64', kontur: 'ink 1.6', regel: 'an = floor(charge * 6); bei charge 1 alle an', funkeBeiNeuem: 0.3 },
    voll: { ring: { rxPx: 72, ryPx: 39, cyPx: 10, breitePx: 4, kontur: 'ink 7 px darunter, obenauf 1.4 px #fffbe0', farbe: 'Bahnfarbe', ebene: 'obenauf, ueber Haenden und Armen', scale: [1, 1.07], periodeS: 1.2 }, tropfen: { figur: 'tropfen', abYPx: { oben: 26, unten: -26 }, wegPx: 16, periodeS: 1.2 }, glitzer: { anzahl: 3, orte: [[-34, -12], [10, -20], [44, -4]], klasse: 'funkeln' } },
    hoverTipp: { flaeche: 'Kacheln 9..11 x 0..1 bzw. 12..13 (120 x 80 Rahmen-px)', ringDeckkraft: 1 },
    kippen: { hinS: 0.14, haltenS: 0.7, zurueckS: 0.35, gussDauerS: 1.0, gussWachsenS: 0.14, hinweis: 'Guss waechst von der Schale zum Ziel (Clip), endet mit dem Schwall; Schale nach haltenS zurueck, Wasser dann leer' },
  },
  schwall: { hinweis: 'Krone an state.bowls[i].pour.front (Wegpunkt), Drehung: -x zeigt in Fahrtrichtung (Richtung abnehmender dist); Spur-Figuren alle 24 px bis 3 Kacheln hinter der Krone (to begrenzt), Deckkraft 1 -> 0 zum Ende. Spritzer 6 Tropfen je 3 px, nur beim Erfassen eines Gegners', spurAbstandPx: 24, spurLaengePx: 120, krone: 'schwall-krone', spur: 'schwall-spur', nasserSteg: { dauerS: 2.5, farbe: '#8fe3d6', deckkraft: [0.45, 0] } },
};
fs.writeFileSync(OUT + 'versunkene-hallen-motion.json', JSON.stringify(motion, null, 1));
