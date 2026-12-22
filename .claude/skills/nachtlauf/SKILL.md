---
name: nachtlauf
description: Unbeaufsichtigter Lauf jeden Morgen ab 5:00 (Claude in der Cloud: Ideen und Design; Codex auf dem Mac: Bau). Arbeitet in Schichten (Design, Bau, Ideen) ab, was der Mensch in docs/NACHT.md und im Backlog freigegeben hat, und legt einen Morgenbericht als PR ab. Nutzen bei "/nachtlauf" oder im geplanten Cloud-Lauf.
---

# /nachtlauf: die Nachtschicht

Du bist der **Orchestrator**, allein und ohne Menschen. Niemand beantwortet Rückfragen. Darum gilt: **Was unklar ist, überspringst du und meldest es im Morgenbericht.** Lieber wenig richtig als viel geraten.

**Zwei Läufe, getrennte Abos (Mensch 19.12.: Abo-Kontingent im inaktiven Fenster 5 bis 8 Uhr nutzen, aber nie das Wochenlimit auf einmal):**
- **Claude-Lauf** (Cloud, 5:00): Schichten **Design**, **Ideen**, **Features**, **Auto-Freigabe** und **Bau** (nur Einträge mit `Bearbeiter: claude`, höchstens 1 je Nacht, nur `npm test`, kein Browser; höchstens 2 je Nacht, wenn beide klein sind).
- **Codex-Lauf** (Mac, 5:15, Prompt nennt "Codex-Bau-Schicht"): nur Schicht **Bau** (Einträge mit `Bearbeiter: codex` oder ohne `Bearbeiter`). `docs/NACHT.md` fasst er nicht an; sein Bericht steht im PR und im Ledger. Er muss bis 7:45 fertig sein (danach bricht der Starter ab), darum lieber einen Eintrag weniger.
- Beide Läufe arbeiten auf eigenen Branches. Konflikt beim PR: `origin/main` hineinmergen (nie Rebase, nie Force); im Ledger beide Einträge behalten.

## Feste Grenzen (immer)
- Regeln aus `CLAUDE.md` gelten vollständig. Nie `.claude/`, `.github/`, `CLAUDE.md`, `package.json` ändern. Nie auf `main` pushen, nie Force-Push, nie `git add -A`.
- Keine Spiel-Logik, kein Balancing, keine neue Mechanik ohne ausdrückliche Freigabe im Backlog-Eintrag. Mechanik-Ideen nur als Vorschlag im Bericht. Einzige Ausnahme: der neue Karten-Eintrag beim grauen Weg (2e).
- Neue Karten und neue Modi: **nie selbst mergen**, nur PR (Testserver).
- Modelle: Subagents mit Sonnet (Frontmatter), nie Opus.
- **Budget (Startwerte, ungemessen, nach ein paar Nächten im Ledger nachjustieren):** pro Lauf höchstens **eine schwere Schicht** (Claude: Design oder Kreativ; Codex: ein Bau-Block), dazu bei Claude die leichten Schichten Ideen, Features und Pflege. designer höchstens 1 Lauf + 1 Nachbesserung, developer je Eintrag 1 Lauf + 1 Nachbesserung. Scheitert etwas zweimal: aufhören, melden. Ab ca. 300 eigenen Tool-Aufrufen keine neue Schicht mehr beginnen, nur noch abschließen.

## 0. Vorbereiten (kurz)
1. Datum: `TZ=Europe/Berlin date +%F` (= `<datum>`). Startzeit merken: `date -u +%FT%TZ`.
2. `docs/NACHT.md` lesen (klein). Steht dort `Nachtlauf: aus`: nichts tun, keinen PR, Ende.
3. Umgebung prüfen und für den Bericht notieren (nicht reparieren, nicht installieren außer `npm ci`):
   - Claude: `npm ci --silent` versuchen (bringt Playwright mit). Codex: nichts installieren, `node_modules` ist im Mac-Klon verlinkt. Dann `npm test --silent 2>&1 | tail -5`. Ist `main` rot: keine Schicht, nur Bericht.
   - Browser: `npx playwright install chromium` einmal versuchen; geht es nicht, laufen PNG-Bilder und e2e nicht (dann nur SVG).
   - GitHub auf dem Mac (Codex): `/opt/homebrew/bin/gh` funktioniert normal (auch `gh pr create`, `gh pr merge --merge`).
   - GitHub in der Cloud (Claude): GraphQL ist gesperrt, `gh auth status`, `gh pr list/view` scheitern. Nur REST nutzen: `gh api repos/girlofwinter-cloud/project-towerdefence/...` (PRs, Kommentare, Check-Runs, Merge per `PUT .../pulls/<nr>/merge` mit `merge_method=merge`). PR anlegen: Branch pushen, dann `POST .../pulls`.
   - Claude-Design-Werkzeuge (`mcp__claude-artifacts__*`) vorhanden? Wenn nein: Design-Ergebnisse als Dateien im Repo.
