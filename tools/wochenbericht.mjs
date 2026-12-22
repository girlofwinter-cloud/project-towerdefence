// Wochenbericht aus docs/LEDGER.md: Überblick, offene Punkte, Entscheidungen des Menschen, Einträge je Tag.
// Aufruf: npm run wochenbericht -- [JJJJ-MM-TT] [--letzte] [--out <Datei>] [--ledger <Datei>]
// Ohne Datum: laufende Kalenderwoche (Montag bis Sonntag). Rein mechanisch, ohne KI und ohne Abhängigkeiten.
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DEFAULT_LEDGER = fileURLToPath(new URL('../docs/LEDGER.md', import.meta.url));
const DAY_MS = 24 * 60 * 60 * 1000;
const DAY_NAMES = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

// Tage werden als Text JJJJ-MM-TT geführt und in UTC gerechnet, damit Zeitzone und Sommerzeit egal sind.
const toMs = (day) => Date.parse(`${day}T00:00:00Z`);
const addDays = (day, n) => new Date(toMs(day) + n * DAY_MS).toISOString().slice(0, 10);
const shortDay = (day) => `${day.slice(8, 10)}.${day.slice(5, 7)}.`;

// Gibt JJJJ-MM-TT zurück oder null, wenn es den Tag nicht gibt (z. B. 31.02.)
function validDay(y, m, d) {
  const day = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const ms = toMs(day);
  return !Number.isNaN(ms) && new Date(ms).toISOString().slice(0, 10) === day ? day : null;
}

// Datum irgendwo in der Überschrift: 2026-12-22, 22.12.2026 oder 22.12. (Jahr dann nach dem Eintrag davor)
export function headingDate(heading, previous) {
  const iso = heading.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return validDay(+iso[1], +iso[2], +iso[3]);
  const german = heading.match(/(?<![\d.])(\d{1,2})\.(\d{1,2})\.(\d{4})?(?!\d)/);
  if (!german) return null;
  const [, d, m, y] = german;
  if (y) return validDay(+y, +m, +d);
  if (!previous) return null;
  const year = +previous.slice(0, 4);
  const distance = (day) => Math.abs(toMs(day) - toMs(previous));
  return [year - 1, year, year + 1].map((yy) => validDay(yy, +m, +d)).filter(Boolean)
    .sort((a, b) => distance(a) - distance(b))[0] ?? null;
}

// Titel ohne führendes Datum
const cleanTitle = (heading) => heading
  .replace(/^(\d{4}-\d{2}-\d{2}|\d{1,2}\.\d{1,2}\.(\d{4})?)\s*[·–:-]?\s*/, '').trim() || heading;

// Einträge ab der ersten Trennlinie. Ohne Datum gilt das Datum des Eintrags davor (Ledger wird nur angehängt).
export function parseLedger(text) {
  const entries = [];
  let started = false, previous = null, current = null;
  for (const line of text.split(/\r?\n/)) {
    if (!started) { started = line.trim() === '---'; continue; }
    const heading = line.match(/^#{2,4}\s+(.+)/);
    if (heading) {
      const found = headingDate(heading[1], previous);
      const date = found ?? previous;
      current = { date, guessed: !found, title: cleanTitle(heading[1].trim()), points: [] };
      entries.push(current);
      previous = date;
    } else if (current && /^[-*]\s+/.test(line)) {
      current.points.push(line.replace(/^[-*]\s+/, '').trim());
    } else if (current && line.trim()) {
      // Fortsetzungszeile gehört zum Punkt davor
      if (current.points.length) current.points[current.points.length - 1] += ` ${line.trim()}`;
      else current.points.push(line.trim());
    }
  }
  if (!started) throw new Error('Kein Ledger: Trennlinie "---" nach dem Format-Teil fehlt');
  return entries;
}

export function weekOf(day) {
  const from = addDays(day, -((new Date(toMs(day)).getUTCDay() + 6) % 7));
  // ISO-Woche: der Donnerstag bestimmt Jahr und Nummer
  const thursday = addDays(from, 3);
  const number = Math.floor((toMs(thursday) - toMs(`${thursday.slice(0, 4)}-01-01`)) / DAY_MS / 7) + 1;
  return { from, to: addDays(from, 6), number, year: +thursday.slice(0, 4) };
}

const NOTHING = /^(nichts|keine?s?|nein|[-–])\b[^,;]*$|^[-–]$/i;

// Offene Punkte: "Offen: …", "Nächster Schritt: …" oder ein Satz, der auf "offen" endet
export function openPoints(entry) {
  return entry.points.flatMap((point) => {
    const label = point.match(/(?:^|[.;]\s+)\**(?:Offen(?:\s*\([^)]*\))?|Nächster Schritt)\**:\**\s*(.+)/i);
    if (label) return NOTHING.test(label[1]) ? [] : [label[1]];
    return point.split(/(?<=[.;])\s+/).filter((s) => /\soffen[.;]?$/.test(s) && !/\b(nichts|nicht mehr)\b/i.test(s));
  });
}

