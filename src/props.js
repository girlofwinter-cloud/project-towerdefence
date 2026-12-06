// B-294 Prop-Bibliothek: wiederkehrende Formen (Bäume, Fels, Palme, Laterne, Eis-Teile ...) als reine SVG-Strings.
// Kein DOM, kein Canvas, in Node testbar. Die Formfunktionen svg(c) bekommen eine flache Palette c (Schlüssel wie in
// PAINTED_PALETTE, src/config.js) und liefern die Elemente in Entwurfs-px (Kachel = 57). Wiese und alle Karten in
// render-painted.js bauen PINE/ROUND/BARE/ROCK/Brücke von hier; Farbsätze Tag/Nacht: PROP_PALETTES (config.js),
// Tokens prop.<teil>.tag/.nacht, SVG-Dateien docs/design/system/props/ (erzeugt mit scripts/design-props.mjs).
import { PROP_PALETTES, PROP_TOKEN_KEYS } from './config.js';

export const OL = '#2b1a10'; // Kontur (Token ink)
const f = (n) => Math.round(n * 10) / 10;

// Schneekappe auf einer Tannenstufe (Spitze ax/ay, Grundlinie b, halbe Breite hw), Tiefe d
export function snowCap(c, ax, ay, b, hw, d) {
  const w = (hw * d) / (b - ay), y = ay + d;
  return `<path d="M${ax} ${ay} L${f(ax + w)} ${f(y)} Q${f(ax + w / 2)} ${f(y - 4)} ${ax} ${f(y + 1)} Q${f(ax - w / 2)} ${f(y - 4)} ${f(ax - w)} ${f(y)} Z" fill="${c.snow}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`;
}

// ---- Bestehende Formen der Wiese (vorher in render-painted.js, Zeichnung unverändert) ----
export const ROCK = { w: 36, h: 26, svg: (c) => `<ellipse cx="20" cy="23" rx="15" ry="3.5" fill="rgba(30,20,50,.3)"/><path d="M3 22 L6 10 L16 3 L28 6 L33 17 L30 23 Z" fill="${c.rock[0]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M7 11 L16 5 L18 12 L8 20 Z" fill="${c.rock[1]}"/>`
  + (c.snow ? `<path d="M6 11 L16 3 L28 6 L31 13 Q25 10 20 13 Q14 10 6 14 Z" fill="${c.snow}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>` : '') };
