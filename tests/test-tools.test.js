// Tests für die Werkzeuge der Testseite (src/test-tools.js).
import { test } from 'node:test';
import { NIGHTMARE as SURCHARGE } from '../src/config.js';
SURCHARGE.active = true; // B-394: die Albtraum-Aufschläge sind im Spiel aus; diese Datei prüft sie weiterhin
import assert from 'node:assert/strict';
import { createGame, startWave, stepGame, buildTower } from '../src/game.js';
import { MAX_WAVES, START_LIVES, TEST_TOOLS, MAPS, waveFor, waveBonus, ENEMY_TYPES, maxWavesFor } from '../src/config.js';
import { clampWave, prepareWave, clearEnemies, applyCheats, resetCooldowns, forceEnd, waveGold } from '../src/test-tools.js';
import { onLongMap, LONG_MAP } from './helpers.js';

test('Testseite: clampWave begrenzt auf 1..MAX_WAVES, ungültig ergibt 1', () => {
  assert.equal(clampWave(5), 5);
  assert.equal(clampWave('7'), 7);
  assert.equal(clampWave(3.9), 3);
  assert.equal(clampWave(0), 1);
  assert.equal(clampWave(-4), 1);
  assert.equal(clampWave(MAX_WAVES + 10), MAX_WAVES);
  assert.equal(clampWave(NaN), 1);
  assert.equal(clampWave('abc'), 1);
  assert.equal(clampWave(Infinity), 1);
});

test('Testseite: prepareWave setzt vor Welle n, nächster Start ist Welle n, Türme bleiben', () => onLongMap(() => {
  for (const mapId of Object.keys(MAPS)) {
    const s = createGame({ mapId });
    const n = Math.min(15, maxWavesFor(mapId));
    s.gold = 10000;
    const tower = s.towers.length;
    startWave(s);
    stepGame(s, 3);
    assert.equal(prepareWave(s, 15), n);
    assert.equal(s.wave, n - 1);
    assert.equal(s.waveActive, false);
    assert.deepEqual([s.enemies.length, s.spawnQueue.length, s.projectiles.length], [0, 0, 0]);
    assert.equal(s.towers.length, tower);
    const res = startWave(s);
    assert.equal(res.ok, true);
    assert.equal(res.wave, n);
    assert.ok(s.spawnQueue.length > 0);
  }
}));

test('Testseite: prepareWave auf letzte Welle, Sieg danach möglich', () => onLongMap(() => {
  for (const [mapId, last] of [['meadow', maxWavesFor('meadow')], [LONG_MAP, MAX_WAVES]]) {
    const s = createGame({ mapId });
    prepareWave(s, last);
    assert.equal(startWave(s).wave, last, mapId);
    clearEnemies(s);
    stepGame(s, 0.1);
    assert.equal(s.status, 'won', mapId);
  }
}));

test('Testseite: prepareWave nach Spielende macht das Spiel wieder spielbar', () => {
  const s = createGame();
  forceEnd(s, 'lost');
  s.lives = 0;
  prepareWave(s, 3);
  assert.equal(s.status, 'playing');
  assert.equal(s.lives, START_LIVES);
  assert.equal(startWave(s).wave, 3);
});

test('Testseite: clearEnemies beendet die Welle beim nächsten Schritt mit Bonus', () => {
  const s = createGame();
  startWave(s);
  stepGame(s, 2);
  const gold = s.gold;
  clearEnemies(s);
  stepGame(s, 0.05);
  assert.equal(s.waveActive, false);
  assert.ok(s.gold > gold);
});

test('Testseite: applyCheats hält Gold und Leben oben, ohne Optionen ändert sich nichts', () => {
  const s = createGame();
  s.gold = 5; s.lives = 2;
  applyCheats(s);
  assert.deepEqual([s.gold, s.lives], [5, 2]);
  applyCheats(s, { infiniteGold: true });
  assert.equal(s.gold, TEST_TOOLS.gold);
  assert.equal(s.lives, 2);
  applyCheats(s, { invincible: true });
  assert.equal(s.lives, START_LIVES);
  // Mehr Gold als der Vorrat wird nicht gekürzt
  s.gold = TEST_TOOLS.gold + 50;
  applyCheats(s, { infiniteGold: true });
  assert.equal(s.gold, TEST_TOOLS.gold + 50);
});

