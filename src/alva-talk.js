// B-329b: Alva erklärt neue Gegner und Bosse (reine Logik, kein DOM). Immer zwischen den Wellen, je Spielstand einmal je Typ;
// solange das Gespräch offen ist, steht der Auto-Start-Countdown (state.talking, game.js).
import { ALVA, GRAVEYARD, MAPS, maxWavesFor, waveSummary } from './config.js';
import { ENEMY_TEXTS, END_TEXTS } from './texts.js';
import { markEnemiesSeen, hasNightmareWin } from './progress.js';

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

// away (B-332): Alva fehlt, der Text bleibt ohne Figur und Namensschild
export const talkLine = (talk, away = false) => ({ mode: 'gespraech', mood: ALVA.mood, text: ENEMY_TEXTS[talk.pages[talk.page]], ...(away && { away }) });

// B-332: In Albtraum-Spielen fehlt Alva zwischen ihrer Entführung und ihrer Rettung (ALVA.away)
export const alvaAway = (progress, mode) => mode === 'nightmare'
  && hasNightmareWin(progress, ALVA.away.from) && !hasNightmareWin(progress, ALVA.away.until);

// Bis zur Rettung schaut Alva in Albtraum-Spielen besorgt, sonst wie vom Anlass vorgegeben
export const alvaMood = (progress, mode, mood) => (mode === 'nightmare' && !hasNightmareWin(progress, ALVA.away.until) ? ALVA.away.mood : mood);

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

// Satz am Spielende: { mood, text }, im Endlos-Modus null. Einmal je Spielende aufrufen.
export function endLine(state) {
  if (state.mode === 'endless') return null;
  const won = state.status === 'won';
  const texts = won ? END_TEXTS.sieg : END_TEXTS.niederlage;
  let key = 'albtraum';
  if (state.mode !== 'nightmare') {
    if (won) {
      if (!(state.track?.livesLost > 0)) key = 'makellos';
      else if (state.lives <= ALVA.end.closeLives) key = 'knapp';
      else key = state.kills % 2 ? 'normalB' : 'normalA';
    } else {
      const max = maxWavesFor(state.mapId, state.mode);
      if (state.track?.bossLeaked) key = 'boss';
      else if (state.wave <= max * ALVA.end.earlyShare) key = 'frueh';
      else key = state.wave > max * ALVA.end.lateShare ? 'spaet' : 'mitte';
    }
  }
  return { mood: texts[key].ausdruck, text: texts[key].text };
}
