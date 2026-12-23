// Straße der Riesen live: zweiter Ort der Alten Welt, freigeschaltet durch den Sieg auf der Karawanenrast.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MAPS, MAX_WAVES, START_GOLD, OLD_WORLD_ISLAND, OLD_WORLD_ROUTE, SOUND, waveFor } from '../src/config.js';
import { isMapPlayable, sanitizeProgress, routeOfMap, siteAfterResult, nightmareRoute, MAP_ORDER } from '../src/progress.js';
import { oldWorldSites } from '../src/worlds-view.js';
import { worldView } from '../src/world-view.js';
import { MAP_INFO } from '../src/screens.js';
import { createGame, mapModifiers } from '../src/game.js';
import { openTalk, talkLine } from '../src/alva-talk.js';
import { beforeStory } from '../src/story-talk.js';
import { ENEMY_TEXTS } from '../src/texts.js';

const motion = JSON.parse(readFileSync(new URL('../assets/welten/alte-welt/insel-motion.json', import.meta.url), 'utf8'));
const finale = nightmareRoute().at(-1).map;
const reached = (maps = {}) => sanitizeProgress({ maps, nightmare: { [finale]: { bestWave: 10, won: true } } });
const site = (progress, allOpen = false) => oldWorldSites(motion.orte, worldView(progress, { allOpen, route: OLD_WORLD_ROUTE }).places)
  .find((s) => s.id === 'riesenstrasse');

test('Straße der Riesen: öffnet erst nach dem Sieg auf der Karawanenrast', () => {
  const fresh = reached();
  assert.equal(isMapPlayable(fresh, 'giants', false), false);
  assert.equal(site(fresh).clouded, true);
  const won = reached({ caravan: { bestWave: MAX_WAVES, stars: 1 } });
  assert.equal(isMapPlayable(won, 'giants', false), true);
  assert.deepEqual([site(won).clouded, site(won).map], [false, 'giants']);
  assert.equal(siteAfterResult(won, 'caravan', 'won', false), 'giants');
  assert.equal(isMapPlayable(fresh, 'giants', true), true, 'alles offen');
  assert.equal(site(fresh, true).clouded, false);
});

test('Straße der Riesen: Route, Orts-Knopf, Karte, Musik und Story', () => {
  assert.ok(MAP_ORDER.includes('giants'));
  assert.equal(routeOfMap('giants'), routeOfMap('caravan'));
  assert.equal(OLD_WORLD_ISLAND.maps.riesenstrasse, 'giants');
  assert.equal(MAPS.giants.name, motion.orte.find((o) => o.id === 'riesenstrasse').name);
  assert.equal(MAP_INFO.giants.facts.length, 2);
  assert.deepEqual(SOUND.music.byMap.giants, SOUND.music.byMap.caravan);
  const talk = beforeStory(reached(), 'giants');
  assert.equal(talk.voices[0].speaker, 'hermion');
  assert.equal(talk.voices[0].mood, 'froh');
});

test('Alva erklärt Talos beim ersten Auftritt, auch fürs Gegnerbuch', () => {
  const state = createGame({ mapId: 'giants', seed: 1 });
  let first = 1;
  while (!waveFor(first, 'giants', state.modifiers, state.hordeSeed).some((e) => e.type === 'talos')) first++;
  state.wave = first - 1;
  const progress = sanitizeProgress({ seenEnemies: Object.keys(ENEMY_TEXTS).filter((t) => t !== 'talos') });
  const talk = openTalk(state, progress);
  assert.deepEqual(talk.pages, ['talos']);
  assert.equal(talkLine(talk, 'giants').text, ENEMY_TEXTS.talos);
});

test('Straße der Riesen: eigenes Startgold und mehr Gold je Gegner', () => {
  assert.equal(createGame({ mapId: 'giants' }).gold, MAPS.giants.startGold);
  assert.equal(mapModifiers('giants').rewardFactor, MAPS.giants.modifiers.rewardFactor);
  assert.equal(createGame({ mapId: 'caravan' }).gold, START_GOLD);
});
