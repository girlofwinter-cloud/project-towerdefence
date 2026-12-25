// Der sechste Stuhl (Akt III, B-399, Probestrecke): Die Horde läuft um die Tafel der Götter und will auf den leeren
// Stuhl. Sechs Stühle sind Bauplätze; der Turm des Gottes auf seinem Stuhl (sechster Stuhl: jeder) reicht weiter und
// trifft härter. Nach dem Sieg wird der sechste Stuhl frei und Orogas setzt sich (Optik: painted-sechster-stuhl.js).
// Werte ungetestet (Spieltest des Menschen). Ohne DOM.
import { MAPS, DRAFT_MAPS } from '../config.js';

// Stuhlbonus: Faktoren auf den passenden Turm (tower.buff)
export const SEAT_BONUS = { range: 1.4, damage: 1.35 };

// Die sechs Stühle (Kachel, Gott, passender Turm); type null = jeder Turm
export const SEATS = [
  { god: 'anemor', name: 'Anemor', col: 7, row: 5, type: 'arrow' },
  { god: 'pyrrheus', name: 'Pyrrheus', col: 10, row: 5, type: 'cannon' },
  { god: 'chionea', name: 'Chionea', col: 13, row: 5, type: 'frost' },
  { god: 'selandra', name: 'Selandra', col: 7, row: 9, type: 'sniper' },
  { god: 'brontar', name: 'Brontar', col: 10, row: 9, type: 'lightning' },
  { god: 'orogas', name: 'Der sechste Stuhl', col: 13, row: 9, type: null },
];
const SIXTH = SEATS[5];

export const START_NOTE = 'Die Stühle gehören den Göttern: Setzt den passenden Turm darauf, er reicht weiter und trifft härter.';
export const WIN_NOTE = 'Ihr räumt Euren Turm weg, und Orogas setzt sich.';

// 'frei' | 'ok' (passender Turm) | 'matt' (falscher Turm)
export function seatState(state, seat) {
  const tower = state.towers.find((t) => t.col === seat.col && t.row === seat.row);
  if (!tower) return 'frei';
  return !seat.type || tower.type === seat.type ? 'ok' : 'matt';
}

// Boni neu setzen (Bau, Ausbau, Verkauf)
function towersChanged(state) {
  for (const tower of state.towers) {
    const seat = SEATS.find((s) => s.col === tower.col && s.row === tower.row);
    tower.buff = seat && (!seat.type || tower.type === seat.type) ? { ...SEAT_BONUS } : undefined;
    if (!seat || state.ext.seated.has(seat.god)) continue;
    if (tower.buff) {
      state.ext.seated.add(seat.god);
      state.ext.note = seat === SIXTH ? 'Euer Turm hält den sechsten Stuhl frei.' : `${seat.name} hat Platz genommen.`;
    }
  }
}

// Sieg: der Turm räumt den sechsten Stuhl
function won(state) {
  state.towers = state.towers.filter((t) => t.col !== SIXTH.col || t.row !== SIXTH.row);
  state.ext.note = WIN_NOTE;
}

// Gesperrte Kacheln aus docs/design/export/sechster-stuhl/r2/hindernisse.json, als Rechtecke [x0, x1, y0, y1]
const BLOCKS = [
  [6, 13, 6, 8], // Göttertafel
  [6, 13, 0, 1], [8, 11, 2, 2], // Tempel mit Freitreppe
  [0, 5, 2, 2], // Säulentor am Eingang
  [0, 5, 4, 4], [3, 4, 5, 5], // Olivenhain mit Trockenmauer
  [14, 15, 4, 5], // Riesenkrater
  [4, 5, 9, 10], // Sternenwarte
  [14, 15, 9, 10], // Amphorenlager des Mundschenks
  [5, 5, 6, 6], [5, 5, 8, 8], // Feuerschalen am Tafelkopf
  [1, 2, 8, 9], // Gestürzte Riesensäule
  [7, 10, 12, 13], // Treppe in die Wolken
  [13, 14, 12, 12], // Säulenstumpf und Krüge
  [0, 1, 12, 13], // Reiselager
  [18, 19, 0, 1], // Felsnadel Nordost
];
const obstacles = BLOCKS.flatMap(([x0, x1, y0, y1]) => Array.from({ length: (x1 - x0 + 1) * (y1 - y0 + 1) },
  (_, i) => [x0 + (i % (x1 - x0 + 1)), y0 + Math.floor(i / (x1 - x0 + 1))]));

export default {
  map: {
    name: 'Der sechste Stuhl',
    waypoints: [[-1, 3], [16, 3], [16, 11], [3, 11], [3, 7], [5, 7]],
    obstacles,
    obstacleReason: 'Hier stehen die Tafel, Säulen oder Felsen',
    flagTiles: [],
    world: 'alte-welt',
    noNightmare: true,
    // Gegner und Wellen wie beim Nachbarn am Götterberg (Orogas klopft)
    ...Object.fromEntries(['typeHp', 'refillEnemies', 'excludeEnemies', 'bossSwap', 'looks', 'words'].map((k) => [k, MAPS.caravan[k]])),
    horde: DRAFT_MAPS.orogas.horde,
    modifiers: { rewardFactor: 1.4 },
    winPause: 3.4, // s, bis die Siegtafel erscheint: erst setzt sich Orogas (main.js)
    theme: { painted: { scene: 'sechster-stuhl', noCastle: true, noFlag: true, loading: '#977fb6', ground: ['#977fb6', '#a991c6', '#62528e'] } },
  },
  create: () => ({ seated: new Set(), note: START_NOTE }),
  towersChanged,
  won,
  notice: (state) => state.ext.note,
};
