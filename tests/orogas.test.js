import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS, KNOCK, COLS, ROWS, TILE, START_GOLD, ENEMY_TYPES, MAX_WAVES, waveFor } from '../src/config.js';
import { createGame, canBuild, spawnEnemy, startWave, update, knockGate, gateAt, riegelFallen, knockReach, knockStun, enemyPath } from '../src/game.js';
import { pointAt, pathTiles } from '../src/path.js';
import { prepareWave } from '../src/test-tools.js';

Object.assign(MAPS, DRAFT_MAPS); // wie die Testseite
const game = () => createGame({ mapId: 'orogas', seed: 1 });
const run = (s, seconds) => { for (let t = 0; t < seconds - 1e-9; t += 0.02) update(s, 0.02); };
// laufende Welle ohne eigene Gegner: nur die gesetzten sind unterwegs
function fighting(wave = 1) {
  const s = game();
  Object.assign(s, { wave, waveActive: true, spawnQueue: [{ type: 'grunt', delay: 1e9, wave }], spawnTimer: 1e9, lives: 1000 });
  return s;
}
function put(s, type, dist, speed = 0) {
  const e = spawnEnemy(s, type, 1);
  e.speed = speed;
  e.dist = dist;
  Object.assign(e, pointAt(enemyPath(s, e), dist));
  return e;
}
const nearGate = (s) => s.path.length - 2 * TILE;

test('Orogas: nur Testseite, Startgold wie überall, 81 gesperrt, 145 Bauplätze, Weg frei', () => {
  const s = game(), def = MAPS.orogas;
  assert.equal(s.gold, START_GOLD);
  assert.equal(def.name, 'Orogas klopft');
  assert.equal(def.world, 'alte-welt');
  assert.equal(def.noNightmare, true);
  assert.equal(def.obstacles.length, 81);
  assert.equal(new Set(def.obstacles.map(String)).size, 81);
  const path = pathTiles(def.waypoints);
  for (const k of def.obstacles.map(String)) assert.ok(!path.has(k), `${k} liegt auf dem Weg`);
  let free = 0;
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (canBuild(s, c, r).ok) free++;
  assert.equal(free, 145);
});

test('Orogas: die Horde rennt 1,2-mal so schnell, andere Karten unverändert ohne Tor', () => {
  assert.equal(spawnEnemy(game(), 'grunt', 1).speed, ENEMY_TYPES.grunt.speed * 1.2);
  for (const mapId of ['caravan', 'giants', 'hallen', 'windkreis']) {
    const s = createGame({ mapId, seed: 1 });
    assert.equal(spawnEnemy(s, 'grunt', 1).speed, ENEMY_TYPES.grunt.speed, mapId);
    assert.equal(s.knock, undefined);
    assert.equal(knockGate(s).ok, false);
  }
});

test('Orogas: je vier geschaffte Wellen fällt ein Riegel, auch nach dem Springen', () => {
  const s = game();
  assert.equal(riegelFallen(s), 0);
  for (const [wave, active, want] of [[4, true, 0], [4, false, 1], [8, false, 2], [12, false, 3], [16, false, 4], [20, true, 4], [20, false, 5]]) {
    Object.assign(s, { wave, waveActive: active });
    assert.equal(riegelFallen(s), want, `Welle ${wave}, ${active ? 'läuft' : 'vorbei'}`);
  }
  prepareWave(s, 13);
  assert.equal(riegelFallen(s), 3);
});

test('Orogas: Reichweite und Stolperdauer wachsen gleichmäßig je gefallenem Riegel', () => {
  const steps = [0, 1, 2, 3, 4, 5];
  assert.deepEqual(steps.map((n) => +knockStun(n).toFixed(2)), [1, 1.2, 1.4, 1.6, 1.8, 2]);
  assert.equal(knockReach(0), COLS / 2);
  const [gx, gy] = MAPS.orogas.knock.at;
  assert.ok(knockReach(5) >= Math.hypot(gx, ROWS - gy) && knockReach(5) >= Math.hypot(gx, gy), 'offen reicht über die ganze Karte');
  for (const n of steps.slice(1)) assert.ok(knockReach(n) > knockReach(n - 1));
});

