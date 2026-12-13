import test from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, WORLD_ROUTE, maxWavesFor } from '../src/config.js';
import {
  actTwoTurnPending, canEnterActTwo, isNightmareUnlocked, markActTwoSeen, nextNightmareSite,
  markStoryDue, markStorySeen, nightmareRoute, recordResult, sanitizeProgress,
} from '../src/progress.js';
import { dueStory, nextStoryPage, storyLine, turnStory } from '../src/story-talk.js';
import { WORLD_TURN } from '../src/world-story.js';
import { cardView, worldBadges, worldView } from '../src/world-view.js';

const route = WORLD_ROUTE.filter((site) => site.type === 'route');
const first = route[0].map;
const second = route[1].map;
const last = route.at(-1).map;
const actOneWins = () => ({ maps: Object.fromEntries(route.map(({ map }) => [map, { stars: 1 }])) });

test('Akt II öffnet nach einem Sieg je Hauptort und der einmaligen Wende', () => {
  const progress = actOneWins();
  delete progress.maps[second];
  assert.equal(actTwoTurnPending(progress), false);
  assert.equal(markActTwoSeen(progress), false);
  assert.equal(turnStory(progress), null);

  progress.maps[second] = { stars: 1 };
  markStoryDue(progress, last);
  assert.equal(dueStory(progress)?.id, last);
  markStorySeen(progress, last, 'after');
  const turn = turnStory(progress);
  assert.equal(turn.title, WORLD_TURN.title);
  assert.equal(storyLine(turn).speaker, WORLD_TURN.speaker);
  assert.equal(turn.pages.join(' '), WORLD_TURN.text);
  while (nextStoryPage(turn)) {
    assert.equal(storyLine(turn).speaker, WORLD_TURN.speaker);
  }
  assert.equal(storyLine(turn).next, 'Zu Akt II');
  assert.equal(canEnterActTwo(progress), false);
  assert.equal(markActTwoSeen(progress), true);
  assert.equal(markActTwoSeen(progress), false);
  const loaded = sanitizeProgress(progress);
  assert.equal(turnStory(loaded), null);
  assert.equal(canEnterActTwo(loaded), true);
  assert.equal(nextNightmareSite(loaded), first);
});

test('Nur ein Albtraum-Sieg öffnet den folgenden Hauptort', () => {
  const progress = actOneWins();
  markActTwoSeen(progress);
  const result = { mode: 'nightmare', mapId: first, wave: maxWavesFor(first) };
  recordResult(progress, { ...result, status: 'lost' });
  assert.equal(isNightmareUnlocked(progress, second), false);
  const blocked = cardView(progress, second, { act: 2 });
  assert.match(blocked.state, new RegExp(MAPS[first].name));

  recordResult(progress, { ...result, status: 'won' });
  const loaded = sanitizeProgress(progress);
  assert.equal(isNightmareUnlocked(loaded, second), true);
  const world = worldView(loaded, { act: 2 });
  assert.equal(world.next, second);
  assert.equal(world.places.find(({ id }) => id === first).status, 'done');
  assert.equal(cardView(loaded, second, { act: 2 }).line, '');
  assert.equal(cardView(loaded, first).nightmare, null);
});

test('Alte Abzeichen bleiben erhalten und öffnen nach der Wende den gewonnenen Ort und seinen Nachfolger', () => {
  const target = route.at(-2).map;
  const progress = sanitizeProgress({
    ...actOneWins(),
    nightmare: { [target]: { bestWave: maxWavesFor(target), badge: 1 } },
  });
  assert.equal(progress.nightmare[target].badge, 1);
  assert.equal(worldBadges(progress), null);
  assert.equal(isNightmareUnlocked(progress, target), false);
  assert.equal(isNightmareUnlocked(progress, last), false);
  assert.equal(isNightmareUnlocked(progress, target, WORLD_ROUTE, true), true);

  markActTwoSeen(progress);
  assert.equal(isNightmareUnlocked(progress, target), true);
  assert.equal(isNightmareUnlocked(progress, last), true);
  const won = cardView(progress, target, { act: 2 });
  assert.equal(worldBadges(progress).have, 1);
  assert.equal(won.nightmare.badge, 1);
  assert.equal(won.status, 'done');

  for (const { map, type } of WORLD_ROUTE) {
    if (type !== 'route') assert.equal(isNightmareUnlocked(progress, map), !MAPS[map].noNightmare);
  }
});

// ---------- B-331: Reihenfolge in Akt II ----------
const NIGHT = ['meadow', 'ice', 'graveyard', 'fork', 'mine', 'coast', 'pirates', 'volcano'];
const nightWins = (...ids) => ({
  ...actOneWins(), actTwoSeen: true,
  nightmare: Object.fromEntries(ids.map((id) => [id, { bestWave: maxWavesFor(id), badge: 1, won: true }])),
});
const openNight = (progress) => NIGHT.filter((id) => isNightmareUnlocked(progress, id, WORLD_ROUTE, false));

test('B-331 Akt II: Albträume öffnen in neuer Reihenfolge, der Vulkan zuletzt; Akt I bleibt', () => {
  assert.deepEqual(nightmareRoute().map((s) => s.map), NIGHT);
  assert.deepEqual(route.map((s) => s.map),
    ['meadow', 'ice', 'volcano', 'graveyard', 'fork', 'mine', 'coast', 'pirates']);
  NIGHT.forEach((id, i) => {
    const progress = nightWins(...NIGHT.slice(0, i));
    assert.equal(nextNightmareSite(progress, WORLD_ROUTE, false), id);
    assert.deepEqual(openNight(progress), NIGHT.slice(0, i + 1));
    if (i > 0) return;
    for (let k = 1; k < NIGHT.length; k++) {
      assert.equal(cardView(progress, NIGHT[k], { act: 2 }).state, `Gewinne den Albtraum auf ${MAPS[NIGHT[k - 1]].name}.`);
    }
  });
});

test('B-331 alter Spielstand: gewonnene Albträume bleiben offen', () => {
  const progress = sanitizeProgress(nightWins('meadow', 'ice', 'volcano', 'graveyard'));
  assert.deepEqual(openNight(progress), ['meadow', 'ice', 'graveyard', 'fork', 'volcano']);
  assert.equal(nextNightmareSite(progress, WORLD_ROUTE, false), 'fork');
});

test('B-331 Fackelweg folgt Akt II auf den vorhandenen Wegstücken', () => {
  // Wegstücke der Szene in Akt-I-Folge: 0 Wiese-Eis, 1 Eis-Vulkan, 2 Vulkan-Friedhof, ... 6 Küste-Piraten
  const at = (...won) => worldView(nightWins(...won), { act: 2 }).segments;
  const L = 'locked', D = 'done', O = 'open';
  assert.deepEqual(at(), [L, L, L, L, L, L, L]);
  assert.deepEqual(at('meadow'), [O, L, L, L, L, L, L]);
  assert.deepEqual(at('meadow', 'ice'), [D, O, O, L, L, L, L], 'am Vulkan vorbei zum Friedhof');
  assert.deepEqual(at(...NIGHT.slice(0, 6)), [D, D, D, D, D, D, O]);
  assert.deepEqual(at(...NIGHT.slice(0, 7)), [D, O, D, D, D, D, D], 'letzte Etappe: Zufahrt zum Vulkan');
  assert.deepEqual(at(...NIGHT), [D, D, D, D, D, D, D]);
});
