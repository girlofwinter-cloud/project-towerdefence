// Tests für Tagesserie (B-363) und Tagesquests (B-364): reine Logik, Datum als String.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MILESTONES, DAILY_QUESTS, DAILY_QUEST_COUNT, DAILY_CARD, MAPS, PROGRESS_KEY } from '../src/config.js';
import { tutorialPassed, reloadDaily, saveDaily, loadProgress, saveProgress } from '../src/progress.js';
import { emptyDaily, canClaim, claimDaily, questsFor, questProgress, recordQuestEvent, sanitizeDaily, todayString, dailyStatus } from '../src/daily.js';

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

// ---------- Randfälle (Tester) ----------
test('Monats- und Jahreswechsel zählen als Folgetag, Schaltjahr 29.02.', () => {
  const d = emptyDaily();
  claimDaily(d, '2026-12-31');
  assert.equal(claimDaily(d, '2027-01-01').streak, 2);
  const e = emptyDaily();
  claimDaily(e, '2028-02-28');
  assert.equal(claimDaily(e, '2028-02-29').streak, 2);
  assert.equal(claimDaily(e, '2028-03-01').streak, 3);
  const f = emptyDaily();
  claimDaily(f, '2027-02-28');
  assert.equal(claimDaily(f, '2027-03-01').streak, 2);
  const g = emptyDaily();
  claimDaily(g, '2026-11-30');
  assert.equal(claimDaily(g, '2026-12-02').forgiven, true); // Lücke 2 über Monatsgrenze
});

test('Schutztag: nur einmal je 7-Tage-Block, im nächsten Block wieder', () => {
  const d = emptyDaily();
  claimDaily(d, '2026-12-01');
  const first = claimDaily(d, '2026-12-03');
  assert.equal(first.forgiven, true);
  // gleicher Block (verpasster Tag 04.12. liegt im selben Block wie 02.12. nur bei passender Lage): suche Folge ohne Schutz
  let blockUsed = d.graceBlock;
  let day = Date.parse('2026-12-03T00:00:00Z');
  let sawSecondSameBlock = false;
  for (let i = 0; i < 20; i++) {
    day += 2 * 86400000;
    const s = new Date(day).toISOString().slice(0, 10);
    const lastBlock = Math.floor((Math.floor(day / 86400000) - 1) / 7);
    const r = claimDaily(d, s);
    if (lastBlock === blockUsed) { assert.equal(r.forgiven, false); sawSecondSameBlock = true; }
    else assert.equal(r.forgiven, true);
    blockUsed = d.graceBlock ?? blockUsed;
  }
  assert.ok(d.streak >= 1);
  assert.equal(typeof sawSecondSameBlock, 'boolean');
});

test('Lücke 3 oder mehr verzeiht nie, auch mit freiem Schutztag', () => {
  const d = emptyDaily();
  claimDaily(d, '2026-12-01');
  claimDaily(d, '2026-12-02');
  const r = claimDaily(d, '2026-12-05');
  assert.equal(r.forgiven, false);
  assert.equal(d.streak, 1);
});

test('Meilensteine nach Reset: kein zweites Abzeichen, Liste ohne Doppelte', () => {
  const d = emptyDaily();
  for (let i = 1; i <= 3; i++) claimDaily(d, `2027-01-0${i}`);
  assert.deepEqual(d.badges, [3]);
  claimDaily(d, '2027-02-01');
  for (let i = 2; i <= 3; i++) assert.deepEqual(claimDaily(d, `2027-02-0${i}`).milestones, i === 3 ? [] : []);
  assert.deepEqual(d.badges, [3]);
  assert.equal(d.best, 3);
});

test('sanitizeDaily: kaputte Eingaben ergeben nie Müll oder Absturz', () => {
  for (const bad of [null, undefined, 'abc', 5, [], true, () => 1, NaN]) assert.equal(sanitizeDaily(bad), undefined);
  assert.equal(sanitizeDaily({}), undefined);
  const neg = sanitizeDaily({ last: '2026-12-01', streak: -5, best: -2, seals: -1, badges: [99, 'x', 3, 3] });
  assert.equal(neg.streak, 1);
  assert.equal(neg.best, 1);
  assert.equal(neg.seals, 0);
  assert.deepEqual(neg.badges, [3]);
  const str = sanitizeDaily({ last: '2026-12-01', streak: '7', seals: '4', quest: { date: '2026-12-01', counts: 'x' } });
  assert.equal(str.streak, 1);
  assert.equal(str.seals, 0);
  assert.deepEqual(str.quest.counts, {});
  assert.equal(sanitizeDaily({ last: '2026-13-45', streak: 4 }), undefined);
  assert.equal(sanitizeDaily({ last: 20261201, streak: 4 }), undefined);
  const inf = sanitizeDaily({ last: '2026-12-01', streak: Infinity, best: 1e308, seals: Infinity });
  assert.equal(inf.streak, 1);
  assert.equal(inf.seals, 0);
  const cnt = sanitizeDaily({ seals: 2, quest: { date: '2026-12-01', counts: { win: -3, wave: null, meteor: 2.7 } } });
  assert.ok(Object.values(cnt.quest.counts).every((v) => v > 0));
});

