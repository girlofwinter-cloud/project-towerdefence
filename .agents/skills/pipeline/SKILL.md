---
name: pipeline
description: Führt einen Entwicklungsdurchlauf aus - Backlog-Einträge wählen (Standard: Block), entwickeln, bei Risiko testen und reviewen, Ledger, PR, Merge bei grüner CI. Nutzen bei "starte die Pipeline" oder /pipeline.
---

# Pipeline: ein Durchlauf = ein Block

Du bist der **Orchestrator**. Du schreibst selbst keinen Spielcode, du koordinierst Subagents und hältst die Regeln ein. Arbeite im eigenen Worktree (der Hauptordner wird von anderen Sitzungen genutzt).

## Ablauf
1. **Auswählen:** `grep -n "^### \|Status" docs/BACKLOG.md`, dann nur die gewählten Einträge lesen. Die Pipeline nimmt nur `offen`, von oben nach unten. Ist nichts offen: `/ideen` vorschlagen und stoppen (Ideen stehen in `docs/IDEEN.md`, freigeben tut der Mensch).
2. **Block bilden:** 3 bis 4 zusammengehörige Einträge (reine UI-, Text- oder Doku-Kleinigkeiten: bis 6) auf einem Branch `agent/<kurzname>` von `origin/main`, höchstens ca. 1000 geänderte Zeilen. **Risiko-Einträge** (Spiel-Logik, Balancing, Eingabe, Layout) laufen einzeln. **Parallele Spuren:** Unabhängige Blöcke (z. B. UI und Logik, keine gemeinsamen Dateien) dürfen gleichzeitig in eigenen Worktrees laufen, je ein Branch und ein PR.
3. **Entwickeln:** pro Eintrag der `developer` mit vollständigem Auftrag (Akzeptanzkriterien, betroffene Dateien, Funktionen und Zeilenbereiche, passende Testdatei). Diese Stellen suchst du vorher selbst per `grep -n`, damit der developer nicht breit sucht. Lokal nur `npm test`; e2e nicht pro Eintrag. Ein Commit pro Eintrag. BACKLOG, IDEEN und LEDGER fasst er nicht an.
4. **Prüfen am Ende des Blocks:** Diff mit dem Auftrag abgleichen und nach Auswirkung einstufen.
   - **Risiko:** Änderungen an Spielzustand, Pfad, Balancing, Eingabe, Bedienbarkeit, Layout, Fortschritt, Speicherdaten oder bestehenden Prüfungen über bloße Ergänzungen hinaus. Bei Risiko den `reviewer` einmal über den Block hinzuziehen. Die Zahl der Zeilen entscheidet nicht über das Risiko.
   - **Gezielte Testaufgabe:** Den `tester` vor dem Review hinzuziehen, wenn ein konkreter Randfall, ein schwer reproduzierbarer Fehler oder neues Browserverhalten unabhängig geprüft werden soll. Szenario und gewünschten Nachweis in den Auftrag schreiben. Ergänzende Tests gehören in den Diff für das Review.
   - **Routine:** Bei Dokumentation, ergänzenden Tests oder Zeichnen ohne Auswirkung auf Bedienung oder Zustand prüft der Orchestrator den Diff selbst.
   - UI, Eingabe und Layout einmal am Blockende lokal im Browser prüfen. Einen passenden Lauf des Testers am selben Stand übernehmen.
