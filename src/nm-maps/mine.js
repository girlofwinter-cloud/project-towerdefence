// B-282: Bergwerk. B-287a: Albtraum-Palette (painted), Licht/Grusel/Geister folgen (B-287b/c). Bewegung im Normal-Look (Bauvorlage
// Karte-Bergwerk, Zustände): Rauch über Schornsteinen, Essen und Festungen (smoke, wie Grillrauch und Grabnebel),
// Glut der Essen und Laterne am Bergtor glimmen (pulse, wie die Friedhofslaternen). Lagen aus src/painted-mine.js.
// B-283: Zwerge wippen (bob, Form figure; Hammer und Hacke schwingen dabei), Lore mit Schieber und Seilbahn-Kübel
// fahren hin und her (slide, neu: keine vorhandene Art fährt hin und zurück), Augen des Steinwächters flackern (pulse).
// Die bewegten Teile stehen nicht mehr im festen Bild (mineOverSvg), Figuren aus mineFigures.
import { MINE_LAYOUT, mineSmokePoints, mineFigures, DWARF_SCALE, ROPE } from '../painted-mine.js';
import { FRAME_MARGIN as M, MAPS } from '../config.js';
import { parseFigure } from '../svg-figure.js';

const SMOKE = mineSmokePoints(); // Spiel-px
// Glut in den Essen (Mitte der Esse) und Laterne am Bergtor, Spiel-px
const forgeGlow = ([x, y]) => [x + 6 - M, y - 12 - M];
const GLOW = [MINE_LAYOUT.forgeLeft, MINE_LAYOUT.forgeBottom, MINE_LAYOUT.forgeTop].map(forgeGlow);
const [lx, ly] = MINE_LAYOUT.lantern;

// B-283: Figuren (Rahmen-px -> Spiel-px), Zwerge im Maßstab DWARF_SCALE; Grubenlampe mit Schein gold-light (wie m-glow)
const C = MAPS.mine.theme.painted.mine;
const FIG = mineFigures(C);
const els = (svg) => parseFigure(svg).all;
const dwarfPart = (id, d, extra = {}) => ({
  id, els: els(d.body), k: DWARF_SCALE, dir: d.pivot && d.pivot[0] < 0 ? -1 : 1,
  tool: d.tool ? els(d.tool) : null, pivot: d.pivot, lamp: d.lamp ? [...d.lamp, C.goldLight, 0.9] : null, ...extra,
});
const DWARVES = FIG.dwarves.map((d) => [d.at[0] - M, d.at[1] - M, [dwarfPart(`mine-${d.id}`, d)]]);
const { cart, pusher } = FIG.cart;
const CART = [[FIG.cart.at[0] - M, FIG.cart.at[1] - M, [
  { id: 'mine-cart', els: els(cart) },
  dwarfPart('mine-pusher', pusher, { dx: pusher.offset[0], dy: pusher.offset[1], bob: { amp: 2, period: 2.4 } }),
]]];
const BUCKETS = FIG.buckets.map((b) => [b.at[0] - M, b.at[1] - M, [{ id: 'mine-bucket', els: els(b.svg) }]]);
const [r0, r1, rc, r2] = ROPE.curve;
const ROPE_CURVE = [r0 - M, r1 - M, rc - M, r2 - M];
const STATUE_EYES = [FIG.eyes.map(([x, y]) => [x - M, y - M])];

