import test from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, WORLD_ROUTE, maxWavesFor } from '../src/config.js';
import {
  actTwoTurnPending, canEnterActTwo, isNightmareUnlocked, markActTwoSeen, nextNightmareSite,
  markStoryDue, markStorySeen, recordResult, sanitizeProgress,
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
