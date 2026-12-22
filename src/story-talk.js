// B-311d: Story-Tafeln der Weltkarte, erzählt von Alva und anderen Stimmen (reine Logik, kein DOM). Automatisch je Ort einmal vor dem ersten
// Start und nach dem ersten Sieg; "Geschichte lesen" zeigt beides jederzeit wieder. Texte: world-story.js.
import { ALVA } from './config.js';
import { SPEAKERS, WORLD_STORY, WORLD_STORY_ACT2, WORLD_TURN, NO_FIGURE, usesOlivenhain, classicAlvaMood } from './world-story.js';
import { mapProgress, nightmareProgress, hasNightmareWin, storySeen, storyDueSite, siteAfterResult, actTwoTurnPending } from './progress.js';

// Satzweise auf Seiten, die in die Sprachbox passen (ein zu langer Satz bekommt seine eigene Seite)
export function storyPages(text, max = ALVA.story.pageMax) {
  const pages = [];
  for (const sentence of (text ?? '').match(/[^.!?]+[.!?]+/g) ?? []) {
    const next = sentence.trim();
    const last = pages.at(-1);
    if (last && last.length + 1 + next.length <= max) pages[pages.length - 1] = `${last} ${next}`;
    else pages.push(next);
  }
  return pages;
}

// Tafeln eines Zeitpunkts: Akt I ein Text je Ort, Akt II (B-332) eine Liste
function tiles(id, moment, act) {
  if (act === 2) return WORLD_STORY_ACT2[id]?.[moment] ?? [];
  const entry = WORLD_STORY[id];
  return [{ speaker: 'alva', ...entry?.voices?.[moment], text: entry?.[moment] }];
}
// Seiten samt Sprecher je Seite (Standard Alva)
function board(id, moment, act) {
  const parts = tiles(id, moment, act).map(({ text, ...voice }) => ({ pages: storyPages(text), voice }));
  return { pages: parts.flatMap((p) => p.pages), voices: parts.flatMap((p) => p.pages.map(() => p.voice)) };
}
const story = (id, moment, { pages, voices }, done, act = 1) => (pages.length ? { id, moment, act, pages, voices, done, page: 0 } : null);
// Name und Bild eines Sprechers; src null = kein Bild (nie ersatzweise Alvas)
export function speakerView(speaker = 'alva', mood) {
  const { name, figures = {} } = SPEAKERS[speaker];
  return { name, src: mood === NO_FIGURE ? null : figures[mood] ?? Object.values(figures)[0] ?? null };
}

// Vor dem ersten Start; wer den Ort schon gespielt hat (alter Spielstand), bekommt sie nicht mehr automatisch
export function beforeStory(progress, id, act = 1) {
  const { bestWave, stars, badge } = act === 2 ? nightmareProgress(progress, id) : mapProgress(progress, id);
  const played = bestWave > 0 || stars > 0 || badge > 0 || (act === 2 && hasNightmareWin(progress, id));
  if (played || storySeen(progress, id, 'before', act)) return null;
  return story(id, 'before', board(id, 'before', act), 'Spielen', act);
}
// Nach dem ersten Sieg: nur, was als ausstehend vorgemerkt ist. Akt I: gibt es einen folgenden Ort, führt die Tafel
// dorthin (nextMap). Akt II führt immer zurück zur Karte.
export function dueStory(progress, allOpen, act = 1) {
  const id = storyDueSite(progress, act);
  if (!id || storySeen(progress, id, 'after', act)) return null;
  const talk = story(id, 'after', board(id, 'after', act), 'Zur Karte', act);
  if (act === 2) return talk;
  const nextMap = siteAfterResult(progress, id, 'won', allOpen);
  return talk && nextMap !== id ? { ...talk, done: 'Nächste Karte', nextMap } : talk;
}
// Nach allen Siegen auf dem Hauptweg führt die Nekromantin zu Akt II.
export function turnStory(progress) {
  if (!actTwoTurnPending(progress)) return null;
  const { title, text, speaker, mood } = WORLD_TURN;
  const pages = storyPages(text);
  const talk = story(null, 'turn', { pages, voices: pages.map(() => ({ speaker, mood })) }, 'Zu Akt II');
  return talk && { ...talk, title };
}

// "Geschichte lesen": Anfang, nach einem Sieg auch das Ende
export function readStory(progress, id, act = 1) {
  const won = act === 2 ? hasNightmareWin(progress, id) : mapProgress(progress, id).stars > 0;
  const boards = [board(id, 'before', act), ...(won ? [board(id, 'after', act)] : [])];
  const all = { pages: boards.flatMap((b) => b.pages), voices: boards.flatMap((b) => b.voices) };
  return story(id, 'read', all, 'Spielen', act); // der Knopf startet die Karte, auch nach dem Sieg
}
// Blättert weiter; false = das war die letzte Seite
export function nextStoryPage(talk) {
  if (talk.page >= talk.pages.length - 1) return false;
  talk.page += 1;
  return true;
}
export function storyLine(talk) {
  const { speaker, mood } = talk.voices[talk.page];
  const defaultMood = usesOlivenhain(talk.id) ? 'olivenhain-freundlich' : ALVA.story.mood[talk.moment];
  const expression = mood ?? (speaker === 'alva' ? defaultMood : undefined);
  return {
    mode: 'gespraech', speaker, text: talk.pages[talk.page],
    mood: talk.act === 2 && speaker === 'alva' && expression && expression !== NO_FIGURE ? classicAlvaMood(expression) : expression,
    next: talk.page === talk.pages.length - 1 ? talk.done : undefined,
  };
}