test('Testseite: mit unbegrenztem Gold sind Bauen und Bauen danach weiter möglich', () => {
  const s = createGame();
  applyCheats(s, { infiniteGold: true });
  let built = 0;
  for (let c = 0; c < 20 && built < 3; c++) for (let r = 0; r < 12 && built < 3; r++) {
    if (buildTower(s, 'cannon', c, r).ok) { built++; applyCheats(s, { infiniteGold: true }); }
  }
  assert.equal(built, 3);
  assert.equal(s.gold, TEST_TOOLS.gold);
});

test('Testseite: invincible rettet kein bereits verlorenes Spiel', () => {
  const s = createGame();
  forceEnd(s, 'lost');
  s.lives = 0;
  applyCheats(s, { invincible: true });
  assert.equal(s.lives, 0);
  assert.equal(s.status, 'lost');
});

test('Testseite: resetCooldowns macht alle Fähigkeiten sofort bereit', () => {
  const s = createGame();
  s.time = 100;
  for (const a of Object.values(s.abilities)) { a.readyAt = 500; a.uses = 3; }
  resetCooldowns(s);
  for (const a of Object.values(s.abilities)) assert.deepEqual([a.readyAt, a.uses], [100, 0]);
});

test('Testseite: forceEnd setzt nur won oder lost', () => {
  const s = createGame();
  startWave(s);
  stepGame(s, 2);
  assert.equal(forceEnd(s, 'kaputt'), false);
  assert.equal(s.status, 'playing');
  assert.equal(forceEnd(s, 'won'), true);
  assert.equal(s.status, 'won');
  assert.equal(s.enemies.length, 0);
  assert.equal(s.waveActive, false);
});

test('B-121: prepareWave und forceEnd beenden einen laufenden Countdown (kein ungewollter Auto-Start)', () => {
  const s = createGame();
  s.autoWaveIn = 3;
  prepareWave(s, 5);
  assert.equal(s.autoWaveIn, null);
  stepGame(s, 1 / 60, 1);
  for (let i = 0; i < 600; i++) stepGame(s, 1 / 60, 1);
  assert.equal(s.wave, 4, 'vorbereitete Welle startet erst manuell');
  s.autoWaveIn = 3;
  forceEnd(s, 'won');
  assert.equal(s.autoWaveIn, null);
});

// B-189 (Tester): Unbegrenztes Gold ist ein Schalter; aus = Gold bleibt, an = auffüllen, wieder aus = nichts zurücksetzen
test('B-189: applyCheats Gold-Schalter aus/an/aus', () => {
  const s = createGame();
  s.gold = 0;
  applyCheats(s, {});
  assert.equal(s.gold, 0, 'Standard aus');
  applyCheats(s, { infiniteGold: true });
  assert.equal(s.gold, TEST_TOOLS.gold);
  s.gold = 5;
  applyCheats(s, { infiniteGold: false });
  assert.equal(s.gold, 5, 'Ausschalten lässt Gold unverändert');
});

