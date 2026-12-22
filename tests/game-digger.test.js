// B-213: Totengräber gräbt an Grabhügeln Skelette aus (nur Karte graveyard, ab Welle 7)
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, spawnEnemy, update, enemyPath, canBuild, buildTower } from '../src/game.js';
import { MAPS, ENEMY_TYPES, NEW_ENEMY_WAVES, TILE, MAX_WAVES, waveFor, newEnemyCount } from '../src/config.js';
import { pathTiles, distanceAt } from '../src/path.js';

const D = ENEMY_TYPES.digger;
// B-367: Friedhof plus fünf Karten mit eigenen Grabstellen
const DIGGER_MAPS = ['graveyard', 'mine', 'ice', 'volcano', 'pirates', 'fork'];

// Spiel auf graveyard ohne Wellengegner und Friedhof-Trupps, ein Totengräber kurz vor dem ersten Hügel
function withDigger() {
  const s = createGame({ mapId: 'graveyard' });
  s.waveActive = true;
  s.wave = 7;
  s.graveyards = [];
  const e = spawnEnemy(s, 'digger', 7, 0);
  const m = s.graveMounds[0];
  e.dist = distanceAt(enemyPath(s, e), m.x, m.y) - 0.2 * TILE;
  return { s, e, m };
}
const run = (s, secs, dt = 0.05) => { for (let t = 0; t < secs - 1e-9; t += dt) update(s, dt); };
const skeletons = (s) => s.enemies.filter((x) => x.type === 'skeleton');

describe('B-213 Totengräber', () => {
  test('Werte grob wie freigegeben', () => {
    assert.deepEqual([D.hp, D.speed, D.reward, D.leak, D.digTime, D.digCount], [450, 0.9, 10, 2, 2, 3]);
  });

  test('erscheint nur auf den Karten aus NEW_ENEMY_WAVES.digger.maps und erst ab Welle 7', () => {
    for (let w = 1; w <= MAX_WAVES; w++) {
      const n = waveFor(w, 'graveyard').filter((x) => x.type === 'digger').length;
      assert.equal(n > 0, w >= 7, `Welle ${w}`);
      assert.equal(n, newEnemyCount('digger', w, 'graveyard'));
      for (const id of Object.keys(MAPS)) {
        if (!DIGGER_MAPS.includes(id)) assert.equal(waveFor(w, id).filter((x) => x.type === 'digger').length, 0, `${id} Welle ${w}`);
      }
    }
  });

  test('Grabhügel liegen auf Wegkacheln des Hauptwegs, nicht auf Friedhofkacheln', () => {
    const way = pathTiles(MAPS.graveyard.waypoints);
    const yard = new Set(MAPS.graveyard.graveyards.flatMap((g) => g.tiles.map(([c, r]) => `${c},${r}`)));
    assert.equal(MAPS.graveyard.graveMounds.length, 3);
    for (const [c, r, side] of MAPS.graveyard.graveMounds) {
      assert.ok(way.has(`${c},${r}`), `${c},${r} auf dem Weg`);
      assert.ok(!yard.has(`${c},${r}`), `${c},${r} kein Friedhof`);
      assert.ok(['up', 'down', 'left', 'right'].includes(side));
    }
  });

  test('hält am Hügel digTime Sekunden, gräbt dann 3 Skelette aus und läuft weiter', () => {
    const { s, e, m } = withDigger();
    run(s, 0.4);
    assert.equal(m.state, 'digging');
    assert.ok(e.digT != null);
    const stop = e.dist;
    run(s, D.digTime - 0.5);
    assert.equal(e.dist, stop, 'steht beim Graben');
    assert.equal(skeletons(s).length, 0, 'vor dem Ende keine Skelette');
    run(s, 0.5);
    assert.equal(m.state, 'open');
    assert.equal(skeletons(s).length, D.digCount);
    run(s, 0.5);
    assert.ok(e.dist > stop, 'läuft weiter');
    assert.equal(e.digT, null);
  });

  test('Skelette erscheinen am Grabhügel und laufen den Weg weiter', () => {
    const { s, m } = withDigger();
    run(s, D.digTime + 0.5);
    const sk = skeletons(s);
    assert.equal(sk.length, 3);
    for (const x of sk) {
      assert.ok(Math.hypot(x.x - m.x, x.y - m.y) <= TILE, 'am Hügel');
      assert.equal(x.lane, 0);
      assert.ok(x.summoned);
    }
    const before = sk.map((x) => x.dist);
    run(s, 1);
    sk.forEach((x, i) => assert.ok(x.dist > before[i], 'läuft weiter'));
  });

  test('vor dem Graben getötet: 0 Skelette, Hügel bleibt zu (Schaufel steckt)', () => {
    const { s, e, m } = withDigger();
    run(s, 0.4);
    assert.equal(m.state, 'digging');
    e.hp = 0;
    s.enemies = s.enemies.filter((x) => x !== e);
    run(s, D.digTime + 1);
    assert.equal(skeletons(s).length, 0);
    assert.equal(m.state, 'stuck');
  });

  test('eingefroren: Graben hält an', () => {
    const { s, e } = withDigger();
    run(s, 0.4);
    const t = e.digT;
    e.frozenUntil = s.time + 1;
    run(s, 0.9);
    assert.equal(e.digT, t);
  });

  test('gräbt nur einmal; nächster Totengräber nimmt den nächsten zugeschütteten Hügel', () => {
    const { s, e } = withDigger();
    run(s, D.digTime + 0.5);
    assert.ok(e.dug);
    const e2 = spawnEnemy(s, 'digger', 7, 0);
    e2.dist = distanceAt(enemyPath(s, e2), s.graveMounds[0].x, s.graveMounds[0].y) - 0.2 * TILE;
    run(s, 0.4);
    assert.equal(e2.digT ?? null, null, 'offener Hügel: kein Halt');
    assert.equal(s.graveMounds[1].state, 'closed');
  });

  test('neue Welle schüttet die Hügel wieder zu', async () => {
    const { startWave } = await import('../src/game.js');
    const { s } = withDigger();
    run(s, D.digTime + 0.5);
    s.waveActive = false;
    s.spawnQueue = [];
    startWave(s);
    assert.ok(s.graveMounds.every((m) => m.state === 'closed'));
  });

  test('Karten ohne graveMounds: keine Hügel, Totengräber läuft durch', () => {
    const s = createGame({ mapId: 'meadow' });
    assert.deepEqual(s.graveMounds, []);
    s.waveActive = true;
    const e = spawnEnemy(s, 'digger', 7, 0);
    run(s, 2);
    assert.equal(e.digT ?? null, null);
    assert.ok(e.dist > 0);
  });

  test('B-247: ausgegrabene Skelette laufen digSpeed (0,6) mal enemySpeed', () => {
    assert.equal(D.digSpeed, 0.6);
    for (const mod of [1, 1.15]) {
      const { s } = withDigger();
      s.modifiers = { ...(s.modifiers || {}), enemySpeed: mod };
      run(s, D.digTime + 0.5);
      const sk = skeletons(s);
      assert.equal(sk.length, D.digCount);
      for (const x of sk) assert.ok(Math.abs(x.speed - 0.6 * mod) < 1e-9);
    }
  });
});

