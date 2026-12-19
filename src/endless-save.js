// B-234: Endlos-Lauf speichern und fortsetzen. Reine Logik ohne DOM: der Speicher wird als Objekt mit
// getItem/setItem/removeItem übergeben. Gespeichert wird nur zwischen zwei Wellen; Wege und Karten-Daten
// kommen beim Laden wieder aus createGame, der Schnappschuss enthält nur den veränderlichen Zustand.
import { MAPS, TOWER_TYPES, ABILITIES, MAX_LEVEL, TARGET_MODES, TILE, ENDLESS_SAVE_KEY, ENDLESS } from './config.js';
import { createGame, canBuild, nearLava, maxLives, applyBonuses } from './game.js';

export const SNAPSHOT_VERSION = 1;

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const isCount = (v) => isNum(v) && v >= 0;
const isInt = (v) => Number.isInteger(v) && v >= 0;
const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const isId = (v) => v === null || v === undefined || isInt(v);
const isTowerType = (v) => typeof v === 'string' && Object.hasOwn(TOWER_TYPES, v);

// Turmfelder, die das Verhalten bestimmen (x, y und overheated ergeben sich aus der Kachel)
const TOWER_KEYS = ['id', 'type', 'col', 'row', 'level', 'invested', 'cooldown', 'angle', 'targetMode', 'netCharge', 'hitCount', 'stormAt', 'stormWarned', 'aimId', 'branch'];
const GROUND_KINDS = ['fire', 'ice'];
// Felder von Bodenflächen und Geschossen (wie in game.js addGround/shoot); beim Laden wird nur das übernommen
const GROUND_KEYS = ['kind', 'x', 'y', 'r', 'until', 'dps', 'slow', 'linger', 'towerId', 'born'];
const PROJECTILE_KEYS = ['id', 'towerType', 'x', 'y', 'targetId', 'tx', 'ty', 'speed', 'damage', 'ignoreArmor', 'towerId', 'knockback',
  'bossKnockbackFactor', 'knockbackCooldown', 'freezeEvery', 'freezeDuration', 'splash', 'slow', 'slowDuration', 'master', 'side', 'poison', 'net'];

const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));

// Schnappschuss eines Endlos-Laufs zwischen zwei Wellen; während einer Welle (oder außerhalb des Endlos-Modus) null.
export function snapshotRun(state) {
  if (!state || state.mode !== 'endless' || state.status !== 'playing') return null;
  if (state.waveActive || state.enemies.length || state.spawnQueue.length) return null;
  if ((state.graveyards || []).some((g) => g.queue.length)) return null;
  return {
    version: SNAPSHOT_VERSION,
    mapId: state.mapId,
    seed: state.seed,
    wave: state.wave,
    gold: state.gold,
    lives: state.lives,
    kills: state.kills,
    time: state.time,
    nextId: state.nextId,
    retried: !!state.retried,
    autoWave: state.autoWave,
    autoWaveIn: state.autoWaveIn,
    nextLane: state.nextLane || 0,
    healAt: state.healAt,
    healTick: state.healTick || 0,
    wardAt: state.wardAt,
    abilities: Object.fromEntries(Object.entries(state.abilities).map(([id, a]) => [id, { readyAt: a.readyAt, uses: a.uses }])),
    track: state.track ? { ...state.track, towerTypes: [...state.track.towerTypes] } : { towerTypes: [], sells: 0 },
    towers: state.towers.map((t) => pick(t, TOWER_KEYS)),
    // Nachzügler-Geschosse und Bodenflächen wirken noch in die nächste Welle hinein
    grounds: (state.grounds || []).map((g) => ({ ...g })),
    projectiles: state.projectiles.map((p) => ({ ...p, master: !!p.master })),
    // B-236: gewählte Boni und das (am Wellenende offene) Angebot
    bonuses: { ...(state.bonuses || {}) },
    bonusOffer: state.bonusOffer ? [...state.bonusOffer] : null,
  };
}

function validTower(t) {
  return isObj(t) && isInt(t.id) && t.id >= 1 && isTowerType(t.type) && isInt(t.col) && isInt(t.row)
    && Number.isInteger(t.level) && t.level >= 1 && t.level <= MAX_LEVEL
    && isCount(t.invested) && isCount(t.cooldown) && isNum(t.angle) && TARGET_MODES.includes(t.targetMode)
    // B-257: focusId/focusStacks (altes Aufwärmen) nur noch toleriert, netCharge optional
    && isId(t.focusId) && (t.focusStacks === undefined || isInt(t.focusStacks)) && (t.netCharge === undefined || isInt(t.netCharge))
    && isInt(t.hitCount) && isId(t.aimId) && (t.branch === undefined || t.branch === 'a' || t.branch === 'b')
    && (t.stormAt === undefined || isCount(t.stormAt)) && (t.stormWarned === undefined || typeof t.stormWarned === 'boolean');
}

