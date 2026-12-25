// Aufstellung der Wolkenhirten je Karte: deco = feste Teile (Szene), L = Akteure. Rahmen-px, Fuß = Position.
import { S } from './lib.mjs';
import { liste } from './akteure.mjs';
import { jurte, zelt, stange, seile, scholle, bruecke } from './bauten.mjs';
import { W } from './volk.mjs';
const v = W.viol, g = W.gold, wh = W.white;
// Randlager: Jurte, Kochfeuer, zwei Leute, Ziege (d = Richtung zum Feld)
function lager(s, l, x, y, { d = 1, w = 48, farbe = {}, leute = true, o = {} } = {}) {
  jurte(s, x, y, w, farbe);
  l.herd(x + d * 6, y + 30);
  if (leute) { l.M('sitzt-gold', x - 16, y + 28, o); l.M('steht-flieder', x + d * 30, y + 24, { schal: true, ...o }); }
}
// Scholle im Himmel mit Zelt und Hängebrücke zum Plateau
function insel(s, l, x, y, ufer, { col = g, streif = v } = {}) {
  const d = Math.sign(ufer[0] - x);
  bruecke(s, x + d * 46, y - 1, ufer[0], ufer[1], 10);
  scholle(s, x, y, 104);
  zelt(s, x - d * 12, y - 1, 34, { col, streif });
  l.M('steht-weiss', x + d * 24, y + 2, { schal: true, sx: d });
  l.ziege('bergziege', x - d * 40, y + 2, { sx: -d });
}
const flaggen = (s, l, x0, y0, h0, x1, y1, h1, sag = 9) => { if (h0) stange(s, x0, y0 + h0, h0); if (h1) stange(s, x1, y1 + h1, h1); l.leine([x0, y0], [x1, y1], sag); };

export function pruefung() {
  const s = new S(), l = liste(11);
  insel(s, l, -146, 322, [-46, 302]);
  insel(s, l, 1046, 318, [928, 298], { col: v, streif: g });
  // Lager links und rechts oben
  lager(s, l, -18, 238, { d: -1 });
  lager(s, l, 916, 238, { d: 1, farbe: { dach: g, streif: v } });
  l.ziege('bergziege-grast', 14, 318); l.ziege('zicklein', 30, 334);
  l.ziege('bergziege', 884, 318, { sx: -1 });
  // Unten: Hirten am Windtor und am rechten Rand
  zelt(s, -34, 520, 38, { col: wh, streif: W.korall });
  l.M('hirte', 66, 569, { schal: true }); l.M('kind', 118, 569, { huepf: true });
  l.ziege('bergziege', 98, 570, { sx: -1 }); l.ziege('bergziege-grast', -2, 548);
  zelt(s, 912, 566, 38, { col: g, streif: v });
  l.M('kiepe-weiss', 880, 590, { sx: -1 }); l.ziege('bergziege', 894, 522);
  // Pilger bringen den Göttern Gaben (je zwei am Fuß des Kolosses)
  for (const [x, y, x2, c] of [[182, 608, 280, 'gold'], [382, 529, 482, 'weiss'], [622, 569, 720, 'flieder'], [580, 369, 682, 'gold'], [102, 329, 202, 'weiss']]) {
    l.M('kniet-' + c, x, y); l.M('kniet-' + (c === 'gold' ? 'flieder' : 'gold'), x2, y, { sx: -1 });
  }
  l.M('jubelt-gold', 468, 128, { huepf: true }); l.M('jubelt-flieder', 632, 128, { huepf: true });
  l.M('sitzt-weiss', 346, 208); l.ziege('bergziege', 392, 209);
  l.M('wache-flieder', 790, 209);
  // Trägerzug unter dem Plateaurand
  [['kiepe-gold', 0], ['geht-flieder', .09], ['geht-weiss', .2], ['kiepe-flieder', .55], ['geht-gold', .64]].forEach(([f, p]) => l.gang(f, [[196, 640], [470, 644], [700, 638], [848, 640]], 12, p));
  // Gebetsfahnen: oben im Himmel und an den Lagern
  flaggen(s, l, 62, 24, 34, 232, 20, 34, 8);
  flaggen(s, l, 672, 20, 34, 842, 26, 34, 8);
  flaggen(s, l, -74, 150, 50, 42, 164, 46);
  flaggen(s, l, 858, 162, 46, 976, 150, 50);
  flaggen(s, l, -214, 262, 0, -146, 232, 74, 6); flaggen(s, l, 1046, 228, 74, 1118, 260, 0, 6);
  flaggen(s, l, 52, 522, 46, 128, 520, 46, 6);
  l.schwarm(-260, 60); 
  seile(s, l.SEILE);
  return { deco: s.toString(), L: l };
}

