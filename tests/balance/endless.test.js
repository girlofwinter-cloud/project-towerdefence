// B-239: Endlos-Modus Balancing. Zielbild des Menschen: Welle 1-10 Aufbau ohne Druck, 10-25 wie späte Normal-Phase,
// 25-50 hart, 50-80 viele Bosse, Welle 99 praktisch unmöglich. Kanonen-Mix etwa Welle 50-70, schwache Strategien 20-35.
// Werte: endlessStage(n) = n + 2 (gleichmäßig), startGold 999, boss.perWave 0.45 (Deckel max 100), reward.maxFactor 6.
// Läufe mit festem Seed (ENDLESS_SIM_SEED), Bonus-Wahl per pickBonus, dt 1/20 (= MAX_SUBSTEP, der gröbste Schritt des
// Spiels; ganze Läufe bis Welle 60-90 dauern 25-70 s je Lauf und sind zu teuer für die Testsuite).
// Messung 28.11., ganze Läufe, erreichte Endlos-Welle beim Verlieren (meadow / twin / graveyard):
//   MIX_WEAK 59 / 11 / 18, MIX_ARROW 58 / 17 / 59, Kanonen-Mix 65 / 12 / 65, perfektes Spiel 73 / 91 / 80.
//   (boss.perWave 0.3: perfektes Spiel 85 / 97 / 93; 0.6: Kanonen-Mix 60 / 12 / 62, perfektes Spiel 72 / 90 / 73)
// Auf Zwei Fronten scheitern alle einfachen Strategien früh (Welle 11-17, Stufe 13-19); auf der Wiese kommen die
// schwachen Strategien dagegen fast so weit wie der Kanonen-Mix.
// Geprüft werden (1) die ersten 15 Wellen der schwachen Strategien als ganzer Lauf und (2) das volle Brett je Strategie
// in einzelnen Wellen (endlessBoardWave, siehe sim.js), das die Läufe ab etwa Welle 30 haben.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { strategyRun, endlessBoardWave, MIX_WEAK, MIX_ARROW, MIX_CANNON } from './sim.js';

const DT = 1 / 20;
const ENDLESS_MAPS = ['meadow', 'twin', 'graveyard'];
const line = (name, s) => `${name}: Welle ${s.wave}, ${s.lives} Leben (${s.status})`;

// Gemessen 28.11.: twin scheitern die schwachen Strategien an Welle 11 und 17, sonst ab Welle 18
const SURVIVE = { meadow: 15, twin: 10, graveyard: 15 };
for (const mapId of ENDLESS_MAPS) {
  test(`B-239 Endlos ${mapId}: schwache Strategien halten die Wellen 1-5 ohne Lebensverlust und überstehen Welle ${SURVIVE[mapId]}`, (t) => {
    for (const [name, mix] of [['MIX_WEAK', MIX_WEAK], ['MIX_ARROW', MIX_ARROW]]) {
      const { state, lost, progress } = strategyRun(mix, DT, mapId, false, 'endless', SURVIVE[mapId]);
      t.diagnostic(line(name, state));
      assert.equal(state.mode, 'endless');
      // Wellen 1-5 weder trivial verloren noch leer (Gegner kommen ein Stück weit)
      assert.deepEqual(lost.slice(0, 5), [0, 0, 0, 0, 0], `${name} ${mapId}`);
      assert.ok(Math.max(...progress.slice(0, 5)) > 0.2, `${name} ${mapId}: Wellen 1-5 nicht leer`);
      assert.ok(state.wave >= SURVIVE[mapId], line(name, state));
    }
  });
}

// Volles Brett: der Kanonen-Mix hält Welle 40 und die Trennwelle, das MIX_WEAK-Brett scheitert an der Trennwelle.
// Gemessen 28.11.: Kanonen-Brett hält 60 (twin 65), verliert 65 (twin hält 65); MIX_WEAK-Brett hält 55 (twin 60).
// graveyard 29.11. nach PR #165 (seltenere Skelett-Trupps): MIX_WEAK hält 60, scheitert an 62; Kanonen hält 62, verliert 64.
const SPLIT = { meadow: 60, twin: 65, graveyard: 62 };
for (const mapId of ENDLESS_MAPS) {
  test(`B-239 Endlos ${mapId}: volles Brett hält Welle 40 und ${SPLIT[mapId]} mit Kanonen-Mix, MIX_WEAK scheitert an ${SPLIT[mapId]}`, (t) => {
    const hold = endlessBoardWave(MIX_CANNON, mapId, 40, DT);
    const cannon = endlessBoardWave(MIX_CANNON, mapId, SPLIT[mapId], DT);
    const weak = endlessBoardWave(MIX_WEAK, mapId, SPLIT[mapId], DT);
    t.diagnostic(`${line('Kanonen-Mix', cannon.state)}; ${line('MIX_WEAK', weak.state)}`);
    assert.equal(hold.state.status, 'playing', line('Kanonen-Mix Welle 40', hold.state));
    assert.equal(cannon.state.status, 'playing', line('Kanonen-Mix', cannon.state));
    assert.equal(weak.state.status, 'lost', line('MIX_WEAK', weak.state));
  });
}
