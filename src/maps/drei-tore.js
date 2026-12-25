// Drei Tore, eine Prophezeiung (Akt III, Orakel; Probestrecke). Logik, Daten und Zahlen, ohne DOM.
// Drei Eingänge (lane 0 = links, 1 = oben, 2 = rechts), alle treffen sich bei [10,6] und laufen zur Quelle.
// Die Prophezeiung zeigt vor der Welle, welche Gegnerarten aus welchem Tor kommen (Flieger nur aus einem); je Welle
// lässt sich ein Tor schließen, seine Gegner verteilen sich auf die beiden offenen. Alle Zahlen ungetestet.
import { MAPS, TILE } from '../config.js';

export const GATE = {
  names: ['linke', 'obere', 'rechte'],
  load: 3, // s, bis die Siegel nach einem geschlossenen Tor wieder bereit sind
  prophecy: 5, // s, die das Rauchbild steht (nach Spielbeginn, Wellenende und Antippen der Quelle)
  siegelRadius: 24, // Tippziel um ein Siegel (Spiel-px)
};
// Siegel (Mitte, Spiel-px)
export const SIEGEL = [[66, 144], [356, 18], [734, 144]];
// Antippbar je Tor: Kacheln unter Kopf und Siegel (alle nicht bebaubar) und der Kopf im Rand [x0, y0, x1, y1] (Spiel-px)
const HEADS = [
  { tiles: [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2], [0, 3], [1, 3], [0, 4], [1, 4]], rim: [-96, 0, 0, 175] },
  { tiles: [[8, 0], [9, 0], [10, 0], [11, 0], [12, 0], [10, 1], [11, 1]], rim: [355, -50, 485, 0] },
  { tiles: [[18, 0], [19, 0], [18, 1], [19, 1], [18, 2], [19, 2], [18, 3], [19, 3], [18, 4], [19, 4]], rim: [800, 0, 896, 175] },
];
const SPRING = [[11, 9], [12, 9], [11, 10], [12, 10]];

// Gesperrte Kacheln aus docs/design/export/drei-tore/r2/hindernisse.json (71 mit der Quelle, 141 freie Bauplätze)
const OBSTACLES = [
  [0, 0], [1, 0], [0, 1], [1, 1], [0, 3], [1, 3], [0, 4], [1, 4], // Kopf links mit Gipfel
  [8, 0], [9, 0], [11, 0], [11, 1], [12, 0], // Kopf oben mit Gipfel
  [18, 0], [19, 0], [18, 1], [19, 1], [18, 3], [19, 3], [18, 4], [19, 4], // Kopf rechts mit Gipfel
  [2, 0], [4, 0], [6, 0], [15, 0], [17, 0], // fünf Zuschauer auf den Rängen
  [3, 1], [16, 1], // Feuerschalen
  [6, 1], [6, 2], [15, 2], [15, 3], [2, 3], [2, 4], [17, 3], [17, 4], // Stelen, Opfertisch, Zypresse
  [8, 2], [9, 2], [8, 3], [9, 3], // Dreifuß der Seherin
  [4, 2], [5, 2], [4, 3], [5, 3], // Schrifttafeln
  [5, 4], [6, 4], [5, 5], [6, 5], // alter Olivenbaum
  [5, 7], [6, 7], [9, 7], [9, 5], // Säulenreste, Runenstein
  [12, 3], [13, 3], [12, 4], [13, 4], // Schatzhaus
  [11, 5], [14, 5], [15, 5], [11, 7], [12, 7], // Säule, Opferaltar, Opfergaben
  [5, 10], [6, 10], [5, 11], [6, 11], [14, 10], [14, 11], // Pilgerzelt, Zypressen
  ...SPRING,
];

// Akt-III-Horde wie die Nachbarkarten, Schwerpunkt Zerberus
const HORDE = {
  ...MAPS.caravan.horde,
  focus: 'cerberus',
  formation: ['swarm', 'squads', 'rearguard'],
  normal: { ...MAPS.caravan.horde.normal, atLeast: { ...MAPS.caravan.horde.normal.atLeast, cerberus: 3, harpy: 6 } },
};

