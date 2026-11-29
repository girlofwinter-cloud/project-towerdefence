// B-246: Nachtfriedhof im Albtraum, Variante B "Gräberallee, Moorpfad" (Bauvorlage docs/design/elemente/Karte-Nachtfriedhof-B.md).
// Gleiche Formen wie normal (src/painted-graveyard.js), Nachtfarben: Blutpfützen mit rotem Glanz, Glutlaternen, glühende
// Gruft-Tür und Kapellenfenster, rostrote Zaunspitzen, rote Augen in hohlen Randbäumen. Wege, Friedhöfe, Hindernisse und
// Bauplätze bleiben wie in MAPS.graveyard.
// Bewegung nutzt die Effekte der anderen Albtraum-Karten wieder: Irrlichter (rise, wie Wiese/Vulkan), fallendes Laub
// (fall, wie Zangenangriff), Mondglanz auf Grabsteinen (twinkle, wie Eiswelt), glimmende Blutpfützen (pulse) und
// Grabnebel, der aus den Friedhöfen steigt (smoke, wie Vulkan).
import { EYE_GNARL, GY_LAYOUT, cryptDoors, lanternLights } from '../painted-graveyard.js';
import { TILE, PAINTED_STYLE } from '../config.js';

const EYE = '#ff3a3a', EMBER = '#ffb02a'; // nm-eye-red, nm-eye-ember

// Gruft-Tür (Spiel-px, Mitte der Tür) und Lampenmitten der vier Laternen
export const DOORS = cryptDoors();
export const LANTERNS = lanternLights();
// Grabnebel: Mitten der Nebelschwaden auf den Friedhöfen (Spiel-px)
export const MIST = GY_LAYOUT.flatMap((y) => y.fog.map(([x, yy]) => [Math.round(x * TILE), Math.round((yy - 0.3) * TILE)]));

const K = TILE / PAINTED_STYLE.unit; // Entwurfs-px -> Spiel-px
const r1 = (n) => Math.round(n * 10) / 10;
// Marken der Szene (Spiel-px): Blutpfützen auf dem Moorweg, Glanzpunkt oben an Grabsteinen und Steinkreuzen
export function graveyardMarks(sc) {
  const gy = sc.gy;
  if (!gy) return {};
  return {
    puddle: gy.mud.puddles.map((p) => [r1(p.x * K), r1(p.y * K)]),
    stone: gy.figs.filter((g) => g.kind === 'grave' || g.kind === 'stonecross')
      .map(({ box: [x0, y0, x1, y1] }) => [r1(((x0 + x1) / 2) * K), r1((y0 + (y1 - y0) * 0.2) * K)]),
  };
}

export default {
  painted: {
    ground: ['#463a50', '#3a3046', '#2a2232'],
    mottle: [0.16, 0.12, 0.2], mottleOpacity: 0.6,
    lit: [0.7, 0.55, 0.9], litOpacity: 0.14,
    sun: ['#8a4aff', '#c58aff'],
    dotKind: 'tuft', dots: ['#1a1420', '#2a2232', '#c58aff'], dotChance: 0.15,
    pineShare: 0.35, leafy: 'gnarl',
    trunk: ['#1a1420', '#4a3e56'], pine: ['#120c16', '#2a2232', '#2a2232', '#4a3e56'],
    rock: ['#6a7090', '#a6acc8'],
    mud: { edge: '#4a3036', core: '#1a0e14', wet: '#0c060a', clod: '#5a3a40', root: ['#120c16', '#4a3036'], puddle: ['#2a0f14', '#ff6a5a'], tuft: ['#2a2232', '#1a1420'] },
    yard: {
      ground: '#241c2a', aisle: '#3e3446', aisleTuft: '#8a6aa8', aisleFlower: '#c58aff', fence: ['#120c16', '#5a2030'], grave: ['#9a8a9a', '#4a3e56'],
      crypt: ['#7a6e86', '#3a3046'], roof: '#2a2232', door: '#2a0f14', doorGlow: '#ff3a3a', lantern: '#ffb02a', cross: ['#5a4048', '#2a1a20'],
      moss: '#5a2030', mossStone: '#5a2030', stoneLight: '#e8ecf8', fog: '#e6b8ff', fogAlpha: 0.13, fogBand: 0.12,
    },
  },
  shapes: { eyeGnarl: EYE_GNARL },
  frame: {
    big: ['gnarl', 'gnarl', 'pine', 'eyeGnarl'],
    mid: ['gnarl', 'pine'],
  },
  noCliffs: true,
  marks: graveyardMarks,
  // Bewegung (Spiel-px), Reihenfolge = Wichtigkeit; Summe Desktop 54, Handy 27 (Grenzen NM_MOTION)
  motion: [
    { kind: 'pulse', count: [1, 1], color: EYE, base: 0.55, r: [22, 14], at: DOORS },        // Gruft-Tür glüht
    { kind: 'pulse', count: [4, 2], color: EMBER, base: 0.55, at: LANTERNS },              // Laternen glimmen
    { kind: 'blink', count: [3, 3], color: EYE },                                           // Augen in hohlen Randbäumen
    { kind: 'pulse', count: [5, 3], color: EYE, base: 0.6, r: [18, 9], on: 'puddle' },     // Blutpfützen glimmen
    { kind: 'rise', count: [16, 8], color: '#e6f6ff', halo: '#c58aff', haloAlpha: 0.5, r: [2, 3] },  // Irrlichter
    { kind: 'twinkle', count: [6, 3], color: '#e8ecf8', alpha: [0.1, 0.85], on: 'stone' }, // Mondglanz auf Grabsteinen
    { kind: 'smoke', count: [4, 1], color: '#c58aff', alpha: 0.3, r: 14, period: 5, at: MIST }, // Grabnebel steigt auf
    { kind: 'fog', count: [3, 2], color: '#e6b8ff', alpha: [0.1, 0.16] },
    { kind: 'fall', count: [12, 4], color: '#9a8a9a', alpha: 0.6, r: [1.4, 2.6], period: 9 }, // welkes Laub, blass
  ],
  // B-261: Normal-Look, freundlich: Laternen glimmen warm (map-graveyard-lantern), Mondglanz auf Grabsteinen,
  // Glühwürmchen (gold-light) statt Irrlichtern. Kein Fluss auf der Karte. Summe Desktop 18, Handy 10
  dayMarks: graveyardMarks,
  day: [
    { kind: 'pulse', count: [4, 2], color: '#ffd27a', base: 0.5, at: LANTERNS },
    { kind: 'twinkle', count: [6, 3], color: '#ffffff', alpha: [0.1, 0.85], on: 'stone' },
    { kind: 'rise', count: [8, 5], color: '#ffe27a', halo: '#ffd27a', haloAlpha: 0.4, r: [2, 2.8] },
  ],
};
