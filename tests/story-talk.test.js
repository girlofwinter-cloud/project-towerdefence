import { test } from 'node:test';
import assert from 'node:assert/strict';
import { storyPages, beforeStory, dueStory, readStory, nextStoryPage, storyLine } from '../src/story-talk.js';
import { emptyProgress, sanitizeProgress, markStoryDue, markStorySeen } from '../src/progress.js';
import { WORLD_STORY } from '../src/world-story.js';
import { ALVA } from '../src/config.js';

test('B-311d: jeder Text passt satzweise auf Seiten, nichts geht verloren', () => {
  for (const [id, texts] of Object.entries(WORLD_STORY)) {
    for (const text of [texts.before, texts.after]) {
      const pages = storyPages(text);
      assert.equal(pages.join(' '), text, id);
      for (const page of pages) assert.ok(page.length <= ALVA.story.pageMax, `${id}: ${page.length}`);
    }
  }
});

test('B-311d: Tafel vor dem Start und nach dem Sieg erscheint je Ort nur einmal', () => {
  const p = emptyProgress();
  const intro = beforeStory(p, 'meadow');
  while (nextStoryPage(intro));
  assert.equal(storyLine(intro).next, 'Spielen');
  markStorySeen(p, 'meadow', 'before');
  assert.equal(beforeStory(p, 'meadow'), null);

  assert.equal(dueStory(p), null);
  markStoryDue(p, 'meadow');
  assert.equal(dueStory(sanitizeProgress(p)).id, 'meadow'); // übersteht Neuladen
  markStorySeen(p, 'meadow', 'after');
  assert.equal(dueStory(p), null);
  assert.equal(markStoryDue(p, 'meadow'), false);
});

test('B-311d: alte Spielstände laden, gespielte Orte erzählen nichts automatisch, Lesen geht immer', () => {
  const old = sanitizeProgress({ maps: { meadow: { bestWave: 20, stars: 2 }, ice: { bestWave: 4, stars: 0 } }, seenStory: 'kaputt', storyDue: 'nirgends' });
  assert.equal(beforeStory(old, 'meadow'), null);
  assert.equal(beforeStory(old, 'ice'), null);
  assert.equal(dueStory(old), null);
  assert.equal(readStory(old, 'meadow').pages.join(' '), `${WORLD_STORY.meadow.before} ${WORLD_STORY.meadow.after}`);
  assert.equal(readStory(old, 'ice').pages.join(' '), WORLD_STORY.ice.before);
});
