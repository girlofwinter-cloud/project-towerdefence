import test from 'node:test';
import assert from 'node:assert/strict';
import { parseArgs } from '../tools/design-kit/snap.mjs';

const paths = ['szene.svg', 'bild.png'];

test('snap behält ohne Ausschnitt die Ansicht der Szene bei', () => {
  assert.deepEqual(parseArgs(paths), { svg: paths[0], png: paths[1] });
});

test('snap skaliert die Pixelmaße und behält die SVG-Koordinaten bei', () => {
  const args = [...paths, '-20', '0', '400', '201'];
  assert.deepEqual(parseArgs(args).crop, { viewBox: '-20 0 400 201', width: 400, height: 201 });
  assert.deepEqual(parseArgs([...args, '1.5']).crop, { viewBox: '-20 0 400 201', width: 600, height: 302 });
});

test('snap weist falsche Pfade, unvollständige und ungültige Ausschnitte zurück', () => {
  assert.throws(() => parseArgs([]), /Aufruf/);
  assert.throws(() => parseArgs(paths.toReversed()), /Aufruf/);
  for (const values of ['0 0', '0 0 1 1 2 3', 'x 0 1 1', '0 Infinity 1 1', '0 0 -1 1',
    '0 0 1 0', '0 0 1 1 0', '0 0 1 1 0.1', '0 0 1 1 1e99']) {
    assert.throws(() => parseArgs([...paths, ...values.split(' ')]), /Aufruf|Ungültiger/);
  }
});