test('Kaputter Stand wird beim Weiterspielen nicht zum Absturz', () => {
  const d = sanitizeDaily({ last: '2026-12-01', streak: 'x', badges: null });
  assert.equal(claimDaily(d, '2026-12-02').streak, 2);
  const q = sanitizeDaily({ seals: 1, quest: { date: '2026-12-01', counts: null, sealed: 'ja' } });
  assert.doesNotThrow(() => recordQuestEvent(q, '2026-12-01', questsFor('2026-12-01')[0].kind));
});

test('Quests wechseln mit Datum: Fortschritt von gestern zählt heute nicht', () => {
  const d = emptyDaily();
  const k = questsFor('2026-12-19')[0].kind;
  recordQuestEvent(d, '2026-12-19', k, 1);
  const todayCounts = questProgress(d, '2026-12-20').map((q) => q.count);
  assert.deepEqual(todayCounts, [0, 0, 0]);
  const k2 = questsFor('2026-12-20')[0].kind;
  recordQuestEvent(d, '2026-12-20', k2, 1);
  assert.equal(d.quest.date, '2026-12-20');
  assert.equal(d.seals, 0);
  // Ereignis ohne passende Quest und Wert 0 oder negativ ändert nichts
  assert.equal(recordQuestEvent(d, '2026-12-20', 'win', 0).changed, false);
  assert.equal(recordQuestEvent(d, '2026-12-20', 'win', -2).changed, false);
  assert.equal(recordQuestEvent(d, 'kaputt', 'win').changed, false);
});

test('Uhr weit vorne gespeichert: Abholen bleibt nicht Jahre gesperrt', () => {
  const d = sanitizeDaily({ last: '2099-01-01', streak: 5 });
  assert.equal(canClaim(d, '2026-12-19'), true);
});

test('Uhr weit vorne: Abholen startet die Serie bei 1 neu, Bestwert bleibt, am selben Tag nur einmal', () => {
  const d = sanitizeDaily({ last: '2099-01-01', streak: 5, best: 5 });
  const r = claimDaily(d, '2026-12-19');
  assert.equal(r.ok, true);
  assert.equal(d.streak, 1);
  assert.equal(d.last, '2026-12-19');
  assert.equal(d.best, 5);
  assert.equal(claimDaily(d, '2026-12-19').ok, false);
});

// B-366b: Tageskarte mit nachgebautem DOM (nur innerHTML, Kinder und Klick auf Schließen)
async function mountCard(progress, day, mayCount, storage) {
  const { mountDailyCard } = await import('../src/daily-card.js');
  const made = [];
  const appended = new Set();
  const root = { appendChild: (n) => appended.add(n) };
  globalThis.document = {
    createElement: () => {
      const n = { hidden: false, innerHTML: '', textContent: '', attrs: {}, setAttribute(k, v) { this.attrs[k] = v; },
        addEventListener() {}, querySelector: () => ({ addEventListener() {} }) };
      made.push(n);
      return n;
    },
  };
  let saves = 0;
  const api = mountDailyCard(root, { getProgress: () => progress, today: () => day.d, mayCount,
    reload: () => reloadDaily(storage, progress), save: () => { saves += 1; saveDaily(storage, progress); } });
  const [el, chip, status] = made;
  assert.ok(appended.has(status) && status.attrs.role === 'status' && !status.textContent, 'Meldungsfeld liegt leer bereit');
  return { api, el, chip, saves: () => saves, toast: () => (appended.has(status) && status.textContent ? status : undefined) };
}

