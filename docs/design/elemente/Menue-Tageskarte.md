# Menue-Tageskarte (Fix 22.12.): kompakte Karte "Heute", Siegel und Serie getrennt, kein Aufspringen
Fläche: https://claude.ai/artifact/79yuoHi9LTLH85W68RuJLd (Boards Heute, HeuteVergleich). Stand: main@e9f9b76. Index: Tageskarte-Abzeichen (B-366); ersetzt dort den Abschnitt "Tageskarte" (Aufbau, Maße), Abzeichen und Siegel unverändert.

## ENTSCHEIDUNG MENSCH (Spiel-Logik und Tests)
- A (empfohlen): Serie zählt automatisch beim ersten Anzeigen der Startseite am Tag (`claimDaily` im Auslöser statt per Knopf, `src/daily.js` unverändert). Karte öffnet nie von selbst. Knopf "Abholen" entfällt.
- B (ohne Logik-Änderung): Karte öffnet ebenfalls nie von selbst; Chip pulsiert (`.todo`), Knopf "Tag zählen" steht im Serien-Block (Board-Zustand "Ohne Logik-Änderung").
- Beide: `showIfClaimable` öffnet nicht mehr -> `tests/daily.test.js` Z. 282-297 (und bei A Z. 236-279: Klick auf dc-claim, Texte) müssen geändert werden.

## Maße
| Fall | Karte | Lage |
|---|---|---|
| Desktop 1280x800 | 300 x 270 px | rechts `--w-frame`, unten `--w-bar-reserve` + 8 |
| Handy quer 844x390 und 667x375 | 300 x 216 px (36 % x 55 % bei 844) | oben `--w-pad` + 50, rechts `--w-pad` |
| Siegel erhalten | 300 x 210 Desktop, 300 x 156 Handy | gleich |
- Vorher 320 x 428 (Desktop), 320 x 374 bei 844x390 mit 422 px Inhalt: Knöpfe lagen hinter der Leiste.
- Schließen: X 44 x 44 oben rechts, zusätzlich Tipp außerhalb (besteht).
- Handy-Regel hängt an `data-size="quer|klein"`, nicht an `max-width: 700` (`DAILY_CARD.narrowMax`, daher griff bei 844 die Desktop-Karte).
- Abzeichen: Serien-Block 40 px, Reihe 4 x 28 px nur Desktop.

## Tokens
Vorhandene: `ink`, `paper-a/b`, `paper-text`, `quest-progress`, `message-info`, `cream`, `gold-btn-a/b`. Keine neuen.

## Formen/SVG
`dailyBadgeSvg`, `sealSvg` aus `src/badge-art.js` unverändert. CSS vollständig: `tageskarte-kompakt.css` (neben dieser Datei). Markup und Texte: `tageskarte-markup-mock.js` (Mock, Zahlen darin sind Beispiele).
Texte:
- Kopf "Heute"
- "Schaffe 3 Ziele = 1 Tagessiegel" / "{n} von 3 geschafft · Gesammelt: {s}"
- Erhalten: "Tagessiegel erhalten!" / "Morgen neue Ziele · Gesammelt: {s}", Zielliste entfällt
- "Tagesserie: {n} Tage" (n=1: "Tag") / "Heute gezählt. Noch {r} bis {Name}." ; alle: "Alle Abzeichen gesammelt. Euer Licht brennt."
- Neues Abzeichen: "Neues Abzeichen: {Name}!" statt der Hinweiszeile
- B: "Serie: {n} Tage" / "Zählt nur die Serie, nicht das Siegel." / Knopf "Tag zählen"
- Kurzmeldung (A, einmal je Tag, 2,5 s, `role="status"`): "Tag {n} gezählt", bei Meilenstein "Tag {n} gezählt · Abzeichen {Name}!"
- Chip: [Abzeichen 24] "{n} Tage" | [Siegel 22] "{z}/3" bzw. Haken; Handy ohne "Tage". Leeres Siegel Strich `cream` (heute auf Holz unsichtbar).
- Meldung im Spiel (`src/main.js`, flash in `dailyEvent`): "Tagessiegel erhalten!", 3 s statt 6 s; Höhe <= 519.98: 14 px, Padding 2/12 (156 x 28 statt ca. 422 x 61).

## Zustände
neu am Tag (Kurzmeldung, Karte zu), Ziele offen, teilweise (Haken + "3/5"), Siegel erhalten, neues Abzeichen, B: noch nicht gezählt. Vor Tutorial-Abschluss: nichts zählen, nichts melden (wie heute). reduced motion: kein Chip-Puls.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/daily-card.js` | Markup, kein Auto-Öffnen, A: Zählen beim Anzeigen, Kurzmeldung, Chip |
| `src/main.js` | Meldungstext und Dauer |
| `style.css` | `#daily-card`-Block (Z. 1601-1650) ersetzen, `#message.info` Handy |
| `tests/daily.test.js` | siehe Entscheidung |
Bleiben: `#daily-card`, `.world-daily`, `.dc-title`, `.dc-pill`, `.dc-quests li.done`, `.dc-close`.

## Tests
Neu: Karte nach Laden `hidden`; A: Serie +1 ohne Klick, nur einmal je Tag; Siegelzustand ohne `.dc-quests`.

## Messbare Abnahme
- Nach Laden mit offenem Tag: `#daily-card` hidden bei 1280x800 und 844x390.
- 844x390 und 667x375: Karte <= 300 x 220, `scrollHeight <= clientHeight`, Unterkante <= Oberkante `.world-bar`.
- 1280x800: <= 300 x 280.
- `.dc-close` 44 x 44.