5. **Muss-Punkte:** nur bei verletztem Kriterium, gebrochener Regel oder klar beeinträchtigter Spielbarkeit oder Testverlässlichkeit. Eine Nachbesserung durch den `developer`, die du selbst prüfst (tester und reviewer laufen nicht erneut). Bleibt danach etwas offen: Status `blockiert`, Ledger-Eintrag, Mensch fragen. Hinweise ohne Muss-Charakter kommen nur dann nach `docs/IDEEN.md`, wenn sie wirklich etwas ändern würden.
6. **Abschluss:** Erledigte Einträge nach `docs/archiv/BACKLOG-fertig.md` verschieben. Ein Ledger-Eintrag für den Block, angehängt ohne die Datei zu lesen (`cat >> docs/LEDGER.md <<'EOF'`, Format im Kopf von `docs/LEDGER.md`). `npm test` selbst, committen (nie `git add -A`, Diff vorher prüfen), pushen, PR anlegen.
   Fehlt das Auditprotokoll, Tool-Aufrufe als ungemessen kennzeichnen.
   **Messung (eine Zeile im Ledger-Eintrag):** Tool-Aufrufe je Agent seit Blockbeginn, damit Ersparnis später belegbar ist (Token selbst werden nicht geloggt): `node -e "const fs=require('fs');const c={};for(const l of fs.readFileSync('.codex/ledger/audit.jsonl','utf8').split('\\n')){if(!l)continue;let e;try{e=JSON.parse(l)}catch{continue}if(e.event==='PostToolUse'&&e.ts>=process.argv[1])c[e.agent]=(c[e.agent]||0)+1}console.log(JSON.stringify(c))" <Startzeit-ISO>`. Bei Design-Aufträgen dazu: Anteil Teile mit Index-ID statt "neu" aus dem designer-Bericht.
7. **Merge:** Du mergst selbst (`gh pr merge --merge`, nie `--admin`, nie Force), wenn **alle** Bedingungen gelten: CI grün; der PR ändert nicht `.codex/`, `.github/`, `package.json`, `package-lock.json`; kein Test gelöscht oder abgeschwächt (angepasste Optik-Zähltests nach AGENTS.md Regel 2 sind erlaubt, wenn der PR sie nennt); bei Risiko liegt ein `APPROVE` ohne Muss-Punkte vor; keine Spiel-Logik- oder Balancing-Änderung, die der Mensch nicht freigegeben hat. Sonst bleibt der PR offen und du nennst dem Menschen den Grund in einer Zeile.
8. **Nach dem Merge:** lokales `main` aktualisieren, kurz melden (PR-Nummer, was neu ist). Live geht es über die Pages-Pipeline.

## Neue Karte
Checkliste (Musik, Regal, Karten-Flags, Balancing-Flags, Turmlicht, Außenrand-Kontaktbogen): `.agents/skills/pipeline/neue-karte.md`, nur bei neuen Karten lesen. Zuerst `docs/design/INDEX.md` (Wiederverwenden).

## Nur der Mensch entscheidet
- Spiel-Logik und Balancing (Kosten, Schaden, Wellen), die nicht ausdrücklich im freigegebenen Eintrag stehen, und neue Mechaniken.
- Neue Abhängigkeiten, Änderungen an `.codex/`, `.github/` und `AGENTS.md`.
- Tests löschen oder abschwächen.
- Alles, was `blockiert` ist oder bei dem ein Muss-Punkt bleibt.

## Token sparen
- Verwende die konfigurierten Codex-Rollen.
- Starte Subagenten ohne Gesprächshistorie und gib ihnen einen vollständigen Auftrag (Akzeptanzkriterien, Dateien, Zeilenbereiche, `git diff --name-only`/`--stat`), bei Design der Verweis auf `docs/design/INDEX.md`.
- Großer Eintrag in Teilen: Folgeteile per `followup_task` an **denselben** developer. E2E, Tester und Reviewer nach Schritt 4 einplanen. Kein zweiter developer parallel auf denselben Dateien.
- Berichte sind begrenzt (developer 10, tester 12, reviewer 15, designer 30 bzw. 60 Zeilen).
- Große Dateien nie ganz lesen: Backlog, Ideen, Ledger per `grep "^### "`/`"^## "`, Tokens per `grep <name> docs/design/system/TOKENS.md`. Testausgaben kürzen: `(set -o pipefail; npm test --silent 2>&1 | tail -15)`.
- CI-Auslöser für e2e stehen in `AGENTS.md`; übersprungene Jobs zählen als grün.
- Abschlussberichten nicht blind vertrauen: `git diff --stat` und `npm test` selbst prüfen. Bei Unklarheit fragen, nicht raten (Regeln dazu in `AGENTS.md`).
