// B-239: Endlos-Modus Balancing. Ziel: recht schwer, viel Startgold, die Wand entsteht durch die Masse an Bossen;
// Welle 99 ist nicht zu schaffen. Läufe mit festem Seed (ENDLESS_SIM_SEED), Bonus-Wahl per pickBonus, dt 1/20
// (= MAX_SUBSTEP, der gröbste Schritt des Spiels; ganze Läufe bis Welle 60-90 dauern sonst 40-120 s je Lauf).
// Messung 28.11. (erreichte Endlos-Welle beim Verlieren, ganze Läufe), vorher (startGold 600, boss.perWave 0.13) -> jetzt
// (startGold 6000, boss.perWave 0.3, reward.maxFactor 6):
//   Karte      MIX_WEAK / MIX_ARROW   Kanonen-Mix   perfektes Spiel
//   meadow     5 / 5 -> 10 / 10       5 -> 57-58    9 -> 68-71
//   twin       5 / 5 -> 9 / 9         5 -> 67       7 -> 87-88
//   graveyard  5 / 6 -> 10 / 10-13    7 -> 56-58    8 -> 70-71
// Mit 600 Gold verloren alle Strategien in Welle 5 (Stufe 10, zwei Bosse) alle Leben. Die einfachen Strategien scheitern
// an Welle 9-10 (Stufe 18-20, letzte Welle des Normalmodus); erst ab rund 8000-10000 Startgold kommen sie darüber und
// erreichen dann fast ihre Brett-Grenze (Welle 51-61). Ein Ziel von Welle 25-35 ist mit diesen Strategien nicht erreichbar.
// Die ganzen Läufe der starken Strategien sind zu teuer für die Testsuite; geprüft wird daher (1) der ganze Lauf der
// einfachen Strategien und (2) das volle Brett je Strategie in einzelnen Wellen (endlessBoardWave, siehe sim.js), das
// die Läufe ab etwa Welle 30 haben (Gold reicht dann für alle Plätze auf Höchststufe).
// Nachtrag B-239 (Entscheidung des Menschen: startGold 999): dazu ENDLESS.rampHp (Gegner-Leben in Welle 1 mal 0.35,
// linear bis 1 ab Welle 25). Messung 28.11., dt 1/20, meadow/twin/graveyard: MIX_WEAK 9/8/9, MIX_ARROW 9/9/51,
// Kanonen-Mix 57/67/57. Ohne Rampe scheiterten mit 999 Gold alle Strategien an Welle 5-9.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { strategyRun, endlessBoardWave, MIX_WEAK, MIX_ARROW, MIX_CANNON } from './sim.js';

const DT = 1 / 20;
const ENDLESS_MAPS = ['meadow', 'twin', 'graveyard'];
const line = (name, s) => `${name}: Welle ${s.wave}, ${s.lives} Leben (${s.status})`;

for (const mapId of ENDLESS_MAPS) {
  test(`B-239 Endlos ${mapId}: einfache Strategien halten die Wellen 1-5 ohne Lebensverlust und scheitern vor Welle 25`, (t) => {
    for (const [name, mix] of [['MIX_WEAK', MIX_WEAK], ['MIX_ARROW', MIX_ARROW]]) {
      const { state, lost, progress } = strategyRun(mix, DT, mapId, false, 'endless');
      t.diagnostic(line(name, state));
      assert.equal(state.mode, 'endless');
      // Wellen 1-5 weder trivial verloren noch leer (Gegner kommen ein Stück weit)
      assert.deepEqual(lost.slice(0, 5), [0, 0, 0, 0, 0], `${name} ${mapId}`);
      assert.ok(Math.max(...progress.slice(0, 5)) > 0.2, `${name} ${mapId}: Wellen 1-5 nicht leer`);
      // gemessen Welle 9-13
      assert.equal(state.status, 'lost', line(name, state));
      assert.ok(state.wave >= 8 && state.wave < 25, line(name, state));
    }
  });
}

// Kanonen-Mix: volles Brett hält Welle 50 und scheitert spätestens an Welle 60 (Zwei Fronten: 75, die Bosse verteilen
// sich dort auf zwei Wege; gemessen scheitert es dort an der Fledermaus-Welle 67)
const CANNON_FAIL = { meadow: 60, twin: 75, graveyard: 60 };
for (const mapId of ENDLESS_MAPS) {
  test(`B-239 Endlos ${mapId}: Kanonen-Mix (volles Brett) hält Welle 50, nicht Welle ${CANNON_FAIL[mapId]}`, (t) => {
    const hold = endlessBoardWave(MIX_CANNON, mapId, 50, DT);
    const fail = endlessBoardWave(MIX_CANNON, mapId, CANNON_FAIL[mapId], DT);
    t.diagnostic(`${line('Welle 50', hold.state)}, ${hold.lost} verloren; ${line(`Welle ${CANNON_FAIL[mapId]}`, fail.state)}`);
    assert.equal(hold.state.status, 'playing', line('Welle 50', hold.state));
    assert.equal(fail.state.status, 'lost', line(`Welle ${CANNON_FAIL[mapId]}`, fail.state));
  });
}
