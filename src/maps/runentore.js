// Die Runentore (Akt III, Runenhain; Brief docs/design/briefs/akt-3-sechs-karten.md, Bauvorlage
// docs/design/export/runentore/r2). Drei Terrassen ohne Brücke: Die Horde springt durch Runentore. Das geladene Tor
// bei [12,11] lässt sich umstellen, dann kommt die nächste Gruppe noch einmal bei [8,3] heraus (Ehrenrunde). Ohne DOM.
import { MAPS, TILE, FRAME_MARGIN, RUNENTORE_HORDE, akt3Cast } from '../config.js';
import { buildPath } from '../path.js';

// Werte ungetestet (Spieltest des Menschen). recharge = Ladezeit (s Spielzeit, nur während einer Welle);
// groupWindow = wer so lange nach dem ersten Gegner das Tor erreicht, gehört zur Gruppe (s); area = Tippfläche
// [x0, y0, x1, y1] in Feld-px (Kacheln [12,10] und [12,11], nicht die Bauplätze daneben); warp = Dauer des Lichts (s)
export const GATE = { recharge: 18, groupWindow: 3, area: [462, 388, 538, 484], warp: 0.45 };

const waypoints = [
  [-1, 10], [4, 10], [4, 6], [1, 6], [1, 2], [5, 2], // Westterrasse, Tor A
  [8, 3], [12, 3], [12, 7], [8, 7], [8, 11], [12, 11], // Mittelterrasse, Tor B
  [15, 2], [18, 2], [18, 6], [15, 6], [15, 10], [18, 10], [18, 14], // Ostterrasse
];
const jumps = [5, 11]; // [5,2] -> [8,3] und [12,11] -> [15,2]
const path = buildPath(waypoints, TILE, jumps);
// Wegstrecke (px) der beiden Sprünge
export const JUMP_AT = jumps.map((i) => path.segments[i].start);

// Gesperrt: die beiden Risse und die Liste aus r2/hindernisse.json
const obstacles = [
  ...[6, 14].flatMap((c) => Array.from({ length: 14 }, (_, r) => [c, r])),
  [0, 9], [1, 9], [2, 9], [3, 9], [0, 11], [1, 11], [2, 11], [3, 11], [5, 10], // Abbruch am Eingangsgrat
  [0, 0], // Zypressen
  // Westterrasse verkleinert (Mensch 25.12.): linker Rand und Streifen am Abgrund sind weg
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((r) => [0, r]), ...[4, 5, 6, 7, 8, 9].map((r) => [5, r]),
  [2, 3], [3, 3], [2, 4], [3, 4], // Hainstein
  [2, 8], [3, 8], [3, 7], // gestürzter Runenstein
  [5, 1], [5, 3], [8, 2], [8, 4], [12, 10], [12, 12], [15, 1], [15, 3], // Torsteine
  [9, 2], [10, 2], // großer Stein
  [16, 4], [17, 4], [16, 5], // Kreisstein Ost
  [16, 7], [16, 8], [17, 8], // Olivenbaum
  [17, 0], [18, 0], [19, 0], [19, 1], // Abbruch vor Orogas
  // Zypressen, Felsen und Säulenreste (Mensch 25.12.: 132 Bauplätze, die Westterrasse knapp, die Mitte offen)
  [1, 8], [2, 5], [4, 4], [15, 4], [16, 9], [17, 3], [17, 7],
];

// Nachbarkarte im Runenhain: Wellen, Besetzung und Kopfgeld wie beim Windkreis
const neighbor = MAPS.windkreis;
const map = {
  name: 'Die Runentore',
  waypoints,
  jumps,
  obstacles,
  obstacleReason: 'Hier klafft der Abgrund oder steht ein Fels',
  flagTiles: [],
  world: 'alte-welt',
  noNightmare: true,
  ...Object.fromEntries(['typeHp', 'refillEnemies', 'bossSwap', 'words', 'modifiers'].map((k) => [k, neighbor[k]])),
  horde: RUNENTORE_HORDE,
  ...akt3Cast(['healer']),
  theme: { painted: { scene: 'runentore', noCastle: true, noFlag: true, loading: '#c4dbd2', ground: ['#87a893', '#b4c381', '#7e9e92'] } },
};

const create = () => ({
  charge: 0, // 0..1
  turned: false, // Tor umgestellt
  groupUntil: null, // Spielzeit, bis zu der Ankommende zur Gruppe gehören
  roundAt: null, // Beginn der letzten Ehrenrunde (nur Anzeige)
  warps: [], // Sprünge für die Anzeige: { at, from, to, gold }
});

const hit = (state, p) => {
  const [x0, y0, x1, y1] = GATE.area;
  return p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1;
};

function tap(state) {
  const gate = state.ext;
  if (gate.turned) return { ok: false, reason: 'Das Tor ist schon umgestellt' };
  if (gate.charge < 1) return { ok: false, reason: `Das Runentor lädt noch (${Math.ceil((1 - gate.charge) * GATE.recharge)} s)` };
  gate.turned = true;
  return { ok: true };
}

function update(state, dt) {
  const gate = state.ext;
  if (gate.warps.length) gate.warps = gate.warps.filter((w) => state.time - w.at < GATE.warp);
  if (gate.groupUntil !== null && state.time >= gate.groupUntil) {
    gate.groupUntil = null;
    gate.turned = false;
    gate.charge = 0;
  } else if (!gate.turned && state.waveActive && gate.charge < 1) {
    gate.charge = Math.min(1, gate.charge + dt / GATE.recharge);
  }
}

// Bild-Punkt (Rahmen-px) einer Wegkachel
const frame = ([c, r]) => [FRAME_MARGIN + (c + 0.5) * TILE, FRAME_MARGIN + (r + 0.5) * TILE];
const warp = (state, from, to, gold) => state.ext.warps.push({ at: state.time, from: frame(from), to: frame(to), gold });

// Sprung-Effekte und Ehrenrunde; jeder Gegner läuft sie höchstens einmal, Bosse sind dafür zu groß
function moved(state, e, from, api) {
  const gate = state.ext;
  const crossed = (d) => from < d && e.dist >= d;
  if (crossed(JUMP_AT[0])) warp(state, waypoints[5], waypoints[6], false);
  if (!crossed(JUMP_AT[1])) return;
  if (!gate.turned || e.rounded || api.isBoss(e)) {
    warp(state, waypoints[11], waypoints[12], false);
    return;
  }
  if (gate.groupUntil === null) {
    gate.groupUntil = state.time + GATE.groupWindow;
    gate.roundAt = state.time;
  }
  e.rounded = true;
  e.dist = JUMP_AT[0] + Math.max(0.01, e.dist - JUMP_AT[1]);
  api.place(state, e);
  warp(state, waypoints[11], waypoints[6], true);
}

function notice(state) {
  const gate = state.ext;
  if (gate.turned) return 'Tor umgestellt: Die nächste Gruppe geht auf Ehrenrunde';
  return gate.charge >= 1 ? 'Das Runentor ist geladen: Tor unten in der Mitte antippen' : null;
}

export default { map, create, hit, tap, update, moved, notice };
