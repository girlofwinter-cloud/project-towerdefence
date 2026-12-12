// B-186: Albtraum-Balancing (grob). Misst je Karte den Kanonen-Mix und das perfekte Spiel im Albtraum-Modus (dt 1/30).
// Die Feinabstimmung der NIGHTMARE-Werte macht der Mensch beim eigenen Testen; die Grenzen hier sind bewusst grob.
// B-189 (28.11.): Albtraum gewollt schwerer. Erster Versuch (hpFactor 1.4 ab Welle 1, rewardFactor 0.8) war im
// Spieltest des Menschen zu schwer; jetzt gestuft (hpSteps: Welle 8-11 mal 1.2, ab 12 mal 1.4, rewardFactor 1,
// Elite ab Welle 8 mit einem mehr). Die Skript-Strategien unterschätzen menschliches Spiel. Messung Welle/Leben
// vorher (B-186) -> erster Versuch -> jetzt:
//   Karte    Kanonen-Mix            perfektes Spiel
//   meadow   16/0 -> 3/0 -> 12/0    19/0 -> 3/0 -> 15/0
//   ice      15/0 -> 3/0 -> 12/0    20/0 -> 3/0 -> 15/0
//   fork     16/0 -> 3/0 -> 13/0    20/5 (gewonnen) -> 3/0 -> 15/0
//   twin     16/0 -> 5/0 -> 11/0    20/0 -> 3/0 -> 15/0
//   volcano  10/0 -> 5/0 -> 10/0    20/0 -> 5/0 -> 10/0
// 29.11. (Spieltest: kleine Gegner verpuffen, Bosse und Trolle zu stark): NIGHTMARE.typeHp (Grunzer/Flitzer x1.2, Trolle x0.85,
// Bosse x0.75). Jetzt Kanonen-Mix 16/15/17/12/16, perfektes Spiel 20 gewonnen/18/20 gewonnen/12/20 (meadow, ice, fork, twin, volcano).
// Grenzen: Kanonen-Mix scheitert, perfektes Spiel übersteht mindestens die Wellen 1-7 (dort wie bisher).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { strategyRun, perfectRun, MIX_CANNON, goldRun, GOLD_STRATEGY, balanceMaps, profileOf } from './sim.js';
import { NIGHTMARE_MAP_ORDER } from '../../src/progress.js';
import { MAPS } from '../../src/config.js';
import { checkGoldCondition } from '../../src/game.js';

// B-277 (04.12.): Grand-Prix-Ring dazu (Messung vor jeder Zahlenänderung, dt 1/30): normal Kanonen-Mix Welle 20 verloren,
// perfektes Spiel gewonnen mit 10 Leben; Albtraum Kanonen-Mix Welle 17 verloren, perfektes Spiel Welle 20 verloren
// B-292: aus der Kartenliste (Karten mit Albtraum), Ausnahmen über MAPS.<id>.balanceSkip (graveyard: nur Gold-Spiel, mine: eigene Datei, pirates: Balancing am Ende)
const MAPS_NIGHTMARE = balanceMaps('nightmareCannon', NIGHTMARE_MAP_ORDER);
const DT = 1 / 30;
const line = (name, s) => `${name} Welle ${s.wave}, ${s.lives} Leben (${s.status === 'won' ? 'gewonnen' : 'verloren'})`;

for (const mapId of MAPS_NIGHTMARE) {
  test(`Albtraum ${mapId}: Kanonen-Mix scheitert, perfektes Spiel übersteht die Wellen 1-7 (dt 1/30)`, (t) => {
    const cannon = strategyRun(MIX_CANNON, DT, mapId, !!MAPS[mapId].lava, 'nightmare').state;
    const best = perfectRun(mapId, DT, undefined, 'nightmare').state;
    t.diagnostic(`${line('Kanonen-Mix', cannon)}; ${line('perfektes Spiel', best)}`);
    assert.equal(cannon.mode, 'nightmare');
    // B-189: die stärkste einfache Strategie scheitert im Albtraum (vorher: verliert Leben oder scheitert)
    assert.equal(cannon.status, 'lost', line('Kanonen-Mix', cannon));
    // Angepasstes Spiel mit Aufrüsten und Fähigkeiten übersteht mindestens Welle 7 (gemessen 28.11. nach B-189: Welle 10-15;
    // vorher Grenze Welle 18 bei gemessen 19-20)
    assert.ok(best.status === 'won' || best.wave >= 8, line('perfektes Spiel', best));
  });
}

// Gold-Maßstab (Entscheidung des Menschen 30.11.): das beste Skript-Spiel MIT der Gold-Bedingung (überall „ohne
// Fähigkeiten“) gewinnt Welle 20 ohne Lebensverlust. Strategie je Karte: GOLD_STRATEGY aus goldSearch (sim.js).
// Stand 30.11. (Albtraum ohne Segen, weakCount 1.5, heavyHpCap 1.15): alle Karten außer Zwei Fronten (Welle 20) erreichen das Ziel;
// Karten in GOLD_OPEN laufen als todo (gemeldet, CI bleibt grün), bis die Schaffbarkeit geklärt ist.
// Erreicht eine Karte das Ziel, wird sie aus GOLD_OPEN gestrichen; danach darf sie nicht mehr zurück.
const GOLD_OPEN = ['race', 'coast']; // race: B-277, Gold-Spiel Welle 20 verloren (5 Leben), Zahlen entscheidet der Mensch; coast: B-299, Sim verliert 5 Leben, Mensch schafft es ohne Lebensverlust (06.12., Tempo 0,70)
// Vulkan ausgenommen (Mensch 12.12.): selbst durchgespielt und schaffbar, das Skript schafft ihn nicht.
for (const mapId of balanceMaps('nightmareGold', NIGHTMARE_MAP_ORDER).filter((id) => id !== 'volcano')) {
  test(`Albtraum ${mapId}: bestes Spiel mit Gold-Bedingung gewinnt ohne Lebensverlust (dt 1/30)`,
    { todo: GOLD_OPEN.includes(mapId) && 'Gold-Maßstab noch nicht erreicht' }, (t) => {
      const { state, lost } = goldRun(mapId, DT, GOLD_STRATEGY[profileOf(mapId)]);
      const cond = checkGoldCondition(state, mapId);
      t.diagnostic(`${line('Gold-Spiel', state)}, ${lost} verloren, Bedingung ${cond.label}: ${cond.ok ? 'ja' : 'nein'}, Strategie ${JSON.stringify(GOLD_STRATEGY[profileOf(mapId)])}`);
      assert.ok(cond.ok, `Gold-Bedingung verletzt: ${cond.label}`);
      assert.equal(state.status, 'won', line('Gold-Spiel', state));
      assert.equal(lost, 0, `${lost} Leben verloren`);
    });
}
