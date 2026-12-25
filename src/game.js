// Spiel-Logik: kompletter Zustand + update(). Kein DOM, kein Canvas -> in Node testbar.
import {
  TILE, COLS, ROWS, START_GOLD, START_LIVES, maxWavesFor, SELL_RATIO, MAX_LEVEL, MAX_SUBSTEP, TARGET_MODES,
  MAPS, BOWL, KNOCK, WIND, DEFAULT_MAP_ID, LANE_ASYNC, BOAT_CANNON_BONUS, TOWER_TYPES, ABILITIES, WIDTH, HEIGHT, ENEMY_TYPES, POISON_HEAL_FACTOR, LAVA, FX_STYLE, AUTO_WAVE_DELAY, earlyStartBonus, PLAIN_BOSS_WAVES, FORMATION, TUTORIAL, waveFor, hordeSupply, waveBonus, hpScale, nightmareHpFactor, lightHpFactor, meteorDamage, isBoss, CURSES, CASTER_BOSSES,
} from './config.js';
import { buildPath, pointAt, pathTiles, distanceAt, visiblePathTiles, tunnelSpans } from './path.js';
import { moduleOf } from './maps/index.js';
import { TUNNEL } from './config.js'; // B-282: Tunnel (Bergwerk)
import { ELITE, UPGRADE_COST_FACTOR, LEVEL_DAMAGE } from './config.js'; // B-179: Elite-Gegner, Aufrüstkosten
import { MASTER_FX } from './config.js'; // B-173/B-174: Lebensdauer reiner Darstellungs-Ereignisse
import { GOLD_CONDITIONS } from './config.js'; // B-183: Gold-Bedingungen im Albtraum
import { NIGHTMARE } from './config.js'; // B-182: Albtraum-Modus
import { GRAVEYARD } from './config.js'; // B-210: Friedhof-Spawns
import { ENEMY_STYLE } from './config.js'; // B-214: Lebensdauer der Klagegeist-Effekte (nur Darstellung)
import { mulberry32 } from './config.js'; // B-289/B-318: Zufall aus dem Seed
import { PIRATE_MOTION } from './config.js'; // B-289: Dauer des Hai-Bisses (nur Darstellung)
import { OBSTACLE_REASON } from './config.js'; // Standard-Meldung für Hindernisse (je Karte obstacleReason)

// Leben-Faktor der Karte für einzelne Typen (MAPS.<id>.typeHp)
const mapTypeHp = (mapId, type) => MAPS[mapId]?.typeHp?.[type] ?? 1;

// Map-Modifikatoren mit Standardwerten (1 = unverändert); unbekannte Karte = Standardkarte.
export function mapModifiers(mapId) {
  const m = (Object.hasOwn(MAPS, mapId) ? MAPS[mapId] : MAPS[DEFAULT_MAP_ID]).modifiers || {};
  return { enemySpeed: m.enemySpeed ?? 1, towerDamage: { ...(m.towerDamage || {}) }, slowStrength: m.slowStrength ?? 1, enemyHp: m.enemyHp ?? 1, ...(m.rewardFactor ? { rewardFactor: m.rewardFactor } : {}) };
}

// B-182: Spielmodi. 'nightmare' ergänzt die Karten-Modifikatoren um die NIGHTMARE-Werte (config.js);
// im Normalmodus bleiben die Modifikatoren unverändert.
export const MODES = ['normal', 'nightmare'];
export function modeModifiers(mode, mapId) {
  if (mode !== 'nightmare' || !NIGHTMARE.active) { // B-394: Akt II rechnet wie Akt I
    // Karten-eigener Leben-Faktor nur im Normalmodus (MAPS[id].normalEnemyHp), mal Karten-Faktor
    const hp = mapId && Object.hasOwn(MAPS, mapId) ? MAPS[mapId].normalEnemyHp : null;
    return hp ? { enemyHp: mapModifiers(mapId).enemyHp * hp } : {};
  }
  const { rewardFactor, lives: maxLives, repairUses, hpGrowthLate, eliteBonus, eliteEarlier, hpSteps, specialHpCap, heavyHpCap, typeHp, normalHp, weakCount, bossBuff, elite } = NIGHTMARE;
  const out = { rewardFactor, maxLives, repairUses, hpGrowthLate, eliteBonus, eliteEarlier, hpSteps, specialHpCap, heavyHpCap, typeHp, normalHp, weakCount, bossBuff, elite };
  // B-281: Karten-eigener Albtraum-Faktor für einzelne Gegnertypen in frühen Wellen (MAPS[id].nightmareEarlyHp)
  const early = mapId && Object.hasOwn(MAPS, mapId) ? MAPS[mapId].nightmareEarlyHp : null;
  if (early) out.earlyHp = early;
  // B-299: Karten-eigener Albtraum-Tempofaktor (MAPS[id].nightmareSpeed), mal Karten-Tempo
  const speed = mapId && Object.hasOwn(MAPS, mapId) ? MAPS[mapId].nightmareSpeed : null;
  if (speed) out.enemySpeed = mapModifiers(mapId).enemySpeed * speed;
  return out;
}
// Höchstleben (Start und Grenze der Reparatur)
export function maxLives(state) {
  return state.modifiers?.maxLives ?? START_LIVES;
}
// Gegnerliste einer Welle
function waveList(state, wave) {
  return waveFor(wave, state.mapId, waveMods(state), state.hordeSeed);
}
// Elite-Felder für waveFor (leer im Normalmodus)
function waveMods(state) {
  const m = state.modifiers || {};
  const w = {};
  if (m.eliteBonus || m.eliteEarlier) Object.assign(w, { eliteBonus: m.eliteBonus, eliteEarlier: m.eliteEarlier });
  if (m.weakCount && m.weakCount !== 1) w.weakCount = m.weakCount; // Albtraum: mehr Goblins und Flitzer
  if (m.bossBuff) w.bossBuff = m.bossBuff; // waveFor erkennt daran den Albtraum (dort kein Endboss in Welle 12)
  return w;
}

// B-394: Fluch der Karte (Id in CURSES) oder null
export const curseOf = (mapId) => (Object.hasOwn(MAPS, mapId) ? MAPS[mapId].curse ?? null : null);
// B-394: Fluch-Werte auf die Modifikatoren legen (Reichweite, Leben der Gegner und der Burg)
function curseModifiers(curse, mods) {
  const { towerRange = 1, enemyHp, lives, overheat } = CURSES[curse];
  return { ...mods, towerRange, enemyHp: (mods.enemyHp ?? 1) * enemyHp, maxLives: lives, ...(overheat && { overheat }) };
}

// B-394: höchste im Albtraum noch erreichbare Medaille (1 Bronze, 2 Silber, 3 Gold). Ein verlorenes Leben kostet
// Silber (Reparatur heilt das nicht weg), eine eingesetzte Fähigkeit kostet Gold.
export function curseReachable(state) {
  if (state.track?.livesLost > 0) return 1;
  return Object.values(state.abilities || {}).some((a) => a.uses) ? 2 : 3;
}
export function curseMedalFor(state) {
  return state.curse && state.status === 'won' ? curseReachable(state) : 0;
}

// curse: true startet den Albtraum mit Fluch (B-394), nur auf Karten mit MAPS[id].curse
export function createGame({ mapId, mode, seed, curse: cursed, ...overrides } = {}) {
  const id = Object.hasOwn(MAPS, mapId) ? mapId : DEFAULT_MAP_ID;
  const nightmare = mode === 'nightmare';
  const surcharge = nightmare && NIGHTMARE.active; // B-394
  const curse = cursed ? curseOf(id) : null;
  const modifiers = { ...mapModifiers(id), ...modeModifiers(mode, id) };
  const waypoints = MAPS[id].waypoints;
  const extraPaths = MAPS[id].extraPaths || [];
  const state = {
    mapId: id,
    mode: nightmare ? 'nightmare' : 'normal', // B-182
    curse, // B-394: null oder Id in CURSES
    modifiers: curse ? curseModifiers(curse, modifiers) : modifiers,
    gold: surcharge ? Math.round(START_GOLD * NIGHTMARE.goldFactor) : START_GOLD,
    lives: curse ? CURSES[curse].lives : surcharge ? NIGHTMARE.lives : START_LIVES,
    wave: 0,
    waveActive: false,
    waveTime: 0,
    autoWaveIn: null, // B-121: Sekunden bis zum automatischen Start der nächsten Welle (null = kein Countdown)
    autoWave: true, // Schalter: nächste Welle nach Wellenende automatisch starten (Spieler-Wahl, main.js merkt sie sich)
    spawnQueue: [],
    towers: [],
    enemies: [],
    projectiles: [],
    effects: [],
    meteors: [], // Meteore im Anflug: { x, y, r, at }
    grounds: [], // B-176: Bodenflächen der Stufe 3 (Brand und Eis): { kind, x, y, r, until, ... }
    status: 'playing', // 'playing' | 'won' | 'lost'
    paused: false, // Pause: update() ändert nichts, Bauen bleibt erlaubt
    kills: 0,
    time: 0,
    hordeSeed: Number.isInteger(seed) ? seed >>> 0 : undefined, // B-318: Ziehung der Sonderwellen (ohne Seed Standardfolge)
    abilities: Object.fromEntries(Object.keys(ABILITIES).map((id) => [id, { readyAt: 0, uses: 0 }])),
    nextId: 1,
    healAt: ENEMY_TYPES.healer.healInterval, // Zeitpunkt (state.time) des nächsten Heilimpulses
    healTick: 0, // Zähler der Heilimpulse (verhindert doppelte Heilung pro Impuls)
    wardAt: ENEMY_TYPES.mage.wardInterval, // B-126: Zeitpunkt (state.time) des nächsten Schildzaubers der Magier
    path: buildPath(waypoints, TILE, MAPS[id].jumps),
    // alle Wege; B-282: Tunnelkacheln des Hauptwegs (zwischen Ein- und Ausgang) bleiben bebaubar
    blocked: new Set([...visiblePathTiles(waypoints, MAPS[id].tunnels, MAPS[id].jumps), ...extraPaths.flatMap((w, i) => [...visiblePathTiles(w, MAPS[id].extraTunnels?.[i], MAPS[id].extraJumps?.[i])])]),
    nextLane: 0, // Zähler für die abwechselnde Wegwahl neuer Gegner
    obstacles: new Set([...(MAPS[id].obstacles || []), ...(nightmare ? MAPS[id].nightmareObstacles || [] : [])].map(([c, r]) => `${c},${r}`)), // B-299: nightmareObstacles nur im Albtraum; Bäume/Felsen (kein Weg)
    water: new Set((MAPS[id].water || []).map(([c, r]) => `${c},${r}`)), // B-104: Fluss und See (nicht bebaubar)
    lava: new Set((MAPS[id].lava || []).map(([c, r]) => `${c},${r}`)), // B-030: Lavafluss und Lavatümpel (nicht bebaubar)
    gravel: new Set(((!MAPS[id].gravelBuildable && MAPS[id].gravel) || []).map(([c, r]) => `${c},${r}`)), // Kiesbett der Rennstrecke (nicht bebaubar, außer gravelBuildable)
    flagTiles: new Set((MAPS[id].flagTiles || []).map(([c, r]) => `${c},${r}`)), // Wellenfahne ragt ins Feld (nicht bebaubar)
    sea: new Set((MAPS[id].sea || []).map(([c, r]) => `${c},${r}`)), // B-298: Meer der Küstenwache (Boote)
    boatWater: !!MAPS[id].boatWater, // B-298: Gegner im Wasser nur für Türme mit hitsWater
    laneSeed: Number.isInteger(seed) ? seed >>> 0 : (MAPS[id].landings?.seed ?? 0), // B-298: Zufall der Landungen (planLanes)
    ...overrides,
  };
  // Alle Wege: Hauptweg (state.path, auch per override) plus extraPaths; ohne extraPaths genau ein Weg.
  if (!overrides.paths) state.paths = [state.path, ...(overrides.path ? [] : extraPaths.map((w, i) => buildPath(w, TILE, MAPS[id].extraJumps?.[i])))];
  // B-282: Tunnelstrecken je Weg (Index = lane): Hauptweg tunnels, extraPaths extraTunnels
  if (!overrides.tunnels) {
    state.tunnels = overrides.path || overrides.paths ? []
      : [tunnelSpans(state.path, MAPS[id].tunnels || []), ...extraPaths.map((_, i) => tunnelSpans(state.paths[i + 1], MAPS[id].extraTunnels?.[i] || []))];
  }
  // Windkreis: aus zwei Wegen werden vier (je Ringhälfte eine Wahl), Index = erste Hälfte + 2 * zweite Hälfte
  if (!overrides.wind && MAPS[id].wind) setupWind(state, waypoints, extraPaths[0], MAPS[id].wind);
  // B-398: Götterschalen: from/to als Wegstrecke (px) des eigenen Stegs, zu Beginn voll
  if (!overrides.bowls && MAPS[id].bowls) {
    const mid = (n) => (n + 0.5) * TILE;
    state.bowls = MAPS[id].bowls.map((b) => ({
      lane: b.lane, charge: 1, pour: null,
      from: distanceAt(state.paths[b.lane], mid(b.from[0]), mid(b.from[1])),
      to: distanceAt(state.paths[b.lane], mid(b.to[0]), mid(b.to[1])),
    }));
  }
  // B-399: Orogas hinter dem Tor, zu Beginn geladen; t = Zeit der laufenden Klopfwelle (sonst null)
  if (!overrides.knock && MAPS[id].knock) state.knock = { charge: 1, t: null, at: null, reach: 0, stun: 0, hit: new Set() };
  // B-210: Friedhof-Wege hinter den Eingängen anhängen; nur Eingänge bekommen Wellengegner
  if (state.entranceCount == null) state.entranceCount = state.paths.length;
  const graveyards = overrides.graveyards ? [] : MAPS[id].graveyards || [];
  state.graveyards = overrides.graveyards || graveyards.map((g) => {
    // B-211: Mündet der Friedhof-Weg auf dem Hauptweg, laufen die Skelette danach auf dem Hauptweg bis zum Ausgang weiter
    // (nur der Lauf-Pfad; gesperrte Kacheln und Zeichnung bleiben beim kurzen Weg)
    state.paths.push(buildPath(joinMainPath(g.waypoints, overrides.path ? [] : waypoints), TILE));
    for (const k of pathTiles(g.waypoints)) state.blocked.add(k);
    for (const [c, r] of g.tiles || []) state.blocked.add(`${c},${r}`);
    // area: Friedhoffläche in Spiel-px (für das Aufleuchten beim Trupp, B-212); ohne Kacheln null
    const t = g.tiles || [];
    const area = t.length ? [Math.min(...t.map((p) => p[0])) * TILE, Math.min(...t.map((p) => p[1])) * TILE,
      (Math.max(...t.map((p) => p[0])) + 1) * TILE, (Math.max(...t.map((p) => p[1])) + 1) * TILE] : null;
    return { lane: state.paths.length - 1, timer: graveyardInterval(state), queue: [], area };
  });
  // B-213: Grabhügel des Totengräbers (Haltepunkt = Mitte der Wegkachel); state: 'closed' | 'digging' | 'open' | 'stuck'
  if (!overrides.graveMounds) state.graveMounds = (MAPS[id].graveMounds || []).map(([c, r, side]) => newMound(c, r, side));
  // B-030: Wegkacheln direkt neben Lava, einmal berechnet (lavaStep schlägt pro Gegner nur nach)
  if (!overrides.hotPath) state.hotPath = new Set([...state.blocked].filter((k) => nearLava(state.lava, ...k.split(',').map(Number))));
  // B-289: Hai der Pirateninseln: eigene Zufallsquelle (rngSeed, Zahl, einspeisbar über seed bzw. override) und Biss-Uhr
  const shark = sharkOf(id);
  if (shark) {
    if (!Number.isInteger(overrides.rngSeed)) state.rngSeed = (Number.isInteger(seed) ? seed : shark.seed) >>> 0;
    if (!overrides.shark) state.shark = { timer: sharkInterval(state) };
  }
  const mod = moduleOf(state.mapId);
  if (mod && !overrides.ext) state.ext = mod.create?.(state, MAP_API) ?? {};
  return state;
}

