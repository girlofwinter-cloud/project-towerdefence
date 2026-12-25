// Gerüst der Kartenmodule (src/maps/): Haken, Sprungwege und Turm-Boni mit einer Testkarte.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, TILE, TOWER_TYPES } from '../src/config.js';
import { createGame, canBuild, buildTower, startWave, update, tapMap, mapNotice, spawnEnemy, towerStats } from '../src/game.js';
import { MODULES } from '../src/maps/index.js';
import { buildPath, pointAt, pathTiles } from '../src/path.js';

const log = [];
const probe = {
  map: { ...MAPS.meadow, name: 'Probe', waypoints: [[0, 1], [4, 1], [8, 5], [12, 5]], jumps: [1], obstacles: [], water: [], flagTiles: [] },
  create: () => ({ taps: 0 }),
  hit: (state, p) => p.col === 2 && p.row === 3,
  tap: (state) => { state.ext.taps++; },
  canBuild: (state, col, row) => (col === 0 && row === 3 ? 'Kein Platz für Euch' : null),
  towersChanged: (state) => { for (const t of state.towers) t.buff = { damage: 2, range: 1.5 }; },
  waveStart: (state, wave, entries) => { log.push('start'); return entries.slice(0, 1); },
  waveEnd: () => { log.push('end'); },
  speed: () => 0,
  notice: (state) => `Taps ${state.ext.taps}`,
};
MODULES.probe = probe;
MAPS.probe = probe.map;
const game = () => createGame({ mapId: 'probe', seed: 1 });

test('Sprung: keine Wegkacheln, keine Wegstrecke, danach am Sprungziel', () => {
  const path = buildPath(probe.map.waypoints, TILE, [1]);
  assert.equal(path.length, 8 * TILE);
  assert.deepEqual(pointAt(path, 4 * TILE + 1), { x: 8.5 * TILE + 1, y: 5.5 * TILE });
  assert.equal(pathTiles(probe.map.waypoints, [1]).size, 10);
  assert.ok(canBuild(game(), 6, 3).ok, 'Sprungstrecke bleibt bebaubar');
});

test('Modul: Zustand, Antippen, Hinweis, Bauverbot, Boni', () => {
  const s = game();
  assert.equal(tapMap(s, 0, 0), null);
  assert.deepEqual(tapMap(s, 2.5 * TILE, 3.5 * TILE), { ok: true });
  assert.equal(mapNotice(s), 'Taps 1');
  s.paused = true;
  assert.equal(tapMap(s, 2.5 * TILE, 3.5 * TILE).ok, false);
  assert.equal(canBuild(s, 0, 3).reason, 'Kein Platz für Euch');
  const { tower } = buildTower(s, 'arrow', 3, 3);
  assert.equal(towerStats(tower, s.modifiers).range, TOWER_TYPES.arrow.range * 1.5);
});

test('Modul: Wellenstart, Halt, Wellenende', () => {
  const s = game();
  log.length = 0;
  startWave(s);
  assert.equal(s.spawnQueue.length, 1);
  const e = spawnEnemy(s, 'grunt', 1);
  update(s, 0.05);
  assert.equal(e.dist, 0);
  s.spawnQueue = [];
  s.enemies = [];
  update(s, 0.05);
  assert.deepEqual(log, ['start', 'end']);
});
