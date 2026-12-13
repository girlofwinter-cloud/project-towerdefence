// B-329a: geführter Einstieg auf der Wiese als reine Logik (kein DOM): Schrittfolge, erlaubte Aktionen, Zustand des Spiels.
// Schritte: tile (1a) -> pick (1b) -> start (2) -> wave (Welle 1) -> tower (3a) -> upgrade (3b) -> finish (Gespräch) -> off.
// Die Übergänge folgen dem Spielzustand (Ring offen, Turm steht, Welle läuft ...), nicht einzelnen Klicks.
import { TUTORIAL } from './config.js';
import { towerAt, setAutoWave } from './game.js';
import { mapProgress } from './progress.js';
import { TUTORIAL_TEXTS } from './texts.js';

const [COL, ROW] = TUTORIAL.tile;

// Einstieg nur auf der Wiese im Normalmodus. force (?fuehrung) zeigt ihn auch bei gewonnener oder erledigter Wiese,
// im automatisierten Browser und auf der Testseite.
export function tutorialEligible({ mapId, mode, progress, force = false, automated = false, testMode = false }) {
  if (mapId !== TUTORIAL.mapId || mode !== 'normal') return false;
  if (force) return true;
  return !automated && !testMode && !progress.tutorialDone && !(mapProgress(progress, mapId).stars > 0);
}

export const tutorialActive = (tut) => !!tut && tut.step !== 'off';

// Start in einem neuen Spiel: Auto-Start aus (ohne die gespeicherte Wahl zu ändern), Welle 1 leichter (game.js)
export function startTutorial(state) {
  state.tutorial = true;
  setAutoWave(state, false);
  return { step: 'tile', wait: 0 };
}

// Fertig oder übersprungen: alles frei, Auto-Start wieder wie vom Spieler gewählt
export function endTutorial(tut, state, autoWave) {
  if (!tutorialActive(tut)) return;
  tut.step = 'off';
  state.tutorial = false;
  setAutoWave(state, autoWave);
}

// ui: { ring, selectedTowerId }; dt in s. Rückgabe: true, wenn der Schritt gewechselt hat.
export function advanceTutorial(tut, state, ui, dt = 0) {
  if (!tutorialActive(tut)) return false;
  const before = tut.step;
  const tower = towerAt(state, COL, ROW);
  const ringOnTarget = !!ui.ring && ui.ring.col === COL && ui.ring.row === ROW;
  const selected = !!tower && ui.selectedTowerId === tower.id;
  if (tut.step === 'tile') {
    if (ringOnTarget) tut.step = 'pick';
  } else if (tut.step === 'pick') {
    if (tower) tut.step = 'start';
    else if (!ringOnTarget) tut.step = 'tile';
  } else if (tut.step === 'start') {
    if (state.wave >= 1) { tut.step = 'wave'; tut.wait = TUTORIAL.waveEndDelay; }
  } else if (tut.step === 'wave') {
    if (!state.waveActive) {
      tut.wait -= dt;
      if (tut.wait <= 1e-9) tut.step = 'tower';
    }
  } else if (tut.step === 'tower') {
    if (selected) tut.step = 'upgrade';
  } else if (tut.step === 'upgrade') {
    if (tower && tower.level >= TUTORIAL.upgradeLevel) tut.step = 'finish';
    else if (!selected) tut.step = 'tower';
  }
  return tut.step !== before;
}

// Aktionen: 'tile' (detail: trifft die Zielkachel), 'build' (detail: Turmtyp), 'startWave', 'upgrade' und alles Weitere
// ('select', 'ability', 'auto', 'target', 'sell', 'close'). Menü, Ton, Vollbild, Tempo und Pause sind immer frei.
export function tutorialAllows(tut, action, detail) {
  if (!tutorialActive(tut)) return true;
  switch (action) {
    case 'tile': return (tut.step === 'tile' || tut.step === 'tower') && detail === true;
    case 'build': return tut.step === 'pick' && detail === TUTORIAL.tower;
    case 'startWave': return tut.step === 'start';
    case 'upgrade': return tut.step === 'upgrade';
    default: return false;
  }
}

// Zeile der Sprachbox: { mode, mood, text } oder null (während der Welle bzw. ohne Einstieg)
const LINES = { tile: 'schritt1a', pick: 'schritt1b', start: 'schritt2', tower: 'schritt3a', upgrade: 'schritt3b', finish: 'fertig' };
export function tutorialLine(tut) {
  const line = tutorialActive(tut) ? TUTORIAL_TEXTS[LINES[tut.step]] : null;
  if (!line) return null;
  return { mode: tut.step === 'finish' ? 'gespraech' : 'fuehrung', mood: line.ausdruck, text: line.text };
}

// Ziel der Marken (Ring, Pfeil): 'tile' (Zielkachel), 'build' (Ringknopf), 'startWave', 'upgrade' oder null
const TARGETS = { tile: 'tile', pick: 'build', start: 'startWave', tower: 'tile', upgrade: 'upgrade' };
export const tutorialTarget = (tut) => (tutorialActive(tut) ? TARGETS[tut.step] ?? null : null);
