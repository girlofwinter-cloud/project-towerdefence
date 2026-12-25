import test from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS } from '../src/config.js';
import '../src/maps/index.js';
import { WEATHER, WEATHER_LAYERS, weatherFor, particle, strength, shower, cloud } from '../src/weather.js';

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

test('Schauer ziehen auf und ab, Wolken lassen Lücken', () => {
  assert.equal(shower('zugregen', 10), 1);
  assert.equal(shower('zugregen', 45), 0);
  assert.equal(shower('schauer', 45), 1);
  const xs = [...Array(cloud('wolkenzug', 0, 0, 1280, 800).count).keys()].map((i) => cloud('wolkenzug', i, 0, 1280, 800).x);
  assert.equal(xs.length, 4);
  assert.ok(new Set(xs.map(Math.round)).size === 4);
});
