import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS, COLS, ROWS } from '../src/config.js';
import { createGame, canBuild } from '../src/game.js';

test('Probestrecke Straße der Riesen: nur Entwurf, Hindernisse neben dem Weg, genug Bauplätze', () => {
  assert.equal(MAPS.giants, undefined);
  const def = DRAFT_MAPS.giants;
  MAPS.giants = def;
  try {
    const s = createGame({ mapId: 'giants' });
    assert.ok(def.waypoints.every((p, i, a) => i === 0 || p[0] === a[i - 1][0] || p[1] === a[i - 1][1]));
    const keys = def.obstacles.map(String);
    assert.equal(new Set(keys).size, keys.length);
    for (const k of keys) assert.ok(!s.blocked.has(k), `${k} nicht auf dem Weg`);
    let free = 0;
    for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (canBuild(s, c, r).ok) free++;
    assert.ok(free >= 150, `Bauplätze ${free}`);
    console.log('Bauplätze', free);
  } finally {
    delete MAPS.giants;
  }
});
