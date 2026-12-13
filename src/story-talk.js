// B-311d: Story-Tafeln der Weltkarte, erzählt von Alva (reine Logik, kein DOM). Automatisch je Ort einmal vor dem ersten
// Start und nach dem ersten Sieg; "Geschichte lesen" zeigt beides jederzeit wieder. Texte: world-story.js.
import { ALVA } from './config.js';
import { WORLD_STORY } from './world-story.js';
import { mapProgress, storySeen } from './progress.js';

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

const story = (id, moment, pages, done) => (pages.length ? { id, moment, pages, done, page: 0 } : null);

// Vor dem ersten Start; wer den Ort schon gespielt hat (alter Spielstand), bekommt sie nicht mehr automatisch
export function beforeStory(progress, id) {
  const { bestWave, stars } = mapProgress(progress, id);
  if (storySeen(progress, id, 'before') || bestWave > 0 || stars > 0) return null;
  return story(id, 'before', storyPages(WORLD_STORY[id]?.before), 'Spielen');
}
// Nach dem ersten Sieg: nur, was progress.storyDue vormerkt
export function dueStory(progress) {
  const id = progress.storyDue;
  if (!id || storySeen(progress, id, 'after')) return null;
  return story(id, 'after', storyPages(WORLD_STORY[id]?.after), 'Zur Karte');
}
// "Geschichte lesen": Anfang, nach einem Sieg auch das Ende
export function readStory(progress, id) {
  const won = mapProgress(progress, id).stars > 0;
  const pages = [...storyPages(WORLD_STORY[id]?.before), ...(won ? storyPages(WORLD_STORY[id]?.after) : [])];
  return story(id, 'read', pages, 'Zur Karte');
}
// Blättert weiter; false = das war die letzte Seite
export function nextStoryPage(talk) {
  if (talk.page >= talk.pages.length - 1) return false;
  talk.page += 1;
  return true;
}
export const storyLine = (talk) => ({
  mode: 'gespraech', mood: ALVA.story.mood[talk.moment], text: talk.pages[talk.page],
  next: talk.page === talk.pages.length - 1 ? talk.done : undefined,
});