export function stuhl() {
  const s = new S(), l = liste(23);
  insel(s, l, -150, 300, [-46, 322], { col: g, streif: v });
  insel(s, l, 1050, 350, [930, 372], { col: wh, streif: W.korall });
  lager(s, l, -14, 250, { d: -1, farbe: { dach: g, streif: v } });
  lager(s, l, 912, 270, { d: 1 });
  // Die Tafel wird gedeckt
  l.M('tablett-gold', 298, 408, { schal: true }); l.M('tablett-weiss', 598, 408, { sx: -1 });
  l.M('jubelt-flieder', 408, 409, { huepf: true }); l.M('tablett-flieder', 528, 409, { sx: -1 });
  // Speisen die Freitreppe hinauf
  l.gang('tablett-weiss', [[350, 652], [358, 540]], 11, .05, { pendel: true });
  l.gang('tablett-gold', [[466, 650], [458, 542]], 9, .6, { pendel: true });
  // Festplatz im Olivenhain
  l.herd(84, 248); l.M('trommel-gold', 126, 249); l.M('floete-weiss', 158, 248);
  l.M('jubelt-flieder', 198, 249, { huepf: true, schal: true }); l.M('jubelt-gold', 232, 248, { huepf: true }); l.M('kind', 264, 249, { huepf: true });
  l.M('sitzt-weiss', 108, 420); l.M('sitzt-flieder', 140, 434);
  l.M('steht-gold', 624, 488); l.M('steht-flieder', 616, 289); l.M('steht-weiss', 686, 289, { sx: -1 });
  l.herd(590, 569); l.M('steht-gold', 622, 569, { sx: -1 });
  jurte(s, 90, 598, 46, { dach: W.korall, streif: wh }); l.M('sitzt-gold', 60, 608); l.M('kind-steht', 122, 608);
  // Musik und Tanz im Rand
  l.M('floete-gold', -40, 430, { schal: true }); l.M('jubelt-weiss', -10, 436, { huepf: true }); l.M('trommel-flieder', 882, 472); l.M('jubelt-gold', 920, 478, { huepf: true, sx: -1 });
  zelt(s, -44, 568, 38, { col: v, streif: g }); l.ziege('bergziege', 6, 588);
  zelt(s, 920, 576, 38, { col: g, streif: v }); l.ziege('bergziege-grast', 880, 598, { sx: -1 });
  // Laternenketten
  const kette = (x0, y0, h0, x1, y1, h1, sag = 8) => { if (h0) stange(s, x0, y0 + h0, h0); if (h1) stange(s, x1, y1 + h1, h1); l.leine([x0, y0], [x1, y1], sag, { art: 'laterne', abstand: 30 }); };
  kette(56, 232, 48, 284, 230, 48, 5);
  kette(56, 544, 0, 124, 540, 0, 5);
  kette(-72, 368, 60, 36, 362, 60);
  kette(866, 396, 60, 974, 404, 60);
  kette(300, 620, 30, 372, 626, 0, 4); kette(448, 626, 0, 522, 620, 30, 4);
  flaggen(s, l, 60, 30, 30, 226, 26, 30, 7);
  flaggen(s, l, 690, 26, 30, 756, 30, 30, 5);
  l.schwarm(-260, 70, 3, 30);
  seile(s, l.SEILE);
  return { deco: s.toString(), L: l };
}