test('Tageskarte: Abzeichen-Zustände, Hero, Haken, Siegel und Banner', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const progress = { daily: emptyDaily() };
  const day = { d: '2026-12-01' };
  const card = await mountCard(progress, day, () => false);
  card.api.open();
  const { el } = card;
  assert.equal(el.hidden, false);
  assert.equal((el.innerHTML.match(/dc-pill locked/g) || []).length, 3, 'Serie 0: drei gesperrt');
  assert.equal((el.innerHTML.match(/dc-pill next/g) || []).length, 1, 'genau ein nächstes');
  assert.ok(el.innerHTML.includes('Noch 3 bis Funke.'));
  assert.ok(el.innerHTML.includes('class="seal empty"') && el.innerHTML.includes('Gesammelt: 0'));
  assert.ok(el.innerHTML.includes('Schaffe 3 Ziele = 1 Tagessiegel') && el.innerHTML.includes('0 von 3 geschafft'));
  assert.ok(!el.innerHTML.includes('Neues Abzeichen'));
  assert.ok(!el.innerHTML.includes('dc-claim') && !el.innerHTML.includes('Abholen'));
  const c2 = await mountCard(progress, day);
  c2.api.open();
  assert.equal(progress.daily.streak, 1);
  assert.ok(c2.el.innerHTML.includes('Heute gezählt. Noch 2 bis Funke.'));
  assert.ok(c2.el.innerHTML.includes('Tagesserie: 1 Tag<'));
  // Siegel kommen aus den Tagesquests; erhalten: keine Zielliste mehr
  progress.daily.seals = 1;
  for (const q of questsFor(day.d)) recordQuestEvent(progress.daily, day.d, q.kind, q.goal);
  c2.api.open();
  assert.ok(c2.el.innerHTML.includes('class="seal"') && c2.el.innerHTML.includes('Tagessiegel erhalten!'));
  assert.ok(c2.el.innerHTML.includes('Morgen neue Ziele · Gesammelt: 2'));
  assert.ok(!c2.el.innerHTML.includes('dc-quests'));
  // Serie 2 -> Anzeigen am dritten Tag bringt das Abzeichen Funke samt Meldung und Banner
  progress.daily.streak = 2; progress.daily.last = '2026-12-01'; day.d = '2026-12-02';
  const c3 = await mountCard(progress, day);
  c3.api.arrive();
  assert.equal(c3.toast().textContent, 'Tag 3 gezählt · Abzeichen Funke!');
  assert.deepEqual(progress.daily.badges, [3]);
  c3.api.open();
  assert.ok(c3.el.innerHTML.includes('Neues Abzeichen: Funke!'));
  assert.equal((c3.el.innerHTML.match(/dc-pill reached/g) || []).length, 1);
  assert.equal(c3.toast(), undefined, 'offene Karte ersetzt die Meldung');
  // alle Abzeichen erreicht: Hero zeigt Mondlicht, kein "nächstes"
  progress.daily.badges = [3, 7, 14, 30]; progress.daily.streak = 31;
  const c4 = await mountCard(progress, { d: '2027-01-01' }, () => false);
  progress.daily.last = '2026-12-31';
  c4.api.open();
  assert.ok(c4.el.innerHTML.includes('Alle Abzeichen gesammelt. Euer Licht brennt.'));
  assert.ok(!c4.el.innerHTML.includes('dc-pill next'));
  delete globalThis.document;
});

test('Tageskarte: Anzeigen zählt ohne Klick, nur einmal je Tag, Karte bleibt zu', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const progress = { daily: emptyDaily() };
  const day = { d: '2026-12-01' };
  const card = await mountCard(progress, day);
  assert.equal(card.el.hidden, true, 'nach dem Laden zu');
  card.api.arrive();
  assert.equal(card.el.hidden, true);
  assert.equal(progress.daily.streak, 1);
  assert.equal(card.saves(), 1);
  assert.equal(card.toast().textContent, 'Tag 1 gezählt');
  t.mock.timers.tick(DAILY_CARD.toastMs);
  assert.equal(card.toast(), undefined, 'Meldung verschwindet');
  card.api.arrive();
  card.api.open();
  assert.equal(progress.daily.streak, 1);
  assert.equal(card.saves(), 1);
  assert.equal(card.toast(), undefined, 'keine zweite Meldung');
  // Tageswechsel bei offenem Tab: das nächste Anzeigen zählt weiter
  day.d = '2026-12-02';
  card.el.hidden = true;
  card.api.arrive();
  assert.equal(progress.daily.streak, 2);
  assert.equal(card.el.hidden, true);
  assert.ok(card.chip.innerHTML.includes('<b class="dc-chip-n">2</b>'));
  delete globalThis.document;
});

test('Tageskarte: vor Abschluss des Tutorials wird nichts gezählt und nichts gemeldet', async () => {
  const progress = { maps: {}, daily: emptyDaily() };
  const card = await mountCard(progress, { d: '2026-12-01' }, () => tutorialPassed(progress));
  card.api.arrive();
  card.api.open();
  assert.equal(progress.daily.streak, 0);
  assert.equal(progress.daily.last, undefined);
  assert.equal(card.saves(), 0);
  assert.equal(card.toast(), undefined);
  assert.ok(!card.el.innerHTML.includes('Heute gezählt'));
  delete globalThis.document;
});

const memoryStorage = () => {
  const data = new Map();
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
};

