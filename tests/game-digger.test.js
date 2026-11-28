// B-213: Totengräber gräbt an Grabhügeln Skelette aus (nur Karte graveyard, ab Welle 7)
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, spawnEnemy, update, enemyPath } from '../src/game.js';
import { MAPS, ENEMY_TYPES, TILE, MAX_WAVES, waveFor, newEnemyCount } from '../src/config.js';
import { pathTiles, distanceAt } from '../src/path.js';

const D = ENEMY_TYPES.digger;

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
    assert.deepEqual([D.hp, D.speed, D.reward, D.leak, D.digTime, D.digCount], [160, 0.9, 10, 2, 2, 3]);
  });

  test('erscheint nur auf graveyard und erst ab Welle 7', () => {
    for (let w = 1; w <= MAX_WAVES; w++) {
      const n = waveFor(w, 'graveyard').filter((x) => x.type === 'digger').length;
      assert.equal(n > 0, w >= 7, `Welle ${w}`);
      assert.equal(n, newEnemyCount('digger', w, 'graveyard'));
      for (const id of Object.keys(MAPS)) {
        if (id !== 'graveyard') assert.equal(waveFor(w, id).filter((x) => x.type === 'digger').length, 0, `${id} Welle ${w}`);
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