function validGround(g) {
  if (!isObj(g) || !GROUND_KINDS.includes(g.kind)) return false;
  return Object.entries(g).every(([k, v]) => k === 'kind' || (k === 'towerId' ? isId(v) : isNum(v)));
}

function validProjectile(p) {
  if (!isObj(p) || !isTowerType(p.towerType)) return false;
  return Object.entries(p).every(([k, v]) => {
    if (k === 'towerType') return true;
    if (k === 'ignoreArmor' || k === 'side' || k === 'master') return typeof v === 'boolean';
    // B-257: Gift-Dosis { dps, duration, maxStacks } und Fangnetz
    if (k === 'net') return typeof v === 'boolean';
    if (k === 'poison') return isObj(v) && isCount(v.dps) && isCount(v.duration) && isInt(v.maxStacks);
    if (k === 'id' || k === 'targetId' || k === 'towerId') return isId(v);
    return isNum(v);
  });
}

function validAbilities(raw) {
  if (!isObj(raw)) return false;
  return Object.keys(ABILITIES).every((id) => Object.hasOwn(raw, id) && isObj(raw[id]) && isCount(raw[id].readyAt) && isInt(raw[id].uses));
}

// B-236: Boni { id: Stapel } nur mit bekannten ids und Stapeln 1..maxStacks; fehlend (alter Spielstand) = keine Boni
const isBonusId = (id) => typeof id === 'string' && Object.hasOwn(ENDLESS.bonusPool, id);
function validBonuses(raw) {
  if (raw === undefined) return true;
  return isObj(raw) && Object.entries(raw).every(([id, n]) => isBonusId(id) && Number.isInteger(n) && n >= 1 && n <= ENDLESS.bonusPool[id].maxStacks);
}
// Angebot: null/fehlend oder 1..choices verschiedene bekannte ids, die noch nicht voll gestapelt sind
function validOffer(raw, bonuses = {}) {
  if (raw === undefined || raw === null) return true;
  return Array.isArray(raw) && raw.length >= 1 && raw.length <= ENDLESS.bonus.choices && new Set(raw).size === raw.length
    && raw.every((id) => isBonusId(id) && (bonuses[id] ?? 0) < ENDLESS.bonusPool[id].maxStacks);
}

function validTrack(raw) {
  return isObj(raw) && Array.isArray(raw.towerTypes) && raw.towerTypes.every(isTowerType) && isInt(raw.sells)
    && (raw.livesLost === undefined || isCount(raw.livesLost));
}

