// Gemeinsame Helfer der Balancing-Simulationen (Strategie-Läufe über alle Wellen).
import assert from 'node:assert/strict';
import { inBoatWater, createGame, mapModifiers, update, buildTower, upgradeTower, sellTower, startWave, planLanes, earlyStartBonus, earlyStartRisk, earlyStartPreview, waveHp, spawnEnemy, canBuild, towerStats, upgradeCost, togglePause, stepGame, setTargetMode, pickTarget, enemyPath, chainTargets, laneFor, nearLava } from '../../src/game.js';

import { livesText, startButtonView } from '../../src/hud.js';

import { buildPath, pointAt, pathTiles } from '../../src/path.js';
import { TOWER_TYPES, MAX_WAVES, START_GOLD, START_LIVES, LOW_LIVES, WAYPOINTS, MAPS, DEFAULT_MAP_ID, TILE, COLS, ROWS, TARGET_MODES, EARLY_START_MAX, LANE_ASYNC, waveFor, waveBonus, waveSummary, hpScale, ENEMY_TYPES, SPEED_STEPS, MAX_SUBSTEP, isBoss, NECRO_WAVE } from '../../src/config.js';

import { run, freeTileNearPath, mockCtx, recordEnemy, enemyExtent } from '../helpers.js';

import { useAbility, abilityCooldownLeft, chooseBonus, bonusOfferFor } from '../../src/game.js';
import { ENDLESS } from '../../src/config.js';
import { ABILITIES, WIDTH, HEIGHT } from '../../src/config.js';
import { LAVA, GOLD_CONDITIONS } from '../../src/config.js';
import { sellValue } from '../../src/game.js';
import { meteorLife } from '../../src/game.js';
import { meteorDamage, meteorText, FX_STYLE } from '../../src/config.js';
import { AUTO_WAVE_DELAY } from '../../src/config.js';
import { createSoundTracker, detectStateEvents } from '../../src/sound-events.js';

// Freie Felder neben dem Weg, sortiert nach Anzahl Wegpunkte in Reichweite (deterministisch).
// Zählt über alle Wege (B-099); bei Karten mit einem Weg ist das genau der Hauptweg.
// cool (B-030): nur Plätze, die nicht neben Lava liegen (Türme dort überhitzen nicht)
// early (Gold-Suche): Wegpunkte nahe am Eingang zählen stärker (Gewicht 1 + early * (1 - Anteil des Wegs)), wie ein
// Spieler, der Türme an der ersten Kurve ballt. early 0 = bisheriges Zählen.
// type (Küstenwache, boatWater): Boote im Wasser trifft nur die Kanone (hitsWater). Kanonen zählen Wegpunkte im Wasser
// WATER_WEIGHT-fach (Steg und Küste zuerst), alle anderen Türme zählen nur Wegpunkte an Land.
export const WATER_WEIGHT = 3;
export function rankedSpots(state, rangeTiles, cool = false, early = 0, type = null) {
  const spots = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (!canBuild(state, c, r).ok) continue;
    if (cool && nearLava(state.lava, c, r)) continue;
    const x = (c + 0.5) * TILE;
    const y = (r + 0.5) * TILE;
    let n = 0;
    for (const path of state.paths || [state.path]) {
      for (let d = 0; d < path.length; d += 8) {
        const p = pointAt(path, d);
        if (Math.hypot(p.x - x, p.y - y) <= rangeTiles * TILE) {
          let w = early ? 1 + early * (1 - d / path.length) : 1;
          if (type && state.boatWater) {
            const wet = inBoatWater(state, p);
            if (wet) w = TOWER_TYPES[type].hitsWater ? w * WATER_WEIGHT : 0;
            // schon abgedeckte Wegpunkte zählen weniger: die Türme verteilen sich auf beide Wege
            const covered = state.towers.filter((t) => (!wet || TOWER_TYPES[t.type].hitsWater)
              && Math.hypot(p.x - t.x, p.y - t.y) <= TOWER_TYPES[t.type].range * TILE).length;
            w /= 1 + covered;
          }
          n += w;
        }
      }
    }
    if (n) spots.push({ c, r, n });
  }
  return spots.sort((a, b) => b.n - a.n || a.r - b.r || a.c - b.c);
}

