import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, DRAFT_MAPS, COLS, ROWS, TILE } from '../src/config.js';
import { createGame, canBuild, buildTower, startWave, update, tapMap, mapHit, towerStats } from '../src/game.js';
import { SONG, STONE_TILES, singers, nextStones, advance, stoneCenter } from '../src/maps/singende-steine.js';
import art, { songParts, songOverParts, songView, songFigures } from '../src/painted-singende-steine.js';
import { parseFigure } from '../src/svg-figure.js';
import { pathTiles } from '../src/path.js';
import { mockCtx } from './helpers.js';

Object.assign(MAPS, DRAFT_MAPS);
const game = () => createGame({ mapId: 'singende-steine', seed: 1 });
const tapStone = (s, i) => tapMap(s, stoneCenter(i).x, stoneCenter(i).y);
function endWave(s) {
  startWave(s);
  s.spawnQueue = [];
  s.enemies = [];
  update(s, 0.05);
}

test('Singende Steine: 142 Bauplätze, Weg frei, Steine gesperrt', () => {
  const s = game(), def = MAPS['singende-steine'];
  assert.equal(def.obstacles.length, 80);
  assert.equal(new Set(def.obstacles.map(String)).size, 80);
  const path = pathTiles(def.waypoints);
  for (const k of def.obstacles.map(String)) assert.ok(!path.has(k), `${k} liegt auf dem Weg`);
  let free = 0;
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (canBuild(s, c, r).ok) free++;
  assert.equal(free, 142);
});

test('Lied: drei singen, wandert je Welle um einen Stein, auch beim Frühstart', () => {
  const s = game();
  assert.deepEqual(singers(s.ext), [0, 1, 2]);
  assert.deepEqual(nextStones(s.ext), [3]);
  endWave(s);
  assert.deepEqual(singers(s.ext), [1, 2, 3]);
  startWave(s);
  s.spawnQueue = [];
  startWave(s); // Frühstart
  assert.deepEqual(singers(s.ext), [2, 3, 4]);
});

test('Lied: gehaltener Stein singt weiter, die anderen wandern jede Welle um ihn herum', () => {
  const s = game();
  assert.equal(tapStone(s, 4).ok, false, 'schweigende Steine lassen sich nicht halten');
  assert.ok(tapStone(s, 1).ok);
  assert.deepEqual([...singers(s.ext)].sort(), [0, 1, 2], 'Festhalten ändert nichts');
  let last = '';
  for (let w = 0; w < 14; w++) {
    const on = singers(s.ext);
    assert.equal(new Set(on).size, SONG.voices);
    assert.ok(on.includes(1));
    const key = String([...on].sort());
    assert.notEqual(key, last, `Welle ${w}: Lied steht`);
    last = key;
    s.ext.pos = advance(s.ext);
  }
  assert.ok(tapStone(s, 1).ok);
  assert.equal(s.ext.hold, null);
});

test('Verstärkung: nur im Kreis eines singenden Steins, nicht gestapelt, folgt dem Lied', () => {
  const s = game();
  s.gold = 10000;
  const near = buildTower(s, 'arrow', 2, 4).tower; // bei Stein 1
  const far = buildTower(s, 'arrow', 17, 12).tower; // bei Stein 7
  const base = towerStats(far, s.modifiers);
  assert.equal(towerStats(near, s.modifiers).damage, base.damage * SONG.damage);
  assert.equal(towerStats(near, s.modifiers).rate, base.rate * SONG.rate);
  for (let w = 0; w < 4; w++) endWave(s);
  assert.deepEqual(singers(s.ext), [4, 5, 6]);
  assert.equal(near.buff, null);
  assert.ok(far.buff);
});

test('Antippen: Steinkacheln treffen (auch Enter), Bauplätze nie', () => {
  const s = game();
  for (const [c, r] of STONE_TILES) assert.ok(mapHit(s, (c + 0.5) * TILE, (r + 1.5) * TILE));
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
    if (!canBuild(s, c, r).ok) continue;
    for (const dx of [0.05, 0.5, 0.95]) for (const dy of [0.05, 0.5, 0.95]) assert.ok(!mapHit(s, (c + dx) * TILE, (r + dy) * TILE), `${c},${r}`);
  }
  s.paused = true;
  assert.equal(tapStone(s, 0).ok, false);
});

test('Zeichnen: Figuren ohne Verlust, jeder Zustand zeichnet, reduzierte Bewegung ohne Funken', () => {
  assert.ok(parseFigure(art.scene).all.length > 3000);
  const names = new Set(Object.keys(songFigures()));
  const s = game();
  tapStone(s, 0);
  endWave(s);
  s.time += 0.3;
  const view = songView(s);
  assert.deepEqual(view.stones, ['fest', 'still', 'singt', 'singt', 'next', 'still', 'still']);
  const used = [...songParts(view, 0.2), ...songOverParts(view, 0.2)].map(([name]) => name);
  for (const name of used) assert.ok(names.has(name), name);
  for (const name of ['kreis-fest', 'siegel', 'halte-reif', 'funke', 'lied-funke', 'rille-0', 'finger']) assert.ok(used.includes(name), name);
  assert.ok(!songOverParts(view, 0.2, { reduced: true }).some(([n]) => n === 'lied-funke'));
  const mock = mockCtx(), ctx = mock.ctx;
  art.still(ctx);
  art.below(ctx, s, { t: 1 });
  art.above(ctx, s, { t: 1 });
  art.side(ctx, s, { t: 1 });
  assert.equal(mock.depth, 0);
  assert.ok(mock.counts.fill > 0);
});
