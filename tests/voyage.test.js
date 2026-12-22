// B-395: Aufbruch in die Alte Welt: wann er läuft, Texte, Route, Dateien
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { ALVA, OLD_WORLD_ISLAND, OLD_WORLD_ROUTE, VOYAGE } from '../src/config.js';
import { markVoyageSeen, nightmareRoute, sanitizeProgress, voyageDue } from '../src/progress.js';
import { VOYAGE_STORY } from '../src/world-story.js';
import { sailProgress, voyageMapHtml } from '../src/voyage.js';

const night = nightmareRoute().map(({ map }) => map);
const save = (won, extra = {}) => sanitizeProgress({ maps: {}, actTwoSeen: true, nightmare: Object.fromEntries(won.map((id) => [id, { bestWave: 1, won: true }])), ...extra });

test('B-395: Aufbruch erst nach dem letzten Ort von Akt II, dann genau einmal', () => {
  assert.equal(voyageDue(save([])), false);
  assert.equal(voyageDue(save(night.slice(0, -1))), false);
  const progress = save(night);
  assert.equal(voyageDue(progress), true);
  assert.equal(markVoyageSeen(progress), true);
  assert.equal(voyageDue(progress), false);
  assert.equal(markVoyageSeen(progress), false);
});

test('B-395: gesehen bleibt gespeichert, falsche Werte zählen nicht', () => {
  assert.equal(voyageDue(save(night, { voyageSeen: true })), false);
  assert.equal(voyageDue(save(night, { voyageSeen: 'ja' })), true);
  assert.equal(markVoyageSeen(save([])), false, 'ohne Akt II wird nichts vorgemerkt');
});

test('B-395: drei Bilder und die Fahrt vor der Ankunft, Texte passen in die Sprachbox', () => {
  assert.deepEqual(VOYAGE_STORY.map((p) => p.picture ?? 'karte'), ['seekarte', 'hafen', 'karte', 'ankunft']);
  for (const page of VOYAGE_STORY.filter((p) => p.picture)) {
    assert.ok(page.text.length <= ALVA.story.pageMax, page.picture);
    assert.ok(page.alt);
    assert.ok(existsSync(new URL(`../assets/aufbruch/${page.picture}.webp`, import.meta.url)), page.picture);
  }
});

test('B-395: alle Dateien der Fahrt sind da, Ziel ist der erste Ort der Alten Welt', () => {
  const files = [...voyageMapHtml().matchAll(/href="(assets[^"]+)"/g)].map((m) => m[1]);
  assert.equal(files.length, 4);
  for (const file of files) assert.ok(existsSync(new URL(`../${file}`, import.meta.url)), file);
  assert.equal(OLD_WORLD_ISLAND.maps[OLD_WORLD_ISLAND.first], OLD_WORLD_ROUTE[0].map);
});

test('B-395: Fahrt beginnt am Start, endet am Ziel und läuft nie rückwärts', () => {
  assert.equal(sailProgress(-1), 0);
  assert.equal(sailProgress(2), 1);
  let last = 0;
  for (let t = 0; t <= 1; t += 0.05) { assert.ok(sailProgress(t) >= last); last = sailProgress(t); }
  assert.ok(VOYAGE.sailMs > 0);
});
