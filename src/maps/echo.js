// Das Echo (Akt III, Probestrecke auf der Testseite; Brief akt-3-sechs-karten.md): ein gespiegeltes Theater mit zwei
// Wegen. Jeder Turm hallt auf der Spiegelkachel nach und schießt dort schwächer mit. Werte ungetestet (Spieltest). Ohne DOM.
import { MAPS, COLS, TILE, ENEMY_TYPES, enemyCatalog } from '../config.js';

// damage = Schadensanteil des Echos, delay = Laufzeit des Schalls (Turm -> Klangstein -> Spiegelpunkt, s Spielzeit),
// boomGap = Mindestabstand des großen Moments am Klangstein (s, nur Optik)
export const ECHO = { damage: 0.4, delay: 0.45, boomGap: 3 };

// Gesperrte Kacheln der linken Hälfte aus docs/design/export/echo/r2/hindernisse.json (rechts gespiegelt)
const HALF = [
  [1, 0], [2, 0], [1, 1], [2, 1], // Zuschauer am Rand
  [6, 0], [7, 0], [6, 1], [7, 1], // Zuschauer am Eingang
  [8, 0], [8, 1], // Eingangssäule
  [7, 3], [8, 3], // Steinbank
  [4, 3], [5, 3], [4, 4], [5, 4], // Schallgefäß
  [5, 7], [6, 7], [5, 8], [6, 8], // Bühnenrest
  [4, 10], [5, 10], [4, 11], [5, 11], // Ölbaum mit Krügen
  [4, 7], [4, 8], // Säulentrommeln
  [3, 10], [3, 11], // Zypresse
  [9, 3], // Opferstein (Achse)
  [9, 9], [9, 10], // Fünfter Zuschauer (Achse)
  [9, 6], [9, 7], // Klangstein
  [9, 11], [9, 12], [9, 13], // Quelle
];
export const mirrorCol = (col) => COLS - 1 - col;

// Echo eines Turms: Scheinturm auf der Spiegelkachel. null, wenn dort ein echter Turm steht (er übertönt das Echo).
export function echoOf(state, tower) {
  const col = mirrorCol(tower.col);
  if (state.towers.some((t) => t.col === col && t.row === tower.row)) return null;
  return { ...tower, col, x: (col + 0.5) * TILE };
}

const nameOf = (type) => enemyCatalog()[MAPS.caravan.looks?.[type]]?.name ?? ENEMY_TYPES[type].name;

// Beide Wege bekommen verschiedene Gegner bei etwa gleichen Lebenspunkten: die Arten (stärkste zuerst) füllen die eine
// Seite bis zur halben Summe, der Rest geht auf die andere. Die Art an der Grenze läuft gleichmäßig verteilt auf beiden,
// damit kein Weg warten muss. Die Seite der stärksten Art wechselt je Welle.
export function splitSides(entries, wave) {
  const byType = new Map();
  for (const e of entries) byType.set(e.type, [...(byType.get(e.type) ?? []), e]);
  const sum = (list) => list.reduce((n, e) => n + ENEMY_TYPES[e.type].hp, 0);
  let room = sum(entries) / 2;
  const first = wave % 2;
  const lane = new Map();
  for (const [, list] of [...byType].sort((a, b) => sum(b[1]) - sum(a[1]) || a[0].localeCompare(b[0]))) {
    const share = Math.max(0, Math.min(1, room / sum(list)));
    room -= share * sum(list);
    list.forEach((e, i) => lane.set(e, Math.floor((i + 1) * share + 0.5) > Math.floor(i * share + 0.5) ? first : 1 - first));
  }
  return entries.map((e) => ({ ...e, lane: lane.get(e) }));
}

// Hauptgegner je Seite (für den Hinweis)
function mainTypes(entries) {
  return [0, 1].map((lane) => {
    const sum = new Map();
    for (const e of entries) if (e.lane === lane) sum.set(e.type, (sum.get(e.type) ?? 0) + ENEMY_TYPES[e.type].hp);
    return [...sum].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  });
}