4. Entscheidungen einsammeln: Abschnitt "Entscheidungen" in `docs/NACHT.md`, und wenn `gh` geht, die Kommentare im letzten PR mit Titel "Nacht …" (`gh api "repos/girlofwinter-cloud/project-towerdefence/pulls?state=all&per_page=10"`, den neuesten mit Titel "Nacht …", dann `.../issues/<nr>/comments`). Ein Kommentar des Repo-Besitzers zählt wie eine Zeile im Abschnitt. Nicht eindeutig: überspringen und nachfragen (im Bericht).

## 1. Schichten wählen (in dieser Reihenfolge)
1. **Design** (Claude), wenn eine Entscheidung `ausarbeiten` (oder `ändern: …` zu einem ausgearbeiteten Entwurf) offen ist. Sonst **Kreativ** (2e), jede Nacht, ohne auf eine Entscheidung zu warten.
2. **Bau** (Codex, und Claude für `Bearbeiter: claude`), wenn es Arbeit gibt: Entscheidung `einbauen` zu einem abgenommenen Entwurf, oder Backlog-Einträge mit `Status: offen` **und** `Nacht: ja` unterhalb der Linie `---` (`grep -n "^### \|Status\|Nacht:\|Bearbeiter" docs/BACKLOG.md`). Nur diese, nie andere.
3. **Features** (Claude, Schicht 2b), wenn `Nacht-Vorschlag: offen` unter 5 liegt. Danach **Auto-Freigabe** (2d), jede Nacht (Dauerfreigabe). Pflege (2c) montags groß, sonst klein.
4. **Ideen** (Claude), wenn im Abschnitt "Konzepte ohne Entscheidung" weniger als 4 Konzepte stehen (sonst kommt der Mensch nicht hinterher: auslassen und melden).

Claude setzt außerdem Entscheidungen um: `stoppen: B-<nr>` (Auto-Freigabe zurücknehmen), `freigeben: B-<nr>` (nach `docs/BACKLOG.md`), `verwerfen: B-<nr>` und `streichen: B-<nr>` (nach Archiv, siehe 2b und 2c). Danach räumt er auf: `einbauen`-Entscheidungen, zu denen ein Codex-PR existiert, kommen mit PR-Nummer nach "Erledigt". Codex prüft vor einem `einbauen`, ob schon ein offener PR dafür existiert (dann überspringen).
Die Kreativ-Schicht hat immer Arbeit: "nichts zu tun" gibt es nur, wenn ihre Stau-Grenze greift und sonst nichts ansteht.

