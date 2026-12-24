import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS, WIND, COLS, ROWS, TILE, START_GOLD, waveFor } from '../src/config.js';
import { createGame, canBuild, spawnEnemy, startWave, update, flipWind, windLeft, windAnnounced, planLanes, enemyPath } from '../src/game.js';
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
    if (side) flipWind(s);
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
  flipWind(s);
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
  flipWind(s);
  update(s, 0.02);
  e.dist = f2 - 30; // zurückgeworfen aufs gemeinsame Stück
  update(s, 0.02);
  assert.ok(has(s, e, 13, 4) && has(s, e, 10, 1), 'zweite Wahl neu, erste bleibt');
  e.dist = f1 - 30;
  update(s, 0.02);
  assert.ok(has(s, e, 10, 13) && has(s, e, 13, 4));
});

// Startet Welle n; ein ferner Eintrag hält sie offen
function begin(s, n) {
  s.wave = n - 1;
  startWave(s);
  s.spawnQueue = [{ type: 'grunt', at: 1e9, wave: n }];
}

test('Windkreis: Anemor dreht nach Plan, jede Welle sagt ihren Dreh vorher an', () => {
  const plan = (n) => WIND.plan.filter((p) => n >= p.from).at(-1)?.at || [];
  for (let n = 1; n <= 20; n++) {
    const s = game(), times = plan(n);
    s.wave = n - 1;
    assert.equal(windAnnounced(s), times.includes(0), `Pause vor Welle ${n}`);
    begin(s, n);
    let turns = times.includes(0) ? 1 : 0;
    assert.equal(s.wind.side, turns % 2);
    for (const at of times.filter((x) => x > 0)) {
      run(s, at - s.wind.clock - WIND.warn - 0.1);
      assert.equal(windAnnounced(s), false, 'noch keine Ansage');
      run(s, 0.2);
      assert.equal(windAnnounced(s), true, 'Ansage');
      assert.equal(s.wind.side, turns % 2, 'dreht erst nach der Ansage');
      run(s, WIND.warn);
      assert.equal(s.wind.side, ++turns % 2, `Welle ${n} dreht nach ${at} s`);
    }
    run(s, 30);
    assert.equal(s.wind.side, turns % 2, 'danach Ruhe');
    assert.equal(windLeft(s), Infinity);
  }
});

test('Windkreis: über das Spiel kommt die Horde auf beiden Seiten an die Reihe', () => {
  const s = game(), seen = [0, 0];
  for (let n = 1; n <= 20; n++) {
    begin(s, n);
    for (let i = 0; i < 25; i++) { seen[s.wind.side]++; run(s, 1); }
    s.waveActive = false;
  }
  assert.ok(Math.min(...seen) / (seen[0] + seen[1]) > 0.35, `Verteilung ${seen}`);
});

test('Windkreis: Frühstart verschluckt keinen Dreh, nach Wellenende verfällt der Rest', () => {
  const late = WIND.plan.find((p) => !p.at.includes(0));
  const s = game();
  begin(s, late.from);
  run(s, 1);
  put(s, 10);
  s.spawnQueue = []; // alle da: Frühstart erlaubt
  assert.equal(startWave(s).ok, true);
  assert.equal(s.wind.queue.length, late.at.length * 2);
  s.waveActive = false;
  begin(s, late.from);
  assert.equal(s.wind.queue.length, late.at.length);
});

test('Windkreis: Pause hält die Uhr an, Neustart setzt den Wind zurück, andere Karten ohne Wind', () => {
  const s = game();
  flipWind(s);
  run(s, 5);
  assert.equal(s.wind.clock, 0, 'ohne Welle läuft nichts');
  assert.equal(game().wind.side, 0);
  const other = createGame({ mapId: 'hallen', seed: 1 });
  assert.equal(other.wind, undefined);
  assert.equal(other.entranceCount, 2);
  assert.equal(windLeft(other), Infinity);
  assert.equal(windAnnounced(other), false);
});
