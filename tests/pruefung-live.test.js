// Die Prüfung der Fünf live: Götterberg, freigeschaltet nach den Drei Toren.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS, OLD_WORLD_ISLAND, OLD_WORLD_ROUTE, SOUND } from '../src/config.js';
import '../src/maps/index.js';
import { isMapPlayable, sanitizeProgress, nightmareRoute, MAP_ORDER } from '../src/progress.js';
import { MAP_INFO } from '../src/screens.js';
import { beforeStory, previewStory } from '../src/story-talk.js';

const ID = 'pruefung-der-fuenf';
const reached = (maps = {}) => sanitizeProgress({ maps, nightmare: { [nightmareRoute().at(-1).map]: { bestWave: 10, won: true } } });
const won = { bestWave: 20, stars: 1 };
const before = OLD_WORLD_ROUTE.slice(0, OLD_WORLD_ROUTE.findIndex((r) => r.map === ID)).map((r) => r.map);

test('Prüfung der Fünf: öffnet erst nach den Drei Toren', () => {
  const all = Object.fromEntries(before.map((m) => [m, won]));
  assert.equal(isMapPlayable(reached({ ...all, 'drei-tore': undefined }), ID, false), false);
  assert.equal(isMapPlayable(reached(all), ID, false), true);
});

test('Prüfung der Fünf: Ort, Karte, Musik und Story; Tafeln nach dem Sieg', () => {
  assert.equal(DRAFT_MAPS[ID], undefined);
  assert.equal(MAPS[ID].name, 'Die Prüfung der Fünf');
  assert.ok(MAP_ORDER.includes(ID));
  assert.equal(OLD_WORLD_ISLAND.maps.goetterberg, ID);
  assert.equal(MAP_INFO[ID].facts.length, 2);
  assert.equal(SOUND.music.byMap[ID].file, 'music-akt3');
  assert.equal(beforeStory(reached(), ID).voices[0].speaker, 'volk');
  assert.equal(previewStory(ID, 'after').voices[0].speaker, 'brontar');
});