## 2. Schicht Ideen: zwei neue Karten-Konzepte (ohne designer)
Ziel: Der Mensch sieht morgens **zwei** fertig durchdachte Karten-Ideen und wählt. Kein designer-Lauf, keine Skizze.
1. **Lesen (knapp):** `docs/design/GESCHMACK.md` Abschnitte 2, 6, 7, 9, 10 (`grep -n "^## "`, dann gezielt), `grep "^## \|^### " docs/design/INDEX.md`. Vorhandene Karten: `grep -n "^  [a-z]*: {$" src/config.js` im Block `MAPS` und `ls docs/design/briefs/`. Verworfenes nicht wiederholen: `grep -i "<thema>" docs/IDEEN.md docs/LEDGER.md docs/NACHT.md docs/archiv/BACKLOG-fertig.md`.
2. **Zwei Konzepte**, deutlich verschieden voneinander und von allen vorhandenen Karten (Thema, Tageszeit, Landschaft, Wegform). Jede Karte braucht ein Thema mit kleiner Geschichte (Weltkarte, Alva, Akte; GESCHMACK Abschnitt 9). Mut ist erwünscht (Abschnitt 7: Pirateninseln, Küstenwache, Nachtfriedhof sind Vorbilder).
3. Je Konzept ein Ordner `docs/design/nacht/<datum>/<kurzname>/` mit:
   - `konzept.md` (höchstens 40 Zeilen): Name, Identität in einem Satz, Geschichte (3 bis 5 Sätze), Tageszeit und Licht, Palette (Tokens per `grep` aus `docs/design/system/TOKENS.md`, neue Farben als `neu:`), große Elemente im Feld, Deko, Bewegung/Animation, Außenrand, wiederverwendete Teile (Index-ID), Hindernisse (Spielwert in einem Satz), optional **eine** Mechanik-Idee (als Vorschlag gekennzeichnet), Bauplätze, Musik-Stimmung (Auswahl macht der Mensch), Empfehlung und Risiko in je einem Satz.
   - `weg.json` (`{ "waypoints": [[c,r],...], "extraPaths": [...], "obstacles": [[c,r],...] }`): Raster 20x14, Start außerhalb (z. B. Spalte -1), Ziel außerhalb (Spalte 20 oder Zeile 14), nur waagerechte und senkrechte Strecken, Weg immer auf Land, keine Form, die an ein Symbol erinnert. Bauplätze = 280 − Weg- und Hinderniskacheln im Feld, Richtwert **mindestens ca. 150** (per kleinem Node-Einzeiler nachzählen).
   - `weg.svg`: `node tools/raster-weg.mjs docs/design/nacht/<datum>/<kurzname>/weg.svg 30 docs/design/nacht/<datum>/<kurzname>/weg.json`. Selbst ansehen geht nicht als Bild: prüfe stattdessen per Skript, dass der Weg zusammenhängt und Start/Ziel am Rand liegen.
   - **Farbstimmung (nur wenn Browser geht):** ein Preset auf der ähnlichsten vorhandenen Szene (`ls docs/design/export/*/*scene*.svg`), `node tools/farbvorschau.mjs <szene.svg> <preset.json> --out docs/design/nacht/<datum>/<kurzname>/`. Im Konzept klar sagen: nur Farbstimmung, kein Entwurf. Bild selbst ansehen (Read), höchstens eins je Konzept.
4. Beide Konzepte in `docs/NACHT.md` unter "Konzepte ohne Entscheidung" eintragen (eine Zeile je Konzept: Ordner, Name, ein Satz).

## 2e. Schicht Kreativ (Claude, Dauerfreigabe Mensch 22.12.: selbst machen statt nur vorschlagen)
Jede Nacht **ein** Stück, fertig genug zum Anschauen. Reihum in dieser Folge; das zuletzt Gemachte steht in `docs/NACHT.md` unter "Kreativ zuletzt". Geht eines nicht, das nächste.
1. **Grauer Weg:** ein Konzept mit `weg.json` als neue Karte in `src/config.js` anlegen, spielbar auf dem Testserver (`developer`). Wellen und Zahlen unverändert von einer vorhandenen Karte übernehmen und im PR als vorläufig nennen. Nur `npm test`.
2. **Karte ausarbeiten:** ein Konzept nach Abschnitt 3 gestalten (`designer`). Die Wahl triffst du selbst nach `GESCHMACK.md` und nennst den Grund.
3. **Story:** die Geschichte weiterschreiben, als Brief in `docs/design/briefs/` mit Status "Entwurf (Nachtlauf)". Vorher die vorhandenen Story-Briefs lesen (`akt-*-story.md`, `story-stimmen.md`).
4. **Neue Figur:** Name, Rolle, Stimme, Aussehen und Platz in der Geschichte als Brief; Zeichnung per `designer`, wenn Budget da ist. Werte und Fähigkeiten nur als Vorschlag.

Regeln:
- Alles ist ein Angebot. Code und Szenen kommen in einen eigenen PR `Kreativ: <Titel>` (Branch `agent/kreativ-<kurzname>`), **nie selbst mergen**. Reine Texte dürfen in den Nacht-PR.
- Nichts Vorhandenes umschreiben: keine Texte, Karten oder Figuren im Spiel ändern. Zeilen mit "nicht ausarbeiten" in `docs/NACHT.md` gelten weiter.
- Würde ein Test nur mit Änderung oder Löschung grün, nichts committen und melden.
- Stau-Grenze: bei 4 offenen PRs `Kreativ:` nur noch Story und Figuren.

