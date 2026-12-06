// B-297: Wellen-Vorlage für neue Karten (Beispiel an bestehender Karte, keine Balancing-Zahlen werden geändert).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { waveReport, formatWaveReport, WAVE_SEGMENTS } from './sim.js';
import { MAPS } from '../../src/config.js';

const DT = 1 / 20;

test('B-297: Bericht für Karte "fork" gegen ähnlichste Karte, Tabelle mit allen Wellenabschnitten', (t) => {
  const r = waveReport('fork', DT);
  t.diagnostic(`\n${formatWaveReport(r)}`);
  assert.equal(r.rows.length, WAVE_SEGMENTS.length);
  for (const x of r.rows) assert.equal(x.diff, x.sim - x.target);
  // eigene Zielkurve: gleiche Werte ergeben Abweichung 0
  const same = waveReport('fork', DT, { ref: r.ref, target: r.rows.map((x) => x.sim) });
  assert.ok(same.rows.every((x) => x.diff === 0));
  assert.equal(MAPS.fork.modifiers?.enemySpeed ?? 1, 1); // bestehende Zahlen unverändert
});
