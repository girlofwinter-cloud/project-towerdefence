import test from 'node:test';
import assert from 'node:assert/strict';
import { MAPS, MAX_WAVES, maxWavesFor } from '../src/config.js';
import { createGame, startWave, update } from '../src/game.js';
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
  // Welle 12 hat keinen Boss: keine Finale-Ankündigung
  s.wave = LAST - 1;
  assert.equal(waveWarningView(s), null);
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
