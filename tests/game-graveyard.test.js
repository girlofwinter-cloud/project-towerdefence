// B-210: Friedhof-Spawns (Nebenwege mit Start mitten auf der Karte)
import { test, describe, before, after } from 'node:test';
import { NIGHTMARE as SURCHARGE } from '../src/config.js';
SURCHARGE.active = true; // B-394: die Albtraum-Aufschläge sind im Spiel aus; diese Datei prüft sie weiterhin
import assert from 'node:assert/strict';
import { createGame, startWave, planLanes, canBuild, update, spawnEnemy } from '../src/game.js';
import { MAPS, DEFAULT_MAP_ID, GRAVEYARD, TILE, waveFor } from '../src/config.js';
import { pointAt } from '../src/path.js';
import { riseProgress } from '../src/render-digger.js';

const ID = 'graveyardTest';
let gy;

// Freie senkrechte Strecke aus drei Kacheln auf der Standardkarte suchen
function freeColumn() {
  const s = createGame({ mapId: DEFAULT_MAP_ID });
  for (let c = 0; c < 20; c++) for (let r = 1; r < 10; r++) {
    if ([0, 1, 2, 3].every((d) => canBuild(s, c, r + d).ok)) return [c, r];
  }
  throw new Error('kein Platz');
}

before(() => {
  const [c, r] = freeColumn();
  gy = { tiles: [[c, r]], waypoints: [[c, r + 1], [c, r + 3]] };
  MAPS[ID] = { ...MAPS[DEFAULT_MAP_ID], graveyards: [gy] };
});
after(() => { delete MAPS[ID]; });

const skeletons = (s) => s.enemies.filter((e) => e.lane === s.graveyards[0].lane);

// Welle starten und nur die Friedhof-Trupps beobachten (Wellengegner bleiben in der Warteschlange stehen)
function atWave(wave) {
  const s = createGame({ mapId: ID });
  s.wave = wave - 1;
  startWave(s);
  s.spawnQueue = s.spawnQueue.map((e) => ({ ...e, at: 1e9 }));
  return s;
}

function runFor(s, seconds, dt = 1 / 60) {
  const steps = Math.round(seconds / dt);
  for (let i = 0; i < steps; i++) update(s, dt);
}