// Baut aus einem Schnappschuss wieder ein Spiel; bei jedem Fehler im Schnappschuss null.
export function restoreRun(snap) {
  try {
    if (!isObj(snap) || snap.version !== SNAPSHOT_VERSION) return null;
    if (typeof snap.mapId !== 'string' || !Object.hasOwn(MAPS, snap.mapId) || !Number.isInteger(snap.seed)) return null;
    const counts = [snap.wave, snap.kills, snap.nextId, snap.nextLane, snap.healTick];
    if (!counts.every(isInt) || snap.wave < 1) return null;
    if (![snap.gold, snap.time, snap.healAt, snap.wardAt].every(isCount) || !isCount(snap.lives) || snap.lives <= 0) return null;
    if (typeof snap.retried !== 'boolean' || typeof snap.autoWave !== 'boolean') return null;
    if (snap.autoWaveIn !== null && !isCount(snap.autoWaveIn)) return null;
    if (!validAbilities(snap.abilities) || !validTrack(snap.track)) return null;
    if (!validBonuses(snap.bonuses) || !validOffer(snap.bonusOffer, snap.bonuses)) return null;
    for (const key of ['towers', 'grounds', 'projectiles']) if (!Array.isArray(snap[key])) return null;
    if (!snap.towers.every(validTower) || !snap.grounds.every(validGround) || !snap.projectiles.every(validProjectile)) return null;

    const state = createGame({ mapId: snap.mapId, mode: 'endless', seed: snap.seed });
    state.bonuses = { ...(snap.bonuses || {}) };
    state.bonusOffer = snap.bonusOffer ? [...snap.bonusOffer] : null;
    applyBonuses(state); // vor den Leben: Bonus „Zähe Mauern“ hebt die Höchstleben
    const ids = new Set();
    for (const t of snap.towers) {
      // Kachel muss baubar sein (kein Weg, kein Hindernis, kein zweiter Turm auf derselben Kachel)
      if (!canBuild(state, t.col, t.row).ok || ids.has(t.id) || t.id >= snap.nextId) return null;
      ids.add(t.id);
      state.towers.push({
        ...pick(t, TOWER_KEYS), // nur bekannte Felder
        netCharge: t.netCharge ?? 0,
        x: (t.col + 0.5) * TILE,
        y: (t.row + 0.5) * TILE,
        overheated: nearLava(state.lava, t.col, t.row),
      });
    }
    Object.assign(state, {
      wave: snap.wave,
      gold: snap.gold,
      lives: Math.min(snap.lives, maxLives(state)), // nie mehr als die vollen Leben
      kills: snap.kills,
      time: snap.time,
      nextId: snap.nextId,
      retried: snap.retried,
      autoWave: snap.autoWave,
      autoWaveIn: state.bonusOffer ? null : snap.autoWaveIn, // offenes Angebot: kein Countdown
      nextLane: snap.nextLane,
      healAt: snap.healAt,
      healTick: snap.healTick,
      wardAt: snap.wardAt,
      abilities: Object.fromEntries(Object.keys(ABILITIES).map((id) => [id, { readyAt: snap.abilities[id].readyAt, uses: snap.abilities[id].uses }])),
      track: { ...snap.track, towerTypes: [...snap.track.towerTypes] },
      grounds: snap.grounds.map((g) => pick(g, GROUND_KEYS)),
      // Stufe-3-Fähigkeit des Geschosses ist die Konfiguration seines Turmtyps
      projectiles: snap.projectiles.map((p) => ({ ...pick(p, PROJECTILE_KEYS), master: p.master ? TOWER_TYPES[p.towerType].master || null : null })),
    });
    return state;
  } catch {
    return null;
  }
}

// Alle gespeicherten Läufe ({ [mapId]: snapshot }); kaputte Daten zählen als leer.
function readAll(storage) {
  try {
    const text = storage?.getItem(ENDLESS_SAVE_KEY);
    if (typeof text !== 'string') return {};
    const all = JSON.parse(text);
    return isObj(all) ? all : {};
  } catch {
    return {};
  }
}

function writeAll(storage, all) {
  try {
    if (!storage) return false;
    if (Object.keys(all).length) storage.setItem(ENDLESS_SAVE_KEY, JSON.stringify(all));
    else storage.removeItem(ENDLESS_SAVE_KEY);
    return true;
  } catch {
    return false;
  }
}

const savedSnap = (all, mapId) => (typeof mapId === 'string' && Object.hasOwn(all, mapId) && isObj(all[mapId]) ? all[mapId] : null);

// Speichert den Lauf (nur zwischen Wellen); true bei Erfolg. inWave markiert eine bereits begonnene Welle.
export function saveRun(storage, state, { inWave = false } = {}) {
  const snap = snapshotRun(state);
  if (!snap) return false;
  const all = readAll(storage);
  all[snap.mapId] = { ...snap, inWave: !!inWave };
  return writeAll(storage, all);
}

// Beim Wellenstart: der gespeicherte Stand gilt ab jetzt als "vor einer begonnenen Welle".
export function markWaveStarted(storage, mapId) {
  const all = readAll(storage);
  const snap = savedSnap(all, mapId);
  if (!snap) return false;
  all[mapId] = { ...snap, inWave: true };
  return writeAll(storage, all);
}

// Lädt den Lauf einer Karte: { state, retried } oder null. War eine Welle schon begonnen, setzt der Lauf auf den
// Stand davor zurück und gilt dauerhaft als "mit Wiederholung".
export function loadRun(storage, mapId) {
  const all = readAll(storage);
  const snap = savedSnap(all, mapId);
  if (!snap || snap.mapId !== mapId) return null;
  const state = restoreRun(snap);
  if (!state) return null;
  if (snap.inWave === true) {
    state.retried = true;
    all[mapId] = { ...snap, retried: true, inWave: false };
    writeAll(storage, all);
  }
  return { state, retried: state.retried };
}

export function clearRun(storage, mapId) {
  const all = readAll(storage);
  if (typeof mapId !== 'string' || !Object.hasOwn(all, mapId)) return false;
  delete all[mapId];
  return writeAll(storage, all);
}

// Welle des gespeicherten (gültigen) Laufs oder 0
export function hasRun(storage, mapId) {
  const snap = savedSnap(readAll(storage), mapId);
  if (!snap || snap.mapId !== mapId) return 0;
  return restoreRun(snap) ? snap.wave : 0;
}