export function playDt(mix, dt) {
  const s = createGame();
  const spots = rankedSpots(s, TOWER_TYPES.cannon.range);
  let i = 0;
  while (s.status === 'playing' && s.wave < MAX_WAVES) {
    for (let progress = true; progress;) {
      progress = false;
      const type = mix[s.towers.length % mix.length];
      if (i < spots.length && s.gold >= TOWER_TYPES[type].cost) {
        buildTower(s, type, spots[i].c, spots[i].r);
        i++;
        progress = true;
      } else {
        let best = null;
        for (const t of s.towers) {
          const c = upgradeCost(t);
          if (c !== null && (!best || c < best.c)) best = { id: t.id, c };
        }
        if (best && s.gold >= best.c) { upgradeTower(s, best.id); progress = true; }
      }
    }
    startWave(s);
    for (let k = 0; k < Math.round(600 / dt) && s.waveActive && s.status === 'playing'; k++) update(s, dt);
  }
  return s;
}

export const MIX_CANNON = ['arrow', 'cannon', 'cannon', 'frost'];
export const MIX_ARROW = ['cannon', 'arrow', 'arrow', 'frost'];

// Gemeinsamer Strategie-Lauf für alle Karten. mix ist eine Bau-Reihenfolge (mit Aufrüsten) oder 'arrowOnly'
// (jede Runde so viele Pfeiltürme wie möglich, nie aufrüsten). Liefert zusätzlich pro Welle den größten
// Wegfortschritt (dist / Weglänge, 0..1) eines Gegners und die verlorenen Leben.
// Jeder Lauf (Schlüssel `mapId:mix@dt`) wird nur einmal simuliert, alle Tests lesen aus demselben Cache.
// mode (B-186): Spielmodus ('normal' | 'nightmare'), Standard normal.
// B-239: Endlos-Modus in den Simulationen: fester Seed, Abbruch spätestens nach ENDLESS_SIM_MAX Wellen.
export const ENDLESS_SIM_SEED = 1;
export const ENDLESS_SIM_MAX = 120;
const lastWave = (mode) => (mode === 'endless' ? ENDLESS_SIM_MAX : MAX_WAVES);
// B-239: feste Bonus-Wahl: Schaden für den häufigsten Turmtyp, sonst der erste angebotene Bonus
export function pickBonus(s) {
  const count = {};
  for (const t of s.towers) count[t.type] = (count[t.type] || 0) + 1;
  const top = Object.keys(count).sort((a, b) => count[b] - count[a] || a.localeCompare(b))[0];
  return s.bonusOffer.find((id) => ENDLESS.bonusPool[id].kind === 'towerDamage' && ENDLESS.bonusPool[id].tower === top) ?? s.bonusOffer[0];
}
const takeBonus = (s) => { if (s.bonusOffer) chooseBonus(s, pickBonus(s)); };

