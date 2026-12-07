// B-302: Weihnachtsdorf (grauer Weg): Wegform, Hindernisse, Flags, Bauplätze. Ausführen: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, canBuild } from '../src/game.js';
import { MAPS, COLS, ROWS, MAP_BOOKS } from '../src/config.js';
import { pathTiles } from '../src/path.js';

const M = MAPS.xmas;
const ALL = [M.waypoints, ...M.extraPaths];
const key = (c, r) => `${c},${r}`;

test('Weihnachtsdorf: zwei Eingänge links, zwei Ausgänge rechts, Wege kreuzen sich ohne Zusammenlauf', () => {
  assert.equal(ALL.length, 2);
  for (const w of ALL) {
    assert.ok(w[0][0] < 0 && w[w.length - 1][0] >= COLS, 'Eingang links, Ausgang rechts außerhalb');
    for (const [c, r] of w.slice(1, -1)) assert.ok(c >= 0 && c < COLS && r >= 0 && r < ROWS, `Wegpunkt ${c},${r} im Feld`);
    for (const [, r] of w) assert.ok(r >= 1 && r <= ROWS - 2, 'kein Weg direkt am oberen/unteren Rand');
    assert.ok(w.length >= 6, 'mindestens zwei Kurven');
  }
  assert.notEqual(ALL[0][0][1], ALL[1][0][1], 'verschiedene Eingänge');
  assert.notEqual(ALL[0].at(-1)[1], ALL[1].at(-1)[1], 'verschiedene Ausgänge');
  const [a, b] = ALL.map(pathTiles);
  const shared = [...a].filter((k) => b.has(k));
  assert.equal(shared.length, 1, 'genau eine Kreuzung (Marktplatz)');
  assert.ok(a.size >= 25 && b.size >= 25, `Weglängen ${a.size}/${b.size}`);
});

test('Weihnachtsdorf: Hindernisse nicht auf dem Weg, Flags gesetzt, kein Albtraum/Endlos', () => {
  const tiles = new Set(ALL.flatMap((w) => [...pathTiles(w)]));
  assert.ok(M.obstacles.length >= 4 && M.obstacles.length <= 6);
  for (const [c, r] of M.obstacles) {
    assert.ok(!tiles.has(key(c, r)), `Hindernis ${c},${r} auf dem Weg`);
    assert.ok(c >= 0 && c < COLS && r >= 0 && r < ROWS);
  }
  assert.equal(M.flagTiles.length, 2, 'Fahne je Eingang');
  assert.ok(M.noNightmare && M.noEndless);
  assert.ok(M.obstacleReason);
});

test('Weihnachtsdorf: genug Bauplätze, Hindernis und Weg nicht bebaubar, im Regal', () => {
  const s = createGame({ mapId: 'xmas' });
  let n = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (canBuild(s, c, r).ok) n++;
  assert.ok(n >= 200, `Bauplätze ${n}`);
  const [oc, or] = M.obstacles[0];
  assert.ok(!canBuild(s, oc, or).ok);
  assert.ok(MAP_BOOKS.some((b) => b.maps.includes('xmas')));
});
