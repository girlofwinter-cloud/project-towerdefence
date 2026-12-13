import test from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, MAX_WAVES, FINAL_NECRO_DELAY, NIGHTMARE, ENEMY_TYPES, maxWavesFor, waveFor, endlessWaveFor, endlessStage } from '../src/config.js';
import { createGame, startWave, update, spawnEnemy } from '../src/game.js';
import { waveHudView, startButtonView, wavePreviewText, waveWarningView, wavePlaqueView } from '../src/hud.js';
import { mapCards, bookView } from '../src/screens.js';
import { recordResult, emptyProgress, sanitizeProgress, resultLines, isNightmareUnlocked, mapProgress } from '../src/progress.js';
import { prepareWave, clearEnemies } from '../src/test-tools.js';

const LAST = MAPS.meadow.normalWaves;

test('Wiese: eigene Wellenzahl nur im Normalmodus', () => {
  assert.equal(LAST, 12);
  assert.equal(maxWavesFor('meadow'), LAST);
  assert.equal(maxWavesFor('meadow', 'normal'), LAST);
  assert.equal(maxWavesFor('meadow', 'nightmare'), MAX_WAVES);
  assert.equal(maxWavesFor('meadow', 'endless'), MAX_WAVES);
  for (const id of Object.keys(MAPS)) if (id !== 'meadow') assert.equal(maxWavesFor(id), MAX_WAVES, id);
});

// Letzte Welle starten, Gegner entfernen, ein Schritt
function clearWave(mode, wave) {
  const s = createGame({ mapId: 'meadow', mode });
  prepareWave(s, wave);
  assert.equal(startWave(s).ok, true);
  clearEnemies(s);
  update(s, 0.01);
  return s;
}

test('Wiese: Sieg nach Welle 12, im Albtraum erst nach Welle 20', () => {
  const s = clearWave('normal', LAST);
  assert.equal(s.wave, LAST);
  assert.equal(s.status, 'won');
  assert.equal(clearWave('normal', LAST - 1).status, 'playing');
  assert.equal(clearWave('nightmare', LAST).status, 'playing');
});

test('Wiese: HUD zeigt x / 12, nach Welle 12 keine Vorschau und kein Start', () => {
  const s = createGame({ mapId: 'meadow' });
  assert.deepEqual(waveHudView(s), { wave: 0, small: ` / ${LAST}` });
  s.wave = LAST;
  assert.equal(startButtonView(s).disabled, true);
  assert.equal(startWave(s).ok, false);
  assert.equal(wavePreviewText(s), null);
  assert.equal(wavePlaqueView(s), null);
  // Zwei Wellen vorher wird das Finale mit der Nekromantin angekündigt
  s.wave = LAST - 2;
  const warn = waveWarningView(s);
  assert.equal(warn.wave, LAST);
  assert.equal(warn.finale, true);
  assert.deepEqual(warn.bosses.map((b) => [b.type, b.count]), [['necro', 1]]);
});

test('Wiese: genau eine Nekromantin als Endboss in Welle 12, nur im Normalmodus', () => {
  const bosses = (list) => list.filter((e) => e.type === 'necro' || e.type === 'boss').map((e) => e.type);
  const list = waveFor(LAST, 'meadow');
  assert.deepEqual(bosses(list), ['necro']);
  assert.equal(list.at(-1).type, 'necro');
  assert.ok(list.at(-1).at - list.at(-2).at >= FINAL_NECRO_DELAY);
  assert.deepEqual(bosses(waveFor(LAST, 'meadow', createGame({ mapId: 'meadow' }).modifiers)), ['necro']);
  assert.deepEqual(bosses(waveFor(LAST, 'meadow', createGame({ mapId: 'meadow', mode: 'nightmare' }).modifiers)), []);
  assert.deepEqual(bosses(waveFor(LAST, 'meadow', NIGHTMARE)), []);
  assert.deepEqual(bosses(waveFor(LAST, 'meadow', { endless: true })), []);
  assert.deepEqual(bosses(endlessWaveFor(LAST - endlessStage(0), 'meadow')), []); // Endlos-Welle der Stufe 12
  for (const id of Object.keys(MAPS)) if (id !== 'meadow') assert.ok(!bosses(waveFor(LAST, id)).includes('necro'), id);
});

test('Wiese: die gespielte Welle 12 hat die Nekromantin nur im Normalmodus', () => {
  for (const [mode, n] of [['normal', 1], ['nightmare', 0]]) {
    const s = createGame({ mapId: 'meadow', mode });
    s.wave = LAST - 1;
    startWave(s);
    assert.equal(s.spawnQueue.filter((e) => e.type === 'necro').length, n, mode);
  }
});

test('Wiese: Nekromantin beschwört Skelette ohne Grabhügel', () => {
  const s = createGame({ mapId: 'meadow' });
  const necro = spawnEnemy(s, 'necro', LAST);
  s.waveActive = true;
  s.wave = LAST;
  for (let t = 0; t <= ENEMY_TYPES.necro.summonInterval; t += 0.1) update(s, 0.1);
  assert.equal(s.enemies.filter((e) => e.type === 'skeleton').length, ENEMY_TYPES.necro.summonCount);
  assert.ok(s.enemies.includes(necro));
});

test('Wiese: Sterne und Albtraum-Freischaltung nach 12 Wellen, alte Spielstände laden', () => {
  const p = emptyProgress();
  recordResult(p, { mapId: 'meadow', status: 'won', wave: LAST, lives: 10 });
  assert.equal(mapProgress(p, 'meadow').stars, 3);
  assert.equal(isNightmareUnlocked(p, 'meadow'), true);
  assert.match(mapCards(p)[0].line, new RegExp(`Welle ${LAST} / ${LAST}`));

  const old = sanitizeProgress({ maps: { meadow: { bestWave: 17, stars: 0 } } });
  assert.equal(mapProgress(old, 'meadow').bestWave, 17);
  const card = mapCards(old)[0];
  assert.equal(card.line, `Beste Welle ${LAST} / ${LAST}`);
  assert.match(resultLines(old, 'meadow', {})[0], new RegExp(`Welle ${LAST} `));
  const view = bookView(card, 'normal', old);
  assert.equal(view.goals[0].text, `Welle ${LAST} schaffen`);
  assert.ok(view.status.startsWith(`Beste Welle ${LAST} / ${LAST}`));
});