const COMMON = [[10, 6], [10, 8], [4, 8], [4, 12], [15, 12], [15, 9], [13, 9]];
const map = {
  name: 'Drei Tore, eine Prophezeiung',
  waypoints: [[-1, 2], [3, 2], [3, 6], ...COMMON],
  extraPaths: [
    [[10, -1], [10, 1], [7, 1], [7, 4], [10, 4], ...COMMON],
    [[20, 2], [16, 2], [16, 6], ...COMMON],
  ],
  obstacles: OBSTACLES,
  obstacleReason: 'Hier steht ein Hundekopf, ein Heiligtum oder ein Fels',
  flagTiles: [],
  world: 'alte-welt',
  noNightmare: true,
  ...Object.fromEntries(['typeHp', 'refillEnemies', 'excludeEnemies', 'bossSwap', 'looks', 'words'].map((k) => [k, MAPS.caravan[k]])),
  horde: HORDE,
  modifiers: { rewardFactor: 1.4 }, // wie die Nachbarkarten des Akts
  theme: { painted: { scene: 'drei-tore', noCastle: true, noFlag: true, loading: '#dcae78', ground: ['#dcae78', '#ecc48a', '#a37a7a'] } },
};

// Welches Tor bringt welche Art? Reproduzierbar aus Welle und Seed: alle Flieger aus einem (wandernden) Tor, die übrigen
// Arten nach Menge auf das jeweils leerste. Bleibt ein Tor leer, teilt es sich die häufigste Art.
// Ergebnis: homes = { Art: [Tore] }, gates = [{ Art: Anzahl }, ...]
export function planGates(list, wave, seed, isFlying) {
  const counts = {};
  for (const e of list) counts[e.type] = (counts[e.type] || 0) + 1;
  const offset = (wave + ((seed ?? 0) % 3)) % 3;
  const order = [0, 1, 2].map((i) => (offset + i) % 3);
  const types = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || (a < b ? -1 : 1));
  const homes = {};
  const load = [0, 0, 0];
  const give = (type, gate) => { homes[type] = [gate]; load[gate] += counts[type]; };
  for (const type of types) if (isFlying({ type })) give(type, offset);
  for (const type of types) {
    if (homes[type]) continue;
    const free = [order[1], order[2], order[0]]; // bei Gleichstand nicht zuerst das Flieger-Tor
    give(type, free.reduce((best, g) => (load[g] < load[best] ? g : best), free[0]));
  }
  for (const gate of order) {
    if (load[gate]) continue;
    const type = types.find((t) => !isFlying({ type: t }) && counts[t] > 1 && homes[t].length === 1);
    if (!type) continue;
    load[homes[type][0]] -= Math.floor(counts[type] / 2);
    load[gate] += Math.floor(counts[type] / 2);
    homes[type].push(gate);
  }
  const gates = [{}, {}, {}];
  for (const [type, to] of Object.entries(homes)) {
    to.forEach((g, i) => { gates[g][type] = Math.floor(counts[type] / to.length) + (i < counts[type] % to.length ? 1 : 0); });
  }
  return { wave, homes, gates };
}

// Anzahl je Tor, wenn `closed` zu ist (dessen Gegner wechseln auf die offenen)
export function shownGates(plan, closed) {
  if (closed === null) return plan.gates;
  const out = plan.gates.map((g) => ({ ...g }));
  const open = [0, 1, 2].filter((g) => g !== closed);
  let n = 0;
  for (const [type, count] of Object.entries(plan.gates[closed])) {
    for (let i = 0; i < count; i++) { const g = open[n++ % 2]; out[g][type] = (out[g][type] || 0) + 1; }
  }
  out[closed] = {};
  return out;
}

