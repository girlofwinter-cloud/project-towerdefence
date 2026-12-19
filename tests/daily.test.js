// Tests für Tagesserie (B-363) und Tagesquests (B-364): reine Logik, Datum als String.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MILESTONES, DAILY_QUESTS, DAILY_QUEST_COUNT } from '../src/config.js';
import { emptyDaily, canClaim, claimDaily, questsFor, questProgress, recordQuestEvent, sanitizeDaily, todayString } from '../src/daily.js';

test('todayString: UTC-Datum', () => {
  assert.equal(todayString(new Date('2026-12-19T23:59:59Z')), '2026-12-19');
});

test('Abholen: erster Tag setzt Serie 1, am selben Tag nicht nochmal', () => {
  const d = emptyDaily();
  assert.equal(claimDaily(d, '2026-12-01').streak, 1);
  assert.equal(canClaim(d, '2026-12-01'), false);
  assert.equal(claimDaily(d, '2026-12-01').ok, false);
  assert.equal(d.streak, 1);
});

test('Uhr zurückstellen zahlt nichts', () => {
  const d = emptyDaily();
  claimDaily(d, '2026-12-05');
  claimDaily(d, '2026-12-06');
  assert.equal(claimDaily(d, '2026-12-03').ok, false);
  assert.equal(d.streak, 2);
  assert.equal(d.last, '2026-12-06');
});

test('Serie +1 an Folgetagen, ungültiges Datum zahlt nichts', () => {
  const d = emptyDaily();
  claimDaily(d, '2026-12-01');
  assert.equal(claimDaily(d, '2026-12-02').streak, 2);
  assert.equal(claimDaily(d, 'gestern').ok, false);
});

test('Schutztag: ein verpasster Tag je 7-Tage-Block wird verziehen, der zweite nicht', () => {
  const d = emptyDaily();
  claimDaily(d, '2026-12-01'); // Tageszahl-Blöcke: Lücke 1 verziehen
  const r = claimDaily(d, '2026-12-03');
  assert.equal(r.ok, true);
  assert.equal(r.forgiven, true);
  assert.equal(d.streak, 2);
  // gleicher Block: kein zweiter Schutz
  const e = { ...emptyDaily(), streak: 5, last: '2026-12-01', graceBlock: Math.floor((Date.parse('2026-12-02T00:00:00Z') / 86400000) / 7) };
  assert.equal(claimDaily(e, '2026-12-03').streak, 1);
});

test('Reset: längere Lücke setzt auf Tag 1', () => {
  const d = emptyDaily();
  claimDaily(d, '2026-12-01');
  claimDaily(d, '2026-12-02');
  assert.equal(claimDaily(d, '2026-12-05').streak, 1);
});

test('Meilensteine: Abzeichen bei 3, 7, 14, 30 und sie bleiben nach einem Reset', () => {
  assert.deepEqual(MILESTONES, [3, 7, 14, 30]);
  const d = emptyDaily();
  let got = [];
  for (let i = 1; i <= 30; i++) got.push(...claimDaily(d, `2027-01-${String(i).padStart(2, '0')}`).milestones);
  assert.deepEqual(got, [3, 7, 14, 30]);
  claimDaily(d, '2027-03-01'); // Reset
  assert.equal(d.streak, 1);
  assert.deepEqual(d.badges, [3, 7, 14, 30]);
});

test('Tagesquests: gleiches Datum gleiche Ziele, anderes Datum andere', () => {
  const a = questsFor('2026-12-19').map((q) => q.id);
  assert.deepEqual(a, questsFor('2026-12-19').map((q) => q.id));
  assert.equal(a.length, DAILY_QUEST_COUNT);
  assert.equal(new Set(a).size, DAILY_QUEST_COUNT);
  const sets = new Set();
  for (let i = 1; i <= 28; i++) sets.add(questsFor(`2027-02-${String(i).padStart(2, '0')}`).map((q) => q.id).sort().join());
  assert.ok(sets.size > 1);
  for (const q of questsFor('2026-12-19')) assert.ok(DAILY_QUESTS.some((x) => x.id === q.id));
});

function completeAll(d, day) {
  let sealed = false;
  for (const q of questsFor(day)) {
    const r = recordQuestEvent(d, day, q.kind, q.kind === 'wave' ? q.goal : 1);
    if (q.kind === 'meteor') for (let i = 1; i < q.goal; i++) sealed ||= recordQuestEvent(d, day, 'meteor').sealed;
    sealed ||= r.sealed;
  }
  return sealed;
}

test('Siegel nur, wenn alle drei erfüllt sind, und nur einmal je Tag', () => {
  const d = emptyDaily();
  const day = '2026-12-19';
  const qs = questsFor(day);
  const first = qs[0];
  recordQuestEvent(d, day, first.kind, first.kind === 'wave' ? first.goal : 1);
  assert.equal(d.seals, 0);
  assert.equal(completeAll(d, day), true);
  assert.equal(d.seals, 1);
  recordQuestEvent(d, day, 'win');
  assert.equal(d.seals, 1);
  assert.ok(questProgress(d, day).every((q) => q.done));
});

test('Quest-Fortschritt wird am neuen Tag zurückgesetzt, Siegel bleiben', () => {
  const d = emptyDaily();
  completeAll(d, '2026-12-19');
  assert.equal(d.seals, 1);
  assert.ok(questProgress(d, '2026-12-20').every((q) => q.count === 0));
  completeAll(d, '2026-12-20');
  assert.equal(d.seals, 2);
});

test('Welle zählt als Maximum, Quest-Fortschritt Speichern/Laden', () => {
  const d = emptyDaily();
  const day = '2026-12-19';
  const wq = questsFor(day).find((q) => q.kind === 'wave');
  if (wq) { recordQuestEvent(d, day, 'wave', 4); recordQuestEvent(d, day, 'wave', 2); assert.equal(d.quest.counts.wave, 4); }
  const back = sanitizeDaily(JSON.parse(JSON.stringify(d)));
  assert.deepEqual(back.quest, d.quest);
  assert.equal(sanitizeDaily({ streak: -3, last: 'x', quest: 5, badges: 'a' }), undefined);
});