// ---------- B-289: Hai (Pirateninseln) ----------
// Hai-Eintrag einer Karte (MAPS.<id>.hazards, kind 'shark') oder null
export function sharkOf(mapId) {
  return MAPS[mapId]?.hazards?.find((h) => h.kind === 'shark') ?? null;
}
// Nächste Zufallszahl in [0, 1) aus state.rngSeed (mulberry32, Zustand bleibt eine Zahl, deterministisch)
export function nextRandom(state) {
  const r = mulberry32(state.rngSeed)();
  state.rngSeed = (state.rngSeed + 0x6d2b79f5) >>> 0;
  return r;
}
// Zeit bis zum nächsten Biss: gleichverteilt minInterval..maxInterval
export function sharkInterval(state) {
  const sh = sharkOf(state.mapId);
  return sh.minInterval + nextRandom(state) * (sh.maxInterval - sh.minInterval);
}
// Uhr läuft mit der Spielzeit; abgelaufen wartet der Hai bereit (timer 0), bis ein Gegner auf einer Brückenkachel steht.
// Dann springt er auf den, der auf dem Weg am weitesten vorne ist (Ereignis sharkBite: Position, Typ, snap), und schnappt
// nach snapDelay s zu: frisst ihn komplett (ohne Schaden, Schild und Schale; zählt wie ein Abschuss: Gold, Statistik,
// Ton über removeDead) und meldet sharkSnap (Biss-Ton). Ist er bis dahin schon anders gestorben, geht der Biss ins Leere.
function sharkStep(state, dt) {
  const sh = state.shark;
  if (!sh) return;
  const def = sharkOf(state.mapId);
  if (sh.pending && state.time >= sh.pending.at - 1e-9) {
    const e = state.enemies.find((x) => x.id === sh.pending.id);
    sh.pending = null;
    if (e && e.hp > 0) {
      e.hp = 0;
      e.eaten = true;
      const rest = PIRATE_MOTION.shark.biteLife - def.snapDelay;
      state.effects.push({ kind: 'sharkSnap', x: e.x, y: e.y, type: e.type, id: e.id, ttl: rest, max: rest });
      removeDead(state);
    }
  }
  sh.timer = Math.max(0, sh.timer - dt);
  if (sh.timer > 0 || sh.pending) return;
  const tiles = def.bridge;
  let prey = null;
  for (const e of state.enemies) {
    if (e.hidden || !(e.hp > 0)) continue;
    const c = Math.floor(e.x / TILE), r = Math.floor(e.y / TILE);
    if (!tiles.some(([a, b]) => a === c && b === r)) continue;
    if (!prey || e.dist > prey.dist) prey = e;
  }
  if (!prey) return;
  const life = PIRATE_MOTION.shark.biteLife;
  state.effects.push({ kind: 'sharkBite', x: prey.x, y: prey.y, type: prey.type, id: prey.id, snap: def.snapDelay, ttl: life, max: life });
  sh.pending = { id: prey.id, at: state.time + def.snapDelay };
  sh.timer = sharkInterval(state);
}

// B-213: Grabhügel auf Kachel (c, r), Seite des Hügels 'up' | 'down' | 'left' | 'right'
export function newMound(c, r, side = 'up') {
  return { c, r, side, x: (c + 0.5) * TILE, y: (r + 0.5) * TILE, state: 'closed', by: null, openedAt: null, dist: {} };
}

// B-030: Liegt die Kachel direkt neben Lava (8er-Nachbarschaft, die Kachel selbst zählt nicht)?
export function nearLava(lava, col, row) {
  if (!lava || !lava.size) return false;
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if ((dc || dr) && lava.has(`${col + dc},${row + dr}`)) return true;
  }
  return false;
}

// Weg, auf dem der Gegner läuft (Fallback: Hauptweg).
// B-211: Wegpunkte eines Friedhof-Wegs, verlängert um den Rest des Hauptwegs ab der Mündung (letzter Wegpunkt liegt auf
// einem Hauptweg-Abschnitt). Ohne Mündung unverändert.
export function joinMainPath(side, main) {
  const [x, y] = side[side.length - 1];
  for (let i = 0; i + 1 < (main?.length ?? 0); i++) {
    const [ax, ay] = main[i], [bx, by] = main[i + 1];
    const on = (x - ax) * (by - ay) === (y - ay) * (bx - ax)
      && x >= Math.min(ax, bx) && x <= Math.max(ax, bx) && y >= Math.min(ay, by) && y <= Math.max(ay, by);
    if (!on) continue;
    const rest = main.slice(i + 1).filter(([c, r]) => c !== x || r !== y);
    return [...side, ...rest];
  }
  return side;
}

export function enemyPath(state, e) {
  return (state.paths && state.paths[e.lane || 0]) || state.path;
}

// B-282: Tunnel, in dem der Gegner gerade läuft (zwischen Ein- und Ausgang, beide Öffnungen ausgenommen), sonst null.
function tunnelOf(state, e) {
  const spans = state.tunnels?.[e.lane || 0];
  if (!spans) return null;
  for (const t of spans) if (e.dist > t.from && e.dist < t.to) return t;
  return null;
}
// B-282: Läuft der Gegner unter der Erde? Dann ist er unsichtbar und von nichts treffbar (Effekte laufen weiter).
export function inTunnel(state, e) {
  return !!tunnelOf(state, e);
}
function updateHidden(state, e) {
  e.hidden = inTunnel(state, e);
}
// B-282: Ausgänge, an denen in höchstens TUNNEL.warnTime Sekunden ein Gegner auftaucht: [{ x, y }] (je Ausgang einmal).
// Zeit = Restweg im Tunnel / aktuelles Tempo (mit Verlangsamung; eingefroren: keine Warnung).
export function tunnelExitWarnings(state) {
  const out = [];
  for (const e of state.enemies) {
    if (e.hp <= 0) continue;
    const t = tunnelOf(state, e);
    if (!t || out.some((w) => w.x === t.exit.x && w.y === t.exit.y)) continue;
    if (isHeld(state, e)) continue;
    const slowed = state.time < e.slowUntil ? e.slowFactor : 1;
    const v = e.speed * TILE * slowed;
    if (v > 0 && (t.to - e.dist) / v <= TUNNEL.warnTime) out.push({ x: t.exit.x, y: t.exit.y });
  }
  return out;
}

// ---------- Türme ----------

// Reichweite (Kacheln) eines neu gebauten Turms, für die Bau-Vorschau (B-394: Fluch Nebel)
export function buildRange(type, modifiers) {
  return TOWER_TYPES[type].range * (modifiers?.towerRange ?? 1);
}

export function towerStats(tower, modifiers) {
  const base = TOWER_TYPES[tower.type];
  const lvl = tower.level - 1;
  const dmgMod = modifiers?.towerDamage?.[tower.type] ?? 1;
  const slowMod = modifiers?.slowStrength ?? 1;
  // B-258: Höchststufe kann eigenen Schadensfaktor und Kettenabfall haben (Blitzturm)
  const master = masterOf(tower);
  const levelFactor = master?.levelDamage ?? LEVEL_DAMAGE[tower.level] ?? Math.pow(1.5, lvl);
  return {
    ...base,
    ...(base.slow ? { slow: base.slow * slowMod } : {}),
    ...(master?.special ? { special: { ...base.special, ...master.special } } : {}), // B-362: Pfad B ersetzt Werte
    ...(master?.chainFalloff ? { chainFalloff: master.chainFalloff } : {}),
    ...(master?.chainCount ? { chainCount: master.chainCount, chainRange: master.chainRange } : {}), // B-362 Kettenblitz
    ...(master?.splash ? { splash: master.splash } : {}), // B-362 Belagerungskanone
    // tower.buff: Faktoren eines Kartenmoduls (damage, range, rate = Feuerintervall)
    damage: base.damage * levelFactor * dmgMod * (master?.damageFactor ?? 1) * (tower.buff?.damage ?? 1),
    range: base.range * Math.pow(1.1, lvl) * (modifiers?.towerRange ?? 1) * (tower.buff?.range ?? 1), // B-394: Fluch Nebel
    // B-030: überhitzter Turm (neben Lava) schießt langsamer
    rate: base.rate * Math.pow(0.92, lvl) * (tower.overheated ? modifiers?.overheat ?? LAVA.overheat : 1) * (tower.buff?.rate ?? 1),
  };
}

// B-175/B-176: Stufe-3-Fähigkeit des Turms (TOWER_TYPES[typ].master) oder null, solange er darunter liegt.
// B-362: Pfad B (tower.branch === 'b') ersetzt die Fähigkeit durch TOWER_TYPES[typ].branches.b; ohne Wahl gilt Pfad A.
export function masterOf(tower) {
  if (tower.level < MAX_LEVEL) return null;
  const def = TOWER_TYPES[tower.type];
  return (tower.branch && def?.branches?.[tower.branch]) || def?.master || null;
}

// B-362: Auswahl beim Aufrüsten auf Stufe 3: [{ id, name, short, text }] (Pfad A zuerst) oder [] ohne Verzweigung.
export function branchChoices(tower) {
  const def = TOWER_TYPES[tower.type];
  if (!def?.branches || tower.level !== MAX_LEVEL - 1) return [];
  return [['a', def.master], ...Object.entries(def.branches)].map(([id, m]) => ({ id, name: m.name, short: m.short, text: m.text }));
}

// B-175: Text der Stufe-3-Fähigkeit für die Turm-Info; auf Stufe 2 als Vorschau, auf Stufe 1 leer.
// B-323: short = Kurzfassung für das Panel neben dem Turm.
export function masterInfo(tower, short = false) {
  const m = TOWER_TYPES[tower.type]?.master;
  if (!m || tower.level < MAX_LEVEL - 1) return '';
  const text = short ? m.short : m.text;
  return tower.level >= MAX_LEVEL ? `Stufe 3: ${text}` : `Auf Stufe 3: ${text}`;
}

export function upgradeCost(tower) {
  if (tower.level >= MAX_LEVEL) return null;
  return Math.round(TOWER_TYPES[tower.type].cost * UPGRADE_COST_FACTOR[tower.level] * tower.level);
}

export function sellValue(tower) {
  return Math.floor(tower.invested * SELL_RATIO);
}

export function towerAt(state, col, row) {
  return state.towers.find((t) => t.col === col && t.row === row) || null;
}

export function canBuild(state, col, row) {
  if (col < 0 || row < 0 || col >= COLS || row >= ROWS) return { ok: false, reason: 'Außerhalb des Spielfelds' };
  if (state.blocked.has(`${col},${row}`)) return { ok: false, reason: 'Auf dem Weg kann nicht gebaut werden' };
  if (state.obstacles && state.obstacles.has(`${col},${row}`)) return { ok: false, reason: MAPS[state.mapId]?.obstacleReason ?? OBSTACLE_REASON };
  if (state.water && state.water.has(`${col},${row}`)) return { ok: false, reason: 'Hier ist Wasser' };
  if (state.cityTiles && state.cityTiles.has(`${col},${row}`)) return { ok: false, reason: 'Hier ist die Vorstadt' };
  if (state.lava && state.lava.has(`${col},${row}`)) return { ok: false, reason: 'Hier ist Lava' };
  if (state.gravel && state.gravel.has(`${col},${row}`)) return { ok: false, reason: 'Im Kiesbett kann nicht gebaut werden' };
  if (state.flagTiles && state.flagTiles.has(`${col},${row}`)) return { ok: false, reason: 'Hier steht die Fahne' };
  if (towerAt(state, col, row)) return { ok: false, reason: 'Hier steht schon ein Turm' };
  const blockedBy = moduleOf(state.mapId)?.canBuild?.(state, col, row);
  if (blockedBy) return { ok: false, reason: blockedBy };
  const max = CURSES[state.curse]?.maxTowers; // B-394: Fluch Wenige Hände
  if (max && state.towers.length >= max) return { ok: false, reason: `${CURSES[state.curse].name}: höchstens ${max} Türme` };
  return { ok: true };
}

export function buildTower(state, type, col, row) {
  const def = TOWER_TYPES[type];
  if (!def) return { ok: false, reason: 'Unbekannter Turm' };
  if (state.status !== 'playing') return { ok: false, reason: 'Spiel ist vorbei' };
  const check = canBuild(state, col, row);
  if (!check.ok) return check;
  if (state.gold < def.cost) return { ok: false, reason: 'Nicht genug Gold' };
  state.gold -= def.cost;
  const tower = {
    id: state.nextId++,
    type,
    col,
    row,
    x: (col + 0.5) * TILE,
    y: (row + 0.5) * TILE,
    level: 1,
    invested: def.cost,
    cooldown: 0,
    angle: 0,
    targetMode: TARGET_MODES[0],
    netCharge: 0, // B-257 Königsjäger: geladene Salven bis zum Fangnetz
    hitCount: 0, // Frostturm: Treffer-Zähler
    overheated: nearLava(state.lava, col, row), // B-030: neben Lava, Feuerintervall mal LAVA.overheat
  };
  state.towers.push(tower);
  refreshHeat(state);
  moduleOf(state.mapId)?.towersChanged?.(state, MAP_API);
  // B-183: gebaute Turmtypen über das ganze Spiel merken (auch später verkaufte)
  state.track ??= { towerTypes: [], sells: 0 };
  if (!state.track.towerTypes.includes(type)) state.track.towerTypes.push(type);
  return { ok: true, tower };
}

// B-394 Fluch Gluthitze: Türme mit Nachbarturm (8 Felder ringsum) überhitzen; Lava (B-030) gilt weiter, nichts stapelt
function refreshHeat(state) {
  if (!CURSES[state.curse]?.overheat) return;
  for (const t of state.towers) {
    t.overheated = nearLava(state.lava, t.col, t.row)
      || state.towers.some((o) => o !== t && Math.abs(o.col - t.col) <= 1 && Math.abs(o.row - t.row) <= 1);
  }
}

// branch (B-362): 'a' oder 'b', nur beim Aufrüsten auf Stufe 3 eines Turms mit Verzweigung; ohne Angabe Pfad A.
export function upgradeTower(state, id, branch) {
  const tower = state.towers.find((t) => t.id === id);
  if (!tower) return { ok: false, reason: 'Turm nicht gefunden' };
  const cost = upgradeCost(tower);
  if (cost === null) return { ok: false, reason: 'Maximale Stufe erreicht' };
  const choices = branchChoices(tower);
  if (choices.length && branch !== undefined && !choices.some((c) => c.id === branch)) return { ok: false, reason: 'Unbekannter Pfad' };
  if (state.gold < cost) return { ok: false, reason: 'Nicht genug Gold' };
  state.gold -= cost;
  tower.level += 1;
  if (choices.length) tower.branch = branch ?? 'a';
  tower.invested += cost;
  // B-174: Lichtsäule beim Aufstieg auf Stufe 3 (nur Darstellung)
  // Gewitter: erster Einschlag erst nach einem vollen Takt (mit Ankündigung)
  if (tower.level === MAX_LEVEL && masterOf(tower)?.stormEvery) tower.stormAt = state.time + masterOf(tower).stormEvery;
  if (tower.level === MAX_LEVEL) state.effects.push({ kind: 'ascend', towerId: tower.id, branch: tower.branch ?? 'a', x: tower.x, y: tower.y, ttl: MASTER_FX.ascend.life, max: MASTER_FX.ascend.life });
  moduleOf(state.mapId)?.towersChanged?.(state, MAP_API);
  return { ok: true, tower };
}

export function setTargetMode(state, id, mode) {
  if (!TARGET_MODES.includes(mode)) return { ok: false, reason: 'Unbekannte Zielregel' };
  const tower = state.towers.find((t) => t.id === id);
  if (!tower) return { ok: false, reason: 'Turm nicht gefunden' };
  tower.targetMode = mode;
  return { ok: true };
}

export function sellTower(state, id) {
  const idx = state.towers.findIndex((t) => t.id === id);
  if (idx === -1) return { ok: false, reason: 'Turm nicht gefunden' };
  const [tower] = state.towers.splice(idx, 1);
  refreshHeat(state);
  moduleOf(state.mapId)?.towersChanged?.(state, MAP_API);
  const value = sellValue(tower);
  state.gold += value;
  // B-183: Verkäufe zählen (Gold-Bedingung "ohne Verkaufen")
  state.track ??= { towerTypes: [], sells: 0 };
  state.track.sells += 1;
  return { ok: true, value };
}

// B-183: Gold-Bedingung der Karte im Albtraum prüfen (rein, ohne DOM).
// Unbekannte Karte oder unbekannte Bedingungsart: { ok: false, label: '' }.
export function checkGoldCondition(state, mapId) {
  const cond = Object.hasOwn(GOLD_CONDITIONS, mapId) ? GOLD_CONDITIONS[mapId] : null;
  if (!cond) return { ok: false, label: '' };
  const types = state.track?.towerTypes ?? [];
  let ok;
  if (cond.kind === 'noAbilities') ok = Object.values(state.abilities || {}).every((a) => !a.uses);
  else if (cond.kind === 'noTower') ok = !types.includes(cond.tower);
  else if (cond.kind === 'maxTowerTypes') ok = types.length <= cond.max;
  else if (cond.kind === 'noSell') ok = !(state.track?.sells > 0);
  else return { ok: false, label: '' };
  return { ok, label: cond.label };
}

// ---------- Wellen ----------

// B-005: Bonus für den vorzeitigen Start (Formel in config.js), hier weiter exportiert.
export { earlyStartBonus };

// B-123: Gesamt-HP einer Welle beim Spawn (ohne Heilung), Grundlage fürs Frühstart-Risiko.
// lateGrowth (B-182): spätes HP-Wachstum des Modus (Standard HP_GROWTH.late); hpFactor (B-189): Leben-Faktor des Modus für diese Welle
// B-282: Leben-Faktor der Karte (modifiers.enemyHp) wie in spawnEnemy
export function waveHp(wave, mapId, lateGrowth, hpFactor = 1, seed) {
  const mapHp = mapModifiers(mapId).enemyHp;
  return waveFor(wave, mapId, {}, seed).reduce((sum, e) => sum + Math.round(ENEMY_TYPES[e.type].hp * hpScale(Math.max(1, wave), lateGrowth) * hpFactor * mapHp * mapTypeHp(mapId, e.type)), 0);
}