describe('Friedhof-Spawns (B-210)', () => {
  test('Friedhof-Weg hängt hinter den Eingängen, Kacheln nicht bebaubar', () => {
    const s = createGame({ mapId: ID });
    assert.equal(s.entranceCount, 1);
    assert.equal(s.paths.length, 2);
    assert.equal(s.graveyards[0].lane, 1);
    assert.equal(canBuild(s, ...gy.tiles[0]).ok, false);
    assert.equal(canBuild(s, ...gy.waypoints[1]).ok, false);
  });

  test('nach interval genau ein Trupp aus size Skeletten am ersten Wegpunkt', () => {
    const s = atWave(GRAVEYARD.fromWave);
    runFor(s, GRAVEYARD.interval - 0.1);
    assert.equal(skeletons(s).length, 0);
    runFor(s, 0.2);
    assert.equal(skeletons(s).length, 1);
    const start = pointAt(s.paths[1], 0);
    assert.equal(start.x, gy.waypoints[0][0] * TILE + TILE / 2);
    assert.equal(start.y, gy.waypoints[0][1] * TILE + TILE / 2);
    assert.ok(skeletons(s).every((e) => e.type === GRAVEYARD.type));
    // Weg ist kurz: alle je gesehenen Skelette zählen (frühe können schon durch sein)
    const seen = new Set(skeletons(s).map((e) => e.id));
    for (let i = 0; i < Math.round(GRAVEYARD.spacing * GRAVEYARD.size * 60); i++) {
      update(s, 1 / 60);
      for (const e of skeletons(s)) seen.add(e.id);
    }
    assert.equal(seen.size, GRAVEYARD.size);
  });

  test('keine Trupps vor fromWave', () => {
    const s = atWave(GRAVEYARD.fromWave - 1);
    runFor(s, GRAVEYARD.interval * 2);
    assert.equal(skeletons(s).length, 0);
  });

  test('keine Trupps ohne laufende Welle', () => {
    const s = createGame({ mapId: ID });
    s.wave = GRAVEYARD.fromWave;
    runFor(s, GRAVEYARD.interval * 2);
    assert.equal(s.enemies.length, 0);
  });

  test('spawnQueue leer, aber Wellengegner lebt: Trupp kommt', () => {
    const s = atWave(GRAVEYARD.fromWave);
    s.autoWave = false;
    s.spawnQueue = [];
    // einen langsamen Wellengegner auf Lane 0 einsetzen
    const slow = { id: -1, type: 'x', lane: 0, dist: 0, x: 0, y: 0, hp: 1e9, maxHp: 1e9, speed: 0, slowUntil: 0, slowFactor: 1, leak: 1, reward: 0 };
    s.enemies = [slow];
    runFor(s, GRAVEYARD.interval + 0.1);
    assert.ok(skeletons(s).length >= 1);
    assert.equal(s.waveActive, true);
  });

  test('nur Trupp-Skelette übrig: kein neuer Trupp, Welle endet nach deren Tod', () => {
    const s = atWave(GRAVEYARD.fromWave);
    s.autoWave = false;
    runFor(s, GRAVEYARD.interval + 0.05);
    s.spawnQueue = [];
    s.enemies = s.enemies.filter((e) => e.lane >= s.entranceCount);
    const seen = new Set();
    for (let i = 0; i < Math.round(GRAVEYARD.interval * 3 * 60); i++) {
      update(s, 1 / 60);
      for (const e of skeletons(s)) seen.add(e.id);
    }
    assert.ok(seen.size <= GRAVEYARD.size);
    assert.equal(s.enemies.length, 0);
    assert.equal(s.waveActive, false);
  });

  test('Welle endet nicht, solange ein Trupp aussteht', () => {
    const s = atWave(GRAVEYARD.fromWave);
    runFor(s, GRAVEYARD.interval + 0.05);
    s.spawnQueue = [];
    s.enemies = [];
    update(s, 0.01);
    assert.equal(s.waveActive, true);
  });

  test('Wellengegner landen nie auf Friedhof-Lanes', () => {
    const s = createGame({ mapId: ID });
    for (let w = 1; w <= 20; w++) {
      assert.ok(planLanes(s, waveFor(w, ID), w).every((e) => (e.lane ?? 0) < s.entranceCount));
    }
  });

  test('B-211: Nachtfriedhof hat einen Eingang und zwei Friedhof-Wege, Friedhofkacheln nicht bebaubar', () => {
    const s = createGame({ mapId: 'graveyard' });
    assert.equal(s.entranceCount, 1);
    assert.equal(s.paths.length, 3);
    assert.equal(s.graveyards.length, 2);
    for (const g of MAPS.graveyard.graveyards) for (const [c, r] of g.tiles) assert.equal(canBuild(s, c, r).ok, false, `${c},${r}`);
  });

  test('Karten ohne graveyards unverändert', () => {
    for (const id of Object.keys(MAPS)) {
      if (id === ID || MAPS[id].graveyards) continue; // B-211: Karten mit Friedhöfen (graveyard) prüfen die Tests oben
      const s = createGame({ mapId: id });
      const extra = (MAPS[id].extraPaths || []).length;
      assert.equal(s.paths.length, MAPS[id].wind ? 4 : 1 + extra); // Windkreis: vier Kombinationen der Ringhälften, ein Eingang
      assert.equal(s.entranceCount, MAPS[id].wind ? 1 : s.paths.length);
      assert.deepEqual(s.graveyards, []);
      if (MAPS[id].wind) continue; // Wegwahl des Windkreises: tests/windkreis.test.js
      const list = waveFor(5, id);
      const plain = { ...s, entranceCount: undefined };
      assert.deepEqual(planLanes(s, list, 5), planLanes(plain, list, 5));
    }
  });
});

// B-211: Mündet ein Friedhof-Weg auf dem Hauptweg, läuft das Skelett bis zum Ausgang weiter und kostet erst dort ein Leben
test('B-211: Skelett vom mündenden Friedhof läuft bis zum Ausgang, nicht nur bis zur Mündung', async () => {
  const { joinMainPath, spawnEnemy } = await import('../src/game.js');
  const { START_LIVES } = await import('../src/config.js');
  const main = MAPS.graveyard.waypoints;
  assert.deepEqual(joinMainPath([[12, 3], [9, 3]], main), [[12, 3], [9, 3], [9, 4], [3, 4], [3, 11], [10, 11], [10, 8], [16, 8], [16, 12], [20, 12]]);
  assert.deepEqual(joinMainPath([[2, 13], [6, 13], [6, 11]], main).slice(2), [[6, 11], [10, 11], [10, 8], [16, 8], [16, 12], [20, 12]]);
  assert.deepEqual(joinMainPath([[0, 5], [0, 7]], main), [[0, 5], [0, 7]], 'ohne Mündung unverändert');
  const s = createGame({ mapId: 'graveyard' });
  const lane = s.graveyards[1].lane;
  const end = s.paths[0].points.at(-1);
  assert.deepEqual(s.paths[lane].points.at(-1), end, 'Lauf-Pfad endet am Ausgang');
  const shortLen = 4 * TILE + 2 * TILE; // [2,13] -> [6,13] -> [6,11]
  spawnEnemy(s, 'skeleton', 1, lane);
  const e = s.enemies[0];
  let passed = false;
  for (let k = 0; k < 60 * 120 && s.enemies.includes(e); k++) {
    update(s, 1 / 60);
    if (s.enemies.includes(e) && e.dist > shortLen + TILE) { passed = true; assert.equal(s.lives, START_LIVES, 'an der Mündung kein Leben verloren'); }
  }
  assert.ok(passed, 'Skelett läuft über die Mündung hinaus');
  assert.equal(s.lives, START_LIVES - 1, 'am Ausgang ein Leben verloren');
});

