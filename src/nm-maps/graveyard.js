// B-246: Nachtfriedhof im Albtraum, Variante B "Gräberallee, Moorpfad" (Bauvorlage docs/design/elemente/Karte-Nachtfriedhof-B.md).
// Gleiche Formen wie normal (src/painted-graveyard.js), Nachtfarben: Blutpfützen mit rotem Glanz, Glutlaternen, glühende
// Gruft-Tür und Kapellenfenster, rostrote Zaunspitzen, rote Augen in hohlen Randbäumen. Wege, Friedhöfe, Hindernisse und
// Bauplätze bleiben wie in MAPS.graveyard.
import { EYE_GNARL, cryptDoors, lanternLights } from '../painted-graveyard.js';

const EYE = '#ff3a3a', EMBER = '#ffb02a'; // nm-eye-red, nm-eye-ember

// Gruft-Tür (Spiel-px, Mitte der Tür) und Lampenmitten der vier Laternen
export const DOORS = cryptDoors();
export const LANTERNS = lanternLights();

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
  // Bewegung (Spiel-px), Reihenfolge = Wichtigkeit; Summe Desktop 10, Handy 8
  motion: [
    { kind: 'pulse', count: [1, 1], color: EYE, base: 0.55, r: [22, 14], at: DOORS },        // Gruft-Tür glüht
    { kind: 'pulse', count: [4, 2], color: EMBER, base: 0.55, at: LANTERNS },              // Laternen glimmen
    { kind: 'blink', count: [3, 3], color: EYE },                                           // Augen in hohlen Randbäumen
    { kind: 'fog', count: [2, 2], color: '#e6b8ff', alpha: [0.1, 0.16] },
  ],
};
