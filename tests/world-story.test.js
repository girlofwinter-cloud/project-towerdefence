import '../src/maps/index.js';
// Tests für die Story-Texte der Weltkarte (B-311a): jede Karte hat vorher/nachher, je Tafel höchstens 3 Sätze.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS } from '../src/config.js';
import { WORLD_STORY, WORLD_TURN, storyTiles } from '../src/world-story.js';

const sentences = (s) => s.split(/(?<=[.!?])\s+/).filter(Boolean).length;
const PLAY_MAPS = Object.keys(MAPS);

test('jede Spielkarte hat eine Story vor dem Start und nach dem Sieg', () => {
  for (const id of PLAY_MAPS) {
    assert.ok(WORLD_STORY[id], `Story fehlt: ${id}`);
    assert.ok(WORLD_STORY[id].before?.length > 0, `before fehlt: ${id}`);
    assert.ok(WORLD_STORY[id].after?.length > 0, `after fehlt: ${id}`);
  }
});

test('Story gibt es nur zu Karten, die es gibt', () => {
  for (const id of Object.keys(WORLD_STORY)) assert.ok(MAPS[id], `unbekannte Karte: ${id}`);
});

test('jede Tafel hat höchstens 3 Sätze', () => {
  const texts = [WORLD_TURN.text, ...Object.keys(WORLD_STORY).flatMap((id) => ['before', 'after'].flatMap((m) => storyTiles(id, m).map((t) => t.text)))];
  for (const t of texts) assert.ok(sentences(t) <= 3, `zu lang: ${t}`);
});
