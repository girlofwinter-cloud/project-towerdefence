import test from 'node:test';
import assert from 'node:assert/strict';
import { MAPS } from '../src/config.js';
import { WIND_FOLK } from '../src/windkreis-folk.js';
import { RUNENTORE_LIFE_FIGURES } from '../src/scenes/runentore-scene.js';

test('Windkreis-Bewohner: Figuren gibt es, am Boden stehen sie nur auf Hindernissen oder im Rand', () => {
  const blocked = new Set(MAPS.windkreis.obstacles.map(([c, r]) => `${c},${r}`));
  for (const a of WIND_FOLK) {
    assert.ok(RUNENTORE_LIFE_FIGURES[a.fig], a.fig);
    if (a.luft) continue;
    for (const [x, y] of a.pts ?? [[a.x, a.y]]) {
      const col = Math.floor((x - 50) / 40), row = Math.floor((y - 50) / 40);
      const inField = col >= 0 && col < 20 && row >= 0 && row < 14;
      assert.ok(!inField || blocked.has(`${col},${row}`), `${a.fig} bei ${col},${row}`);
    }
  }
});