// Testseite: Gold bis Welle n (Startgold + Kopfgeld der geplanten Gegner + Wellenboni), ohne den Spielzustand zu ändern
test('Testseite: waveGold = eingenommenes Gold bis zum Start von Welle n', () => onLongMap(() => {
  const s = createGame({ mapId: LONG_MAP });
  assert.equal(waveGold(s, 1), s.gold, 'Welle 1: Startgold');
  // Welle 3 im Normalmodus von Hand: Kopfgeld der Wellen 1 und 2 plus Boni
  let want = s.gold;
  for (const w of [1, 2]) want += waveFor(w, LONG_MAP).reduce((sum, e) => sum + ENEMY_TYPES[e.type].reward, 0) + waveBonus(w);
  assert.equal(waveGold(s, 3), want);
  for (let w = 2; w <= MAX_WAVES; w++) assert.ok(waveGold(s, w) > waveGold(s, w - 1), `Welle ${w} mehr als davor`);
  assert.equal(waveGold(s, MAX_WAVES + 5), waveGold(s, MAX_WAVES), 'Welle begrenzt');
  // Albtraum: Elite-Gegner bringen mehr Gold
  const nm = createGame({ mapId: LONG_MAP, mode: 'nightmare' });
  assert.ok(waveGold(nm, 15) > waveGold(s, 15));
  // Zustand unverändert
  const before = JSON.stringify([s.gold, s.enemies.length, s.nextId, s.wave]);
  waveGold(s, 12);
  assert.equal(JSON.stringify([s.gold, s.enemies.length, s.nextId, s.wave]), before);
  // Wiese: begrenzt auf ihre eigene letzte Welle
  const m = createGame({ mapId: 'meadow' });
  const last = maxWavesFor('meadow');
  for (let w = 2; w <= last; w++) assert.ok(waveGold(m, w) > waveGold(m, w - 1), `Wiese Welle ${w}`);
  assert.equal(waveGold(m, last + 5), waveGold(m, last));
}));

// ---------- B-383: Weltzustände der Testseite ----------
import { WORLD_PRESETS, worldPreset } from '../src/test-tools.js';
import { WORLD_ROUTE } from '../src/config.js';
import { emptyProgress } from '../src/progress.js';
import { siteStates, continueTarget } from '../src/world-view.js';
import { worldsView } from '../src/worlds-view.js';

const presetProgress = (id) => ({ ...emptyProgress(), maps: worldPreset(id).maps });

test('B-383: jeder Weltzustand-Knopf hat eine Vorgabe, unbekannte Vorgabe ergibt null', () => {
  assert.deepEqual(WORLD_PRESETS.map((p) => p.label), ['Nichts gewonnen', 'Zwischenstand', 'Alles geschafft', 'Alles 3 Sterne', 'Akt 3 entdeckt']);
  for (const { id } of WORLD_PRESETS) assert.ok(worldPreset(id), id);
  assert.equal(worldPreset('x'), null);
});

test('B-383: Vorgaben setzen nur Karten der Route, mit gültigen Wellen und Sternen', () => {
  const ids = new Set(WORLD_ROUTE.map((s) => s.map));
  for (const { id } of WORLD_PRESETS) {
    for (const [map, rec] of Object.entries(worldPreset(id).maps)) {
      assert.ok(ids.has(map), map);
      assert.equal(rec.bestWave, maxWavesFor(map));
      assert.ok(rec.stars >= 1 && rec.stars <= 3);
    }
  }
});

test('B-383: Nichts gewonnen = erster Ort, Zwischenstand = teils gewonnen, alles geschafft = kein nächster Ort', () => {
  assert.deepEqual(worldPreset('leer').maps, {});
  assert.equal(continueTarget(presetProgress('leer')).mode, 'next');
  const mid = Object.keys(worldPreset('zwischen').maps).length;
  const main = WORLD_ROUTE.filter((s) => s.type === 'route').length;
  assert.ok(mid > 0 && mid < main);
  assert.equal(continueTarget(presetProgress('zwischen')).mode, 'next');
  const done = presetProgress('fertig');
  assert.notEqual(continueTarget(done).mode, 'next');
  const states = Object.values(siteStates(done).states);
  assert.ok(states.length > 0 && !states.includes('next'));
});

test('B-383: nur "Akt 3 entdeckt" öffnet die Welten-Ebene und hebt den Nebel; "Alles 3 Sterne" ist ohne Vorschau neblig', () => {
  assert.equal(worldPreset('entdeckt').view, 'welten');
  assert.ok(WORLD_PRESETS.filter((p) => p.id !== 'entdeckt').every((p) => worldPreset(p.id).view === 'insel' && !worldPreset(p.id).preview));
  const p = presetProgress('entdeckt');
  assert.equal(worldsView(p, { preview: true }).discovered, true);
  assert.equal(worldsView(presetProgress('leer'), {}).discovered, false);
  assert.equal(worldsView(p, { preview: true }).seals.find((s) => s.fog), undefined);
});
