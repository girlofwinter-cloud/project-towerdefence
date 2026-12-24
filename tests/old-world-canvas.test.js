import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ease, motionTable, sample } from '../src/old-world-canvas.js';

const { animationen } = JSON.parse(readFileSync(new URL('../assets/welten/alte-welt/insel-motion.json', import.meta.url), 'utf8'));
const table = motionTable(animationen);
const at = (id, time, delay = 0) => {
  const m = table.get(id);
  return sample(m.keys, m.easing, m.ms, delay, time);
};

test('Akt III Canvas: Kurven beginnen bei 0, enden bei 1, ease-in-out ist in der Mitte 0.5', () => {
  assert.equal(ease('linear', 0.3), 0.3);
  assert.ok(Math.abs(ease('ease-in-out', 0.5) - 0.5) < 1e-4);
  assert.ok(ease('ease-in-out', 0.2) < 0.2);
});

test('Akt III Canvas: Stand zwischen Keyframes, Schleife und negativer Versatz', () => {
  const half = table.get('brandung').ms / 2;
  assert.ok(Math.abs(at('brandung', 0).ops[0][1][0] - 1) < 1e-6);
  assert.ok(Math.abs(at('brandung', 0).opacity - 0.32) < 1e-6);
  assert.ok(Math.abs(at('brandung', half).ops[0][1][0] - 1.021) < 1e-3);
  assert.ok(Math.abs(at('brandung', 2 * half).opacity - 0.32) < 1e-6);
  assert.ok(Math.abs(at('wellen', 0, -2300).opacity - at('wellen', 2300).opacity) < 1e-6);
});

test('Akt III Canvas: jede Bewegung liefert zu jeder Zeit gültige Zahlen', () => {
  for (const [id, m] of table) {
    assert.ok(m.origin.every(Number.isFinite), id);
    for (let i = 0; i <= 40; i++) {
      const { ops, opacity } = at(id, (m.ms * i) / 40);
      assert.ok(ops.every(([, args]) => args.every(Number.isFinite)), id);
      assert.ok(opacity === null || Number.isFinite(opacity), id);
    }
  }
});
