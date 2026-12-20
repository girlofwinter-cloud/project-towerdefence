# Nachtlauf: Übergabe zwischen Mensch und Nachtschicht

Nachtlauf: an
Auto-Freigabe: an

Der Nachtlauf startet jeden Morgen um 5:00 (Cloud, Ablauf `.claude/skills/nachtlauf/SKILL.md`) und legt einen PR "Nacht <datum>" mit Bericht an.
Zusätzlich baut **Codex** auf dem Mac um 5:15 (launchd `at.towerdefence.nachtlauf-codex`, Starter `scripts/nachtlauf-codex.sh`, Kopie in `~/.local/bin/td-nachtlauf-codex.sh`, Log `~/Library/Logs/td-nachtlauf-codex.log`) freigegebene Backlog-Einträge mit `Nacht: ja`; ohne solchen Eintrag startet Codex gar nicht. Inaktives Fenster des Menschen: 5 bis 8 Uhr.
Zum Pausieren oben `aus` eintragen.

Dauerfreigabe (Mensch 20.12.): Vorschläge der Schicht Features mit `Nacht-geeignet: ja` (kleine Einträge ohne Risiko-Dateien, ohne Balancing, ohne neue Mechanik) darf der Nachtlauf selbst freigeben und bauen, ohne auf meine Entscheidung zu warten. Das gilt auch, wenn der Vorrat nicht leer ist. Die PRs daraus mergt weiter nur der Mensch; `stoppen: B-<nr>` bleibt möglich.

## Entscheidungen (schreibt der Mensch)
Eine Zeile je Entscheidung. Statt hier zu schreiben, geht auch ein Kommentar im letzten Nacht-PR.
Format: `- <ordner>: ausarbeiten | verwerfen | einbauen | ändern: <was>`
Vorschläge: `- stoppen: B-<nr>` (Auto-Freigabe zurücknehmen) | `- freigeben: B-<nr>` | `- verwerfen: B-<nr>` | `- streichen: B-<nr>` (Pflege-Liste)
Beispiel: `- nacht/2026-12-20/kirschbluete: ausarbeiten`

- freigeben: B-376
- freigeben: B-377
- freigeben: B-378
- nacht/2026-12-20/karawanenrast: ändern: gehört zu Akt III (Brief `docs/design/briefs/akt-3.md`, B-379), wartet auf Story-Brief, nicht ausarbeiten
- nacht/2026-12-20/tempelteich: ändern: gehört zu Akt III (Brief `docs/design/briefs/akt-3.md`, B-379), wartet auf Story-Brief, nicht ausarbeiten

## Konzepte ohne Entscheidung (pflegt der Nachtlauf)
- nacht/2026-12-20/karawanenrast: Karawanenrast "Die Oase der letzten Kamele", Wüste im Glutabend, 214 Bauplätze, mutige Farbwelt (Empfehlung).
- nacht/2026-12-20/tempelteich: Tempelteich "Der Garten der schlafenden Glocke", Kirschblüten im Morgennebel, 217 Bauplätze.

## Vorschläge ohne Entscheidung (pflegt der Nachtlauf, Schicht Features)
- B-376 Tafel hebt nächstes Stern-Ziel hervor (Nacht-geeignet: nein, style.css)
- B-377 Klickton am Ort / dumpfer Ton gesperrt (Nacht-geeignet: ja)
- B-378 Testseite: Weltkarte-Zustand per Knopf (Nacht-geeignet: ja)

## Auto-freigegeben (pflegt der Nachtlauf, Schicht 2d; Mensch kann mit `stoppen:` zurücknehmen)

## Pflege-Liste (montags, pflegt der Nachtlauf)
20.12. (klein): B-160 stimmt noch (`src/theme.js` fehlt, `scripts/design-tokens.mjs` existiert); B-164 stimmt (keine Styleguide-Seite gefunden); B-161 und B-165 unklar, hängen an B-160, keine Belege für Erledigung. B-031 Wüste (Sandsturm): Mechanik, Thema überschneidet sich mit Konzept Karawanenrast.

## Erledigt (pflegt der Nachtlauf)

## Letzte Nacht (überschreibt der Nachtlauf)
20.12.: Zwei Karten-Konzepte (Karawanenrast, Tempelteich) zur Wahl, drei Vorschläge B-376 bis B-378. Kein Bau (kein Eintrag für Claude), keine Auto-Freigabe (Vorrat nicht leer). Bericht: `docs/nacht-berichte/2026-12-20.md`.
