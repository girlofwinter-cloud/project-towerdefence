# Nachtlauf: Übergabe zwischen Mensch und Nachtschicht

Nachtlauf: an
Auto-Freigabe: an

Der Nachtlauf startet jeden Morgen um 5:00 (Cloud, Ablauf `.claude/skills/nachtlauf/SKILL.md`) und legt einen PR "Nacht <datum>" mit Bericht an.
Zusätzlich baut **Codex** auf dem Mac um 5:15 (launchd `at.towerdefence.nachtlauf-codex`, Starter `scripts/nachtlauf-codex.sh`, Kopie in `~/.local/bin/td-nachtlauf-codex.sh`, Log `~/Library/Logs/td-nachtlauf-codex.log`) freigegebene Backlog-Einträge mit `Nacht: ja`; ohne solchen Eintrag startet Codex gar nicht. Inaktives Fenster des Menschen: 5 bis 8 Uhr.
Zum Pausieren oben `aus` eintragen.

**Codex pausiert (Mensch 23.12., spart Tokens):** Der launchd-Job ist abgeschaltet, bis der Mensch ihn wieder will. Nichts an Codex geben (kein `Bearbeiter: codex` bei neuen Freigaben, kein Codex-Aufruf). Wieder an: `launchctl enable gui/$(id -u)/at.towerdefence.nachtlauf-codex && launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/at.towerdefence.nachtlauf-codex.plist`

Dauerfreigabe (Mensch 20.12.): Vorschläge der Schicht Features mit `Nacht-geeignet: ja` (kleine Einträge ohne Risiko-Dateien, ohne Balancing, ohne neue Mechanik) darf der Nachtlauf selbst freigeben und bauen, ohne auf meine Entscheidung zu warten. Das gilt auch, wenn der Vorrat nicht leer ist. Die PRs daraus mergt weiter nur der Mensch; `stoppen: B-<nr>` bleibt möglich.

Kreativ-Freigabe (Mensch 22.12.): Claude macht nachts selbst graue Wege, Karten-Entwürfe, Story und neue Figuren (Skill Abschnitt 2e). Ich schaue mir die Ergebnisse an.
Kreativ zuletzt: 23.12. Story Akt III (PR #540), 24.12. Figur Sabia (`docs/design/briefs/figur-sabia.md`)

## Entscheidungen (schreibt der Mensch)
Eine Zeile je Entscheidung. Statt hier zu schreiben, geht auch ein Kommentar im letzten Nacht-PR.
Format: `- <ordner>: ausarbeiten | verwerfen | einbauen | ändern: <was>`
Vorschläge: `- stoppen: B-<nr>` (Auto-Freigabe zurücknehmen) | `- freigeben: B-<nr>` | `- verwerfen: B-<nr>` | `- streichen: B-<nr>` (Pflege-Liste)
Beispiel: `- nacht/2026-12-20/kirschbluete: ausarbeiten`

- story-akt-3: ändern: Story von Akt III komplett neu schreiben (Mensch 23.12.: "wir haben ja alles verändert"). Heute Nacht ist das das Stück der Kreativ-Schicht (2e Nr. 3), statt der Reihenfolge; Umschreiben von `docs/design/briefs/akt-3-story.md` ist dafür erlaubt. Grundlage: `akt-3-pruefung.md` (fünf Götter schicken Sagenwesen als Prüfung, Nyktar entfällt, Hermion und Orogas bleiben) und `akt-3-endbosse.md` (Zyklop, Medusa); Karten und Insel aus `akt-3.md` (ohne Plünderer), Übergang `aufbruch-alte-welt.md`, Sprecher `story-stimmen.md`. Neu: Ablauf je Ort, Tafel-Texte (vorher/nachher), Alvas Erklärung zu jedem neuen Gegner, Abschluss; die Zuordnung der Alva-Porträts aus dem alten Brief mitnehmen und anpassen. Status "Entwurf (Nachtlauf)", nur Text, kein Code.
- figur-sabia: (offen) Entwurf liegt in `docs/design/briefs/figur-sabia.md`, wartet auf `ausarbeiten` oder `verwerfen`
- nacht/2026-12-20/karawanenrast: ändern: erste Karte von Akt III (Brief `docs/design/briefs/akt-3.md`, B-379), wartet auf grauen Weg mit Steinhand, nicht ausarbeiten
- nacht/2026-12-20/tempelteich: ändern: für später aufgehoben, gehört nicht zu Akt III (Mensch 20.12.), nicht ausarbeiten

## Konzepte ohne Entscheidung (pflegt der Nachtlauf)
- nacht/2026-12-21/honigtal: Honigtal "Das Tal der summenden Krone", heiterer Hochsommer mit Bienen, 223 Bauplätze.
- nacht/2026-12-21/regenmuehle: Regenmühle "Die Mühle am grauen Bach", Dauerregen mit warmem Fensterlicht, 211 Bauplätze.
- nacht/2026-12-20/karawanenrast: Karawanenrast "Die Oase der letzten Kamele", Wüste im Glutabend, 214 Bauplätze, mutige Farbwelt (Empfehlung).
- nacht/2026-12-20/tempelteich: Tempelteich "Der Garten der schlafenden Glocke", Kirschblüten im Morgennebel, 217 Bauplätze.

## Vorschläge ohne Entscheidung (pflegt der Nachtlauf, Schicht Features)
- B-388 Tempo-Wahl merken (Nacht-geeignet: nein, main.js)
- B-389 Alva spricht beim Kartenstart (Nacht-geeignet: nein, main.js)
- B-390 Spielstand als Text sichern (Nacht-geeignet: nein, überschreibt Fortschritt)
- B-391 Sterne-Summe je Akt auf der Weltkarte (entfallen, Mensch 22.12.: keine Sterne mehr)
- B-392 Testseite: Texte und Klänge auflisten (Nacht-geeignet: ja)

## Auto-freigegeben (pflegt der Nachtlauf, Schicht 2d; Mensch kann mit `stoppen:` zurücknehmen)

## Pflege-Liste (montags, pflegt der Nachtlauf)
20.12. (klein): B-160 stimmt noch (`src/theme.js` fehlt, `scripts/design-tokens.mjs` existiert); B-164 stimmt (keine Styleguide-Seite gefunden); B-161 und B-165 unklar, hängen an B-160, keine Belege für Erledigung. B-031 Wüste (Sandsturm): Mechanik, Thema überschneidet sich mit Konzept Karawanenrast.

## Erledigt (pflegt der Nachtlauf)
- 21.12.: freigeben B-376, B-377, B-378 umgesetzt (nach `docs/BACKLOG.md`; B-378 blockiert, weil größtenteils durch B-383 vorhanden).

## Letzte Nacht (überschreibt der Nachtlauf)
24.12.: Neue Figur Sabia (Brief, nur Text). Story Akt III steckt noch in PR #540. Keine Auto-Freigabe (Vorrat 3), kein Bau, kein Features-Lauf. Bericht: `docs/nacht-berichte/2026-12-24.md`.