test('Orogas: die Welle läuft in 1 s nach außen, Gegner stehen still, ohne Schaden', () => {
  const s = fighting();
  const near = put(s, 'grunt', nearGate(s), 1), far = put(s, 'grunt', TILE, 1); // Eingang liegt außerhalb der halben Reichweite
  assert.equal(knockGate(s).ok, true);
  update(s, 0.02);
  assert.equal(near.stumbleUntil, undefined, 'noch nicht erreicht');
  run(s, KNOCK.travel);
  const from = near.dist, hp = near.hp;
  assert.ok(near.stumbleUntil > s.time);
  assert.equal(far.stumbleUntil, undefined);
  run(s, 0.3);
  assert.equal(near.dist, from);
  assert.equal(near.hp, hp);
  assert.ok(far.dist > TILE);
  run(s, 1);
  assert.ok(near.dist > from, 'läuft danach weiter');
});

test('Orogas: offen 2 s und über die ganze Karte, Boss ein Viertel, Flieger unberührt', () => {
  const s = fighting(MAX_WAVES + 1);
  const boss = put(s, 'boss', nearGate(s)), far = put(s, 'grunt', TILE), bat = put(s, 'harpy', nearGate(s));
  knockGate(s);
  run(s, KNOCK.travel);
  assert.equal(far.stumbleUntil - far.stumbleAt, 2);
  assert.equal(boss.stumbleUntil - boss.stumbleAt, 2 * KNOCK.bossFactor);
  assert.equal(bat.stumbleUntil, undefined);
});

test('Orogas: je Klopfen stolpert jeder höchstens einmal, auch nachdem er wieder läuft', () => {
  const s = fighting();
  const boss = put(s, 'boss', nearGate(s));
  knockGate(s);
  run(s, 0.5);
  const first = boss.stumbleUntil;
  run(s, 0.45);
  assert.equal(boss.stumbleUntil, first);
});

test('Orogas: voll zu Beginn, lädt 30 s nur während einer Welle, auch zwischen den Wellen nutzbar', () => {
  const s = game();
  assert.equal(knockGate(s).ok, true);
  run(s, 40);
  assert.equal(s.knock.charge, 0, 'ohne Welle lädt nichts');
  assert.equal(knockGate(s).ok, false);
  const f = fighting();
  f.knock.charge = 0;
  run(f, KNOCK.recharge - 1);
  assert.equal(knockGate(f).ok, false);
  run(f, 1.1);
  f.paused = true;
  assert.equal(knockGate(f).ok, false);
  f.paused = false;
  assert.equal(knockGate(f).ok, true);
});

test('Orogas: Tor antippbar, auch im Rand, sonst nicht', () => {
  const s = game();
  assert.equal(gateAt(s, 808, 100), true); // Öffnung, teils rechts vom Feld
  assert.equal(gateAt(s, 808, 34), true); // Schlussstein
  assert.equal(gateAt(s, 17.5 * TILE, 6.5 * TILE), false); // Wegziel
  assert.equal(gateAt(s, 100, 100), false);
  assert.equal(gateAt(createGame({ mapId: 'hallen' }), 808, 100), false);
});

test('Orogas: 20 Wellen mit allen Sagenwesen, Wellenstart läuft', () => {
  const seen = new Set();
  for (let w = 1; w <= MAX_WAVES; w++) for (const g of waveFor(w, 'orogas')) seen.add(g.type);
  for (const type of ['minotaur', 'harpy', 'talos', 'hydra', 'cerberus']) assert.ok(seen.has(type), type);
  const s = game();
  startWave(s);
  run(s, 5);
  assert.ok(s.enemies.length > 0);
});