export const PINE = { w: 60, h: 96, svg: (c) => `<ellipse cx="36" cy="92" rx="22" ry="5" fill="rgba(20,30,40,.35)"/><rect x="26" y="74" width="9" height="18" fill="${c.trunk[0]}" stroke="${OL}" stroke-width="2.5"/>`
  + `<path d="M30 32 L52 76 H8 Z" fill="${c.pine[0]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${c.snow ? snowCap(c, 30, 32, 76, 22, 22) : ''}`
  + `<path d="M30 14 L48 52 H12 Z" fill="${c.pine[1]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${c.snow ? snowCap(c, 30, 14, 52, 18, 25) : ''}`
  + `<path d="M30 2 L43 32 H17 Z" fill="${c.pine[2]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
  + (c.snow ? snowCap(c, 30, 2, 32, 13, 14) : `<path d="M30 6 L22 30 M30 20 L19 50" stroke="${c.pine[3]}" stroke-width="3" stroke-linecap="round" opacity=".8"/>`) };
export const ROUND = { w: 72, h: 90, svg: (c) => `<ellipse cx="42" cy="86" rx="26" ry="5.5" fill="rgba(20,30,40,.35)"/><path d="M30 86 L32 56 H42 L44 86 Z" fill="${c.trunk[1]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="22" cy="42" r="18" fill="${c.round[0]}" stroke="${OL}" stroke-width="3"/><circle cx="50" cy="40" r="19" fill="${c.round[0]}" stroke="${OL}" stroke-width="3"/><circle cx="36" cy="24" r="22" fill="${c.round[1]}" stroke="${OL}" stroke-width="3"/><path d="M22 22 Q30 10 44 12" stroke="${c.round[2]}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>`
  + (c.fruit ? `<circle cx="28" cy="38" r="3" fill="${c.fruit}"/><circle cx="52" cy="46" r="3" fill="${c.fruit}"/>` : '') };
// Kahler Baum (Vulkan): Stamm und Äste, gleiche Maße wie der Laubbaum; mit c.eyes (Variante @augen) zwei Augen im Stamm
const BARE_BRANCHES = 'M37 58 V22 M37 46 L22 32 L16 18 M22 32 L11 30 M37 38 L52 26 L57 12 M52 26 L63 27 M37 22 L31 8 M37 22 L44 9';
export const BARE = { w: 72, h: 90, svg: (c) => `<ellipse cx="42" cy="86" rx="24" ry="5" fill="rgba(20,10,10,.4)"/><path d="M30 86 L33 54 H41 L44 86 Z" fill="${c.trunk[1]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
  + `<path d="${BARE_BRANCHES}" stroke="${OL}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  + `<path d="${BARE_BRANCHES}" stroke="${c.trunk[1]}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  + `<path d="M35 70 V60" stroke="${c.pine[3]}" stroke-width="2" stroke-linecap="round" opacity=".7"/>`
  + (c.eyes ? `<circle cx="34.5" cy="74" r="2.8" fill="${c.eye}" stroke="${OL}" stroke-width="1.4"/><circle cx="40" cy="74" r="2.8" fill="${c.eye}" stroke="${OL}" stroke-width="1.4"/><circle cx="35" cy="74.4" r="1" fill="${OL}"/><circle cx="40.5" cy="74.4" r="1" fill="${OL}"/>` : '') };

// Holzbrücke (Innenteil, Maß 104 x 80 um den Mittelpunkt); die Karte setzt <g class="bridge" transform=...> darum.
// fill: Verlauf der Planken (in der Karte url(#p-wood), in Szenen-Exporten flach)
export const bridgeSvg = (c, fill = 'url(#p-wood)') => `<rect x="-52" y="-34" width="104" height="68" rx="6" fill="${fill}" stroke="#2b1a10" stroke-width="4"/>`
  + `<path d="M-52 -22 H52 M-52 -10 H52 M-52 2 H52 M-52 14 H52 M-52 26 H52" stroke="${c.bridge[2]}" stroke-width="2" opacity=".7"/>`
  + `<rect x="-52" y="-40" width="104" height="9" rx="4" fill="${c.bridge[3]}" stroke="#2b1a10" stroke-width="3"/>`
  + `<rect x="-52" y="31" width="104" height="9" rx="4" fill="${c.bridge[1]}" stroke="#2b1a10" stroke-width="3"/>`
  // B-195: zwei Moosfäden an der Brüstung (nm-moss-strand), nur wenn die Palette sie hat
  + (c.bridgeMoss ? `<path d="M-30 -36 q-3 10 1 18 q2 4 -1 8 M24 36 q3 9 -1 16" stroke="${c.bridgeMoss}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>` : '');