// maxWave (B-239): Abbruch nach dieser Welle (Standard: MAX_WAVES, im Endlos-Modus ENDLESS_SIM_MAX)
export function playTracked(mix, dt, mapId = 'meadow', cool = false, mode = 'normal', maxWave = lastWave(mode)) {
  const s = createGame({ mapId, mode, seed: ENDLESS_SIM_SEED });
  const arrowOnly = mix === 'arrowOnly';
  const spots = rankedSpots(s, TOWER_TYPES[arrowOnly ? 'arrow' : 'cannon'].range, cool);
  const progress = [];
  const lost = [];
  let i = 0;
  while (s.status === 'playing' && s.wave < maxWave) {
    takeBonus(s);
    if (arrowOnly) {
      for (const p of spots) {
        if (s.gold < TOWER_TYPES.arrow.cost) break;
        buildTower(s, 'arrow', p.c, p.r);
      }
    } else {
      for (let again = true; again;) {
        again = false;
        const type = mix[s.towers.length % mix.length];
        if (s.boatWater && s.gold >= TOWER_TYPES[type].cost) {
          // Küstenwache: Platz je Turmtyp (Kanonen am Wasser, Rest an Land)
          const spot = rankedSpots(s, TOWER_TYPES[type].range, cool, 0, type)[0];
          if (spot) { buildTower(s, type, spot.c, spot.r); again = true; continue; }
        }
        if (!s.boatWater && i < spots.length && s.gold >= TOWER_TYPES[type].cost) {
          buildTower(s, type, spots[i].c, spots[i].r);
          i++;
          again = true;
        } else {
          let best = null;
          for (const t of s.towers) {
            const c = upgradeCost(t);
            if (c !== null && (!best || c < best.c)) best = { id: t.id, c };
          }
          if (best && s.gold >= best.c) { upgradeTower(s, best.id); again = true; }
        }
      }
    }
    const livesBefore = s.lives;
    let furthest = 0;
    startWave(s);
    for (let k = 0; k < Math.round(600 / dt) && s.waveActive && s.status === 'playing'; k++) {
      update(s, dt);
      for (const e of s.enemies) if (e.dist > furthest) furthest = e.dist;
    }
    progress.push(furthest / s.path.length);
    lost.push(livesBefore - s.lives);
  }
  return { state: s, progress, lost };
}

export const strategyCache = new Map();
export function strategyRun(mix, dt, mapId = 'meadow', cool = false, mode = 'normal', maxWave = lastWave(mode)) {
  const key = `${mapId}:${mix === 'arrowOnly' ? mix : mix.join(',')}@${dt}${cool ? ':kühl' : ''}${mode === 'normal' ? '' : `:${mode}`}${maxWave === lastWave(mode) ? '' : `<=${maxWave}`}`;
  if (!strategyCache.has(key)) strategyCache.set(key, playTracked(mix, dt, mapId, cool, mode, maxWave));
  return strategyCache.get(key);
}

// B-046: Die schwächere Reihenfolge Pfeil > Pfeil > Kanone > Frost schafft Welle 20 nicht mehr (Druck bewusst erhöht).
export const MIX_WEAK = ['arrow', 'arrow', 'cannon', 'frost'];
// B-013: In der Spätphase (Welle 14-20) dringen Gegner messbar weit vor, bevor sie sterben.
// Vor B-013 erreichte der weiteste Gegner dort höchstens 75 % des Wegs, danach in mindestens 3 Wellen über 76 %.
// Kanonen-Reichweite 2,6 -> 3,4 (auf Wunsch des Menschen): gemessen 53-81 %, Schwelle 55 % (im schwächsten Lauf bestehen 5 von 7 Wellen, die Schwelle trennt also noch).
export const LATE_PROGRESS = 0.55;
// B-044: Eiswelt etwas fordernder als die Wiese, aber klar schaffbar (eigene Läufe mit mapId, per Cache nur einmal je Strategie).
export const mapRun = (kind, dt, mapId = 'ice') =>
  strategyRun(kind === 'cannon' ? MIX_CANNON : kind === 'arrow' ? MIX_ARROW : kind, dt, mapId).state;

// Nur eine Seite verteidigen reicht nicht: Türme nur an den Bauplätzen des oberen Wegs (Hauptweg).
export function oneSideRun(mapId, dt) {
  const s = createGame({ mapId });
  const top = createGame({ mapId, paths: [s.path] }); // gleiche Karte, Bauplätze nur nach dem Hauptweg bewertet
  const spots = rankedSpots(top, TOWER_TYPES.cannon.range);
  let i = 0;
  while (s.status === 'playing' && s.wave < MAX_WAVES) {
    for (let again = true; again;) {
      again = false;
      const type = MIX_ARROW[s.towers.length % MIX_ARROW.length];
      if (i < spots.length && s.gold >= TOWER_TYPES[type].cost) { buildTower(s, type, spots[i].c, spots[i].r); i++; again = true; }
      else {
        let best = null;
        for (const t of s.towers) { const c = upgradeCost(t); if (c !== null && (!best || c < best.c)) best = { id: t.id, c }; }
        if (best && s.gold >= best.c) { upgradeTower(s, best.id); again = true; }
      }
    }
    startWave(s);
    for (let k = 0; k < Math.round(600 / dt) && s.waveActive && s.status === 'playing'; k++) update(s, dt);
  }
  return s;
}