const upcoming = (state) => (state.waveActive ? state.wave : state.wave + 1);
function replan(state, api, wave = upcoming(state)) {
  if (state.ext.plan?.wave !== wave) state.ext.plan = planGates(api.waveList(state, wave), wave, state.hordeSeed, api.isFlying);
  return state.ext.plan;
}
const prophesy = (state) => { state.ext.prophecyFrom = state.time; state.ext.prophecyUntil = state.time + GATE.prophecy; };

// Geschlossenes Tor: alle noch nicht erschienenen Gegner abwechselnd auf die offenen
function reroute(entries, closed) {
  const open = [0, 1, 2].filter((g) => g !== closed);
  let n = 0;
  return entries.map((e) => (e.lane === closed ? { ...e, lane: open[n++ % 2] } : e));
}

// Tor unter dem Punkt (0..2), 'quelle' oder null
export function gateAt(p) {
  for (let g = 0; g < 3; g++) {
    if (Math.hypot(p.x - SIEGEL[g][0], p.y - SIEGEL[g][1]) <= GATE.siegelRadius) return g;
    const [x0, y0, x1, y1] = HEADS[g].rim;
    const outside = p.x < 0 || p.y < 0 || p.x >= 20 * TILE;
    if (outside && p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1) return g;
    if (HEADS[g].tiles.some(([c, r]) => c === p.col && r === p.row)) return g;
  }
  return SPRING.some(([c, r]) => c === p.col && r === p.row) ? 'quelle' : null;
}

export default {
  map,
  create: (state, api) => {
    // closed = geschlossenes Tor (null = alle offen); closedAt/opened nur für die Bewegung; readyAt = Siegel geladen
    const ext = { closed: null, closedAt: 0, opened: null, openedAt: 0, readyAt: 0, plan: null, prophecyFrom: 0, prophecyUntil: GATE.prophecy };
    ext.plan = planGates(api.waveList(state, 1), 1, state.hordeSeed, api.isFlying);
    return ext;
  },
  update: (state, dt, api) => {
    const before = state.ext.plan?.wave;
    if (replan(state, api).wave !== before && !state.waveActive) prophesy(state); // z. B. Wellensprung der Testseite
  },
  hit: (state, p) => gateAt(p) !== null,
  tap: (state, p) => {
    const ext = state.ext, gate = gateAt(p);
    if (gate === 'quelle') { prophesy(state); return { ok: true }; }
    if (ext.closed === gate) return { ok: false, reason: 'Dieses Tor ist schon zu' };
    if (ext.closed !== null) return { ok: false, reason: 'Je Welle lässt sich nur ein Tor schließen' };
    if (state.time < ext.readyAt) return { ok: false, reason: 'Die Siegel laden noch' };
    ext.closed = gate;
    ext.closedAt = state.time;
    state.spawnQueue = reroute(state.spawnQueue, gate);
    return { ok: true };
  },
  waveStart: (state, wave, entries, api) => {
    const { homes } = replan(state, api, wave);
    const seen = {};
    const planned = entries.map((e) => {
      const to = homes[e.type] ?? [e.lane];
      const n = seen[e.type] = (seen[e.type] ?? -1) + 1;
      return { ...e, lane: to[n % to.length] };
    });
    return state.ext.closed === null ? planned : reroute(planned, state.ext.closed);
  },
  waveEnd: (state, wave, api) => {
    const ext = state.ext;
    if (ext.closed !== null) {
      Object.assign(ext, { opened: ext.closed, openedAt: state.time, readyAt: state.time + GATE.load, closed: null });
    }
    replan(state, api, wave + 1);
    prophesy(state);
  },
  notice: (state) => (state.ext.closed === null
    ? (state.wave ? null : 'Die Quelle zeigt, wer aus welchem Tor kommt (antippen zeigt es erneut). Je Welle könnt Ihr ein Tor verschließen.')
    : `Das ${GATE.names[state.ext.closed]} Tor ist zu. Seine Gegner nehmen die anderen Wege.`),
};