// Akt-III-Horde wie auf den Nachbarkarten, mit den Harpyien als lautem Chor
const ECHO_HORDE = {
  ...MAPS.caravan.horde,
  focus: 'harpy',
  formation: ['squads', 'rearguard', 'swarm'],
  normal: { ...MAPS.caravan.horde.normal, atLeast: { ...MAPS.caravan.horde.normal.atLeast, harpy: 6 } },
};

const map = {
  name: 'Das Echo',
  // gemeinsamer Eingang oben Mitte, zwei gespiegelte Wege zur Quelle (docs/design/export/echo/weg.json)
  waypoints: [[9, -1], [9, 2], [3, 2], [3, 6], [7, 6], [7, 9], [2, 9], [2, 12], [8, 12]],
  extraPaths: [[[10, -1], [10, 2], [16, 2], [16, 6], [12, 6], [12, 9], [17, 9], [17, 12], [11, 12]]],
  obstacles: HALF.flatMap(([c, r]) => [[c, r], [mirrorCol(c), r]]),
  obstacleReason: 'Hier stehen Zuschauer, Säulen oder Trümmer des Theaters',
  flagTiles: [],
  world: 'alte-welt',
  noNightmare: true,
  ...Object.fromEntries(['typeHp', 'refillEnemies', 'excludeEnemies', 'bossSwap', 'looks', 'words'].map((k) => [k, MAPS.caravan[k]])),
  horde: ECHO_HORDE,
  modifiers: { rewardFactor: 1.4 }, // wie die übrigen Karten der Alten Welt
  // gemalte Szene src/scenes/echo-scene.js, Echo-Türme und Schall src/painted-echo.js; keine Burg, keine Fahne
  theme: { painted: { scene: 'echo', noCastle: true, noFlag: true, loading: '#d9c6ac', ground: ['#d9c6ac', '#e4ca96', '#c7ad88'] } },
};

export default {
  map,
  // pending = Schall unterwegs, aim = Blickrichtung je Echo, boomAt = letzter großer Moment, sides = Hauptgegner je Seite
  create: () => ({ pending: [], aim: {}, boomAt: null, sides: null }),
  fired: (state, tower) => {
    if (echoOf(state, tower)) state.ext.pending.push({ id: tower.id, at: state.time + ECHO.delay });
  },
  update: (state, dt, api) => {
    const due = state.ext.pending.filter((p) => p.at <= state.time);
    if (!due.length) return;
    state.ext.pending = state.ext.pending.filter((p) => p.at > state.time);
    for (const { id } of due) {
      const tower = state.towers.find((t) => t.id === id); // verkauft: der Schall verhallt
      const echo = tower && !tower.stunned && echoOf(state, tower);
      if (!echo) continue;
      const stats = api.towerStats(tower, state.modifiers);
      const target = api.pickTarget(state.enemies, echo, stats.range * TILE, tower.targetMode);
      if (!target) continue;
      echo.angle = Math.atan2(target.y - echo.y, target.x - echo.x);
      state.ext.aim[id] = echo.angle;
      if (state.ext.boomAt === null || state.time - state.ext.boomAt >= ECHO.boomGap) state.ext.boomAt = state.time;
      api.fire(state, echo, stats, target, ECHO.damage, true);
    }
  },
  waveStart: (state, wave, entries) => {
    const out = splitSides(entries, wave);
    state.ext.sides = { wave, types: mainTypes(out) };
    return out;
  },
  notice: (state) => {
    const s = state.ext.sides;
    if (!s) return 'Jeder Turm hallt auf der anderen Seite schwächer nach.';
    const [left, right] = s.types.map((t) => (t ? nameOf(t) : 'niemand'));
    if (left === right) return `Welle ${s.wave}: auf beiden Seiten vor allem ${left}.`;
    return `Welle ${s.wave}: links vor allem ${left}, rechts vor allem ${right}.`;
  },
};