// Blitz-Mix (Kanone, Pfeil, Blitz, Frost): gewinnt Welle 20 auf Wiese und Eiswelt mit mindestens 1 Leben, unabhängig vom Zeitschritt.
export const MIX_LIGHTNING = ['cannon', 'arrow', 'lightning', 'frost'];
// B-171: nur Kanone und Frost (keine Luftabwehr). Vor den neuen Gegnern gewann sie Wiese, Eiswelt und Zangenangriff
// ohne Lebensverlust (10 Leben, dt 1/30 und 1/60).
export const MIX_CANNON_FROST = ['cannon', 'cannon', 'frost', 'cannon'];
// Perfektes Spiel (Vorgabe: auf jeder Karte muss ein ganzer Durchlauf ohne Lebensverlust möglich sein).
// Optimierte, aber nachvollziehbare Strategie: Türme nur auf Plätze ohne Überhitzung, jeweils der Platz mit der besten
// Wegabdeckung für den Turmtyp; erst Kanone und Pfeil, dann früh Scharfschützen gegen Bosse und Trolle, dazu Frost und
// Blitz; mit Restgold das billigste Upgrade. Meteor auf den vordersten Gegner, sobald er die letzten 12 Kacheln erreicht,
// Kälteschock in den letzten 6 Kacheln; keine Reparatur. Auf dem Vulkan kommt der Scharfschütze als dritter Turm
// (der erste Boss in Welle 5 ist schneller), sonst die zweite Kanone (Zwei Fronten: viele Flitzer in Welle 4).
export const PERFECT_ORDER = ['cannon', 'arrow', 'lightning', 'sniper', 'frost', 'cannon', 'sniper']; // 27.11.: mit Aufrüsten
export const PERFECT_ORDER_VOLCANO = PERFECT_ORDER;
// B-125: Auf Zwei Fronten reicht seit der stärkeren Spätphase der Kanonen-Mix (mit Fähigkeiten) für ein perfektes Spiel,
// die Scharfschützen-Reihenfolge verliert dort Leben.
export const PERFECT_ORDER_TWIN = PERFECT_ORDER;
// Küstenwache: Boote im Wasser trifft nur die Kanone, deshalb viele Kanonen (gleiche Reihenfolge wie GOLD_ORDERS.kanone;
// Messung 06.12. Albtraum: std Welle 4 verloren, kanone Welle 20)
export const PERFECT_ORDER_COAST = ['cannon', 'arrow', 'cannon', 'sniper', 'frost', 'lightning', 'cannon'];

export function bestCoolSpot(state, rangeTiles, early = 0, type = null) {
  return rankedSpots(state, rangeTiles, true, early, type)[0] || null;
}

