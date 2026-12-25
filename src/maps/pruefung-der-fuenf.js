// Die Prüfung der Fünf (Akt III, Götterberg): Der Weg steigt an fünf Göttern vorbei zum Tempel. Der Reihe nach prüft
// jeder TRIAL_WAVES Wellen lang und stört die Türme in seinem Kreis, danach ist er Freund. Je Welle ruft Ihr genau eine
// Hilfe, frei wählbar unter den Freunden (Gott antippen). Alle Zahlen ungetestet (Spieltest des Menschen). Ohne DOM.
import { MAPS, TILE, FRAME_MARGIN } from '../config.js';

export const TRIAL_WAVES = 3; // Welle 1-15 Prüfungen, ab Welle 16 sind alle fünf Freunde
export const HELP_SECONDS = 3; // so lange wirkt (und läuft) eine Hilfe, Spielzeit
const BOSS_FACTOR = 0.25; // Anteil der Wirkung bei Bossen

// Störungen: zone = [x, y, r] in Rahmen-px aus der Bauvorlage (Ellipse, Höhe 0,66 r); buff = Turm-Faktoren
// (rate = Feuerintervall), every/stun = Takt und Dauer der Lähmung (s); all = alle Türme im Kreis, sonst einer reihum
export const ZONE_FLAT = 0.66;
// Hilfen: areas = Kachel-Rechtecke [c0, r0, c1, r1] unter den Zeichen der Bauvorlage
export const GODS = [
  { id: 'anemor', name: 'Anemor', tiles: [3, 10, 5, 13], zone: [228, 540, 150], trial: 'Nebel', effect: 'Reichweite kürzer', buff: { range: 0.8 },
    help: { name: 'Rückenwind', areas: [[2, 9, 7, 9]], push: 1.5, seconds: 1.5 } }, // push = Rückwärtstempo (x Lauftempo)
  { id: 'pyrrheus', name: 'Pyrrheus', tiles: [8, 9, 10, 11], zone: [430, 490, 130], trial: 'Hitze', effect: 'Türme schießen langsamer', buff: { rate: 1.25 },
    help: { name: 'Glutschlag', areas: [[7, 9, 7, 12], [8, 12, 11, 12]], damageShare: 0.25 } },
  { id: 'chionea', name: 'Chionea', tiles: [14, 10, 16, 12], zone: [690, 510, 140], trial: 'Frost', effect: 'Türme frieren kurz ein', every: 7, stun: 1.5, all: true,
    help: { name: 'Eisblüten', areas: [[12, 8, 12, 12], [13, 8, 17, 8]], slow: 0.4, seconds: 4 } }, // slow = Resttempo
  { id: 'selandra', name: 'Selandra', tiles: [13, 5, 15, 7], zone: [630, 300, 140], trial: 'Mondlicht', effect: 'geblendete Türme treffen schwächer', buff: { damage: 0.75 },
    help: { name: 'Mondblick', areas: [[11, 4, 17, 4]], bonus: 0.5, seconds: 4 } }, // bonus = Mehrschaden
  { id: 'brontar', name: 'Brontar', tiles: [1, 3, 3, 6], zone: [160, 250, 150], trial: 'Blitz', effect: 'Blitze lähmen Türme', every: 3.5, stun: 2.5,
    help: { name: 'Kettenblitz', areas: [[5, 1, 5, 4], [6, 4, 9, 4]], damageShare: 0.15, stumble: 1 } },
];

const within = ([c0, r0, c1, r1], col, row) => col >= c0 && col <= c1 && row >= r0 && row <= r1;

// Wie viele Götter sind schon Freund? Abgeleitet aus den geschafften Wellen
export function friendCount(state) {
  const cleared = state.waveActive ? state.wave - 1 : state.wave;
  return Math.min(GODS.length, Math.max(0, Math.floor(cleared / TRIAL_WAVES)));
}
// 'stein' (wartet), 'prueft' oder 'freund'
export function godState(state, i) {
  const n = friendCount(state);
  return i < n ? 'freund' : i === n ? 'prueft' : 'stein';
}
export const testingGod = (state) => GODS[friendCount(state)] ?? null;
export const helpReady = (state) => !!state.waveActive && state.ext.usedWave !== state.wave;

export function inZone(god, tower) {
  const [x, y, r] = god.zone;
  return ((tower.x + FRAME_MARGIN - x) / r) ** 2 + ((tower.y + FRAME_MARGIN - y) / (r * ZONE_FLAT)) ** 2 <= 1;
}

// Turm-Boni der laufenden Prüfung neu setzen (nur während einer Welle)
function applyTrial(state) {
  const god = state.waveActive ? testingGod(state) : null;
  for (const t of state.towers) t.buff = god?.buff && inZone(god, t) ? god.buff : null;
}

// Frost und Blitz: im Takt Türme im Kreis lähmen (nutzt tower.stunned)
function stunStep(state, dt) {
  const ext = state.ext;
  for (const t of state.towers) if (t.frosted && !(t.stunned > 0)) t.frosted = false;
  const god = state.waveActive ? testingGod(state) : null;
  if (!god?.every) {
    ext.stunIn = null;
    return;
  }
  ext.stunIn = (ext.stunIn ?? god.every) - dt;
  if (ext.stunIn > 1e-9) return;
  ext.stunIn += god.every;
  const near = state.towers.filter((t) => inZone(god, t));
  if (!near.length) return;
  const hit = god.all ? near : [near.find((t) => t.id > ext.struckId) ?? near[0]];
  for (const t of hit) {
    t.stunned = Math.max(t.stunned || 0, god.stun);
    t.stunMax = Math.max(t.stunned, god.stun);
    if (god.all) t.frosted = true;
  }
  if (!god.all) {
    ext.struckId = hit[0].id;
    ext.strike = { x: hit[0].x, y: hit[0].y, at: state.time };
  }
}

