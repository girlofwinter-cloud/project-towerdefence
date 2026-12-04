// B-282: Bergwerk. Noch kein Albtraum (MAPS.mine.noNightmare); hier nur die Bewegung im Normal-Look (Bauvorlage
// Karte-Bergwerk, Zustände): Rauch über Schornsteinen, Essen und Festungen (smoke, wie Grillrauch und Grabnebel),
// Glut der Essen und Laterne am Bergtor glimmen (pulse, wie die Friedhofslaternen). Lagen aus src/painted-mine.js.
import { MINE_LAYOUT, mineSmokePoints } from '../painted-mine.js';
import { FRAME_MARGIN as M } from '../config.js';

const SMOKE = mineSmokePoints(); // Spiel-px
// Glut in den Essen (Mitte der Esse) und Laterne am Bergtor, Spiel-px
const forgeGlow = ([x, y]) => [x + 6 - M, y - 12 - M];
const GLOW = [MINE_LAYOUT.forgeLeft, MINE_LAYOUT.forgeBottom, MINE_LAYOUT.forgeTop].map(forgeGlow);
const [lx, ly] = MINE_LAYOUT.lantern;

export default {
  // Summe Desktop 12, Handy 6
  day: [
    { kind: 'smoke', count: [8, 4], color: '#e8d8c8', alpha: 0.7, r: 5, lift: 22, period: 2.4, hideStill: true, at: SMOKE }, // map-mine-smoke
    { kind: 'pulse', count: [3, 1], color: '#ff9a3c', base: 0.5, r: 12, period: 1.3, at: GLOW },                       // map-mine-ember
    { kind: 'pulse', count: [1, 1], color: '#ffe27a', base: 0.6, r: 10, period: 1.3, at: [[lx - M, ly - 4 - M]] },    // gold-light
  ],
};
