# Nachtlauf: Übergabe zwischen Mensch und Nachtschicht

Nachtlauf: an
Auto-Freigabe: an

Der Nachtlauf startet jeden Morgen um 5:00 (Cloud, Ablauf `.claude/skills/nachtlauf/SKILL.md`) und legt einen PR "Nacht <datum>" mit Bericht an.
Zusätzlich baut **Codex** auf dem Mac um 5:15 (launchd `at.towerdefence.nachtlauf-codex`, Starter `scripts/nachtlauf-codex.sh`, Kopie in `~/.local/bin/td-nachtlauf-codex.sh`, Log `~/Library/Logs/td-nachtlauf-codex.log`) freigegebene Backlog-Einträge mit `Nacht: ja`; ohne solchen Eintrag startet Codex gar nicht. Inaktives Fenster des Menschen: 5 bis 8 Uhr.
Zum Pausieren oben `aus` eintragen.

## Entscheidungen (schreibt der Mensch)
Eine Zeile je Entscheidung. Statt hier zu schreiben, geht auch ein Kommentar im letzten Nacht-PR.
Format: `- <ordner>: ausarbeiten | verwerfen | einbauen | ändern: <was>`
Vorschläge: `- stoppen: B-<nr>` (Auto-Freigabe zurücknehmen) | `- freigeben: B-<nr>` | `- verwerfen: B-<nr>` | `- streichen: B-<nr>` (Pflege-Liste)
Beispiel: `- nacht/2026-12-20/kirschbluete: ausarbeiten`

## Konzepte ohne Entscheidung (pflegt der Nachtlauf)

## Vorschläge ohne Entscheidung (pflegt der Nachtlauf, Schicht Features)

## Auto-freigegeben (pflegt der Nachtlauf, Schicht 2d; Mensch kann mit `stoppen:` zurücknehmen)

## Pflege-Liste (montags, pflegt der Nachtlauf)

## Erledigt (pflegt der Nachtlauf)

## Letzte Nacht (überschreibt der Nachtlauf)
Noch kein Lauf.