// Wirkende Hilfe: jeder Gegner, der ihr Gebiet betritt, wird genau einmal getroffen
function helpStep(state, api) {
  const active = state.ext.help;
  if (!active || state.time >= active.at + HELP_SECONDS) return;
  const help = GODS[active.god].help;
  for (const e of [...state.enemies]) {
    if (e.hidden || e.helpMark === active.id) continue;
    const col = Math.floor(e.x / TILE), row = Math.floor(e.y / TILE);
    if (!help.areas.some((a) => within(a, col, row))) continue;
    e.helpMark = active.id;
    const share = api.isBoss(e) ? BOSS_FACTOR : 1;
    if (help.push) e.windUntil = state.time + help.seconds * share;
    if (help.slow) {
      e.slowFactor = help.slow;
      e.slowUntil = state.time + help.seconds * share;
    }
    if (help.bonus) e.moonUntil = state.time + help.seconds;
    if (help.stumble) e.stumbleUntil = state.time + help.stumble * share;
    if (help.damageShare) api.damage(state, e, e.maxHp * help.damageShare * share);
  }
}

// Antippbar sind die Sockel der Götter (gesperrte Kacheln)
const godAt = (p) => GODS.findIndex((g) => within(g.tiles, p.col, p.row));

function tap(state, p) {
  const i = godAt(p), god = GODS[i], mood = godState(state, i);
  if (mood === 'stein') return { ok: false, reason: `${god.name} wartet noch` };
  if (mood === 'prueft') return { ok: false, reason: `${god.name} prüft Euch: ${god.trial}, ${god.effect}` };
  if (!state.waveActive) return { ok: false, reason: `${god.help.name} hilft nur während einer Welle` };
  if (!helpReady(state)) return { ok: false, reason: 'Nur eine Hilfe je Welle' };
  state.ext.usedWave = state.wave;
  state.ext.help = { god: i, at: state.time, id: (state.ext.help?.id ?? 0) + 1 };
  return { ok: true };
}

function notice(state) {
  const n = friendCount(state), god = GODS[n];
  const test = god && `${god.name} prüft Euch: ${god.trial}, ${god.effect}.`;
  if (!n) return test;
  const who = n === 1 ? 'Anemor ist Euer Freund' : `${n === GODS.length ? 'Alle fünf' : n} Götter sind Eure Freunde`;
  const friends = `${who}: je Welle eine Hilfe (Gott antippen).`;
  return god ? `${friends} ${test}` : friends;
}

// Gesperrte Kacheln als Rechtecke [c0, r0, c1, r1] aus docs/design/export/pruefung-der-fuenf/r4/hindernisse.json
const BLOCKS = [
  ...GODS.map((g) => g.tiles),
  [10, 0, 14, 1], // Tempel der Prüfung (Ziel)
  [0, 9, 1, 12], // Windtor am Aufstieg
  [18, 1, 19, 3], // Turm der fünf Schalen
  [7, 2, 8, 3], // Säulentor
  [16, 5, 16, 7], // Runenobelisk
  [10, 3, 10, 3], [14, 3, 14, 3], // Feuerschalen
  [11, 10, 11, 11], // Säule
];
const obstacles = BLOCKS.flatMap(([c0, r0, c1, r1]) => {
  const out = [];
  for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) out.push([c, r]);
  return out;
});

const map = {
  name: 'Die Prüfung der Fünf',
  waypoints: [[2, 14], [2, 9], [7, 9], [7, 12], [12, 12], [12, 8], [17, 8], [17, 4], [5, 4], [5, 1], [9, 1]],
  obstacles,
  obstacleReason: 'Hier stehen Götter, Tempel oder Säulen',
  flagTiles: [],
  world: 'alte-welt',
  noNightmare: true,
  buildMarks: true, // Götterkreise sehen wie gesperrte Fläche aus: freie Kacheln markieren
  // Horde, Gegnerbild und Kopfgeld wie bei den Nachbarkarten des Akts
  ...Object.fromEntries(['typeHp', 'refillEnemies', 'excludeEnemies', 'bossSwap', 'looks', 'words'].map((k) => [k, MAPS.caravan[k]])),
  horde: MAPS.windkreis.horde,
  modifiers: { rewardFactor: 1.4 },
  theme: { painted: { scene: 'pruefung-der-fuenf', noCastle: true, noFlag: true, loading: '#8ecbee', ground: ['#8ecbee', '#a9d9f3', '#5ba3df'] } },
};

export default {
  map,
  create: () => ({ usedWave: 0, help: null, stunIn: null, struckId: 0, strike: null }),
  update: (state, dt, api) => {
    applyTrial(state);
    stunStep(state, dt);
    helpStep(state, api);
  },
  towersChanged: (state) => applyTrial(state),
  waveEnd: (state) => {
    for (const t of state.towers) t.buff = null;
    state.ext.stunIn = null;
  },
  speed: (state, e) => (state.time < (e.windUntil || 0) ? -GODS[0].help.push : 1),
  damageFactor: (state, e) => (state.time < (e.moonUntil || 0) ? 1 + GODS[3].help.bonus : 1),
  hit: (state, p) => godAt(p) >= 0,
  tap,
  notice,
};