// B-123: Risiko eines Frühstarts = Gegner-HP auf dem Feld (alle Wellen) im Verhältnis zur HP der laufenden Welle,
// gekappt auf 0..1. Ohne laufende Welle 0.
export function earlyStartRisk(state) {
  if (!state.waveActive || state.wave < 1) return 0;
  // Albtraum: Faktor je Gegner (Elite gedeckelt, specialHpCap), wie in spawnEnemy
  const mods = state.modifiers;
  const stage = state.wave;
  const list = waveFor(state.wave, state.mapId, mods, state.hordeSeed);
  const total = list.reduce((sum, e) => sum + Math.round(ENEMY_TYPES[e.type].hp
    * hpScale(stage, mods?.hpGrowthLate) * nightmareHpFactor(stage, mods, Boolean(e.elite && ELITE[e.elite]), e.type) * lightHpFactor(stage, e.type) * (mods?.enemyHp ?? 1) * mapTypeHp(state.mapId, e.type)), 0); // B-282
  const alive = state.enemies.reduce((sum, e) => sum + Math.max(0, e.hp), 0);
  return total > 0 ? Math.min(1, alive / total) : 0;
}

// B-123: Bonus, den ein Frühstart jetzt bringen würde (für den HUD-Knopf).
export function earlyStartPreview(state) {
  return earlyStartBonus(state.wave + 1, earlyStartRisk(state));
}

// Startet die nächste Welle. Läuft schon eine, startet sie vorzeitig (B-005), aber erst wenn alle Gegner der laufenden
// Welle gespawnt sind (höchstens zwei Wellen gleichzeitig, kein Gold-Stapeln). Ihre Gegner kommen zusätzlich in die
// Spawn-Liste (Zeiten relativ zu ihrem eigenen Start, jeder Eintrag trägt seine Wellennummer). Die laufende Welle
// bekommt ihren normalen Wellenbonus sofort, dazu gibt es den Frühstart-Bonus. Jede Welle zahlt ihren Bonus genau einmal:
// die zuletzt gestartete beim Ende aller Wellen (waveEndCheck), jede frühere beim Frühstart ihrer Nachfolgerin.
export function startWave(state) {
  if (state.status !== 'playing') return { ok: false, reason: 'Spiel ist vorbei' };
  if (state.wave >= maxWavesFor(state.mapId, state.mode)) return { ok: false, reason: 'Alle Wellen geschafft' };
  const early = state.waveActive;
  if (early && state.spawnQueue.length) return { ok: false, reason: 'Gegner der laufenden Welle kommen noch' };
  // B-123: Risiko vor dem Start messen (danach zählt state.wave schon die neue Welle)
  const risk = early ? earlyStartRisk(state) : 0;
  if (early) {
    state.gold += waveBonus(state.wave);
    paySupply(state); // B-317: die laufende Welle gilt damit als beendet
    moduleOf(state.mapId)?.waveEnd?.(state, state.wave, MAP_API);
  }
  state.autoWaveIn = null; // B-121: ein Start (manuell oder automatisch) beendet den Countdown
  state.wave += 1;
  const wave = state.wave;
  if (state.wind) planWind(state, wave, early);
  if (!early) {
    state.waveActive = true;
    state.waveTime = 0;
    for (const g of state.graveyards || []) { g.timer = graveyardInterval(state); g.queue = []; } // B-210: Takt je Welle neu
    for (const m of state.graveMounds || []) Object.assign(m, { state: 'closed', by: null, openedAt: null }); // B-213: Hügel wieder zu
    // B-329a: nur Welle 1 im Einstieg ist leichter; der Faktor hängt an den Einträgen (Überspringen ändert die Welle nicht mehr)
    const easy = state.tutorial && wave === 1 ? { hpFactor: TUTORIAL.wave1Hp } : null;
    state.spawnQueue = startEntries(state, planLanes(state, waveList(state, wave), wave).map((e) => ({ ...e, wave, ...easy })), wave);
    return { ok: true, wave, bonus: 0 };
  }
  const offset = state.waveTime;
  const planned = planLanes(state, waveList(state, wave), wave).map((e) => ({ ...e, at: e.at + offset, wave }));
  const added = startEntries(state, planned, wave);
  // Stabil nach Zeit sortieren: spawnStep arbeitet die Liste von vorne ab
  state.spawnQueue = [...state.spawnQueue, ...added].sort((a, b) => a.at - b.at);
  const bonus = earlyStartBonus(wave, risk);
  state.gold += bonus;
  const pos = pointAt(state.path, TILE);
  state.effects.push({ kind: 'coin', x: pos.x, y: pos.y, text: `+${bonus}`, ttl: 0.8, max: 0.8 });
  return { ok: true, wave, bonus };
}

// Kartenmodul beim Wellenstart: darf die Spawn-Einträge ({ type, at, lane, wave, elite }) ändern
function startEntries(state, entries, wave) {
  const out = moduleOf(state.mapId)?.waveStart?.(state, wave, entries, MAP_API);
  return out ? [...out].sort((a, b) => a.at - b.at) : entries;
}

// ---------- Windkreis ----------
function setupWind(state, a, b, def) {
  const cut = (w) => w.findIndex(([c, r]) => c === def.split[0] && r === def.split[1]);
  const join = (first, second) => buildPath([...first.slice(0, cut(first) + 1), ...second.slice(cut(second) + 1)], TILE);
  state.paths = [state.path, join(b, a), join(a, b), buildPath(b, TILE)];
  state.entranceCount = 1; // ein Eingang: keine Aufteilung der Spawn-Liste
  const mid = (n) => (n + 0.5) * TILE;
  // clock = Spielzeit in Wellen (s), queue = geplante Drehungen auf dieser Uhr; forks = Wegstrecke (px) der beiden Gabeln, auf allen vier Wegen gleich (spiegelgleich)
  state.wind = { side: 0, turnedAt: null, clock: 0, queue: [], forks: def.forks.map(([c, r]) => distanceAt(state.path, mid(c), mid(r))) };
}

// Weg eines Gegners nach der Gabelregel: vor einer Gabel gilt der Wind, dahinter bleibt die gewählte Hälfte
function windLane(wind, e) {
  const [f1, f2] = wind.forks;
  const first = e.dist <= f1 ? wind.side : e.lane & 1;
  const second = e.dist <= f2 ? wind.side : e.lane >> 1;
  return first + 2 * second;
}

export function flipWind(state) {
  state.wind.side = 1 - state.wind.side;
  state.wind.turnedAt = state.time;
}

// Drehzeiten einer Welle: letzter Eintrag des Plans, der schon gilt
const windTimes = (wave) => WIND.plan.filter((p) => wave >= p.from).at(-1)?.at || [];

// Beim Wellenstart die Drehungen der Welle einplanen; beim Frühstart kommen sie zu den noch offenen dazu
function planWind(state, wave, early) {
  const wind = state.wind;
  if (!early) wind.queue = [];
  const times = windTimes(wave);
  if (times.includes(0)) flipWind(state);
  wind.queue = [...wind.queue, ...times.filter((t) => t > 0).map((t) => wind.clock + t)].sort((a, b) => a - b);
}

// Sekunden bis zum nächsten Dreh; 0 in der Pause vor einem Dreh beim Wellenstart, Infinity ohne geplanten Dreh
export function windLeft(state) {
  const wind = state.wind;
  if (!wind || state.status !== 'playing') return Infinity;
  if (!state.waveActive) return windTimes(state.wave + 1).includes(0) ? 0 : Infinity;
  return wind.queue.length ? wind.queue[0] - wind.clock : Infinity;
}

// Sagt Anemor den nächsten Dreh an?
export const windAnnounced = (state) => windLeft(state) <= WIND.warn;

function windStep(state, dt) {
  const wind = state.wind;
  if (!wind || !state.waveActive) return;
  wind.clock += dt;
  while (wind.queue.length && wind.queue[0] <= wind.clock) {
    wind.queue.shift();
    flipWind(state);
  }
}

// B-398: Index der Götterschale auf dieser Kachel, sonst -1
export function bowlAt(state, col, row) {
  if (!state.bowls) return -1;
  return MAPS[state.mapId].bowls.findIndex(({ tile: [c, r], size: [w, h] }) => col >= c && col < c + w && row >= r && row < r + h);
}

// B-398: volle Schale kippen: der Schwall läuft danach über ihren Steg (bowlStep)
export function pourBowl(state, index) {
  const bowl = state.bowls?.[index];
  if (!bowl) return { ok: false, reason: 'Hier ist keine Schale' };
  if (state.status !== 'playing') return { ok: false, reason: 'Spiel ist vorbei' };
  if (state.paused) return { ok: false, reason: 'Spiel ist pausiert' };
  if (bowl.charge < 1) return { ok: false, reason: 'Die Schale füllt sich noch' };
  bowl.charge = 0;
  bowl.pour = { t: 0, front: bowl.to, hit: new Set() };
  return { ok: true };
}

// B-398: Der Schwall läuft vom Zusammentreffen zurück zur Gabelung und erfasst jeden Gegner des Stegs einmal
// (Flieger nicht). Ohne Guss füllt sich die Schale, wie die Fähigkeiten nur während einer Welle.
// B-398: Der Schwall nimmt einen kleinen Anteil des vollen Lebens (Bosse anteilig), tötet aber nie
function splash(state, e) {
  if (e.shieldUntil > state.time) return;
  const dmg = e.maxHp * BOWL.damageShare * (isBoss(e) ? BOWL.bossFactor : 1);
  e.hp = Math.max(Math.min(e.hp, 1), e.hp - dmg);
  e.hurtAt = state.time;
  phaseCheck(state, e);
}

function bowlStep(state, dt) {
  for (const bowl of state.bowls || []) {
    const pour = bowl.pour;
    if (!pour) {
      if (state.waveActive) bowl.charge = Math.min(1, bowl.charge + dt / BOWL.recharge);
      continue;
    }
    pour.t += dt;
    pour.front = bowl.to - (bowl.to - bowl.from) * Math.min(1, pour.t / BOWL.duration);
    for (const e of state.enemies) {
      if ((e.lane || 0) !== bowl.lane || pour.hit.has(e.id) || isFlying(e)) continue;
      if (e.dist <= bowl.from || e.dist > bowl.to || e.dist < pour.front) continue;
      pour.hit.add(e.id);
      e.wash = BOWL.push * TILE * (isBoss(e) ? BOWL.bossFactor : 1);
      e.washFloor = bowl.from;
      splash(state, e);
    }
    if (pour.t >= BOWL.duration) bowl.pour = null;
  }
}

// B-399: gefallene Riegel, rein aus der Wellenzahl (die laufende Welle zählt noch nicht als geschafft)
export function riegelFallen(state) {
  const cleared = state.wave - (state.waveActive ? 1 : 0);
  return Math.max(0, Math.min(KNOCK.riegel, Math.floor(cleared / KNOCK.riegelEvery)));
}
// Reichweite (Kacheln) und Stolperdauer (s) steigen mit jedem gefallenen Riegel gleichmäßig
const knockScale = ([from, to], fallen) => from + ((to - from) * fallen) / KNOCK.riegel;
export const knockReach = (fallen) => knockScale(KNOCK.reach, fallen);
export const knockStun = (fallen) => knockScale(KNOCK.stun, fallen);

// Liegt der Punkt (Spiel-px, auch im Rand) auf dem Tor?
export function gateAt(state, x, y) {
  if (!state.knock) return false;
  const [x0, y0, x1, y1] = MAPS[state.mapId].knock.area;
  return x >= x0 * TILE && x < x1 * TILE && y >= y0 * TILE && y < y1 * TILE;
}

// Tor antippen: Orogas klopft, die Welle läuft danach vom Tor nach außen (knockStep)
export function knockGate(state) {
  const knock = state.knock;
  if (!knock) return { ok: false, reason: 'Hier ist kein Tor' };
  if (state.status !== 'playing') return { ok: false, reason: 'Spiel ist vorbei' };
  if (state.paused) return { ok: false, reason: 'Spiel ist pausiert' };
  if (knock.charge < 1) return { ok: false, reason: 'Orogas holt noch aus' };
  const fallen = riegelFallen(state);
  Object.assign(knock, { charge: 0, t: 0, at: state.time, reach: knockReach(fallen) * TILE, stun: knockStun(fallen), hit: new Set() });
  return { ok: true };
}

// Jeder Bodengegner, den die Welle erreicht, stolpert einmal (steht still, kein Schaden; Bosse kürzer, Flieger nicht)
function knockStep(state, dt) {
  const knock = state.knock;
  if (!knock) return;
  if (knock.t === null) {
    if (state.waveActive) knock.charge = Math.min(1, knock.charge + dt / KNOCK.recharge);
    return;
  }
  knock.t += dt;
  const front = knock.reach * Math.min(1, knock.t / KNOCK.travel);
  const [gx, gy] = MAPS[state.mapId].knock.at;
  for (const e of state.enemies) {
    if (knock.hit.has(e.id) || isFlying(e) || Math.hypot(e.x - gx * TILE, e.y - gy * TILE) > front) continue;
    knock.hit.add(e.id);
    e.stumbleAt = state.time;
    e.stumbleUntil = state.time + knock.stun * (isBoss(e) ? KNOCK.bossFactor : 1);
  }
  if (knock.t >= KNOCK.travel) knock.t = null;
}

// Steht der Gegner still? Eingefroren oder ins Stolpern geraten (B-399)
const isHeld = (state, e) => state.time < (e.frozenUntil || 0) || state.time < (e.stumbleUntil || 0);

// Weg eines neuen Gegners: feste Seite laut MAPS[mapId].lanes (B-099), sonst abwechselnd über alle Wege.
// Nur abwechselnde Typen zählen den Wechsel weiter, feste Typen stören die Reihenfolge nicht.
export function laneFor(state, type, count) {
  const fixed = MAPS[state.mapId]?.lanes?.[type];
  if (Number.isInteger(fixed) && fixed >= 0 && fixed < count) return fixed;
  const lane = (state.nextLane || 0) % count;
  state.nextLane = lane + 1;
  return lane;
}

// B-124: Spawn-Liste einer Welle für Karten mit mehreren Eingängen: jeder Eintrag bekommt seine Seite.
// Feste Typen (MAPS[mapId].lanes) bleiben auf ihrer Seite, die übrigen kommen in Schüben von LANE_ASYNC.burst
// (der erste Schub kommt auf der frühen Seite). Eine Seite startet LANE_ASYNC.offset Sekunden später, ebenfalls je Welle wechselnd.
// Mit nur einem Weg bleibt die Liste unverändert.
export function planLanes(state, list, wave) {
  const count = state.entranceCount ?? (state.paths || [state.path]).length; // B-210: nur Eingänge, keine Friedhof-Wege
  if (count < 2) return list;
  const fixedLanes = MAPS[state.mapId]?.lanes || {};
  const late = wave % count; // diese Seite startet später
  const alternate = !!MAPS[state.mapId]?.alternateLanes;
  if (MAPS[state.mapId]?.landings) return planLandings(state, list, wave, count);
  let n = 0;
  const out = list.map((e) => {
    const fixed = fixedLanes[e.type];
    let lane;
    if (Number.isInteger(fixed) && fixed >= 0 && fixed < count) lane = fixed;
    else if (alternate) return { ...e, lane: n++ % count }; // B-282: gemeinsamer Eingang, strikt abwechselnd, Zeit unverändert
    else lane = (Math.floor(n++ / LANE_ASYNC.burst) + late + 1) % count; // erster Schub auf der frühen Seite
    return { ...e, lane, at: e.at + (lane === late ? LANE_ASYNC.offset : 0) };
  });
  // Stabil nach Zeit sortieren: spawnStep arbeitet die Liste von vorne ab
  return out.sort((a, b) => a.at - b.at);
}