// Anzahl Türme, die das perfekte Spiel baut, bevor es aufrüstet
// 28.11. (nur eine Nekromantin in Welle 15): Wiese ab 20 Türmen aufrüsten; 99 (erst alle Plätze bebauen) kippte
// durch kleinste Änderungen in Lebensverlust in Welle 20, 20 gewinnt mit einer und zwei Nekromantinnen ohne Verlust
export const PERFECT_BASE = { default: 7, twin: 12, meadow: 20 };
// B-292: Strategie-Profil einer Karte: MAPS.<id>.balanceLike nennt eine Karte, deren Skript-Werte (PERFECT_BASE, Reihenfolge,
// GOLD_STRATEGY) mitgelten, z. B. für eine Kopie; ohne Eintrag zählt die Karte selbst (neue Karte: Standardwerte)
export const profileOf = (mapId) => MAPS[mapId]?.balanceLike ?? mapId;
// gold (Albtraum-Gold-Maßstab): hält die Gold-Bedingung der Karte ein (GOLD_CONDITIONS): verbotener Turm fällt aus der
// Reihenfolge, 'noAbilities' ohne Meteor und Kälteschock; verkauft wird ohnehin nie.
// opts (Gold-Suche): order = eigene Bau-Reihenfolge, early = Platzwahl nahe am Eingang (rankedSpots),
// target = Zielwahl aller Türme (TARGET_MODES, Standard des Spiels wenn leer).
export function perfectRun(mapId, dt, base = PERFECT_BASE[profileOf(mapId)] ?? PERFECT_BASE.default, mode = 'normal', gold = false, opts = {}) {
  const s = createGame({ mapId, mode, seed: ENDLESS_SIM_SEED });
  const cond = gold ? GOLD_CONDITIONS[mapId] : null;
  let order = opts.order ?? (profileOf(mapId) === 'volcano' ? PERFECT_ORDER_VOLCANO : profileOf(mapId) === 'twin' ? PERFECT_ORDER_TWIN : profileOf(mapId) === 'coast' ? PERFECT_ORDER_COAST : PERFECT_ORDER);
  if (cond?.kind === 'noTower') order = order.filter((type) => type !== cond.tower);
  let lost = 0;
  const perWave = [];
  while (s.status === 'playing' && s.wave < lastWave(mode)) {
    takeBonus(s);
    for (let again = true; again;) {
      again = false;
      // 27.11.: Aufrüsten zuerst (stärkste Spielweise): nach PERFECT_BASE Türmen erst alle voll aufrüsten, dann weiterbauen
      if (s.towers.length >= base) {
        let best = null;
        for (const t of s.towers) {
          const c = upgradeCost(t);
          if (c !== null && (!best || c < best.c)) best = { id: t.id, c };
        }
        if (best) { if (s.gold >= best.c) { upgradeTower(s, best.id); again = true; } continue; }
      }
      const type = order[s.towers.length % order.length];
      const spot = s.gold >= TOWER_TYPES[type].cost ? bestCoolSpot(s, TOWER_TYPES[type].range, opts.early ?? 0, type) : null;
      if (spot) {
        const res = buildTower(s, type, spot.c, spot.r);
        if (opts.target && res.ok) setTargetMode(s, res.tower.id, opts.target);
        again = true;
      }
    }
    const before = s.lives;
    perfectWave(s, dt, cond?.kind !== 'noAbilities');
    lost += before - s.lives;
    perWave.push(before - s.lives); // B-297: Verlust je Welle (für die Wellen-Vorlage)
  }
  assert.equal(s.abilities.repair.uses, 0, 'keine Reparatur');
  return { state: s, lost, perWave };
}