export default {
  // B-287a (Bauvorlage Karte-Bergwerk-Albtraum, Tokens nm-mine-*): kalte Mondnacht, violetter Fels, dunkle Fenster (eye),
  // grünliche Laternen über goldA/goldLight. Keine Abdunkel-Fläche, Formen unverändert. `mine` wird beim Mischen ganz
  // ersetzt, darum vollständig (dwarf wie normal).
  painted: {
    ground: ['#44485e', '#3a3e54', '#30344a'], // nm-mine-1..3
    sun: ['#8ab0d0', '#1a1430'], // nm-mine-moon, nm-mine-dusk
    path: ['#1e1824', '#2b1a10', '#262030', '#665a74', '#665a74'], // nm-mine-path-groove, ink, -edge; Gleisbett und Mitte nm-mine-carved-b (Gegner-Kontur ≥ 0,25, Mensch 05.12.)
    pathDots: ['#5e5866', '#221c24'], // nm-mine-gravel-b/a
    dots: ['#7a7088', '#3a3040', '#5a5068'], // nm-mine-pebble-a/b/c
    rock: ['#5e4e6e', '#8a7c98'],
    cliff: ['#8a7c98', '#5e4e6e', '#8a7c98', '#3a2c48', '#3a2c48'],
    stone: ['#8a8094', '#665a74', '#463a54'], // nm-mine-carved-a/b/c
    mine: {
      ink: '#2b1a10', cream: '#fff3d2', gold: '#a89050', goldLight: '#b8f0a0', goldA: '#8ad890', goldB: '#5a3a30', horn: '#e3d2b0',
      base: '#3a3e54', blot: ['#44485e', '#363a50', '#4a4c64', '#30344a', '#50526a'], strata: '#8a84a0',
      pebble: ['#7a7088', '#3a3040', '#5a5068'], crack: '#1e1824', tuft: '#4a5a4a', moss: '#4a4a3a',
      crystal: ['#6ff0d8', '#f0fffc'],
      gravel: ['#221c24', '#5e5866', '#3a3440'], rail: '#2a2a30', railShine: '#9aa4b0', wood: ['#3a2c2e', '#4a3a36', '#5a4842'],
      rock: ['#8a7c98', '#5e4e6e', '#3a2c48'], peak: '#b4acc8', carved: ['#8a8094', '#665a74', '#463a54'],
      rune: '#7a8a6a', vein: '#ffc860', eye: '#26202e', flag: '#34405a',
      roof: ['#2a3440', '#3a4654'], roof2: ['#3a2630', '#4a3438'], sun: '#8ab0d0', dusk: '#1a1430',
      smoke: ['#a0a8b8', '#5a5a6a'], gong: '#7a6a48', ember: '#6a3a3a',
      dwarf: C.dwarf, // wie normal; Geister-Palette C_GHOST folgt mit B-287c
    },
  },
  noCliffs: true, // wie normal: keine Klippen-Plateaus im Rand
  // B-287a: Albtraum-Bewegung, vorerst nur die vorhandenen Lichter (Bauvorlage „Licht“); Rest folgt mit B-287b/c
  motion: [
    { kind: 'pulse', count: [1, 1], color: '#9af07a', alpha: [0.45, 0.8], r: 22, period: 2.6, at: [[lx - M, ly - 4 - M]] }, // nm-mine-lamp, Bergtor
    { kind: 'pulse', count: [1, 1], color: '#5ff0d0', alpha: [0.2, 0.9], r: 8, period: 1.8, at: STATUE_EYES },             // nm-mine-crystal-glow
  ],
  // Summe Desktop 22, Handy 16 (vier Zwerge einzeln, der Schieber fährt mit der Lore)
  day: [
    { kind: 'smoke', count: [8, 4], color: '#e8d8c8', alpha: 0.7, r: 5, lift: 22, period: 2.4, hideStill: true, at: SMOKE }, // map-mine-smoke
    { kind: 'pulse', count: [3, 1], color: '#ff9a3c', base: 0.5, r: 12, period: 1.3, at: GLOW },                       // map-mine-ember
    { kind: 'pulse', count: [1, 1], color: '#ffe27a', base: 0.6, r: 10, period: 1.3, at: [[lx - M, ly - 4 - M]] },    // gold-light
    // B-283 (Bauvorlage „Zustände“): Zwerge wippen 2 px in 2,4 s, Hammer und Hacke schwingen −35°…25° in 0,9 s
    { kind: 'bob', shape: 'figure', count: [4, 4], amp: 2, period: 2.4, swing: { range: [-35, 25], period: 0.9 }, at: DWARVES },
    { kind: 'slide', count: [1, 1], range: [-60, 120], period: 7, at: CART },                                         // Lore, 7 s
    { kind: 'slide', count: [4, 4], range: [-40, 40], period: 6, rope: ROPE_CURVE, at: BUCKETS },                     // Seilbahn, 6 s
    { kind: 'pulse', count: [1, 1], color: '#5fd0c0', base: 0.8, r: 6, period: 1.3, at: STATUE_EYES },               // map-mine-crystal
  ],
};