// B-298: Landungen der Küstenwache: die Schübe (LANE_ASYNC.burst Gegner) kommen paarweise, je Paar in zufälliger
// Reihenfolge auf beiden Stegen (so bleibt die Last ausgeglichen), dazu je Schub ein zufälliger Zeitversatz bis
// MAPS.<id>.landings.jitter Sekunden und der Versatz der späten Seite. Zufall nur aus laneSeed und Welle (reproduzierbar).
function planLandings(state, list, wave, count) {
  const rand = mulberry32(((state.laneSeed >>> 0) ^ Math.imul(wave, 0x9e3779b1)) >>> 0);
  const L = MAPS[state.mapId].landings;
  const bursts = [];
  for (let b = 0; b * LANE_ASYNC.burst < list.length; b += count) {
    const order = Array.from({ length: count }, (_, k) => k);
    for (let k = count - 1; k > 0; k--) { const j = Math.floor(rand() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; } // Fisher-Yates
    for (let k = 0; k < count; k++) bursts[b + k] = { lane: order[k], shift: rand() * L.jitter };
  }
  const out = list.map((e, i) => {
    const { lane, shift } = bursts[Math.floor(i / LANE_ASYNC.burst)];
    return { ...e, lane, at: e.at + shift };
  });
  return out.sort((a, b) => a.at - b.at);
}

export function spawnEnemy(state, type, wave = state.wave, lane = null, elite = null, hpFactor = 1) {
  const def = ENEMY_TYPES[type];
  // B-189: gestufter Leben-Faktor (Albtraum) nur auf die Gegner-Leben, nicht auf Lava- und Meteor-Schaden
  // Elite höchstens mal specialHpCap (Elite wie bei makeElite unten), Bosse voller Faktor
  const special = Boolean(elite && ELITE[elite]);
  const stage = wave;
  const hp = Math.round(def.hp * hpScale(Math.max(1, stage), state.modifiers?.hpGrowthLate) * nightmareHpFactor(stage, state.modifiers, special, type)
    * (state.modifiers?.enemyHp ?? 1) * mapTypeHp(state.mapId, type) * lightHpFactor(stage, type) * hpFactor); // B-282: Leben-Faktor der Karte; B-329a: Einstieg-Welle
  const paths = state.paths || [state.path];
  // B-124: vorgeplante Seite aus der Spawn-Liste, sonst Wechsel wie bisher (Windkreis: beide Hälften nach dem Wind)
  if (!(Number.isInteger(lane) && lane >= 0 && lane < paths.length)) {
    lane = state.wind ? state.wind.side * 3 : laneFor(state, type, state.entranceCount ?? paths.length);
  }
  const path = paths[lane];
  const pos = pointAt(path, 0);
  const enemy = {
    id: state.nextId++,
    type,
    hp,
    maxHp: hp,
    speed: def.speed * (state.modifiers?.enemySpeed ?? 1),
    reward: state.modifiers?.rewardFactor ? Math.max(1, Math.round(def.reward * state.modifiers.rewardFactor)) : def.reward, // B-182
    leak: def.leak,
    radius: def.radius,
    dist: 0,
    lane,
    wave, // B-120: eigene Welle (Lava und Meteor skalieren damit, auch nach Frühstart)
    len: path.length, // Länge des eigenen Wegs (für Restweg-Zielwahl)
    x: pos.x,
    y: pos.y,
    slowUntil: 0,
    slowFactor: 1,
    armor: def.armor || 0,
    healTick: 0,
    ward: 0, // B-126: Schild des Magiers (schluckt Schaden vor den HP)
  };
  if (def.summonInterval) enemy.summonAt = state.time + def.summonInterval; // B-127: nächste Beschwörung
  if (def.shellHits) enemy.shell = def.shellHits; // B-169: Schichten der Schale (Panzerkäfer)
  const trait = wave >= FORMATION.from ? MAPS[state.mapId]?.horde?.traits?.[type] : null; // B-393: Resistenzen der Karte
  if (trait?.frostproof) enemy.frostproof = true;
  if (trait?.blastResist) enemy.blastResist = trait.blastResist;
  if (def.stunInterval) enemy.wailAt = state.time + def.stunInterval; // B-214: nächster Lähm-Puls des Klagegeists
  if (def.petrifyInterval) enemy.petrifyAt = state.time + def.petrifyInterval; // Medusa: nächstes Versteinern
  if (elite && ELITE[elite]) makeElite(state, enemy, elite);
  // Schlichter Boss in PLAIN_BOSS_WAVES (Oger-König ohne zweite Phase, Heilung und Magier-Schild), alle Modi
  if (type === 'boss' && PLAIN_BOSS_WAVES.includes(wave)) enemy.plain = true;
  // Besetzung der Karte: Aussehen am Gegner (nur Anzeige)
  const shown = MAPS[state.mapId]?.looks?.[type];
  if (shown) enemy.look = shown;
  state.enemies.push(enemy);
  moduleOf(state.mapId)?.spawn?.(state, enemy, MAP_API);
  state.onEnemySpawn?.(shown ?? type);
  return enemy;
}

// B-179: Elite-Eigenschaft anwenden (enemy.elite = Eigenschaft, Flag fürs Abzeichen). Werte in ELITE (config.js).
// Elite-Werte je Modus: ELITE (Normalmodus) oder die Albtraum-Werte aus modifiers.elite
export function eliteTrait(state, trait) {
  return state.modifiers?.elite?.[trait] ?? ELITE[trait];
}
function makeElite(state, enemy, trait) {
  enemy.elite = trait;
  enemy.reward = Math.round(enemy.reward * ELITE.rewardFactor);
  if (trait === 'swift') enemy.speed *= ELITE.swift.speed;
  else if (trait === 'shield') enemy.ward = eliteTrait(state, 'shield').wardShare * enemy.maxHp;
}

// ---------- Update-Schleife ----------

// Pause umschalten (nur während des Spiels sinnvoll).
export function togglePause(state) {
  if (state.status === 'playing') state.paused = !state.paused;
  return state.paused;
}

// ---------- Fähigkeiten (B-038) ----------

// Restliche Abklingzeit in Sekunden Spielzeit (0 = bereit).
export function abilityCooldownLeft(state, id) {
  const a = state.abilities?.[id];
  return a ? Math.max(0, a.readyAt - state.time) : 0;
}

// B-182: Einsätze je Spiel (Albtraum: Reparatur seltener); undefined = unbegrenzt
export function abilityMaxUses(state, id) {
  const def = ABILITIES[id];
  return id === 'repair' ? (state.modifiers?.repairUses ?? def.maxUses) : def.maxUses;
}


export function useAbility(state, id, x, y) {
  const def = Object.hasOwn(ABILITIES, id) ? ABILITIES[id] : null;
  if (!def) return { ok: false, reason: 'Unbekannte Fähigkeit' };
  if (state.status !== 'playing') return { ok: false, reason: 'Spiel ist vorbei' };
  if (state.paused) return { ok: false, reason: 'Spiel ist pausiert' };
  const a = state.abilities[id];
  const maxUses = abilityMaxUses(state, id);
  if (maxUses !== undefined && a.uses >= maxUses) return { ok: false, reason: `${def.name} ist aufgebraucht` };
  if (state.time < a.readyAt) return { ok: false, reason: `${def.name} lädt noch (${Math.ceil(a.readyAt - state.time)} s)` };
  if (id === 'meteor') {
    if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || y < 0 || x > WIDTH || y > HEIGHT) return { ok: false, reason: 'Ziel liegt außerhalb des Spielfelds' };
    // B-112: Der Effekt bleibt eine 'explosion' mit meteor = true und lebt bis zum Ende des Kraters.
    // Der Schaden kommt erst beim Aufschlag (meteorImpactStep), nicht schon beim Klick.
    const r = def.radius * TILE;
    (state.meteors ??= []).push({ x, y, r, at: state.time + FX_STYLE.meteor.flight });
    const life = meteorLife();
    state.effects.push({ kind: 'explosion', meteor: true, x, y, r, ttl: life, max: life });
  } else if (id === 'freeze') {
    for (const e of state.enemies) {
      if (e.hidden) continue; // B-282: im Tunnel nicht treffbar
      if (inBoatWater(state, e)) continue; // B-298: Boote im Wasser nicht treffbar
      // B-170: Glutlinge spüren nur den Anteil chillFactor der Verlangsamung
      const factor = 1 - def.slow * (isSlowImmune(e) ? ENEMY_TYPES[e.type].chillFactor ?? 0 : 1);
      if (factor >= 1) continue; // B-393: kältefest
      const active = state.time < (e.slowUntil || 0);
      e.slowFactor = active ? Math.min(e.slowFactor, factor) : factor;
      e.slowUntil = Math.max(e.slowUntil || 0, state.time + def.duration);
    }
    state.effects.push({ kind: 'chill', ttl: 0.4, max: 0.4 });
  } else if (id === 'repair') {
    if (state.lives >= maxLives(state)) return { ok: false, reason: 'Leben sind bereits voll' };
    // B-183: fehlende Leben gelten als verloren, auch wenn sie nicht über einen Durchbruch gezählt wurden
    state.track ??= { towerTypes: [], sells: 0 };
    state.track.livesLost = Math.max(state.track.livesLost ?? 0, maxLives(state) - state.lives);
    state.lives = Math.min(maxLives(state), state.lives + def.heal);
  }
  a.uses += 1;
  a.readyAt = state.time + ABILITIES[id].cooldown;
  return { ok: true };
}

// Aufschlag am Ende des Anflugs: Schaden wächst mit der Welle und fällt zum Rand linear ab; Rüstung zählt nicht.
// Getroffen wird, wer in diesem Moment im Umkreis steht.
export function meteorImpactStep(state) {
  const due = state.meteors?.filter((m) => state.time >= m.at - 1e-9);
  if (!due?.length) return;
  state.meteors = state.meteors.filter((m) => !due.includes(m));
  for (const { x, y, r } of due) {
    for (const e of state.enemies) {
      if (e.hidden) continue; // B-282: im Tunnel nicht treffbar
      if (inBoatWater(state, e)) continue; // B-298: Boote im Wasser nicht treffbar
      const d = Math.hypot(e.x - x, e.y - y);
      if (d <= r) damage(state, e, { damage: meteorDamage((e.wave ?? state.wave), d / r, state.modifiers?.hpGrowthLate) }); // B-120: Welle des Gegners; B-186: Wachstum des Modus
    }
  }
  removeDead(state);
}

// Gesamtdauer des Meteor-Effekts in Sekunden Spielzeit: Anflug + Einschlag + Krater (B-112).
export function meteorLife() {
  const m = FX_STYLE.meteor;
  return m.flight + m.blast + m.crater;
}

// Simuliert dt*speed Sekunden in gleich großen Teilschritten von höchstens MAX_SUBSTEP.
export function stepGame(state, dt, speed = 1) {
  const total = dt * speed;
  if (!Number.isFinite(total) || !(total > 0)) return;
  const steps = Math.max(1, Math.ceil(total / MAX_SUBSTEP - 1e-9));
  const sub = total / steps;
  for (let i = 0; i < steps; i++) update(state, sub);
}

export function update(state, dt) {
  if (state.status !== 'playing' || state.paused) return;
  state.time += dt;
  netStep(state);

  abilityPauseStep(state, dt);
  autoWaveStep(state, dt);
  spawnStep(state, dt);
  graveyardStep(state, dt);
  digStep(state, dt);
  bowlStep(state, dt); // B-398
  knockStep(state, dt); // B-399
  windStep(state, dt);
  moduleOf(state.mapId)?.update?.(state, dt, MAP_API);
  moveEnemies(state, dt);
  if (state.status !== 'playing') return;
  sharkStep(state, dt); // B-289
  meteorImpactStep(state);
  lavaStep(state, dt);
  poisonStep(state, dt);
  healStep(state);
  regenStep(state, dt);
  hydraStep(state, dt);
  wardStep(state);
  summonStep(state);
  wailStep(state);
  petrifyStep(state);
  stageStep(state);
  curseStep(state, dt);
  groundsStep(state, dt);
  towersStep(state, dt);
  projectilesStep(state, dt);
  effectsStep(state, dt);
  waveEndCheck(state);
}

// B-394: Flüche mit eigenem Takt. Frost: reihum friert ein Turm ein (nutzt die Lähmung aus B-214, frosted nur für die
// Darstellung). Wiedergänger: Gefallene stehen nach delay Sekunden wieder auf.
function curseStep(state, dt) {
  const curse = CURSES[state.curse];
  if (!curse) return;
  if (curse.interval) {
    for (const t of state.towers) if (t.frosted && !(t.stunned > 0)) t.frosted = false;
    if (state.waveActive && state.towers.length) {
      state.frostIn = (state.frostIn ?? curse.interval) - dt;
      if (state.frostIn <= 1e-9) {
        state.frostIn += curse.interval;
        // Türme stehen in Baureihenfolge (ids steigen): der nächste nach dem zuletzt eingefrorenen, sonst der erste
        const t = state.towers.find((o) => o.id > (state.frostLast ?? 0)) ?? state.towers[0];
        state.frostLast = t.id;
        t.stunned = Math.max(t.stunned || 0, curse.duration);
        t.stunMax = Math.max(t.stunned, curse.duration);
        t.frosted = true;
      }
    }
  }
  if (!state.risers?.length) return;
  const due = state.risers.filter((r) => r.at <= state.time);
  if (!due.length) return;
  state.risers = state.risers.filter((r) => r.at > state.time);
  for (const r of due) riseAgain(state, r, curse.hpShare);
}

// Wiederkehr als frischer Gegner (ohne Gift, Frost, Schale, Schild, Elite) an der Todesstelle
function riseAgain(state, { e }, hpShare) {
  const s = spawnEnemy(state, e.type, e.wave, e.lane);
  s.maxHp = e.maxHp;
  s.hp = Math.max(1, Math.round(e.maxHp * hpShare));
  // Minotaurus steht ruhig wieder auf, Talos und Zerberus mit ganzer Ferse und allen Köpfen
  s.speed = e.speed / (e.charging ? ENEMY_TYPES[e.type].chargeFactor : e.boost || 1);
  s.dist = e.dist;
  s.x = e.x;
  s.y = e.y;
  if (s.shell) s.shell = 0;
  s.risen = true;
  s.summoned = true; // nicht aus der Spawn-Liste
  if (s.type === 'digger') s.dug = true;
  s.riseAt = state.time; // steigt aus dem Boden (nur Darstellung)
  s.riseIdx = 0;
  updateHidden(state, s);
}

// Zwischen den Wellen laden Fähigkeiten nicht weiter (sonst Auto-Start aus = Abklingzeit gratis abwarten).
function abilityPauseStep(state, dt) {
  if (state.waveActive || state.wave < 1) return;
  for (const a of Object.values(state.abilities || {})) {
    if (a.readyAt > state.time - dt) a.readyAt += dt;
  }
}

// B-121: Countdown nach Wellenende; bei 0 startet die nächste Welle. Läuft in Spielzeit (Pause hält an, Tempo gilt).
function autoWaveStep(state, dt) {
  if (state.autoWaveIn === null || state.talking) return; // B-329b: Countdown steht, solange Alva erklärt
  state.autoWaveIn -= dt;
  if (state.autoWaveIn <= 1e-9) startWave(state);
}

function spawnStep(state, dt) {
  if (!state.waveActive) return;
  state.waveTime += dt;
  while (state.spawnQueue.length && state.spawnQueue[0].at <= state.waveTime) {
    const next = state.spawnQueue.shift();
    spawnEnemy(state, next.type, next.wave ?? state.wave, next.lane ?? null, next.elite ?? null, next.hpFactor ?? 1); // HP-Skalierung der eigenen Welle, B-124: geplante Seite, B-179: Elite
  }
}

// Takt der Skelett-Trupps: im Albtraum häufiger als in Normal
export function graveyardInterval(state) {
  return state.mode === 'nightmare' && NIGHTMARE.active ? GRAVEYARD.intervalNightmare : GRAVEYARD.interval;
}

// B-210: Friedhöfe schicken während der Welle (ab GRAVEYARD.fromWave, solange Wellengegner ausstehen oder leben) Skelett-Trupps.
// Trupp-Gegner erkennt man an ihrer Lane (>= entranceCount); sind nur noch sie übrig, kommen keine neuen Trupps.
// Begonnene Trupps laufen zu Ende.
export function graveyardStep(state, dt) {
  if (!state.graveyards || !state.graveyards.length) return;
  const waveEnemiesLeft = state.spawnQueue.length > 0
    || state.enemies.some((e) => (e.lane ?? 0) < state.entranceCount);
  state.graveyards.forEach((g, index) => {
    if (state.waveActive && state.wave >= GRAVEYARD.fromWave && waveEnemiesLeft) {
      g.timer -= dt;
      if (g.timer <= 1e-9) {
        for (let i = 0; i < GRAVEYARD.size; i++) g.queue.push(i * GRAVEYARD.spacing);
        g.timer += graveyardInterval(state);
        // B-212: Friedhof leuchtet auf, wenn ein Trupp kommt (nur Optik)
        if (g.area) {
          const [x0, y0, x1, y1] = g.area, life = FX_STYLE.graveyardGlow.life;
          state.effects.push({ kind: 'graveyardGlow', index, x: (x0 + x1) / 2, y: (y0 + y1) / 2, area: g.area, ttl: life, max: life });
        }
      }
    }
    if (!g.queue.length) return;
    g.queue = g.queue.map((t) => t - dt);
    while (g.queue.length && g.queue[0] <= 1e-9) {
      g.queue.shift();
      const s = spawnEnemy(state, GRAVEYARD.type, state.wave, g.lane);
      s.speed = GRAVEYARD.speed * (state.modifiers?.enemySpeed ?? 1); // B-247: Trupp-Skelette langsamer
      s.riseAt = state.time; // B-247: steigt aus dem Boden (nur Darstellung)
      s.riseIdx = 0;
    }
  });
}

