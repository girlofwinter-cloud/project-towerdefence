// B-287 (Tester): Bergwerk-Albtraum (Freischaltung B-287a). Brief „Erfolg“: perfektes Spiel bis Welle 20 muss gehen,
// nicht leichter als Normal. Gemessen 05.12. (dt 1/30): normal Kanonen-Mix Welle 20 gewonnen (10 Leben), Albtraum
// Kanonen-Mix Welle 19 verloren; Gold-Spiel (goldSearch: std, base 7, early 0) im Albtraum gewonnen ohne Lebensverlust.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { strategyRun, goldRun, MIX_CANNON } from './sim.js';
import { checkGoldCondition } from '../../src/game.js';

const DT = 1 / 30;
const line = (name, s) => `${name} Welle ${s.wave}, ${s.lives} Leben (${s.status === 'won' ? 'gewonnen' : 'verloren'})`;

test('Albtraum mine: bestes Spiel mit Gold-Bedingung gewinnt Welle 20 ohne Lebensverlust (dt 1/30)', (t) => {
  const { state, lost } = goldRun('mine', DT, { order: 'std', base: 7, early: 0 }, 'nightmare');
  const cond = checkGoldCondition(state, 'mine');
  t.diagnostic(`${line('Gold-Spiel', state)}, ${lost} verloren, Bedingung ${cond.label}: ${cond.ok ? 'ja' : 'nein'}`);
  assert.equal(state.mode, 'nightmare');
  assert.ok(cond.ok, `Gold-Bedingung verletzt: ${cond.label}`);
  assert.equal(state.status, 'won', line('Gold-Spiel', state));
  assert.equal(lost, 0, `${lost} Leben verloren`);
});

test('Albtraum mine: nicht leichter als Normal (Kanonen-Mix kommt im Albtraum nicht weiter als normal)', (t) => {
  const normal = strategyRun(MIX_CANNON, DT, 'mine', false, 'normal').state;
  const nm = strategyRun(MIX_CANNON, DT, 'mine', false, 'nightmare').state;
  t.diagnostic(`normal ${line('Kanonen-Mix', normal)}; Albtraum ${line('Kanonen-Mix', nm)}`);
  assert.equal(nm.mode, 'nightmare');
  assert.equal(nm.status, 'lost', line('Kanonen-Mix Albtraum', nm));
  assert.ok(nm.wave <= normal.wave, 'Albtraum kommt weiter als normal');
});