// Gold-Maßstab im Albtraum (30.11., Wunsch des Menschen: „Skript soll immer stark sein und die beste Strategie spielen“):
// goldSearch probiert alle Kombinationen aus Bau-Reihenfolge (GOLD_ORDERS), Türmen vor dem Aufrüsten (base) und Platzwahl
// (early, siehe rankedSpots) mit der Gold-Bedingung und liefert die beste (gewonnen ohne Verlust vor gewonnen vor Welle,
// weniger Verlust besser). Dauert rund eine Minute je Karte, deshalb nutzt der Test die gespeicherte beste Strategie
// GOLD_STRATEGY. Nach Änderungen an Albtraum-Werten neu suchen:
//   node -e "import('./tests/balance/sim.js').then(m => console.log(m.goldSearch('ice', 1/30)))"
export const GOLD_ORDERS = {
  std: PERFECT_ORDER,
  kanone: ['cannon', 'arrow', 'cannon', 'sniper', 'frost', 'lightning', 'cannon'],
  pfeil: ['arrow', 'cannon', 'sniper', 'arrow', 'lightning', 'frost', 'sniper'],
  sniper: ['cannon', 'sniper', 'arrow', 'sniper', 'frost', 'lightning', 'sniper'],
  frostfrueh: ['cannon', 'frost', 'arrow', 'sniper', 'cannon', 'frost', 'lightning'],
  kanonenfrost: ['cannon', 'cannon', 'frost', 'sniper', 'cannon', 'lightning', 'frost'],
  blitz: ['cannon', 'arrow', 'lightning', 'lightning', 'sniper', 'frost', 'cannon'],
};
export const GOLD_BASES = [7, 12, 15, 20];
export const GOLD_EARLY = [0, 1, 3];
const goldScore = (r) => (r.state.status === 'won' ? 1000 : r.state.wave * 10) - r.lost;
export function goldRun(mapId, dt, { order = 'std', base = 7, early = 0 } = {}, mode = 'nightmare') {
  return perfectRun(mapId, dt, base, mode, true, { order: GOLD_ORDERS[order], early });
}
export function goldSearch(mapId, dt, mode = 'nightmare') {
  let best = null;
  for (const order of Object.keys(GOLD_ORDERS)) for (const base of GOLD_BASES) for (const early of GOLD_EARLY) {
    const strategy = { order, base, early };
    const r = goldRun(mapId, dt, strategy, mode);
    if (!best || goldScore(r) > goldScore(best.run)) best = { strategy, run: r };
    if (r.state.status === 'won' && r.lost === 0) return { strategy, wave: r.state.wave, status: 'won', lost: 0 };
  }
  return { strategy: best.strategy, wave: best.run.state.wave, status: best.run.state.status, lost: best.run.lost };
}
// Beste Strategie je Karte aus goldSearch (30.11., Albtraum ohne Segen, weakCount 1.5, heavyHpCap 1.15, Troll 0.78/500,
// Oger 0.57, Nekromantin in Welle 20 später; Ergebnis dahinter)
export const GOLD_STRATEGY = {
  meadow: { order: 'kanone', base: 7, early: 0 }, // gewonnen ohne Verlust
  ice: { order: 'blitz', base: 7, early: 0 }, // gewonnen ohne Verlust
  fork: { order: 'std', base: 7, early: 0 }, // gewonnen ohne Verlust
  twin: { order: 'blitz', base: 20, early: 0 }, // Welle 20 verloren
  volcano: { order: 'std', base: 7, early: 1 }, // gewonnen ohne Verlust
  graveyard: { order: 'blitz', base: 7, early: 0 }, // gewonnen ohne Verlust
  coast: { order: 'kanone', base: 7, early: 0 }, // Albtraum Küstenwache 06.12.: Welle 20 verloren, 5 Leben (Wellen 10 und 20 lecken)
  race: { order: 'kanone', base: 7, early: 0 }, // B-277 (04.12.): Welle 20 verloren, 5 Leben verloren
};

// Eine Welle des perfekten Spiels: Meteor auf den vordersten Gegner in den letzten 12 Kacheln, Kälteschock in den letzten 6
function perfectWave(s, dt, abilities = true) {
  startWave(s);
  for (let k = 0; k < Math.round(600 / dt) && s.waveActive && s.status === 'playing'; k++) {
    update(s, dt);
    let front = null;
    for (const e of s.enemies) {
      const rest = enemyPath(s, e).length - e.dist;
      if (!front || rest < front.rest) front = { e, rest };
    }
    if (abilities && front && front.rest < 12 * TILE) {
      useAbility(s, 'meteor', front.e.x, front.e.y);
      if (front.rest < 6 * TILE) useAbility(s, 'freeze');
    }
  }
}

