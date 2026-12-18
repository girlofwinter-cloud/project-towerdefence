# Nachtlauf: Übergabe zwischen Mensch und Nachtschicht

Nachtlauf: an

Der Nachtlauf startet jeden Morgen um 5:00 (Cloud, Ablauf `.claude/skills/nachtlauf/SKILL.md`) und legt einen PR "Nacht <datum>" mit Bericht an.
Zum Pausieren oben `aus` eintragen.

## Entscheidungen (schreibt der Mensch)
Eine Zeile je Entscheidung. Statt hier zu schreiben, geht auch ein Kommentar im letzten Nacht-PR.
Format: `- <ordner>: ausarbeiten | verwerfen | einbauen | ändern: <was>`
Beispiel: `- nacht/2026-12-20/kirschbluete: ausarbeiten`
- nacht/2026-12-19/karawanserei: ausarbeiten (Kommentar im PR #399, 19.12.)

## Konzepte ohne Entscheidung (pflegt der Nachtlauf)
- nacht/2026-12-19/karawanserei: Karawanserei "Der letzte Brunnen", Wüsten-Oase im Mittagslicht, 216 Bauplätze.
- nacht/2026-12-19/kirschhain: Kirschhain "Das Teehaus am Blütenpfad", Frühlingsmorgen, 212 Bauplätze.

## Erledigt (pflegt der Nachtlauf)

## Letzte Nacht (überschreibt der Nachtlauf)
19.12.: Nur Ideen-Schicht (keine Entscheidungen offen, kein Backlog-Eintrag mit Nacht: ja). main grün (npm test 0 Fehler).
- Zwei neue Karten-Konzepte in docs/design/nacht/2026-12-19/: karawanserei (Wüsten-Oase) und kirschhain (Frühlingsmorgen). Je konzept.md, weg.json, weg.svg, farbstimmung.png.
- Empfehlung: Karawanserei zuerst. Antwort bitte als Zeile bei Entscheidungen (ausarbeiten | verwerfen | ändern: ...).
- Umgebung: Browser ja, gh nur per REST (Auth-Status meldet Fehler, Push/PR geht), Claude Design nicht verfügbar, SKILL und tools/raster-weg.mjs von agent/nachtlauf geholt (nicht mitcommittet).
- Tool-Aufrufe ca. 20. e2e nicht nötig.
