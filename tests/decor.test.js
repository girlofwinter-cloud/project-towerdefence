// Unit-Tests der Kachel-Zufallswerte (decor.js) und der Karten-Regeln, die früher hier mitgeprüft wurden
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, canBuild } from '../src/game.js';
import { tileHash, tileRand, obstacleKind } from '../src/decor.js';
import { pathTiles } from '../src/path.js';
import { COLS, ROWS, MAPS } from '../src/config.js';

test('tileHash/tileRand: stabil über viele Aufrufe, im Bereich, ohne Math.random', () => {
  const orig = Math.random;
  Math.random = () => { throw new Error('Math.random verboten'); };
  try {
    const first = [];
    for (let i = 0; i < 2000; i++) first.push(tileHash(i % 37, i % 23, i % 5));
    for (let i = 0; i < 2000; i++) {
      assert.equal(tileHash(i % 37, i % 23, i % 5), first[i]);
      assert.ok(first[i] >= 0 && first[i] < 4294967296 && Number.isInteger(first[i]));
      const v = tileRand(i % 37, i % 23, i % 5);
      assert.ok(v >= 0 && v < 1);
    }
    assert.ok(new Set(first).size > 100);
  } finally { Math.random = orig; }
});

test('Hindernis-Art: deterministisch, nur tree/rock, beide kommen vor', () => {
  const kinds = new Set();
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const k = obstacleKind(c, r);
    assert.equal(k, obstacleKind(c, r));
    assert.ok(k === 'tree' || k === 'rock');
    kinds.add(k);
  }
  assert.equal(kinds.size, 2);
});

test('Zangenangriff/Zwei Fronten: Modifikatoren wie gemessen (B-099)', () => {
  assert.deepEqual(MAPS.fork.modifiers, { towerDamage: { cannon: 0.92 } });
  assert.deepEqual(MAPS.twin.modifiers, { enemySpeed: 0.9 });
});

test('Eis: Balancing und Logik unveraendert (Modifikatoren, Hindernisse aus B-103, alles bebaubar ausser Weg, Hindernis und Fahnen-Kachel)', () => {
  assert.deepEqual(MAPS.ice.modifiers, { enemySpeed: 1.14, towerDamage: { cannon: 0.95, frost: 0.7 }, slowStrength: 0.85 });
  assert.deepEqual(MAPS.ice.obstacles, [[2, 2], [9, 12], [16, 12]]); // B-103
  const g = createGame({ mapId: 'ice' });
  assert.equal(g.obstacles.size, 3);
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) assert.equal(canBuild(g, c, r).ok, !g.blocked.has(`${c},${r}`) && !g.obstacles.has(`${c},${r}`) && !g.flagTiles.has(`${c},${r}`), `${c},${r}`);
});

test('B-212 Nachtfriedhof: keine Hindernisse auf Friedhöfen und Nebenwegen', () => {
  const s = createGame({ mapId: 'graveyard' });
  const yard = MAPS.graveyard.graveyards.flatMap((g) => [...g.tiles, ...[...pathTiles(g.waypoints)].map((k) => k.split(',').map(Number))]);
  assert.ok(yard.length > 15);
  for (const [c, r] of yard) assert.ok(!s.obstacles.has(`${c},${r}`), `Hindernis auf ${c},${r}`);
});