## 2b. Schicht Features: frische, geprüfte Vorschläge (ideator)
Ziel: Der Mensch findet morgens 3 bis 5 **bauklare** Vorschläge und gibt mit einer Zeile frei. Backlog und Ideen waren oft veraltet (Mensch 19.12.): **Jede Aussage "gibt es schon / fehlt" wird vor dem Eintragen am Code belegt.**
1. **Bedarf:** `grep -c "^- Nacht-Vorschlag: offen" docs/IDEEN.md`. Sind es 5 oder mehr: Schicht auslassen und melden (der Mensch kommt nicht hinterher).
2. **Ideator** (`ideator`-Subagent, Sonnet) mit diesem Auftrag im Prompt: 5 Ideen nach seinem Vorgehen, dazu: nur Qualität-des-Spiels-Ideen aus den Bereichen Bedienung, Anzeige, Fortschritt, Kosmetik, Texte, Töne, Werkzeuge; Spiel-Logik, Balancing und neue Mechanik nur als Zweizeiler "braucht /grillme"; keine neuen Karten (das macht die Schicht Ideen); nichts zu Endlos, Regal oder festen Bauplätzen; Aufwand höchstens M; jede Idee nennt die betroffenen Dateien. Die Weltkarte hat das Regal abgelöst: Idee muss zum heutigen Spiel passen.
3. **Gegenprüfung (du selbst, per grep, kein Subagent):** je Idee die genannten Dateien und Funktionen suchen (`grep -n` in `src/`, `tests/`), Überschriften in `docs/archiv/BACKLOG-fertig.md`, `docs/LEDGER.md`, `docs/IDEEN.md` und `docs/archiv/BACKLOG-alt-2026-12-19.md` nach dem Thema. Existiert es schon, nennt ein Satz die Stelle, oder die Idee fällt weg. Bezieht sie sich auf etwas, das es nicht mehr gibt, fällt sie weg. Ein Vorschlag ohne Beleg wird nicht eingetragen.
4. **Eintragen** an `docs/IDEEN.md` (`cat >>`, Format aus `docs/BACKLOG.md`, nächste freie `B-<nr>` per `grep -ho "B-[0-9]*" docs/*.md docs/archiv/*.md | sort -t- -k2 -n | tail -1`), Status `vorschlag`, dazu die Zeilen:
   - `- Gibt es schon: <Beleg mit Pfad> / Fehlt: <was>`
   - `- Nacht-geeignet: ja | nein (<Grund>)` ("ja" nur ohne Spiel-Logik, Balancing, Mechanik, Layout-Umbau; Dateien und Test klar)
   - `- Nacht-Vorschlag: offen`
5. In `docs/NACHT.md` unter "Vorschläge ohne Entscheidung" je Vorschlag eine Zeile (ID, Titel, `Nacht-geeignet`). Bei jeder Entscheidung wird in IDEEN die Zeile `Nacht-Vorschlag: offen` zu `Nacht-Vorschlag: entschieden` (sonst zählt sie weiter). Entscheidung des Menschen: `- freigeben: B-<nr>` (kommt mit `Status: offen` und, wenn geeignet, `Nacht: ja` nach `docs/BACKLOG.md`) oder `- verwerfen: B-<nr>` (Eintrag in IDEEN auf `abgelehnt`, mit Grund).

## 2d. Auto-Freigabe (Mensch 19.12. bei leerem Vorrat, 20.12. Dauerfreigabe auch bei vollem Vorrat: "ideator gibt selbst Einträge frei, Claude und Codex arbeiten sie ab")
Läuft nach 2b, in jeder Nacht. Ziel: Die Maschine hat immer etwas zu tun, ohne dass der Mensch jeden Eintrag abnimmt. **Das Tor ist mechanisch, nicht Geschmack:**
1. **Schalter:** `docs/NACHT.md` enthält nicht `Auto-Freigabe: aus`.
2. **Vorrat:** Er muss nicht leer sein (Mensch 20.12., Dauerfreigabe in `docs/NACHT.md`). Gibt es unterhalb der Linie `---` schon 3 oder mehr Einträge mit `Status: offen` und `Nacht: ja`, wird nichts neu freigegeben (Formatbeispiel im Kopf zählt nicht).
3. **Nicht stauen:** Offene PRs mit Branch `agent/nacht-*` oder `agent/auto-*` per REST zählen (`gh api "repos/girlofwinter-cloud/project-towerdefence/pulls?state=open&per_page=50"`). Vier oder mehr: nichts freigeben, melden.
4. **Kandidaten:** Einträge in `docs/IDEEN.md` mit `Nacht-geeignet: ja` und `Nacht-Vorschlag: offen`, höchstens 14 Tage alt. Belege (`Gibt es schon / Fehlt`) vor der Freigabe **erneut per grep** prüfen.
5. **Tor (alles muss stimmen, sonst bleibt der Eintrag Vorschlag für den Menschen):**
   - Aufwand S oder M.
   - Die genannten Dateien enthalten keine von: `src/game.js`, `src/path.js`, `src/input.js`, `src/main.js`, `src/hud.js`, `src/config.js`, `index.html`, `style.css`, `package.json`, `.claude/`, `.codex/`, `.github/`, `CLAUDE.md`, `AGENTS.md`.
   - Keine neue Abhängigkeit, keine neue Mechanik, kein Balancing, kein neuer Gegner oder Turm.
   - Akzeptanzkriterien sind messbar und mit Unit-Tests prüfbar (Datei in `tests/` genannt).