export function orogas() {
  const s = new S(), l = liste(37);
  const W_ = { hide: false, schreck: true };
  insel(s, l, -146, 252, [-46, 276], { col: g, streif: v });
  lager(s, l, -14, 236, { d: -1 });
  zelt(s, -40, 508, 40, { col: g, streif: v }); l.M('sitzt-weiss', -6, 520); l.ziege('bergziege', 22, 494); l.ziege('zicklein', -36, 546);
  zelt(s, 1030, 446, 42, { col: v, streif: g });
  // Wache am Tor (bleibt während der Welle und erschrickt beim Klopfen)
  l.M('wache-flieder', 774, 374, W_); l.M('wache-gold', 946, 334, { ...W_, sx: -1 });
  l.M('wache-weiss', 802, 448, { ...W_, schal: true }); l.M('wache-flieder', 978, 448, { ...W_, sx: -1 });
  l.M('wache-gold', 992, 556, { ...W_, sx: -1 }); l.herd(880, 448); l.M('sitzt-weiss', 846, 446, W_);
  l.M('horn-gold', 700, 168, { ...W_, schal: true });
  l.M('wache-gold', 624, 569, { ...W_, sx: -1 }); l.M('steht-flieder', 720, 569, W_);
  l.M('trommel-weiss', 308, 529, W_); l.M('sitzt-gold', 424, 529, W_);
  l.M('steht-gold', 302, 128, W_); l.M('sitzt-flieder', 432, 128, W_);
  l.M('wache-weiss', 190, 209, W_); l.M('steht-gold', 236, 209, W_);
  // Familie im Reiselager, Kinder hinter dem Tempelflügel
  jurte(s, 90, 598, 46); l.M('steht-weiss', 58, 608); l.M('kind-steht', 122, 608, { schreck: true });
  l.M('kind-steht', 74, 449, { schreck: true }); l.M('kind', 112, 449, { huepf: true, schreck: true });
  l.ziege('bergziege-grast', 92, 170); l.ziege('bergziege', 66, 150, { sx: -1 });
  l.gang('wache-flieder', [[186, 640], [560, 642]], 9, .0, { pendel: true, hide: false, schreck: 'schreck-flieder' });
  l.gang('geht-gold', [[186, 644], [560, 646]], 9, .5, { pendel: true, hide: false, schreck: 'schreck-gold' });
  // Schreck-Zeichen über den Posten
  for (const [x, y] of [[774, 326], [946, 286], [700, 130], [670, 532], [366, 494], [212, 172], [366, 100]]) l.add('ausruf', x, y, 'klopf', { luft: true, z: 2000 });
  flaggen(s, l, 298, 30, 34, 444, 26, 34, 8);
  flaggen(s, l, -74, 150, 50, 42, 160, 46);
  flaggen(s, l, -220, 196, 0, -146, 168, 72, 6);
  flaggen(s, l, 988, 356, 56, 1086, 372, 60, 7);
  flaggen(s, l, 52, 546, 40, 128, 544, 40, 5);
  seile(s, l.SEILE);
  return { deco: s.toString(), L: l };
}

// Horizont beruhigen (nur Sechster Stuhl und Orogas; Prüfung der Fünf bleibt unberührt): wenige dunstige Töne
export const HORIZONT = {
  stuhl: { '#323f6e': '#48527a', '#3f4d80': '#525a80', '#565a90': '#5f6286', '#80689c': '#716d90', '#b57697': '#847899', '#e28a7c': '#95849e', '#ffb06e': '#a48e9f', '#ffd596': '#b09aa2', '#f0a088': '#a28fa0', '#c08598': '#928299', '#9a78a4': '#847898' },
  orogas: { '#7f8fb0': '#9a9cb6', '#a99cc4': '#aea6c2', '#e2b4cc': '#c6b5cc', '#f4cfd0': '#d2c5d2', '#ffe3bd': '#ddd2da', '#ffe3a8': '#ddd3e0' },
};