// B-213: Totengräber graben (Zeit läuft nicht, solange eingefroren). Fertig: digCount Gegner steigen am Hügel auf
// (riseAt/riseIdx nur für die Darstellung), der Hügel ist offen. Stirbt der Gräber vorher, bleibt der Hügel zu ('stuck').
export function digStep(state, dt) {
  const mounds = state.graveMounds;
  if (!mounds || !mounds.length) return;
  for (const m of mounds) {
    if (m.state === 'digging' && !state.enemies.some((e) => e.id === m.by && e.hp > 0)) m.state = 'stuck';
  }
  const n = state.enemies.length; // neu ausgegrabene Gegner nicht im selben Durchlauf
  for (let i = 0; i < n; i++) {
    const e = state.enemies[i];
    if (e.digT == null || e.hp <= 0 || isHeld(state, e)) continue;
    const def = ENEMY_TYPES[e.type];
    e.digT += dt;
    if (e.digT < def.digTime - 1e-9) continue;
    const m = mounds[e.digMound];
    e.digT = null;
    e.dug = true;
    m.state = 'open';
    m.openedAt = state.time;
    const path = enemyPath(state, e);
    const base = m.dist[e.lane || 0] ?? e.dist; // am Hügel, auch wenn ein Rückstoß den Gräber verschoben hat
    for (let k = 0; k < def.digCount; k++) {
      const s = spawnEnemy(state, def.digType, e.wave ?? state.wave, e.lane);
      s.summoned = true; // ausgegraben, nicht aus der Spawn-Liste
      if (def.digSpeed) s.speed = def.digSpeed * (state.modifiers?.enemySpeed ?? 1); // B-247: langsamer
      s.dist = Math.max(0, base - k * def.digSpacing * TILE);
      const p = pointAt(path, s.dist);
      s.x = p.x;
      s.y = p.y;
      s.riseAt = state.time;
      s.riseIdx = k;
    }
  }
}

// B-213: Erreicht ein Totengräber (noch nicht gegraben) einen zugeschütteten Hügel auf seinem Weg, hält er dort an
function digArrive(state, e, from) {
  const mounds = state.graveMounds;
  if (e.dug || e.digT != null || !mounds || !mounds.length || !ENEMY_TYPES[e.type]?.digTime) return;
  const path = enemyPath(state, e);
  const lane = e.lane || 0;
  let best = -1, bestD = Infinity;
  mounds.forEach((m, i) => {
    if (m.state !== 'closed') return;
    if (!(lane in m.dist)) m.dist[lane] = distanceAt(path, m.x, m.y);
    const d = m.dist[lane];
    if (d != null && d >= from - 1e-9 && d <= e.dist + 1e-9 && d < bestD) { best = i; bestD = d; }
  });
  if (best < 0) return;
  const m = mounds[best];
  m.state = 'digging';
  m.by = e.id;
  e.digT = 0;
  e.digMound = best;
  e.digSide = m.side;
  e.dist = bestD;
  const p = pointAt(path, bestD);
  e.x = p.x;
  e.y = p.y;
}

function moveEnemies(state, dt) {
  const mod = moduleOf(state.mapId);
  for (const e of state.enemies) {
    if (state.wind) e.lane = windLane(state.wind, e); // vor dem Schritt: an der Gabel zählt der Wind von jetzt
    if (e.wash > 0) { // B-398: vom Schwall zurückgetragen (auch eingefroren), nie hinter die Gabelung
      const step = Math.min(e.wash, BOWL.carrySpeed * TILE * dt);
      e.wash -= step;
      e.dist = Math.max(e.washFloor, e.dist - step);
      Object.assign(e, pointAt(enemyPath(state, e), e.dist));
      continue;
    }
    if (isHeld(state, e)) continue; // eingefroren oder stolpernd: keine Bewegung
    if (e.digT != null) continue; // B-213: gräbt, steht still
    if (e.netted && isEmber(e)) continue; // B-257: Glutling im Fangnetz steht still
    const slowed = state.time < e.slowUntil ? e.slowFactor : 1;
    const from = e.dist;
    e.dist += e.speed * TILE * slowed * (mod?.speed?.(state, e, MAP_API) ?? 1) * dt;
    const p = pointAt(enemyPath(state, e), e.dist);
    e.x = p.x;
    e.y = p.y;
    updateHidden(state, e);
    digArrive(state, e, from);
    mod?.moved?.(state, e, from, MAP_API);
  }
  const done = (e) => e.dist >= enemyPath(state, e).length;
  const leaked = state.enemies.filter(done);
  if (!leaked.length) return;
  state.enemies = state.enemies.filter((e) => !done(e));
  for (const e of leaked) state.lives -= e.leak;
  // B-183: verlorene Leben mitzählen (Silber/Gold verlangen „ohne Lebensverlust“, auch wenn die Reparatur sie zurückholt)
  state.track ??= { towerTypes: [], sells: 0 };
  state.track.livesLost = (state.track.livesLost ?? 0) + leaked.reduce((sum, e) => sum + e.leak, 0);
  if (leaked.some(isBoss)) state.track.bossLeaked = true; // B-329: Alva nennt den Boss am Spielende
  if (state.lives <= 0) {
    state.lives = 0;
    state.status = 'lost';
  }
}

// B-030: Lava-Schaden. Gegner auf einer Wegkachel direkt neben Lava verlieren LAVA.dps * hpScale(Welle) pro Sekunde
// (Rate mal dt, also unabhängig vom Zeitschritt), auch der Boss. Wie Kanonen-Splash ignoriert die Lava die Rüstung
// (kein Direkttreffer). Wer daran stirbt, bringt die normale Belohnung.
function lavaStep(state, dt) {
  if (!state.hotPath || !state.hotPath.size || !state.enemies.length) return;
  let hit = false;
  for (const e of state.enemies) {
    if (isFlying(e)) continue; // Fledermäuse fliegen über die Lava und nehmen keinen Schaden
    const col = Math.floor(e.x / TILE);
    const row = Math.floor(e.y / TILE);
    if (!state.hotPath.has(`${col},${row}`)) continue;
    // B-120: skaliert mit der Welle des Gegners (Rückfall: aktuelle Welle)
    damage(state, e, { damage: LAVA.dps * hpScale(Math.max(1, (e.wave ?? state.wave)), state.modifiers?.hpGrowthLate) * dt, lava: true }); // B-169: kein Treffer auf die Schale; B-186: Wachstum des Modus
    hit = true;
  }
  if (hit) removeDead(state);
}

// B-257: Gift der Pfeile. Schaden poisonDps * poisonStacks pro Sekunde bis poisonUntil, auch außerhalb der
// Turmreichweite. Gezählt wird nur der Teil des Schritts vor poisonUntil (Summe unabhängig vom Zeitschritt).
// Wie Brand (dot): knackt keine Schale, ignoriert Rüstung, der Schild schluckt ihn. Danach fallen die Dosen auf 0.
// Wer am Gift stirbt, bringt die normale Belohnung (wie Lava).
export function poisonStep(state, dt) {
  let hit = false;
  for (const e of state.enemies) {
    if (!(e.poisonStacks > 0)) continue;
    const span = Math.min(state.time, e.poisonUntil) - (state.time - dt);
    if (span > 0 && e.hp > 0) {
      // B-362 Giftmeister: Prozent-Gift = Anteil der max. HP je Sekunde und Dosis (Boss nur bossPctFactor, Deckel je Sekunde maxTickShare, Boss bossMaxTickShare)
      let perSec = (e.poisonDps || 0) * e.poisonStacks;
      if (e.poisonPct) perSec += Math.min(e.maxHp * e.poisonPct * e.poisonStacks * (isBoss(e) ? e.poisonBossFactor : 1), e.maxHp * (isBoss(e) ? e.poisonBossMaxShare ?? e.poisonMaxShare : e.poisonMaxShare));
      damage(state, e, { damage: perSec * span, dot: true });
      hit = true;
      // B-362: Wer am Gift stirbt, gibt einen Teil der Dosen an Gegner im Umkreis weiter (Giftmeister)
      if (e.hp <= 0 && e.poisonSpread) spreadPoison(state, e);
    }
    if (state.time >= e.poisonUntil) e.poisonStacks = 0;
  }
  if (hit) removeDead(state);
}
function spreadPoison(state, from) {
  const give = Math.ceil(from.poisonStacks * from.poisonSpreadShare);
  if (give <= 0) return;
  for (const e of state.enemies) {
    if (e === from || e.hp <= 0 || e.shell > 0 || e.hidden || isDodger(e)) continue;
    if (Math.hypot(e.x - from.x, e.y - from.y) > from.poisonSpread) continue;
    const active = isPoisoned(state, e) && e.poisonStacks > 0;
    e.poisonStacks = Math.min(from.poisonCap, Math.max(active ? e.poisonStacks : 0, give));
    e.poisonDps = Math.max(active ? e.poisonDps || 0 : 0, from.poisonDps || 0);
    e.poisonPct = Math.max(active ? e.poisonPct || 0 : 0, from.poisonPct || 0);
    e.poisonBossFactor = from.poisonBossFactor; e.poisonMaxShare = from.poisonMaxShare; e.poisonBossMaxShare = from.poisonBossMaxShare;
    e.poisonSpread = from.poisonSpread; e.poisonSpreadShare = from.poisonSpreadShare; e.poisonCap = from.poisonCap;
    e.poisonUntil = Math.max(active ? e.poisonUntil : 0, from.poisonUntil);
  }
}
const isPoisoned = (state, e) => state.time < (e.poisonUntil || 0);

// B-257: Fangnetz. e.netted gilt bis netUntil; ein Flieger im Netz zählt so lange nicht als fliegend.
function netStep(state) {
  for (const e of state.enemies) if (e.netted) e.netted = state.time < (e.netUntil || 0);
}

// Heilimpuls: Nur alle healInterval Sekunden (state.time), nicht jedes Frame.
// Jeder lebende Healer heilt alle verletzten Gegner im Umkreis healRadius (Kacheln),
// aber nie sich selbst und nie über maxHp. Pro Impuls und Ziel gibt es höchstens EINE
// Heilung (healTick-Marke), auch wenn mehrere Healer in Reichweite sind: jeder Heiler zählt voll (Mensch 25.12.).
// Die Radiusprüfung ist O(n²) pro Impuls, läuft aber ohne Allokationen.
function healStep(state) {
  if (state.time < state.healAt) return;
  const interval = ENEMY_TYPES.healer.healInterval;
  state.healAt += interval;
  if (state.healAt <= state.time) state.healAt = state.time + interval; // nach großem dt nicht aufholen
  const tick = ++state.healTick;
  const list = state.enemies;
  for (const h of list) {
    const def = ENEMY_TYPES[h.type];
    if (!def || !def.healRadius || h.hp <= 0) continue;
    const reach = def.healRadius * TILE;
    for (const e of list) {
      if (e === h || e.plain || e.hp <= 0 || e.hp >= e.maxHp) continue;
      if (Math.hypot(e.x - h.x, e.y - h.y) > reach) continue;
      let amount = e.maxHp * def.healPerSec * def.healInterval;
      if (isPoisoned(state, e)) { // Gift bremst die Heilung (Ereignis höchstens einmal je Gegner und Impuls)
        amount *= POISON_HEAL_FACTOR;
        if (e.healTick !== tick) state.effects.push({ kind: 'healBlocked', x: e.x, y: e.y, enemyId: e.id, ttl: 0.6, max: 0.6 });
        e.healTick = tick;
      }
      e.hp = Math.min(e.maxHp, e.hp + amount);
    }
  }
}

// B-179: Selbstheilung der Elite-Gegner mit regen: healPerSec * maxHp pro Sekunde (Rate mal dt), nie über maxHp.
// Heilpause: erst pauseAfterHit Sekunden nach dem letzten HP-Schaden (enemy.hurtAt); 0 = immer.
function regenStep(state, dt) {
  const { healPerSec, pauseAfterHit = 0 } = eliteTrait(state, 'regen');
  const rate = healPerSec * dt;
  for (const e of state.enemies) {
    if (e.elite !== 'regen' || e.hp <= 0 || e.hp >= e.maxHp) continue;
    if (isPoisoned(state, e)) { // B-257: vergiftet, Selbstheilung setzt aus (Ereignis höchstens 1x pro Sekunde)
      if (!(state.time - (e.healBlockedAt ?? -Infinity) < 1)) {
        e.healBlockedAt = state.time;
        state.effects.push({ kind: 'healBlocked', x: e.x, y: e.y, enemyId: e.id, ttl: 0.6, max: 0.6 });
      }
      continue;
    }
    if (pauseAfterHit > 0 && state.time - (e.hurtAt ?? -Infinity) < pauseAfterHit) continue;
    e.hp = Math.min(e.maxHp, e.hp + e.maxHp * rate);
  }
}

// B-127: Beschwörung. Jeder lebende Beschwörer (summonInterval) ruft alle summonInterval Sekunden Spielzeit
// summonCount Gegner vom Typ summonType auf seinem eigenen Weg summonBehind Kacheln hinter sich herbei (nie vor
// den Wegstart), damit Türme zuerst den Beschwörer treffen. Sie bekommen die HP-Skalierung der Welle des Beschwörers und zählen fürs Wellenende.
function summonStep(state) {
  const list = state.enemies;
  const n = list.length; // neu beschworene Gegner beschwören in diesem Schritt nicht
  for (let i = 0; i < n; i++) {
    const s = list[i];
    if (!(s.summonAt <= state.time) || s.hp <= 0) continue;
    const def = ENEMY_TYPES[s.type];
    const phase = s.phase === 2 ? bossPhase2(state, s) : def; // B-180: zweite Phase beschwört schneller und mehr
    s.summonAt += phase.summonInterval;
    if (s.summonAt <= state.time) s.summonAt = state.time + phase.summonInterval; // nach großem dt nicht aufholen
    const path = enemyPath(state, s);
    for (let k = 0; k < phase.summonCount; k++) {
      const m = spawnEnemy(state, def.summonType, s.wave ?? state.wave, s.lane);
      m.summoned = true; // beschworen, nicht aus der Spawn-Liste
      m.dist = Math.max(0, s.dist - (def.summonBehind + k * def.summonSpacing) * TILE);
      const p = pointAt(path, m.dist);
      m.x = p.x;
      m.y = p.y;
      updateHidden(state, m); // B-282
      state.effects.push({ kind: 'summon', x: p.x, y: p.y, ttl: FX_STYLE.summon.life, max: FX_STYLE.summon.life, p2: s.phase === 2 }); // p2: nur Optik (Farbe)
    }
    // Albtraum (NIGHTMARE.bossBuff): zusätzlich Fledermäuse, etwas weiter hinten als die Skelette
    const buff = state.modifiers?.bossBuff;
    const noBats = MAPS[state.mapId]?.excludeEnemies?.includes('bat'); // B-215
    const bats = s.type === 'necro' && buff && !noBats ? (s.phase === 2 ? buff.necroBatsP2 : buff.necroBats) || 0 : 0;
    for (let k = 0; k < bats; k++) {
      const m = spawnEnemy(state, 'bat', s.wave ?? state.wave, s.lane);
      m.summoned = true;
      m.dist = Math.max(0, s.dist - (def.summonBehind + (phase.summonCount + k) * def.summonSpacing) * TILE);
      const p = pointAt(path, m.dist);
      m.x = p.x;
      m.y = p.y;
      updateHidden(state, m); // B-282
      state.effects.push({ kind: 'summon', x: p.x, y: p.y, ttl: FX_STYLE.summon.life, max: FX_STYLE.summon.life, p2: s.phase === 2 });
    }
  }
}

// B-214: Lähm-Puls. Jeder lebende Klagegeist (stunInterval) lähmt alle stunInterval Sekunden Spielzeit (läuft auch,
// wenn er eingefroren ist) alle Türme im Umkreis stunRadius (Kacheln) für stunDuration Sekunden: tower.stunned =
// Restzeit (kein Stapeln, höchstens die volle Dauer), tower.stunMax = volle Dauer (für die Anzeige).
function wailStep(state) {
  for (const e of state.enemies) {
    if (!(e.wailAt <= state.time) || e.hp <= 0) continue;
    const def = ENEMY_TYPES[e.type];
    e.wailAt += def.stunInterval;
    if (e.wailAt <= state.time) e.wailAt = state.time + def.stunInterval; // nach großem dt nicht aufholen
    const reach = def.stunRadius * TILE;
    for (const t of state.towers) {
      if (Math.hypot(t.x - e.x, t.y - e.y) > reach) continue;
      t.stunned = Math.max(t.stunned || 0, def.stunDuration);
      t.stunMax = def.stunDuration;
    }
    // nur Optik: Schallringe (Lebensdauer aus ENEMY_STYLE.wail)
    const W = ENEMY_STYLE.wail, life = W.ringLife + (W.rings - 1) * W.ringGap;
    state.effects.push({ kind: 'wailPulse', enemyId: e.id, x: e.x, y: e.y, r: reach, ttl: life, max: life });
  }
}

