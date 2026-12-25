// Der Mondspiegel (Akt III, B-399; Bauvorlage docs/design/export/mondspiegel/r2/): Logik, Daten und Zahlen. Ohne DOM.
// Ein Mondstrahl aus der Quelle steht dauerhaft auf einem von fünf steinernen Zuschauern. Antippen schwenkt ihn. Die
// Gegner sind verschleiert und nehmen nur im Strahl vollen Schaden (dort auch etwas langsamer). Zahlen ungetestet.
// Koordinaten: Rahmen-px (Feld ab FRAME_MARGIN), Spiel-px = Rahmen-px minus FRAME_MARGIN.
import { MAPS, TILE, FRAME_MARGIN, MONDSPIEGEL_HORDE, akt3Cast } from '../config.js';

export const MIRROR = {
  swing: 1.2,     // s, so lange schwenkt der Strahl
  actsFrom: 0.75, // Anteil des Schwenks, ab dem der neue Strahl wirkt
  charge: 6,      // s ab dem Antippen bis zum nächsten Schwenk
  start: 10,      // halbe Breite am Spiegel (Rahmen-px)
  margin: 8,      // Zugabe zur halben Breite (Gegner sind nicht punktförmig)
  near: 10,       // näher am Spiegel wirkt nichts
  past: 20,       // so weit reicht der Strahl über sein Ziel hinaus
  first: 1,       // Zuschauer, auf dem der Strahl zu Beginn steht (Index)
  origin: [450, 462],
  veil: 0.55,     // Schaden-Faktor außerhalb des Strahls (Schleier); im Strahl 1
  slow: 0.85,     // Tempo-Faktor im Strahl
};
// Zuschauer von links nach rechts: foot = Fußpunkt, tiles = gesperrte Kacheln [col, row, cols, rows] (zugleich Tippfläche),
// end = halbe Breite am Ziel, name = Bild im Spiegel. Der 1. und 3. Strahl kreuzen den Weg nur kurz: dafür breiter.
const PLAIN = { end: 40 };
const BRIGHT = { end: 70 };
export const WATCHERS = [
  { foot: [90, 490], tiles: [0, 8, 2, 3], name: 'Sechs am Tisch', ...BRIGHT },
  { foot: [170, 170], tiles: [2, 0, 2, 3], name: 'Das Tor, das zugeht', ...PLAIN },
  { foot: [450, 250], tiles: [9, 2, 2, 3], name: 'Der sechste Stuhl bleibt leer', ...BRIGHT },
  { foot: [730, 170], tiles: [16, 0, 2, 3], name: 'Die Schale zerbricht', ...PLAIN },
  { foot: [810, 490], tiles: [18, 8, 2, 3], name: 'Es klopft von drinnen', ...PLAIN },
];
export const AIM_HEIGHT = 66; // der Strahl zielt auf die Brust der Figur

export const watcherAt = (col, row) => WATCHERS.findIndex(({ tiles: [c, r, w, h] }) => col >= c && col < c + w && row >= r && row < r + h);

// Richtung (rad) und Länge (Rahmen-px) des Strahls auf Zuschauer i
export function beamPolar(i) {
  const [ox, oy] = MIRROR.origin, [x, y] = WATCHERS[i].foot;
  return { angle: Math.atan2(y - AIM_HEIGHT - oy, x - ox), length: Math.hypot(x - ox, y - AIM_HEIGHT - oy) };
}

// Sekunden seit dem letzten Schwenk (Infinity: noch nie geschwenkt)
export const beamAge = (state) => (state.ext.at === null ? Infinity : Math.max(0, state.time - state.ext.at));
export const beamCharge = (state) => Math.min(1, beamAge(state) / MIRROR.charge);
export const beamActs = (state) => beamAge(state) >= MIRROR.swing * MIRROR.actsFrom;

// Liegt der Punkt (Spiel-px) im Kegel auf Zuschauer i?
export function inCone(i, x, y) {
  const { angle, length } = beamPolar(i);
  const dx = x + FRAME_MARGIN - MIRROR.origin[0], dy = y + FRAME_MARGIN - MIRROR.origin[1];
  const along = dx * Math.cos(angle) + dy * Math.sin(angle);
  if (along <= MIRROR.near || along >= length + MIRROR.past) return false;
  return Math.abs(dy * Math.cos(angle) - dx * Math.sin(angle)) < MIRROR.start + ((WATCHERS[i].end - MIRROR.start) * along) / length + MIRROR.margin;
}
export const inBeam = (state, e) => beamActs(state) && inCone(state.ext.ziel, e.x, e.y);