describe('B-367 Totengräber auf mehr Karten', () => {
  const NEW = ['mine', 'ice', 'volcano', 'pirates', 'fork'];

  test('Karten stehen in NEW_ENEMY_WAVES.digger.maps, ab Welle 7 gibt es dort Totengräber', () => {
    assert.deepEqual([...NEW_ENEMY_WAVES.digger.maps].sort(), [...NEW, 'graveyard'].sort());
    for (const id of NEW) {
      assert.equal(waveFor(6, id).filter((x) => x.type === 'digger').length, 0, `${id} Welle 6`);
      assert.ok(waveFor(MAX_WAVES, id).some((x) => x.type === 'digger'), `${id} Spätwelle`);
    }
  });

  test('je Karte 3 Hügel auf dem Weg, Nachbarkachel frei und bebaubar', () => {
    const SIDE = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
    for (const id of NEW) {
      // Erntefest (fork) hat zwei Eingänge: ein Hügel liegt nur auf dem Zweitweg
      const way = new Set([MAPS[id].waypoints, ...(id === 'fork' ? MAPS[id].extraPaths : [])].flatMap((p) => [...pathTiles(p)]));
      const s = createGame({ mapId: id });
      assert.equal(MAPS[id].graveMounds.length, 3, id);
      for (const [c, r, side] of MAPS[id].graveMounds) {
        assert.ok(way.has(`${c},${r}`), `${id} ${c},${r} auf dem Weg`);
        const [dx, dy] = SIDE[side];
        const n = [c + dx, r + dy];
        assert.ok(!s.blocked.has(`${n}`) && !s.obstacles?.has(`${n}`) && !(s.tunnelTiles?.has?.(`${n}`)), `${id} Nachbar ${n} frei`);
        assert.equal(s.towers.length, 0);
      }
      // Hügel kosten keine Bauplätze: Nachbarkachel bleibt baubar
      for (const [c, r, side] of MAPS[id].graveMounds) {
        const [dx, dy] = SIDE[side];
        assert.ok(canBuild(s, c + dx, r + dy).ok, `${id} Nachbar baubar`);
      }
    }
  });

  test('Totengräber hält an jedem Hügel auf seinem Weg, gräbt 3 Skelette aus', () => {
    for (const id of NEW) {
      // Mine: Totengräber fest auf dem Hauptweg (MAPS.mine.lanes), Fork: gemeinsamer Wegabschnitt, beide Wege
      const lanes = id === 'fork' ? 2 : 1;
      for (let lane = 0; lane < lanes; lane++) {
        for (let k = 0; k < 3; k++) {
          const s = createGame({ mapId: id });
          s.waveActive = true;
          s.wave = 7;
          const e = spawnEnemy(s, 'digger', 7, lane);
          const m = s.graveMounds[k];
          const d = distanceAt(enemyPath(s, e), m.x, m.y);
          if (d == null) continue; // Hügel am anderen Eingang (fork)
          e.dist = d - 0.2 * TILE;
          run(s, 0.4);
          assert.equal(m.state, 'digging', `${id} lane ${lane} Hügel ${k}`);
          run(s, D.digTime + 0.5);
          assert.equal(m.state, 'open', `${id} lane ${lane} Hügel ${k} offen`);
          assert.equal(skeletons(s).filter((x) => x.summoned).length, D.digCount, `${id} lane ${lane} Hügel ${k}`);
        }
      }
    }
  });
});