// B-239: Endlos-Modus, schnelle Schranke statt eines ganzen Laufs: das volle Brett einer Strategie (alle Plätze bebaut,
// alle Türme auf Höchststufe, Boni wie im Lauf alle 5 Wellen mit pickBonus) spielt nur die Endlos-Welle `wave`, mit
// vollen Leben. Ab etwa Welle 30 haben die Läufe so viel Gold, dass ihr Brett genau so aussieht; hält es eine Welle nicht,
// endet der Lauf spätestens dort. kind: 'perfect' (Reihenfolge und Fähigkeiten wie perfectRun) oder eine Bau-Reihenfolge
// (Plätze wie playTracked). Liefert die verlorenen Leben und den Zustand.
export function endlessBoardWave(kind, mapId, wave, dt) {
  const s = createGame({ mapId, mode: 'endless', seed: ENDLESS_SIM_SEED });
  s.gold = Infinity;
  if (kind === 'perfect') {
    for (let spot = bestCoolSpot(s, TOWER_TYPES[PERFECT_ORDER[0]].range); spot;) {
      buildTower(s, PERFECT_ORDER[s.towers.length % PERFECT_ORDER.length], spot.c, spot.r);
      spot = bestCoolSpot(s, TOWER_TYPES[PERFECT_ORDER[s.towers.length % PERFECT_ORDER.length]].range);
    }
  } else {
    for (const p of rankedSpots(s, TOWER_TYPES.cannon.range)) buildTower(s, kind[s.towers.length % kind.length], p.c, p.r);
  }
  for (const t of s.towers) while (upgradeCost(t) !== null) upgradeTower(s, t.id);
  for (let w = ENDLESS.bonus.every; w < wave; w += ENDLESS.bonus.every) {
    s.wave = w;
    s.bonusOffer = bonusOfferFor(s.seed, w, s.bonuses);
    takeBonus(s);
  }
  s.wave = wave - 1;
  const before = s.lives;
  if (kind === 'perfect') perfectWave(s, dt);
  else {
    startWave(s);
    for (let k = 0; k < Math.round(600 / dt) && s.waveActive && s.status === 'playing'; k++) update(s, dt);
  }
  return { lost: before - s.lives, state: s };
}

// 27.11.: Strategie "Aufrüsten zuerst" ohne Fähigkeiten (so spielen gute Spieler): erst `base` Türme bauen,
// dann jeden Turm voll aufrüsten, erst danach weiterbauen.
export const MIX_MAX = ['arrow', 'cannon', 'lightning', 'frost', 'sniper'];
export function maxFirstRun(order, dt, mapId = 'meadow', base = 5) {
  const s = createGame({ mapId });
  const spots = rankedSpots(s, TOWER_TYPES.cannon.range);
  let i = 0;
  while (s.status === 'playing' && s.wave < MAX_WAVES) {
    for (let again = true; again;) {
      again = false;
      const up = s.towers.length >= Math.min(base, i + 1) ? s.towers.find((t) => upgradeCost(t) !== null) : null;
      if (up) { if (s.gold >= upgradeCost(up)) { upgradeTower(s, up.id); again = true; } continue; }
      const type = order[s.towers.length % order.length];
      if (i < spots.length && s.gold >= TOWER_TYPES[type].cost) { buildTower(s, type, spots[i].c, spots[i].r); i++; again = true; }
    }
    startWave(s);
    for (let k = 0; k < Math.round(600 / dt) && s.waveActive && s.status === 'playing'; k++) update(s, dt);
  }
  return s;
}

// B-292: Karten für eine Balancing-Simulation: alle Karten aus MAPS ohne die, die sie per MAPS.<id>.balanceSkip auslassen.
// ids: Ausgangsliste (Standard: alle Karten).
export function balanceMaps(key, ids = Object.keys(MAPS)) {
  return ids.filter((id) => !MAPS[id].balanceSkip?.includes(key));
}

