// B-329a: geführter Einstieg (Schrittfolge tutorial.js, leichte Welle 1, Speichern).
import test from 'node:test';
import assert from 'node:assert/strict';
import { TUTORIAL, START_LIVES, ALVA, maxWavesFor } from '../src/config.js';
import { createGame, stepGame, buildTower, upgradeTower, upgradeCost, startWave } from '../src/game.js';
import { tutorialEligible, tutorialActive, startTutorial, endTutorial, advanceTutorial, tutorialAllows, tutorialLine } from '../src/tutorial.js';
import { emptyProgress, markTutorialDone, sanitizeProgress } from '../src/progress.js';
import { openTalk, closeTalk, endLine, loadAlvaOn, saveAlvaOn } from '../src/alva-talk.js';
import { END_TEXTS } from '../src/texts.js';

const [COL, ROW] = TUTORIAL.tile;
const newGame = () => createGame({ mapId: 'meadow', seed: 1 });
const ui = () => ({ ring: null, selectedTowerId: null });
const on = { mapId: 'meadow', mode: 'normal' };

test('Einstieg nur auf der ungewonnenen Wiese; ?fuehrung erzwingt ihn; Erledigt wird gespeichert', () => {
  const progress = emptyProgress();
  assert.equal(tutorialEligible({ ...on, progress }), true);
  assert.equal(tutorialEligible({ mapId: 'meadow', mode: 'nightmare', progress }), false);
  assert.equal(tutorialEligible({ ...on, progress, automated: true }), false);
  assert.equal(tutorialEligible({ ...on, progress, testMode: true }), false);
  const won = { maps: { meadow: { bestWave: 12, stars: 1 } } };
  assert.equal(tutorialEligible({ ...on, progress: won }), false);
  assert.equal(tutorialEligible({ ...on, progress: won, automated: true, force: true }), true);
  markTutorialDone(progress);
  assert.equal(tutorialEligible({ ...on, progress: sanitizeProgress(progress) }), false);
});

test('Schrittfolge von 1a bis fertig', () => {
  const state = createGame({ mapId: 'meadow', seed: 1 });
  const u = { ring: null, selectedTowerId: null };
  const tut = startTutorial(state);
  const step = (want, dt) => { advanceTutorial(tut, state, u, dt); assert.equal(tut.step, want); };
  u.ring = { col: COL, row: ROW };
  step('pick');
  buildTower(state, TUTORIAL.tower, COL, ROW);
  u.ring = null;
  step('start');
  startWave(state);
  step('wave');
  assert.equal(tutorialLine(tut), null);
  for (let i = 0; state.waveActive && i < 6000; i++) stepGame(state, 0.05);
  step('tower', TUTORIAL.waveEndDelay);
  u.selectedTowerId = state.towers[0].id;
  step('upgrade');
  upgradeTower(state, u.selectedTowerId);
  step('finish');
  assert.equal(tutorialLine(tut).mode, 'gespraech');
});

test('Erlaubte Aktionen je Schritt', () => {
  const actions = [['tile', true], ['tile', false], ['build', 'arrow'], ['build', 'cannon'], ['startWave'], ['upgrade'], ['ability'], ['sell']];
  const allowed = {
    tile: [['tile', true]], pick: [['build', 'arrow']], start: [['startWave']], wave: [],
    tower: [['tile', true]], upgrade: [['upgrade']], finish: [], off: actions,
  };
  for (const [step, list] of Object.entries(allowed)) {
    assert.deepEqual(actions.filter(([a, d]) => tutorialAllows({ step }, a, d)), list, step);
  }
});

test('Überspringen: alles frei, Auto-Start-Wahl bleibt', () => {
  const state = createGame({ mapId: 'meadow', autoWave: true });
  const tut = startTutorial(state);
  assert.equal(state.autoWave, false);
  endTutorial(tut, state, true);
  assert.equal(state.autoWave, true);
  assert.equal(state.tutorial, false);
  assert.equal(tutorialActive(tut), false);
});