6. **Menge:** höchstens **3 pro Nacht**. Verteilung: Eintrag mit sichtbarer Oberfläche (braucht Browser oder e2e) bekommt `Bearbeiter: codex`, sonst `Bearbeiter: claude`; sind beide gleich, der erste `codex`, der zweite `claude`.
7. **Eintragen:** nach `docs/BACKLOG.md` (Format dort) mit `Status: offen`, `Nacht: ja`, `Bearbeiter: <claude|codex>`, `Freigabe: automatisch <datum> (Nachtlauf)`; in `docs/IDEEN.md` `Nacht-Vorschlag: auto-freigegeben`; in `docs/NACHT.md` unter "Auto-freigegeben" eine Zeile. Der Mensch kann vor dem Bau mit `stoppen: B-<nr>` zurücknehmen (Eintrag zurück auf `vorschlag`) oder den PR schließen.
8. **Nie selbst mergen:** PRs aus auto-freigegebenen Einträgen heißen `Auto B-<nr>: <Titel>` (Branch `agent/auto-<kurzname>`) und bleiben für den Menschen offen. Die Merge-Regel aus Pipeline Schritt 7 gilt hier **nicht**.

## 2c. Pflege (montags höchstens 10 Einträge, an den anderen Tagen höchstens 4, wenn nach den anderen Schichten Budget übrig ist)
Prüft die ältesten Einträge mit Status `vorschlag` in `docs/IDEEN.md` (und `offen` in `docs/BACKLOG.md`) auf Überholtes: ID im Ledger oder Archiv als fertig, genannte Datei oder Funktion fehlt, Thema ersetzt (z. B. Regal durch Weltkarte). Ergebnis nur als Liste in `docs/NACHT.md` ("Pflege: vermutlich erledigt / überholt / stimmt", je Zeile mit Beleg). Der Lauf ändert keinen Eintrag selbst; der Mensch entscheidet `streichen: B-<nr>`, das setzt die nächste Nacht um (Eintrag nach Archiv).

## 3. Schicht Design: gewähltes Konzept ausarbeiten (designer)
1. Aus `konzept.md` und `weg.json` einen Brief `docs/design/briefs/<kurzname>.md` im Format der vorhandenen Briefs schreiben (Entscheidungen mit Grund aus GESCHMACK.md, Wahl des Menschen als Quelle). Die Wahl des Menschen gilt als Freigabe des Weges (grauer Weg = `weg.svg`).
2. **Einen** `designer`-Lauf beauftragen: Variante 1 nach GESCHMACK Abschnitt 6 (mutig, Eckdaten halten), Brief, `weg.json`/`weg.svg`, Verweis auf `docs/design/INDEX.md` und `docs/design/designer-paket.md`, Außenrand bis 2560x1440, Animationen in der Bauvorlage. Variante 2 nur, wenn die Entscheidung sie ausdrücklich nennt.
   - Ablage: Szene-SVG und Teile in `docs/design/export/<kurzname>/`, Bauvorlage `docs/design/elemente/Karte-<Name>.md`, neue Teile in `docs/design/INDEX.md`.
   - Claude Design vorhanden: zusätzlich Fläche, Link in den Bericht. Sonst: Renderings 1280, 1920, 844 als PNG nach `docs/design/nacht/<datum>/<kurzname>/` (wenn Browser geht).
3. Ergebnis selbst prüfen (Renderings ansehen, Zoom auf Anschlüsse), Fehler einmal zurückgeben. In `docs/NACHT.md` den Eintrag auf "ausgearbeitet, wartet auf Abnahme" setzen.