// Medusa: alle petrifyInterval Sekunden Spielzeit (Phase 2 schneller) versteinert sie die petrifyCount nächsten noch
// nicht versteinerten Türme im Umkreis petrifyRadius (Kacheln) für petrifyDuration Sekunden (nutzt die Lähmung aus
// B-214, petrified nur für die Darstellung). Ohne Turm in Reichweite läuft der Takt weiter.
function petrifyStep(state) {
  for (const e of state.enemies) {
    if (!(e.petrifyAt <= state.time) || e.hp <= 0) continue;
    const def = ENEMY_TYPES[e.type];
    const { petrifyInterval } = e.phase === 2 ? bossPhase2(state, e) : def;
    e.petrifyAt += petrifyInterval;
    if (e.petrifyAt <= state.time) e.petrifyAt = state.time + petrifyInterval; // nach großem dt nicht aufholen
    const dist = (t) => Math.hypot(t.x - e.x, t.y - e.y);
    const targets = state.towers.filter((t) => !t.petrified && dist(t) <= def.petrifyRadius * TILE)
      .sort((a, b) => dist(a) - dist(b)).slice(0, def.petrifyCount);
    const life = FX_STYLE.petrify.life;
    for (const target of targets) {
      target.stunned = Math.max(target.stunned || 0, def.petrifyDuration);
      target.stunMax = target.stunned;
      target.petrified = true;
      target.petrifiedAt = e.castAt = state.time; // nur Optik (Einblenden, Wirk-Bild)
      state.effects.push({ kind: 'petrify', towerId: target.id, enemyId: e.id, x: target.x, y: target.y, fromX: e.x, fromY: e.y, ttl: life, max: life });
    }
  }
}

// B-126: Schildzauber. Alle wardInterval Sekunden (state.time) schützt jeder lebende Magier alle ANDEREN lebenden
// Gegner im Umkreis wardRadius (Kacheln): ward = max(ward, wardShare * maxHp des Ziels), also kein Stapeln.
function wardStep(state) {
  if (state.wardAt === undefined || state.time < state.wardAt) return;
  const interval = ENEMY_TYPES.mage.wardInterval;
  state.wardAt += interval;
  if (state.wardAt <= state.time) state.wardAt = state.time + interval; // nach großem dt nicht aufholen
  const list = state.enemies;
  for (const m of list) {
    const def = ENEMY_TYPES[m.type];
    if (!def || !def.wardRadius || m.hp <= 0) continue;
    const reach = def.wardRadius * TILE;
    const targets = []; // nur fürs Bild: wer den Zauber bekommt
    for (const e of list) {
      if (e === m || e.plain || e.hp <= 0) continue;
      if (Math.hypot(e.x - m.x, e.y - m.y) > reach) continue;
      e.ward = Math.max(e.ward || 0, def.wardShare * e.maxHp);
      targets.push({ id: e.id, x: e.x, y: e.y });
    }
    if (targets.length) {
      const { life } = ENEMY_STYLE.mage.cast;
      state.effects.push({ kind: 'wardCast', enemyId: m.id, x: m.x, y: m.y, r: reach, targets, ttl: life, max: life });
    }
  }
}

// B-167: Flieger (ENEMY_TYPES[type].flying) und Türme, die sie treffen (TOWER_TYPES[type].hitsAir).
// Ein Turm ohne bekannten Typ trifft Flieger (z. B. Testobjekte nur mit x/y).
// B-257: ein Flieger im Fangnetz (e.netted) gilt als Bodengegner.
function isFlying(e) {
  return ENEMY_TYPES[e?.type]?.flying === true && !e.netted;
}
function hitsAir(tower) {
  return TOWER_TYPES[tower?.type]?.hitsAir !== false;
}

// Reine Zielauswahl: wählt aus den Gegnern in Reichweite nach Zielregel (Gleichstand: erster in Listenreihenfolge).
// Türme ohne hitsAir überspringen Flieger (B-167).
export function pickTarget(enemies, tower, range, mode = 'first') {
  const air = hitsAir(tower);
  let best = null;
  let bestScore = -Infinity;
  for (const e of enemies) {
    if (e.hp <= 0 || e.hidden) continue; // B-282: im Tunnel unsichtbar
    if (!air && isFlying(e)) continue;
    const d = Math.hypot(e.x - tower.x, e.y - tower.y);
    if (d > range) continue;
    let score;
    const rest = (e.len || 0) - e.dist; // Restweg auf dem eigenen Weg
    if (mode === 'last') score = rest;
    else if (mode === 'strong') score = e.hp;
    else if (mode === 'close') score = -d;
    else score = -rest; // "Erster": geringster Restweg
    if (score > bestScore) { best = e; bestScore = score; }
  }
  return best;
}

// Reine Kettenauswahl: Liste [first, Sprung 1, ...]. Jeder Sprung geht zum nächsten noch nicht
// getroffenen, lebenden Gegner im Umkreis chainRange (Pixel) des vorigen Treffers; höchstens chainCount Sprünge.
export function chainTargets(enemies, first, chainCount, chainRange) {
  const chain = [first];
  for (let i = 0; i < chainCount; i++) {
    const from = chain[chain.length - 1];
    let best = null;
    let bestD = Infinity;
    for (const e of enemies) {
      if (e.hp <= 0 || e.hidden || chain.includes(e)) continue; // B-282: nicht in den Tunnel springen
      const d = Math.hypot(e.x - from.x, e.y - from.y);
      if (d <= chainRange && d < bestD) { best = e; bestD = d; }
    }
    if (!best) break;
    chain.push(best);
  }
  return chain;
}

// B-334: Wegkacheln ("col,row"-Schlüssel) in Reichweite eines Turms auf (col,row). Gleiche Abstandsregel wie die Zielwahl
// (Kachelmitten, Abstand <= range * TILE). Quelle ist state.blocked ohne die Friedhoffläche (area): der Friedhof ist
// kein Laufweg und zählt nicht als "Wegfeld". Tunnelkacheln stehen nicht in blocked. Rein, ohne DOM.
export function coveredPathTiles(state, col, row, rangeTiles) {
  const out = [];
  const cx = (col + 0.5) * TILE;
  const cy = (row + 0.5) * TILE;
  for (const key of state.blocked) {
    const [c, r] = key.split(',').map(Number);
    const x = (c + 0.5) * TILE;
    const y = (r + 0.5) * TILE;
    if (Math.hypot(x - cx, y - cy) > rangeTiles * TILE) continue;
    if ((state.graveyards || []).some((g) => g.area && x > g.area[0] && x < g.area[2] && y > g.area[1] && y < g.area[3])) continue;
    out.push(key);
  }
  return out;
}

// B-175 Gewitter: Gegner in Reichweite (Pixel) mit den meisten Nachbarn im Umkreis radius (Pixel, sich selbst mitgezählt);
// seine Position ist das Zentrum des Einschlags. Gleichstand: erster in Listenreihenfolge. Ohne Gegner null. Rein.
export function densestCluster(enemies, tower, range, radius) {
  const inRange = enemies.filter((e) => e.hp > 0 && !e.hidden && Math.hypot(e.x - tower.x, e.y - tower.y) <= range); // B-282
  let best = null;
  let bestCount = 0;
  for (const e of inRange) {
    const count = inRange.filter((o) => Math.hypot(o.x - e.x, o.y - e.y) <= radius).length;
    if (count > bestCount) { best = e; bestCount = count; }
  }
  return best ? { x: best.x, y: best.y } : null;
}

// B-258 Gewitter-Ziel: wie densestCluster, aber jeder geschützte Gegner (Schild ward > 0, Schale shell > 0) oder
// Zauberer (Magier, Nekromantin) im Umkreis zählt protectWeight zusätzlich. Gleichstand: erster. Ohne Gegner null. Rein.
const isCaster = (e) => e.type === 'mage' || CASTER_BOSSES.includes(e.type);
export function stormCenter(enemies, tower, range, radius, protectWeight = 0) {
  const inRange = enemies.filter((e) => e.hp > 0 && !e.hidden && Math.hypot(e.x - tower.x, e.y - tower.y) <= range); // B-282
  let best = null;
  let bestScore = 0;
  for (const e of inRange) {
    let score = 0;
    for (const o of inRange) {
      if (Math.hypot(o.x - e.x, o.y - e.y) > radius) continue;
      score += 1 + (o.ward > 0 || o.shell > 0 || isCaster(o) ? protectWeight : 0);
    }
    if (score > bestScore) { best = e; bestScore = score; }
  }
  return best ? { x: best.x, y: best.y } : null;
}

// B-298: Gegner im Wasser (Boote der Küstenwache): Kachel liegt in state.sea oder links/oberhalb des Felds (offenes Meer)
export function inBoatWater(state, e) {
  if (!state.boatWater) return false;
  const c = Math.floor(e.x / TILE), r = Math.floor(e.y / TILE);
  return c < 0 || r < 0 || state.sea.has(`${c},${r}`);
}

// B-298: Gegner, die dieser Turm als Ziel wählen darf: Türme ohne hitsWater (nur die Kanone hat es) ignorieren Boote im Wasser
function targetable(state, tower) {
  if (!state.boatWater || TOWER_TYPES[tower.type]?.hitsWater) return state.enemies;
  return state.enemies.filter((e) => !inBoatWater(state, e));
}

function findTarget(state, tower, range) {
  return pickTarget(targetable(state, tower), tower, range, tower.targetMode);
}

function towersStep(state, dt) {
  for (const tower of state.towers) {
    const master = masterOf(tower);
    // B-214: gelähmt (Klagegeist): kein Schuss, kein Gewitter, kein Drehen; die Abklingzeit läuft bis 0 weiter
    if (tower.stunned > 0) {
      tower.stunned = Math.max(0, tower.stunned - dt);
      if (!tower.stunned) tower.petrified = false;
      tower.cooldown = Math.max(0, tower.cooldown - dt);
      continue;
    }
    if (master?.stormEvery) stormStep(state, tower, master);
    const wasCooling = tower.cooldown > 0; // war bereit (0) seit vorher: kein Rest mitzunehmen
    tower.cooldown -= dt;
    if (tower.cooldown > 0) continue;
    const stats = towerStats(tower, state.modifiers);
    const target = findTarget(state, tower, stats.range * TILE);
    if (!target) {
      tower.cooldown = 0;
      continue;
    }
    tower.angle = Math.atan2(target.y - tower.y, target.x - tower.x);
    tower.aimId = target.id; // B-174: Zielstrahl des Falkenauges (nur Darstellung)
    // Abklingzeit lief in diesem Teilschritt ab: Rest mitnehmen (kein Rundungsverlust), höchstens ein Teilschritt,
    // also nie Schüsse nachholen. Ein schon bereiter Turm (Abklingzeit 0) startet mit der vollen Abklingzeit.
    tower.cooldown = (wasCooling ? Math.max(tower.cooldown, -dt) : 0) + stats.rate;
    if (stats.chainCount) {
      lightningStrike(state, tower, stats, target);
      moduleOf(state.mapId)?.fired?.(state, tower, stats, target, MAP_API);
      continue;
    }
    shoot(state, tower, stats, target, 1);
    // B-175 Mehrfachschuss: weitere, verschiedene Ziele nach derselben Zielregel, mit geringerem Schaden
    if (master?.multiTargets) {
      const taken = [target];
      for (let i = 1; i < master.multiTargets; i++) {
        const extra = pickTarget(targetable(state, tower).filter((e) => !taken.includes(e)), tower, stats.range * TILE, tower.targetMode);
        if (!extra) break;
        taken.push(extra);
        shoot(state, tower, stats, extra, master.extraDamage);
      }
    }
    if (master?.net) netShot(state, tower, stats, master.net);
    moduleOf(state.mapId)?.fired?.(state, tower, stats, target, MAP_API);
  }
}

// B-257: Ziele fürs Fangnetz: Flieger, Irrlicht, Glutling oder Boss, nicht schon im Netz. Normale Gegner nie.
function isNetTarget(state, e) {
  if (state.time < (e.netUntil || 0)) return false;
  return isFlying(e) || isDodger(e) || isEmber(e) || isBoss(e);
}

// B-257 Fangnetz: jede Salve lädt (bis every); ist es geladen und ein Netz-Ziel in Reichweite, fliegt zusätzlich
// zur Salve ein Netz (kein Schaden, kein Gift, kein Ausweichen) auf das nach der Zielregel beste Netz-Ziel.
function netShot(state, tower, stats, net) {
  tower.netCharge = Math.min(net.every, (tower.netCharge || 0) + 1);
  if (tower.netCharge < net.every) return;
  const target = pickTarget(targetable(state, tower).filter((e) => isNetTarget(state, e)), tower, stats.range * TILE, tower.targetMode);
  if (!target) return; // ohne Netz-Ziel bleibt das Netz geladen
  tower.netCharge = 0;
  state.projectiles.push({
    id: state.nextId++,
    towerType: tower.type,
    x: tower.x,
    y: tower.y,
    targetId: target.id,
    tx: target.x,
    ty: target.y,
    speed: net.projectileSpeed * TILE,
    damage: 0,
    towerId: tower.id,
    net: true,
  });
}

// B-257: Netz trifft. Flieger: am Boden; Irrlicht: weicht nicht aus; Glutling: steht still; Boss zerreißt es (gebremst).
function netHit(state, e, net) {
  const t = state.time;
  charge(state, e);
  if (isBoss(e)) {
    const f = net.bossSlow;
    e.slowFactor = t < e.slowUntil ? Math.min(e.slowFactor, f) : f;
    e.slowUntil = Math.max(e.slowUntil || 0, t + net.bossSlowDuration);
    state.effects.push({ kind: 'netTorn', enemyId: e.id, x: e.x, y: e.y, ttl: 0.5, max: 0.5 });
    return;
  }
  const hold = isFlying(e) ? net.flyerGround : isDodger(e) ? net.wispNoDodge : isEmber(e) ? net.emberHold : 0;
  if (!hold) return;
  e.netUntil = t + hold;
  e.netTotal = hold;
  e.netted = true;
  state.effects.push({ kind: 'netCatch', enemyId: e.id, x: e.x, y: e.y, ttl: 0.4, max: 0.4 });
}

// B-257: Gift-Dosis eines Pfeiltreffers. Bis maxStacks Dosen; die Dauer beginnt neu; die stärkste Dosis (Stufe) zählt.
function addPoison(state, e, poison) {
  const active = isPoisoned(state, e) && e.poisonStacks > 0;
  e.poisonStacks = Math.min(poison.maxStacks, (active ? e.poisonStacks : 0) + 1);
  e.poisonDps = active ? Math.max(e.poisonDps || 0, poison.dps || 0) : (poison.dps || 0);
  e.poisonPct = active ? Math.max(e.poisonPct || 0, poison.pct || 0) : (poison.pct || 0);
  e.poisonBossFactor = poison.bossPctFactor ?? 1;
  e.poisonMaxShare = poison.maxTickShare ?? 1;
  e.poisonBossMaxShare = poison.bossMaxTickShare ?? e.poisonMaxShare;
  e.poisonUntil = state.time + poison.duration;
  e.poisonSpread = poison.spreadOnDeath ? poison.splash : 0; e.poisonSpreadShare = poison.spreadOnDeath || 0; // B-362: Weitergabe beim Tod
  e.poisonCap = poison.maxStacks; // B-362: nur Darstellung (Dosenpunkte bis 5 bei Pfad B)
}

// Geschoss eines Turms auf target; factor skaliert den Schaden (Nebenziele beim Mehrfachschuss).
function shoot(state, tower, stats, target, factor) {
  const sp = stats.special || {};
  const breaker = sp.bonusMinHp !== undefined && (ENEMY_TYPES[target.type]?.hp ?? 0) >= sp.bonusMinHp;
  state.projectiles.push({
    id: state.nextId++,
    towerType: tower.type,
    x: tower.x,
    y: tower.y,
    targetId: target.id,
    tx: target.x,
    ty: target.y,
    speed: stats.projectileSpeed * TILE,
    damage: (breaker ? stats.damage * sp.bonusDamage : stats.damage) * factor,
    ignoreArmor: breaker && !!sp.ignoreArmor,
    towerId: tower.id,
    knockback: sp.knockback ? sp.knockback * TILE : 0,
    bossKnockbackFactor: sp.bossKnockbackFactor ?? 1,
    knockbackCooldown: sp.knockbackCooldown || 0,
    freezeEvery: sp.freezeEvery || 0,
    freezeDuration: sp.freezeDuration || 0,
    freezeRadius: sp.freezeRadius ? sp.freezeRadius * TILE : 0, // B-362: Flächen-Einfrieren (Frost Pfad B)
    splash: stats.splash ? stats.splash * TILE : 0,
    slow: stats.slow || 0,
    slowDuration: stats.slowDuration || 0,
    master: masterOf(tower), // B-176: Stufe-3-Fähigkeit beim Treffer (Brandfläche, Eisboden, Markieren)
    side: factor !== 1, // B-173: Nebenziel des Mehrfachschusses (nur Darstellung)
    // B-257: Gift-Dosis je Treffer (feste Werte je Stufe, mit dem Schadens-Modifikator des Turmtyps)
    ...(sp.poison ? { poison: {
      dps: (sp.poison.dps ?? sp.poison.flatPerSec) ? (sp.poison.dps ?? sp.poison.flatPerSec)[tower.level - 1] * (state.modifiers?.towerDamage?.[tower.type] ?? 1) : 0, // flatPerSec: Sockel-Tick je Dosis (Giftmeister)
      pct: sp.poison.pctPerSec ? sp.poison.pctPerSec[tower.level - 1] * (state.modifiers?.towerDamage?.[tower.type] ?? 1) : 0, // B-362 Prozent-Gift
      bossPctFactor: sp.poison.bossPctFactor,
      maxTickShare: sp.poison.maxTickShare,
      bossMaxTickShare: sp.poison.bossMaxTickShare,
      duration: sp.poison.duration,
      maxStacks: sp.poison.maxStacks,
      spreadOnDeath: sp.poison.spreadOnDeath || 0,
      splash: sp.poison.splash ? sp.poison.splash * TILE : 0, // Pfad B: Nebenziele im Radius bekommen die Dosis mit
    } } : {}),
  });
}