test('Welle 1 im Einstieg: mit dem einen Pfeilturm kommt nichts durch, Gold reicht für den Ausbau', () => {
  const state = createGame({ mapId: 'meadow', seed: 1 });
  startTutorial(state);
  buildTower(state, TUTORIAL.tower, COL, ROW);
  startWave(state);
  for (let i = 0; state.waveActive && i < 6000; i++) stepGame(state, 0.05);
  assert.equal(state.lives, START_LIVES);
  assert.ok(state.gold >= upgradeCost(state.towers[0]));
});

test('B-329b: neue Typen der nächsten Welle, je Spielstand einmal, nie während der Welle', () => {
  const state = createGame({ mapId: 'meadow', seed: 1 });
  const progress = emptyProgress();
  assert.equal(openTalk(state, progress), null); // Welle 1: nur Goblins
  state.wave = 2;
  state.waveActive = true;
  assert.equal(openTalk(state, progress), null);
  state.waveActive = false;
  const talk = openTalk(state, progress);
  assert.deepEqual(talk.pages, ['runner']);
  assert.equal(closeTalk(talk, state, progress), true);
  assert.equal(openTalk(state, sanitizeProgress(progress)), null);
});

test('B-329b: solange Alva spricht, steht der Auto-Start-Countdown', () => {
  const state = createGame({ mapId: 'meadow', seed: 1 });
  state.wave = 2;
  state.autoWaveIn = 3;
  openTalk(state, emptyProgress());
  stepGame(state, 0.05);
  assert.equal(state.autoWaveIn, 3);
  assert.equal(state.autoWave, true);
});

test('B-329: endLine wählt je Spielende einen der 10 Sätze, Endlos keinen', () => {
  const max = maxWavesFor('meadow');
  const end = (status, extra) => ({ mapId: 'meadow', mode: 'normal', status, lives: 0, kills: 0, wave: max, ...extra });
  const won = (extra) => end('won', { lives: 8, track: { livesLost: 2 }, ...extra });
  const lost = (wave, extra) => end('lost', { wave, ...extra });
  const early = Math.floor(max * ALVA.end.earlyShare), late = Math.floor(max * ALVA.end.lateShare);
  const cases = [
    [won({ mode: 'nightmare' }), END_TEXTS.sieg.albtraum],
    [won({ track: undefined }), END_TEXTS.sieg.makellos],
    [won({ lives: ALVA.end.closeLives }), END_TEXTS.sieg.knapp],
    [won({ lives: ALVA.end.closeLives + 1, kills: 4 }), END_TEXTS.sieg.normalA],
    [won({ kills: 5 }), END_TEXTS.sieg.normalB],
    [lost(early, { mode: 'nightmare', track: { bossLeaked: true } }), END_TEXTS.niederlage.albtraum],
    [lost(early, { track: { bossLeaked: true } }), END_TEXTS.niederlage.boss],
    [lost(early), END_TEXTS.niederlage.frueh],
    [lost(early + 1), END_TEXTS.niederlage.mitte],
    [lost(late), END_TEXTS.niederlage.mitte],
    [lost(late + 1), END_TEXTS.niederlage.spaet],
  ];
  for (const [state, want] of cases) assert.deepEqual(endLine(state), { mood: want.ausdruck, text: want.text });
  assert.equal(new Set(cases.map(([, want]) => want)).size, 10);
  assert.equal(endLine(won({ mode: 'endless' })), null);
});

test('B-365: Alvas Schalter liest gültige Werte und fällt bei Speicherfehlern auf den Standard zurück', () => {
  const stored = new Map();
  const storage = {
    getItem: (key) => stored.get(key) ?? null,
    setItem: (key, value) => stored.set(key, String(value)),
  };
  assert.equal(loadAlvaOn(storage), ALVA.defaultOn);
  saveAlvaOn(storage, false);
  assert.equal(loadAlvaOn(storage), false);
  saveAlvaOn(storage, true);
  assert.equal(loadAlvaOn(storage), true);
  stored.set(ALVA.storageKey, 'false');
  assert.equal(loadAlvaOn(storage), ALVA.defaultOn);
  const blocked = {
    getItem() { throw new Error('gesperrt'); },
    setItem() { throw new Error('gesperrt'); },
  };
  assert.equal(loadAlvaOn(blocked), ALVA.defaultOn);
  assert.doesNotThrow(() => saveAlvaOn(blocked, false));
});