export const humanDecisions = (entry) => entry.points.filter((point) =>
  /^\**(Mensch\b[^:]{0,20}|(Wunsch|Entscheidung(en)?|Feedback)( des Menschen| Mensch))[^:]{0,20}:/.test(point));

const backlogIds = (text) => text.match(/\bB-\d+[a-z]?\b/g) ?? [];
const prNumbers = (text) => [...text.matchAll(/\bPRs? ((?:#\d+(?:, | und |\/)?)+)/g)].flatMap((m) => m[1].match(/\d+/g));

export function buildReport(entries, week) {
  const inWeek = entries.filter((e) => e.date && e.date >= week.from && e.date <= week.to);
  const lines = [`# Wochenbericht KW ${week.number}/${week.year} (${shortDay(week.from)} bis ${shortDay(week.to)}${week.to.slice(0, 4)})`, ''];
  if (!inWeek.length) return [...lines, 'Keine Einträge im Ledger.', ''].join('\n');

  const unique = (find) => [...new Set(inWeek.flatMap((e) => find([e.title, ...e.points].join('\n'))))];
  const ids = [...new Set(inWeek.flatMap((e) => backlogIds(e.title)))];
  const guessed = inWeek.filter((e) => e.guessed).length;
  lines.push('## Überblick',
    `- Einträge: ${inWeek.length} an ${new Set(inWeek.map((e) => e.date)).size} Tagen`,
    `- Backlog-IDs in Titeln: ${ids.join(', ') || 'keine'}`,
    `- Genannte PRs: ${unique(prNumbers).sort((a, b) => a - b).map((n) => `#${n}`).join(', ') || 'keine'}`);
  if (guessed) lines.push(`- Ohne eigenes Datum: ${guessed} (mit * markiert, Tag vom Eintrag davor übernommen)`);

  const section = (title, find) => {
    const rows = inWeek.flatMap((e) => find(e).map((text) => `- ${shortDay(e.date)} **${e.title}**: ${text}`));
    lines.push('', `## ${title} (${rows.length})`, ...(rows.length ? rows : ['- keine']));
  };
  section('Offen laut Eintrag, kann inzwischen erledigt sein', openPoints);
  section('Wünsche und Entscheidungen des Menschen', humanDecisions);

  lines.push('', '## Einträge je Tag');
  for (const day of [...new Set(inWeek.map((e) => e.date))].sort()) {
    lines.push('', `### ${DAY_NAMES[new Date(toMs(day)).getUTCDay()]}, ${shortDay(day)}`,
      ...inWeek.filter((e) => e.date === day).map((e) => `- ${e.title}${e.guessed ? ' *' : ''}`));
  }
  return [...lines, ''].join('\n');
}

export function parseArgs(argv, today) {
  const options = { day: null, out: null, ledger: DEFAULT_LEDGER };
  let last = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--letzte') last = true;
    else if (arg === '--out' || arg === '--ledger') {
      const file = argv[++i];
      if (!file || file.startsWith('--')) throw new Error(`${arg} braucht eine Datei`);
      options[arg.slice(2)] = resolve(file);
    } else if (!options.day && /^\d{4}-\d{2}-\d{2}$/.test(arg) && validDay(...arg.split('-'))) options.day = arg;
    else throw new Error(`Unerwartetes Argument: ${arg} (Datum als JJJJ-MM-TT)`);
  }
  options.day ??= today;
  if (last) options.day = addDays(options.day, -7);
  if (options.out && options.out === options.ledger) throw new Error('--out darf nicht das Ledger sein');
  return options;
}

async function main() {
  const now = new Date();
  const { day, out, ledger } = parseArgs(process.argv.slice(2), validDay(now.getFullYear(), now.getMonth() + 1, now.getDate()));
  const report = buildReport(parseLedger(await readFile(ledger, 'utf8')), weekOf(day));
  if (!out) return process.stdout.write(report);
  await writeFile(out, report);
  console.log(`Wochenbericht gespeichert: ${out}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => { console.error(error.message); process.exitCode = 1; });
}
