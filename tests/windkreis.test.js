import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS, WIND, COLS, ROWS, TILE, START_GOLD, waveFor } from '../src/config.js';
import { createGame, canBuild, spawnEnemy, startWave, update, turnWind, windStoneAt, windAnnounced, planLanes, enemyPath } from '../src/game.js';
import { pointAt, pathTiles, distanceAt } from '../src/path.js';

Object.assign(MAPS, DRAFT_MAPS); // wie die Testseite
const game = () => createGame({ mapId: 'windkreis', seed: 1 });
const mid = (n) => (n + 0.5) * TILE;
const at = (path, c, r) => distanceAt(path, mid(c), mid(r));
const run = (s, seconds) => { for (let t = 0; t < seconds - 1e-9; t += 0.02) update(s, 0.02); };
// Gegner an Strecke dist, der einen Schritt lang läuft
function put(s, dist, speed = 0) {
  const e = spawnEnemy(s, 'grunt', 1);
  e.speed = speed;
  e.dist = dist;
  Object.assign(e, pointAt(enemyPath(s, e), dist));
  return e;
}
const has = (s, e, c, r) => at(enemyPath(s, e), c, r) !== null;

test('Windkreis: nur Testseite, ein Eingang, gleich lange und spiegelgleiche Wege', () => {
  const s = game(), def = MAPS.windkreis;
  assert.equal(s.gold, START_GOLD);
  assert.equal(def.world, 'alte-welt');
  assert.equal(def.noNightmare, true);
  assert.equal(s.entranceCount, 1);
  assert.equal(s.paths.length, 4);
  assert.equal(new Set(s.paths.map((p) => p.length)).size, 1);
  const mirror = (w) => w.map(([c, r]) => `${c},${14 - r}`);
  assert.deepEqual(mirror(def.waypoints), def.extraPaths[0].map(String));
  assert.deepEqual(s.wind.forks, [at(s.paths[3], 3, 7), at(s.paths[3], 13, 7)]);
});

test('Windkreis: kein Hindernis auf beiden Wegen, 131 Bauplätze, Harpyie dabei', () => {
  const s = game(), def = MAPS.windkreis;
  const path = new Set([...pathTiles(def.waypoints), ...pathTiles(def.extraPaths[0])]);
  assert.equal(def.obstacles.length, 66);
  for (const k of def.obstacles.map(String)) assert.ok(!path.has(k), `${k} liegt auf dem Weg`);
  let free = 0;
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
    if (canBuild(s, c, r).ok) free++;
    if (path.has(`${c},${r}`)) assert.equal(canBuild(s, c, r).ok, false);
  }
  assert.equal(free, 131);
  const seen = new Set();
  for (let wave = 1; wave <= 20; wave++) for (const e of waveFor(wave, 'windkreis', {}, 1)) seen.add(e.type);
  assert.ok(seen.has('harpy'));
});

test('Windkreis: an beiden Gabeln nehmen alle die Seite des Windes', () => {
  for (const [side, row1, col2] of [[0, 1, [13, 10]], [1, 13, [13, 4]]]) {
    const s = game();
    if (side) turnWind(s);
    const list = [{ type: 'grunt', at: 0 }, { type: 'harpy', at: 1 }];
    assert.deepEqual(planLanes(s, list, 1), list, 'kein Wechsel zwischen den Wegen');
    const a = spawnEnemy(s, 'grunt', 1), b = spawnEnemy(s, 'harpy', 1);
    for (const e of [a, b]) assert.ok(has(s, e, 10, row1) && has(s, e, ...col2));
  }
});

test('Windkreis: wer vor der Gabel oder auf dem gemeinsamen Stück ist, nimmt die neue Seite', () => {
  const s = game();
  const [f1, f2] = s.wind.forks;
  const before = put(s, f1 - 5, 1), onRing = put(s, f1 + 80), shared = put(s, f2 - 20), second = put(s, f2 + 40);
  const spot = [onRing, shared, second].map((e) => [e.x, e.y]);
  turnWind(s);
  update(s, 0.02);
  assert.ok(has(s, before, 10, 13) && has(s, before, 13, 4), 'vor der ersten Gabel: ganz unten herum');
  assert.ok(has(s, onRing, 10, 1), 'Ringhälfte wird zu Ende gelaufen');
  assert.ok(has(s, onRing, 13, 4), 'an der nächsten Gabel gilt der neue Wind');
  assert.ok(has(s, shared, 10, 1) && has(s, shared, 13, 4), 'gemeinsames Stück: neue Seite');
  assert.ok(has(s, second, 10, 1) && has(s, second, 13, 10), 'zweite Hälfte bleibt');
  assert.deepEqual([onRing, shared, second].map((e) => [e.x, e.y]), spot, 'niemand springt');
});

test('Windkreis: Rückstoß über eine Gabel zurück zählt wieder als davor', () => {
  const s = game();
  const [f1, f2] = s.wind.forks;
  const e = put(s, f2 + 60);
  turnWind(s);
  update(s, 0.02);
  e.dist = f2 - 30; // zurückgeworfen aufs gemeinsame Stück
  update(s, 0.02);
  assert.ok(has(s, e, 13, 4) && has(s, e, 10, 1), 'zweite Wahl neu, erste bleibt');
  e.dist = f1 - 30;
  update(s, 0.02);
  assert.ok(has(s, e, 10, 13) && has(s, e, 13, 4));
});

test('Windkreis: erster Dreh vor Welle 1, Ladezeit läuft nur während einer Welle', () => {
  const s = game();
  assert.equal(turnWind(s).ok, true);
  assert.equal(s.wind.side, 1);
  assert.equal(turnWind(s).ok, false);
  run(s, WIND.recharge + 1);
  assert.equal(s.wind.charge, 0, 'ohne Welle lädt nichts');
  startWave(s);
  s.spawnQueue = [{ type: 'grunt', at: 1e9, wave: 1 }];
  run(s, WIND.recharge / 2);
  assert.equal(turnWind(s).ok, false);
  run(s, WIND.recharge / 2 + 0.1);
  assert.equal(turnWind(s).ok, true);
  assert.equal(s.wind.side, 0);
});

test('Windkreis: Anemor sagt in der Pause an und dreht beim Wellenstart', () => {
  for (const n of WIND.anemorWaves) {
    for (const playerTurns of [false, true]) {
      const s = game();
      s.wave = n - 1;
      assert.equal(windAnnounced(s), true);
      if (playerTurns) turnWind(s);
      const side = s.wind.side;
      startWave(s);
      assert.equal(s.wind.side, 1 - side);
      assert.equal(windAnnounced(s), false);
    }
  }
  const s = game();
  assert.equal(windAnnounced(s), false);
  startWave(s);
  assert.equal(s.wind.side, 0);
});

test('Windkreis: Stein antippbar, Neustart setzt den Wind zurück, andere Karten ohne Wind', () => {
  const s = game();
  assert.equal(windStoneAt(s, mid(9), mid(7)), true);
  assert.equal(windStoneAt(s, mid(2), mid(2)), false);
  turnWind(s);
  assert.equal(game().wind.side, 0);
  const other = createGame({ mapId: 'hallen', seed: 1 });
  assert.equal(other.wind, undefined);
  assert.equal(other.entranceCount, 2);
  assert.equal(windStoneAt(other, mid(9), mid(7)), false);
  assert.equal(turnWind(other).ok, false);
  assert.equal(windAnnounced(other), false);
});