// B-215: Auf dem Nachtfriedhof keine Glutlinge und Fledermäuse (normal und Albtraum), andere Karten unverändert
describe('Nachtfriedhof ohne Glutling und Fledermaus (B-215)', () => {
  const mods = (mode) => {
    const m = createGame({ mapId: 'graveyard', mode }).modifiers || {};
    return m.eliteBonus || m.eliteEarlier ? { eliteBonus: m.eliteBonus, eliteEarlier: m.eliteEarlier } : {};
  };
  test('Wellen 1-20 enthalten weder ember noch bat', () => {
    assert.deepEqual(MAPS.graveyard.excludeEnemies, ['ember', 'bat']);
    for (const mode of ['normal', 'nightmare']) {
      for (let w = 1; w <= 20; w++) {
        const types = waveFor(w, 'graveyard', mods(mode)).map((e) => e.type);
        assert.ok(!types.includes('ember') && !types.includes('bat'), `${mode} Welle ${w}`);
      }
    }
  });
  test('Karten ohne Schlüssel behalten ember und bat', () => {
    for (const id of Object.keys(MAPS).filter((k) => !MAPS[k].excludeEnemies)) {
      const types = new Set();
      for (let w = 1; w <= 20; w++) for (const e of waveFor(w, id)) types.add(e.type);
      if ((MAPS[id].newEnemyScale?.bat ?? 1) > 0) assert.ok(types.has('bat'), id);
      if ((MAPS[id].newEnemyScale?.ember ?? 1) > 0) assert.ok(types.has('ember'), id);
    }
  });
  test('Albtraum-Nekromantin beschwört auf dem Nachtfriedhof keine Fledermäuse', () => {
    const s = createGame({ mapId: 'graveyard', mode: 'nightmare' });
    s.waveActive = true;
    const n = spawnEnemy(s, 'necro', 10);
    n.dist = 5 * TILE; n.speed = 0;
    n.summonAt = s.time;
    update(s, 1e-3);
    assert.ok(s.enemies.some((e) => e.summoned));
    assert.equal(s.enemies.filter((e) => e.type === 'bat').length, 0);
  });

  test('B-247: Trupp-Skelette laufen GRAVEYARD.speed (0,6) mal enemySpeed und steigen aus dem Boden', () => {
    assert.equal(GRAVEYARD.speed, 0.6);
    for (const mod of [1, 1.15]) {
      const s = atWave(GRAVEYARD.fromWave);
      s.modifiers = { ...(s.modifiers || {}), enemySpeed: mod };
      runFor(s, GRAVEYARD.interval + 0.1);
      const [sk] = skeletons(s);
      assert.ok(Math.abs(sk.speed - 0.6 * mod) < 1e-9);
      assert.ok(sk.riseAt > 0 && sk.riseAt <= s.time);
      assert.equal(sk.riseIdx, 0);
      assert.ok(riseProgress(sk, sk.riseAt + 0.1) < 1, 'steigt noch auf');
      assert.equal(riseProgress(sk, sk.riseAt + 0.1, true), 1, 'reduced motion: sofort ganz da');
      assert.equal(riseProgress(sk, sk.riseAt + 1), 1);
    }
  });

  test('B-247: beschworene Skelette (Nekromantin) bleiben bei 0,9', () => {
    const s = createGame({ mapId: ID });
    const sk = spawnEnemy(s, 'skeleton', 5, 0);
    assert.equal(sk.speed, 0.9);
    assert.equal(sk.riseAt, undefined);
  });
});

// Spieler-Feedback: Skelett-Trupps im Normalmodus seltener, Albtraum behält den kurzen Takt
describe('Friedhof-Takt je Modus', () => {
  test('Normal nutzt interval, Albtraum intervalNightmare; Normal seltener', () => {
    assert.ok(GRAVEYARD.interval > GRAVEYARD.intervalNightmare);
    assert.equal(createGame({ mapId: ID }).graveyards[0].timer, GRAVEYARD.interval);
    assert.equal(createGame({ mapId: ID, mode: 'nightmare' }).graveyards[0].timer, GRAVEYARD.intervalNightmare);
  });

  test('Albtraum: Trupp nach intervalNightmare, zweiter Trupp nach weiterem intervalNightmare', () => {
    const s = createGame({ mapId: ID, mode: 'nightmare' });
    s.wave = GRAVEYARD.fromWave - 1;
    startWave(s);
    s.spawnQueue = s.spawnQueue.map((e) => ({ ...e, at: 1e9 }));
    assert.equal(s.graveyards[0].timer, GRAVEYARD.intervalNightmare);
    runFor(s, GRAVEYARD.intervalNightmare + 0.05);
    assert.equal(s.graveyards[0].queue.length + skeletons(s).length, GRAVEYARD.size);
    assert.ok(Math.abs(s.graveyards[0].timer - (GRAVEYARD.intervalNightmare - 0.05)) < 0.02);
  });
});