const map = {
  name: 'Der Mondspiegel',
  waypoints: [[-1, 6], [2, 6], [2, 4], [5, 4], [5, 1], [14, 1], [14, 4], [17, 4], [17, 11], [14, 11], [14, 8], [12, 8], [12, 6], [7, 6], [7, 8], [5, 8], [5, 11], [8, 11]],
  // Gesperrte Kacheln aus docs/design/export/mondspiegel/r2/hindernisse.json
  obstacles: [
    [9, 10], [10, 10], [9, 11], [10, 11], [9, 12], [10, 12], // Mondquelle
    [0, 8], [1, 8], [0, 9], [1, 9], [0, 10], [1, 10], // Zuschauer 1 (mit Haupt)
    [2, 0], [3, 0], [2, 1], [3, 1], [2, 2], [3, 2], // Zuschauer 2 (mit Haupt)
    [9, 2], [10, 2], [9, 3], [10, 3], [9, 4], [10, 4], // Zuschauer 3 (mit Haupt)
    [16, 0], [17, 0], [16, 1], [17, 1], [16, 2], [17, 2], // Zuschauer 4 (mit Haupt)
    [18, 8], [19, 8], [18, 9], [19, 9], [18, 10], [19, 10], // Zuschauer 5 (mit Haupt)
    [0, 3], [1, 3], [0, 4], [1, 4], [0, 5], [1, 5], // Torfels
    [0, 7], [1, 7], [2, 7], // Liegende Säule am Eingang
    [3, 5], [3, 6], // Säulenstumpf
    [2, 3], [3, 3], // Trümmer am Eingang
    [15, 9], [16, 9], [15, 10], [16, 10], // Dreifuß der Seherin
    [6, 9], [7, 9], [6, 10], [7, 10], // Nabelstein
    [6, 2], [7, 2], [6, 3], [7, 3], // Felsnadeln
    [12, 2], [13, 2], [12, 3], [13, 3], // Geborstene Riesenstufen
    [9, 7], [10, 7], // Gestürzte Sitzbank
    [13, 7], [14, 7], [15, 7], // Gestürzte Säule
    [4, 6], [5, 6], // Säulentrommeln
    [15, 2], [15, 3], // Runenstele
    [13, 9], // Feuerschale
    [6, 12], [7, 12], // Opfergaben
    [12, 12], [13, 12], // Zelt der Pilger
  ],
  obstacleReason: 'Hier stehen die Zuschauer, die Quelle oder alte Steine',
  flagTiles: [],
  world: 'alte-welt',
  noNightmare: true,
  // Akt-III-Horde wie die Nachbarkarten (Windkreis), Kopfgeld ebenso
  ...Object.fromEntries(['typeHp', 'refillEnemies', 'excludeEnemies', 'bossSwap', 'looks', 'words'].map((k) => [k, MAPS.caravan[k]])),
  horde: MONDSPIEGEL_HORDE,
  ...akt3Cast(['mage', 'wisp']),
  modifiers: { rewardFactor: 1.4 },
  theme: { painted: { scene: 'mondspiegel', noCastle: true, noFlag: true, loading: '#17293f', ground: ['#17293f', '#22405a', '#111f34'] } },
};

export default {
  map,
  create: () => ({ ziel: MIRROR.first, von: MIRROR.first, at: null }), // at = Spielzeit des letzten Schwenks
  // merkt je Gegner, wann der Schleier fiel (e.unveiledAt, nur fürs Aufblitzen)
  update(state) {
    for (const e of state.enemies) {
      const lit = inBeam(state, e);
      if (lit && !e.lit) e.unveiledAt = state.time;
      e.lit = lit;
    }
  },
  hit: (state, p) => watcherAt(p.col, p.row) >= 0,
  tap(state, p) {
    const i = watcherAt(p.col, p.row);
    if (i === state.ext.ziel) return { ok: false, reason: 'Der Mondstrahl ruht schon auf diesem Zuschauer' };
    const wait = MIRROR.charge - beamAge(state);
    if (wait > 0) return { ok: false, reason: `Der Mondspiegel sammelt noch Licht (${Math.ceil(wait)} s)` };
    Object.assign(state.ext, { von: state.ext.ziel, ziel: i, at: state.time });
    return { ok: true };
  },
  speed: (state, e) => (inBeam(state, e) ? MIRROR.slow : 1),
  damageFactor: (state, e) => (inBeam(state, e) ? 1 : MIRROR.veil),
  notice(state) {
    if (state.ext.at === null) return 'Nur im Mondlicht treffen Eure Türme voll. Tippt eine Steinfigur an!';
    return beamAge(state) < MIRROR.swing ? 'Der Mondstrahl schwenkt ...' : `Selandra zeigt: ${WATCHERS[state.ext.ziel].name}`;
  },
};
