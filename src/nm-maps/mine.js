// B-282: Bergwerk. Noch kein Albtraum (MAPS.mine.noNightmare); hier nur die Bewegung im Normal-Look (Bauvorlage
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
