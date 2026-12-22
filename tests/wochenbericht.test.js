// Wochenbericht aus dem Ledger: Datumsformen, Wochengrenzen, offene Punkte und Bericht.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { headingDate, parseLedger, weekOf, openPoints, humanDecisions, buildReport, parseArgs, DEFAULT_LEDGER } from '../tools/wochenbericht.mjs';

const LEDGER = `# Ledger
## <JJJJ-MM-TT> · Vorlage
- Offen: Vorlage zählt nicht
---
## 2026-12-20 · B-1 · Sonntag davor
- Offen: alte Woche
## 2026-12-21 · B-2 · Montag
- Ergebnis: fertig, PR #10, #11
- Offen: Spieltest
  auf dem Handy
### 22.12. Kurzform
- Wunsch des Menschen: heller
- Alles gebaut. Spieltest offen.
### Ohne Datum
- Offen: nichts
## Fix hinten (27.12.2026, developer)
- Text
`;
const entry = (...points) => ({ points });

test('headingDate: alle Formen, Jahreswechsel und ungültige Tage', () => {
  assert.equal(headingDate('2026-12-22 · X', null), '2026-12-22');
  assert.equal(headingDate('X (20.12.2026, developer)', null), '2026-12-20');
  assert.equal(headingDate('6.12. X', '2026-12-05'), '2026-12-06');
  assert.equal(headingDate('02.01. X', '2026-12-30'), '2027-01-02');
  assert.equal(headingDate('30.12. X', '2027-01-02'), '2026-12-30');
  assert.equal(headingDate('31.02. X', '2026-12-30'), null);
  assert.equal(headingDate('B-294 Inventur', '2026-12-30'), null);
});

test('parseLedger: Vorlage übersprungen, Folgezeilen angehängt, fehlendes Datum geerbt', () => {
  const entries = parseLedger(LEDGER);
  assert.deepEqual(entries.map((e) => e.date), ['2026-12-20', '2026-12-21', '2026-12-22', '2026-12-22', '2026-12-27']);
  assert.deepEqual(entries.map((e) => e.guessed), [false, false, false, true, false]);
  assert.equal(entries[1].points[1], 'Offen: Spieltest auf dem Handy');
  assert.equal(entries[2].title, 'Kurzform');
  assert.throws(() => parseLedger('# leer'), /Trennlinie/);
});

test('weekOf: Montag bis Sonntag, ISO-Nummer am Jahreswechsel', () => {
  assert.deepEqual(weekOf('2026-12-27'), { from: '2026-12-21', to: '2026-12-27', number: 52, year: 2026 });
  assert.equal(weekOf('2026-12-21').from, '2026-12-21');
  assert.deepEqual(weekOf('2027-01-01'), { from: '2026-12-28', to: '2027-01-03', number: 53, year: 2026 });
});

test('openPoints und humanDecisions', () => {
  assert.deepEqual(openPoints(entry('Offen: A', 'Offen: nichts', 'Gebaut. Spieltest offen.', 'Offene Orte spielen Ton', 'Nur Doku; nächster Schritt: Weg')),
    ['A', 'Spieltest offen.', 'Weg']);
  assert.deepEqual(openPoints(entry('Offen: keine Musik, Mensch wählt')), ['keine Musik, Mensch wählt']);
  assert.equal(humanDecisions(entry('Wunsch des Menschen: x', 'Mensch: y', 'Entscheidungen Mensch: z', 'Tests: Mensch prüft')).length, 3);
});

test('buildReport: nur die Woche, mit PRs, offenen Punkten und Markierung', () => {
  const report = buildReport(parseLedger(LEDGER), weekOf('2026-12-22'));
  assert.match(report, /KW 52\/2026 \(21\.12\. bis 27\.12\.2026\)/);
  assert.match(report, /Einträge: 4 an 3 Tagen/);
  assert.match(report, /Genannte PRs: #10, #11/);
  assert.match(report, /kann inzwischen erledigt sein \(2\)/);
  assert.match(report, /- Ohne Datum \*/);
  assert.doesNotMatch(report, /Sonntag davor|Vorlage/);
  assert.match(buildReport([], weekOf('2026-12-22')), /Keine Einträge/);
});

test('parseArgs: Standard, --letzte und Fehler', () => {
  assert.deepEqual(parseArgs([], '2026-12-22'), { day: '2026-12-22', out: null, ledger: DEFAULT_LEDGER });
  assert.equal(parseArgs(['--letzte'], '2026-12-22').day, '2026-12-15');
  assert.equal(parseArgs(['2026-12-01'], '2026-12-22').day, '2026-12-01');
  assert.throws(() => parseArgs(['2026-02-31'], '2026-12-22'), /Unerwartetes/);
  assert.throws(() => parseArgs(['--out'], '2026-12-22'), /Datei/);
  assert.throws(() => parseArgs(['--out', DEFAULT_LEDGER], '2026-12-22'), /Ledger/);
});
