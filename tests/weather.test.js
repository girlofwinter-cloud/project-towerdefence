import test from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS } from '../src/config.js';
import '../src/maps/index.js';
import { WEATHER, WEATHER_LAYERS, weatherFor, particle, strength } from '../src/weather.js';

test('jede Karte hat Wetter, jede Schicht gibt es', () => {
  for (const id of Object.keys({ ...MAPS, ...DRAFT_MAPS })) {
    assert.ok(weatherFor(id).length, id);
    for (const layer of weatherFor(id)) assert.ok(WEATHER_LAYERS.includes(layer), `${id}: ${layer}`);
  }
  assert.deepEqual(weatherFor('meadow', 'nightmare'), []);
  assert.deepEqual(weatherFor('gibt-es-nicht'), []);
  assert.ok(!WEATHER.race.some((l) => /regen|schauer|niesel/.test(l)), 'Grand Prix ohne Regen (Mensch 04.12.)');
});

test('Teilchen bleiben in der Fläche, die Stärke bleibt zwischen 0,35 und 1', () => {
  for (let t = 0; t < 120; t += 3.7) {
    const p = particle('schauer', 5, t, 800, 600);
    assert.ok(p.x >= -60 && p.x <= 860 && p.y >= -60 && p.y <= 660);
    assert.ok(strength(t) >= 0.34 && strength(t) <= 1.01);
  }
});
