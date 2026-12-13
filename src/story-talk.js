// B-311d: Story-Tafeln der Weltkarte, erzählt von Alva und anderen Stimmen (reine Logik, kein DOM). Automatisch je Ort einmal vor dem ersten
// Start und nach dem ersten Sieg; "Geschichte lesen" zeigt beides jederzeit wieder. Texte: world-story.js.
import { ALVA } from './config.js';
import { SPEAKERS, WORLD_STORY, WORLD_TURN } from './world-story.js';
import { mapProgress, storySeen, siteAfterResult, actTwoTurnPending } from './progress.js';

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

// Seiten einer Tafel samt Sprecher je Seite (Standard Alva)
function board(id, moment) {
  const pages = storyPages(WORLD_STORY[id]?.[moment]);
  const voice = WORLD_STORY[id]?.voices?.[moment] ?? { speaker: 'alva' };
  return { pages, voices: pages.map(() => voice) };
}
const story = (id, moment, { pages, voices }, done) => (pages.length ? { id, moment, pages, voices, done, page: 0 } : null);
// Name und Bild eines Sprechers; src null = kein Bild (nie ersatzweise Alvas)
export function speakerView(speaker = 'alva', mood) {
  const { name, figures = {} } = SPEAKERS[speaker];
  return { name, src: figures[mood] ?? Object.values(figures)[0] ?? null };
}

// Vor dem ersten Start; wer den Ort schon gespielt hat (alter Spielstand), bekommt sie nicht mehr automatisch
export function beforeStory(progress, id) {
  const { bestWave, stars } = mapProgress(progress, id);
  if (storySeen(progress, id, 'before') || bestWave > 0 || stars > 0) return null;
  return story(id, 'before', board(id, 'before'), 'Spielen');
}
// Nach dem ersten Sieg: nur, was progress.storyDue vormerkt. Gibt es einen folgenden Ort, führt die Tafel dorthin (nextMap).
export function dueStory(progress, allOpen) {
  const id = progress.storyDue;
  if (!id || storySeen(progress, id, 'after')) return null;
  const talk = story(id, 'after', board(id, 'after'), 'Zur Karte');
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
export function readStory(progress, id) {
  const won = mapProgress(progress, id).stars > 0;
  const boards = [board(id, 'before'), ...(won ? [board(id, 'after')] : [])];
  const all = { pages: boards.flatMap((b) => b.pages), voices: boards.flatMap((b) => b.voices) };
  return story(id, 'read', all, 'Spielen'); // der Knopf startet die Karte, auch nach dem Sieg
}
// Blättert weiter; false = das war die letzte Seite
export function nextStoryPage(talk) {
  if (talk.page >= talk.pages.length - 1) return false;
  talk.page += 1;
  return true;
}
export function storyLine(talk) {
  const { speaker, mood } = talk.voices[talk.page];
  return {
    mode: 'gespraech', speaker, mood: speaker === 'alva' ? ALVA.story.mood[talk.moment] : mood, text: talk.pages[talk.page],
    next: talk.page === talk.pages.length - 1 ? talk.done : undefined,
  };
}