// ---- Neue Teile (B-294); der Szenen-Export (moveElements) kann absolute und relative Pfadbefehle verschieben ----
const SHADOW = 'rgba(20,30,40,.35)';
const PALME = { w: 72, h: 100, svg: (c) => `<ellipse cx="30" cy="92" rx="20" ry="4.5" fill="${SHADOW}"/>`
  + `<path d="M26 92 Q22 62 34 30 L40 32 Q30 62 36 92 Z" fill="${c.trunk[1]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
  + `<path d="M27 76 Q31 74 36 76 M26 62 Q31 60 36 62 M29 48 Q33 46 37 48" stroke="${c.trunk[0]}" stroke-width="2" fill="none" stroke-linecap="round"/>`
  + `<path d="M38 30 Q18 28 3 44 Q20 36 38 34 Z" fill="${c.pine[0]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M38 30 Q58 26 70 44 Q54 36 38 34 Z" fill="${c.pine[0]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M38 30 Q16 14 6 22 Q22 18 38 33 Z" fill="${c.pine[1]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M38 30 Q60 12 68 22 Q54 18 38 33 Z" fill="${c.pine[1]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M38 30 Q32 12 40 2 Q46 14 38 32 Z" fill="${c.pine[2]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M36 30 Q20 20 10 24 M40 30 Q56 20 66 24 M38 28 Q37 16 40 6" stroke="${c.pine[3]}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>`
  + `<circle cx="35" cy="35" r="4" fill="${c.trunk[0]}" stroke="${OL}" stroke-width="2"/><circle cx="42" cy="36" r="4" fill="${c.trunk[0]}" stroke="${OL}" stroke-width="2"/>` };
const BUSCH = { w: 56, h: 38, svg: (c) => `<ellipse cx="28" cy="33" rx="22" ry="4" fill="${SHADOW}"/>`
  + `<circle cx="16" cy="22" r="13" fill="${c.round[0]}" stroke="${OL}" stroke-width="3"/><circle cx="40" cy="22" r="14" fill="${c.round[0]}" stroke="${OL}" stroke-width="3"/>`
  + `<circle cx="28" cy="15" r="15" fill="${c.round[1]}" stroke="${OL}" stroke-width="3"/>`
  + `<path d="M18 12 Q24 5 33 6" stroke="${c.round[2]}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>` };
const FARN = { w: 44, h: 40, svg: (c) => `<ellipse cx="22" cy="36" rx="16" ry="3.5" fill="${SHADOW}"/>`
  + `<path d="M22 36 Q6 28 3 12 Q16 18 22 36 Z" fill="${c.pine[1]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M22 36 Q38 28 41 12 Q28 18 22 36 Z" fill="${c.pine[1]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M22 36 Q12 18 18 4 Q28 18 22 36 Z" fill="${c.pine[2]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M22 34 Q20 22 20 10 M20 32 Q10 24 7 16 M24 32 Q34 24 37 16" stroke="${c.pine[3]}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/>` };
