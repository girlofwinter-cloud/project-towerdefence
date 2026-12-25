// Die singenden Steine (Akt III, B-399, Probestrecke): sieben Runensteine am Weg, drei singen und stärken die Türme
// in ihrem Kreis. Nach jeder Welle wandert das Lied einen Stein weiter; Antippen hält es bei einem singenden Stein
// fest, erneutes Antippen löst es. Ohne DOM. Alle Zahlen ungetestet (Spieltest des Menschen).
import { TILE, MAPS } from '../config.js';
import { pathTiles } from '../path.js';

// Kacheln [Spalte, obere Zeile] der Steine (je 2 hoch), Reihenfolge = Wanderung des Lieds
export const STONE_TILES = [[3, 3], [8, 1], [4, 8], [7, 7], [11, 6], [15, 6], [15, 11]];
// radius: Kreis in Kacheln (ab Steinmitte bis Turmmitte); wide: größere Kreise für schwach gelegene Steine (Index);
// damage/rate: Faktoren auf Schaden und Feuerintervall im Kreis (nicht gestapelt)
export const SONG = { voices: 3, radius: 2.6, wide: { 1: 3.2, 6: 3.2 }, damage: 1.25, rate: 0.85 };
// Antippfläche je Stein (Spiel-px): halbe Breite und Höhe über dem Sockel (Bauvorlage 76x100)
export const TAP = { half: 38, height: 100 };

export const stoneCenter = (i) => ({ x: (STONE_TILES[i][0] + 0.5) * TILE, y: (STONE_TILES[i][1] + 1) * TILE });
export const stoneRadius = (i) => (SONG.wide[i] ?? SONG.radius) * TILE;

const COUNT = STONE_TILES.length;
// nächster Stein der Wanderung, der festgehaltene wird übersprungen
const step = (i, hold) => { const n = (i + 1) % COUNT; return n === hold ? (n + 1) % COUNT : n; };

// Welche Steine singen? ext = { pos, hold }. Der gehaltene singt immer, die übrigen Stimmen rücken um ihn herum.
export function singers({ pos, hold }) {
  const out = hold === null ? [] : [hold];
  let i = pos === hold ? step(pos, hold) : pos;
  while (out.length < SONG.voices) {
    out.push(i);
    i = step(i, hold);
  }
  return out;
}
// Lage des Lieds nach der nächsten Welle
export const advance = ({ pos, hold }) => step(pos === hold ? step(pos, hold) : pos, hold);
// Steine, die nach der nächsten Welle neu dazukommen
export function nextStones(ext) {
  const now = singers(ext);
  return singers({ ...ext, pos: advance(ext) }).filter((i) => !now.includes(i));
}
export const inSong = (ext, x, y) => singers(ext).some((i) => {
  const c = stoneCenter(i);
  return Math.hypot(x - c.x, y - c.y) <= stoneRadius(i);
});

function applyBuffs(state) {
  for (const t of state.towers) t.buff = inSong(state.ext, t.x, t.y) ? { damage: SONG.damage, rate: SONG.rate } : null;
}

// Lied ändern und für die Zeichnung merken, welche Steine gewechselt haben
function change(state, patch) {
  const before = singers(state.ext);
  Object.assign(state.ext, patch);
  const after = singers(state.ext);
  const from = before.filter((i) => !after.includes(i)), to = after.filter((i) => !before.includes(i));
  if (to.length) state.ext.moved = { at: state.time, from, to };
  applyBuffs(state);
}

const waypoints = [[-1, 2], [6, 2], [6, 6], [2, 6], [2, 11], [9, 11], [9, 4], [13, 4], [13, 10], [17, 10], [17, -1]];
const path = pathTiles(waypoints);

// Stein unter dem Punkt: seine zwei Kacheln, dazu der Rest der Antippfläche, soweit dort Weg liegt (nie Bauplätze)
export function stoneAt(p) {
  for (let i = 0; i < COUNT; i++) {
    const [c, r] = STONE_TILES[i];
    if (p.col === c && (p.row === r || p.row === r + 1)) return i;
    const base = (r + 2) * TILE;
    if (Math.abs(p.x - stoneCenter(i).x) <= TAP.half && p.y <= base && p.y >= base - TAP.height && path.has(`${p.col},${p.row}`)) return i;
  }
  return -1;
}

const block = (c, r, w, h) => Array.from({ length: w * h }, (_, i) => [c + (i % w), r + Math.floor(i / w)]);
// Gesperrte Kacheln aus docs/design/export/singende-steine/r2/hindernisse.json
const obstacles = [
  ...block(10, 0, 4, 4), // Mutterstein auf der Klangscheibe
  ...block(0, 1, 6, 1), ...block(0, 3, 3, 1), ...block(4, 3, 2, 2), // Zypressen und Büsche am Eingang
  ...block(7, 4, 2, 2), // gefallene Säule
  ...block(10, 5, 3, 1), ...block(15, 4, 1, 2), ...block(14, 8, 2, 2), ...block(3, 7, 1, 2), ...block(10, 8, 1, 2),
  ...block(0, 8, 2, 2), ...block(0, 12, 2, 2), // Hain links, Lager der Lauschenden
  ...block(6, 12, 2, 2), ...block(18, 0, 2, 2), ...block(18, 11, 2, 2), // Riesenstein, Hain, Steinfinger
  ...STONE_TILES.flatMap(([c, r]) => block(c, r, 1, 2)),
];

const act3 = MAPS.giants; // Besetzung, Horde und Kopfgeld wie bei den Nachbarn in Akt III

export default {
  map: {
    name: 'Die singenden Steine',
    waypoints,
    obstacles,
    obstacleReason: 'Hier stehen Steine, Bäume oder Trümmer',
    flagTiles: [],
    world: 'alte-welt',
    noNightmare: true,
    ...Object.fromEntries(['typeHp', 'refillEnemies', 'excludeEnemies', 'bossSwap', 'looks', 'words', 'horde', 'modifiers'].map((k) => [k, act3[k]])),
    theme: { painted: { scene: 'singende-steine', noCastle: true, noFlag: true, loading: '#c4c977', ground: ['#97af7c', '#c4c977', '#e3d57f'] } },
  },
  create: () => ({ pos: 0, hold: null, moved: null }),
  towersChanged: applyBuffs,
  waveEnd: (state) => change(state, { pos: advance(state.ext) }),
  hit: (state, p) => stoneAt(p) >= 0,
  tap(state, p) {
    const i = stoneAt(p);
    if (i === state.ext.hold) change(state, { hold: null });
    else if (singers(state.ext).includes(i)) change(state, { hold: i });
    else return { ok: false, reason: 'Dieser Stein schweigt noch: haltet einen, der singt' };
    return { ok: true };
  },
  notice: (state) => (state.ext.hold === null ? 'Drei Steine singen (antippen hält das Lied fest)' : 'Das Lied bleibt bei diesem Stein (antippen löst es)'),
};
