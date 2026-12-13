// B-329b: Alva erklärt neue Gegner und Bosse (reine Logik, kein DOM). Immer zwischen den Wellen, je Spielstand einmal je Typ;
// solange das Gespräch offen ist, steht der Auto-Start-Countdown (state.talking, game.js).
import { ALVA, GRAVEYARD, MAPS, maxWavesFor, waveSummary } from './config.js';
import { ENEMY_TEXTS } from './texts.js';
import { markEnemiesSeen } from './progress.js';

// Noch nie erklärte Typen aus der nächsten Welle, samt früherer Wellen (früh gerufen, es gab keine Lücke).
// Der Goblin hat keinen Text (er kommt in der Führung vor).
export function unseenEnemies(state, progress) {
  const seen = new Set(progress.seenEnemies);
  const out = [];
  const last = Math.min(maxWavesFor(state.mapId, state.mode), state.wave + 1);
  for (let wave = 1; wave <= last; wave++) {
    const types = Object.keys(waveSummary(wave, state.mapId, state.modifiers, state.hordeSeed));
    if (wave >= GRAVEYARD.fromWave && MAPS[state.mapId]?.graveyards?.length) types.push(GRAVEYARD.type); // Friedhof-Trupps
    for (const type of types) if (ENEMY_TEXTS[type] && !seen.has(type) && !out.includes(type)) out.push(type);
  }
  return out;
}

// Gespräch mit einer Seite je Typ, oder null (laufende Welle, Spielende, Endlos, nichts Neues)
export function openTalk(state, progress) {
  if (state.status !== 'playing' || state.waveActive || state.mode === 'endless') return null;
  const pages = unseenEnemies(state, progress);
  if (!pages.length) return null;
  state.talking = true;
  return { pages, page: 0 };
}

// „Weiter“: false = das war die letzte Seite
export function nextTalkPage(talk) {
  if (talk.page >= talk.pages.length - 1) return false;
  talk.page += 1;
  return true;
}

// Schließen; seen zählt alle Seiten als gesehen. Rückgabe: true, wenn gespeichert werden muss.
export function closeTalk(talk, state, progress, seen = true) {
  state.talking = false;
  return seen && markEnemiesSeen(progress, talk.pages);
}

export const talkLine = (talk) => ({ mode: 'gespraech', mood: ALVA.mood, text: ENEMY_TEXTS[talk.pages[talk.page]] });

// Schalter „Alva“ im Menü (schaltet nur die Erklärungen ab, nicht die Führung)
export function loadAlvaOn(storage) {
  try {
    const v = storage?.getItem(ALVA.storageKey);
    if (v === '0') return false;
    if (v === '1') return true;
  } catch { /* Speicher nicht lesbar: Standard */ }
  return ALVA.defaultOn;
}
export function saveAlvaOn(storage, on) {
  try { storage?.setItem(ALVA.storageKey, on ? '1' : '0'); } catch { /* Speicher voll oder gesperrt */ }
}
