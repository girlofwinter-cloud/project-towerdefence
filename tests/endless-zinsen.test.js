// B-238: Endlos-Modus, Zinsen auf gespartes Gold am Ende jeder Welle.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ENDLESS, waveBonus, endlessStage } from '../src/config.js';
import { createGame, startWave, update } from '../src/game.js';

const { rate, cap } = ENDLESS.interest;

// Welle sofort beenden (Spawn-Liste und Gegner leeren, ein Schritt)
function clearWave(s) {
  s.spawnQueue = [];
  s.enemies = [];
  update(s, 1 / 60);
}
// Gold nach dem Ende von Welle 1, wenn vor dem Ende `gold` vorhanden war
function goldAfterWave1(mode, gold) {
  const s = createGame({ mode, seed: 5 });
  startWave(s);
  s.gold = gold;
  s.effects = [];
  clearWave(s);
  return s;
}

test('B-238: Konfiguration rate 0.05, cap 50', () => {
  assert.equal(rate, 0.05);
  assert.equal(cap, 50);
});

test('B-238: Zinsen = floor(Gold vor dem Wellenbonus * rate), dazu Wellenbonus', () => {
  const s = goldAfterWave1('endless', 250);
  const interest = Math.floor(250 * rate);
  assert.equal(s.lastInterest, interest);
  assert.equal(s.gold, 250 + interest + waveBonus(endlessStage(1)));
  assert.ok(s.effects.some((fx) => fx.kind === 'coin' && fx.text === `+${interest} Zinsen`));
});

test('B-238: Zinsen höchstens cap', () => {
  const s = goldAfterWave1('endless', 100000);
  assert.equal(s.lastInterest, cap);
  assert.equal(s.gold, 100000 + cap + waveBonus(endlessStage(1)));
});

test('B-238: kein Gold, keine Zinsen und kein Zins-Effekt', () => {
  const s = goldAfterWave1('endless', 10);
  assert.equal(s.lastInterest, 0);
  assert.ok(!s.effects.some((fx) => fx.text?.includes('Zinsen')));
});

test('B-238: Normal und Albtraum ohne Zinsen', () => {
  for (const mode of ['normal', 'nightmare']) {
    const s = goldAfterWave1(mode, 1000);
    assert.equal(s.lastInterest, undefined, mode);
    assert.ok(!s.effects.some((fx) => fx.text?.includes('Zinsen')), mode);
    assert.equal(s.gold - 1000, waveBonus(1), `${mode}: nur der Wellenbonus`);
  }
});

test('B-238: genau einmal je Wellenende, weitere Schritte zahlen nichts', () => {
  const s = goldAfterWave1('endless', 400);
  const after = s.gold;
  update(s, 1 / 60);
  update(s, 1 / 60);
  assert.equal(s.gold, after);
  assert.equal(s.effects.filter((fx) => fx.text?.includes('Zinsen')).length, 1);
});

test('B-238: kein Zins beim Frühstart, nur am echten Wellenende', () => {
  const s = createGame({ mode: 'endless', seed: 5 });
  startWave(s);
  s.spawnQueue = [];
  s.gold = 1000;
  const res = startWave(s); // Frühstart: Welle 1 läuft noch (Gegner unterwegs)
  assert.equal(res.ok, true);
  assert.equal(s.gold, 1000 + waveBonus(endlessStage(1)) + res.bonus);
  assert.equal(s.lastInterest, 0);
  assert.ok(!s.effects.some((fx) => fx.text?.includes('Zinsen')));
  const before = s.gold;
  clearWave(s);
  assert.equal(s.lastInterest, Math.min(cap, Math.floor(before * rate)));
  assert.equal(s.gold, before + s.lastInterest + waveBonus(endlessStage(2)));
});