describe('Totengräber: Hügel gleich am Anfang', () => {
  test('auf jeder Totengräber-Karte liegt auf jedem Weg ein Hügel höchstens 4 Kacheln hinter dem Eingang', () => {
    for (const id of DIGGER_MAPS) {
      const s = createGame({ mapId: id });
      const lanes = MAPS[id].lanes?.digger === 0 ? 1 : s.paths.length - (s.graveyards?.length ?? 0);
      for (let lane = 0; lane < lanes; lane++) {
        const e = spawnEnemy(s, 'digger', 7, lane);
        const path = enemyPath(s, e);
        const first = Math.min(...s.graveMounds.map((m) => distanceAt(path, m.x, m.y) ?? Infinity));
        assert.ok(first <= 4 * TILE + 1e-9, `${id} Weg ${lane}: ${first / TILE} Kacheln`);
      }
    }
  });
});

describe('Totengräber: Schaufel-Schild', () => {
  // gleicher Turm, gleicher Gegner an gleicher Stelle: Verlust an HP nach 2 s
  function lossAfter(setup) {
    const s = createGame({ mapId: 'graveyard' });
    s.waveActive = true;
    s.wave = 7;
    s.graveyards = [];
    s.graveMounds = []; // nur der Schild zählt, kein Halt zum Graben an der Teststelle
    s.gold = 9999;
    const e = spawnEnemy(s, 'digger', 7, 0);
    e.dist = 3 * TILE;
    setup(s, e);
    let placed = false;
    for (let c = 0; c < 20 && !placed; c++) for (let r = 0; r < 14 && !placed; r++) {
      const x = (c + 0.5) * TILE, y = (r + 0.5) * TILE;
      if (Math.hypot(x - e.x, y - e.y) < 2 * TILE && canBuild(s, c, r).ok) placed = buildTower(s, 'arrow', c, r).ok;
    }
    assert.ok(placed, 'Turm gebaut');
    const hp0 = e.hp;
    for (let t = 0; t < 2; t += 0.05) update(s, 0.05);
    return hp0 - e.hp;
  }

  test('Werte', () => {
    assert.equal(D.walkGuard, 0.4);
  });

  test('auf dem Weg nimmt er weniger Schaden als nach dem Graben', () => {
    const guarded = lossAfter(() => {});
    const open = lossAfter((s, e) => { e.dug = true; });
    assert.ok(open > 0 && guarded > 0, 'beide werden getroffen');
    assert.ok(guarded < open * 0.75, `mit Schild ${guarded} < ohne ${open}`);
  });
});
