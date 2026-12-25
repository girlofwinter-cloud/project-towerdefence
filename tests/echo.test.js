// Das Echo (Akt III, Probestrecke): Spiegelung, Echo-Schüsse, verschiedene Wege, Zeichnen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS, COLS, ROWS, TILE, ENEMY_TYPES, MAX_WAVES, waveFor } from '../src/config.js';
import { createGame, canBuild, buildTower, sellTower, upgradeTower, startWave, update, spawnEnemy, mapNotice } from '../src/game.js';
import echoMap, { ECHO, echoOf, splitSides } from '../src/maps/echo.js';
import echoArt, { echoes, echoFigures } from '../src/painted-echo.js';
import { ECHO_SCENE } from '../src/scenes/echo-scene.js';
import { parseFigure } from '../src/svg-figure.js';
import { pathTiles } from '../src/path.js';

Object.assign(MAPS, DRAFT_MAPS); // wie die Testseite
const game = () => { const s = createGame({ mapId: 'echo', seed: 1 }); s.gold = 10000; return s; };
const run = (s, secs) => { for (let i = 0; i < Math.round(secs / 0.05); i++) update(s, 0.05); };

test('Karte: Wege und Hindernisse gespiegelt, nichts auf dem Weg, 140 freie Kacheln', () => {
  const { map } = echoMap;
  assert.deepEqual(map.waypoints.map(([c, r]) => [COLS - 1 - c, r]), map.extraPaths[0]);
  const blocked = new Set(map.obstacles.map(([c, r]) => `${c},${r}`));
  assert.equal(blocked.size, 72);
  for (const [c, r] of map.obstacles) assert.ok(blocked.has(`${COLS - 1 - c},${r}`));
  const path = [...pathTiles(map.waypoints), ...pathTiles(map.extraPaths[0])].filter((k) => !k.endsWith(',-1'));
  for (const k of path) assert.ok(!blocked.has(k), `Hindernis auf dem Weg ${k}`);
  const s = game();
  let free = 0;
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (canBuild(s, c, r).ok) free++;
  assert.equal(free, 140);
});

test('Echo: schießt schwächer von der Spiegelkachel, Ausbau wirkt, Verkauf beendet es', () => {
  const s = game();
  const { tower } = buildTower(s, 'arrow', 6, 4);
  upgradeTower(s, tower.id);
  assert.equal(echoOf(s, tower).col, 13);
  assert.equal(echoOf(s, tower).level, 2);
  assert.ok(canBuild(s, 13, 4).ok, 'Spiegelkachel bleibt bebaubar');
  // nur rechts ein Gegner, außer Reichweite des echten Turms
  const e = spawnEnemy(s, 'tank', 1, 1);
  e.dist = 7 * TILE; e.speed = 0; // Kachel (14, 2)
  echoMap.fired(s, tower);
  run(s, ECHO.delay + 0.1);
  const shot = s.projectiles.find((p) => p.ghost);
  assert.ok(shot, 'Echo hat geschossen');
  assert.ok(Math.abs(shot.damage / echoDamage(s, tower) - ECHO.damage) < 1e-9);
  sellTower(s, tower.id);
  assert.equal(echoes(s).length, 0);
  s.projectiles = [];
  echoMap.fired(s, tower);
  run(s, ECHO.delay + 0.1);
  assert.equal(s.projectiles.length, 0);
});

// Schaden eines echten Schusses desselben Turms
function echoDamage(s, tower) {
  const fresh = game();
  const { tower: t } = buildTower(fresh, tower.type, tower.col, tower.row);
  upgradeTower(fresh, t.id);
  const e = spawnEnemy(fresh, 'tank', 1, 0);
  e.speed = 0; e.dist = 5 * TILE; // Kachel (7, 2)
  t.cooldown = 0;
  run(fresh, 0.05);
  return fresh.projectiles[0].damage;
}

test('Echo: ein echter Turm auf der Spiegelkachel übertönt es', () => {
  const s = game();
  const a = buildTower(s, 'arrow', 6, 4).tower;
  const b = buildTower(s, 'cannon', 13, 4).tower;
  assert.equal(echoOf(s, a), null);
  assert.equal(echoOf(s, b), null);
  echoMap.fired(s, a);
  assert.equal(s.ext.pending.length, 0);
});

test('Wellen: beide Wege bekommen verschiedene, etwa gleich schwere Gegner', () => {
  const entries = [...Array(3).fill('tank'), ...Array(30).fill('grunt'), ...Array(20).fill('runner')].map((type, at) => ({ type, at, lane: 0 }));
  const out = splitSides(entries, 2);
  const sum = [0, 1].map((l) => out.filter((e) => e.lane === l).reduce((n, e) => n + ENEMY_TYPES[e.type].hp, 0));
  assert.ok(Math.abs(sum[0] - sum[1]) <= ENEMY_TYPES.tank.hp);
  const types = [0, 1].map((l) => new Set(out.filter((e) => e.lane === l).map((e) => e.type)));
  assert.ok(types[0].has('tank') && !types[1].has('tank'));
  assert.equal(splitSides(entries, 3)[0].lane, 1, 'die Seite wechselt je Welle');
  const single = splitSides(Array.from({ length: 6 }, (_, at) => ({ type: 'grunt', at, lane: 0 })), 2);
  assert.ok(single[0].lane !== single[1].lane, 'eine Art läuft gleichzeitig auf beiden Wegen');
  for (let w = 1; w <= MAX_WAVES; w++) {
    const lanes = new Set(splitSides(waveFor(w, 'echo', undefined, 1), w).map((e) => e.lane));
    assert.equal(lanes.size, 2, `Welle ${w}`);
  }
  const s = game();
  startWave(s);
  assert.match(mapNotice(s), /Welle 1: (links vor allem .+, rechts|auf beiden Seiten) vor allem/);
});

test('Zeichnen: Szene und Figuren lesbar, Echo und Schall ohne NaN', () => {
  assert.ok(parseFigure(ECHO_SCENE).all.length > 2000);
  assert.ok(Object.keys(echoFigures()).length >= 20);
  let calls = 0;
  const ctx = new Proxy({ globalAlpha: 1 }, {
    get: (o, k) => (k in o ? o[k] : k === 'getTransform' ? undefined : (...args) => {
      calls++;
      for (const a of args) if (typeof a === 'number') assert.ok(Number.isFinite(a), String(k));
      return { addColorStop() {} };
    }),
    set: (o, k, v) => { o[k] = v; return true; },
  });
  const s = game();
  const { tower } = buildTower(s, 'arrow', 6, 4);
  s.ext.pending.push({ id: tower.id, at: s.time + 0.2 });
  s.ext.boomAt = s.time;
  for (const reduced of [false, true]) {
    const view = { t: 3, reduced, compact: false, ui: { selectedTowerId: tower.id, buildType: 'cannon', hover: { col: 1, row: 4, ok: true } } };
    echoArt.below(ctx, s, view);
    echoArt.above(ctx, s, view);
    echoArt.side(ctx, s, view);
  }
  echoArt.still(ctx);
  assert.ok(calls > 100);
});
