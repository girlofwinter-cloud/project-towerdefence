// B-329b: Alva erklärt neue Gegner und Bosse (reine Logik, kein DOM). Immer zwischen den Wellen, je Spielstand einmal je Typ;
// solange das Gespräch offen ist, steht der Auto-Start-Countdown (state.talking, game.js).
import { ALVA, AKT3_STYLE, GRAVEYARD, MAPS, maxWavesFor, waveLooks, DAILY_ALVA_LINES } from './config.js';
import { dayNumber, isDateString } from './daily.js';
import { isDailyRewardUnlocked, dailyRewardChosen } from './cosmetics.js';
import { ENEMY_TEXTS, END_TEXTS } from './texts.js';
import { markEnemiesSeen, hasNightmareWin } from './progress.js';
import { usesOlivenhain } from './world-story.js';

// Noch nie erklärte Typen aus der nächsten Welle, samt früherer Wellen (früh gerufen, es gab keine Lücke).
// Der Goblin hat keinen Text (er kommt in der Führung vor).
export function unseenEnemies(state, progress) {
  const seen = new Set(progress.seenEnemies);
  const out = [];
  // Karten mit eigener Besetzung (Akt III): Alva erklärt nur die neuen Figuren, nichts Übernommenes (Fledermaus usw.)
  const onlyNew = Boolean(MAPS[state.mapId]?.looks);
  const last = Math.min(maxWavesFor(state.mapId, state.mode), state.wave + 1);
  for (let wave = 1; wave <= last; wave++) {
    const types = Object.keys(waveLooks(wave, state.mapId, state.modifiers, state.hordeSeed));
    if (wave >= GRAVEYARD.fromWave && MAPS[state.mapId]?.graveyards?.length) types.push(GRAVEYARD.type); // Friedhof-Trupps
    for (const type of types) if (ENEMY_TEXTS[type] && (!onlyNew || AKT3_STYLE.gait[type]) && !seen.has(type) && !out.includes(type)) out.push(type);
  }
  return out;
}

// Gespräch mit einer Seite je Typ, oder null (laufende Welle, Spielende, Albtraum = Akt II, nichts Neues)
export function openTalk(state, progress) {
  // Karten mit eigener Besetzung (Akt III) erklären ihre Figuren in jedem Modus
  if (state.status !== 'playing' || state.waveActive || (state.mode === 'nightmare' && !MAPS[state.mapId]?.looks)) return null;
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

// B-332: solange Alva fehlt (away), spricht ihre Laterne ihren Satz am Spielende
export const alvaVoice = (away) => (away ? 'laterne' : 'alva');
export const talkLine = (talk, mapId) => ({
  mode: 'gespraech', mood: usesOlivenhain(mapId) ? 'olivenhain-freundlich' : ALVA.mood, text: ENEMY_TEXTS[talk.pages[talk.page]],
});

// B-332: In Albtraum-Spielen fehlt Alva bis zu ihrer Rettung (ALVA.away)
export const alvaAway = (progress, mode) => mode === 'nightmare' && !hasNightmareWin(progress, ALVA.away.until);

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

// Satz am Spielende: { mood, text }. Einmal je Spielende aufrufen.
export function endLine(state) {
  const won = state.status === 'won';
  const texts = won ? END_TEXTS.sieg : END_TEXTS.niederlage;
  let key = 'albtraum';
  if (state.mode !== 'nightmare') {
    if (won) {
      if (!(state.track?.livesLost > 0)) key = 'makellos';
      else if (state.lives <= ALVA.end.closeLives) key = 'knapp';
      else key = state.kills % 2 && !MAPS[state.mapId]?.looks ? 'normalB' : 'normalA'; // normalB nennt Kobolde
    } else {
      const max = maxWavesFor(state.mapId, state.mode);
      if (state.track?.bossLeaked) key = 'boss';
      else if (state.wave <= max * ALVA.end.earlyShare) key = 'frueh';
      else key = state.wave > max * ALVA.end.lateShare ? 'spaet' : 'mitte';
    }
  }
  const { ausdruck, text } = texts[key];
  const mood = state.mode !== 'nightmare' && usesOlivenhain(state.mapId) ? `olivenhain-${ausdruck}` : ausdruck;
  return { mood, text };
}

// B-366b: Alvas Tageszeile (Belohnung der 3-Tage-Serie): eine Zeile je Tag nach Datum, höchstens einmal je Tag.
// Rückgabe im Format der Story-Tafeln (story-talk.js) oder null (nicht frei, abgeschaltet, heute schon gezeigt).
export function dailyLine(progress, today) {
  if (!isDailyRewardUnlocked(progress, 'alva') || !dailyRewardChosen(progress, 'alva') || progress.dailyLineSeen === today || !isDateString(today)) return null;
  const text = DAILY_ALVA_LINES[dayNumber(today) % DAILY_ALVA_LINES.length];
  return { id: null, moment: 'daily', act: 1, pages: [text], voices: [{ speaker: 'alva' }], done: 'Weiter', page: 0 };
}
// Merkt die gezeigte Tageszeile; true = speichern nötig.
export function markDailyLineSeen(progress, today) {
  if (progress.dailyLineSeen === today) return false;
  progress.dailyLineSeen = today;
  return true;
}