// B-175 Gewitter: Takt je Turm (tower.stormAt); ohne Gegner in Reichweite wartet der Einschlag.
// Flächenschaden wie Splash (ohne Rüstung), trifft auch Flieger. Effekt 'storm' für die Optik.
function stormStep(state, tower, master) {
  if (state.time < (tower.stormAt ?? 0)) {
    // B-174: Ankündigung kurz vor dem Einschlag am dann dichtesten Pulk (nur Darstellung, ändert nichts am Takt)
    const tele = MASTER_FX.storm.tele;
    if (!tower.stormWarned && state.time >= tower.stormAt - tele) {
      const s = towerStats(tower, state.modifiers);
      const c = stormCenter(targetable(state, tower), tower, s.range * TILE, master.stormRadius * TILE, master.protectWeight);
      if (c) {
        tower.stormWarned = true;
        state.effects.push({ kind: 'stormWarn', x: c.x, y: c.y, r: master.stormRadius * TILE, ttl: tele, max: tele });
      }
    }
    return;
  }
  const stats = towerStats(tower, state.modifiers);
  const radius = master.stormRadius * TILE;
  const center = stormCenter(targetable(state, tower), tower, stats.range * TILE, radius, master.protectWeight);
  if (!center) return;
  tower.stormAt = state.time + master.stormEvery;
  tower.stormWarned = false;
  const dmg = stats.damage * master.stormDamage;
  // Irrlichter weichen Flächenschaden aus (wie bei Splash und Brandfläche).
  // B-258: zuerst Schutz brechen (von innen nach außen, für das versetzte Zeichen), dann Schaden durch die Schale.
  const hits = state.enemies
    .filter((e) => e.hp > 0 && !e.hidden && !isDodger(e) && Math.hypot(e.x - center.x, e.y - center.y) <= radius)
    .sort((a, b) => Math.hypot(a.x - center.x, a.y - center.y) - Math.hypot(b.x - center.x, b.y - center.y));
  let n = 0;
  for (const e of hits) {
    if (breakProtection(state, e, { scale: MASTER_FX.storm.breakScale, delay: n * MASTER_FX.storm.breakStagger })) n++;
  }
  for (const e of hits) damage(state, e, { damage: dmg, breaker: true });
  for (const e of hits) breakArmor(state, e, { scale: MASTER_FX.storm.breakScale });
  const life = MASTER_FX.storm.life; // Wolke, Druckring und Rußfleck bleiben länger als der Blitz
  state.effects.push({ kind: 'storm', x: center.x, y: center.y, r: radius, towerId: tower.id, fromX: tower.x, fromY: tower.y, ttl: life, max: life });
}

// Blitzturm: trifft sofort; Schaden sinkt je Sprung um chainFalloff, Rüstung wie bei Direkttreffern.
function lightningStrike(state, tower, stats, target) {
  const chain = chainTargets(targetable(state, tower), target, stats.chainCount, stats.chainRange * TILE);
  const points = [{ x: tower.x, y: tower.y }];
  const overload = masterOf(tower)?.overload || 0;
  chain.forEach((e, i) => {
    points.push({ x: e.x, y: e.y });
    breakProtection(state, e); // B-258 Schutzbrecher: vor dem Schaden
    // B-258 Überladung: nur das Hauptziel, Anteil der aktuellen HP
    const extra = i === 0 ? Math.max(0, e.hp) * overload : 0;
    damage(state, e, { damage: stats.damage * Math.pow(stats.chainFalloff, i), breaker: true }, true);
    if (extra > 0 && e.hp > 0) damage(state, e, { damage: extra, breaker: true, ignoreArmor: true }, true); // Überladung ohne Rüstung
    breakArmor(state, e);
  });
  state.effects.push({ kind: 'bolt', points, master: !!masterOf(tower), branch: tower.level >= MAX_LEVEL && tower.branch === 'b' ? 'b' : 'a', ttl: stats.boltDuration, max: stats.boltDuration }); // B-362: branch nur Darstellung
}

function projectilesStep(state, dt) {
  const remaining = [];
  for (const p of state.projectiles) {
    const target = state.enemies.find((e) => e.id === p.targetId && e.hp > 0);
    if (target?.hidden) continue; // B-282: Ziel ist im Tunnel verschwunden, das Geschoss verfällt
    if (target) {
      p.tx = target.x;
      p.ty = target.y;
    }
    const dx = p.tx - p.x;
    const dy = p.ty - p.y;
    const dist = Math.hypot(dx, dy);
    const step = p.speed * dt;
    if (dist <= step || dist < 1) {
      hit(state, p, target);
    } else {
      p.x += (dx / dist) * step;
      p.y += (dy / dist) * step;
      remaining.push(p);
    }
  }
  state.projectiles = remaining;
  removeDead(state);
}

// B-168: Irrlicht weicht langsamen Geschossen (projectileSpeed < dodgeBelow) aus. Kein Zufall: Zähler je Irrlicht,
// nur jedes dodgeEvery-te langsame Geschoss trifft. Gibt true zurück, wenn das Geschoss verfehlt.
function dodges(state, target, p) {
  const def = ENEMY_TYPES[target.type];
  if (!def?.dodgeEvery || p.speed >= def.dodgeBelow * TILE) return false;
  if (state.time < (target.netUntil || 0)) return false; // B-257: im Fangnetz kein Ausweichen
  target.dodgeCount = (target.dodgeCount || 0) + 1;
  if (target.dodgeCount % def.dodgeEvery === 0) return false;
  const life = FX_STYLE.dodge.life;
  // B-178: Zuck-Richtung quer zur Flugbahn (Seite wechselt je Ausweichen); je Irrlicht nur ein "Verfehlt" zugleich
  const fx = target.x - p.x, fy = target.y - p.y, len = Math.hypot(fx, fy);
  const side = target.dodgeCount % 2 ? 1 : -1;
  const dx = len > 0 ? (-fy / len) * side : side, dy = len > 0 ? (fx / len) * side : 0;
  state.effects = state.effects.filter((f) => !(f.kind === 'dodge' && f.enemyId === target.id));
  state.effects.push({ kind: 'dodge', enemyId: target.id, dx, dy, x: target.x, y: target.y, ttl: life, max: life });
  return true;
}
const isDodger = (e) => !!ENEMY_TYPES[e.type]?.dodgeEvery;

// B-362 Laser (Scharfschütze Pfad B): trifft ALLE Gegner in der Schusslinie Turm -> Ziel, vor und hinter dem Ziel
// (gemessen ab Turm bis pierceLength, Breite pierceWidth in Kacheln, höchstens pierce Treffer inkl. Ziel), der i-te weitere (ab Turm) mit pierceShare * pierceFalloff^i des Schadens
// (ohne Ausweichen der Irrlichter). Das Ziel selbst trifft der normale Schuss.
export function pierceLine(state, p, target, m) {
  const tower = state.towers.find((t) => t.id === p.towerId);
  if (!tower) return;
  const dx = target.x - tower.x, dy = target.y - tower.y, len = Math.hypot(dx, dy);
  if (len < 1) return;
  const ux = dx / len, uy = dy / len;
  const found = [];
  for (const e of state.enemies) {
    if (e === target || e.hp <= 0 || e.hidden || isDodger(e)) continue;
    const ex = e.x - tower.x, ey = e.y - tower.y;
    const along = ex * ux + ey * uy, across = Math.abs(ex * -uy + ey * ux);
    if (along > 0 && along <= m.pierceLength * TILE && across <= m.pierceWidth * TILE) found.push({ e, along });
  }
  found.sort((a, b) => a.along - b.along);
  const hits = found.slice(0, m.pierce - 1);
  hits.forEach(({ e }, i) => damage(state, e, { ...p, damage: p.damage * m.pierceShare * m.pierceFalloff ** (i + 1) }, true));
  // B-362: Laserlinie vom Turm bis ans Linienende, Ringe je getroffenem Gegner (nur Darstellung)
  const endX = tower.x + ux * m.pierceLength * TILE, endY = tower.y + uy * m.pierceLength * TILE;
  const pl = MASTER_FX.branch.hit.pierce.life;
  state.effects.push({
    kind: 'pierceBeam', towerId: tower.id,
    x: target.x, y: target.y,
    endX, endY,
    dirX: ux, dirY: uy,
    hits: [{ x: target.x, y: target.y }, ...hits.map(({ e }) => ({ x: e.x, y: e.y }))],
    ttl: pl, max: pl,
  });
}

function hit(state, p, target) {
  if (p.net) { // B-257: Fangnetz, kein Schaden, kann nicht ausgewichen werden
    const net = TOWER_TYPES[p.towerType]?.master?.net;
    if (target && net) netHit(state, target, net);
    return;
  }
  const dodged = !!target && dodges(state, target, p);
  if (p.splash) {
    // B-167: der Splash trifft keine Flieger und wirft sie nicht zurück.
    for (const e of state.enemies) {
      if (isFlying(e) || e.hidden) continue; // B-282: nicht im Tunnel
      // B-168: Irrlicht nimmt nur Schaden von einer auf es gezielten Kugel, die nicht verfehlt (ohne Rüstung wie Splash)
      if (isDodger(e) && (e !== target || dodged)) continue;
      if (Math.hypot(e.x - p.tx, e.y - p.ty) <= p.splash) {
        damage(state, e, p);
      }
    }
    if (p.knockback && target && !isDodger(target) && !isFlying(target)) knockBack(state, target, p); // B-167/B-168: Flieger und Irrlicht nie zurückwerfen
    state.effects.push({ kind: 'explosion', x: p.tx, y: p.ty, r: p.splash, ttl: 0.3, max: 0.3 });
    const m = p.master;
    if (m?.burnDuration) addGround(state, { kind: 'fire', x: p.tx, y: p.ty, r: p.splash, until: state.time + m.burnDuration, dps: p.damage * m.burnShare });
  } else if (target && !dodged) {
    const shelled = target.shell > 0; // B-257: die Schale fängt auch das Gift ab
    damage(state, target, p, true);
    if (p.poison && !shelled) {
      addPoison(state, target, p.poison);
      if (p.poison.splash) {
        // Gift-Splash (Pfad B): Gegner im kleinen Radius um das Ziel werden mit vergiftet (kein Schaden, Schale fängt ab, Irrlicht und Tunnel ausgenommen)
        for (const e of state.enemies) {
          if (e === target || e.hp <= 0 || e.shell > 0 || e.hidden || isDodger(e)) continue;
          if (Math.hypot(e.x - target.x, e.y - target.y) <= p.poison.splash) addPoison(state, e, p.poison);
        }
      }
      // B-362: Giftwolke am Ziel (nur Darstellung, Pfad B)
      if (state.towers.find((t) => t.id === p.towerId)?.branch === 'b') state.effects.push({ kind: 'poisonCloud', x: target.x, y: target.y, ttl: MASTER_FX.branch.hit.poison.life, max: MASTER_FX.branch.hit.poison.life });
    }
    if (p.master?.multiTargets) {
      // B-173: Treffer-Stern des Mehrfachschusses (nur Darstellung)
      const life = MASTER_FX.multishot.starLife;
      state.effects.push({ kind: 'multiHit', x: target.x, y: target.y, main: !p.side, ttl: life, max: life });
    }
    const tower = p.freezeEvery ? state.towers.find((t) => t.id === p.towerId) : null;
    if (tower) {
      tower.hitCount = (tower.hitCount || 0) + 1;
      // B-170: Treffer zählt auch bei Glutlingen, eingefroren werden sie aber nicht
      const third = tower.hitCount % p.freezeEvery === 0;
      if (third && !isBoss(target) && !isSlowImmune(target)) target.frozenUntil = state.time + p.freezeDuration;
      // B-362: Flächen-Einfrieren: auch andere Bodengegner im Radius um das Ziel (kein Boss, Flieger, Glutling)
      const frozenIn = [];
      if (third && p.freezeRadius) {
        for (const e of state.enemies) {
          if (e === target || e.hp <= 0 || e.hidden || isBoss(e) || isFlying(e) || isSlowImmune(e)) continue;
          if (Math.hypot(e.x - target.x, e.y - target.y) <= p.freezeRadius) { e.frozenUntil = state.time + p.freezeDuration; frozenIn.push(e); }
        }
      }
      // B-362: Zähl-Rauten und Eiskäfig am Ziel (nur Darstellung)
      if (tower.branch === 'b') {
        const cage = third && state.time < (target.frozenUntil || 0);
        const life = cage ? p.freezeDuration : MASTER_FX.branch.hit.cage.life;
        state.effects.push({ kind: 'iceCount', x: target.x, y: target.y, n: third ? p.freezeEvery : tower.hitCount % p.freezeEvery, of: p.freezeEvery, cage, ttl: life, max: life });
        for (const e of frozenIn) state.effects.push({ kind: 'iceCount', x: e.x, y: e.y, n: p.freezeEvery, of: p.freezeEvery, cage: true, ttl: p.freezeDuration, max: p.freezeDuration });
      }
    }
    const m = p.master;
    if (m?.pierce) pierceLine(state, p, target, m);
    if (m?.iceDuration) addGround(state, { kind: 'ice', x: p.tx, y: p.ty, r: m.iceRadius * TILE, until: state.time + m.iceDuration, slow: p.slow, linger: m.iceLinger, towerId: p.towerId });
    if (m?.markDuration) {
      if (!(state.time < (target.markedUntil || 0))) target.markedAt = state.time; // B-174: erstes Markieren (Aufploppen), nur Darstellung
      target.markedUntil = state.time + m.markDuration;
      target.markBonus = m.markBonus;
    }
  }
}

function addGround(state, g) {
  g.born = state.time; // B-173: Beginn für Ein- und Ausblenden (nur Darstellung)
  (state.grounds ||= []).push(g);
}

// B-176: Bodenflächen wirken auf Bodengegner darin. Brand: Schaden über Zeit (ohne Rüstung, zählt nicht gegen die Schale,
// Irrlicht ausgenommen wie beim Splash). Eis: Verlangsamung wie der Frost, nie stärker als 1 - slow (kein Stapeln).
function groundsStep(state, dt) {
  if (!state.grounds?.length) return;
  state.grounds = state.grounds.filter((g) => state.time < g.until);
  for (const g of state.grounds) {
    for (const e of state.enemies) {
      if (e.hp <= 0 || e.hidden || isFlying(e) || Math.hypot(e.x - g.x, e.y - g.y) > g.r) continue;
      if (g.kind === 'fire') {
        if (!isDodger(e)) damage(state, e, { damage: g.dps * dt, dot: true });
      } else if (g.kind === 'ice' && !isSlowImmune(e)) {
        const f = 1 - g.slow;
        e.slowFactor = state.time < e.slowUntil ? Math.min(e.slowFactor, f) : f;
        e.slowUntil = Math.max(e.slowUntil || 0, state.time + g.linger);
      }
    }
  }
}

// Rückstoß: Gegner entlang seines Wegs zurückwerfen (nie unter den Weganfang); Boss nur anteilig.
function knockBack(state, e, p) {
  if (state.time < (e.knockUntil || 0)) return; // Schutzzeit: kein Dauer-Zurückwerfen
  e.knockUntil = state.time + p.knockbackCooldown;
  const amount = p.knockback * (isBoss(e) ? p.bossKnockbackFactor : 1);
  const fromX = e.x, fromY = e.y;
  e.dist = Math.max(0, e.dist - amount);
  const pt = pointAt(enemyPath(state, e), e.dist);
  if (state.towers.find((t) => t.id === p.towerId)?.branch === 'b') { // B-362: Stoßring am Einschlag der Belagerungskanone (nur Darstellung)
    const kl = MASTER_FX.branch.hit.knock.life;
    state.effects.push({ kind: 'knockRing', x: fromX, y: fromY, toX: pt.x, toY: pt.y, ttl: kl, max: kl });
  }
  e.x = pt.x;
  e.y = pt.y;
  updateHidden(state, e); // B-282: zurück in den Tunnel geworfen
}

