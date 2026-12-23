// Neue Figuren (Ursprung = Anker) und Positionsliste; übernommen: feuer-flamme, wasserglanz (Karawanenrast), rauch (Weltkarte), gluehwuermchen (Wiese-Albtraum), gold-glanz (Vulkan)
import fs from 'fs';
const D = new URL('../', import.meta.url).pathname;
const svg = (vb, body) => { const [, , w, h] = vb.split(' '); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">\n${body}\n</svg>\n`; };
const k = 'stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"';
const NEU = {
  'augenlicht': svg('-30 -24 60 48', '<ellipse cx="0" cy="0" rx="28" ry="20" fill="#ffd25a" opacity="0.16"/>\n<ellipse cx="0" cy="0" rx="18" ry="12" fill="#ffe27a" opacity="0.26"/>\n<ellipse cx="0" cy="0" rx="9" ry="6" fill="#fff6cc" opacity="0.5"/>'),
  'funke': svg('-10 -12 20 24', '<path d="M1 -10L-6 1L-1 2L-3 10L6 -2L1 -3L4 -10Z" fill="#fff0a0" stroke="#b9823a" stroke-width="1.4" stroke-linejoin="round"/>'),
  'wasserring': svg('-30 -22 60 44', '<ellipse cx="0" cy="0" rx="27" ry="20" fill="none" stroke="#e8fbff" stroke-width="2"/>'),
  'spatz': svg('-12 -14 24 18', `<path d="M-8 -3Q-6 -10 1 -9Q6 -12 8 -8L11 -7L8 -5Q8 1 0 1Q-5 1 -7 -1L-12 -2L-11 -5Z" fill="#a4672f" ${k}/>\n<circle cx="5" cy="-8" r="1.1" fill="#2b1a10"/>\n<path d="M-5 -4Q0 -6 3 -3Q-1 -1 -5 -4Z" fill="#7a4520"/>`),
  'adler': svg('-34 -18 68 30', `<path data-part="x" d="M-2 -2Q-14 -14 -32 -12Q-26 -8 -28 -6Q-20 -6 -22 -2Q-14 -2 -14 1Q-8 2 -2 3Z" fill="#8a5a30" ${k}/>\n<path d="M2 -2Q14 -14 32 -12Q26 -8 28 -6Q20 -6 22 -2Q14 -2 14 1Q8 2 2 3Z" fill="#8a5a30" ${k}/>\n<path d="M-4 -3Q0 -9 4 -3Q5 4 2 8L4 11L0 9L-4 11L-2 8Q-5 4 -4 -3Z" fill="#a4672f" ${k}/>\n<circle cx="0" cy="-6" r="3.6" fill="#f6e8cd" ${k}/>`),
};
for (const [n, v] of Object.entries(NEU)) fs.writeFileSync(D + `figures/${n}.svg`, v.replace(' data-part="x"', ''));
// [Figur, x, y, Klasse, Phase s, gespiegelt]; Malreihenfolge
export const P = {
  feuer: [['feuer-flamme', 414, 566, 'flackern', 0, 0]],
  wasserglanz: [[252, 251, 0], [476, 487, 1.1], [712, 249, 0.6], [940, 174, 1.8], [96, 519, 2.3], [678, 370, 0.3], [352, 89, 1.4]].map(([x, y, d]) => ['wasserglanz', x, y, 'glanz', d, 0]),
  ringe: [['wasserring', 690, 370, 'ring', 0, 0], ['wasserring', 690, 370, 'ring', 1.6, 0]],
  augen: [['augenlicht', 95, 351, 'auge', 0, 0], ['augenlicht', 61, 402, 'auge', 0.9, 0], ['augenlicht', 428, 440, 'auge', 1.7, 0]],
  rauch: [0, 1.2, 2.4].map((d) => ['rauch', 92, 243, 'rauch', d, 0]),
  funken: [[846, 352, 0], [812, 432, 0.35], [852, 476, 0.7], [820, 512, 1.05], [858, 400, 1.4]].map(([x, y, d]) => ['funke', x, y, 'funke', d, 0]),
  glanz: [[[450, 196], 0], [[515, 192], 1.2], [[672, 345], 2.1], [[944, 500], 0.7], [[1000, 470], 2.6]].map(([[x, y], d]) => ['gold-glanz', x, y, 'blitzen', d, 0]),
  spatz: [['spatz', 658, 346, 'pick', 0, 0], ['spatz', 726, 394, 'pick', 1.3, 1]],
  gluehwuermchen: [[-260, 330], [-160, 420], [-90, 250], [30, 560], [30, 90], [210, 520], [330, 140], [560, 470], [660, 140], [790, 560], [880, 250], [1000, 300], [1150, 380], [-30, 470]].map(([x, y], i) => ['gluehwuermchen', x, y, 'gluehen', (i * 0.73) % 4, 0]),
  adler: [['adler', 620, 110, 'kreisen', 0, 0]],
};
fs.writeFileSync(D + 'strasse-der-riesen-positions.json', JSON.stringify(P));
fs.writeFileSync(D + 'strasse-der-riesen-motion.json', JSON.stringify({
  _info: 'Animationswerte Straße der Riesen (V2). Zeiten s, Strecken Rahmen-px (Kachel 40, Feld ab 50,50). Positionen: strasse-der-riesen-positions.json [Figur,x,y,Klasse,Phase,gespiegelt]. prefers-reduced-motion: Figuren in Grundstellung, funke/ring/rauch/adler/wolken aus, auge 0.6 konstant.',
  skalierung: { flackern: 0.55, rauch: 0.5, blitzen: 0.45, gluehen: 1.5, kreisen: 0.9 },
  flackern: { scaleY: [1, 1.14], scaleX: [1, 0.9], periodeS: 0.5 },
  glanz: { deckkraft: [0.1, 1], periodeS: 3 },
  ring: { scale: [0.35, 1.05], deckkraft: [0.8, 0], periodeS: 3.2, kurve: 'ease-out' },
  auge: { deckkraft: [0.55, 1], scale: [0.92, 1.08], periodeS: 2.6, kurve: 'sinus' },
  rauch: { start: [0, 0], ende: [-14, -46], scale: [0.25, 0.75], deckkraft: [0.85, 0], periodeS: 3.6 },
  funke: { sichtbarAnteil: 0.16, periodeS: 1.75, scale: [0.5, 1.15], dyPx: [0, -6] },
  blitzen: { sichtbarAnteil: 0.22, periodeS: 3.4, scale: [0.2, 0.6] },
  pick: { rotGrad: [0, 0, 24, 0, 24, 0], periodeS: 2.8, pivot: 'Füße (0,0)' },
  gluehen: { deckkraft: [0.1, 1], dxPx: [-7, 7], dyPx: [-5, 5], periodeS: 4, scale: 1.5 },
  kreisen: { mittelpunktPx: [620, 110], radiusPx: [150, 55], periodeS: 26, fluegelScaleX: [1, 0.82], fluegelPeriodeS: 1.6, bankGradMax: 8, schattenOffsetPx: [34, 46], schattenDeckkraft: 0.18, scale: 0.9 },
  wolken: { hinweis: 'Canvas: 3 weiche Wolkenschatten (Ellipsen, 2 Schichten), ziehen langsam nach Nordost ab, über Boden und Weg, UNTER Türmen und Gegnern', farbe: '#3d3a5c', deckkraft: 0.09, ellipsen: [[120, 500, 170, 70], [640, 260, 140, 60], [980, 90, 220, 90]], tempoPxProS: [9, -3], umlaufPx: 1900 },
  reducedMotion: 'siehe _info',
}, null, 1));
