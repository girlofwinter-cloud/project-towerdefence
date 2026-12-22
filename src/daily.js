// Tagesbelohnung mit Serie (B-363) und Tagesquests (B-364). Reine Logik ohne DOM und ohne Uhr:
// das Datum kommt als UTC-String "YYYY-MM-DD" hinein. Kein Spielvorteil, nur Serie, Abzeichen und Siegel.
import { MILESTONES, DAILY_GRACE_BLOCK_DAYS, DAILY_FUTURE_LAST_DAYS, DAILY_QUEST_COUNT, DAILY_QUESTS } from './config.js';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export const isDateString = (s) => typeof s === 'string' && DATE_RE.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`));
// UTC-Datum eines Date als "YYYY-MM-DD"
export const todayString = (date) => date.toISOString().slice(0, 10);
// Tageszahl seit 1970 (UTC)
export const dayNumber = (s) => Math.floor(Date.parse(`${s}T00:00:00Z`) / 86400000);

export function emptyDaily() {
  return { streak: 0, badges: [], seals: 0 };
}

// Abholen zahlt nur, wenn heute nach dem letzten Abholtag liegt (Uhr zurückstellen bringt nichts). Liegt `last` aber
// mehr als DAILY_FUTURE_LAST_DAYS in der Zukunft (Uhr war weit vorgestellt), ist das ein Uhr-Fehler: Abholen geht
// wieder, claimDaily startet dann bei Tag 1 (kein Vorteil, Bestwert bleibt).
export function canClaim(daily, today) {
  if (!isDateString(today)) return false;
  return !daily?.last || today > daily.last || dayNumber(daily.last) - dayNumber(today) > DAILY_FUTURE_LAST_DAYS;
}

// Serie fortschreiben. Rückgabe: { ok, streak, forgiven, milestones } oder { ok:false }; verändert daily.
// Lücke 1 = nächster Tag; Lücke 2 = ein verpasster Tag, verziehen höchstens einmal je 7-Tage-Block;
// jede längere Lücke setzt auf Tag 1.
export function claimDaily(daily, today) {
  if (!canClaim(daily, today)) return { ok: false };
  let forgiven = false;
  let streak = 1;
  if (daily.last && daily.streak > 0) {
    const gap = dayNumber(today) - dayNumber(daily.last);
    if (gap === 1) streak = daily.streak + 1;
    else if (gap === 2) {
      const block = Math.floor((dayNumber(daily.last) + 1) / DAILY_GRACE_BLOCK_DAYS);
      if (daily.graceBlock !== block) { streak = daily.streak + 1; forgiven = true; daily.graceBlock = block; }
    }
  }
  daily.streak = streak;
  daily.last = today;
  daily.best = Math.max(daily.best ?? 0, streak);
  const milestones = MILESTONES.filter((m) => streak >= m && !daily.badges.includes(m));
  daily.badges = [...daily.badges, ...milestones];
  return { ok: true, streak, forgiven, milestones };
}

// Stand für die Anzeige (Chip auf der Startseite): lebt die Serie noch, wurde heute abgeholt, wie weit sind die Ziele?
// streak = Serie, die heute noch zählt (abgeholt, oder gestern/vorgestern abgeholt und noch zu retten); sonst 0.
export function dailyStatus(daily, today) {
  const claimable = canClaim(daily, today);
  const gap = daily?.last ? dayNumber(today) - dayNumber(daily.last) : Infinity;
  let alive = !claimable || gap === 1;
  if (claimable && gap === 2) alive = daily.graceBlock !== Math.floor((dayNumber(daily.last) + 1) / DAILY_GRACE_BLOCK_DAYS);
  const quests = questProgress(daily, today);
  const done = quests.filter((q) => q.done).length;
  const sealed = daily.quest?.date === today && daily.quest.sealed === true;
  return { claimable, streak: alive && daily.streak > 0 ? daily.streak : 0, sealed, done, total: quests.length };
}

// ---------- Tagesquests ----------
// Auswahl deterministisch aus dem Datum: gleiches Datum gleiche Ziele, ein anderer Tag mischt neu
export function questsFor(date) {
  const n = isDateString(date) ? dayNumber(date) : 0;
  const pool = [...DAILY_QUESTS];
  const picked = [];
  let seed = (n * 2654435761) >>> 0;
  while (picked.length < Math.min(DAILY_QUEST_COUNT, pool.length)) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    picked.push(...pool.splice((seed >>> 8) % pool.length, 1));
  }
  return picked;
}

// Stand des Tages: alter Fortschritt eines früheren Datums wird verworfen
function questState(daily, today) {
  if (daily.quest?.date !== today) daily.quest = { date: today, counts: {}, sealed: false };
  return daily.quest;
}
export const questProgress = (daily, today) => {
  const q = daily.quest?.date === today ? daily.quest : { counts: {}, sealed: false };
  return questsFor(today).map((quest) => {
    const count = Math.min(quest.goal, q.counts[quest.kind] ?? 0);
    return { ...quest, count, done: count >= quest.goal };
  });
};

// Ereignis melden: kind 'win' / 'meteor' zählen hoch (value = 1), 'wave' merkt das Maximum.
// Rückgabe: { changed, sealed } – sealed = das Tagessiegel wurde eben vergeben.
export function recordQuestEvent(daily, today, kind, value = 1) {
  if (!isDateString(today) || !(value > 0)) return { changed: false, sealed: false };
  if (!questsFor(today).some((q) => q.kind === kind)) return { changed: false, sealed: false };
  const q = questState(daily, today);
  const before = q.counts[kind] ?? 0;
  q.counts[kind] = kind === 'wave' ? Math.max(before, Math.floor(value)) : before + Math.floor(value);
  const changed = q.counts[kind] !== before;
  let sealed = false;
  if (!q.sealed && questProgress(daily, today).every((x) => x.done)) { q.sealed = true; daily.seals += 1; sealed = true; }
  return { changed: changed || sealed, sealed };
}

// Bereinigt gespeicherte Daten (fehlendes Feld = keine Serie). Rückgabe undefined, wenn nichts Brauchbares da ist.
export function sanitizeDaily(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const count = (v) => (Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);
  const daily = emptyDaily();
  if (isDateString(raw.last)) {
    daily.last = raw.last;
    daily.streak = Math.max(1, count(raw.streak));
    daily.best = Math.max(daily.streak, count(raw.best));
  }
  if (Number.isFinite(raw.graceBlock)) daily.graceBlock = Math.floor(raw.graceBlock);
  if (Array.isArray(raw.badges)) daily.badges = MILESTONES.filter((m) => raw.badges.includes(m));
  daily.seals = count(raw.seals);
  const q = raw.quest;
  if (q && typeof q === 'object' && isDateString(q.date)) {
    const counts = {};
    for (const kind of new Set(DAILY_QUESTS.map((x) => x.kind))) if (count(q.counts?.[kind])) counts[kind] = count(q.counts[kind]);
    daily.quest = { date: q.date, counts, sealed: q.sealed === true };
  }
  const empty = !daily.last && !daily.seals && !daily.quest && !daily.badges.length;
  return empty ? undefined : daily;
}
