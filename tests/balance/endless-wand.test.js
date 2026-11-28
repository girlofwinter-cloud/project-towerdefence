// B-239: Endlos-Modus, Welle 99 ist nicht zu schaffen (Messwerte und Verfahren in endless.test.js). Eigene Datei, damit
// sie parallel zu den übrigen Balancing-Tests läuft.
// Das volle Brett des perfekten Spiels (alle kühlen Plätze, Höchststufe, Boni, Meteor und Kälteschock) verliert in
// Welle 90 mit vollen Leben alle Leben; gemessen 28.11.: hält Welle 60 überall, Welle 80 auf twin und graveyard.
// Ganze Läufe des perfekten Spiels endeten in Welle 68-71 (meadow, graveyard) und 87-88 (twin).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { endlessBoardWave } from './sim.js';

const DT = 1 / 20;
const WALL = 90;

for (const mapId of ['meadow', 'twin', 'graveyard']) {
  test(`B-239 Endlos ${mapId}: auch das perfekte Spiel (volles Brett) hält Welle ${WALL} nicht, Welle 99 unerreichbar`, (t) => {
    const { state, lost } = endlessBoardWave('perfect', mapId, WALL, DT);
    t.diagnostic(`Welle ${state.wave}: ${lost} Leben verloren (${state.status})`);
    assert.equal(state.status, 'lost', `${mapId}: Welle ${WALL} gehalten`);
  });
}
