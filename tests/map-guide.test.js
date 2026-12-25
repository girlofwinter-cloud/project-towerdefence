import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, buildTower } from '../src/game.js';
import { MAPS, DRAFT_MAPS, COLS, ROWS, TILE } from '../src/config.js';
import '../src/maps/index.js';
import { GUIDES, guideFor, guideTags } from '../src/map-guide.js';

Object.assign(MAPS, DRAFT_MAPS); // wie die Testseite

test('jede Testkarte mit Sonderregel hat eine kurze Erklärung', () => {
  for (const id of Object.keys(DRAFT_MAPS)) {
    const guide = guideFor(id);
    assert.ok(guide, id);
    assert.ok(guide.rows.length >= 3 && guide.rows.length <= 4, id);
    for (const [title, text] of guide.rows) assert.ok(title.length <= 20 && text.length <= 140, `${id}: ${title}`);
  }
  assert.equal(guideFor('meadow'), null);
});

test('Schilder lassen sich auf jeder Karte lesen, auf anderen Karten gibt es keine', () => {
  for (const id of Object.keys(GUIDES)) {
    const state = createGame({ mapId: id, seed: 1 });
    for (const t of guideTags(state, {})) assert.ok(Number.isFinite(t.x) && Number.isFinite(t.y) && t.text, id);
  }
  assert.deepEqual(guideTags(createGame({ mapId: 'meadow' }), {}), []);
});

test('Das Echo: Schild am Geisterturm auf der gespiegelten Kachel', () => {
  const state = createGame({ mapId: 'echo', seed: 1 });
  state.gold = 999;
  let col = -1, row = -1;
  for (let r = 0; r < ROWS && col < 0; r++) for (let c = 0; c < COLS / 2; c++) if (buildTower(state, 'arrow', c, r).ok) { col = c; row = r; break; }
  assert.ok(col >= 0, 'Bauplatz links');
  const [tag] = guideTags(state, {});
  assert.equal(tag.text, 'Echo');
  assert.equal(tag.x, (COLS - 1 - col + 0.5) * TILE);
  assert.ok(tag.y > (row + 0.5) * TILE);
});