// Laterne: bei Nacht (c.lampGlow gesetzt) mit Lichthof hinter der Lampe, bei Tag ohne
const LATERNE = { w: 40, h: 84, svg: (c) => (c.lampGlow ? `<circle cx="20" cy="18" r="18" fill="${c.lampGlow}"/>` : '')
  + `<ellipse cx="20" cy="78" rx="10" ry="3" fill="${SHADOW}"/>`
  + `<rect x="17" y="26" width="6" height="50" fill="${c.trunk[0]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M10 26 L14 10 H26 L30 26 Z" fill="${c.lampLight}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
  + `<path d="M12 10 L20 2 L28 10 Z" fill="${c.trunk[1]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M20 12 V24" stroke="${OL}" stroke-width="1.6" stroke-linecap="round"/>` };
// Zaun: ein Segment, eine Kachel breit (57)
const ZAUN = { w: 57, h: 40, svg: (c) => `<ellipse cx="28" cy="36" rx="24" ry="3.5" fill="${SHADOW}"/>`
  + `<rect x="2" y="14" width="53" height="6" rx="2" fill="${c.trunk[1]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<rect x="2" y="25" width="53" height="6" rx="2" fill="${c.trunk[1]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M6 36 V12 L10 6 L14 12 V36 Z" fill="${c.trunk[0]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M43 36 V12 L47 6 L51 12 V36 Z" fill="${c.trunk[0]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>` };
const KRISTALL = { w: 44, h: 60, svg: (c) => `<ellipse cx="22" cy="56" rx="17" ry="3.5" fill="${SHADOW}"/>`
  + `<path d="M5 54 L4 34 L10 24 L16 34 L16 54 Z" fill="${c.crystal[2]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M28 54 L28 38 L35 28 L41 38 L40 54 Z" fill="${c.crystal[2]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M14 54 L12 22 L22 4 L32 22 L30 54 Z" fill="${c.crystal[2]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
  + `<path d="M22 4 L32 22 L30 54 L22 54 Z" fill="${c.crystal[1]}" opacity=".7"/>`
  + `<path d="M17 24 L22 11 M8 32 L10 28 M32 40 L35 34" stroke="${c.crystal[0]}" stroke-width="2.5" fill="none" stroke-linecap="round"/>` };
// Welle/Schaum (Kringel), Ursprung = Mitte (wie PIRATES_CURL)
const WELLE = { w: 28, h: 14, svg: (c) => `<path d="M-9.5 2.2C-6.6 -3.7 -1.5 -3.7 0 0C0.7 2.9 -2.9 3.7 -3.7 0.7" fill="none" stroke="${c.curl}" stroke-width="1.9" stroke-linecap="round"/>` };
const BRUECKE = { w: 104, h: 80, svg: (c) => bridgeSvg(c, c.bridge[0]) };

// ---- Eis-Gruppe (aus der Pirateninseln-Albtraum-Szene, Eisige Nordsee) ----
const SCHNEEINSEL = { w: 120, h: 76, svg: (c) => {
  const pebbles = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return `<ellipse cx="${f(60 + 40 * Math.cos(a))}" cy="${f(46 + 14 * Math.sin(a))}" rx="4" ry="2.2" fill="${c.pebble}"/>`;
  }).join('');
  return `<ellipse cx="60" cy="58" rx="58" ry="16" fill="${c.ice[3]}" opacity="0.18"/>`
    + `<ellipse cx="60" cy="51" rx="52" ry="22" fill="${c.ice[0]}" stroke="${OL}" stroke-width="2.6"/>`
    + `<ellipse cx="60" cy="45" rx="50" ry="20" fill="${c.ice[1]}" stroke="${OL}" stroke-width="2.6"/>`
    + pebbles
    + `<path d="M30 52 L44 58 L58 54 M70 50 L82 56" fill="none" stroke="${c.ice[2]}" stroke-width="1.6" stroke-linecap="round"/>`
    + `<path d="M34 36 Q50 28 70 32" fill="none" stroke="${c.ice[3]}" stroke-width="2.2" stroke-linecap="round"/>`;
} };
const ESCHOLLE = { w: 70, h: 44, svg: (c) => `<ellipse cx="35" cy="34" rx="33" ry="9" fill="${c.ice[3]}" opacity="0.18"/>`
  + `<path d="M8 30 L22 40 L48 40 L66 28 L62 14 L36 6 L12 12 Z" fill="${c.ice[0]}" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/>`
  + `<path d="M8 25.5 L22 35.5 L48 35.5 L66 23.5 L62 9.5 L36 1.5 L12 7.5 Z" fill="${c.ice[1]}" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/>`
  + `<path d="M18 18 L32 26 L44 22" fill="none" stroke="${c.ice[2]}" stroke-width="1.4" stroke-linecap="round"/>`
  + `<path d="M14 12 Q28 6 42 9" fill="none" stroke="${c.ice[3]}" stroke-width="2.2" stroke-linecap="round"/>` };
// Festgefrorenes Schiff: Rumpf im Eis, Mast mit verschneitem Segel
const EISSCHIFF = { w: 120, h: 100, svg: (c) => `<ellipse cx="60" cy="86" rx="56" ry="12" fill="${c.ice[0]}" stroke="${OL}" stroke-width="2.6"/>`
  + `<ellipse cx="60" cy="82" rx="54" ry="11" fill="${c.ice[1]}" stroke="${OL}" stroke-width="2.6"/>`
  + `<rect x="58" y="8" width="5" height="46" fill="${c.bridge[1]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M63 12 Q90 20 88 44 L63 46 Z" fill="${c.ice[1]}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`
  + `<path d="M24 56 Q30 78 60 80 Q92 78 98 54 L90 52 H32 Z" fill="${c.bridge[1]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`
  + `<path d="M30 62 Q60 70 92 60" fill="none" stroke="${c.bridge[0]}" stroke-width="3" stroke-linecap="round"/>`
  + `<path d="M28 54 Q60 44 94 54 Q86 58 60 56 Q38 58 28 54 Z" fill="${c.ice[1]}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`
  + `<path d="M40 76 L50 82 M72 79 L82 76" fill="none" stroke="${c.ice[2]}" stroke-width="1.6" stroke-linecap="round"/>` };
// Eisloch (Strudel), Ursprung = Mitte
const EISLOCH = { w: 56, h: 44, svg: (c) => `<ellipse cx="0" cy="0" rx="20" ry="15.2" fill="none" stroke="${c.ice[3]}" stroke-width="2" stroke-dasharray="4.8 4.8"/>`
  + `<ellipse cx="0" cy="0" rx="17.6" ry="12" fill="${c.deep}" stroke="${OL}" stroke-width="2.8"/>`
  + `<ellipse cx="0" cy="0" rx="12" ry="7.6" fill="none" stroke="${c.ice[1]}" stroke-width="1.6" stroke-dasharray="5.6 3.2"/>`
  + `<path d="M-6.8 -4.4A1 1 0 1 1 -4.8 -4.4A2 2 0 1 1 -8.8 -4.4A3 3 0 1 1 -2.8 -4.4A4 4 0 1 1 -10.8 -4.4" fill="none" stroke="#fff3d2" stroke-width="1.3" stroke-linecap="round"/>`
  + `<path d="M6.8 -4.4A1 1 0 1 1 8.8 -4.4A2 2 0 1 1 4.8 -4.4A3 3 0 1 1 10.8 -4.4A4 4 0 1 1 2.8 -4.4" fill="none" stroke="#fff3d2" stroke-width="1.3" stroke-linecap="round"/>`
  + `<path d="M18 0L21 -3L25 -1L24 3L19 4Z M13.1 10.3L16.1 7.3L20.1 9.3L19.1 13.3L14.1 14.3Z M-13.5 13.9L-10.5 10.9L-6.5 12.9L-7.5 16.9L-12.5 17.9Z M-22.7 5.5L-19.7 2.5L-15.7 4.5L-16.7 8.5L-21.7 9.5Z M-13.5 -13.9L-10.5 -16.9L-6.5 -14.9L-7.5 -10.9L-12.5 -9.9Z M13.1 -10.3L16.1 -13.3L20.1 -11.3L19.1 -7.3L14.1 -6.3Z" fill="${c.ice[1]}" stroke="${OL}" stroke-width="1.2" stroke-linejoin="round"/>` };
// Orca (ruhig, ohne Fontäne), Ursprung = Anker wie in der Szene
const ORCA = { w: 60, h: 50, svg: (c) => `<ellipse cx="0" cy="8" rx="17" ry="4" fill="none" stroke="${c.ice[3]}" stroke-width="2" stroke-dasharray="5.6 4"/>`
  + `<path d="M-12 1L-8 -26C-3 -20 0 -9 2 -1Z" fill="${c.orca[0]}" stroke="${OL}" stroke-width="1.9" stroke-linejoin="round"/>`
  + `<path d="M-22.1 9.6C-20.2 -3.8 -2.9 -9.6 11.5 -4.8C19.2 -1.4 22.1 4.8 21.1 9.6Z" fill="${c.orca[0]}" stroke="${OL}" stroke-width="1.9" stroke-linejoin="round"/>`
  + `<path d="M4 -3.6C7 -6 13 -5 14 -3C12 -1.6 7 -1.6 4 -3.6Z" fill="${c.orca[1]}"/>`
  + `<path d="M-4 8C2 3 12 2 20 5L20.6 9.6L-4 9.6Z" fill="${c.orca[1]}" stroke="${OL}" stroke-width="1.2" stroke-linejoin="round"/>`
  + `<circle cx="16" cy="0.4" r="1.1" fill="${c.orca[1]}"/>`
  + `<path d="M-21.1 9.6L21.1 9.6" stroke="${c.ice[3]}" stroke-width="1.9" stroke-linecap="round"/>` };

// Teil -> Zeichnung, Sichtfeld (viewBox in Entwurfs-px) und Fußpunkt (dort steht das Teil auf dem Boden)
const meta = (shape, box, foot) => ({ shape, box, foot });
export const PROPS = {
  tanne: meta(PINE, [0, 0, 60, 96], [36, 92]),
  laubbaum: meta(ROUND, [0, 0, 72, 90], [42, 86]),
  kahlbaum: meta(BARE, [0, 0, 72, 90], [42, 86]),
  fels: meta(ROCK, [0, 0, 36, 26], [20, 23]),
  palme: meta(PALME, [0, 0, 72, 100], [30, 92]),
  busch: meta(BUSCH, [0, 0, 56, 38], [28, 33]),
  farn: meta(FARN, [0, 0, 44, 40], [22, 36]),
  laterne: meta(LATERNE, [0, 0, 40, 84], [20, 78]),
  zaun: meta(ZAUN, [0, 0, 57, 40], [28, 36]),
  kristall: meta(KRISTALL, [0, 0, 44, 60], [22, 56]),
  wellenkringel: meta(WELLE, [-14, -7, 28, 14], [0, 0]),
  bruecke: meta(BRUECKE, [-52, -40, 104, 80], [0, 0]),
  schneeinsel: meta(SCHNEEINSEL, [0, 0, 120, 76], [60, 60]),
  eisscholle: meta(ESCHOLLE, [0, 0, 70, 44], [35, 34]),
  eisschiff: meta(EISSCHIFF, [0, 0, 120, 100], [60, 88]),
  eisloch: meta(EISLOCH, [-28, -22, 56, 44], [0, 0]),
  orca: meta(ORCA, [-30, -30, 60, 50], [0, 0]),
};
// Varianten: schnee = Schneekappen, augen = leuchtende Augen im kahlen Baum
export const PROP_VARIANTS = { tanne: ['schnee'], fels: ['schnee'], kahlbaum: ['augen'] };
export const PROP_MODES = ['tag', 'nacht'];

export function propPalette(mode = 'tag', variant = null) {
  const base = PROP_PALETTES[mode];
  if (!base) throw new Error(`Unbekannter Farbsatz: ${mode}`);
  return { ...base, snow: variant === 'schnee' ? base.snowCap : null, eyes: variant === 'augen' };
}
function check(name, variant) {
  if (!PROPS[name]) throw new Error(`Unbekanntes Teil: ${name}`);
  if (variant && !(PROP_VARIANTS[name] || []).includes(variant)) throw new Error(`Teil ${name} hat keine Variante @${variant}`);
}
// Elemente eines Teils (ohne <svg>-Hülle)
export function propSvg(name, { mode = 'tag', variant = null } = {}) {
  check(name, variant);
  return PROPS[name].shape.svg(propPalette(mode, variant));
}
export function propFileName(name, variant = null) { return variant ? `${name}@${variant}` : name; }
// Einzelne SVG-Datei eines Teils (viewBox = Sichtfeld, Fußpunkt als data-foot)
export function propStandalone(name, opts = {}) {
  check(name, opts.variant);
  const { box, foot } = PROPS[name];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}" width="${box[2]}" height="${box[3]}" data-foot="${foot.join(' ')}">\n${propSvg(name, opts)}\n</svg>\n`;
}
// Token prop.<teil>.<tag|nacht>: Wert "<schlüssel>=<farben>; ..." in Reihenfolge von PROP_TOKEN_KEYS (Eis-Teile: siehe README)
export function propTokenValue(teil, mode) {
  const keys = PROP_TOKEN_KEYS[teil];
  if (!keys) throw new Error(`Kein Token für ${teil}`);
  return keys.map((k) => { const v = PROP_PALETTES[mode][k]; return `${k}=${v == null ? '-' : Array.isArray(v) ? v.join(' ') : v}`; }).join('; ');
}