// B-258 Schutzbrecher (Blitz und Gewitter): löscht den Magier-Schild (ward), bricht den Elite-Schild (Ereignis
// 'eliteBreak' wie in damage) und knackt genau eine Schicht der Käferschale. Der Phasenschild der Bosse (shieldUntil)
// bleibt unberührt. Je gebrochenem Schutz ein Ereignis 'shieldBreak' (type 'ward' | 'elite' | 'shell') für die Optik;
// opts.scale/opts.delay nur Darstellung (Gewitter). Gibt die Zahl der gebrochenen Schutzarten zurück.
function breakProtection(state, enemy, opts = {}) {
  if (enemy.shieldUntil > state.time) return 0;
  const types = [];
  if (enemy.ward > 0) {
    enemy.ward = 0;
    if (enemy.elite === 'shield' && !enemy.eliteShieldBroken) {
      enemy.eliteShieldBroken = true;
      state.effects.push({ kind: 'eliteBreak', x: enemy.x, y: enemy.y, ttl: FX_STYLE.eliteBreak.life, max: FX_STYLE.eliteBreak.life });
      types.push('elite');
    } else types.push('ward');
  }
  if (enemy.shell > 0) {
    crackShell(state, enemy);
    types.push('shell');
  }
  if (!types.length) return 0;
  pushBreakFx(state, enemy, types, opts);
  return types.length;
}

// Zeichen 'shieldBreak' je gebrochener Schutzart (nur Darstellung)
function pushBreakFx(state, enemy, types, opts) {
  const SB = MASTER_FX.shieldBreak;
  const delay = opts.delay || 0;
  const life = Math.max(SB.life, SB.glyphLife + SB.glyphFade) + delay;
  for (const type of types) {
    state.effects.push({ kind: 'shieldBreak', type, enemyId: enemy.id, x: enemy.x, y: enemy.y, scale: opts.scale ?? 1, delay, ttl: life, max: life });
  }
  // höchstens maxActive Zeichen gleichzeitig: die ältesten fallen weg
  const all = state.effects.filter((f) => f.kind === 'shieldBreak');
  if (all.length > SB.maxActive) {
    const drop = new Set(all.slice(0, all.length - SB.maxActive));
    state.effects = state.effects.filter((f) => !drop.has(f));
  }
}

// B-258 Rüstung brechen: nach dem Blitztreffer (der Treffer selbst zählt noch mit Rüstung) verlieren Schildträger
// armorBreak Sekunden lang die Rüstung, dann treffen alle Türme voll. Zeichen nur beim Brechen, nicht beim Verlängern.
function breakArmor(state, enemy, opts = {}) {
  if (!(enemy.armor > 0) || !(enemy.hp > 0) || enemy.shieldUntil > state.time) return;
  const fresh = !(enemy.armorBrokenUntil > state.time);
  enemy.armorBrokenUntil = state.time + TOWER_TYPES.lightning.special.armorBreak;
  if (fresh) pushBreakFx(state, enemy, ['armor'], opts);
}

// Akt III: Hydra heilt sich selbst (Gift unterbindet es), Talos' Ferse platzt, Zerberus verliert Köpfe (sie wachsen
// nicht nach). boost = gesamter Tempo-Faktor aus diesen Zuständen, nur für die Wiederkehr (riseAgain).
function hydraStep(state, dt) {
  for (const e of state.enemies) {
    const rate = ENEMY_TYPES[e.type]?.selfHealPerSec;
    if (!rate) continue;
    const hurt = e.hp > 0 && e.hp < e.maxHp;
    e.mending = hurt && !isPoisoned(state, e);
    if (e.mending) e.hp = Math.min(e.maxHp, e.hp + e.maxHp * rate * dt);
    else if (hurt && !(state.time - (e.healBlockedAt ?? -Infinity) < 1)) { // höchstens 1x pro Sekunde
      e.healBlockedAt = state.time;
      state.effects.push({ kind: 'healBlocked', x: e.x, y: e.y, enemyId: e.id, ttl: 0.9, max: 0.9 });
    }
  }
}
function boost(enemy, factor) {
  enemy.speed *= factor;
  enemy.boost = (enemy.boost || 1) * factor;
}
function stageStep(state) {
  for (const e of state.enemies) {
    const def = ENEMY_TYPES[e.type];
    if (!(e.hp > 0) || !def) continue;
    if (def.heel && !e.heelBroken && e.hp <= def.heel.at * e.maxHp) {
      e.heelBroken = true;
      e.armor = 0;
      e.stageAt = state.time; // nur Optik
      boost(e, def.heel.speedFactor);
    }
    if (def.headSpeed) {
      const before = e.heads ?? 3;
      const heads = Math.max(1, Math.ceil((e.hp / e.maxHp) * 3 - 1e-9));
      if (heads >= before) continue;
      e.heads = heads;
      e.stageAt = state.time;
      boost(e, def.headSpeed[heads] / def.headSpeed[before]);
    }
  }
}

// Minotaurus: nach dem ersten Treffer (auch von Schild oder Schale geschluckt, Lava, Gift, Netz) dauerhaft schneller
function charge(state, enemy) {
  const factor = ENEMY_TYPES[enemy.type]?.chargeFactor;
  if (!factor || enemy.charging) return;
  enemy.charging = true;
  enemy.chargeAt = state.time; // nur Optik
  enemy.speed *= factor;
}

// Rüstung (Schildträger) und Schild (Magier): Rüstung gilt nur für Direkttreffer (direct = true), also Pfeil, Frost
// und Scharfschütze. Kanonen-Splash trifft immer mit vollem Schaden. Der Frost-Slow
// wirkt unabhängig von der Rüstung unverändert.
function damage(state, enemy, p, direct = false) {
  if (enemy.shieldUntil > state.time) return; // B-180: Schild beim Phasenwechsel, unverwundbar
  charge(state, enemy);
  // B-169: Solange die Schale hält, nimmt jeder Treffer (nicht Lava) eine Schicht und macht 0 Schaden (vor Rüstung und Schild).
  // B-258: Blitz (p.breaker) hat die Schicht schon in breakProtection geknackt, sein Schaden geht durch.
  const shelled = enemy.shell > 0 && !p.lava && !p.dot && !p.breaker && crackShell(state, enemy);
  const armor = state.time < (enemy.armorBrokenUntil || 0) ? 0 : enemy.armor || 0; // B-258: vom Blitz gebrochen
  let dmg = shelled ? 0 : direct ? p.damage * (p.ignoreArmor ? 1 : 1 - armor) : p.damage;
  dmg *= moduleOf(state.mapId)?.damageFactor?.(state, enemy, p) ?? 1;
  if (!p.lava && state.time < (enemy.markedUntil || 0)) dmg *= 1 + enemy.markBonus; // B-176: markiert (Falkenauge)
  const guard = ENEMY_TYPES[enemy.type]?.walkGuard; // Totengräber: Schaufel-Schild auf dem Weg, beim Graben unten
  if (guard && !enemy.dug && enemy.digT == null) dmg *= 1 - guard;
  // B-393: sprengfest; bei Schildträgern steckt das im Schild, ein Schildbruch hebt es mit auf
  if (p.towerType === 'cannon' && enemy.blastResist && !(enemy.armorBrokenUntil > state.time)) dmg *= 1 - enemy.blastResist;
  if (p.towerType === 'cannon' && inBoatWater(state, enemy)) dmg *= 1 + BOAT_CANNON_BONUS; // B-298: Kanone auf Boote im Wasser
  // B-126: Der Schild des Magiers schluckt den Schaden (nach der Rüstung) zuerst, der Rest geht auf die HP.
  if (enemy.ward > 0) {
    const absorbed = Math.min(enemy.ward, dmg);
    enemy.ward -= absorbed;
    dmg -= absorbed;
    // B-179: nur Optik, der Elite-Schild bricht (Splitter)
    // (nur einmal je Gegner, auch wenn ein Magier den Schild später nachfüllt)
    if (enemy.elite === 'shield' && !(enemy.ward > 0) && !enemy.eliteShieldBroken) {
      enemy.eliteShieldBroken = true;
      state.effects.push({ kind: 'eliteBreak', x: enemy.x, y: enemy.y, ttl: FX_STYLE.eliteBreak.life, max: FX_STYLE.eliteBreak.life });
    }
  }
  enemy.hp -= dmg;
  if (dmg > 0) enemy.hurtAt = state.time; // B-179: Heilpause der Elite-Selbstheilung
  phaseCheck(state, enemy);
  if (p.slow && !isSlowImmune(enemy)) { // B-170: Glutlinge ignorieren den Frost-Slow, der Schaden wirkt
    enemy.slowFactor = 1 - p.slow;
    enemy.slowUntil = state.time + p.slowDuration;
  } else if (p.slow) { // B-178: Frost-Treffer auf Glutling zischt als Dampf (nur Darstellung)
    const life = FX_STYLE.steam.life;
    state.effects.push({ kind: 'steam', x: enemy.x, y: enemy.y, ttl: life, max: life });
  }
}

// B-180: Phasenwechsel der Nekromantin (ENEMY_TYPES[type].phase2), genau einmal, sobald die HP auf phase2.at * maxHp
// fallen und sie noch lebt: schnellerer Beschwörungstakt ab jetzt, Schild für shieldDuration Sekunden und das
// Logik-Ereignis 'phase2' in state.effects (für die spätere Optik; ttl = Schilddauer, id = Gegner).
// Albtraum: der Oger-König bekommt seine zweite Phase aus NIGHTMARE.bossBuff.ogrePhase2 (Schild, dann schneller),
// die Nekromantin eine stärkere aus bossBuff.necroPhase2.
function bossPhase2(state, enemy) {
  const buff = state.modifiers?.bossBuff;
  const base = ENEMY_TYPES[enemy.type]?.phase2;
  if (enemy.plain) return null;
  if (enemy.type === 'boss') return buff?.ogrePhase2;
  if (enemy.type === 'necro' && base && buff?.necroPhase2) return { ...base, ...buff.necroPhase2 };
  return base;
}
function phaseCheck(state, enemy) {
  const p2 = bossPhase2(state, enemy);
  if (!p2 || enemy.phase === 2 || enemy.hp <= 0 || enemy.hp > p2.at * enemy.maxHp) return;
  enemy.phase = 2;
  enemy.shieldUntil = state.time + p2.shieldDuration;
  if (p2.summonInterval) enemy.summonAt = state.time + p2.summonInterval;
  if (p2.petrifyInterval) enemy.petrifyAt = state.time + p2.petrifyInterval;
  if (p2.speedFactor) enemy.speed *= p2.speedFactor;
  state.effects.push({ kind: 'phase2', id: enemy.id, x: enemy.x, y: enemy.y, ttl: p2.shieldDuration, max: p2.shieldDuration });
}

// B-170: immun gegen Frost-Slow und Einfrieren (Merkmal slowImmune des Gegnertyps)
function isSlowImmune(e) {
  return isEmber(e) || e.frostproof === true; // B-393: kältefest durch die Karte
}
// Von Natur aus frostimmun (Glutling); nur sie hält das Fangnetz fest
function isEmber(e) {
  return ENEMY_TYPES[e.type]?.slowImmune === true;
}

// B-169: eine Schicht der Schale abziehen; bricht die letzte, entsteht der Effekt 'shellBreak'. Gibt true zurück.
function crackShell(state, enemy) {
  enemy.shell -= 1;
  if (enemy.shell <= 0) {
    const life = FX_STYLE.shellBreak.life;
    state.effects.push({ kind: 'shellBreak', x: enemy.x, y: enemy.y, ttl: life, max: life });
  } else { // B-178: jede andere verlorene Schicht: kleine Splitter
    const life = FX_STYLE.shellChip.life;
    state.effects.push({ kind: 'shellChip', x: enemy.x, y: enemy.y, ttl: life, max: life });
  }
  return true;
}

function removeDead(state) {
  const alive = [];
  for (const e of state.enemies) {
    if (e.hp > 0) {
      alive.push(e);
    } else if (CURSES[state.curse]?.hpShare && !e.risen && !isBoss(e)) {
      // B-394 Wiedergänger: erster Tod ohne Gold, der Gegner steht gleich noch einmal auf
      (state.risers ??= []).push({ e, at: state.time + CURSES[state.curse].delay });
    } else {
      state.gold += e.reward;
      state.kills += 1;
      state.effects.push({ kind: 'coin', x: e.x, y: e.y, text: `+${e.reward}`, ttl: 0.8, max: 0.8 });
      // B-179: nur Optik, das Elite-Abzeichen fliegt weg
      // B-214: nur Optik, das Laken des Klagegeists zerfasert
      if (e.type === 'wail') state.effects.push({ kind: 'wailFade', x: e.x, y: e.y, ttl: ENEMY_STYLE.wail.fadeLife, max: ENEMY_STYLE.wail.fadeLife });
      if (e.elite) state.effects.push({ kind: 'eliteGone', type: e.look ?? e.type, elite: e.elite, x: e.x, y: e.y, ttl: FX_STYLE.eliteGone.life, max: FX_STYLE.eliteGone.life });
    }
  }
  state.enemies = alive;
}

function effectsStep(state, dt) {
  for (const fx of state.effects) fx.ttl -= dt;
  state.effects = state.effects.filter((fx) => fx.ttl > 0);
}

// B-317: Gold-Nachschub vor einer Sonderwelle. Wird genau einmal je Welle gerufen, wenn die Welle davor endet
// (waveEndCheck) oder durch den Frühstart abgelöst wird (startWave).
function paySupply(state) {
  const amount = hordeSupply(state.wave + 1, state.mapId);
  if (!amount) return;
  state.gold += amount;
  const pos = pointAt(state.path, TILE);
  state.effects.push({ kind: 'coin', x: pos.x, y: pos.y, text: `+${amount} Nachschub`, ttl: 0.8, max: 0.8 });
}

function waveEndCheck(state) {
  if (!state.waveActive || state.spawnQueue.length || state.enemies.length || state.risers?.length) return;
  if (state.graveyards && state.graveyards.some((g) => g.queue.length)) return; // B-210: Trupp noch unterwegs
  state.waveActive = false;
  state.gold += waveBonus(state.wave);
  paySupply(state);
  const mod = moduleOf(state.mapId);
  mod?.waveEnd?.(state, state.wave, MAP_API);
  if (state.wave >= maxWavesFor(state.mapId, state.mode)) {
    state.status = 'won';
    mod?.won?.(state, MAP_API);
  } else if (state.autoWave) state.autoWaveIn = AUTO_WAVE_DELAY; // B-121: nach der letzten Welle kein Countdown
}

// Schalter Auto-Start: aus beendet einen laufenden Countdown; an startet ihn neu, wenn gerade zwischen zwei Wellen
// gewartet wird (nicht vor Welle 1, nicht nach Spielende oder der letzten Welle).
export function setAutoWave(state, on) {
  state.autoWave = Boolean(on);
  if (!state.autoWave) state.autoWaveIn = null;
  else if (state.autoWaveIn === null && state.status === 'playing' && state.wave >= 1 && state.wave < maxWavesFor(state.mapId, state.mode) && !state.waveActive) {
    state.autoWaveIn = AUTO_WAVE_DELAY;
  }
  return state.autoWave;
}

// ---------- Kartenmodule (src/maps/) ----------
// Trifft der Punkt (Spiel-px, auch im Rand) etwas Antippbares der Karte?
const tapPoint = (x, y) => ({ x, y, col: Math.floor(x / TILE), row: Math.floor(y / TILE) });
export function mapHit(state, x, y) {
  return !!moduleOf(state.mapId)?.hit?.(state, tapPoint(x, y));
}
// Antippen (Maus, Finger, Enter): null = hier ist nichts, sonst { ok, reason }
export function tapMap(state, x, y) {
  if (!mapHit(state, x, y)) return null;
  if (state.status !== 'playing') return { ok: false, reason: 'Spiel ist vorbei' };
  if (state.paused) return { ok: false, reason: 'Spiel ist pausiert' };
  return moduleOf(state.mapId).tap?.(state, tapPoint(x, y), MAP_API) ?? { ok: true };
}
// Hinweistext der Karte (HUD zeigt ihn bei jeder Änderung)
export function mapNotice(state) {
  return moduleOf(state.mapId)?.notice?.(state) ?? null;
}

// Schuss eines Turms oder Scheinturms ({ id, type, x, y, level, ... }); ghost = durchscheinend gezeichnet
function fire(state, tower, stats, target, factor = 1, ghost = false) {
  const from = state.projectiles.length;
  if (stats.chainCount) lightningStrike(state, tower, { ...stats, damage: stats.damage * factor }, target);
  else shoot(state, tower, stats, target, factor);
  if (ghost) for (const p of state.projectiles.slice(from)) p.ghost = true;
}
// Schaden ohne Geschoss; direct = Rüstung zählt
function mapDamage(state, enemy, amount, direct = false) {
  damage(state, enemy, { damage: amount }, direct);
}
// Gegner nach geändertem dist/lane neu setzen
function place(state, enemy) {
  enemy.len = enemyPath(state, enemy).length;
  Object.assign(enemy, pointAt(enemyPath(state, enemy), enemy.dist));
}
const MAP_API = { spawnEnemy, enemyPath, place, isFlying, isBoss, damage: mapDamage, fire, pickTarget, towerStats, towerAt, waveList };