// B-297: Wellen-Vorlage für eine neue Karte. Alle Karten teilen dieselben Wellen (waveFor); die Karte unterscheidet sich
// durch Weglänge und die Modifikatoren enemySpeed/enemyHp. Die Vorlage nimmt die Karte mit der ähnlichsten Weglänge
// (ohne balanceSkip 'perfect') und skaliert deren Gegnertempo mit dem Längenverhältnis, damit die Laufzeit über den Weg
// gleich bleibt; enemyHp wird übernommen. Nur ein Startwert: der Spieltest des Menschen bleibt der Maßstab.
//
// Nutzung (neue Karte erst mit einfachem Weg in MAPS eintragen, dann):
//   node -e "import('./tests/balance/sim.js').then(m => console.log(m.waveTemplate('neu')))"   // Startwerte für modifiers
//   node -e "import('./tests/balance/sim.js').then(m => console.log(m.formatWaveReport(m.waveReport('neu', 1/30))))" // Tabelle
// Die Tabelle nutzt das stärkste Skript (perfectRun mit Profil der Karte; mit mode 'nightmare' goldRun mit GOLD_STRATEGY,
// sonst goldSearch) und zeigt je Wellenabschnitt den Verlust der Karte gegen die Zielkurve (= Verlust derselben Strategie
// auf der Vorlagenkarte, oder opts.target). Positive Abweichung = die neue Karte ist dort härter. Danach enemySpeed/enemyHp
// in config.js anpassen und erneut messen.
export const WAVE_SEGMENTS = [[1, 5], [6, 10], [11, 15], [16, 20]];
export const pathTiles20 = (mapId) => Math.round((createGame({ mapId }).path.length / TILE) * 10) / 10;
export function similarMap(mapId, ids = balanceMaps('perfect')) {
  const len = pathTiles20(mapId);
  const dist = (id) => Math.abs(Math.log(pathTiles20(id) / len));
  return ids.filter((id) => id !== mapId).reduce((best, id) => (best === null || dist(id) < dist(best) ? id : best), null);
}
export function waveTemplate(mapId, refId = similarMap(mapId)) {
  const ref = MAPS[refId].modifiers ?? {};
  const ratio = pathTiles20(mapId) / pathTiles20(refId);
  const round2 = (x) => Math.round(x * 100) / 100;
  return { ref: refId, pathTiles: pathTiles20(mapId), refPathTiles: pathTiles20(refId), enemySpeed: round2((ref.enemySpeed ?? 1) * ratio), enemyHp: ref.enemyHp ?? 1 };
}
export const sumSegments = (perWave, segments = WAVE_SEGMENTS) => segments.map(([a, b]) => perWave.slice(a - 1, b).reduce((x, y) => x + y, 0));
// Verlust je Welle der stärksten Strategie einer Karte
function strongestLost(mapId, dt, mode) {
  if (mode === 'nightmare') {
    const strategy = GOLD_STRATEGY[profileOf(mapId)] ?? goldSearch(mapId, dt, mode).strategy;
    return goldRun(mapId, dt, strategy, mode).perWave;
  }
  return perfectRun(mapId, dt, undefined, mode).perWave;
}
export function waveReport(mapId, dt, { ref = similarMap(mapId), mode = 'normal', target } = {}) {
  const sim = sumSegments(strongestLost(mapId, dt, mode));
  const goal = target ?? sumSegments(strongestLost(ref, dt, mode));
  return { mapId, ref, template: waveTemplate(mapId, ref), rows: WAVE_SEGMENTS.map(([a, b], i) => ({ segment: `${a}-${b}`, target: goal[i], sim: sim[i], diff: sim[i] - goal[i] })) };
}
export function formatWaveReport(r) {
  const t = r.template;
  const head = `Karte ${r.mapId} (Weg ${t.pathTiles}) nach Vorlage ${r.ref} (Weg ${t.refPathTiles}): enemySpeed ${t.enemySpeed}, enemyHp ${t.enemyHp}`;
  const rows = r.rows.map((x) => `${x.segment.padEnd(8)}${String(x.target).padStart(4)}${String(x.sim).padStart(6)}  ${(x.diff > 0 ? '+' : '') + x.diff}`);
  return [head, 'Wellen   Ziel   Sim  Abw.', ...rows].join('\n');
}