// ---- Szenen-Export: Teile als einzelne Elemente (kein <use>, kein <g>, kein transform), lesbar mit parseFigure ----
const num = (v) => Math.round(v * 1000) / 1000;
function movePath(d, dx, dy, s) {
  const out = [];
  let first = true;
  for (const m of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const cmd = m[1], a = (m[2].match(/-?\d*\.?\d+(?:e-?\d+)?/gi) || []).map(Number);
    if (cmd === 'Z' || cmd === 'z') { out.push(cmd); continue; }
    // relative Befehle (klein) werden nur skaliert; ein erstes "m" gilt als absolut und wird auch verschoben
    const rel = cmd !== cmd.toUpperCase() && !(first && cmd === 'm');
    const ox = rel ? 0 : dx, oy = rel ? 0 : dy;
    first = false;
    const q = [];
    if (cmd === 'H' || cmd === 'h') for (const x of a) q.push(num(x * s + ox));
    else if (cmd === 'V' || cmd === 'v') for (const y of a) q.push(num(y * s + oy));
    else if (cmd === 'A' || cmd === 'a') for (let i = 0; i < a.length; i += 7) q.push(num(a[i] * s), num(a[i + 1] * s), a[i + 2], a[i + 3], a[i + 4], num(a[i + 5] * s + ox), num(a[i + 6] * s + oy));
    else for (let i = 0; i < a.length; i += 2) q.push(num(a[i] * s + ox), num(a[i + 1] * s + oy));
    out.push(cmd + q.join(' '));
  }
  return out.join('');
}
// Skaliert um den Ursprung mit s und verschiebt um (dx, dy)
export function moveElements(svg, dx, dy, s = 1) {
  if (/<(g|use|symbol)\b/.test(svg)) throw new Error('Gruppen, <use> und <symbol> sind im Szenen-Export nicht erlaubt');
  return svg.replace(/<(path|ellipse|circle|rect)\b([^>]*?)\/>/g, (_, tag, attrs) => {
    const next = attrs.replace(/([\w-]+)="([^"]*)"/g, (_m, k, v) => {
      if (k === 'd') return `d="${movePath(v, dx, dy, s)}"`;
      if (k === 'cx' || k === 'x') return `${k}="${num(Number(v) * s + dx)}"`;
      if (k === 'cy' || k === 'y') return `${k}="${num(Number(v) * s + dy)}"`;
      if (['rx', 'ry', 'r', 'width', 'height', 'stroke-width'].includes(k)) return `${k}="${num(Number(v) * s)}"`;
      if (k === 'stroke-dasharray') return `${k}="${v.split(/\s+/).map((x) => num(Number(x) * s)).join(' ')}"`;
      return `${k}="${v}"`;
    });
    return `<${tag}${next}/>`;
  });
}
// Szene aus Teilen: items = [{ name, x, y, scale?, variant? }] mit dem Fußpunkt auf (x, y); viewBox = [x, y, w, h]
export function propsSceneSvg(items, viewBox, { mode = 'tag' } = {}) {
  const parts = items.map(({ name, x, y, scale = 1, variant = null }) => {
    check(name, variant);
    const [fx, fy] = PROPS[name].foot;
    return moveElements(propSvg(name, { mode, variant }), x - fx * scale, y - fy * scale, scale);
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox.join(' ')}" width="${viewBox[2]}" height="${viewBox[3]}">\n${parts.join('\n')}\n</svg>`;
}