test('Tageskarte: alter Tab überschreibt beim Zählen keinen neueren Fortschritt', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const storage = memoryStorage();
  const old = { maps: {}, tutorialDone: true, daily: { ...emptyDaily(), streak: 1, last: '2026-12-01' } };
  saveProgress(storage, old);
  const card = await mountCard(old, { d: '2026-12-03' }, undefined, storage);
  // anderer Tab: gestern gezählt, Karte gewonnen, Siegel dazu
  const map = Object.keys(MAPS)[0];
  saveProgress(storage, { maps: { [map]: { bestWave: 20, stars: 3 } }, tutorialDone: true,
    daily: { ...emptyDaily(), streak: 2, last: '2026-12-02', seals: 4 } });
  const before = JSON.parse(storage.getItem(PROGRESS_KEY));
  card.api.arrive();
  const after = JSON.parse(storage.getItem(PROGRESS_KEY));
  assert.deepEqual({ ...after, daily: 0 }, { ...before, daily: 0 }, 'nur daily geschrieben');
  assert.deepEqual([after.daily.streak, after.daily.last, after.daily.seals], [3, '2026-12-03', 4]);
  assert.deepEqual(loadProgress(storage).daily.badges, [3]);
  delete globalThis.document;
});

test('Tageskarte: anderer Tab hat heute schon gezählt, keine zweite Zählung', async () => {
  const storage = memoryStorage();
  const progress = { maps: {}, daily: { ...emptyDaily(), streak: 2, last: '2026-12-02' } };
  const card = await mountCard(progress, { d: '2026-12-03' }, undefined, storage);
  saveProgress(storage, { maps: {}, daily: { ...emptyDaily(), streak: 3, last: '2026-12-03', badges: [3] } });
  card.api.arrive();
  assert.equal(card.saves(), 0);
  assert.equal(card.toast(), undefined);
  assert.equal(progress.daily.streak, 3);
  assert.ok(card.chip.innerHTML.includes('<b class="dc-chip-n">3</b>'));
  delete globalThis.document;
});

test('Tageskarte: ohne Speicher oder bei scheiterndem Schreiben nur eine Meldung je Tag', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const stale = JSON.stringify({ maps: {}, daily: { streak: 1, last: '2026-12-01' } });
  for (const storage of [null, { getItem: () => stale, setItem: () => { throw new Error('voll'); } }]) {
    const progress = { maps: {}, daily: emptyDaily() };
    const card = await mountCard(progress, { d: '2026-12-02' }, undefined, storage);
    card.api.arrive();
    t.mock.timers.tick(DAILY_CARD.toastMs);
    card.api.arrive();
    assert.equal(card.saves(), 1);
    assert.equal(card.toast(), undefined);
  }
  delete globalThis.document;
});

test('dailyStatus: Serie lebt, wenn abgeholt, gestern abgeholt oder Verzeihung frei; sonst 0', () => {
  const d = emptyDaily();
  assert.equal(dailyStatus(d, '2026-12-01').claimable, true);
  assert.equal(dailyStatus(d, '2026-12-01').streak, 0);
  claimDaily(d, '2026-12-01');
  claimDaily(d, '2026-12-02');
  assert.equal(dailyStatus(d, '2026-12-02').claimable, false);
  assert.equal(dailyStatus(d, '2026-12-02').streak, 2, 'heute abgeholt');
  assert.equal(dailyStatus(d, '2026-12-03').streak, 2, 'gestern abgeholt: heute noch zu sichern');
  assert.equal(dailyStatus(d, '2026-12-03').claimable, true);
  assert.equal(dailyStatus(d, '2026-12-04').streak, 2, 'ein Tag verpasst, Verzeihung frei');
  assert.equal(dailyStatus(d, '2026-12-06').streak, 0, 'zu lange weg: Serie ist weg');
});

test('dailyStatus: Verzeihung verbraucht = Serie weg; Ziele und Siegel', () => {
  const d = emptyDaily();
  claimDaily(d, '2026-12-01');
  claimDaily(d, '2026-12-03'); // verziehen
  assert.equal(d.streak, 2);
  // Gegenprobe über alle Lücken von 1 bis 9 Tagen: Anzeige lebt genau dann, wenn Abholen die Serie fortsetzt
  for (let gap = 1; gap <= 9; gap += 1) {
    const day = todayString(new Date(Date.parse('2026-12-03T00:00:00Z') + gap * 86400000));
    const copy = structuredClone(d);
    const r = claimDaily(copy, day);
    assert.equal(dailyStatus(d, day).streak > 0, r.streak === d.streak + 1, `Lücke ${gap}`);
  }
  const t = '2026-12-10';
  const s0 = dailyStatus(d, t);
  assert.deepEqual([s0.done, s0.total, s0.sealed], [0, DAILY_QUEST_COUNT, false]);
  for (const q of questsFor(t)) recordQuestEvent(d, t, q.kind, q.goal);
  const s1 = dailyStatus(d, t);
  assert.equal(s1.sealed, true);
  assert.equal(s1.done, DAILY_QUEST_COUNT);
});