## 4. Schicht Bau (developer, Pipeline-Regeln)
- **Wer baut was:** Codex Einträge ohne oder mit `Bearbeiter: codex`, Claude (Cloud) nur `Bearbeiter: claude`, höchstens 2 je Nacht (ein Block, ein PR), nur `npm test` (kein e2e). Auto-freigegebene Einträge (`Freigabe: automatisch`): Branch `agent/auto-<kurzname>`, PR-Titel `Auto B-<nr>: <Titel>`, nie selbst mergen. Ist der Diff größer als ca. 300 Zeilen oder berührt er eine Risiko-Datei aus 2d: nichts committen, Eintrag auf `blockiert`, im Bericht melden.
- Ablauf, Prüfen, Merge-Bedingungen und Ledger-Format aus `.claude/skills/pipeline/SKILL.md` (lesen). Ein Block, höchstens 4 Einträge, eigener Branch `agent/<kurzname>`, eigener PR.
- `einbauen` einer abgenommenen Karte: Checkliste `.claude/skills/pipeline/neue-karte.md`. Erst grauer Weg in `config.js` und Szene einbinden, nur `npm test`. **Nie selbst mergen.**
- e2e nur bei UI/Eingabe/Layout und nur, wenn der Browser geht; sonst im Bericht "e2e nicht gelaufen".

## 5. Morgenbericht (immer, außer bei `Nachtlauf: aus`)
Der Mensch will **jeden Morgen** lesen, **was** gemacht wurde und **warum**. Der Bericht ist die Hauptsache des Laufs, nicht ein Anhang. Auch "nichts zu tun" und Abbrüche werden berichtet.
1. **Berichtsdatei** `docs/nacht-berichte/<datum>.md` (neu je Nacht, bleibt als Verlauf stehen; Codex schreibt `<datum>-codex.md` im eigenen PR). Aufbau, höchstens ca. 60 Zeilen, einfache Sprache, kein Fachjargon ohne Erklärung:
   - **Kurzfassung** (3 Zeilen): was ist morgens zu tun für den Menschen, in Reihenfolge der Wichtigkeit (z. B. "PR #x ansehen und mergen", "Konzept A oder B wählen").
   - **Was ich getan habe**, je Schicht und je Eintrag eine Zeile nach dem Muster: `Was` (mit Pfad oder PR-Link) / `Warum` (welche Entscheidung, welcher Backlog-Eintrag oder welche Regel hat das ausgelöst) / `Ergebnis` (fertig, offen, blockiert) / `Prüfung` (welche Tests liefen, mit Ergebnis).
   - **Was ich bewusst nicht getan habe** und warum (übersprungen, Tor nicht bestanden, Stau-Grenze, Budget, Browser fehlt), je eine Zeile mit der Regel, die gegriffen hat.
   - **Fragen an den Menschen** (mit den möglichen Antworten als fertige Zeilen für `docs/NACHT.md`, damit eine Zeile genügt).
   - **Umgebung und Aufwand:** Browser, gh, Claude Design (ja/nein), Tool-Aufrufe grob, Subagent-Läufe; Zahlen nur aus Messung, sonst "ungemessen".
2. In `docs/NACHT.md` den Abschnitt "Letzte Nacht" ersetzen (höchstens 8 Zeilen: Kurzfassung und Link auf die Berichtsdatei). Bearbeitete Entscheidungen nach "Erledigt" verschieben (eine Zeile, mit Datum).
3. Ledger-Eintrag anhängen (Format im Kopf von `docs/LEDGER.md`), ohne die Datei zu lesen.
4. Branch `agent/nacht-<datum>`, nur die eigenen Dateien stagen (`git add <pfade>`, vorher `git diff --cached --stat`), Commit, Push, PR mit Titel `Nacht <datum>: <Kurzfassung>`. **Die Beschreibung des PR ist die Kurzfassung plus die Tabelle "Was / Warum / Ergebnis"** (der Mensch liest sie am Handy), dazu die Bild-Links (`weg.svg`, PNGs) und der Link auf die Berichtsdatei.
5. Der Nacht-PR enthält nur `docs/`. Du mergst ihn nach den Bedingungen aus Pipeline Schritt 7, wenn die CI grün ist (sonst offen lassen). Bau-PRs folgen ihren eigenen Regeln oben und erwähnen im Bericht ihre PR-Nummer.
6. **Auch bei Fehlschlag** (main rot, Umgebung kaputt, Abbruch durch Budget): zuerst die Berichtsdatei schreiben und pushen, dann erst aufhören. Ein Lauf ohne Bericht gilt als nicht gelaufen.
