// Unit-Tests B-196 (Eiswelt) im Albtraum-Look (B-198 Zwei Fronten ist mit der Karte entfallen).
// Eiswelt neu (Brief eiswelt-neu, "Die Ewige Nacht von Frostmark"): fertige Albtraum-Szene ohne Rand-Deko der allgemeinen Schicht; die
// Prüfungen der Rand-Deko-Karten (Formen, Landmarken, Runen, Reserve, Teilchenzahlen) laufen über IDS (zurzeit keine). Die Szene selbst
// prüft tests/ice-frostmark.test.js; hier die Anschlüsse an die allgemeine Albtraum-Schicht.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, canBuild } from '../src/game.js';
import { ROWS, COLS } from '../src/config.js';
import { buildPaintedScene } from '../src/render-painted.js';
import { motionParticles } from '../src/render-nightmare.js';
import { NM_MAPS } from '../src/nm-maps/index.js';

const buildableOf = (s) => {
  const out = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (canBuild(s, c, r).ok) out.push([c, r]);
  return out;
};

test('B-196 (Eiswelt neu): Albtraum-Eiswelt ohne Rand-Deko, Reserve und allgemeine Bewegung; nur Rückfall-Palette', () => {
  const nm = NM_MAPS.ice;
  assert.deepEqual(nm.painted.ground, ['#7384ba', '#59689f', '#414f86']);
  assert.equal(nm.painted.path[3], '#a4cdea', 'Weg wie in der Szene (Nachtgrade)');
  assert.equal(nm.frame, undefined, 'keine Rand-Deko der allgemeinen Schicht');
  assert.equal(nm.reserve, undefined);
  assert.equal(nm.day, undefined, 'Normal-Look: Bewegung nur über die Szene');
  assert.deepEqual(nm.motion, []);
  const sc = buildPaintedScene(createGame({ mapId: 'ice', mode: 'nightmare' }), 'nightmare');
  assert.equal(sc.eyes.length, 0, 'keine Augen in der Rand-Deko');
  assert.equal(motionParticles('ice', false, sc.eyes).length, 0, 'keine doppelte Bewegung über der Szene');
  assert.equal(motionParticles('ice', true, sc.eyes).length, 0);
  assert.equal(motionParticles('ice', false, [], {}, 'normal').length, 0);
});

test('B-196/B-198 (Eiswelt neu): Albtraum hat dieselben Bauplätze und Hindernisse wie Normal (197)', () => {
  const n = createGame({ mapId: 'ice' }), a = createGame({ mapId: 'ice', mode: 'nightmare' });
  assert.deepEqual(buildableOf(a), buildableOf(n));
  assert.equal(buildableOf(a).length, 197);
  assert.deepEqual([...a.obstacles].sort(), [...n.obstacles].sort());
});
