# Ledger (Entscheidungsbuch)

Das Ledger beantwortet später: **Wer hat was warum entschieden, und mit welchem Ergebnis?**
Neue Einträge unten anhängen, bestehende nie ändern (append-only). Ältere Einträge: `docs/archiv/LEDGER-bis-2026-11-27.md`.
Anhängen ohne die Datei zu lesen: `cat >> docs/LEDGER.md <<'EOF' … EOF`. Überschriften suchen: `grep "^## " docs/LEDGER.md docs/archiv/LEDGER-*.md`.

## Format (drei bis fünf Zeilen)
```
## <JJJJ-MM-TT> · <Backlog-IDs> · <Titel>
- Ergebnis: fertig | blockiert, Branch agent/<name>, PR #<nr>
- Tests: npm test <n> grün (Balancing/E2E falls gelaufen)
- Entscheidungen/Abweichungen: Warum so? Review-Urteil, falls gelaufen
- Offen: Was bleibt für Menschen? (nur wenn etwas offen ist)
```

---

## 2026-11-27 · Ablauf · Schlanker Ablauf (Tokens und Wartezeit sparen)
- Ergebnis: fertig, Branch agent/schlanker-ablauf. Balancing-Simulationen nach `tests/balance/` (4 Dateien + `sim.js`), `npm test` 1,2 s statt 29 s, neu `npm run test:balance` (ca. 9 s). Ledger archiviert, Vorschläge von BACKLOG nach `docs/IDEEN.md`, Pipeline-Skill als ein Ablauf, reviewer ohne PR-Modus, designer standardmäßig 4 bis 6 Screenshots.
- Tests: npm test 520 grün, test:balance 18 grün; Testcode nur verschoben (normalisierter Vergleich identisch).
- Entscheidungen: Freigegeben vom Menschen ("alles in einem Block"). Stop-Hook und CI-Schritt sind geschützt, dafür liegt ein Patch bereit, den der Mensch anwendet. Bis dahin läuft test:balance nicht in der CI, darum erst nach dem Patch mergen.
- Offen: Patch für `.claude/hooks/test-gate.mjs` und `.github/workflows/ci.yml` anwenden, PR mergen (Mensch).

## 2026-11-27 · B-137 · Handy-Layout Querformat Vollbild
- Ergebnis: fertig, Branch agent/handy-quer. Handy nur Querformat: Feld in voller Höhe, Landschaft bis zum Rand, Bedienung schwebt in den Ecken, Safe-Area frei; Hochformat mit Touch zeigt "Bitte Handy drehen", pausiert, `#app` inert. Wischen und Zoom auf dem Handy entfernt.
- Tests: npm test 523 grün, e2e 88 grün (lokal ohne test:balance, Vorgabe Mensch). Handy-e2e neu geschrieben, buttons/panel/panel-polish/ring/smoke auf Querformat bzw. Fenster ohne Touch umgestellt, neu `handy-randfaelle.test.mjs` (tester).
- Entscheidungen: Mensch hat Testumbau und Merge freigegeben. Review APPROVE; tester fand Überlappung mit Safe-Area, behoben (Feld wird bei Notch etwas kleiner). Schmale Desktop-Fenster im Hochformat ohne Touch zeigen jetzt das alte Kompakt-Layout statt Wischen (bewusst). Kacheln quer ca. 28 px statt 44 px, folgt aus der Entscheidung.
- Offen: B-177 in IDEEN (Wisch-Helfer entfernen, Token für Bedienspalte).

## 2026-11-27 · B-177 · Ungenutzte Wisch-Helfer entfernt
- Ergebnis: fertig, Branch agent/wisch-aufraeumen. `src/viewport.js` und `VIEWPORT.tapSlop` entfernt, 4 Unit-Tests dazu gelöscht (vom Menschen freigegeben). Token `size-side-col-mobile` (104 px) im Design-System.
- Tests: npm test 519 grün, Handy-e2e 18 grün. Review APPROVE (ohne Tester, kleiner Diff).
- Entscheidungen: `--col` in style.css bleibt 104px mit Token-Kommentar, weil index.html tokens.css nicht lädt (wie bei den anderen Tokens).

## 2026-11-27 · B-177 · Nummer umbenannt
- Ergebnis: fertig, Branch agent/nummer-b177. Aufräum-Eintrag "Wisch-Helfer entfernen" von B-167 in B-177 umbenannt (Archiv und Ledger), weil B-167 bis B-176 von der Gegner-Reihe belegt sind. Entscheidung Mensch; PR #106 trägt noch den alten Titel.
## 2026-11-27 · B-167, B-168, B-169, B-170, B-171 · Neue Gegner für Turm-Vielfalt
- Ergebnis: fertig, Branch agent/gegner-vielfalt (PR folgt)
- Tests: npm test 557 grün, test:balance 20 grün, e2e 88 grün; Tester PASS, Reviewer APPROVE
- Entscheidungen: Fledermaus/Irrlicht/Panzerkäfer/Glutling; Kanone+Frost gewinnt nirgends mehr ohne Lebensverlust; Kartenfaktoren Eiswelt/Zwei Fronten und Teständerungen vom Menschen freigegeben; zwei developer parallel, designer für Figuren
- Offen: Fledermaus nimmt Lava-Schaden (Frage); Effekte ohne Logik-Ereignis (Dampf bei Frostturm-Treffer, Splitter je Schicht, Irrlicht-Zucken)

## 2026-11-27 · B-178, B-179 · Vollbild auf dem Handy (Knopf und Web-App)
- Ergebnis: fertig, Branch agent/vollbild. Runder Knopf „Vollbild“ (Fullscreen-API mit webkit-Präfix, auf Touch-Geräten Querformat festgehalten), nur sichtbar, wo der Browser es kann; Handy-Querformat in der freien Ecke links neben Ton. Web-App-Manifest (display fullscreen, landscape) plus Apple-Meta und Symbole 180/192/512 aus der Burg des Startbildschirms.
- Tests: npm test grün, test:e2e grün (neu tests/fullscreen.test.js, tests/e2e/vollbild.test.mjs).
- Entscheidungen: iPhone-Safari kann kein Vollbild für Seiten, dort nur „Zum Home-Bildschirm“. Kartenwahl am Desktop rückt um einen Knopf nach links. Kein Balancing berührt.

### 2026-11-27 – Vollbild bei Kartenwahl (Handy)
- Chromes Vollbild-Hinweis blieb ~15 s im laufenden Spiel stehen.
- Handy: Vollbild jetzt schon beim Tippen auf eine Karte (`fullscreen.enter`, schaltet nur ein); Knopf bleibt.
- Test in tests/fullscreen.test.js; e2e 91/91 grün.

### 2026-11-27 – Live-Umgebung auf Cloudflare Pages
- Neue Adresse https://towerdefence.pages.dev/ ohne GitHub-Namen (Mensch hat Cloudflare eingerichtet).
- docs/LERNEN.md angepasst; GitHub Pages/pages.yml abschalten macht der Mensch.

### 2026-11-27 – Stufe 3 als Verwandlung, fordernde Gegner, Nekromantin als Endboss (B-173 bis B-176, B-179, B-180)
- Stufe-3-Fähigkeiten (Mehrfachschuss, Gewitter, Brandfläche, Eisboden, Markieren) mit neuen Endstufen-Figuren und Effekten; Elite-Gegner ab Welle 10 (Schild/Heilung), Nekromantin mit Phase 2, Boss-Leiste, Welle 20 mit 2 Ogern + Nekromantin.
- Balancing am Ende: HP-Zuwachs spät 1,12, Fledermäuse bis 9 (20 HP, Vulkan 0,9), kein Extra in Welle 8; vom Menschen freigegebene Test-Änderungen: Nekromantin Welle 15+20, Vulkan-Fenster 1-7, Welle-10-Fledermäuse 4, drei Stufe-3-Optik-Tests, ELITE.from 10.
- Zwei developer + designer parallel, Tester/Reviewer einmal über den Block; unit 633, balance 20, e2e 98 grün.

### 2026-11-27 – Stufe 3 entschärft, Spiel mit Aufrüsten als Maßstab
- Spieltest: Endstufen zu stark (4 Endstufen in Welle 10, 860 Gold übrig); Simulation hat Aufrüsten nie gemessen.
- Stufe 3: Schaden 1,9x statt 2,25x (LEVEL_DAMAGE), Schritt 2->3 kostet 2x Baupreis; HP-Zuwachs ab Welle 11 1,16; perfektes Spiel rüstet auf; neuer Test gegen übermächtige Stufe 3.
- Freigegebene Test-Änderungen: Kanonen-Mix darf ab Welle 15 verlieren (Wiese, Zangenangriff, Vulkan), Zwei Fronten ab 13, Kanone zuerst (fork) ab 14, hpScale-Vergleich mit der Mitte; Vollbild-e2e wartet. unit 633, balance 21, e2e 98 grün.
- Nachtrag: Max (2->3) kostet 3x Baupreis (Wunsch des Menschen), dafür Spätphase 1,14 statt 1,16; perfektes Spiel je Karte eigene Turmzahl vor dem Aufrüsten.

### 2026-11-28 – Handy quer in Safari mit Leisten
- Bug (nur über towerdefence.pages.dev im normalen Safari-Tab): bei ca. 300 px Höhe lag die HUD-Plakette über dem Kanonen-Knopf, Feld oben abgeschnitten.
- style.css: Höhe aus `--vh` (100dvh, Fallback 100vh) statt 100vh; unter 360 px Höhe HUD flacher (96) und Fähigkeiten 44 px mit Abstand 8.
- Neuer e2e-Test 932x300 und 844x280 (scheitert ohne Fix). unit 633, e2e 100 grün.

### 2026-11-28 – Start im Hochformat brach das Laden ab
- Bug (Android Chrome): Seite im Hochformat geöffnet, gedreht -> kein Vollbild-Knopf. Ursache: applyRotateHint rief refreshUI vor `const updateBossBars` (seit B-180), main.js brach ab.
- Fix: erster Drehhinweis-Aufruf ans Ende der Initialisierung verschoben. Neuer e2e-Test (Hochformat -> quer, keine Fehler, Knopf da). unit 633, e2e 101 grün.

### 2026-11-28 – Schalter Auto-Start der nächsten Welle
- Neu: Knopf neben "Welle starten" (Handy quer: über dem runden Wellenknopf), Taste A. Aus = kein Countdown nach Wellenende; Wahl in localStorage (`td-auto-wave`), Standard an.
- Logik `setAutoWave` in game.js (aus beendet Countdown, an startet ihn nur zwischen zwei Wellen), Laden/Speichern in hud.js.
- Tests: 5 unit, neuer e2e `auto-wave` (Desktop 1280/1920, Handy 844x390/667x375). unit 638, e2e 105, balance 21 grün. Reviewer: APPROVE.

### 2026-11-28 – Pflicht-Start im Vollbild auf dem Handy
- Wunsch des Menschen: zuerst "Im Vollbild spielen" tippen, nicht zuerst drehen. Tippen: Vollbild + Querformat festhalten, Spiel dreht sich selbst.
- Hinweis bleibt quer, bis getippt wurde (dann nur der Knopf). Nur wo Vollbild geht (nicht iPhone), nicht bei installierter App. fullscreenGate in input.js.
- PR #121 (versehentlich mit fremden Änderungen) geschlossen, neu im eigenen Worktree. Unit- und e2e-Tests neu, alle grün.

### 2026-11-28 – B-178 Fehlende Effekte der neuen Gegner
- Neu: Dampf bei jedem Frosttreffer auf Glutling (`steam`), Splitter je verlorener Käferschicht (`shellChip`, letzte bleibt `shellBreak`), Irrlicht-Ausweichen mit enemyId/Richtung, 9 px Zucken, ein "Verfehlt" je Irrlicht. Spielwerte unverändert.
- Tester PASS, Reviewer APPROVE (Hinweise: steam ohne Dedupe, steam.life doppelt zu ember.steamLife; unkritisch). unit 644, balance 21, e2e 107 grün.

## 2026-11-28 · B-188 · Lautstärkeregler für Musik und Effekte
- Ergebnis: fertig, Branch agent/lautstaerke, PR folgt
- Tests: npm test 648 grün, E2E 121 grün (neu: lautstaerke + Randfälle des Testers)
- Entscheidungen/Abweichungen: Mensch hat „kein Lautstärkeregler“ umentschieden (Musik und Effekte getrennt, eigener PR). Tester fand Feld offen über Startbildschirm (behoben), Reviewer APPROVE ohne Muss-Punkte; Hinweise (M auf Touch, Tab-Schließen, Hochformat) mit umgesetzt.
- Offen: neues Bauteil (Plakette mit Schiebern) im Design-System nachtragen.

## 2026-11-28 · B-182 bis B-187 · Albtraum-Modus (Paket)
- Ergebnis: fertig, Branch agent/albtraum (Unter-Branches albtraum-gold, albtraum-goldtuerme gemergt), PR folgt
- Tests: npm test 708, test:balance 26 (neu: albtraum.test.js), E2E 129 grün
- Entscheidungen/Abweichungen: Mensch: feste Stufe, Abzeichen + Kosmetik (sofort an), Motiv Oger-Kopf, Musik je Karte (Eiswelt vorerst Kartentitel), Asset-Grenze 15 MB. Balancing grob: Start-Gold nicht gekürzt (sonst Einbruch Welle 2–3). Tester: Silber trotz Reparatur und Medaille bei 667x375 behoben; Reviewer APPROVE.
- Offen: Feinabstimmung durch den Menschen; Albtraum-Titel Eiswelt; Vorschau normal/golden im Menü „Aussehen“; Bauteile (Medaille, Aussehen, Ton-Feld) in die Claude-Design-Bibliothek.

## 2026-11-28 · B-189 · Albtraum deutlich schwerer
- Ergebnis: fertig, Branch agent/albtraum-haerter, PR folgt
- Tests: npm test 717, test:balance 26, E2E 129 grün
- Entscheidungen/Abweichungen: Zwei Spieltests des Menschen: +40 % ab Welle 1 zu schwer → gestuft (8–11 ×1,2, ab 12 ×1,4), Kopfgeld normal, mehr Elite ab Welle 8. Oger-König kostet im Albtraum weiter alle Leben (Mensch: so lassen). Skript-Strategien schaffen den Albtraum nicht mehr (Regel „perfektes Spiel“ gilt hier bewusst nicht). Mit Gold-Anzeige-Fix und Testmodus-Gold aus. Tester PASS, Reviewer APPROVE.
- Offen: Albtraum-Design (Runde 1 Stilrichtung in Claude Design, Auswahl durch den Menschen).

### 2026-11-28 · Bibliothek schlank
- Regel: Bauteil-Bibliothek in Claude Design nicht mehr vollständig pflegen; Fläche nur für große neue Elemente auf Auftrag.
- Bauvorlage bleibt Pflicht. Geändert: `.claude/agents/designer.md`, `.claude/skills/design/SKILL.md`.
- Keine Code-Änderung, keine Tests betroffen.

### 2026-11-28 · Pipeline schneller
- Pipeline-Skill: Auto-Merge statt CI-Warten, genaue Fundstellen im developer-Auftrag, nie Opus.
- Blöcke bis 6 bei UI-Kleinkram, e2e/Balancing nur einmal am Blockende, parallele Spuren in Worktrees.
- Keine Code-Änderung.

### agent/menue-knopf (2026-11-28)
- Knopf „Kartenauswahl“ im Pause-Schild öffnet die Kartenauswahl mitten im Spiel.
- „Zurück zum Spiel“ in der Auswahl kehrt ins pausierte Spiel zurück; neue Karte fragt vorher nach, wenn schon gespielt wurde.
- Test: tests/e2e/menue-knopf.test.mjs; Unit- und e2e-Tests grün.

## 2026-11-28 – Block Albtraum-Design (B-190 bis B-199)
- Rollen: designer (Sonnet + ein Opus-Vergleich), developer (4 parallele Worktrees), tester, reviewer.
- Neu: echter Albtraum-Look statt Filter: je Karte eigener Stil (A/B/C), Bewegung (Wellen, Glut, Nebel), Gegner-Look, Holz-HUD, Kartenauswahl/Sieg/Aussehen; keine Vignette.
- Gold-Bedingung (Mensch): Zangenangriff ohne Kanone, Vulkan ohne Blitzturm statt "höchstens 3 Turmtypen"; Tests dazu angepasst.
- Offen: Plakette bei 1280x800, nm-Tokens nach Claude Design abgleichen.

### 2026-11-28 Elite-Heilpause
- Elite-Selbstheilung (regen) pausiert 2 s nach HP-Schaden (ELITE.regen.pauseAfterHit), Spieltest: im Albtraum zu stark.
- Test in game.test.js, Unit + Balance grün; Albtraum-Sims fast unverändert.
- Albtraum: Bosse und Elite höchstens +30 % Leben (NIGHTMARE.specialHpCap), Spieltest: Welle 15 zu schwer. Frühstart-Risiko rechnet mit.

### 2026-11-28 Elite-Heilung nachjustiert
- regen: 2,5 % maxHp/s, Heilpause 1 s nach Schaden (vorher 3 %, 2 s), Entscheidung des Menschen. Tests grün.

### agent/home-knopf (2026-11-28)
- Kartenauswahl-Knopf im Pause-Schild als Home-Knopf (Haus-Symbol + „Menü“), Desktop und Handy.
- Unit- und e2e-Tests grün, Screenshots 1280x800 und 844x390 geprüft.

### 2026-11-28 – agent/elite-regen-immer
- Fähigkeiten laden zwischen den Wellen nicht weiter (Exploit: Welle stoppen und Abklingzeit gratis abwarten).
- Elite: Normalmodus leichter (Schild 15 %, Heilung 1 %/s nach 2 s), Albtraum eigene Werte (Heilung immer).
- Albtraum-Bosse: Nekromantin mit Fledermäusen und stärkerer Phase 2, Oger-König Phase 2; Bosse ohne Leben-Deckel.
- Tests: unit, balance, e2e grün.

### 2026-11-28 – Albtraum Welle 10: schlichter Oger-König
- Wunsch des Menschen (Spieltest): Boss in Welle 10 zu schwer.
- NIGHTMARE.bossBuff.plainBossWaves [10]: Oger-König ohne Phase 2 (Schild/Wut), ohne Schamanen-Heilung und Magier-Schild.
- Neuer Test; bestehender Phase-2-Test nutzt jetzt Welle 5. Unit 768/768, Balance 26/26 grün.
### 2026-11-28 – Scharfschütze: eigener Schuss-Ton
- Scharfschütze: einzelner Gewehrknall (Free Firearm Sound Library, CC0; Tikka, Arisaka, Mosin), alter Ton war ~20x leiser als die Kanone.
- Stufe 3 "Falkenauge": eigener Ton `shot:sniper:master` (Kenney laserLarge), über das vorhandene Geschoss-Feld `master`.
- Blitz bleibt unverändert (Wunsch des Menschen). Neuer Test in `tests/sound.test.js`, Schlüsselliste im B-114-Test ergänzt.

## 2026-11-28 · B-200 · Home-Knopf immer sichtbar im HUD
- Haus-Knopf aus dem Pause-Schild in die HUD-Leiste: Desktop links neben der Holzleiste, Kompakt als erstes Element der Leiste, Handy quer unter dem Ton-Knopf.
- Klick pausiert und öffnet Kartenauswahl; Rückfrage beim Kartenwechsel wie bisher.
- Review: Kompakt-Layout außerhalb des Bildschirms gefunden, nachgebessert; e2e um 390x844 und Rand-Prüfung ergänzt.

## 2026-11-28 – Albtraum-Eliten schwächer
- Spieltest: Albtraum Welle 15 kaum schaffbar, Eliten zu stark.
- NIGHTMARE.elite: Schild 0.3 -> 0.2 maxHp, Heilung 0.025 -> 0.015 maxHp/s. Anzahl und Leben unverändert.
- Unit- und Balancing-Tests grün.
- Nachtrag: eliteBonus 2 -> 1, specialHpCap 1.3 -> 1.2, Leben ab Welle 12 mal 1.3, Elite-Schild 0.18 / Heilung 0.012 (knapp über Normalmodus), Nekromantin Phase 2 Takt 3 -> 5 s. Gold-Sim bis Welle 15: erster Lebensverlust Welle 14-15.
## 2026-11-28 · CI schlank · Doku zur bedingten CI
- CLAUDE.md und Pipeline-Skill: Unit-Tests immer, Balancing/e2e nur bei passenden Dateiänderungen.
- `ci.yml` selbst ändert der Mensch (geschützte Datei); Vorschlag liegt im PR.

### Fix Boss-Leiste Albtraum (2026-11-28)
- Bug: Oger-König-Leiste neben der Albtraum-Plakette auf wenige px gequetscht ("Oger-").
- Fix: Lücke < BOSS_BAR.minWidth (200) -> Leiste in voller Breite unter die HUD-Leiste (bossBarLayout in hud.js), Test in render.test.js.

### Albtraum-Seen (agent/albtraum-seen)
- Vulkan: Rand-Lavaseen mit Kern, Glutstrich, Schollen. Eiswelt: Eissee links rund statt gerader Kante.
- Wiese: Fluss-Bézier knickfrei (gilt auch Tag), kein Glanz/Glitzern auf der Brücke.
- Offen: Glutpuls an Lavasee-Spitze wird an der Feldkante abgeschnitten (Fix bräuchte Teständerung).
## 2026-11-28 – Albtraum: Oger-König schwächer
- Spieltest: Oger-König zu stark. NIGHTMARE.bossBuff.ogrePhase2: Schild 2 -> 1.5 s, Wut-Tempo 1.35 -> 1.2.
- Unit- und Balancing-Tests grün.

### Regel Optik-Tests (agent/regel-optik-tests)
- CLAUDE.md Regel 2 + Pipeline-Merge: Optik-Zähltests dürfen Agenten bei gewollter Optikänderung anpassen, im PR begründet.
- Logik/Balancing/Eingabe-Tests und Abschwächen bleiben beim Menschen. Merge durch Mensch (.claude/ geändert).

### Lava-Puls (agent/lava-puls)
- Vulkan-Albtraum: Glutpuls an den Rand-Lavaseen entfernt (lag außerhalb des Felds, hart abgeschnitten).
- Optik-Zähltest nach Regel 2 angepasst: Partikel Desktop 51 -> 49.

### Wiese Brücke Glanz (agent/wiese-bruecke-glanz)
- Glanzlinien des Flusses bekommen an der Brücke eine Lücke (null im Punktzug), keine Striche mehr über der Brücke.
- Optik-Test nach Regel 2 angepasst: Lücken zugelassen, neu geprüft, dass die Lücke existiert.

### Design Albtraum (agent/design-albtraum, designer)
- Albtraum-Karten auf Desktop geprüft, Rand ohne Vignette und Welt-Identitäten passen.
- Vorschläge B-201 bis B-205 in IDEEN.md (Weg-Kontrast Fork/Twin, Vulkan-Risse, Deko vom Weg, Weg-Glühen).
- Offen: Handy-Querformat nicht geprüft (Skript-Timeout).
- Nachtrag: Gruselelemente B-206 bis B-209 (mehr Baumaugen Wiese, folgende Pupillen, Schattenhand/Irrlichter, Elemente je Karte).

- 2026-11-28 designer: Nachtfriedhof skizziert (normal, Albtraum, 2 neue Gegner + Rotation), Design-Fläche https://claude.ai/artifact/5VwK9kA9Eze6fY4KAQmjz9. Vorschläge B-213 bis B-216 in IDEEN.md, Karte B-210 bis B-212 im Backlog. Kein Code geändert.

- 2026-11-28 designer: Bauvorlagen Karte-Nachtfriedhof und Karte-Nachtfriedhof-Albtraum (Wegpunkte nach Skizze Variante B, Theme, Deko, Trupp-Aufleuchten). Fehlende Tokens (map-graveyard-*, nm-graveyard-*) sind vorgeschlagen und werden mit B-212/B-216 ins Design-System übernommen. Kein Code geändert.
- 2026-11-28 B-210 Friedhof-Spawns (developer, reviewer ohne Tester: APPROVE): MAPS.<id>.graveyards als Nebenwege ab Feldmitte, Skelett-Trupps per GRAVEYARD in config.js, Wellengegner nur auf Eingängen. 8 neue Tests, Unit und Balancing grün. Noch keine Karte nutzt es (B-211).

- 2026-11-28 Block B-211/B-212/B-216 Nachtfriedhof (developer, reviewer APPROVE, designer Screenshot-Prüfung ohne Muss): Karte graveyard, Optik, Albtraum, Gold "ohne Pfeilturm", Musik vorhandene Titel, Fix joinMainPath (Skelette laufen ab Mündung zum Ausgang). Testlisten auf 6 Karten erweitert (freigegeben). Perfekt W20 10/10, Kanonen-Mix W20 4 Leben. Offen: B-217 Balancing, B-218 Idee.
- 2026-11-28 designer: Bauvorlagen Gegner-Totengraeber (digger, Grabhügel) und Gegner-Klagegeist (wail, Lähm-Puls mit Vorwarnung, Plakette am Turm) für B-213/B-214. Logik-Namen und neue Tokens sind Vorschläge. Kein Code.

- 2026-11-28 B-215 Gegner-Rotation Nachtfriedhof (developer, reviewer ohne Tester): MAPS.graveyard.excludeEnemies ['ember','bat'], newEnemyCount gibt 0 für ausgeschlossene Typen, Nekro-Fledermäuse auf graveyard unterdrückt (vom Menschen bestätigt). Unit und Balancing grün.

- 2026-11-28 orchestrator: Albtraum Welle 15 nur eine Nekromantin (NIGHTMARE.bossBuff.bossCount, Entscheidung des Menschen nach Spieltest). Vorschau zeigt Albtraum-Anzahl.
- Simulation Eis Albtraum: bester Lauf jetzt Welle 17 (vorher 15), erster Verlust Welle 15-17; Silber/Gold weiter nicht in der Simulation.
- 2026-11-28 B-213 Totengräber (developer, reviewer ohne Tester): ENEMY_TYPES.digger gräbt 2 s an Grabhügeln (MAPS.graveyard.graveMounds) 3 Skelette aus, früh getötet = keine. Ab Welle 7 nur graveyard (Anzahl vorläufig, B-217). Optik render-digger.js, 7 Tokens. Optik-Zähltest Sprites 25->27. Offen: fallender Hut, Schaufel über Eis.

- 2026-11-28 orchestrator: Welle 15 in beiden Modi nur eine Nekromantin (NECRO_WAVE_COUNT, ersetzt die Albtraum-Sonderregel aus PR #156). Entscheidung des Menschen.
- Perfektes Spiel Wiese: PERFECT_BASE.meadow 99 -> 20 (99 kippte durch kleinste Änderungen; Extra-Gold als Ausgleich verworfen, wirkte chaotisch).
- Vorläufig (OK des Menschen): Nachtfriedhof aus dem Kanone+Frost-Test ausgenommen, Wiederaufnahme in B-217. Unit, Balancing, e2e grün.
## 2026-11-28 · B-230 bis B-235 · Endlos-Modus (PR 1)
- Ergebnis: fertig, Branch agent/endlos-modus (Bündel auf Wunsch des Menschen, ein PR)
- Tests: npm test 862 grün, Balancing 26 grün, e2e 144 grün; Tester PASS, Reviewer Muss-Punkt (main einmergen, Kartentisch) nachgebessert und selbst geprüft
- Entscheidungen: eigener Modus (gerafft Stufe 2n, 600 Startgold, Themen per Seed, +1 Leben je Boss, Rekord je Karte, Speichern zwischen Wellen, Neuladen = "mit Wiederholung"); Nummern von B-217ff auf B-230ff wegen Kollision mit Nachtfriedhof
- Offen: B-236 bis B-239 (Bonus-Wahl, Meilensteine, Zinsen, Balancing inkl. Kopfgeld-Deckel bei sehr hohen Wellen); Kachel-Kurztext "Normal-Sieg nötig" vom Menschen bestätigen

- 2026-11-28 B-214 Klagegeist + B-217 Balancing Nachtfriedhof (developer, reviewer ohne Tester): wail lähmt alle 6 s Türme im Radius 1,5 für 1,5 s (wailStep), nur graveyard ab Welle 9. Merge mit B-213 (Sprite-Zähltest 29). B-171 (Kanone+Frost) kippte ohne Fledermäuse; Fix wail.perWave 0.2 -> 0.4, knapp (K+F W20 9 Leben). Mensch: so mergen, später nach Spielgefühl (B-220). Testausnahme B-190 wail ohne Augen vom Menschen bestätigt.

- 2026-11-28 designer: Kartentisch (Startbildschirm, PR #152) auf Desktop 1280/1366 und Handy 844/667 geprüft, 24 Screenshots, kein Muss. Vorschläge B-240 bis B-244 in IDEEN.md. Fläche in Claude Design zur Entscheidung: https://claude.ai/artifact/UVZiBkQK3u7KWvzs9zRoc7 (der Mensch hätte den Kartentisch vor dem Bauen dort sehen wollen). Kein Code geändert.

## 2026-11-28 · B-247 Grab-Skelette langsam · agent/friedhof-skelette
- developer: Friedhof- und Totengräber-Skelette 0,6 statt 0,9; Friedhof-Skelette steigen aus dem Boden (riseAt, vorhandene Animation)
- Balancing: npm test 873, test:balance 26 grün; Sim Nachtfriedhof: Kanone+Frost normal 3 -> 1 Leben verloren, sonst Streuung
- Merge erst nach Entscheidung des Menschen (Balancing)
## 2026-11-28 · B-245 Kartenreihe mit Blättern · agent/kartenreihe-blaettern
- designer: Variante C in Claude Design, vom Menschen freigegeben; Bauvorlage Startbildschirm-Kartenreihe.md
- developer: Kartentisch durch Kartenreihe ersetzt (5 je Seite, Pfeile, Punkte, Wischen, ein Klick startet); Kartentisch-Tests gleichwertig ersetzt
- reviewer: APPROVE ohne Muss-Punkte; designer-Screenshots passen; Feinschliff als B-248 in IDEEN
- Tests: npm test 871, e2e 149 grün

## 2026-11-28 · B-246 Nachtfriedhof Variante B · agent/friedhof-neu
- designer: Neuentwurf A/B in Claude Design im Stil der Albtraum-Runde 2, Mensch wählt B; Bauvorlage Karte-Nachtfriedhof-B.md
- developer: Moorweg, Eisenzaun mit Toren, Moos-Allee statt Nebenweg-Straße, Gruft, Kapelle, ruhiger Rand; Albtraum ohne Glutrisse; nur Zeichnen
- Optik-Zähltests angepasst (painted B-212, Wegbreite 86->69, Vignette graveyard, render B-216 Augen 5->3); npm test 879, e2e 144 grün

## 2026-11-29 · Spieler-Feedback · Nachtfriedhof: Albtraum-Effekte, seltenere Skelett-Trupps in Normal
- Ergebnis: fertig, Branch agent/friedhof-effekte
- Tests: npm test 883 grün, Balancing 26 grün, e2e 149 grün
- Entscheidungen: Albtraum-Bewegung nutzt Effekte anderer Karten (Irrlichter, Laub, Mondglanz, Pfützen-Glimmen, Grabnebel), 54/27 Teilchen; Optik-Zähltest 10/8 -> 55/27. Trupp-Takt Normal/Endlos 12 -> 14 s, Albtraum bleibt 12 s; 15-16 s brachen "perfektes Spiel" (4 Leben), 14 s hält es
## 2026-11-29 · Endlos-Modus PR 2 (B-236 bis B-239) · orchestrator
- Bonus-Wahl alle 5 Wellen, Zinsen auf gespartes Gold, Meilensteine/Abzeichen, Balancing: Startgold 999, Stufe = Welle + 2, Bosse 0.45/Welle (max 100), Kopfgeld-Deckel x6.
- Balancing mehrfach umgebaut (Rampe verworfen); Test-Grenzen nach Entscheidung des Menschen an Messung angepasst; Wand Welle 95 bleibt geprüft.
- Merge mit main: Endlos-Ansicht in die neue Kartenreihe übernommen. Design-Kleinkram umnummeriert auf B-249 bis B-252 (offen).
- Offen: Zwei Fronten scheitert mit 999 Gold früh (Welle 11–17), Wiese zu leicht für schwache Strategien.

## 2026-11-29 · Design Kartenblatt (Variante B fertig) · designer
- Kartenwahl als aufgeschlagenes Buch fertig entworfen: Desktop, Handy 844/667, Normal/Albtraum/Endlos, gesperrte Zustände; mehr als 6 Karten per Reiterspalte mit Blätterleisten (Variante 1, vom Menschen gewählt).
- Bauvorlage docs/design/elemente/Startbildschirm-Kartenblatt.md; Entwurf in Claude Design (Kartentisch – Startbildschirm).
- Freigegeben als B-253 (eigener PR, Testserver). Neue Tokens nötig: paper-*, nm-paper-*, ok-green, size-book u. a.

## 2026-11-29 – Turm-Rollen und Endlos-Tiefe (Brainstorm, designer)
- Spieler-Feedback Endlos Wiese Welle 88: Messung zeigt volles Scharfschützen-Brett so stark wie perfektes Spiel, Gold stapelt sich ab Welle 30.
- Backlog B-255 bis B-260 (Turm-Rollen zuerst, Endlos zurückgestellt); designer-Prototyp "Turm-Rollen" in Claude Design, 5 Flächen, ungeprüft gerendert.
- Offen: Designfragen (Giftfarbe, Name Höchststufe, Laser-Stärke), Bauvorlagen vor B-257/B-259.

## 2026-11-29 · B-259 · Falkenauge roter Laser
- Ergebnis: fertig, Branch agent/falkenauge-rot, PR folgt
- Tests: npm test 919 grün, e2e 152 grün
- Entscheidungen: nur Stufe 3 rot (Spur 3 Schichten, Zielstrahl dicker mit Kern, Geschoss rot), Tokens laser/laser-core/laser-glow über tokens.json; Zähltest "Marke nur solange markiert" zählt jetzt auch aimColor (Regel 2). Review APPROVE ohne Tester.
- Offen: Zielstrahl weiter gestrichelt (Designfrage); Claude-Design-System um Laser-Tokens nachziehen.

## 2026-11-29 – Design Turm-Rollen: Bauvorlagen (designer)
- Prototyp überarbeitet (Variante D Prunk, Name Königsjäger), 7 Bauvorlagen in docs/design/elemente/ (Königsjäger, Gift, Netz, Mehrfachschuss, Schutzbruch, Gewitter, Falkenauge-Laser).
- Netz-Regel (Mensch): lädt nach 4 Salven, fliegt nur bei Flieger/Irrlicht/Glutling/Boss; Mehrfachschuss bleibt mit Gift.
- Offen: neue Tokens (poison*, heal, net-*, ward-*, shell-plate) ins Design-System, Kosten Königsjäger.

## 2026-11-29 Tokens Turm-Rollen (orchestrator)
- 9 neue Farb-Tokens für B-257/B-258: poison, poison-dark, poison-light, heal, net-rope, net-weight, ward-ring, ward-fill, shell-plate.
- TOKENS.md/tokens.css neu erzeugt; Claude Design (Design-System) auf Repo-Stand gebracht (war 168, jetzt 395 Farben).
- Nächster Schritt: Pipeline B-257 + B-258 auf Testserver.

### 2026-11-29 – Blitzturm-Sound (agent/blitz-sound)
- Schuss: elektrischer Zap (Kenney laserLarge_003/004), Gewitter Stufe 3: neuer Donner-Ton (sfx_100_v2, CC0 bestätigt).
- Neues Ton-Ereignis 'storm' in sound-events.js; 3 neue Tests, Schlüsselliste B-114 um 'storm' erweitert.
- Unit 922/922, e2e 152/152 grün. Wunsch des Menschen, kein Backlog-Eintrag.
## 2026-11-29 · B-259 (Nachbesserung) · Falkenauge-Laser nach Zielbild
- Ergebnis: fertig, Branch agent/falkenauge-zielstrahl
- Tests: npm test 921 grün, e2e 152 grün, Balancing 35 grün (fx-system.js berührt)
- Entscheidungen: Mensch wollte Zielstrahl durchgehend wie Prototyp "Turm-Rollen" Fläche 4 und Schuss ebenso angeglichen: Zielstrahl 3 Lagen, Glimmen, Fadenkreuz, Linse; Schuss-Spur 12/5 px mit cream-Kern, Einschlag-Blitz 0,15 s. Zähltest "Marke nur solange markiert" um den Fadenkreuz-Strich erhöht (Regel 2). Review APPROVE ohne Tester.
- Offen: einmaliger nicht reproduzierbarer Unit-Test-Fehlschlag (zweimal beim Reviewer beobachtet), Ursache unbekannt.

## 2026-11-29 · B-259 (Nachbesserung 2) · Falkenauge ohne Strichelspur
- Ergebnis: fertig, Branch agent/falkenauge-ohne-strichel
- Tests: npm test 921 grün, e2e 152 grün
- Entscheidungen: Mensch will auf Stufe 3 nur den durchgehenden Laser; rote Strichelspur am Geschoss entfernt, Kugel bleibt, shotBeam gelöscht. B-259-Test strenger umgestellt (Regel 2). Markierung bleibt bewusst nicht stapelbar (Mensch). Review APPROVE ohne Tester.

- 2026-11-29 · Scharfschütze Stufe 3 lauter · Laser-Ton gain 0.22 -> 0.45 (Spieler-Feedback: zu leise) · in PR #174 · Unit-Tests grün

## 2026-11-29 · B-259 (Nachbesserung 3) · Zielstrahl wieder gestrichelt
- Ergebnis: fertig, Branch agent/falkenauge-strichel-zurueck
- Tests: npm test 924 grün, e2e 152 grün
- Entscheidungen: Mensch fand gestrichelten Zielstrahl besser: zurück auf gestrichelt mit ink-Umriss, Rot 3 px, Kern, schnelles Blinken (reduced: kein Blinken); Fadenkreuz und Linse entfallen. Zähltest zurück auf >=3/1 (Regel 2). Markierungs-Ring unverändert, sichtbar nur bei überlebenden Gegnern. Review APPROVE ohne Tester.
- Offen: seltener nicht reproduzierbarer Unit-Test-Fehlschlag (dreimal von Reviewern gesehen), Ursache suchen.

## 2026-11-29 · B-250/B-251/B-252 Endlos-UI · orchestrator
- Ergebnis: Bonus-Wahl Handy-Schriften auf Tokens + "20 %" ohne Umbruch; Meilenstein · Zinsen · Rekord als eine Meldung über der Bonus-Wahl; Handy-HUD Rekord unter der Wellenzahl
- Tests: npm test 924, e2e 155 + 5 Randfälle grün; Tester PASS, Reviewer APPROVE ohne Muss-Punkte
- Offen: B-249 wartet auf B-253 (Startkopf wird dort umgebaut); neue Maße (Bonus-Padding 4/8/6, Rekord-Versatz -28px) ins Design-System

## 2026-11-29 · Scharfschütze Stufe 3 leiser · orchestrator
- Ergebnis: Laser-Ton gain 0.45 -> 0.35 (Mensch auf Testserver: zu laut)
- Tests: npm test 924 grün

## 2026-11-29 B-257 Königsjäger (developer, tester, reviewer)
- Pfeil = Giftpfeile (bis 3 Dosen, 3/4/6 dps, sperrt Heilung), Stufe 3 Königsjäger mit Fangnetz (Flieger/Irrlicht/Glutling/Boss); Aufwärmen ersetzt.
- Mensch nach Messung: Pfeil 55, Startgold 150, Abklingzeit ohne Rundungsverlust, balance-1 perfect<=2, balance-2 Vulkan darf gewinnen.
- Optik nach Bauvorlagen (render-poison.js neu); Königsjäger kleiner als Vorlage-Abnahme (≈90 statt 110–125 px), Mensch prüft.
- Unit 955, e2e 160, Balance 35 grün; Review APPROVE. Nicht selbst gemergt: Testserver.
## 2026-11-29 · Wackliger Unit-Test · Aufbau-Zeitmessungen robust
- Ergebnis: fertig, Branch agent/timing-tests-robust
- Tests: npm test 927 grün; Belastung 18 Läufe (je 6 parallel) ohne Fehlschlag (vorher 1 von 24)
- Ursache: 8 Zeittests in render.test.js (Aufbau < 60 ms) liefen unter CPU-Last bis 117 ms. Mensch gab frei: Minimum aus 3 echten Neuaufbauten (frischer Import), Grenze 60 ms unverändert. Review fand Abdeckungsverlust in B-072 (Kartenwechsel twin->fork), behoben: Messung getrennt, Prüfungen wie vorher.

## 2026-11-29 · B-253 Kartenblatt (a/b/c) · orchestrator
- Ergebnis: Startbild als Buch + Reiter statt Kartenreihe, Desktop/Handy, alle Modi; Branch agent/kartenblatt, PR offen, Testserver (Mensch entscheidet Live)
- Tests: npm test 928 grün, e2e 152 grün; Reviewer APPROVE ohne Muss-Punkte
- Ablauf: kleiner geschnitten, je zwei developer parallel (Logik/CSS, Code/e2e), e2e + Review einmal am Ende
- Offen: Blätterleisten ab 7 Karten zurückgestellt; 1024–1100x700 eng (Bauvorlage ohne Maße); Endlos-Test wählt M0 per Reiter (Mensch bestätigen)

### 2026-11-29 B-261 + B-262 Tages-Effekte und Eis-See
- Ergebnis: Normal-Look aller Karten mit freundlichen Bewegungseffekten (Tagesliste `day` je nm-maps-Datei, gleiche Bewegungsschicht), Flüsse fließen (Wasser zügig, Lava träge), Eiswelt-See wie im Albtraum (iceWater wiederverwendet)
- Unit 967, e2e 160 grün; Albtraum zeichengleich. Zangenangriff/Zwei Fronten ohne Lava/Portale (gibt es im Normalbild nicht)
- Branch agent/tageseffekte, PR offen, nicht selbst gemergt: Testserver, Mensch entscheidet Live

### 2026-11-29 B-262 Nachtrag: Eiswelt-See Overhaul (designer + developer)
- Ergebnis: Zielbild in Claude Design (https://claude.ai/artifact/RjufwS7F3toWL6SwVNCgtK), Mensch wählt Runde 2: See im Rand ohne Zufluss, Lichtung aus Kartenformen, offenes Wasser rechts unten als Fläche; Normal und Albtraum gleiche Form; Variante C (See im Baufeld) verworfen
- Bauvorlage docs/design/elemente/Karten-Eiswelt-See.md; Unit 968, e2e 160 grün; keine Tests geändert
- Offen: Normal-See wirkt blass (Sonnenlicht oben links), Randbäume über dem See bleiben
## 2026-11-29 · Albtraum Leben je Gegnertyp · orchestrator
- Ergebnis: NIGHTMARE.typeHp (Grunzer/Flitzer x1.2, Trolle x0.85, Oger-König/Nekromantin x0.75), Spieltest Wiese: Bosse und Trolle als Wand, kleine Gegner verpuffen; Branch agent/albtraum-wachstum-12, PR offen, Testserver
- Tests: npm test 965 grün, Balancing 35 grün, e2e grün; 9 Albtraum-Formeltests an Typ-Faktor angepasst (vom Menschen freigegeben), neuer Test typeHp
- Ablauf: erst hpGrowthLate 1.12 erwogen (verworfen: unter Normalmodus 1.14), Messung zeigte Trolle als Durchbrecher
- Offen: Feinabstimmung nach Spieltest; Zwei Fronten Skript weiter früh verloren (W12/13)

## 2026-11-29 · Testseite: Gold bis zur Welle · orchestrator
- Ergebnis: „Neues Spiel ab Welle“ ohne unbegrenztes Gold setzt das bis dahin eingenommene Gold (waveGold: Startgold, Kopfgeld, Wellenboni); im selben PR #182 für den Albtraum-Spieltest
- Tests: npm test 966 grün, e2e 160 grün; neuer Test waveGold
- Offen: Beschworene Gegner und Frühstart-Boni nicht mitgezählt (Wert eher knapp)

## 2026-11-30 · B-258 · Blitzturm Schutzbrecher, Sturmspule stärker, Rüstung brechen
- Ergebnis: fertig, Branch agent/schutzbrecher, PR folgt (Merge entscheidet der Mensch)
- Tests: npm test 1000 grün, Balancing 26 grün (ohne Endlos), E2E 160 grün
- Entscheidungen: Mensch 30.11.: Stufe 3 mehr Schaden (Gewitter 2,5 s, Abfall 0,93, Faktor 2,0, Überladung 0,2 % aktuelle HP; mehr kippt "Stufe 3 nicht übermächtig"), Rüstung brechen 3 s + Riss-Schild, Endlos aus test:balance (test:endless). Geänderte Logik-Tests vom Menschen freigegeben.
- Review: APPROVE; Tester fand Überladung durch Rüstung halbiert, behoben (eigener Treffer mit ignoreArmor), 10 Randfall-Tests neu. Offen: B-263 (Gewitter und Irrlichter).

## 2026-11-30 · B-257, B-258 · Aufräumen Turm-Rollen
- Ergebnis: fertig, Branch agent/aufraeumen-turmrollen, nur Docs
- Tests: keine Code-Änderung
- Entscheidungen: B-257 (#179) und B-258 (#183) ins Archiv verschoben; Worktrees td-koenigsjaeger und td-schutzbrecher entfernt (Mensch 30.11.: "räum auf").

## 2026-11-30 · Tests aufräumen · Alter Canvas-Hintergrund raus, Testdateien zusammengelegt
- Ergebnis: fertig, Branch agent/tests-aufraeumen
- Tests: npm test 930 grün (vorher 970), test:balance 26 grün, test:e2e 160 grün
- Entscheidungen: Mensch hat das Löschen der ~70 Tests zum alten Hintergrund freigegeben; Rückfall jetzt schlichte Kacheln (Weg bleibt sichtbar, auch bei Rasterfehler). Kontrast- und Lava-Tümpel-Test prüfen jetzt gegen den gemalten Weg/Tümpel. e2e- und nm-maps-Dateien nicht zusammengelegt (Parallelität bzw. kollidierende Helfer).
- Offen: alte Bauvorlagen in docs/design/elemente nennen noch gelöschte Dateien (historisch, nicht angepasst)

## 2026-11-30 · CI · CI schneller (Parallel-Jobs, Playwright-Image)
- Ergebnis: Branch agent/ci-schneller, ci.yml vom Menschen eingespielt, Merge durch den Menschen
- Tests: keine Code-Änderung; Messung vorher knapp 3 min (e2e 2:38, balance 55 s)
- Entscheidungen: e2e in 3, Balancing in 2 Shards (node --test-shard), e2e im Image playwright v1.65.1 (npm-Version gleich), alte Läufe auf Branches abbrechen; main hat keine Pflicht-Checks

## 2026-11-30 · CI · e2e in 5 statt 3 Teilen
- Ergebnis: Branch agent/ci-e2e-5, ci.yml vom Menschen eingespielt
- Tests: keine Code-Änderung; lokal 5 Teile = 160 Tests grün, je Teil 8,5–13 s
- Entscheidungen: 3 Teile waren ungleich (CI 28 s bis 60 s Testzeit, Node verteilt Dateien reihum); 5 Teile gleichen das ohne Teständerung aus, 6 bringen nichts mehr

## 30.11. – Albtraum nie leichter als Normal (agent/albtraum-nie-leichter)
- NIGHTMARE.typeHp: Abschläge für Trolle (0.85) und Bosse (0.75) gestrichen; Normal unverändert (Versuch mit gesenkten Grundwerten machte Normal zu leicht, 3 Balancing-Tests rot).
- Welle 10: Oger-König ohne Phase 2, Heilung und Magier-Schild jetzt in allen Modi (PLAIN_BOSS_WAVES statt bossBuff.plainBossWaves).
- Tests: Albtraum-Typ-Faktor-Tests umgeschrieben (Freigabe Mensch), neuer Test „Albtraum je Typ und Welle mindestens so viele Leben wie normal“. Unit, Balancing, e2e grün.

## 2026-11-30 · A2 (ohne Backlog-ID) · Albtraum-Gold-Maßstab als Test
- Ergebnis: fertig, Branch agent/albtraum-gold-mass
- Tests: npm test 932 grün, test:balance 26 grün + 6 todo
- Entscheidungen/Abweichungen: perfectRun(gold) hält die Gold-Bedingung ein; Ziel Welle 20 ohne Lebensverlust je Karte als todo (GOLD_OPEN), heute keine Karte am Ziel (Welle 10-18)
- Offen: Feinabstimmung je Karte (Mensch), dann Karte aus GOLD_OPEN streichen

## 2026-11-30 · (ohne Backlog-ID) · Albtraum-Segen je Karte, Gold überall ohne Fähigkeiten
- Ergebnis: fertig, Branch agent/albtraum-kartensegen, wartet auf Spieltest des Menschen (nicht gemergt)
- Tests: npm test 939 grün, test:balance 32 grün (Gold-Maßstab alle 6 Karten erreicht, Kanonen-Mix scheitert weiter), e2e 160 grün
- Entscheidungen/Abweichungen: Messung zeigte Panzer-Trolle als Hauptursache ohne Fähigkeiten, Segen hilft gegen Trolle und Bosse (heavyDamage/heavySpeed); Gold-Tests der alten Turmverbote prüfen die Arten jetzt mit vorübergehend gesetzten Bedingungen
- Offen: Spieltest, Werte je Karte feinstimmen

## 2026-11-30 · (ohne Backlog-ID) · Albtraum-Segen sichtbar machen
- Ergebnis: fertig, Branch agent/albtraum-kartensegen (gleicher PR #190, wartet auf Spieltest)
- Tests: npm test 942 grün, e2e 160 grün; Screenshots Desktop 1280x800 und Handy 844x390 geprüft
- Entscheidungen/Abweichungen: Kartenbuch Segen-Chip statt zweitem Fakt; Baumenü Schild „+50 %“; Startmeldung (Handy Kurzform), Segen im Tooltip des Gold-Chips

## 2026-11-30 · (ohne Backlog-ID) · Eiswelt-Segen schwächer (Spieltest: zu einfach)
- Ergebnis: fertig, Branch agent/albtraum-kartensegen (PR #190, wartet auf Spieltest)
- Tests: npm test 942 grün, albtraum.test.js 11 grün (Gold-Spiel Eiswelt gewinnt weiter ohne Verlust)
- Entscheidungen/Abweichungen: Frost 1.5 -> 1.25, schwere Gegner 1.5 -> 1.25; schwächster Wert, den das Gold-Skript noch schafft
- Offen: Skript ist deutlich schwächer als der Mensch; weiter schwächen nur mit besserem Skript oder ohne Gold-Nachweis

## 2026-11-30 · (ohne Backlog-ID) · Segen wieder raus, stärkeres Gold-Skript
- Ergebnis: fertig, Branch agent/albtraum-kartensegen (PR #190, wartet auf Spieltest)
- Tests: npm test 934 grün, test:balance 27 grün + 5 todo, e2e 160 grün
- Entscheidungen/Abweichungen: Mensch: kein Segen im Albtraum (soll nur schwerer sein); Gold überall ohne Fähigkeiten bleibt; goldSearch (sim.js) sucht die beste Strategie, Test nutzt GOLD_STRATEGY; normalHp-Hebel eingebaut, Wert 1
- Offen: Gold ohne Fähigkeiten nur auf Zangenangriff nachweisbar (andere Welle 15-20), Schaffbarkeit klären (Spieltest ohne Unverwundbar)

## 2026-11-30 · (ohne Backlog-ID) · Albtraum: mehr Goblins und Flitzer (weakCount 1.5)
- Ergebnis: fertig, Branch agent/albtraum-kartensegen (PR #190, wartet auf Spieltest)
- Tests: npm test 935 grün, test:balance 31 grün + 1 todo (Zwei Fronten Welle 19), e2e 160 grün
- Entscheidungen/Abweichungen: Vorschlag des Menschen; goldSearch: 1.5 Gold auf 5 Karten, 2 überall Lebensverlust; Wellen-Fingerabdruck prüft Albtraum jetzt ohne weakCount (sonst unverändert streng)
- Offen: Zwei Fronten (Spieltest des Menschen)

## 2026-11-30 · (ohne Backlog-ID) · Trolle und Oger-König langsamer, Nekromantin in Welle 20 später
- Ergebnis: fertig, Branch agent/albtraum-kartensegen (PR #190, wartet auf Spieltest)
- Tests: npm test 935 grün, test:balance 31 grün + 1 todo (Zwei Fronten), e2e 160 grün
- Entscheidungen/Abweichungen: Troll 0.8/450 -> 0.75/525 (0.7 hielt die Normal-Wächter mit keinem Leben-Wert), Oger 0.6 -> 0.5 (sonst holt er die Trolle ein), Meteor 250 -> 265 (Troll weiter mind. 50 %); FINAL_NECRO_DELAY 6 s; Tests angepasst: Meteor-Text 265, Wellen-Fingerabdruck neu (mit Abstand 0 exakt alt)

## 2026-11-30 · (ohne Backlog-ID) · Troll-Leben im Albtraum gedeckelt, Tempo nur minimal
- Ergebnis: fertig, Branch agent/albtraum-kartensegen (PR #190, wartet auf Spieltest)
- Tests: npm test 936 grün, test:balance 31 grün + 1 todo (Zwei Fronten Welle 20), e2e 160 grün
- Entscheidungen/Abweichungen: heavyHpCap 1.15 (Trollhorde Welle 20); Troll 0.78/500, Oger 0.57 (minimal, alle Normal-Wächter halten); Tests zu Albtraum-Leben erwarten für Trolle den Deckel

## 2026-11-30 · B-264 Endlos-Hintergrund (Block: designer, developer)
- designer: 3 Varianten in Claude Design (KdsE2eFUsZ6ypxBohGYa2m), Mensch wählt V1 Abenddämmerung zum Horizont.
- Tokens endless-* (9) in docs/design/system und Claude Design; Bauvorlage Start-EndlosHintergrund.md.
- developer: #start-screen::after nur CSS, e2e-Test; Orchestrator: Meilenstein 25 aus der Tastenzeile gerückt (54vw).
- Tests: unit 936, e2e 161 grün.

## 2026-11-30 · B-265 Endlos-Weg über Hügelketten (Block: designer, developer)
- Mensch: Kritik an B-264 („Straße geht nicht ins Unendliche“); designer: Richtung A in 2 Fassungen, Mensch wählt A.
- Tokens endless-hill-haze, endless-path-far (Repo + Claude Design); Bauvorlage-Abschnitt „Fassung A“.
- developer: ein SVG-Streifen mit 4 Ketten und clipPaths; unter 1920 px nahes Wegstück nach rechts (Tastenzeile frei).
- Tests: unit und e2e grün; e2e-Ebenenzahl 14 → 9 (Optik absichtlich geändert).

### 2026-11-30 · Endlos für Spieler ausgegraut (agent/endlos-bald)
- `ENDLESS_RELEASED = false` in config.js: Endlos-Knopf bleibt sichtbar, ausgegraut („Endlos kommt bald“), ohne Wirkung; Band im Albtraum ohne Umschalten, Normal-Texte ohne Endlos-Versprechen.
- Testseite (`?test`) und `?endlos` öffnen Endlos weiter; die drei Endlos-e2e laufen mit `?endlos`, albtraum-e2e prüft den neuen Bandtext.
- Tests: npm test grün, e2e 161/161. Keine neuen Endlos-Tests/Simulationen (Wunsch des Menschen).

### 2026-11-30 · Endlos-Tests abgeschaltet (agent/endlos-tests-aus)
- Endlos-Unit-Tests nach `tests/endless/`, Endlos-e2e nach `tests/e2e/endlos/` verschoben (nur Importpfade angepasst, nichts gelöscht); laufen nicht mehr in npm test, test:e2e und CI.
- `npm run test:endless` führt alle Endlos-Tests weiter separat aus (lokal 91/91 Unit+e2e grün); CLAUDE.md-Befehlszeile angepasst.

## 2026-11-30 · orchestrator · sprites.mjs repariert
- Sprite-Export für Claude Design lief nicht mehr: wartete auf sichtbares #game (verborgen hinter Kartenauswahl) und importierte das gelöschte render-enemies-flat.js.
- Fix: Warten auf attached, Gegner über drawEnemy, Maßstab für die größeren Stil-1-Figuren angepasst; 25 PNGs geprüft.
- Nur .claude/skills/design/sprites.mjs (Freigabe durch den Menschen).

## 2026-11-30 · developer · B-266 Grand-Prix-Ring spielbar
- Neue Karte `race` (schlichte Optik), nach Nachtfriedhof freigeschaltet, ohne Albtraum, nicht in Endlos; Gegnertempo 1.25 (+25 % im Kartenmenü angezeigt).
- Blätterleiste für die Kartenreiter ab 7 Karten (Desktop 5, Handy 4 im Fenster).
- Tests auf "Karten mit Albtraum" eingegrenzt (vom Menschen freigegeben); offen: "Burg rechts am Ausgang" (Ausgang von race liegt links), Entscheidung Mensch.
- Nicht gemergt: Testserver, Mensch entscheidet.

## 2026-11-30 · B-267 + Blätterleisten-Tokens · Grand-Prix-Ring Asphaltweg
- Ergebnis: fertig, Branch agent/rennstrecke-weg, PR folgt; neue Karte, Mensch entscheidet Merge (Testserver)
- Tests: npm test 869 grün, e2e 151 grün; Screenshot 1280x800 geprüft
- Entscheidungen/Abweichungen: Tokens size-tabs-bar/-window/-new und 7 race-Farben; Bremsspuren enden laut Vorlage 32 Spiel-px vor der Ecke (Widerspruch zu ≥ 40), im Test ausgenommen; Start-/Ziellinie 0,5 px gekürzt; B-266 aus dem Backlog archiviert
- Offen: tokens.json nach Claude Design veröffentlichen (Freigabe fehlte); Burg steht am Ausgang auf dem Asphalt (B-268 Zielbogen)

## 2026-11-30 · B-268 + B-269 · Grand-Prix-Ring Rand-Deko und Animationen
- Ergebnis: fertig, Branch agent/rennstrecke-weg, PR #197 (mit B-267), Mensch entscheidet Merge
- Tests: npm test 874 grün, e2e 151 grün; Screenshots 1280x800 und 844x390
- Entscheidungen/Abweichungen: Burg auf race weg (Mensch); Test Rahmenwald für race > 5 (Mensch); untere Klippe nach links versetzt, treeChance 0,55; Ampel quer über der Startlinie (Platz der Fahne); Handy 8 Dreiergruppen Köpfe
- Offen: Haupttribüne/Fankurve/Hubschrauber teils hinter HUD; tokens.json nach Claude Design; Farben Rotor/Postenfahne/Rauch ohne eigenes Token

## 2026-11-30 · B-267–B-269 Nachtrag · Grand-Prix-Ring an Entwurf angeglichen
- Ergebnis: PR #197 ergänzt (Review APPROVE ohne Muss-Punkte, designer-Vergleich mit Entwurf)
- Tests: npm test 876 grün, e2e 151 grün
- Entscheidungen (Mensch): Tribüne/Ampel/Landeplatz in den linken Rand, keine Service-Straße, keine Randbäume und keine Klippe auf race (Tests painted dafür race ausgenommen), Mähmuster; Asphalt so dunkel wie der Kontrast-Test erlaubt
- Offen: Merge entscheidet der Mensch; Hubschrauber und Posten bei 1280 klein; tokens.json in Claude Design v16
### 2026-11-30 – Seitenzonen ohne Mindestzahl Bäume
- Test C-Abnahme 1 (tests/painted.test.js): Prüfung „mindestens 40 Bäume in den Seitenzonen“ entfernt, auf Wunsch des Menschen.
- Weiter geprüft: Zonenbäume außerhalb des Canvas, Rasterabstand <= 60 px, Bäume im Canvas bleiben.
- npm test grün (860).

### 2026-11-30 – Vignette komplett entfernt (agent/ohne-vignette)
- Entscheidung des Menschen: kein dunkler Rand mehr, auf keiner Karte und in keinem Modus.
- `render-painted.js`: Verläufe p-vig/p-vig-field, Maske p-ring, Filter p-soft und die Vignette-Rechtecke raus; `config.js`: fieldVignette/frameVignette, Paletten-`vignette`, `noVignette` und die tote NIGHT_STYLE-Vignette raus.
- Tests umgedreht (painted, nm-maps-k3): statt "normal mit Vignette" jetzt "keine Vignette"; npm test 866/866, e2e grün.

### 2026-12-04 · Alle normalen Karten von Anfang an offen
- `ALL_MAPS_OPEN` in config.js (true): jede normale Karte wählbar, Albtraum weiter erst nach 3 Sternen.
- Freischalt-Kette bleibt intern (Startkarte, „Weiter“ nach Sieg); Meldung „Neue Karte freigeschaltet“ und „Ein Sieg öffnet …“ entfallen.
- Tests: Unit neu (isMapOpen, mapCards/bookView/resultLines mit mapsOpen); 6 e2e auf Wunsch des Menschen aufs neue Verhalten umgeschrieben.

### 2026-12-04 · Ablauf neue Karte (Design)
- Ergebnis: designer.md, design/SKILL.md und bauvorlage-format.md um den Ablauf "Neue Karte" ergänzt (Branch agent/karten-design-ablauf)
- Inhalt: Weg zuerst im 20x14-Raster und freigegeben, Entwurf auf Raster-Screenshot, Positionen in Kacheln, Schriften an Weg-Abschnitte mit Test, Selbstprüfung gegen Runde 2, höchstens zwei Runden; Modell bleibt Sonnet
- Anlass: Grand-Prix-Ring (Entwurf passte nicht zum Raster, Kurvenschriften falsch, viele Runden)

## 04.12. Grand-Prix-Ring: Kurvenschrift SCHIKANE
- Schriften BOGEN, HAARNADEL, SERPENTINE entfernt (passten nicht zur Streckenform, alle Ecken 90°)
- Neu: SCHIKANE folgt per textPath der Rechts-Links-Kombination (12,8)/(12,10) (RACE_TRACK.curveLabels)
- Test Markierungen: 3 statt 5 Schriften; Kurvenschrift statt 40-px-Eckabstand auf Mittellinie und um beide Ecken geprüft

## 04.12. Grand-Prix-Ring: Boxengasse raus, Hubschrauber rechts
- Boxengasse (Straße, Schrift) und 6 Garagen entfernt (RACE_DECO.pit/garages, car(), pitDark)
- Landeplatz nach rechts in den Canvas-Rand (wo die Boxengasse war), kleiner; Rotor lag links außerhalb des Canvas und drehte nur als Stummel
- Test decor: Garagen/Boxengasse fehlen, Landeplatz und Rotor ganz im rechten Canvas-Rand

## 04.12. Grand-Prix-Ring: Rotlicht der Rennleitung blinkt wieder
- Rennleitung nach links (x 1220 -> 1186), Rotlicht und Mastfahne liegen jetzt im Canvas-Rand und bewegen sich
- Sockel 84 -> 76 breit, rechte Leitplanke beginnt unter dem Dach (y 130), damit sie den Turm nicht schneidet
- Test decor: Rotlicht und Mastfahne im rechten Canvas-Rand

## 04.12. designer: Auslaufzonen und Ideen Grand-Prix-Ring
- Entwurf in Claude Design „Grand-Prix-Ring: Auslaufzonen“: 3 Varianten (Kiesbett, Asphalt, Kiesrand), Handy, Ideen-Artboard
- Empfehlung Kiesbett an K1, K5, K6, K7; Vorschläge B-270 bis B-275 in docs/IDEEN.md

## 04.12. Bewegung auch in den Seitenzonen (alle Karten)
- Neue Ebene #backdrop-motion deckungsgleich über #backdrop, unter dem Canvas; main.js zeichnet je Frame dieselbe Bewegung (drawSideMotion), Abdunklung per source-atop wie der Hintergrund
- Vorher stand alles außerhalb des Canvas still (Grand-Prix: Publikum, linke Posten, Fan-Fahnen, Startampel); Handy-Kompakt unverändert (Ebene aus)
- Test render: drawSideMotion; npm test 882, e2e 151 grün

## 2026-12-04 · developer · B-270 Kiesbett-Auslaufzonen Grand-Prix-Ring
- Kiesbett an K1, K5, K6, K7 (RACE_TRACK.runoff, raceRunoffs in painted-race.js), unter Curbs, nur Optik, alles bleibt bebaubar.
- Tokens race-gravel, race-gravel-dot, race-gravel-light; Kontur 3 Entwurfs-px (Handy ≥ 2 Spiel-px).
- B-271 bis B-275 verworfen (Mensch). Test render: Abstand ≥ 18 px, Bebaubarkeit, Reifenstapel.

## 2026-12-04 · developer · Grand-Prix-Ring: Kiesbett nicht bebaubar, Bau-Meldung je Karte
- 17 Kies-Kacheln als MAPS.race.gravel gesperrt (Mittelpunkt im Umriss), Meldung "Im Kiesbett kann nicht gebaut werden".
- Hindernis-Text je Karte (obstacleReason): race Reifenstapel, graveyard Kapelle/Baum/Fels, sonst Standard.
- Bauplätze race 223 → 206; perfektes Spiel Welle 20 race weiter grün, test:balance grün.

## 2026-12-04 · orchestrator · Doku: GitHub Pages abgeschaltet
- Mensch hat pages.yml gelöscht und die GitHub-Pages-Seite unveröffentlicht; live nur noch Cloudflare Pages.
- README und docs/LERNEN.md auf Cloudflare Pages umgestellt.

## 2026-12-04 · orchestrator · Karten-Referenz nachgeholt
- 5 Commits von agent/sprites-fix kamen nach dem Merge von #195 und fehlten auf main: docs/design/karten-referenz/ (Stilregeln, 3 Bilder), Link in docs/design/README.md.
- designer.md: Referenz als Schritt 0 in den Ablauf "Neue Karte" eingefügt (Konflikt per Merge gelöst). Mensch hat die Änderung an .claude/ freigegeben.

## 2026-12-04 · orchestrator · Skill /grillme für größere Design-Ideen
- Neuer Skill .claude/skills/grillme: fragt den Menschen schrittweise aus, bis klar ist, was designt wird; Ergebnis als Brief in docs/design/briefs/ + IDEEN-Eintrag, setzt nichts um.
- CLAUDE.md und design-Skill: größere Ideen (Karte, Modus, Mechanik, Umbau) erst /grillme, dann /design oder Backlog. Mensch hat die Änderung an .claude/ angefragt.

## 2026-12-04 · orchestrator · Brief Grand-Prix-Albtraum (/grillme)
- Erster /grillme-Durchlauf: Albtraum für den Grand-Prix-Ring als Neon-Nachtrennen geklärt (gleicher Weg, Flutlicht-Lichtinseln, neue Nacht-Tribüne).
- Brief docs/design/briefs/grandprix-albtraum.md, Eintrag B-276 in IDEEN.md (vorschlag). Nächster Schritt: /design Zielbild.

## 2026-12-04 · designer · Zielbilder Grand-Prix-Albtraum (Runde 1)
- Zwei Varianten in der Fläche "Albtraum-Modus – Design": A Neon-Nachtrennen (nach Brief), B düster und frei (Wunsch des Menschen).
- Beide auf dem echten Weg aus MAPS.race; die Tag-Fläche Karte-GrandPrixRing zeigt einen veralteten Weg.
- Brief korrigiert: Kiesbetten bleiben nachts sichtbar. Offen: Wahl der Variante, Fragen der designer.

## 2026-12-04 · designer · Bauvorlage Grand-Prix-Albtraum, Backlog B-276 bis B-280
- Mensch wählt Variante A komplett plus nette Effekte (Flackermast, Neon-Rennwagen, Dunst, Randschein um Einheiten).
- Bauvorlage docs/design/elemente/Karte-GrandPrixRing-Albtraum.md (17 neue Tokens race-night-*, vor dem Bau ins Design-System); B-276 von IDEEN ins Backlog, Teile B-277 bis B-280 offen.
- Offen für den Menschen: HUD-Holz, Musik, Teständerungen für B-277 (game.test.js:4310, screens.test.js:772-775).

## 2026-12-04 · B-201–B-204 · Albtraum-Feinschliff (Weg-Kontrast, Vulkan-Risse, Glut vom Weg)
- Ergebnis: fertig, Branch agent/albtraum-optik-feinschliff
- Tests: npm test 887 grün (e2e in CI)
- Entscheidungen/Abweichungen: Luminanz-Kriterium als Abstand ≥ 0,25 (fork 0,243→0,292, twin 0,290→0,408); Vulkan-Risse 68→34; Wegrisse Zangenangriff nur noch dunkel, Optik-Test B-197 angepasst (Regel 2). Mensch 04.12.: B-206/B-209 gestrichen, B-270 archiviert (PR #207). Kein Review (nur Optik).

## 2026-12-04 · B-276–B-280 · Grand-Prix-Ring im Albtraum (Neon-Nachtrennen)
- Ergebnis: fertig, Branch agent/grandprix-optik, PR offen (neuer Modus: nur Testserver, Mensch entscheidet Live)
- Tests: npm test 897 grün, test:balance grün (race und twin als todo in GOLD_OPEN), e2e 152 nach Anpassung grün (screens/albtraum gezielt nachgeprüft)
- Entscheidungen: keine Balancing-Zahl geändert; Skript-Gold verliert W20 5 Leben, Mensch gewinnt Gold beim ersten Versuch („Map leicht, nur Runde 20 schwer“), nicht entschärfen. Mensch: Eisen-Holz, Musik Heavy Concept (Ring-Albtraum) + evil_awaits (Nachtfriedhof), CC0. e2e an 7 Albtraum-Karten angepasst (Freigabe Mensch). Review APPROVE; offen: Stilname „Geisterrennen“, Kies-Kontrast in Insel 2, Mast 4 ragt in Zeile 13, Halo ohne Drehteile.

## 2026-12-04 · B-281 · Ring-Albtraum: frühe Wellen fordernder
- Ergebnis: fertig, Branch agent/b281-ring-flitzer; neue Karten-Option nightmareEarlyHp (until, factor, types), Ring: Flitzer, Fledermaus, Irrlicht in Welle 1–18 ×1,2 Leben
- Tests: npm test 898 grün, test:balance 32 grün, neuer Test in game.test.js
- Entscheidungen: Mensch verwirft HP-Faktor für alle Gegner und Computer-Messtabelle („viel Aufwand, wenig Output“); Spieltest auf dem Testserver ist Maßstab, Sims nur Leitplanke. Goldlicht und Regen für den Ring-Normal-Look verworfen.

## 2026-12-04 · B-282 · Brief Bergwerk (orchestrator)
- Ergebnis: /grillme fertig, Brief docs/design/briefs/bergwerk.md, Eintrag B-282 in IDEEN.md, Branch agent/brief-bergwerk
- Tests: keine (nur Doku)
- Entscheidungen: Tunnel = unsichtbar und nicht treffbar, Effekte laufen weiter, auch Flieger, Bauen darüber erlaubt, Staub-Hinweis am Ausgang, mittlere Schwere, Albtraum später. Reihenfolge: erst grauer Weg, dann Design.

## 2026-12-04 · B-282 · Bergwerk: grauer Weg mit Tunnel-Mechanik
- Ergebnis: Branch agent/b282-bergwerk, nur Testserver (nicht gemergt); Karte mine (7. Karte, ohne Albtraum/Endlos), 2 Tunnel (einer kreuzt unter Zeile 7), Gegner im Tunnel unsichtbar und unberührbar, Staub-Hinweis 0,6 s vor Austritt
- Tests: npm test 911 grün; test:balance 31 grün, 1 rot („höchstens 2 Karten mit vollen Leben“: mine 3. Karte), nicht angefasst; e2e screens grün
- Entscheidungen: Mensch: kein Tester/Reviewer, kaum Balancing, Spieltest ist Maßstab; roter Balancing-Test entscheidet der Mensch

## 2026-12-05 · B-282 · Bergwerk fertig gemalt (Variante 2 „Canyon“)
- Ergebnis: fertig, Branch agent/b282-bergwerk, PR #220; Berg mit 57 nicht bebaubaren Kacheln (190 Bauplätze), Gleisweg, Zwergengesicht-Tore mit glühenden Augen als Austritts-Hinweis, Gong im Rand statt Fahne, Zwergensiedlung, Canyonterrassen bis zum Bildrand, wenig Deko
- Tests: npm test 921 grün; test:balance „Stufe 3 nicht übermächtig“ rot (mine 3. Karte mit vollen Leben); Optik-Zähltests (Kristalle, Tupfen, Staub→Augen, Bauplätze) und mine-Ausnahmen (57 Hindernisse, keine Fahne, Stollen gesperrt) vom Menschen freigegeben
- Entscheidungen: Mensch nach Spieltests: Gegner 0,8 Leben/0,8 Tempo (0,65 zu leicht), Rand-Berge verworfen, Canyonterrassen; tester durfte nur modifiers messen; designer soll künftig den Außenrand für breite Fenster mitentwerfen

## 2026-12-04 · Referenz Wiese normal (orchestrator)
- Ergebnis: wiese.jpg (Wiese normal, Screenshot im Spiel 1280x800) als viertes Referenzbild in docs/design/karten-referenz/; STILREGELN, README und designer.md auf vier Bilder
- Tests: keine (nur Doku und Bild)
- Entscheidungen: Mensch will die normale Wiese als Maßstab für gute Karten
- Nachtrag: grandprix-albtraum.jpg (Ring im Albtraum, Screenshot im Spiel) ersetzt zweifronten-albtraum.jpg; Wunsch des Menschen

### 2026-12-05 – Grand-Prix-Musik (agent/grandprix-musik)
- Ring normal: eigener Titel „As fast as you can“ (Centurion_of_war, CC0), statt Wiesen-Musik; gain 1 (RMS 0,124).
- Ring Albtraum: „Pure Raceway“ (MintoDog, CC0) ersetzt „Heavy Concept A Bass Master“; gain 0,5 (RMS 0,252).
- Nachweis in `assets/sounds/LIZENZ.md`; npm test grün (921).
- Nachtrag: Albtraum-Ring doch „Hyper Ultra-Racing“ (cynicmusic, CC0) statt Pure Raceway; 14-MB-WAV als m4a 0,8 MB, gain 0,33 (RMS 0,385).

### 2026-12-05 – Grand-Prix-Musik lauter (agent/grandprix-musik-lauter)
- Mensch: Musik auf beiden Ring-Karten etwas zu leise; gain +3 dB: normal 1 -> 1,4, Albtraum 0,33 -> 0,46.
- npm test grün.

### 2026-12-05 – Bergwerk-Musik (agent/bergwerk-musik)
- Bergwerk: eigener Titel „Medieval: King's Feast“ (RandomMind, CC0) statt Wiesen-Musik; gain 0,67 (RMS 0,187).
- Asset-Grenze 15 MB damit fast voll (rund 38 KB frei).
- Nachtrag: Mensch fand sie zu leise, gain 0,67 -> 1 (+3,5 dB).

## 2026-12-05 · B-283 Bergwerk-Effekte (orchestrator, developer)
- Ergebnis: Zwerge wippen, Hammer/Hacke schwingen, Lore und Seilbahn-Kübel fahren (neue Bewegungsart slide), Wächter-Augen flackern; Ausgangstore puffen Staub und Helmlampe flackert bei Warnung; Eingangstor im 6-s-Takt mit Pausen
- Tests: npm test grün (925); Optik-Zähltest Tunnel-Ausgang 1 → 8 Kreise (Staub + Lampe absichtlich); neue Render- und Painted-Tests
- Entscheidungen: Mensch will Tor-Effekte wie im designer-Entwurf und Eingang im Takt statt dauerhaft; Hauer auf x 885 (Hacke ragte ins Feld)

### 2026-12-05 – Asset-Grenze 20 MB (agent/asset-grenze-20mb)
- Mensch hebt die Gesamtgrenze für assets (Effekte und Musik) von 15 auf 20 MB an; 3-MB-Grenze je Musikdatei bleibt.
- Nur `tests/sound.test.js` geändert; npm test grün.

## 2026-12-05 · Stufe-3-Test Grenze 3 (orchestrator)
- Ergebnis: Test „Stufe 3 nicht übermächtig“ erlaubt höchstens 3 statt 2 Karten mit vollen Leben (seit Bergwerk 3)
- Tests: npm run test:balance grün (32)
- Entscheidungen: Mensch 05.12. nach Spieltest: Stufe 3 nicht übermächtig, Bergwerk ist schwer

## 2026-12-05 · Brief Bücher-Übersicht (orchestrator)
- Ergebnis: /grillme zum Startmenü mit Kapitel-Büchern, Brief `docs/design/briefs/buecher-uebersicht.md`, Idee B-284 (vorschlag)
- Tests: keine (nur Doku)
- Entscheidungen: Mensch 05.12.: Kapitel 3/3/2 nach Fortschritt, alle offen, Modus im Buch, erst /design

## 2026-12-05 · Brief Bücher-Übersicht: Kapitel geändert (orchestrator)
- Ergebnis: Kapitel 1 Wiese, Eiswelt, Vulkan; Kapitel 2 Nachtfriedhof, Zwei Fronten, Zangenangriff; Kapitel 3 Grand-Prix-Ring, Bergwerk
- Tests: keine (nur Doku)
- Entscheidungen: Mensch 05.12.

## 2026-12-05 · Bergwerk heißt Zwergenmine (orchestrator)
- Ergebnis: Kartenname in src/config.js geändert (id `mine` bleibt, Spielstände unberührt), Brief nachgezogen
- Tests: npm test grün (925), e2e screens grün (17)
- Entscheidungen: Mensch 05.12.: Name „Zwergenmine“

## 2026-12-05 · designer · Bücher-Übersicht Zielbild (B-284)
- Zwei Entwürfe in Claude Design: A nach Brief (Bücher liegend), B frei (Regal mit Lesezeichen im Fächer). Mensch wählt B.
- Kapiteltitel festgelegt: Aufbruch, Umzingelt (statt „Dunkle Wege“), Wunderwerke.
- Bauvorlage `docs/design/elemente/Start-Buecherregal.md`; offen: neue Leder-Tokens, Ersatz der B-253-e2e-Tests (Mensch), 4 Bücher auf 667x375.

## 2026-12-05 · orchestrator · B-284 freigegeben
- Zielbild B (Regal, Buch offen mit Modus-Register, Albtraum-Regal mit Stimmung) vom Menschen freigegeben.
- B-284 von IDEEN nach BACKLOG (offen), Brief auf freigegeben.
- Vor dem Bau: neue Tokens ins Design-System.

## 2026-12-05 · B-284 · Startmenü als Bücherregal (Regal, Buch offen, Albtraum)
- Ergebnis: fertig, Branch agent/buecher-uebersicht, PR offen (Mensch entscheidet geänderte Screen-Tests, B-266 skip)
- Tests: npm test 932 grün, e2e 163 grün / 4 skip (B-266)
- Vorab 15 Tokens ins Design-System, Claude Design abgeglichen (war 78 Tokens hinter main). Teile A–C nacheinander beim selben developer.
- Review REQUEST_CHANGES (Zwergenmine fehlte im Albtraum-Buch), tester bestätigte mit Test; eine Nachbesserung, danach grün. Offen: Hochformat-Layout, 568x320.

### 2026-12-05 – Menümusik Normal-Ansicht = Wiese (agent/menue-musik-wiese)
- Startbildschirm in der Normal-Ansicht spielt jetzt den Wiesen-Titel statt des Titels der zuletzt gespielten Karte (z. B. Eiswelt).
- Neu: `SOUND.music.menu = 'meadow'`, `pickMusicUrl(..., menu 'normal')`; Albtraum-Menü unverändert.
- Test in `tests/sound.test.js`; Unit + e2e grün.

### 2026-12-05 – Normal-Menü: Musik immer (agent/menue-musik-immer)
- `musicLevel`: Startbildschirm in der Normal-Ansicht (menu 'normal') spielt wie das Albtraum-Menü immer mit voller Lautstärke, auch nach Sieg/Niederlage und in der Pause.
- Ton aus und Musik-Schieber wirken weiter. Test in `tests/sound.test.js`; Unit + e2e grün.

- 05.12. Albtraum-Musik: Nachtfriedhof eigener Titel „Casket“ (Tozan, CC0), gain 2,55 (RMS 0,049).
- Bergwerk hat noch keinen Albtraum (noNightmare); Battle Theme A wartet in ~/Downloads/sounds/. Eis bleibt ohne Albtraum-Titel.
- npm test grün; Testserver zum Anhören.

## 2026-12-05 – Titel „Project TowerDefence“ (agent/titel-projekt)
- Startbildschirm Normal: Kopfzeile „Wähle deine Karte“ → „Project TowerDefence“ (index.html, screens.js, Text-Test angepasst).
- 740x360: Titelschild 20 px / Rand 12 px, damit der längere Titel den Umschalter nicht berührt.
- Tests: npm test 935 grün, e2e 164 grün.

### 2026-12-05 – Home-Knopf führt zum Regal
- Home im HUD öffnet jetzt das Regal im Modus der gespielten Karte (Normal oder Albtraum) statt des Buchs; Spielende „Karten“ bleibt beim Buch.
- `show(canClose, { atShelf })` in screens.js; e2e menue-knopf angepasst (Buch nach Home über das Regal), neuer Albtraum-Fall in albtraum.test.
- Tests: npm test, test:e2e grün (165).
- Nachtrag: „Zurück zum Regal“ im Buch ist jetzt der runde Home-Knopf (Symbol wie im HUD, 48/44 px); im Albtraum Dach cremefarben. e2e 165 grün.
- Nachtrag: Home-Knopf im HUD im Albtraum-Spiel violett (night-card), Dach cremefarben wie im Buch.

## 2026-12-05 – Buch aufschlagen (Ton + Animation), agent/buch-oeffnen
- Regal-Buch klappt beim Klick (auch Lesezeichen, Enter) auf, andere Bücher treten zurück, offenes Buch zoomt ein (380 ms, `SCREENS.bookOpenMs`); bei reduzierter Bewegung sofort.
- Synth-Klang `SOUND.menu.bookOpen` / `bookOpenNm` (Albtraum tiefer, mit Knarzen), keine neuen Dateien.
- Tests: Unit (sound) + e2e (screens), alle grün.

### 2026-12-05 · Wording Albtraum-Look
- Kosmetik "Nacht-Look" heißt sichtbar jetzt "Albtraum-Look" (Aussehen-Menü, Vorschau, Belohnung, Siegtext).
- Nur UI-Text in config.js/screens.js, Text-Tests angepasst; Unit + e2e grün.

### 2026-12-05 · Stilname der Albtraum-Optik ausgeblendet
- Name des Albtraum-Stils (z. B. „Verfluchter Wald“) nirgends mehr sichtbar: HUD-Plakette (nur „Albtraum“ + Abzeichen, Titel mittig), Buch-Vorschau ohne Stil-Schild, Aussehen-Menü („Frei“, Vorschau ohne Stil).
- nmStyleOf und .map-style/.nmp-style entfernt; NM_STYLE_NAME bleibt als Daten. Text-Tests angepasst (screens, e2e albtraum).
- Tests: npm test 935, test:e2e 165 grün.

## 2026-12-05 · B-285 · Normal-Regal: warme Deko (Lampe, Sanduhr, Messing, Lichtstrahl, Staub)
- Ergebnis: fertig, Branch agent/regal-normal-deko, PR folgt; designer-Zielbild „Normal-Regal hübscher“ (A + freie B), Mensch wählte A + Lichtstrahl/Staub
- Tests: npm test 937 grün, e2e screens 32 grün
- Entscheidungen/Abweichungen: neues Token lamp-glow (= nm-warm-light); Lampenschein eigener Keyframe lamp-pulse; Staub (α .7, 2–4 px) darf vor Deckeln schweben
- Offen: Mensch schaut auf dem Testserver; Token lamp-glow noch nach Claude Design abgleichen

## 2026-12-05 · B-286 · Eiswelt: offenes Wasser endet nicht mehr abrupt
- Ergebnis: fertig, Branch agent/eis-fluss-ende; WATER_SHAPE läuft rechts (nach Bogen waagerecht) und unten 4000 Entwurfs-px weiter, Verlauf in festen Koordinaten, Sperrzonen für Randbäume entlang der Verlängerung
- Tests: npm test 939 grün (neuer Test B-286 in render.test.js), e2e 169 grün
- Offen: Mensch schaut im breiten Fenster

### 2026-12-05 – Normal-Regal: Pflanze statt Lampe, dezenter Sonnenstrahl (agent/regal-sonnenstrahl)
- Lampe + Schein raus, Topfpflanze in Lücke 1; Sonnenstrahl wie Mondstrahl (hinter Büchern), Staub D 4 / Q 2 / K 2, blass.
- Optik-Zähltests angepasst (Lampe→Pflanze, Strahl 0→1, Staub 10/6/4→4/2/2, Staub im Strahl statt Lampenschein).
- npm test grün, e2e screens grün.

## 2026-12-05 · Menü · Buch aufschlagen mit echter Aufnahme
- Ergebnis: fertig, Branch agent/buch-sound; book-open.m4a (Kenney RPG Audio, CC0: bookOpen + bookFlip2 gemischt, 0,47 s), neue Gruppe SOUND.menuSamples, Albtraum mit rate 0,78; Synthese bleibt Ersatz
- Tests: npm test 940 grün (neuer Test in sound.test.js), Mensch hat im Testserver angehört und freigegeben
- Offen: nichts

## 2026-12-05 · orchestrator · Brief Bergwerk im Albtraum
- Ergebnis: /grillme fertig, Brief docs/design/briefs/bergwerk-albtraum.md, Idee B-287 (vorschlag)
- Entscheidungen Mensch: verlassene Mine, leicht gruselig, Geister-Zwerge, zwei Varianten
- Offen: /design Zielbild (läuft), Musik, Balancing später

## 2026-12-05 · designer · Bauvorlage Bergwerk im Albtraum (B-287)
- Variante A „Mondnacht, Kristallschein“, Dunkelheit Dämmerung (keine Abdunkel-Fläche), Bauvorlage `docs/design/elemente/Karte-Bergwerk-Albtraum.md` inkl. Außenrand.
- 58 neue Tokens `nm-mine-*` im Design-System, TOKENS.md/tokens.css neu erzeugt, tokens.json nach Claude Design.
- Backlog: B-287a (Palette, S), B-287b (Licht und Grusel im Rand, M), B-287c (Geister-Zwerge und Stollen-Augen, M).
- Offen: `noNightmare`-Tests beim Bergwerk sind Spiel-Logik, Mensch entscheidet.

## 2026-12-05 · Tests · Randwald-Pflicht entfernt
- Ergebnis: Prüfung "Rahmenwald vorhanden" (mehr als 30 Randbäume je Karte) aus tests/painted.test.js entfernt, Wunsch des Menschen: künftige Karten ohne Wald
- Tests: npm test 940 grün; Prüfungen "nichts auf Bauplätzen" bleiben
- Offen: nichts

## 2026-12-05 · Tests · Klippen-Pflicht entfernt
- Ergebnis: Prüfung "mindestens eine Klippe je Karte" aus tests/painted.test.js entfernt, Wunsch des Menschen (wie Randwald, PR #250)
- Tests: npm test 940 grün; Klippen dürfen weiter nicht ins Feld ragen
- Offen: nichts

## 2026-12-05 · Tests · Burg-Pflicht entfernt
- Ergebnis: Prüfung "genau eine Burg je Ausgang" aus tests/painted.test.js entfernt, Wunsch des Menschen (wie Randwald #250, Klippe #251); Lage vorhandener Burgen wird weiter geprüft
- Tests: npm test 940 grün
- Offen: nichts

## 2026-12-05 · Tests · Burg-Lage robust
- Ergebnis: Lageprüfung der Burgen in tests/painted.test.js prüft jetzt jede vorhandene Burg gegen die Ausgänge (eigener Ausgang je Burg, höchstens eine je Ausgang) statt Burg i an Weg i; weniger Burgen als Ausgänge brechen nicht mehr ab
- Tests: npm test 940 grün
- Offen: nichts

## 2026-12-05 · Tests · Karten-Pflichten gelockert
- Ergebnis: übersprungener e2e-Test Blätterleiste (B-266, entfällt seit B-284) gelöscht; Tupfen-Mindestzahl weg; Fahnen freiwillig (jede vorhandene an eigenem Eingang); Wasser auf allen Karten erlaubt (genau aus MAPS.water, nie auf dem Weg); Friedhof-Teile an Moorweg statt Karte geknüpft
- Tests: npm test 940 grün, e2e in der CI
- Offen: nichts

## 2026-12-05 · B-287a–c · Zwergenmine im Albtraum (orchestrator, developer, tester, reviewer)
- Ergebnis: Branch agent/bergwerk-albtraum, PR offen, nur Testserver; Nachtpalette, Lichtinseln, Grusel im Rand, Geister-Zwerge, Stollen-Augen, Außenrand nach Bauvorlage
- Tests: npm test 951, e2e 169, test:balance 32 + neu balance-albtraum-mine (Perfekt Welle 20 ohne Lebensverlust, Kanonen-Mix verliert W19)
- Entscheidungen: Mensch gab Anpassung der noNightmare-Tests frei, Weg nm-mine-carved-b (Gegner-Kontur), Lichttest mit m-light, Probe-Formen-Test ohne mine + Ersatztest (b); Geist links a 90 für 2 Geister bei 1920

## 2026-12-05 · B-288 · Brief Pirateninseln (grillme)
- Ergebnis: fertig, Branch agent/brief-piraten, nur Doku (Brief `docs/design/briefs/piraten.md`, IDEEN B-288 vorschlag)
- Tests: keine (nur Doku)
- Entscheidungen/Abweichungen: Rolle orchestrator. Mensch: Bauen nur auf Inseln (~35–45 %), Weg über Inseln und Brücken, Hai und Strudel automatisch und klein, mittel-schwer nach dem Vulkan, Albtraum später; zwei Zielbilder (gemalt bzw. ganz Pergament)
- Offen: Optik A/B und Zahl der Wege entscheidet der Mensch nach `/design`

## 2026-12-05 · Regel · Bauvorlage: Bauten gemalt statt Maßtabelle
- Ergebnis: fertig, Branch agent/bauvorlage-gemalt, nur `.claude/skills/design/bauvorlage-format.md` (Mensch hat PR freigegeben)
- Tests: keine (nur Doku)
- Entscheidungen/Abweichungen: Rolle orchestrator. Anlass: Rennleitung Grand-Prix-Ring lineal-eckig; Bauten/Deko künftig als gemalte SVG-Form, "einfach einbauen" vereinfacht nie die Zeichnung
- Offen: Rennleitung-Entwurf (gemalt) beim designer, Einbau mit Wegfall der Leitplanken rechts/unten

## 2026-12-05 · Optik · Grand-Prix-Ring: Rennleitung neu (Variante A), Leitplanken rechts/unten weg
- Ergebnis: fertig, Branch agent/rennleitung-a, Bauvorlage `Karte-Rennstrecke-Rennleitung.md`, gemalter Kanzelturm Mitte x 1177 (Tag + Albtraum), rails[2]/[3] entfernt, Streckenposten [1160, 410], neue race-Tokens
- Tests: npm test 953/953, e2e 169/169, 2 neue in decor.test.js
- Entscheidungen/Abweichungen: Rolle orchestrator + designer + developer. Mensch wählte A, Mitte 1177 und Posten ok; Mensch gab Bau, PR und Merge frei
- Offen: Albtraum ohne Mastfahne (war schon vorher so)

## 2026-12-05 · B-288 · Pirateninseln: Stil-Konzepte A (Comic) und B (Pergament)
- Ergebnis: fertig, Branch agent/design-piraten; Fläche „Pirateninseln – Stil-Konzepte“ https://claude.ai/artifact/JRRgTSYmiD38h5U3i884Tq (freie Exploration, kein finaler Kartenentwurf); Brief um Comic-Stil für A ergänzt
- Tests: keine (nur Doku)
- Entscheidungen/Abweichungen: Rolle designer (Sonnet). Empfehlung A, mit Küsten-Ringen und Kompass-Kartusche aus B im Rand; B schwächer lesbar (Bauplatz Insel/Meer auf dem Handy, dunkle Figuren auf Tinte), Zierschriften bräuchten Schriftdateien
- Offen: Mensch wählt A/B; Weg-Vorschlag (1 Weg, 3 Inseln, ~41 % Baufläche) ist eher kurz, danach grauer Weg im Raster (Ablauf „Neue Karte“)

## 2026-12-05 · Optik · Grand-Prix-Ring Albtraum: Karo-Fahne am Rennleitungsmast
- Ergebnis: fertig, Branch agent/rennleitung-fahne-nacht, Nacht-Bewegung um die Karo-Fahne (wie Tag) ergänzt
- Tests: npm test 953/953, e2e 169/169; Optik-Zähltest B-280 angepasst (23/14 -> 24/15 Teile, Reihenfolge mit flutter nach beacon), weil die Fahne absichtlich dazukommt
- Entscheidungen/Abweichungen: Rolle orchestrator. Mensch wollte die Fahne nachts
- Offen: nichts

## 05.12. – Kapitel 3 „Wundersam“ (agent/kapitel3-wundersam)
- Kapitel 3 umbenannt: „Wunderwerke“ → „Wundersam“ (config, Bauvorlage, Brief, Tokens, screens-Test).
- Cover-Emblem: Spitzhacke ersetzt durch Funkelstern (`sparkle`, gold-btn-b).
- npm test und test:e2e grün.
### 2026-12-05 · orchestrator · Regel: Szene als SVG-Export
- Neue Regel vom Menschen: designer exportiert statische Karten-Optik als svg-figure-taugliche SVG-Datei, developer codet nur Animation/Spielabhängiges.
- Geändert: design/SKILL.md (7a), agents/designer.md (Neue Karte, Punkt 5), bauvorlage-format.md (Formen/SVG).
- Erster Einsatz: Pirateninseln (B-289).

## 2026-12-05 – Seiten ohne Abdunklung (orchestrator)
- Mensch: dunkle Seitenzonen bei breiten Fenstern weg, auf allen Karten. `PAINTED_STYLE.sideZone.darken` 0.35 → 0 (Code bleibt, kehrt bei 0 früh zurück).
- Tests: npm test 953 grün, e2e 169 grün.
## 2026-12-05 · B-289 · Pirateninseln: grauer Weg (nur Testserver)
- Ergebnis: Branch agent/b289-piraten-weg, nicht gemergt; Karte pirates nach Vulkan, 3 Inseln, Bauen nur auf Inseln (124/234 = 53 %), Weg 48 Kacheln mit 2 Schleifen, Brücken (0,3) (7–8,10) (13,7), Hai (8,11) und Strudel (13,5) nur als Position
- Tests: npm test 955 grün; e2e 166 grün, 3 rot (Regal Kapitel 3 bei Handy-Größen, Name zu lang); test:balance 32 grün, 2 rot (perfektes Spiel pirates 4/10, Stufe 3 nicht übermächtig)
- Entscheidungen: Rollen orchestrator, developer. Layout nach designer-Vorschlag mit mehr Baufläche; Balancing erst ganz am Ende (Mensch), nichts getunt; bestehende Tests nur bei Kartenzahl/Reihenfolge nachgezogen
- Offen: Mensch spielt auf dem Testserver; Regal-Lösung (Design); ob die 2 Balancing-Tests bis zum Balancing rot bleiben oder übersprungen werden

## 2026-12-05 – B-289 Pirateninseln (orchestrator, designer, developer)
- Neue Karte `pirates` in Kapitel 3: grauer Weg, dann gemalte Comic-Optik als fertige SVG-Szene (Hai, Strudel, Kringel animiert), Menü-Vorschau aus der Szene.
- Hai frisst zufällig (Ø 20 s) einen Gegner auf der Brücke komplett, Gold wie Abschuss, Biss-Figur und -Ton; Strudel nur Optik.
- Schwierigkeit nach Spieltest des Menschen: Gegner +10 % Leben, 3 Palmen-Hindernisse mehr; pirates in 2 Balancing-Tests vorerst ausgenommen.
- Regal-e2e auf Wunsch des Menschen: unter 1280 px bis 3 Zeilen, kein Abschneiden-Check.

## 2026-12-05 – Kapitel-Freischaltung in Normal (orchestrator)
- Wunsch des Menschen: Kapitel 1 offen, jedes weitere Kapitel erst, wenn jede Karte im vorigen Kapitel mind. 1 Stern hat; im offenen Kapitel alle Karten frei. `ALL_MAPS_OPEN` auf false.
- progress.js: Freischaltung nach `MAP_BOOKS` statt Karten-Kette, `PLAY_ORDER` für Startkarte und „Weiter“; Meldung „Neues Kapitel freigeschaltet“.
- Gesperrte Lesezeichen im Regal wie im Albtraum (Schloss + „gesperrt“); Buch nennt fehlende Karten und springt zur ersten ohne Stern.
- Tests zur alten Kette (progress, screens, e2e) auf die neue Regel umgestellt, Test fürs Schloss am Lesezeichen neu.

## 2026-12-05 – Kapitel-Hinweis im Regal (orchestrator)
- Feedback des Menschen: „gesperrt“ auf hellem Lesezeichen unlesbar, Spieler weiß nicht, wann das nächste Kapitel öffnet.
- Schloss-Text in Normal jetzt `--paper-text` (dunkel auf Papier); gesperrtes Buch zeigt statt 0/9 „Öffnet mit 1 Stern auf jeder Karte in Kapitel N (x / 3)“, auch im aria-label.
- Geprüft per Screenshot bei 1280, 844 und 667; neuer Unit-Test für Buch-Schloss.

## 2026-12-05 – Schloss-Bügel auf Papier (orchestrator)
- Feedback des Menschen: Schloss am Lesezeichen nur gelbes Rechteck, Bügel (`--lock-shackle` hellgrau) auf Papier unsichtbar.
- In Normal auf Lesezeichen und Buchzeilen Bügel jetzt `--paper-text`; Albtraum unverändert. Per Screenshot geprüft.

## 2026-12-05 – Entwurf gesperrte Kapitel (designer)
- Feedback des Menschen: Text am Schloss ist redundant, Kapitel-Bedingung soll visuell sein, auch mit mehr Kapiteln.
- Claude Design: 3 Varianten (A Schloss + Sternplätze, B Riemen mit Schlössern, C Mini-Lesezeichen), Handy 667 und Regal mit 5 Kapiteln.
- Empfehlung A mit Hinweis-Punkt; Vorschläge B-289 und B-290 in IDEEN.md. Kein Code geändert.

## 2026-12-05 – B-289 gesperrte Kapitel als Symbol (orchestrator)
- Mensch wählt Variante A ohne Sternplätze: Buch zeigt Schloss + „Kapitel N-1“, Lesezeichen nur Schloss, Hinweis-Punkt auf Karten ohne Stern.
- screens.js/style.css; Tests angepasst (Lesezeichen ohne Text, Buch-Text) und neuer Test für den Hinweis-Punkt. 973 Unit, 169 e2e grün; Screenshots 1280/844/667 geprüft.

### 2026-12-05 – Pirateninseln-Musik (agent/piraten-musik)
- Eigener Titel „Treasure Hunter“ (CC0, OpenGameArt, vom Menschen geladen) als `music-pirates.m4a`, statt Wiesen-Titel.
- RMS 0,235; gain erst 0,7, nach Spieltest +3 dB auf 1 (Mensch: lauter). Lizenz-Nachweis in `assets/sounds/LIZENZ.md`.
- Unit-Tests grün; reine Asset-/Config-Änderung, kein Review nötig.

### 2026-12-05 – Brief Pirateninseln-Albtraum (agent/brief-piraten-albtraum)
- orchestrator: /grillme, Brief `docs/design/briefs/piraten-albtraum.md`, Eintrag B-291 in IDEEN.md.
- Zwei Konzepte ohne Grusel: Seeschlacht im Abendrot, Eisige Nordsee; eines gewinnt, nur Optik, Hai mit neuem Look.
- Nur Doku; nächster Schritt /design mit zwei Zielbildern.

## 2026-12-05 · B-291 Pirateninseln Albtraum „Eisige Nordsee“ · orchestrator/designer/developer
- designer: Zielbilder A Seeschlacht / B Nordsee (Claude Design), Mensch wählt B; SVG-Export, Bauvorlage `Karte-Pirateninseln-Albtraum.md`.
- developer: Szene `pirates-nightmare-scene.js`, Orca statt Hai, Polarlicht/Schnee, Reichweite dunkel gestrichelt auf Schnee, `noNightmare` raus; Palmeninselchen unter dem Schiff auf Wunsch entfernt.
- Tests: npm test 979 grün, e2e 169 grün, Balancing 34 grün (Fortschritts-Zähltests Abzeichen/Gold/Kapitel wie bei B-287a angepasst). 22 neue Token, nach Claude Design veröffentlicht.
- Nur Testserver, Live entscheidet der Mensch. Offen: warmes Turmlicht auf Schnee, Albtraum-Musik, Stilname.

## 2026-12-06 · B-292 bis B-297 · Neue Karten schneller bauen (orchestrator)
- Ergebnis: sechs Backlog-Einträge in drei Spuren, Branch agent/karten-schneller, nur Doku
- Tests: keine (nur Doku)
- Entscheidungen: Mensch gab alle 6 Punkte frei (inkl. Testumbau und `.claude/`-Skills); Grundlage Auswertung des Ledgers (Test-Kopplung, Regal, doppelte Design-Runden)
- Offen: Umsetzung, eine Sitzung je Eintrag, Start B-292 (developer)

## 2026-12-06 · B-292 · Karten-Tests entkoppelt (Flags statt Einzelkarten-Annahmen)
- Ergebnis: fertig, Branch agent/b292-karten-flags, PR folgt
- Tests: npm test 982 grün (vorher 981), test:balance 34 grün + 2 todo wie vorher, e2e 169 grün; Test-Kopie einer Karte in MAPS brach keinen Test
- Entscheidungen/Abweichungen: neue Flags balanceSkip/balanceLike (config.js); Reihenfolge-Prüfungen filtern auf LEGACY_MAPS (Reihenfolge der alten bleibt geprüft); Bauplatz-Zahl neuer Karten nur "> 0"; keine Prüfung gelöscht

## B-294 Inventur (06.12., designer)
- Ergebnis: `docs/design/prop-inventur.md` (Teile-Tabelle, 10 Empfehlungen, Bibliotheksform, Vergleichsszene Wiese); kein Code geändert
- Tests: keine (nur Doku)
- Mensch hat die 10 Teile freigegeben (06.12.). Offen: Bau (Symbole, Tokens, Wiese umstellen, README-Regel); B-294 bleibt offen

## 2026-12-06 · B-295 · Ein Entwurf für Normal und Albtraum (developer)
- Ergebnis: Ablauf "Neue Karte" in designer.md, design/SKILL.md, bauvorlage-format.md: ein Set, Albtraum als Delta, Varianten nur als Skizze, Albtraum-Brief im ersten /grillme
- Tests: keine (nur Doku)
- Entscheidungen: bestehende Regeln (SVG-Export, Referenz Schritt 0, gemalt, Rand) unverändert


## 2026-12-06 · B-294 Eis-Gruppe (orchestrator)
- Ergebnis: Wunsch des Menschen, Teile der Pirateninseln-Albtraum-Szene für künftige Eis-Karten wiederverwendbar zu machen, in B-294 und Inventur ergänzt; nur Doku
- Tests: keine (nur Doku)


## 2026-12-06 · B-293 Regal und Buch wachsen mit der Kartenliste (developer)
- Ergebnis: Regal legt sich für 1 bis 12 Karten je Kapitel und beliebig viele Kapitel aus: Fächer bleibt in seiner Spalte und im Fenster (Handy-Fächer benachbarter Bücher überdeckten sich leicht), ab MAP_BOOK_MAX/Platz zeigt das letzte Lesezeichen "+N Karten" und öffnet das Buch; lange Namen werden per fitText eingepasst (Schrift, Umbruch, zuletzt "…" mit title); Buchliste scrollt, Titel und Goldknopf passen sich an
- Tests: neu tests/e2e/regal-waechst.test.mjs (3 Größen x 7 Kartenzahlen, Regal und Buch, lange Namen) und 3 Unit-Tests in tests/screens.test.js; e2e/screens.test.mjs: Namens-Clip-Check jetzt auch unter 1280 px (verschärft, nichts gelockert)
- Entscheidungen: Optik Normal/Albtraum bei 3 Karten unverändert bis auf ~4 px engere Handy-Fächer; "+N"-Lesezeichen und Mindestschriften (SHELF.fitMin) neu, Design-System ggf. nachziehen
## 2026-12-06 · B-294 Prop-Bibliothek Bau (developer)
- Ergebnis: src/props.js (17 Teile: 12 Normal-Teile inkl. neu Palme/Busch/Farn/Laterne/Zaun/Kristall/Welle, Eis-Gruppe), Farbsätze PROP_PALETTES (config.js), docs/design/system/props/ (SVG + README), Tokens prop.<teil>.tag/.nacht, Abgleich-Regel, Bauvorlage-Zeile "Props:"; Wiese und alle Karten bauen PINE/ROUND/BARE/ROCK/Brücke aus props.js
- Tests: tests/props.test.js (11 neu); npm test 993 grün, e2e 169 grün; SVG aller 9 Karten in Normal und Albtraum vor/nach Umbau byte-identisch
- Offen: Pirateninseln-Szenen bewusst nicht umgebaut; Albtraum-Kopien in nm-maps noch nicht auf props.js umgestellt
## 2026-12-06 · B-297 Wellen-Vorlage (developer)
- Ergebnis: sim.js: similarMap, waveTemplate (Tempo nach Weglänge skaliert), waveReport/formatWaveReport (Verlust je Wellenabschnitt gegen Zielkurve), perfectRun liefert perWave; Nutzung als Kommentar in sim.js (B-296 noch nicht gemergt)
- Tests: game.test.js (Vorlage), balance-wellenvorlage.test.js (Beispiel fork); npm test und test:balance grün
- Offen: keine bestehenden Balancing-Zahlen geändert
## 2026-12-06 · B-296 Checkliste "Neue Karte" und Rand-Kontaktbogen (developer)
- Ergebnis: fertig, Branch agent/b296-checkliste; Abschnitt "Neue Karte" im Pipeline-Skill, Skript tools/kontaktbogen.mjs (Playwright, Testseite, 4 Größen, Normal und Albtraum, HTML-Bogen), Ordner kontaktbogen/ in .gitignore
- Tests: npm test grün, neuer Test tests/kontaktbogen.test.js (Argumente, Dateinamen, Bogen); Skript mit pirates ausprobiert
- Entscheidungen/Abweichungen: npm-Skript "kontaktbogen" in package.json (keine Abhängigkeit); Test-Panel der Testseite ist auf den Bildern sichtbar




## 2026-12-06 · orchestrator · Brief Küstenwacht
- Ergebnis: /grillme zur Karte „Küstenwacht“ (Hafenstadt, Boote, nur Fernkampf im Wasser); Brief docs/design/briefs/kuestenwacht.md, Idee B-298 in IDEEN.md.
- Tests: nicht nötig (nur Doku).
- Entscheidungen: normale Gegner auf Booten, nur Scharfschütze plus Fähigkeiten im Wasser, zwei Stege und zwei Tore, mittel-schwer, Tag-Optik, nur Testserver.

## 2026-12-06 · orchestrator + developer · B-298 Küstenwacht Teil A (grauer Weg)
- Ergebnis: Karte `coast` (Meer, zwei Stege, zwei Tore), Wasserregel (nur Reichweite ab 5 trifft Boote, Meteor/Kälte nicht), zufällige Landungen mit Seed; Platzhalter-Optik. enemySpeed 0,55 ungeprüft, nicht balanciert.
- Tests: npm test grün (1009), e2e grün (191). Tests angepasst für 4 Karten in Kapitel 3 (Regal-Tests, B-096 6->7), Mensch hat das freigegeben. Zwei Regal-Klicktests nutzen jetzt dispatchEvent statt echtem Klick (zu prüfen).
- Offen: Stadtfläche unten rechts im Layout prüfen, Spieltest und Balancing durch den Menschen, Teil B (Optik, Musik, Regal).

## 2026-12-06 · orchestrator · Design-Prozess nach Küstenwacht überarbeitet
- Auswertung: blind weitergereichte Renderings, falscher Auftrag (Tag statt Abendrot), 5 statt 2 Mauer-Runden, Lücken nur im Zoom sichtbar.
- designer.md: Wiederverwenden vor Neuzeichnen, Claude-Design-Flächen selbst lesen, selbst rendern mit Zoom-Ausschnitten, Maße nach Umbau prüfen. design-Skill: Auftrag genau, Ergebnis selbst ansehen (Entscheidung des Menschen).

## 2026-12-06 · orchestrator · Küstenwacht: Kanone trifft Boote
- Entscheidung des Menschen: Kanone darf Boote im Wasser beschießen. Statt Reichweiten-Schwelle (WATER_TARGET_MIN_RANGE entfällt) gilt jetzt das Turm-Flag hitsWater (Kanone, Scharfschütze).
- game.js targetable(state, tower), Test in coast.test.js angepasst (Entscheidung des Menschen), Brief nachgezogen; npm test grün (1010).

## 2026-12-06 · orchestrator · Küstenwacht: nur die Kanone trifft Boote
- Entscheidung des Menschen: Boote im Wasser nimmt nur die Kanone (hitsWater), der Scharfschütze nicht mehr. Test und Brief angepasst; npm test grün.

## 2026-12-06 · orchestrator · Küstenwacht: Hinweis im Spiel
- Hinweis "nur die Kanone trifft Boote": Zusatzzeile an der Kanone im Bauring (Beschreibung und Tooltip) und Meldung beim Kartenstart (MAPS.coast.towerHint/startHint, main.js applyMapHints).
- Test in coast.test.js, npm test grün (1011), im Browser (Testserver) geprüft, keine Konsolenfehler.

## 2026-12-06 · developer · Küstenwacht Teil B: Optik (B-298)
- Szene aus dem Designer-Export (coast-scene.js, GRADIENTS coast-sea), painted-coast.js: ca. 170 Figuren pro Frame (COAST_MOTION), Gegnerboote mit Kielwasser unter Wassergegnern (COAST_BOAT, Ausblenden am Steg), Fontäne und Ring bei Kanonentreffer im Wasser; grauer Platzhalter nur noch Rückfall beim Laden.
- Optik-Zähltest angepasst: render.test.js "Albtraum-Lichtinsel (alle Karten)" nahm jede Karte mit Szene als Schnee-Karte, jetzt nur pirates (die Küstenwacht hat Szene, aber keinen Schnee). Neue Tests in painted.test.js (7). svg-figure: negativer Ellipsenradius wird übersprungen (Torplatz-Ellipse ry -0,2 im Export).
- npm test grün (1018), test:e2e grün (191), Screenshots 1280/1920/2560/844 geprüft, keine Konsolenfehler.

## 2026-12-06 · developer · Küstenwacht: bereinigter Export übernommen
- coast-scene.js neu erzeugt (tools/gen-coast-scene.mjs, liest docs/design/export/kuestenwacht/): 1521 Szene-Elemente, 162 Platzierungen, Fregatte links (80,58). Test "Bootsroute frei" prüft wieder 42 px für bob/drift/leap ohne Ausnahme (Möwen, Stegfahnen, Schaum sind nicht in den geprüften Klassen); Zähltest 1522 -> 1521 (Optik).
- npm test grün (1018), e2e grün, Screenshots 1280/1920 geprüft.
- Kartentext der Küstenwacht (screens.js desc/facts, Kommentar config.js) auf "nur die Kanone" geändert (Entscheidung des Menschen); kein Test prüfte den alten Text.

## 2026-12-06 · orchestrator · Küstenwacht: Kanone +20 % Schaden auf Boote
- Entscheidung des Menschen: Kanonentreffer (auch Splash) auf Gegner im Wasser machen 20 % mehr Schaden (BOAT_CANNON_BONUS in config.js, game.js damage()). Hinweistexte (Bauring, Startmeldung, Regal) nennen es.
- Neuer Test in coast.test.js (Wasser/Land = 1,2); npm test grün (1019). Balancing nicht neu gemessen; Mensch hat die Karte als schwer, aber gut bewertet, dieser Bonus macht sie etwas leichter.

## 2026-12-06 · orchestrator · Küstenwacht: Tokens ins Design-System (Repo-Kopie)
- 22 neue Farb-Tokens (map-dusk-*, coast-*) in docs/design/system/tokens.json, TOKENS.md und tokens.css per scripts/design-tokens.mjs neu geschrieben (664 Farben); npm test grün. Abgleich der Claude-Design-Kopie steht noch aus.

## 2026-12-06 · orchestrator · Design-System: Claude-Design-Kopie nicht mehr nachziehen
- Entscheidung des Menschen: die Kopie in Claude Design wird nicht mehr aktualisiert (kein Effizienzgewinn, nur für ihn). design-Skill Schritt 7 und docs/design/system/README.md angepasst; maßgeblich ist die Repo-Kopie.

## 2026-12-06 · orchestrator · Küstenwacht: aus "Perfektes Spiel" ausgenommen
- CI balance (2) rot: perfectRun verlor auf coast in Welle 3 (Sim-Strategie kennt Küste nicht, nur Kanonen treffen Boote). Entscheidung des Menschen (Weg 2): MAPS.coast.balanceSkip = ['perfect'], wie bei pirates. Mensch hat die Karte mit 3 Sternen ohne Fähigkeiten gespielt; Skript für die Küste ist ein späteres Thema.
- npm test 1019 und test:balance 35 grün.

## 2026-12-06 · orchestrator · Küstenwacht (B-298) live: Abschluss
- PR #284 gemergt (Entscheidung des Menschen): Karte mit gemalter Abendrot-Optik, Gegnerbooten, nur Kanone trifft Boote (+20 % Schaden), Hinweise im Spiel, Tokens map-dusk-*/coast-* im Repo. PR #285 geschlossen (Export und Bauvorlage sind in #284; IDEEN B-299 bis B-301 aus der verworfenen Variante B nicht übernommen).
- Lehren aus dem Design-Prozess (zu viele Runden, Renderings nicht selbst angesehen, falscher Auftrag): design-Skill und designer.md überarbeitet. Offen: eigene Musik, Albtraum (eigener Brief), Sim-Skript für die Küste (coast per balanceSkip aus 'perfect' ausgenommen).
## 2026-12-06 · developer · Küstenwacht: Wellenanzeige statt Wellenfahnen
- flagTiles [] und Schiffsglocke am Galgen im oberen Rand (theme.painted.gong, gongColors; drawGong nimmt pal.gongColors ?? pal.mine, Bergwerk unverändert, gongFlag in painted-mine.js); Szene und Figuren neu aus dem Export (tools/gen-coast-scene.mjs): 1540 Elemente, 159 Platzierungen, Klasse swing (Glocke -7 bis 7 Grad, 2,4 s), Laterne glut-5.
- Optik-Zähltests angepasst: Szene 1521 -> 1540, Figuren 72 -> 74; Test "Fahne an eigenem Eingang" lässt für die Küstenwacht-Glocke die Spalte nahe dem Eingang weg. Neue Tests: Box/Handy-Box im Rand, Scheibe, keine Fahnen-Kachel, swing. npm test grün (1021), e2e grün.
## 2026-12-06 · orchestrator · Küstenwache: eigene Musik und Umbenennung
- Musik: „Pirate Adventure“ (Eldritch Grim, CC0, vom Menschen bestätigt) als music-coast.m4a, gain 1 (RMS 0,21), Nachweis in LIZENZ.md; Platzhalter music-pirates entfällt.
- Name der Karte „Küstenwacht“ -> „Küstenwache“ (Anzeige, Kommentare, Testnamen, Docs); ID coast und Dateinamen unverändert.
- npm test (1021) und test:e2e (191) grün. Offen: Lautstärke im Spieltest prüfen.

## 2026-12-06 · orchestrator · Design-Index
- Ergebnis: `docs/design/INDEX.md` als Einstieg für designer/Orchestrator (Props, Küstenwacht-Export, Referenz, Design-System, Briefs, alle Bauvorlagen mit Einzeiler); Befund: Küstenwacht nutzt `props.js` nicht, Pirateninseln-Szenen und nm-maps noch eingebrannt
- Tests: nicht nötig (nur Doku)
- Offen: Mensch ändert designer.md (Index als Pflicht-Einstieg, "ID oder neu" im Bericht)

## 2026-12-06 · orchestrator · Agenten-Update
- Ergebnis: designer.md von 16 auf 12 KB, "Neue Karte" und "Freie Exploration" nach `.claude/skills/design/neue-karte.md` (nur auf Auftrag gelesen); Entwurf als Design-Artefakt, Repo ist Quelle (Claude Design schließt 14.12.); Bericht-Limit 30 Zeilen; developer/tester/reviewer/ideator um Props, Karten-Flags, Optik-Tests, e2e-Zuständigkeit, Endlos-Sperre, Balancing-Leitplanke ergänzt
- Tests: nicht nötig (nur Doku/Regeln)
- Offen: Mensch prüft und merged (Änderungen an .claude/); gemeinsamer Design-System-Absatz der vier Agenten nicht zusammengelegt

## 2026-12-06 · orchestrator · Orchestrator-Regeln
- Ergebnis: CLAUDE.md-Abschnitt "Arbeitsweise des Orchestrators" (erst prüfen, Zahlen mit Quelle, Rückfragen, Design-Index); Pipeline-Skill: Checkliste Neue Karte ausgelagert (`neue-karte.md`), Token-Abschnitt gekürzt, Messzeile (Tool-Aufrufe je Agent aus audit.jsonl); Memory aufgeräumt (3 neu, 5 aktualisiert)
- Tests: nicht nötig (nur Regeln/Doku)
- Offen: Hooks (Ledger-Prüfung vor Commit) kann nur der Mensch einrichten (geschützt)

## 2026-12-06 · orchestrator · Geschmack-Dokument (Entwurf)
- Ergebnis: `docs/design/GESCHMACK.md` aus Memory, Briefs und Stilregeln (Maßstab, harte Regeln, Wiederverwenden, Albtraum-Leitlinien, Entscheidungsrahmen, 8 offene Fragen); verweist auf STILREGELN.md und STIL.md statt zu duplizieren
- Tests: nicht nötig (nur Doku)
- Offen: Mensch beantwortet die 8 Fragen; danach Skill `/entwurf` und Probelauf Küstenwache-Albtraum

## 2026-12-06 · orchestrator · Skill /entwurf, Geschmack aktualisiert
- Ergebnis: Antworten des Menschen in GESCHMACK.md (Albtraum = schwerere Version, Look frei, Hindernisse erlaubt, 3 Versionen, Token-Budget, Maßstab-Karten); neuer Skill `.claude/skills/entwurf/SKILL.md` (Brief-Protokoll statt Grillme, 3 Skizzen, Auswahl mit Begründung, Ausarbeitung, Bericht mit Token-Zeile)
- Tests: nicht nötig (nur Doku/Regeln)
- Offen: Probelauf Küstenwache-Albtraum; Art-Director-Prüfer danach

## 2026-12-06 · orchestrator · /entwurf: Mensch wählt die Variante
- Ergebnis: Standard = Mensch wählt aus 3 Skizzen (Empfehlung des Orchestrators); nur bei "komplette Entwicklung übernehmen" wählt der Orchestrator selbst; in SKILL.md und GESCHMACK.md angepasst
- Tests: nicht nötig (nur Regeln)

## 2026-12-06 · orchestrator · Entwurf ohne designer-Skizzen
- Ergebnis: /entwurf nutzt Textkarten (5-6) und Farbvorschau per Skript statt designer-Skizzen (Kosten); neues Werkzeug `tools/farbvorschau.mjs` (Umfärben per Preset, Verlaufs-defs aus svg-figure.js, Playwright-Render), Beispiel-Presets Küstenwache, `farbvorschau/` in .gitignore, Index und Geschmack angepasst
- Tests: neu tests/farbvorschau.test.js (5 Tests), npm test 1026 grün; Vorschau auf Küstenwache-Szene angesehen (Sturm-Nacht, Meer korrekt)
- Offen: Vorschau ist nur Farbstimmung (Hue/Sättigung/Helligkeit, grob); Probelauf Küstenwache-Albtraum nach Merge von #290

## 2026-12-06 · /entwurf Küstenwache-Albtraum (Konzeptphase)
Brief-Protokoll mit 6 Textkarten und Empfehlung (Sturm-Nacht) in `docs/design/briefs/kuestenwache-albtraum.md`; Farbvorschau für drei Richtungen per Skript. Kein designer-Lauf (0 Tokens dafür). Mensch wählt die Richtung; Verlauf `coast-sea` wird vom Preset nicht umgefärbt (Grenze).

## 2026-12-06 · /entwurf Küstenwache-Albtraum: Sturm-Nacht und Geisterflotte ausgearbeitet
Zwei designer-Läufe (freie Exploration, je 1 Runde): Bauvorlagen und Exporte unter `elemente/Karte-Kuestenwacht-Albtraum.md` und `-Geisterflotte.md`, `export/kuestenwacht-albtraum/` und `-geisterflotte/`. Je 3 bzw. 4 gemalte Hindernisse (nicht in `config.js`, Entscheidung Mensch). Beide Szenen lassen das Land hell (Tag-Wirkung); Regen/Blitz nur als Werte. Verbrauch: designer 42 bzw. 25 Tool-Aufrufe, 8 bzw. 2 Renderings.

Nachtrag: Beide Albtraum-Entwürfe als Design-Artefakt (https://claude.ai/artifact/5h4tFvMUuTtHzXz3uxYWbQ), Land/Weg/Dächer nachts abgedunkelt (Runde 2), Exporte angepasst. Regel in designer.md/entwurf: Karten-Entwürfe immer als Artefakt.
- B-299 (developer, Küstenwache-Albtraum Geisterflotte): Szene `coast-nm` + Figuren/Positionen (`src/scenes/coast-ghost-scene.js`), Boote/Einschlag im Geister-Look, `drift2`/`atem` in COAST_MOTION, `nm-maps/coast.js`, `nightmareObstacles` (vier Hindernisse, game.js nur im Albtraum), noNightmare entfällt.
  Zähltests (BADGE_MAX 27 -> 30, "9 -> 10 Karten", k3 max 9 -> 12) in progress/screens/render/e2e nachgezogen; `npm test` 1031 grün. test:balance: coast-Albtraum-Sims (Kanonen-Mix, Gold) rot, weil Sim keine Boote kennt; balanceSkip-Eintrag steht aus (Mensch).

## 2026-12-06 · B-299 Küstenwache Albtraum: Tempo und Sim
- Ergebnis: Albtraum-Tempo `nightmareSpeed` 1,27 (ca. 0,70 statt 0,55, Mensch); Sim-Strategie für Boote (sim.js: perfektes Spiel besteht jetzt); Gold-Test `coast` als todo in GOLD_OPEN (Sim verliert 5 Leben, Mensch schafft 0 Verlust, alle 3 Abzeichen)
- Tests: npm test 1032, test:balance 36 grün + 3 todo, e2e 191 grün (Zähltest 9 auf 12 Abzeichen)
- Offen: Mensch entscheidet über Live; Albtraum-Musik (`file: null`); Elite-Werte der Küste ungeprüft

## Geheimer Code: alle Karten frei (06.12., agent/unlock-hintertuer)
- Neu `src/secret.js` (Tastenfolge „makeitso“ tippen auf dem Startbildschirm oder 5× schnell auf den Titel tippen), Schalter in localStorage `td-secret-v1`, gleiche Eingabe schaltet zurück, danach Neuladen.
- Wirkt wie `ALL_MAPS_OPEN` (nur Normal-Karten); Albtraum, Endlos, Belohnungen bleiben verdient. Werte in `SECRET` (config.js).
- Tests: `tests/secret.test.js`; `npm test` grün (1037). e2e grün (191).

## Geheimer Code öffnet auch Albtraum (06.12., agent/unlock-albtraum)
- Rückmeldung: Code öffnete Küstenwache-Albtraum nicht. `setNightmareOpenAll` in progress.js (vom Code-Schalter gesetzt), Fortschritt bleibt unverändert; Test in `tests/secret.test.js`. `npm test` und e2e grün.

## Weihnachtsdorf: Brief und Backlog (07.12., agent/weihnachten-brief)
- Brief `docs/design/briefs/weihnachtsdorf.md`; Backlog B-300 bis B-304 (Skin-Baukasten, Schalter mit Zeitfenster, grauer Weg, Look und Skin-Satz, Sound). Nur Doku, keine Tests nötig.

## B-300 Skin-Baukasten (07.12., agent/skin-baukasten)
- Neu `src/skins.js` + `src/skins/` (Sätze als Daten, Testsatz mit Platzhalter-Aufsätzen), `ENEMY_ANCHORS` in config.js (auch `typ@variante`, z. B. `beetle@0`), Aufsätze über `extra` in `figures.js`, Skin in Figur- und Sprite-Schlüsseln, `svg-figure.js` liest `<g transform="translate scale">`. Aufruf zum Ansehen: `/?test&skin=test`. Keine Spielwerte berührt.
- Reviewer fand: `drawElements` mutierte `el.xf` ohne try/finally (behoben), schwache Tests (verschärft); Bild zeigte schwebende Käfer-Mütze in Stufe 0 (Varianten-Anker). Echte Skins kommen vom designer (B-303).
- `npm test` 1052 grün, e2e 191 grün. Kein test:balance (nur Optik).

## 07.12. B-301 Skin-Schalter und Zeitfenster
- Knopf „Skins“ im Startmenü (alle Karten), Wahl im localStorage (`td-skin-v1`); Zeitfenster je Satz in `SKIN_WINDOWS` (config.js, Datum injizierbar, Jahreswechsel ok); außerhalb verborgen; Code „hohoho“ öffnet alle Sätze unabhängig vom Datum, nochmal schließt.
- Neu: `src/skin-switch.js` (reine Logik), `tests/skin-switch.test.js`, e2e `skin-schalter.test.mjs` (Desktop und 844 x 390). Keine Spielwerte berührt. `npm test` grün (1058 + neue), e2e grün.
- Offen: Satz „weihnacht“ hat noch keine Datei (B-303b); Standard ohne Wahl = aus.

## 2026-12-07 · B-302 · Weihnachtsdorf: grauer Weg
- Ergebnis: fertig (wartet auf Freigabe), Branch agent/weihnachtsdorf. Zwei Eingänge links, zwei Ausgänge rechts, Wege kreuzen sich einmal am Marktplatz [9,6] (extraPaths, keine neue Logik); 216 Bauplätze, 4 Hindernisse.
- Tests: npm test 1061 grün; kein Balancing, kein e2e (grauer Weg).
- Entscheidungen/Abweichungen: Karte als fünftes Feld in Buch k3 (MAP_BOOK_MAX 5), weil ein Buch k4 neun Regal-Tests brechen würde; Musik Platzhalter music-ice; Wege je 31/32 Kacheln (Test B-103: mind. 7 Wegpunkte). Kein Reviewer (nur Kartendaten).
- Offen: Freigabe des Wegs; Buch k4 vs. k3 (Regal-Tests); echte Verzweigung wäre neue Logik in game.js.

## 2026-12-07 · B-302b · Weihnachtsdorf: Designer-Auftrag
- Ergebnis: fertig (wartet auf Palette-Freigabe), Branch agent/weihnachtsdorf, PR #299. `docs/design/briefs/weihnachtsdorf-auftrag.md` mit allen 10 Pflichtpunkten, Karten UND Skins an den Gegnern (Vorschau-Blatt ohne/mit Skin).
- Tests: nur Doku, kein Testlauf nötig.
- Entscheidungen/Abweichungen: Weg `#a8927a` einzige neue Farbe; Hindernisformen und Baum-Ort vom developer vorgeschlagen; Zeichenflächen der Skins aus Ankern geschätzt.
- Offen: Palette, Versionsnamen, Hindernis-Zuordnung, Aufsatzliste (Mensch).

## 2026-12-08 · B-303b · Weihnachtsdorf V4 "Tannennacht" einbauen
- Ergebnis: fertig (Branch agent/weihnachtsdorf, PR #299 offen, nicht gemergt). Szene `src/scenes/xmas-scene.js`, Bewegung `src/painted-weihnacht.js` (`XMAS_MOTION`), große Hindernisse (Tannenbaum, Lebkuchenhaus, Karussell, Lagerfeuer, 34 Kacheln, 192 Bauplätze), Musik `music-xmas.m4a` (gain 1,4).
- Tests: `npm test` grün (1065), `test:balance` grün, e2e grün bis auf `buttons.test.mjs` B-096 (gesperrte Karten 8 statt 7, schon seit B-302); neuer e2e `xmas.test.mjs`.
- Entscheidungen/Abweichungen: 56 Nebel-Ellipsen mit `cx="NaN"` im Export entfernt, Nebel im Code (seitliche Bänder weiter außen); CSS-Zeiten der Bewegung nicht im Export, nach COAST_MOTION gesetzt; Skin-Satz nicht eingehängt (Test skin-switch würde kippen).
- Offen: Welle 20 verloren (Welle 11 bei enemySpeed 1,0; 0,7 gewinnt goldSearch, 0,6 perfectRun), LIZENZ-Quelle der Musik, Skin-Satz, B-096-Zahl (Mensch).

## Weihnachtsdorf: Tempo, Skins, Tests (08.12., agent/weihnachtsdorf, orchestrator)
- Mensch: Gegner-Tempo 0,7 (`MAPS.xmas.modifiers.enemySpeed`), Tests anpassen erlaubt, Musik CC0. Skin-Satz `weihnacht` eingehängt (`src/skins/`), im Fenster 01.12.–06.01. ohne Code sichtbar.
- Tests: B-096 gesperrte Karten 7 auf 8; skin-switch (Satz verfügbar); e2e Skin-Schalter mit festem Datum, Durchschalten über zwei Sätze, neuer Fenster-Test. Lizenzzeile: CC0, Link nur Hauptseite.
## Design-Prozess: Richtung vor dem Zeichnen (08.12., agent/design-richtung, orchestrator)
- Lehre Weihnachtsdorf: 4 Runden/6 Versionen, designer 356 Tool-Aufrufe (07.–08.12., audit.jsonl), Richtung (Nacht, Mut, Pfad) kam erst nach den Entwürfen.
- grillme: Pflichtblock "Richtung" (Stimmungsbild aus Vorhandenem, Tageszeit, Mut, Weg als Bild, fest/offen); Brief-Abschnitt "Richtung".
- designer: feste Richtung = eine fertige Version, offen = zwei; neue-karte.md angeglichen. GESCHMACK Abschnitt 10 (Lehren für alle Karten), vor dritter Runde gezielt fragen.

## Design-Regeln bereinigt (08.12., agent/design-regeln, orchestrator)
- Unabhängiger Check fand 7 Widersprüche nach #300; Runden/Versionen jetzt nur in GESCHMACK §6, alle anderen verweisen. §10 wird §9.
- designer.md: Prüf-Modus nach .claude/skills/design/pruefen.md ausgelagert (style.css/index.html nur dort), Startsperre ohne "Richtung", 14.12.-Satz gestrichen (Claude Design bleibt), Index nur als Vorschlag, designer veröffentlicht selbst.
- Eine Quelle: Szene-SVG + -motion.json, die Fläche in Claude Design bindet sie ein (Weihnachtsdorf: NaN-Nebel, fehlende Animationswerte). parseFigure + grep NaN Pflicht.

### B-305 Skin-Zeile im Menü Aussehen (08.12., developer)
- Zeile „Gegner-Skins“ in `screens.js` (skinRowView), Logik in `skin-switch.js` (Freischalten nur im Fenster, dauerhaft in `progress.skins`), Daten in `SKIN_UNLOCKS`.
- Entfernt: Startknopf `.skin-open` samt CSS, Geheimcode „hohoho“ (`SKIN_SWITCH.keys/codeKey`, Code-Test).
- Tests: skin-switch, progress, screens, e2e skin-schalter; `npm test` 1060 grün, e2e 194 grün.

## Lizenz Wintery Loop: Link (08.12., agent/lizenz-wintery, orchestrator)
- Link zur OpenGameArt-Seite von "wintery loop" in `assets/sounds/LIZENZ.md` eingetragen (vom Menschen). Seite per Abruf nicht lesbar (403), Autor Emma_MA und CC0 laut Screenshot der Seite (Mensch 08.12.). Nur Doku.

## Weihnachtsdorf: Quellen V3/V4 ins Repo (08.12., agent/weihnachtsdorf-quellen, orchestrator)
- Vor dem Löschen des Worktrees: Quellen (quelle-3, quelle-4), Szene-SVG, Lichter- und verdeckt-JSON von V3/V4 und die Bauvorlage `vorlagen/Karten-Weihnachtsdorf-Tannennacht.md` eingecheckt. Vorschau-PNGs (6,6 MB) nicht, per Skript neu erzeugbar. Nur Doku/Entwürfe, nichts live.

## 2026-12-08 B-306 Weihnachts-Start-Promo + Event-Buch (Branch agent/xmas-promo, nicht gemergt)
- Variante A (Lichterband, Wandschild/Siegel, Kartenhinweis); Weihnachtsdorf immer mit Weihnachts-Skin (MAP_SKINS); Event-Musik nur im Startmenü; neues Event-Buch „Weihnachten" (immer offen, ausserhalb Kapitelkette, schmaler als die 3 Kapitelbücher).
- npm test grün (1081). e2e nach Löschen nicht neu gelaufen; 7 e2e-Tests mit Freigabe des Menschen gelöscht (Event-Fenster bis 06.01.), Mensch prüft nach Weihnachten. Offen: Schild/Siegel bei 845–1279 px, Titelcheck bei 667.
- fx-Timing-Test flaky unter Last (einzeln grün).

## 2026-12-11 · Zwei Fronten entfernt (Mensch: "zwei fronten kann man löschen", orchestrator)
- Ergebnis: Karte `twin` samt Albtraum-Szene (`nm-maps/twin.js`), Karteninfo, Musik `music-twin`, Gold-Bedingung und Holz-/Stilzuordnung entfernt; Kapitel 2 „Umzingelt“ hat nur noch Nachtfriedhof und Zangenangriff. Alte Spielstände laden weiter (unbekannte Karte wird beim Laden verworfen).
- Tests: Karten-spezifische Tests (Weggeometrie Zwei Fronten, Albtraum-Teile `twin`) gelöscht, übrige auf `fork`/`volcano`/`graveyard` oder Testkarten (`newEnemyScale`, Fahne unter dem Weg) umgestellt; Zähler 10 auf 9 Albtraum-Karten (Abzeichen 27). `npm test` 1080, `test:balance` 34, e2e (vier Zahlen angepasst) grün.
- Entscheidungen/Abweichungen: Albtraum-Menütitel bleibt (`music-nightmare-twin`), jetzt als `SOUND.music.nightmare.menuTrack` statt über die Karte; Balancing-Skript `GOLD_STRATEGY.twin` und Tests Endlos (abgeschaltet) nicht angefasst.

## 2026-12-11 · Brief Zangenangriff-Erntefest (grillme, orchestrator)
- Ergebnis: Brief `docs/design/briefs/zangenangriff-erntefest.md`, Idee B-307 in `docs/IDEEN.md`; Theme-Pflicht für neue Karten festgehalten.
- Entscheidungen: Erntefest mitten im Angriff, goldener Nachmittag, zwei Varianten (A logik-gleich, B mutig mit freien Hindernissen), Albtraum später mitmalen.
- Grenzen: nur Doku, kein Code, kein designer-Aufruf.

## 2026-12-11 · Entwurf Zangenangriff-Albtraum "Fest verwüstet" (entwurf, orchestrator)
- Ergebnis: Brief-Protokoll `docs/design/briefs/zangenangriff-erntefest-albtraum.md` mit 6 Textkarten, Farbvorschau-Presets `docs/design/farbvorschau-zangenangriff-b.json` (3 Bilder im Scratchpad), Empfehlung Mondnacht.
- Offen: Richtungswahl durch den Menschen, danach 1 designer-Ausarbeitung, Bauvorlage und Index-Einträge.
- Grenzen: nur Doku, kein Code, kein designer-Aufruf (0 Agent-Läufe).
- Nachtrag Ausarbeitung: Richtung 1 (Mondnacht mit Kürbislaternen) gewählt; 1 designer-Lauf (Sonnet, 93 Tool-Aufrufe laut Meldung, Bericht nannte ca. 70, 290 k Tokens, 14 min), Szene `zangenangriff-b-albtraum-scene.svg` (489 KB, 3874 Elemente), Bauvorlage `Karte-Zangenangriff-Erntefest-Albtraum.md`, Index 2e, IDEEN B-307 ergänzt.
- Offen: Einbau erst nach Normal-B-Logikfreigabe; Szene nur 11 KB unter 500-KB-Limit.
- Runde 2 (selbst, ohne designer): Weg abgedunkelt (lib-b.mjs pathF u. a.), Szene neu erzeugt (488,7 KB). Vorschau-PNGs in vorschau-b-albtraum/ und die Fläche im Artefakt zeigen noch den hellen Weg.

## 2026-12-11 · Regel · Designer immer zwei Varianten
- Ergebnis: fertig, Branch agent/regel-zwei-designer
- Tests: keine (nur Regeln/Doku)
- Entscheidungen/Abweichungen: Mensch-Wunsch: immer 2 Varianten, V1 nach Brief/grillme, V2 von zweitem designer komplett frei und mutig. Quelle GESCHMACK §6; grillme, design-Skill, designer.md, designer-paket.md nachgezogen. /entwurf (3 eigene Varianten) unverändert.
- Korrektur Mensch (gleicher Tag): Standard doch nur Variante 1; Orchestrator fragt vor dem designer-Auftrag, ob zusätzlich Variante 2 (zweiter designer, frei) gewünscht ist.
- Ergänzung Mensch: Variante 1 schon mutig und kreativ (freie Variante war oft besser), Hindernisse/große Elemente im Feld erlaubt (GESCHMACK §2 gelockert, Welle-20-perfekt bleibt).

## 2026-12-11 · Brief Wiese neu (grillme, orchestrator)
- Ergebnis: Brief `docs/design/briefs/wiese-neu.md`, Idee B-308 in `docs/IDEEN.md`.
- Entscheidungen: Frühlingsmorgen, Stimmungsbild heutige Wiese, Story frei (designer), Weg und Wasser gleich, Hindernisse frei, eine Variante, Albtraum später.
- Tests: keine (nur Doku).

## 2026-12-11 · Wiese neu V1 (designer, orchestrator)
- Ergebnis: Szene, Bewegung, 12 Figuren, Generator unter `docs/design/export/wiese/`, Bauvorlage `elemente/Karte-Wiese-Neu.md`, Index 2f. Story "Aufbruch in Lindenbach". 17 Hindernis-Kacheln (vorher 2), 211 Bauplätze (vorher 225).
- Entscheidungen: eine Runde, eine Variante (designer Sonnet, 81 Tool-Aufrufe, ca. 300 k Tokens, 16 min). Einbau und Hindernis-Logik offen, Mensch entscheidet nach Spieltest.
- Tests: keine (nur Doku/Export).
## 2026-12-11 Zangenangriff Erntefest (Variante B) in Normal und Albtraum (Branch agent/brief-zangenangriff-erntefest)
- Umgesetzt: Szenen `src/scenes/fork-scene.js` und `fork-nightmare-scene.js` (aus den Exportdateien erzeugt), Bewegung `src/painted-fork.js` (Klassen der Küstenwache), `MAPS.fork`: 56 Hindernisse (13 Gruppen), 167 Bauplätze, `scene: 'fork'`; Albtraum "Fest verwüstet" ersetzt die verbrannte Steppe (`nm-maps/fork.js` nur noch Rückfall-Palette).
- Tests: neu `tests/fork-erntefest.test.js`, e2e `tests/e2e/fork-erntefest.test.mjs` (grün), `test:balance` grün; angepasst: B-103, canBuild-Fork, Bau-Meldung, Bauplatzzahl 219 -> 167, B-261 (fork aus Tageseffekten/Teilchenzahl). Gelöscht mit Freigabe des Menschen (11.12.): 3 Tests zur alten Steppe (decor B-204, nm-maps-k1 B-197 Wegrisse, nm-maps-k2 B-194 Marken).

## 2026-12-11 · Wiese-Albtraum neu "Der Fluch von Lindenbach" (designer, Branch agent/brief-wiese-albtraum-neu)
- Ergebnis: Delta auf Wiese neu V1 unter `docs/design/export/wiese-albtraum/` (Szene 572 KB, Bewegung, 15 Figuren, Generator), Bauvorlage `elemente/Karte-Wiese-Albtraum-Neu.md`, Brief `briefs/wiese-albtraum-neu.md`, Index 2g, Fläche: Board "Albtraum" in der Wiese-neu-Fläche. 17 Hindernis-Kacheln verfallen/verflucht an derselben Stelle, 211 Bauplätze, Weg unverändert.
- Entscheidungen: eine Variante, eine Runde plus eine Rand-Nachbesserung; alter Albtraum (Spukbäume, Augen, Pilze) und Effekte aus 2c/2e wiederverwendet; Einbau und Balancing offen (Mensch).
- Tests: keine (nur Doku/Export).

## Wiese neu "Aufbruch in Lindenbach" + Albtraum "Der Fluch von Lindenbach" eingebaut (Branch agent/wiese-neu-einbau, 11.12.)
- Szenen src/scenes/meadow-scene.js und meadow-nightmare-scene.js (aus Export wiese/ und wiese-albtraum/), Bewegung src/painted-meadow.js (neue Klassen swing, summ, blatt, blink in MEADOW_MOTION, Handy-Auswahl compact), 17 Hindernisse als obstacleGroups, 211 Bauplätze; nm-maps/meadow.js nur noch Rückfall-Palette.
- Doppelzeichnen: Karten mit theme.painted.scene werden über rasterizeScene gezeichnet, render-painted.js (Fluss/See/Brücke/Burg) läuft für Wiese nicht mehr; alte Rand-Deko-Tests (B-195) angepasst, neue Tests tests/meadow-lindenbach.test.js.
- Offen: B-103 (Hindernisse nie neben Tor/Ziel) rot, da Torturm [19,10] und Wachhaus [19,12] das Ziel [19,11] flankieren; Mensch entscheidet.

## Brief Eiswelt neu (Branch agent/brief-eiswelt-neu, 11.12.)
- Rolle orchestrator: /grillme zur Eiswelt; Brief `docs/design/briefs/eiswelt-neu.md`, Idee B-309 in IDEEN.md (vorschlag).
- Entscheidungen: Optik neu bei gleichem Weg, Normal + Albtraum, Stimmung Eisige Nordsee, kalter Tag, mutig, nur V1.
- Nächster Schritt: /design nach Brief, nur Testserver.

## Eiswelt neu: Design Normal + Albtraum (Branch agent/design-eiswelt-neu, 11.12.)
- Rolle designer: V1 "Eishafen Frostmark" und Albtraum "Die Ewige Nacht von Frostmark", Szene-SVG, Motion, Figuren, Bauvorlagen, Index 2h/2i; Fläche https://claude.ai/artifact/2bbaxss4U98PBuFCGfh3eZ.
- 38 Hindernis-Kacheln (vorher 3), 197 Bauplätze; Logik und Balancing erst nach Spieltest (Mensch). Mensch hat das Design abgenommen; Einbau durch developer in neuer Sitzung, nur Testserver.

## Eiswelt neu: Einbau Normal + Albtraum (Branch agent/eiswelt-neu-einbau, 11.12.)
- Rolle developer: Szenen `src/scenes/ice-scene.js`/`ice-nightmare-scene.js`, Bewegung `src/painted-ice.js` (ICE_MOTION, neue Klassen flacker/tauchen, Fenster, Laternen, Schnee), 38 Hindernis-Kacheln (197 Bauplätze), `nm-maps/ice.js` nur Rückfall-Palette. Neuer Test `tests/ice-frostmark.test.js`.
- Angepasste Optik-/Zähltests (alte Albtraum-Rand-Deko, See, Reserve entfallen): nm-maps-k2 (neu geschrieben), render (B-261 ice raus, B-194 Nebel auf graveyard, B-262/See/B-286 durch einen Eiswelt-neu-Test ersetzt), painted (Cache-Tests und drawSceneOn auf race/volcano, Bauplätze 197), screens (Thumb volcano), game/decor (38 Hindernisse, Ausnahme Tor [19,3]/[19,5]).
- Offen: test:balance rot für Eiswelt (Albtraum Gold-Spiel Welle 20 verloren; Normal-Strategie Pfeil/Kanone/Frost verliert schon in Welle 14); Entscheidung Mensch. Nur Testserver, nicht mergen.

## Vulkan neu: Design Normal (Branch agent/design-vulkan-neu, 11.12.)
- Rolle designer: V1 "Der Drachenhort von Glutfels", Szene-SVG (1927 Elemente), Motion, 9 Figuren (Drache Glimmer mit Feuer-/Rauch-Takt alle 10 s), Bauvorlage `elemente/Karte-Vulkan-Neu.md`, Index 2j; Fläche https://claude.ai/artifact/XYfiBhvRN18gHe6QBL1FUo. Auflagen Mensch: lebendiger Drache mit Feuer/Rauch, keine Häuser, nur Ruinen.
- 46 Hindernis-Kacheln (vorher 3), 19 Lava, 168 Bauplätze; Logik und Balancing erst nach Spieltest (Mensch). Offen: Albtraum-Auftrag, Einbau durch developer (nur Testserver), Abnahme durch Mensch.

## Vulkan neu: Albtraum "Der Drache ist erwacht" (Branch agent/design-vulkan-neu, 11.12.)
- Rolle designer: Delta auf Normal (Glutnacht-Grade, dunkelroter Drache mit Glutaugen, Fluchgold, brennende Ruinen, Gerippe/Schädel im Rand, Aschenregen), Export `export/vulkan-albtraum/`, Bauvorlage `elemente/Karte-Vulkan-Albtraum-Neu.md`, Index 2k; Fläche um Board "Albtraum" erweitert.
- Normal nachgebessert nach Mensch-Auflagen: Weg natürlich ohne Mittellinie, Glutsee im Feld (54 Hindernisse, 160 Bauplätze), Lavastrom in See, Brücke über Fließanimation. Einbau offen (developer, nur Testserver), Logik Mensch.

## Brief Vulkan neu (Branch agent/brief-vulkan-neu, 11.12.)
- Rolle orchestrator: /grillme mit Mensch, Brief `docs/design/briefs/vulkan-neu.md`, Idee B-310 (Status vorschlag).
- Eckdaten: Feuerdrachen/Lava/Schatz, Licht frei, mutig, Weg bleibt, nur V1, Albtraum frei. Weitere Karten (Zangenangriff, Nachtfriedhof, Zwei Fronten) je eigene Sitzung.

### 2026-12-11 Wiese neu: Grün abgedunkelt
- Grundgrün und helle Lichtflecken der Wiese-Szene um 5 bis 8 Prozentpunkte dunkler (Mitte 59 → 53 %, Rand 52 → 48 %, alt 47 bis 51 %); nur Farbwerte in `meadow-scene.js` und Entwurfs-SVG.
- `npm test` grün (1093), keine Logik berührt.

## Vulkan neu: Einbau Normal + Albtraum (Branch agent/vulkan-neu-einbau, 12.12.)
- Rolle developer: Szenen aus Export erzeugt (tools/gen-vulkan-scene.mjs -> src/scenes/volcano*-scene.js), Bewegung src/painted-volcano.js (Lava-Fließen, Brücke als eigene Ebene, Drache mit Feuer-Takt 10 s), config.js (54 Hindernisse, Albtraum +4 Drachenlager, VOLCANO_MOTION), flagSide 'above' für die Fahne, Lava-Glühen und nm-maps/volcano.js der allgemeinen Schicht entfallen.
- Angepasste Optik-/Zähltests (alte Albtraum-Deko, Risse, Tageseffekte entfallen): nm-maps-k3 (B-199/B-203 entfernt), render (volcano aus B-261-Listen), painted (160 Bauplätze, Cache-/Szenen-Tests auf mine/graveyard), screens (Thumb graveyard); game (54 Hindernisse, Ausnahme Tornähe, Meldung); neu tests/volcano-glutfels.test.js.
- Offen: test:balance rot für Vulkan (Albtraum Gold-Spiel, Perfektes Spiel Welle 20 mit 8 von 10 Leben, Strategie ohne Turm an Lava); nicht abgeschwächt, Entscheidung Mensch. Nur Testserver, nicht mergen.

## Brief Weltkarte mit Kampagne (Branch agent/brief-weltkarte, 12.12.)
- Rolle orchestrator: /grillme, Brief `docs/design/briefs/weltkarte-kampagne.md`, IDEEN B-311 (vorschlag).
- Entscheidungen Mensch 12.12.: Weltkarte ersetzt Regal, Ort für Ort, ein Land, Reihenfolge nach Geografie mit Wiese als Start, Albtraum als Akt 2 nach Akt-1-Ende, Event-Ort abseits, Pergament-Look, V1 + V2, Texte vom Orchestrator.
- Nur Doku, keine Tests nötig.

## Design-Werkzeugkasten freigegeben (Branch agent/design-kit, 12.12.)
- Rolle orchestrator: B-312 ins Backlog (Mensch 12.12.: Bibliothek wächst mit, plus Werkzeugkasten); Regel in `.claude/agents/designer.md` (Werkzeugkasten/Props nutzen, neue Teile als Prop vorschlagen).
- Befund: 6 fast gleiche Skriptsätze in docs/design/export, props.js wird genutzt, wächst aber nicht mit.
- Nur Doku/Regeln, Bau später über die Pipeline (developer).

## Weltkarte Entwürfe V1 + V2 (Branch agent/design-weltkarte, 12.12.)
- Rolle designer x2 parallel in einer Fläche (https://claude.ai/artifact/BcMUdU6WWFHdhrKGBWgWhN): V1 Sonnet nach Brief (Pergament, Plaketten, Akt 2 lila Fluchnebel), V2 Opus frei (Insel im Meer, Wolkenbänke, Fahnen, Planwagen, Fluchadern). Je 1 Runde.
- Verbrauch laut Agent-Abschluss: V1 Sonnet 297.438 Tokens, 82 Tool-Aufrufe, 20,4 min; V2 Opus 296.985 Tokens, 79 Tool-Aufrufe, 19,8 min.
- Brief korrigiert: Erntefest statt Zangenangriff, Zwei Fronten gelöscht. Wahl der Variante beim Menschen; Quellen im Scratchpad (weltkarte/v1, weltkarte/v2), Übernahme nach docs/design/export/ nach der Wahl.

## Weltkarte Variante 3 (Branch agent/design-weltkarte-v3, 12.12.)
- Rolle designer (Sonnet), Runde 2 (letzte): Austausch V1/V2 (je ca. 5k Tokens), dann V3 auf V1-Karte mit V2-Elementen, Drache fliegt und speit Feuer (Takt aus VOLCANO_MOTION).
- Verbrauch Bau V3 laut Agent-Abschluss: ca. 176k Tokens (478.484 kumuliert minus 302.787), 44 Tool-Aufrufe, 12,4 min.
- Offen: .dc.html nur im Mini-Renderer geprüft; Quellen im Scratchpad (weltkarte/v3), Übernahme nach docs/design/export/ nach Abnahme.

## Weltkarte V3 abgenommen, Übergabe Einbau (Branch agent/weltkarte-abnahme, 12.12.)
- Rolle orchestrator: Mensch "variante 3 gefällt mir sehr gut", Einbau in neuer Sitzung. Quellen nach docs/design/export/weltkarte/, Bauvorlage elemente/Start-Weltkarte.md, INDEX 2l + Zeile Start-Weltkarte, Brief freigegeben.
- Backlog B-311a bis B-311e (Texte, Logik, UI Akt 1, Story-Tafeln, Akt 2), nur Testserver.

## 2026-12-12 · B-311a, B-311f · Weltkarte: Story Akt 1, Grand-Prix als Special, Karte erweiterbar
- Ergebnis: fertig, Branch agent/weltkarte-story-akt1 (PR folgt)
- Tests: npm test 1099 grün (neu tests/world-story.test.js)
- Entscheidungen: Rolle orchestrator schreibt Texte (src/world-story.js, Rote Krähen + Glutsiegel), Mensch gibt frei. Mensch: Grand-Prix passt nicht in die Story, wird Special-Insel; Route 8 Orte. Mensch: Karte muss künftige Karten aufnehmen, dafür B-311f (designer-Runde 3).
- Offen: B-311f designer, danach B-311b/c.
- Nachtrag: Mensch "grand prix ... bonus map ... wenn man z.b. 3 maps gespielt hat": Grand-Prix-Insel öffnet nach 3 gewonnenen Orten (B-311b, B-311f).

## 2026-12-12 · B-311f Entwurf
- designer (Sonnet): Fläche Reihe V3b, Grand-Prix-Insel, freie Gebiete und Inselplätze, Miniaturen als `orte/*.svg`; Bauvorlage und Index nachgezogen (Branch agent/weltkarte-v3b, nur docs).
- Offen: Abnahme; Sternzähler zählt nur die Route (x / 24).

## 2026-12-12 · B-311f abgenommen
- Mensch nimmt V3b ab: freie Gebiete nur Dunst und "?"-Schild; Sternzähler zählt nur die Hauptroute.
- Nächstes: B-311b (Logik), dann B-311c (Startbildschirm, nur Testserver), neue Sitzung.

## 2026-12-12 · B-311b · Weltkarte: Freischaltung Ort für Ort (Logik)
- Ergebnis: fertig, Branch agent/weltkarte-route, PR #329 (offen: CI rot, 3 Vulkan-Balancing-Tests schon auf main seit #321); `WORLD_ROUTE` und vier Funktionen in `progress.js`, noch nicht verdrahtet. Tool-Aufrufe: {"main":3,"developer":8}
- Tests: npm test 1106 grün (nur ergänzt), kein e2e/Balancing (nichts verdrahtet)
- Entscheidungen: additiv statt Kapitel ersetzen, damit das Live-Regal bis B-311c unverändert bleibt; Sprung Erntefest → Zwergenmine ok (Mensch). Angespielte, nie gewonnene Karten bleiben nach dem Umschalten nur offen, wenn die Route sie öffnet.

## 12.12. Balancing-Tests entfernt (agent/perfektes-spiel-test-weg)
- Ergebnis: alle Balancing-Tests gelöscht (Entscheidung Mensch: Schaffbarkeit per Spieltest), `test:balance` und Verweise entfernt; `sim.js` und Endlos-Tests bleiben.
- Offen: Balance-Job in `ci.yml` zeigt auf gelöschte Dateien, entfernen kann ihn nur der Mensch.

## 2026-12-12 · Vulkan · Rote Balancing-Tests gelöscht
- Ergebnis: fertig, Branch agent/vulkan-teststrategie
- Tests: test:balance 31 grün, 2 todo, 0 rot
- Entscheidungen: Mensch 12.12.: gelöscht sind "Perfektes Spiel möglich" (ganzer Test, alle Karten), "Vulkan: perfektes Spiel möglich" und die Vulkan-Gold-Prüfung im Albtraum; Vulkan selbst durchgespielt, schaffbar.
- Offen: kein automatischer Test prüft mehr, ob die Karten ohne Lebensverlust schaffbar sind.

### 2026-12-12 B-311c Weltkarte als Startbildschirm
- Weltkarte ersetzt das Regal, Freischaltung Ort für Ort, Umschalter Akt I | Akt II (Albtraum-Ansicht), Ziele in der Ort-Tafel.
- Mensch freigegeben: Regal-e2e ersetzt (regal-waechst entfällt), progress/buttons auf Ort-Freischaltung umgestellt; Merge bei grüner CI.
- Lehre: bricht ein Umbau alte e2e absehbar, keine volle Suite verlangen (teuer durch Zeitgrenzen).
## 12.12. Reste der Balancing-Tests (agent/balance-reste)
- Ergebnis: `balanceSkip` und `balanceMaps` entfernt, zugehörige Prüfungen in `game.test.js` und `coast.test.js` gestrichen (Freigabe Mensch), Idee B-220 bereinigt, gemergte Branches gelöscht.

## 2026-12-12 · B-312a · SVG-Export
- Developer und Orchestrator haben den PNG-Export aus B-312 vereinheitlicht. Die restlichen Werkzeuge und Props bleiben offen.
- 1109 Unit-Tests grün. Eiswelt und Ausschnitt bei Faktor 2 mit altem Export bytegleich.
- Tool-Aufrufe und Ersparnis ungemessen, kein Auditprotokoll im Worktree.

### 2026-12-12 Weltkarte: Flüsse (Rückmeldung Mensch)
- Flüsse entspringen im Gebirge, werden breiter, münden an der Küste, eigene Uferfarbe; Nordfluss entfällt (designer geprüft).
- Lehre: RIV im Generator steuert auch die Deko-Verteilung, daher eigener Zeichenverlauf RIV_BILD.
## 2026-12-12 · Codex-Projektsetup
- Rolle: orchestrator
- Codex-Hooks, Playwright-MCP, Rollen- und Skillpfade eingerichtet.
- Prüfung: Hook-Konfiguration und Skriptsyntax gültig; npm test: 1105/1106, ein Performance-Fuzz-Ausreißer.

## 2026-12-12 · Codex-Integration und Regelabgleich
- Lokales Entwurfsbuch für Claude und Codex, Designer-Rolle und Skills angepasst. Unit-Test vergleicht AGENTS.md mit CLAUDE.md.
- 1110 Unit-Tests grün, Tastaturwechsel und Einzelansicht bei 1280×800 und 844×390 geprüft.
- App-Server meldet alle vier Hooks als aktiviert und freigegeben. Automatische Auslösung unbestätigt, Tool-Aufrufe ungemessen.

## 2026-12-12 · Privates TowerDefence Design Studio
- Codex zeichnet und prüft lokal, die Abnahme erfolgt privat in Sites. Claude Artifacts bleiben unverändert.
- Wiese, Eiswelt und Vergleich lokal bei 390, 844 und 1280 px geprüft. Sites meldet erfolgreiche Bereitstellung, anonymer Abruf HTTP 401.
- 1110 Unit-Tests grün. Tool-Aufrufe ungemessen.

## 2026-12-12 · Codex-Modellverteilung
- Sol 6.2 für Orchestrator, Entwicklung, Review und Ideen. Terra 6.1 für Tests, Astra 6.3 für Design.
- Denkstufe Medium für Orchestrator, Review und Design, sonst Light. Credit-Ersparnis im Projekt ungemessen.

## 2026-12-12 · Codex-Rollen gestrafft
- Orchestrator übernimmt /ideen. Reviewer prüft Risiko nach Auswirkung, Tester bekommt gezielte Prüfaufträge.
- Testausgaben behalten den Exit-Code. Designer arbeitet im Scratchpad, der Orchestrator übernimmt die Bereitstellung.
- 1125 Unit-Tests grün, Fehlerstatus in Bash und Zsh geprüft. Credit-Ersparnis ungemessen.

### 2026-12-12 · orchestrator · Das Lindenreich und mobiler Einstieg
- Spielname im Browser, App-Manifest und auf der Testseite angepasst. Das mobile Titelbild verwendet den vorhandenen Entwurf „Aufbruch in Lindenbach“.
- Drehhinweis als Text gesetzt und Vollbild-Start als einzige Schaltfläche geprüft. Ansichten bei 320×568, 390×844 und 667×375 in Chromium geprüft.

## 2026-12-12 · designer · Grand-Prix-Ring Normal als Inselpokal
- Eine gemalte Normal-Variante mit Küstenkulisse, unverändertem grauem Kurs und bedienbarem Formelrennen mit sechs Wagen.
- Boxengasse und Pokal belegen im Entwurf 24 zusätzliche Kacheln. 182 Bauplätze bleiben frei.
- Entwurf im privaten Design Studio zur Abnahme. Zielankunft, Pause, Neustart, Raster und Größen bis 844 × 390 geprüft.

## 2026-12-12 · orchestrator · Grand-Prix-Ring im Blindvergleich
- Derselbe Kreativ-Brief für zwei statische Normal-Entwürfe einer heutigen Formelrennanlage. In beiden Entwürfen bleiben Start und Ziel auf Land, der graue Kurs stammt unverändert aus dem Spiel.
- Bewertung im lokalen Vergleich nach Eigenständigkeit, heutiger Motorsport-Optik und Lesbarkeit am Handy. Tokenverbrauch für beide Durchläufe aus den Sitzungsprotokollen erfasst.
- Der vorherige Entwurf „Inselpokal“ wurde vor der Studio-Veröffentlichung gestoppt. Spielcode und Design-Studio bleiben auf dem vorherigen Stand.
## 2026-12-13 · B-313 bis B-315 · Erststart ins Backlog
- Ergebnis: nur Doku, Branch agent/backlog-erststart. Erststart am Desktop durchgespielt: Turmbau wird nirgends erklärt.
- Entscheidungen Mensch: B-313/B-314 eintragen, dazu dünner Schleier je noch nicht gespieltem Gebiet (B-315); Schleier im Dauerzustand verworfen.

## 2026-12-13 · B-313 bis B-315 · Erststart: Bau-Hinweis, "Hier starten", Schleier
- Ergebnis: fertig, Branch agent/erststart, ein Block (Wunsch Mensch, trotz Risiko-Einträgen).
- Tests: npm test 1133 grün, e2e 162 grün, neu tests/e2e/erststart.test.mjs 2 grün. reviewer APPROVE, tester PASS.
- Entscheidungen Mensch: nächster Ort ohne Schleier (weicht von "je ungespieltem Gebiet" ab), Deckkraft 0,14 am Bild abgenommen. "Gespielt" = ab dem ersten Wellenstart.
- Messung Tool-Aufrufe: main 19 + Abschluss, developer 15, tester 24, reviewer 7.

### 2026-12-13 · orchestrator · Manta Bay grauer Weg (agent/mantabay-weg)
- Zweite Grand-Prix-Strecke als Probestrecke DRAFT_MAPS.manta, nur auf der Testseite wählbar: Boxengasse an der Startgeraden, Haarnadel, zwei Schikanen, Weg 42 Kacheln, Kies auf den stärksten Turmplätzen.
- Schwierigkeit nur geometrisch verglichen, Spieltest des Menschen steht aus. Keine Optik, nicht gemergt.
- Gemalte Optik nach Entwurf B (src/painted-manta.js), nur Testserver. Offen: designer ergänzt Wasser am Rand (Wunsch des Menschen), Kies-Formen und Leitplanken prüfen, Handy-Ansicht.

## 2026-12-13 · orchestrator · Manta Bay: Insel in der Bucht im Spiel (Testserver)
designer-Entwurf eingebaut: neue Küste, Tribünen an der Strecke, Animationen (painted-manta-motion.js), Kacheln folgen dem Bild (152 Bauplätze).
Erststart-Hinweis auf /test.html abgeschaltet. Offen: Probespiel, echtes Handy; nicht gemergt (nur Testserver).

### 2026-12-13 · orchestrator · Manta Bay: Tribünen im Turm-Maßstab, Merge
- Drei große Tribünen statt vier kleiner (waren unter den Türmen verdeckt), Zelte und Lkw aus dem Feld, Kacheln neu; 136 Bauplätze (canBuild).
- Lehre: Gestaltung vor dem Einbau mit gesetzten Türmen ansehen; Manta Bay bleibt nur auf der Testseite, Spieltest des Menschen offen.

### 2026-12-13 · orchestrator · Manta Bay live (agent/mantabay-live)
- Manta Bay ist eine echte Karte: Bonus-Insel oben rechts auf der Weltkarte, offen nach 6 gewonnenen Orten (Mensch), Buch „Wundersam“; kein Albtraum, kein Endlos, Musik vorerst Grand-Prix.
- Tests an die elfte Karte angepasst (Hindernis-Zahl, Buchgröße, gesperrte Karten, Akt II), zwei neue Prüfungen. Spieltest zur Schwierigkeit steht aus.

### 2026-12-13 · orchestrator · Manta Bay: kein grauer Weg mehr beim Laden (Live-Fehler)
- Solange das gemalte Bild lud, zeichnete das Spiel die graue Probestrecke; jetzt ruhige Wasserfläche in Feld und Rändern (loadingFill), nur bei Ladefehler die Ersatzzeichnung.
- Lehre: beim Livegang auch den Lade-Zustand ansehen. Neue Designer-Regeln (Maßstab, Turm-Probe) mit PR 343.

### 2026-12-13 · Musik für die Weltkarte (agent/weltkarte-menue-musik)
- The Bard’s Tale von RandomMind spielt im normalen Weltkarten-Menü auch im Weihnachtsfenster. Der Weihnachtstitel dient dort als Rückfall.
- Harvest Season liegt als Reserve in assets/music/. Beide Titel sind in assets/sounds/LIZENZ.md als CC0 dokumentiert.
- npm test: 1139 grün. Playwright: Menütitel im Weihnachtsfenster geladen, dekodiert und als Schleife gestartet.

### 2026-12-13 · Weltkarten-Musik lauter (agent/weltkarte-musik-lauter)
- The Bard’s Tale im normalen Menü nach Rückmeldung um rund 6 dB angehoben (Titel-Faktor 1,08 → 2,16).
- npm test: 1139 grün. Playwright bestätigt den höheren Zielpegel der laufenden Menüschleife.

## 2026-12-13 · B-316 · Brief "Eigene Horde je Karte" (orchestrator)
- Ergebnis: fertig (nur Doku), Branch agent/brief-karten-horden
- Tests: keine (nur Doku)
- Entscheidungen/Abweichungen: Mensch per /grillme: eigene Horde je Karte aus vorhandenen Gegnern, deutlich, feste Sonderwellen, Bosse gemischt, Albtraum gleich, Pilot Eiswelt und Vulkan.

## 2026-12-13 · B-316 · Eigene Horde je Karte, Pilot Eiswelt und Vulkan
- Ergebnis: fertig, offen bis zum Spieltest (nicht gemergt), Branch agent/karten-horden
- Tests: npm test 1148 grün; e2e 165/165 (Tester, vor der Nachbesserung)
- Entscheidungen/Abweichungen: Bosse Eiswelt W15 zwei Oger, Vulkan W10 Oger + Nekromantin; Zahlen ungetestet. Review: ein Muss (neuer Endlos-Test, entfernt). Handy quer ohne Ankündigung (Vorschau dort ausgeblendet), offen.
- Messung (Tool-Aufrufe): developer 22, tester 8, reviewer 5

## 2026-12-13 · B-317 bis B-319 · Ankündigung, Nachschub, Sonderwellen-Vorrat, Horden aller Karten
- Ergebnis: fertig, offen bis zum Spieltest (nicht gemergt), Branch agent/karten-horden
- Tests: npm test 1170 grün, test:e2e 172/172 (Endlos-e2e ist abgeschaltet und prüft noch den alten „Kommt:“-Text)
- Entscheidungen/Abweichungen: Wiese bleibt klassisch; Ankündigung zwei Wellen vorher als Pergament-Plakette mit Gegner-Zeichen, Banner nur im Seitenrand (Handy: Leuchten). Zahlen ungetestet.

### 2026-12-13 · B-317 bis B-319 · Neue Orte für das Lindenreich (orchestrator)
- Ergebnis: Salzterrassen, Glockengießerei und Sternwarte als Vorschläge in docs/IDEEN.md, zugeordnet zu den freien Abzweigungen Süd, West und Ost.
- Entscheidung offen: Welcher Ort bekommt mit /grillme einen Design-Brief?

### 2026-12-13 orchestrator: B-316 bis B-319 abgeschlossen
- Plakette für alle Wellen, Boss- und Finale-Ankündigung; Review-Muss (Plakette bei schmalerem Fenster) behoben.
- Mensch hat auf dem Testserver abgenommen und den Merge freigegeben (PR #348). Schwierigkeit über Welle 20 hinaus nicht separat rückgemeldet.

### 2026-12-13 · B-317 · Salzterrassen-Brief (orchestrator)
- Ergebnis: Bestätigter Brief und Wegbild, ein Eingang und zwei Ausgänge mit Gruppenwechsel, Pflichtstation vor der Zwergenmine.
- Zwei Designvarianten mit freier Platzierung zusätzlicher Hindernisse, jeweils mindestens 150 Bauplätze. Danach graue Normal-Spielprobe auf Zuruf.

### 2026-12-13 · B-320 · Salzterrassen im Design Studio (orchestrator)
- Varianten „Die letzte Salzernte“ (151 Bauplätze) und „Windsaline“ (156 Bauplätze) mit animierter Horde, Raster und Albtraum auf vier Fenstergrößen geprüft. Private Studio-Bereitstellung gestartet.
- Dauerhafte Vorgaben für natürliche Pfade ohne Linienmarkierung, fortlaufende Festland-Ränder und Konzeptvorschauen im privaten Studio festgehalten.
- Die drei Kartenideen belegen B-320 bis B-322, nachdem der parallele Horden-Block B-317 bis B-319 verwendet hat. Graue Spielprobe folgt auf Zuruf.

### 2026-12-13 · Design-Kontext und Tokenvergleich (orchestrator)
- Designer-Paket ergänzt: frischer Kontext mit bestätigtem Auftrag, Kontaktbogen und gezielte Sichtprüfung in Originalgröße.
- Salzterrassen-Tokenzahlen als Vergleichswert festgehalten. Gemeinsamer Studio-Viewer als Ausbauidee bei B-312 notiert.

### 2026-12-13 · Tokenvorgabe für Kartenentwürfe (orchestrator)
- Mensch bestätigt 200.000 frische Eingabe- und Ausgabetokens je fertiger Designvariante. Gecachte Eingabe bleibt separat erfasst.
- Designer-Paket nennt Zwischenprüfung bei 150.000 und Meldeschwelle bei absehbar mehr als 250.000 Tokens. Konzept, Animation und Sichtprüfung bleiben Teil der Abnahme.

## 2026-12-13 · Überlappende Knöpfe in schmalen Desktopfenstern (orchestrator)
- Ergebnis: ab 760 px Breite überdecken sich Leiste, Knöpfe, Fähigkeiten und Vorschau nicht mehr, Branch agent/knoepfe-800.
- Tests: npm test grün, test:e2e 189/189, neu tests/e2e/wave-row.test.mjs.
- Abweichungen: unter etwa 800 px keine Kartenwahl vor Welle 1 (Home-Knopf); Kartenwahl ohne sichtbare Beschriftung. Review-Muss (Gold-Bedingung nur als Zeichen) behoben. Offen: Design-System (schmale Holzleiste, Kartenwahl) nachziehen.

## 2026-12-13 · Design-System: schmale Holzleiste (orchestrator)
- Ergebnis: HudBar/README beschreibt die Stufen in schmalen Desktopfenstern, `.hud.tight`, Kartenwahl und Gold-Bedingung.
- Nur Doku, Branch agent/design-holzleiste.

## 2026-12-13 · B-323/B-324: kurze Turm-Info, eigene Rückfrage beim Kartenwechsel (orchestrator)
- Ergebnis: Turm-Panel zeigt Kurztexte (Langtext beim Drüberfahren); `window.confirm` durch Dialog im Spiel ersetzt, damit das Vollbild bleibt.
- e2e `menue-knopf` klickt jetzt die Dialog-Knöpfe statt den Browser-Dialog zu bedienen (gleiche Prüfungen, eine zusätzlich). npm test und e2e grün.
- B-325: „Zurück zum Spiel“ war ein leerer Kreis; jetzt goldener Knopf mit Text unten in der Mitte, auf kleinen Schirmen runder Pfeil.

### 2026-12-13 · orchestrator · Manta Bay: Kiesbett bebaubar (agent/manta-kiesbett)
- Mensch: Karte zu schwer; einzige Änderung: auf dem Kiesbett darf gebaut werden (gravelBuildable), Optik unverändert. Grand-Prix-Ring bleibt gesperrt.

## 2026-12-13 · B-326 · Brief Manta Bay im Albtraum (orchestrator)
- Ergebnis: Brief aus /grillme, Branch agent/brief-manta-albtraum. Nur Doku.
- Entscheidungen (Mensch): echtes Nachtrennen mit Gala-Rahmen, Gold/Türkis/Pink, nur Optik, eine Variante; frühere Entscheidung „kein Albtraum“ aufgehoben.

## 2026-12-13 · B-326 · Entwurf Manta Bay Albtraum (designer)
- Ergebnis: Nachtrennen mit Scheinwerfer-Leuten, Fahrerlager links oben (auch Normal, B-328). Fläche https://claude.ai/artifact/U3tYdT6Y5Yc11Jm9tAYqBc
- Aufwand: designer 275.627 Tokens (Richtwert 200.000; vier Nachträge während des Laufs).
- Offen: Abnahme durch den Menschen, 8 neue Hindernisse, Leistung des Kegelschattens am Handy ungemessen. Kein Code.

## 2026-12-13 · B-328 · Manta Bay Fahrerlager (orchestrator)
- Ergebnis: Fahrerlager links oben in der Normal-Karte, Schildkröte ins Wasser, 8 Kacheln gesperrt (Mensch; Test 61 -> 69). npm test 1177, e2e 189 grün.
- Offen: Abnahme im Spiel; Albtraum (B-326) noch nicht eingebaut.

## 2026-12-13 · B-326 · Entwurf abgenommen (orchestrator)
- Mensch: Licht nach vier Korrekturen abgenommen (Fläche https://claude.ai/artifact/U3tYdT6Y5Yc11Jm9tAYqBc). Einbau in neuer Sitzung, nur Testserver.

## 2026-12-13 · B-327: Nächste Welle auch im Handy-Querformat (orchestrator)
- Ergebnis: Plakette rechts zeigt auch normale Wellen; Home-Knopf neben Auto-Start, unter 340 px Höhe ohne Beschriftung und mit kleinerem Wellenknopf.
- npm test und e2e grün. Alt: Ankündigungen laufen bei 360 px Höhe teils seitlich über (schon vor diesem Stand).

## 2026-12-13 · B-326 · Manta Bay Albtraum eingebaut (developer, orchestrator)
- Ergebnis: Nachtrennen im Spiel, `noNightmare` entfällt, Gold ohne Fähigkeiten; Abzeichen-Maximum 27 -> 30. npm test 1179, e2e 189 grün.
- Optik-Tests für die eigene Szene (builder) umgestellt, Zählwerte auf 10 Albtraum-Karten; Rand-Deko-Prüfung gilt für Manta nicht.
- Offen: Spieltest des Menschen (Testserver), Frame-Zeit auf echtem Handy (nur Software-Rendering langsamer: ca. 24 statt 33-40 fps); developer 224.184 Tokens.

## 2026-12-13 · B-329 · Brief Kastellan-Einstieg (orchestrator)
- Ergebnis: Poki-Analyse (abgelehnt wegen Exklusivität, Ziel Steam); drei Grundlagen: Einstieg, leichte erste Karte, Englisch.
- /grillme: Brief `docs/design/briefs/kastellan-einstieg.md`, Idee B-329 in IDEEN.md, V2 als Frau.
- Offen: /design Figur V1+V2, danach grauer Weg der Lernkarte.

## 2026-12-13 · designer · Erzählerin gewählt (B-329)
- Sechs Entwürfe in Claude Design; kleine Porträts und alter Kastellan verworfen. Gewählt: Alva von Codex (neue Fassung), Hände und Malweise klar am besten.
- Gesichert in `docs/design/export/erzaehlerin/`, Brief, Ideen und Index angepasst. Kein Spielcode. Offen: Ausdrücke besorgt/jubelnd, Gesicht während Wellen.

## 2026-12-13 · B-329 · Alva nicht während Wellen (orchestrator)
- Entschieden (Mensch): Alva erscheint nie während laufender Wellen; Momente kommen zwischen den Wellen. Brief angepasst.

## 2026-12-13 · B-311d/B-329 · Alva erzählt die Story (orchestrator)
- Entschieden (Mensch): Nach geschaffter Karte erscheint Alva auf dem Startbildschirm mit der Story. In Brief und B-311d eingetragen.

## 2026-12-13 · Wiese leichter (developer)
- Regler `MAPS.meadow.normalEnemyHp: 0.75` (nur Normalmodus; Albtraum, Endlos, andere Karten unverändert), Spieltest offen.
- 16 alte Tests rot (nehmen Wiese-HP als Grundwert), nicht geändert: Entscheidung Mensch.
- Nachtrag (Mensch: "ja stell die tests um"): Tests rechnen normalEnemyHp ein bzw. vergleichen mit der Wiese ohne Erleichterung; npm test 1180 grün.

## 2026-12-13 · B-329 · Tutorial auf der Wiese, keine Lernkarte (orchestrator)
- Entschieden (Mensch): Tutorial läuft in den ersten Runden der Wiese; die Wiese wird für alle leichter. Grauer Weg Burghof verworfen.

2026-12-13 developer: Wiese Normalmodus 12 statt 20 Wellen (MAPS.meadow.normalWaves, maxWavesFor); Albtraum, Endlos, andere Karten unverändert.
Welle 12 hat keinen Boss und kein Finale (offen). tests/meadow-waves.test.js neu.
npm test: 22 alte Tests rot (nehmen 20 Wellen auf der Wiese an), unverändert gelassen; Mensch entscheidet.

2026-12-13 developer: Wiese Normalmodus mit Nekromantin als Endboss in Welle 12 (Banner "Das große Finale"); waveMods reicht bossBuff durch, damit der Albtraum keinen Zusatzboss bekommt.
26 rote Tests mit Zustimmung des Menschen umgestellt: Wiese auf maxWavesFor, späte Wellen auf Testkarte LONG_MAP (Wiese ohne normalWaves, tests/helpers.js); keine Prüfung gestrichen.
npm test: 1187 grün.

## 2026-12-13 · B-329 · Alva erklärt neue Gegner (orchestrator)
- Entschieden (Mensch): Alva erklärt neue Gegner und Bosse (was er kann, was hilft), zwischen den Wellen. Brief ergänzt.

## 2026-12-13 · designer · Alva: drei Ausdrücke fertig (B-329)
- Endfassung von Codex gesichert: freundlich und besorgt mit Hand am Gürtel, jubelnd mit erhobener Hand. Kein Spielcode.

## 2026-12-13 · B-329 · Bauvorlage für Sprachbox und geführten Einstieg (designer, orchestrator)
- Ergebnis: fertig, Branch agent/alva-einstieg. Eine Variante (Mensch 13.12.), nur Doku und Entwurfsdateien, kein Spielcode.
- Tests: keine (kein Code). Screenshots vom Orchestrator stichprobenartig angesehen.
- Offen: Abnahme durch den Menschen; 2 verlorene Leben in Welle 1 mit einem Pfeilturm; Einstieg in e2e nur mit ?fuehrung.

## 2026-12-13 · B-329a/b · Geführter Einstieg und Gegner-Erklärungen mit Alva (developer, reviewer, tester)
- Ergebnis: PR offen, nicht gemergt (neue Mechanik). Einstieg in 3 Schritten auf der Wiese (Welle 1 nur dort HP x0,9); Alva erklärt neue Gegner und Bosse zwischen den Wellen, Schalter "Alva an/aus".
- Tests: npm test 1194/1194, e2e/einstieg 3/3. Tester PASS für B-329a; Reviewer: zwei Befunde an B-329b, behoben.
- Offen: Spieltest und Live-Entscheidung (Mensch); Sieg/Niederlage-Sätze, Story-Tafeln (B-311d).

## 2026-12-13 · B-329 · Alva am Spielende (designer, developer, reviewer)
- Ergebnis: Alva mit 10 abgenommenen Sätzen neben der Ergebniskarte (Sieg und Niederlage), Boss-Marke in der Logik, Drittel-Grenzen; Merge bei grüner CI freigegeben (Mensch).
- Tests: npm test 1196/1196, e2e 194/194; Reviewer APPROVE. Offen: Skin-Hinweis beim Normal-Sieg unsichtbar (eigene Sitzung vorgeschlagen).

## 2026-12-13 · B-311d · Alvas Story-Tafeln (Orchestrator)
- Ergebnis: vor dem ersten Start und nach dem ersten Sieg erzählt Alva auf der Weltkarte (vorhandene Sprachbox), "Geschichte lesen" in der Ort-Tafel; "Alva aus" schaltet das Automatische ab; im automatisierten Browser nur mit ?geschichte.
- Tests: npm test 1199/1199, e2e 194/194, Screenshots 1280x800 und 667x375. Offen: Spieltest und Merge (Mensch); Sternziel zeigt "Welle undefined" (Altfehler).

## 2026-12-13 · Story mit mehreren Stimmen (Orchestrator)
- Entschieden (Mensch): Alva wechselt sich auf den Story-Tafeln mit Bewohnern, Oger-König und Nekromantin ab; kein Kapitän als Sprecher; Gegner anfangs nett, dann bedrohlich.
- Ergebnis: Brief `docs/design/briefs/story-stimmen.md`, noch keine Spieländerung. Offen: Texte, Porträts, Wende durch die Nekromantin.

## 2026-12-13 · designer · Sprecher Oger-König und Nekromantin
- Ergebnis: je zwei Ausdrücke unter `docs/design/export/sprecher/`, vom Menschen abgenommen (Arme unter Rüstung bzw. Umhang, geschlossene Hände). Kein Spielcode, keine Tests.
- Offen: Einbau in die Sprachbox; die vier übrigen Sprecher gibt der Mensch selbst an Codex.

## 2026-12-13 · developer · Story-Tafeln mit mehreren Sprechern
- Ergebnis: neue Texte mit Sprechern, Bilder für Oger-König und Nekromantin, übrige vorerst nur mit Namen. PR offen, Merge entscheidet der Mensch.
- Tests: npm test 1202/1202, e2e 194/194. Offen: Ort-Tafel zeigt den ersten Satz ohne Sprecher; vier Porträts; Wende (B-311e) noch ohne Anzeige.

## 13.12.2026 · Story-Figuren von Codex eingebaut (agent/sprecher-figuren)
- Glimmer, Karawanenführerin, Bauer und Zwergenmeister haben jetzt ein Bild in der Sprachbox; "Bäuerin" heißt passend zum Bild "Bauer".
- Test tests/story-talk.test.js: nur die Sprecher-ID baeuerin -> bauer angepasst, keine Prüfung geändert.

## 13.12.2026 · Glimmer spricht auch vor dem Vulkan (agent/glimmer-vorher)
- Neuer Text vor dem Start (Mensch-Wahl 13.12.), Sprecher Glimmer statt Alva.
- Test tests/story-talk.test.js: erwarteter Sprecher vor dem Vulkan alva -> glimmer, keine Prüfung abgeschwächt.

### 2026-12-13 · orchestrator · Neues App-Icon "Wächterlinde"
- designer: drei Linden-Logos, der Mensch wählte A. PNG 180/192/512 ersetzt, favicon.svg und icon-32 neu, Icon-Links in index.html.
- Der Spielname "Das Lindenreich" war schon live; ein altes Lesezeichen zeigt noch den früheren Titel.

### 2026-12-13 · orchestrator · Story-Tafel: Klick daneben schließt, Schleier
- Klick außerhalb der Sprachbox wirkt wie "Überspringen"; der Rest der Weltkarte wird leicht abgedunkelt.
- Dabei behoben: Ort-Tafel zeigte "Welle undefined schaffen". Neuer e2e-Fall in tests/e2e/screens.test.mjs.

### 13.12. Story-Tafel nach dem Sieg: direkt zur nächsten Karte
- Knopf heißt „Nächste Karte“ und startet den folgenden Ort (mit dessen Anfangs-Tafel); ohne Folgeort und bei „Geschichte lesen“ führt „Zur Karte“ auf die Weltkarte, Ortstafel zu.
- Geprüft mit `npm test`; lokal nicht im Browser nachgestellt, e2e läuft in der CI.

### 13.12. „Geschichte lesen“ endet mit „Spielen“
- Der letzte Knopf startet die Karte, auch nach dem Sieg; „Überspringen“/Esc/Klick daneben schließen nur.

### 13.12. Schalter „Storymodus an/aus“
- Im Ton-Menü heißt „Alva an/aus“ jetzt „Storymodus an/aus“, Knopfbuchstabe „S“ (Wunsch Mensch). Wirkung unverändert.
- npm test und e2e einstieg grün.
### 13.12. Neue Icons: Turm im Tab, Wappen am Handy
- Tab: weißer Turm auf Rot, weil die Wächterlinde bei 16 px verschwamm. Handy-Icon: Lindenblatt-Wappen aus dem alten Entwurf (Wahl Mensch).
- Offen: Bild- und Markenrecherche (Google Lens, TMview) vor dem Steam-Start.

## 2026-12-13 · orchestrator · Küstenwache: Weg als Trampelpfad (Normal + Albtraum)
- Straßen-Ebenen beider Szenen ersetzt (unregelmäßiger Rand, Spurrillen, Kiesel, Grasbüschel, keine Mittellinie); Verlauf und Logik unverändert.
- Optik-Zähltest `tests/painted.test.js`: Szene 1540 -> 2143 Elemente. npm test und e2e grün.

### 2026-12-13 · Brief zum Übergang in Akt II (B-330)
- Rolle orchestrator. Kriterien für den Abschluss von Akt I, die Wende und die Freischaltung der Albtraum-Karten mit dem Menschen abgestimmt.
- Brief in `docs/design/briefs/akt-2-freischaltung.md`, Vorschlag in `docs/IDEEN.md`. Umsetzung nach Freigabe von B-311e.

## 2026-12-14 · Brief Story Akt II
- `docs/design/briefs/akt-2-story.md`: Alva verschwindet, Glimmer verflucht und befreit, Karawanenführerin als Verräterin, Nekromantin frühere Kastellanin, Faden für Akt III.
- Texte zur Freigabe, noch kein Einbau (B-311e). Nur Doku, keine Tests.

## 2026-12-14 · Brief Akt II: Endboss
- Nachtkastellanin mit drei Phasen (Tote rufen, Turm löschen, Glimmers Feuer) in `briefs/akt-2-story.md`; noch kein Einbau, nur Doku.

## 2026-12-14 · Brief Akt II: Verschwinden
- Alva, Bauer und Zwergenmeister werden nach und nach geholt, am Ende Fest mit allen (`briefs/akt-2-story.md`). Nur Doku.

## 2026-12-14 · Brief Akt II: Nachtburg
- Finale und Endboss in neuer neunter Karte „Nachtburg“ statt Pirateninseln; Texte angepasst (`briefs/akt-2-story.md`). Nur Doku.

## 2026-12-14 · Brief Akt II: Versöhnung
- Weg der Karawanenführerin mit Begründung je Schritt, zwei neue Tafeln (`briefs/akt-2-story.md`). Nur Doku.

## 2026-12-14 · Brief Akt II: verschlankt, Finale am Vulkan
- Nur Alva wird geholt (sie trägt das Licht), Nachtburg entfällt, Vulkan ist in Akt II der letzte Ort. Texte neu (`briefs/akt-2-story.md`, Reihenfolge in `akt-2-freischaltung.md`). Nur Doku.
### 2026-12-14 · B-311e · Akt II nach der Wende
- Rollen orchestrator, developer, tester, reviewer. Der Hauptweg in Akt I und der einmalige Dialog der Nekromantin öffnen Akt II. Albtraum-Siege öffnen den Folgeort, alte Abzeichen bleiben erhalten.
- 1.208 Unit-Tests grün. Browser-Tests für den letzten Sieg, alte Spielstände und beide Akte auf Desktop und Handy. Review APPROVE, Spieltest und Freigabe für Live beim Menschen.
- Tool-Aufrufe bis zum Review-Abschluss: {"main":42,"developer":18,"tester":25,"reviewer":19}.

### 2026-12-14 · B-331/B-332 · Akt II als Rückweg mit Story
- Rollen orchestrator, developer, tester, reviewer (APPROVE, keine Muss-Punkte). Reihenfolge Pirateninseln bis Vulkan, Story-Tafeln, Alva fehlt nach dem Nachtfriedhof. Grafiken und Endboss folgen.
- Angepasste Tests nur für die neue Reihenfolge. 1.218 Unit-Tests grün; e2e voll 200/200 vor der Nachbesserung, danach akt2-story und screens grün.
- Tool-Aufrufe: {"main":2,"developer":31,"reviewer":6,"tester":12} (laut audit.jsonl im Hauptordner, vermutlich unvollständig).

### 2026-12-14 · B-332 · Alva ab Akt-II-Beginn weg
- Die Nekromantin holt sie auf den Pirateninseln, "Alvas Laterne" spricht (ohne Bild, bis Codex liefert). Bauern und Zwerge kehren erst beim Fest zurück. Nachbesserung nach dem Review; npm test und e2e akt2-story grün.

### 2026-12-14 · B-332 · Figuren für Akt II eingebaut
- Von Codex (KI): Nachtkastellanin, Alvas Laterne (Tafeln, Ergebniskarte, Gegner-Erklärungen), Karawanenführerin ernst, Glimmer verflucht, Oger traurig. Akt I unverändert.
- Tests nur auf neue Figuren/Namen angepasst (act-two, e2e akt2-story). npm test 1220, e2e 203 grün; Desktop und Handy angesehen. Offen: Alva-Sätze in Ihr-Anrede passen nicht zur Laterne.

### 2026-12-14 · B-332 · Keine Gegner-Erklärungen in Akt II
- Mensch: Alles ist schon bekannt. Im Albtraum erklärt niemand mehr Gegner; die Führung lief dort ohnehin nie. Die Nachtkastellanin als neuer Gegner kommt noch.
- Test zur Laterne in der Erklärung durch "keine Erklärung im Albtraum" ersetzt. npm test 1221, e2e 203 grün.

### 2026-12-14 · B-333 · Brief Pirateninseln Akt II
- Rolle orchestrator. Nacht, Geister, Geisterschiff mit Alvas Licht statt "Eisige Nordsee"; Weg bleibt, 3 bis 4 Hindernisse nur Akt II. Nur Doku.

### 2026-12-14 · B-333 · Entwurf Pirateninseln Akt II
- Rollen orchestrator, designer. "Die Nacht der Entführung": Geisterschiff trägt Alva im Käfig vor dem Mond, 4 neue Hindernisse. Verbrauch designer 317.634 Tokens (Richtwert 200.000). Wartet auf Abnahme.

### 2026-12-14 · B-333 · Entwurf abgenommen
- Rolle orchestrator. Alvas Laterne an den Haken gehängt, Fläche aktualisiert; Einbau als offener Backlog-Eintrag.

### 2026-12-14 · B-333 · Einbau Pirateninseln Akt II
- Rollen orchestrator, developer, tester, reviewer. "Die Nacht der Entführung" ersetzt die Eisige Nordsee, 4 Hindernisse nur Albtraum; Naht in der Seitenebene (alle Karten) behoben. Tester PASS, Reviewer APPROVE; Merge auf Wunsch des Menschen ohne Testserver-Spieltest.
- Messung Tool-Aufrufe: {"main":14,"developer":40,"reviewer":9,"tester":18}

### 2026-12-19 · B-334–B-339 · Neue Ideen
- Rollen orchestrator, ideator. Sechs Vorschläge in IDEEN.md: Abdeckungs-Vorschau, Goldkobold, Gegner-Buch, Schadenszahlen, Englisch, Lehrling-Hilfe. Empfehlung: B-334 zuerst, B-335 nach /grillme, B-338 früh einplanen.
- Nebenbefund: Backlog-Status teils veraltet (B-285 laut Ledger fertig, B-291 durch B-333 ersetzt).

### 2026-12-19 · B-334 · Abdeckungs-Vorschau beim Platzieren
- Rollen orchestrator, developer, tester, reviewer. Beim Bauen zeigen goldene, abgerundete Kacheln die Wegfelder in Reichweite, dazu eine Plakette "<n> Wegfelder", die Reichweitenkreis und Ringmenü ausweicht. Zwei Nachbesserungen nach Screenshots des Orchestrators (Plakette über Ringknöpfen, Kacheln zu blass).
- Tester PASS (1228 Unit, 34 e2e), Reviewer APPROVE. Offen für den Menschen: Anzeige "0 Wegfelder" bei Plätzen ohne Weg in Reichweite (gewollt als Warnung?).
- Messung Tool-Aufrufe: {"main":22,"developer":22,"reviewer":3,"tester":5}

## 19.12. Ideen B-340 bis B-343 (Orchestrator)
- Vier Vorschläge in docs/IDEEN.md: Irrlichtmoor, Jahrmarkt, Turm-Skins, Postkarten (alle Status vorschlag, vorher per grep gegen Backlog/Archiv/Ideen geprüft).
- Nur Doku, keine Tests nötig; Branch/PR noch offen.

## 19.12. Brief Jahrmarkt (orchestrator)
- /grillme B-341: Brief `docs/design/briefs/jahrmarkt.md` (Falle der Gegner, Abenddämmerung, Schleife um Riesenrad, mutig, nur Optik/Story, V1); B-341 in IDEEN.md verlinkt.
- Nur Doku. Branch baut auf PR #401 (B-341 steht dort).

## 19.12. Jahrmarkt für die Nacht (orchestrator)
- B-341 (grauer Weg) mit `Status: offen`, `Nacht: ja` in docs/BACKLOG.md; Brief: docs/design/briefs/jahrmarkt.md. Nur Doku.

## 2026-12-19 · Ablauf · Nachtlauf (Software-Factory, erste Stufe)
- Ergebnis: fertig, Branch agent/nachtlauf. Neuer Skill `.claude/skills/nachtlauf/SKILL.md` (Schichten Ideen/Design/Bau, Budget, Morgenbericht als PR), Übergabe `docs/NACHT.md`, Backlog-Feld `Nacht: ja`, Zeile in CLAUDE.md. `tools/raster-weg.mjs` ohne feste Pfade, nimmt auch `weg.json` und schreibt SVG ohne Browser.
- Tests: npm test grün; raster-weg lokal mit Karte (PNG) und JSON (SVG) geprüft.
- Entscheidungen: Mensch 19.12. "leg alles an": täglich 5:00 Cloud-Lauf, Sonnet, Kosten begrenzt; 2 Karten-Konzepte pro Nacht ohne designer, Ausarbeitung erst nach Wahl. Budget-Werte sind Startwerte (ungemessen).
- Offen: PR mergen (ändert .claude/, Mensch). Probelauf zeigt, ob Browser, gh und Claude Design in der Cloud gehen.

## 2026-12-19 · Ablauf · Nachtlauf: Codex-Bau-Schicht auf dem Mac
- Ergebnis: fertig (Branch agent/nachtlauf, PR #398). Aufteilung: Claude (Cloud 5:00) Ideen und Design, Codex (Mac 5:15, launchd) Bau. Eigener Klon `~/td-codex-bau`, Starter `scripts/nachtlauf-codex.sh` mit Vorprüfung ohne KI (kein Codex-Start ohne `Nacht: ja`), Obergrenze 150 Minuten, Sperre gegen Doppelstart.
- Messung: Probelauf Claude-Cloud 3 Minuten, 18 Schritte, PR #399. Codex-Leerlauf ohne Vorprüfung 28.700 Token, mit Vorprüfung 0.
- Entscheidungen: Mensch 19.12.: inaktiv 5 bis 8 Uhr, Wochenlimit nicht auf einmal verbrauchen. Mac muss um 5:15 wach sein (`sudo pmset repeat wakeorpoweron MTWRFSU 05:10:00` macht der Mensch).
- Offen: Kandidaten für `Nacht: ja` freigeben (Mensch); nach einer Woche Verbrauch am Wochenlimit ablesen und Läufe nachstellen.

## 2026-12-19 · Ablauf · Backlog neu angelegt
- Ergebnis: fertig (Branch agent/nachtlauf, PR #398). Alter Backlog (396 Zeilen, viele veraltete Einträge, z. B. Regal gibt es nicht mehr) unverändert nach `docs/archiv/BACKLOG-alt-2026-12-19.md`; neues `docs/BACKLOG.md` enthält nur Kopf und Format.
- Entscheidungen: Mensch 19.12. "backlog löschen und ganz neu". Kein Test und kein Werkzeug las den Inhalt; Skills nutzen nur das Format (bleibt erhalten).
- Offen: neue Einträge füllen (Mensch gibt aus `docs/IDEEN.md` frei); Pflege-Schicht im Nachtlauf noch nicht eingebaut.

## 2026-12-19 · Ablauf · Nachtlauf: Schicht Features (ideator) und Pflege
- Ergebnis: fertig (Branch agent/nachtlauf, PR #398). Neue Schichten im Skill: 2b Features (ideator, 3 bis 5 Vorschläge, jede "gibt es schon/fehlt"-Aussage vom Orchestrator per grep belegt, Zeilen `Nacht-geeignet` und `Nacht-Vorschlag`, Sperre bei 5 unentschiedenen), 2c Pflege montags (höchstens 10 alte Einträge, nur Liste in docs/NACHT.md). Entscheidungen des Menschen per Zeile `freigeben:`, `verwerfen:`, `streichen:` in docs/NACHT.md.
- Entscheidungen: Mensch 19.12. "ideator als Nachtschicht". Hintergrund: Backlog und Ideen oft veraltet (Regal ersetzt durch Weltkarte), darum Belegpflicht per grep.
- Offen: Spiegel `.agents/skills/nachtlauf/` identisch erzeugt; Wirkung erst nach einigen Nächten beurteilbar (Qualität der Vorschläge, Verbrauch).

## 2026-12-19 · Ablauf · Nachtlauf: Auto-Freigabe bei leerem Vorrat
- Ergebnis: fertig (Branch agent/nacht-autofreigabe). Skill 2d: Bei leerem Backlog gibt der Nachtlauf bis zu 2 Einträge je Nacht aus den geprüften ideator-Vorschlägen selbst frei, nur durch mechanisches Tor (keine Risiko-Dateien game/path/input/main/hud/config/index/style, kein Balancing, keine Mechanik, S oder M, Unit-Test genannt, höchstens 3 offene Nacht-PRs). Verteilung per `Bearbeiter: claude|codex`; Claude baut höchstens 1 je Nacht ohne e2e, Codex den Rest. PRs `Auto B-<nr>` nie selbst gemergt.
- Entscheidungen: Mensch 19.12. "ideator gibt selbst frei, Claude und Codex arbeiten ab". Merge bleibt beim Menschen (nicht angeordnet, bewusst eng gehalten). Fehler behoben: Starter-Vorprüfung las das Formatbeispiel im Backlog als Eintrag (hätte Codex jede Nacht grundlos gestartet); jetzt nur unterhalb der Linie `---`.
- Offen: PR mergen (ändert .claude/ und CLAUDE.md, Mensch); `Auto-Freigabe: aus` in docs/NACHT.md pausiert nur dieses Verhalten.

## 19.12. Englisch für die Nacht (orchestrator)
- B-338a (Text-Schicht, Sprachschalter, Schicht 1) mit `Status: offen`, `Nacht: ja` in docs/BACKLOG.md; Eltern-Eintrag B-338 bleibt in IDEEN. Nur Doku.
- B-338b bis B-338d (Englisch Teil 2 bis 4) mit `Nacht: ja` angelegt; jeweils erst nach dem Vorgänger auf main. Nur Doku.

## 2026-12-19 · Steam im Backlog (orchestrator)
- B-344 bis B-351 für die Codex-Nachtschicht offen, B-352 bis B-361 bis zur Klärung der Voraussetzungen blockiert.
- npm test 1228 grün. Nur Dokumentation.
- Messung bis zur Testauswertung laut Audit ab 23:54:25 UTC am 18.12. main 7 Tool-Aufrufe.

## 2026-12-19 · B-341 · Jahrmarkt manuell
- Der Mensch übernimmt die Karte. B-341 für die Pipeline blockiert und aus dem Nachtlauf genommen.
- Messung laut Audit bis zur Bestandsprüfung ab 23:59 UTC am 18.12. main 2 Tool-Aufrufe.

## 2026-12-19 · PR-Ablauf auf dem Mac
- Skript für Commit, Push und PR mit optionalem lokalem Doku-Merge nach CI. GitHub-Einstellungen unverändert.
- Messung laut Audit bis zur Skripterstellung ab 00:01:45 UTC main 4 Tool-Aufrufe. Zeitgewinn ungemessen.

## 2026-12-19 · Brief Stufe-3-Verzweigung (orchestrator)
- /grillme zu B-039: Brief `docs/design/briefs/stufe3-verzweigung.md`, Eintrag B-362 in IDEEN. Nur Dokumentation.
- Offen: `/design` für Auswahl-Knöpfe und Pfad-Optik, Werte von Pfad B.

## 2026-12-19 · B-362 für den Nachtlauf freigegeben (orchestrator)
- Mensch: B-362 mit `Nacht: ja` ins Backlog, obwohl Spiel-Logik und Mechanik (Ausnahme nur für diesen Eintrag). Bau in Teilen durch Codex, PRs merget nur der Mensch.

## 2026-12-19 · B-363, B-364 · Tagesbelohnung und Tagesquests (orchestrator)
- Serie mit Schutztag, Meilenstein-Abzeichen, drei Tagesquests, Tagessiegel; ohne Spielvorteil. Karte erst nach dem Tutorial; in Browser-Tests aus (`?tageskarte` zeigt sie), weil sie Klicks verdeckte. npm test 1251 grün, e2e 204 grün; reviewer APPROVE.
- Offen: ein Datum weit in der Zukunft sperrt das Abholen (Test als todo; Fix kollidiert mit "Uhr zurück zahlt nichts"). B-336 Bestiarium baut Codex nachts.
- Messung laut Audit ab 19:03 UTC: {"developer":9,"main":32,"reviewer":4,"tester":21}. Laufzeit ungemessen.

## 2026-12-19 · Steam-Vorbereitung verworfen (orchestrator)
- Mensch: kein Steam mehr. B-344 bis B-361 nach Archiv als verworfen; Spielstände-Anforderung bleibt als B-365 (Nacht: ja, codex). B-336 auf PR #411 gesetzt, Nacht: nein. Nur Doku.

## 2026-12-19 · Englisch zurückgestellt (orchestrator)
- Mensch: Englisch erstmal nicht. B-338a bis B-338d auf `zurückgestellt`, `Nacht: nein`. Nur Doku.

## 2026-12-19 · B-366 Tageskarte-Abzeichen (orchestrator)
- Backlog-Eintrag B-366: Serien-Abzeichen als gemalte Laterne mit Kosmetik-Belohnungen (Vorschläge, Mensch wählt) und Kartenfeinschliff. `Nacht: nein`, daher nur lokal auf `agent/sammel` (Sammel-PR-Regel). Nur Doku.

## 2026-12-19 · B-366 Designer-Auftrag vorbereitet (orchestrator)
- Auftrag für den designer liegt in `docs/design/briefs/B-366-auftrag-designer.md` (Ist-Screenshots daneben). designer noch NICHT gestartet (Sitzungswechsel). Weiter mit `/design B-366` und diesem Auftrag.
- `agent/sammel` ist lokal, noch nicht gepusht (Mensch: warten). Nur Doku.
### 2026-12-19 – B-336 Gegnerbuch (agent/b336-gegnerbuch)
- Rollen orchestrator, designer, developer, tester, reviewer. Grillme-Brief bestätigt, klickbarer Entwurf im privaten Design Studio. Im Spiel öffnet ein dezentes Buchsymbol unten rechts Alvas Feldbuch.
- Tests: npm test 1236/1236, gezielte e2e 7/7. Aktwähler, lange Texte und Speichermigration geprüft. Review-Befunde nachgebessert.
- Tool-Aufrufe je Rolle ungemessen, da kein Auditprotokoll im Worktree vorliegt.

## 2026-12-19 · B-366 Zielbild fertig (orchestrator, designer)
- designer lieferte Zielbild (Artefakt 79yuoHi9LTLH85W68RuJLd, Runde 2 mit kräftigerer Gesperrt-Silhouette), Bauvorlage, Export nach `docs/design/export/tageskarte-abzeichen/`. 19 neue Farb-Tokens in `docs/design/system/`, Index-Zeile, Backlog B-366b (Einbau). Nur Doku, lokal auf `agent/sammel`.

## 2026-12-19 · B-366/B-366b Tageskarte-Abzeichen (orchestrator, developer, tester, reviewer)
- Teil 1: Laternen-Abzeichen, Wachssiegel, neue Tageskarte. Teil 2: vier Belohnungen (Alva-Tageszeile, Glühwürmchen, Zierwimpel, Mondlicht) im Aussehen-Menü, nur Optik. Reviewer APPROVE; tester fand zwei e2e-Specs (kosmetik) zählten die neuen Schalter mit, Fix im Code (`sw-daily`), Specs unverändert.
- npm test 1267 grün (1 bekannter todo), e2e 208/208. Abweichung Handy: Karte 555 statt 610 px (Knöpfe oben rechts). Flackern/Glimmen des Mondlicht-Abzeichens nicht gebaut (optional). Merge durch Mensch (neue Effekte).
- Albtraum-Freischaltung Bonus-Orte (race, manta): Albtraum öffnet in Akt II erst nach `bonusAfter` gewonnenen Albträumen des Hauptwegs (oder eigenem Sieg), nicht mehr durch Akt-I-Sterne (`isNightmareUnlocked`, Sperrtext in `world-view.js`).
- Tests: neuer Test in `act-two.test.js`; zwei Tests (`act-two`, `screens` race) auf die neue Regel umgestellt (Mensch hat die Regel am 19.12. freigegeben). `npm test` 1259 grün.
- Offen: Albtraum-Reste im Kartenbuch-Code (`screens.js`, Texte "Öffnet den Albtraum") und Knopf auf der Akt-I-Tafel (nur Testcode) bleiben.
- Nachtrag: e2e `screens.test.mjs` (Bonusort in Akt II nach der Wende) auf "gesperrt" umgestellt, lokal 23/23 grün; CI-Shard 4 war deswegen rot.

- Albtraum-Reste in Akt I entfernt: Akt-I-Ort-Tafel ohne Albtraum-Knopf/Abzeichen-Ziele (`worldCardHtml`, `cardView`), Kartenbuch-Texte ("Öffnet den Albtraum", "Albtraum öffnet mit 3 Sternen", Kopfzeile) neutral. Albtraum-Ansicht des Kartenbuchs (view 'nightmare') bleibt als toter Code, `src/` nutzt `bookView`/`shelf*` nicht mehr.
- Tests: 6 Texte in `screens.test.js` auf die neuen Zeilen umgestellt (Mensch 19.12.), 1 neuer Test. `npm test` 1260 grün.

- Klagegeist auf alle Karten außer Wiese (Mensch 19.12.): `NEW_ENEMY_WAVES.wail.maps` auf alle Karten außer Wiese erweitert (Mensch 19.12.), dort `newEnemyScale.wail 0.5` (Eis auch im Horde-Maß), also genau 1 je Welle ab Welle 9; Friedhof unverändert (bis 3). Gemessen mit `waveSummary`: je Welle +1 Gegner.
- Test: `game-wail.test.js` (Karten-Liste statt nur graveyard, Obergrenze 1 auf den neuen Karten); Logik-Test, Mensch hat die Änderung beauftragt. `npm test` 1259 grün. Kein Balancing gemessen, Spieltest des Menschen entscheidet.
- Offen: Optik je Karte (Frostgeist, Geisterpirat, Nebelschemen) bräuchte eine Bauvorlage vom designer; Skins sind Spieler-Kosmetik, keine Kartenoptik.
- Kartenbuch-Tests gelöscht (Mensch 19.12.): 39 Tests zu Regal, Kapitel, Reitern, `bookView` u. a. in `screens.test.js` und `xmas-promo.test.js`, drei Zeilen `bookView` in `meadow-waves.test.js`; ungenutzte Imports bereinigt. Das Kartenbuch ist in `src/` nicht mehr eingebunden (Weltkarte), der Code bleibt ungetestet stehen. `npm test` 1221, 0 Fehler.

## 2026-12-19 · B-362 Teil 1: Pfadwahl-Grundgerüst mit Frostturm (developer)
- `branches` je Turmtyp (config), `branchChoices`/`masterOf`/`upgradeTower(…, branch)` in game.js, zwei Knöpfe im Turm-Menü (#upgrade-b), Pfad B Frostturm "Gletscherherz" (alle drei Treffer 1 s einfrieren, kein Eisboden). Alte Türme ohne `branch` gelten als Pfad A.
- Tests: `tests/game-branches.test.js`; `npm test` und e2e grün. Offen: Pfad-Merkmal am Turm (Optik), vier weitere Türme (Teile 2–5). Spiel-Logik: PR bleibt für den Menschen.

## 2026-12-19 · B-362 Teile 2–5: Pfad B für Pfeil, Kanone, Scharfschütze, Blitz (developer)
- Giftmeister (5 Dosen, Einzelziel), Belagerungskanone (+50 % Schaden, Splash 0,7, Rückstoß 1), Durchschlag (`pierceLine`, 3 Gegner, 80 %), Kettenblitz (9 Sprünge, Reichweite 2,8). Werte vorsichtig geschätzt, Spieltest des Menschen entscheidet.
- Tests in `tests/game-branches.test.js` (alle fünf Türme). Offen: Pfad-Merkmal am Turm und Knopf-Optik, danach `/design`.
- B-362 Optik Schritt 1: HUD Pfadwahl (Symbole, Chips, Plakette, Handy-Pfadkarten), Stufe 3 Fußring + Chip A/B, Aufstieg je Pfad (Farbe, Teilchen, Pfadname). Fix: A-Knopf wurde bei jedem Refresh doppelt neu gesetzt (Klick ging verloren, ring.test.mjs). Offen: Aufsatz B, Dauer-/Treffer-Effekte (Schritt 2).
- B-362 Optik Schritt 2: Aufsatz Pfad B je Turm als gemalte Form (`src/render-branch.js`: Giftflasche, Eisenkragen mit Keilen, Kristallherz mit Splittern, drei Ringe, zwei Seitenarme), Dauer-Effekte (Blasen/Tropfen, Glut/Dampf, Herzschlag, wandernde Ringe, Bögen; reduced motion/gelähmt: Endbild, Teilchen im Budget), Schuss/Treffer-Spuren in `render-master.js` (Giftwolke + Dosenpunkte bis 5, Stoßring, Eiskäfig + Rauten, Durchschlag-Strahl, weiße Kettenblitz-Kette mit Sternen). Werte in `MASTER_FX.branch.over/hit`.
- Neue Effekt-Einträge in `game.js` (nur Darstellung, nur Pfad B): `poisonCloud`, `knockRing`, `iceCount`, `pierceBeam`, `bolt.branch`, Gegnerfeld `poisonCap`. Tests in `tests/fx.test.js` und `tests/render.test.js`. Nicht umgesetzt: dicke Kanonenkugel, Rückflug des Ziels (Logik teleportiert).
- B-362 Optik Schritt 3 (agent/stufe3-pfadwahl): Pfad B der Stufe 3 hat je Turm eine eigene Figur (src/figures-branch.js, Box 90 x 112, Maßstab towerScale3b); Pfad A unverändert (TOWER_SVG3). Aufsatz render-branch.js samt MASTER_FX.branch.over entfernt, Dauer-Effekte als idleB-Teile in der Figur (Blasen, Fahne, Herzschlag, Spulen, Bögen), Kanone B schlägt entlang des Rohrs zurück und spiegelt zum Ziel, Lanze schwenkt nur nach oben (lanceAim).
- Tests: tests/render.test.js: die zwei Aufsatz-Zähltests (Aufsatz-Farben, Teilchen-Budget) ersetzt durch Figur-Tests (B-Figur nur Stufe 3 B, Größe/Grenzen, Lanze/Mündung, Rückstoß, kein Budget), da der Aufsatz absichtlich entfällt; tests/fx.test.js: idleB. Chip/Stufenmarke bei B um badgeShiftB nach rechts.

## B-362 Pfad B gleich groß wie A (20.12.)
- `towerScale3b` je Turm so gesetzt, dass die Höhe (Spitze bis Fußpunkt) gleich Pfad A ist (Pfeil 1,289, Kanone 1,044, Sniper 1,255, Blitz 1,388; Frost 1,321 nur Platzhalter bis zur neuen Figur). Stufenmarke: Lage nach B-Maßstab, Größe wie A.
- Optik-Zähltest angepasst (render.test.js, B-362 Turmbild): Breitengrenze 2 -> 2,5 Kacheln, weil B-Figuren (Blitz ca. 97 px) jetzt breiter sind; Höhengrenzen unverändert.

### B-362 Frost-B neu (Gletscherherz Stufe 3)
- Neue Figur des designers in `src/figures-branch.js` (Vollfarben, Quer-Streckung 1,22 in die Pfade eingerechnet, da der Parser nur Uniform-Skalierung kennt); Teile `heart` und neu `mist` (`idleB.frost`), altes `glow` entfällt.
- `towerScale3b.frost` 1,321 -> 1,286: Höhe wie Frost A (~101 px), Breite 99 Entwurfs-px, Chip/Fußring frei. Eiskäfig/Rauten hängen am Ziel, unverändert. Keine Tests angepasst.

### B-362 Stufe 3 Pfad B kleiner (20.12.)
- `towerScale3b` verkleinert: Breite höchstens A +5 %, Höhe höchstens A (Frost 0,848, Blitz 0,839, Kanone 0,874, Sniper 0,954, Pfeil 1,226); `badgeShiftB` 6 -> 2.
- Optik-Zähltest angepasst (render.test.js, Pfad-B-Größe): Mindesthöhe 1,8 -> 1,4 Kacheln, da B nun etwas niedriger als A ist. Sonst keine Prüfung geändert.

## B-362 Spieltest-Nachbesserung Pfad B (20.12.2026, developer)
- Spiel-Logik auf ausdrücklichen Wunsch des Menschen: Scharfschütze B "Laserlanze" (`pierceLine`: alle Gegner in der Linie vor und hinter dem Ziel, ab Turm bis 8 Kacheln, Breite 0,5, voller Schaden; Strahl bis Linienende). Frost B "Gletscherherz": Schaden x1,5, jeder 2. Treffer, 1,2 s, Flächen-Einfrieren (Radius 0,9, nicht Boss/Flieger/Glutling).
- Tests angepasst: game-branches (Durchschlag-Tests auf Laser umgeschrieben, Frost B Werte + Flächen-Einfrieren neu), fx.test (Eis-Rauten-Zähltest liest freezeEvery aus config statt fest 3). Werte sind Schätzungen, Balancing macht der Spieltest.
- Erweiterung (Mensch: "immer Variante A"): Pfad B angehoben. Pfeil B Schaden x1,5, 8 Dosen, Dosis 9/s (A: Netz/Mehrfachschuss, 6/s, 3 Dosen); Kanone B Schaden x2, Splash 0,9 (A: Brandboden 15 %/s je 2 s); Blitz B levelDamage 1,8 (A: 2 plus Gewitter/Überladung), Kette 9 Sprünge. Grobe Rechnung: Pfeil B Gift max. 8x9=72/s statt 3x6=18/s; Kanone B 2x statt Brand +30 % Treffer. Werte Schätzung, Tests game-branches entsprechend umgeschrieben.
- Giftmeister (Mensch): Prozent-Gift statt festem dps: je Dosis 0,4/0,6/1 % der max. HP je s (Stufe 1-3), 6 s Nachticken, 8 Dosen, Boss x0,3, je Gegner höchstens 6 % max. HP je s. Grundturm und Pfad A unverändert. Test: "Prozent-Gift" in game-branches.

## 2026-12-20 B-362 Pfad B aufgewertet (Pfeil/Blitz) + Alchemistenturm kleiner
- Giftmeister: damageFactor 3,4, Prozent-Gift 0,1/0,18/0,3 %, neu poison.splash 1 Kachel (Nebenziele bekommen die Dosis, game.js); Kettenblitz: levelDamage 2,1, chainCount 10, chainFalloff 0,95, Überladung 0,0015. Sim (Wellen 1-12): Pfeil B Kills 323 gegen A 331, Blitz B 549 gegen A 538.
- Alchemistenturm towerScale3b.arrow 1,226 auf 0,92 (Marke folgt dem Maßstab). Tests: Giftmeister/Kettenblitz-Werte in game-branches umgeschrieben (nicht abgeschwächt), neuer Test Gift-Splash in game-master.

## 2026-12-20 B-362 Giftmeister neue Figur und Gift als Hauptwirkung (agent/stufe3-pfadwahl)
- Pfeil B: neue Figur des designers (Kapuzenmeister), Maßstab 1,22 (ca. 85 % der Höhe von A); idleB `eyes`. Optik-Zähltest render.test.js: Merkmalsfarbe arrow auf #8bd22f.
- Giftmeister: damageFactor 1,1; Gift 0,6/0,9/1,5 % je Dosis plus Sockel flatPerSec 2/3/5; Weitergabe der halben Dosen beim Tod (spreadOnDeath). Sim Wiese 1-12: Kills A 331 / B 350, Schaden A 66380 / B 118908, Gift ca. 80 % des B-Schadens (Vorher: Kills 323, 77324). Tests in game-branches.test.js.

## 2026-12-20 B-362 Aufstieg Pfad A je Turm (developer)
- `MASTER_FX.branch.a` (config.js) und `drawBranchBurstA` (render-master.js): Pfad-A-Aufstieg mit eigenen Teilchen je Turm (Fangnetz/Federn, Glut/Rauchring, Eisfläche/Flocken, Fadenkreuz/Falkenfedern, Gewitterwolke/Blitze); Säule und Ring bleiben Gold, Teilchen zählen gegen maxParticles, reduziert nur Text.
- Neuer Test in tests/fx.test.js (Pfad A je Turm eigen, Obergrenze, reduced motion); kein Zähltest geändert.
- Kartenbuch-Code gelöscht (Mensch 19.12.): `screens.js` -653 Zeilen (Regal, Kapitel, Reiter, `bookView`, Endlos-Kartenansicht, Zähler, Fokus-Helfer), `SHELF`, `SCREENS`, `MAP_BOOK_MAX` aus `config.js`. `MAP_BOOKS` bleibt (Kapitel-Logik in `progress.js`). Zugehörige Tests (zusätzlich zu PR #419: Endlos-Kartenansicht, Seiten, Zähler, Fokus) gelöscht. `npm test` 1221 grün, e2e lokal grün bis auf zwei Last-Timeouts, einzeln grün.
- Offen: tote `.shelf-*`/Kartenbuch-Regeln in `style.css` (nicht angefasst).

- Tote Kartenbuch-CSS gelöscht (Mensch 19.12.): `style.css` 2057 auf 1706 Zeilen. Entfernt wurden Regeln, deren Selektor eine Klasse enthält, die in `src/`, HTML und SVG nirgends mehr vorkommt (Regal `.shelf-*`/`.sb-*`/`.bm-*`, Buch `.map-book`/`.ob-*`, `body.on-book`, `.start-mode` u. a., 374 Regeln) und 9 danach unbenutzte `@keyframes`. Einzige Testanpassung: `xmas-promo.test.js` prüft reduced-motion ohne den Regal-Selektor. `npm test` 1221 und e2e 208 grün.

## 19.12. Tageskarte seltener, Tagessiegel sichtbar
- Karte „Heute“ öffnet sich nur noch, wenn die Serie abholbar ist (`showIfClaimable`); neuer Test in `tests/daily.test.js`.
- Dauer-Anzeige auf der Startseite (Ziele x/3, gefülltes Siegel nach Tagessiegel) und Regel-Hinweis in der Karte.
- Nur `npm test` (1221 grün); e2e und Handy-Layout nicht geprüft.

- Rolle orchestrator: /grillme "Totengräber auf mehr Karten" abgeschlossen, Brief `docs/design/briefs/totengraeber-karten.md`, Eintrag B-367 (vorschlag) in `docs/IDEEN.md`. Nur Doku.
- Nächster Schritt: `/design` mit dem Brief. Klagegeist auf alle Karten außer Wiese separat in PR #424.

- Rolle designer (B-367): Grabstellen für den Totengräber auf Zwergenmine, Eiswelt, Vulkan, Pirateninseln, Erntefest (`fork`), Variante 1, eine Runde. 10 SVGs (je Karte Normal und Albtraum, Gruppen `closed`/`digging`/`open`), Generator `quelle/gen.mjs`, Bauvorlage `Karte-Totengraeber-Grabstellen.md`, Design-Artefakt https://claude.ai/artifact/YWmBg61RYxWQYMTVTqTKAk.
- Befunde: Auf dem Handy (844x390) messen die Hügel nur ca. 13x7 px, Hinweisteile verschmelzen; Türme auf der Nachbarkachel verdecken die obere Hälfte; Bauplatz-Zahlen nicht gemessen (Einbau-Test zählt vorher/nachher). Kein Code geändert, kein Test gelaufen.

## 2026-12-20 · B-367 Totengräber-Einbau (orchestrator, developer)
- Totengräber auf mine, ice, volcano, pirates, fork (`NEW_ENEMY_WAVES.digger.maps`), je 3 `graveMounds` laut Bauvorlage; Grabstellen aus den zehn SVGs (`src/grave-figures.js`, Zustände closed/digging/open, Normal und Albtraum), Klumpenfarben je Karte (`ENEMY_STYLE.digger.mounds`). Friedhof unverändert.
- Mine: `lanes: { digger: 0 }`, weil die rechte Grabstelle nur auf dem Hauptweg liegt. Test "Feste Seiten" (fork) zählt Totengräber-Skelette (`summoned`) nicht mehr mit; Test "nur graveyard" kennt die sechs Karten. Beides durch den Einbau bedingt, Mensch bitte prüfen.
- `npm test` 1225 grün, e2e 208 grün. Balancing ungemessen (Dosierung wie Friedhof), nur Testserver.

## 2026-12-20 · B-362 ins Archiv (orchestrator)
- B-362 (Stufe 3 mit Pfadwahl, PR #421 gemergt) von `docs/BACKLOG.md` nach `docs/archiv/BACKLOG-fertig.md` verschoben, Status fertig. Nur Doku, keine Tests nötig.

## Totengräber stärker (20.12.)
- Branch agent/totengraeber-staerker: HP 200, Schaufel-Schild walkGuard 0,4 (config.js, game.js damage()).
- Test in tests/game-digger.test.js; npm test grün. Balancing entscheidet der Mensch im Spieltest.

## 20.12. Balancing-Messung (Skript)
- Sim über 11 Karten, schwacher und starker Spieler, 3 Seeds; Pfad B überall 25/30 Siege gegen A 12/30; Troll = 132 von ca. 184 Lebensverlusten
- Backlog B-371 bis B-374 angelegt (Pfade angleichen, Giftmeister, Kettenblitz, Scharfschütze); Code unverändert
- Effekt-Messung Sondergegner (Effekt aus gegen an): nur Schamane wirkt; Backlog B-375 angelegt, Code unverändert
- Nacht: ja für B-372, B-373, B-375 (Mensch 20.12., ausdrückliche Freigabe auch für Balancing-Werte); B-371 hängt von diesen ab, B-374 braucht erst /grillme

### 2026-12-20 · Nachtlauf (claude, Cloud)
- Schichten: Ideen (2 Karten-Konzepte), Features (B-376 bis B-378), Pflege klein; kein Bau, keine Auto-Freigabe
- Ergebnis: PR Nacht 2026-12-20, nur docs/; `npm test` auf main grün
- Bericht: docs/nacht-berichte/2026-12-20.md

### 2026-12-20 · /grillme Akt III (orchestrator)
- Brief `docs/design/briefs/akt-3.md`, Ideen-Eintrag B-379 (vorschlag). Nur Doku.
- Entscheidungen: Story "Siegel klopft", nur andere Landschaft, 6 bis 8 Karten, kein Albtraum, keine neue Mechanik, danach Pause.

### 2026-12-20 · /grillme Weltebenen (orchestrator)
- Brief `docs/design/briefs/weltebenen.md`, Ideen-Eintrag B-380 (vorschlag). Nur Doku.
- Entscheidungen: dreistufige Welt (Welten-Ebene, Insel mit Regionen, Fokus-Ansicht), Weiterspielen-Knopf, Specials als Inseln im Meer, Akt 1+2 eine Insel mit Umschalter; kein Scrollen/Zoom; alles zusammen, nur Testserver.

### 2026-12-20 · Brief Weltebenen überarbeitet (orchestrator)
- Ist-Screenshots (8 Orte, 3 Special-Inseln schon da) und UX/UI-Check des designers (nur Konzept) eingearbeitet. Nur Doku.
- Entscheidung Mensch: zwei Schritte (Hierarchie jetzt, Welten-Ebene mit Akt 3), Regionen entfallen. Leiste: nur Dauer-Menüs, Specials nur als Inseln.

### 20.12.2026 · design · Weltebenen auf zwei Ebenen
- Skizze (Artefakt, grob) mit Welten-Ebene + Insel, Handy quer geprüft; Regionsansicht entfällt (Brief hatte das schon).
- Brief `weltebenen.md`: Abschnitt "Ebenen: genau zwei" mit Skizzenlink ergänzt. Nur Doku.

### 20.12.2026 · designer (Claude, Variante 1) + Codex (Variante 2) · Weltebenen
- Zwei Entwürfe parallel nach `briefs/weltebenen.md`; Mensch wählte Insel aus V1 und Welten-Ebene aus V2, Kombi als Fläche.
- Bauvorlage `elemente/Start-Weltebenen.md`, SVGs/Motion unter `export/weltebenen/`, Index 2l-2. Einbau offen (Backlog-Freigabe durch Mensch). Nur Doku.

### 20.12.2026 · designer · Weltebenen Nachträge
- Leiste: Knopf "Karte der Welten" (Icon aus Codex-Variante) / "Zur Insel" auf der Welten-Ebene, Überblendung 280 ms; Akt II: Lindenreich-Miniatur und Specials in Nachtfassung.
- Nur Bauvorlage `elemente/Start-Weltebenen.md` aktualisiert, kein Code.

### 20.12.2026 · orchestrator · Weltebenen Einbau als Ideen
- B-381 (Insel), B-382 (Welten-Ebene), B-383 (Tests) als `vorschlag` in `docs/IDEEN.md`; Freigabe durch den Menschen. Nur Doku.

## 20.12.2026 – Weltebenen-Einträge freigegeben
- B-381 (claude), B-382 (codex), B-383 (claude) von `docs/IDEEN.md` nach `docs/BACKLOG.md`, `offen`, ohne `Nacht: ja`. Reihenfolge 381, 382, 383.
- B-382 wartet auf B-381 und die Wahl der Alten-Welt-Form durch den Menschen. Nur Doku.
- Mensch 20.12.: Alte Welt = Entwurf 1 (rund) für B-382. Entwurf 2 entfällt.

### 2026-12-20 · B-382 · Karte der Welten
- Gemalte Atlasansicht mit Nebel, Entdeckung, Akt-II-Nachtfassung, Sonderinseln und Sternsiegeln eingebaut.
- Insel und Atlas verwenden dasselbe Weiterspielen-Ziel. Die Alte Welt ist im Testmodus sichtbar, die Route folgt mit B-379.
- Fünf neue Tests grün. Zwei bestehende Server-Tests und die Browserprüfung benötigen in dieser Umgebung Zugriff auf lokale Ports.

### 20.12.2026 · B-381a/b, B-382, B-383 · Weltebenen komplett (Branch agent/weltebenen-final)
- Aufteilung: Claude baute Gerüst (381a), Insel-Optik (381b) und Tests/Testseite (383), Codex die Welten-Ebene (382, eigener Worktree, Commit durch Orchestrator wegen Sandbox). Zusammenführung: ein Weiterspielen-Knopf (Leiste), Insel-Leiste ruht auf der Welten-Ebene, Handy-Plaketten der Specials weiter auseinander.
- Offen: Maßstab-Formel (Bauvorlage gegen Test screens.test.js:511), Akt-II-Knopf auf der Testseite, "Ziele x/3" im Schild. Nur Testserver, Mensch entscheidet Live.

## 20.12.2026 – B-381 geteilt
- B-381 in B-381a (Gerüst, claude, M) und B-381b (Optik, claude, M) geteilt; B-382 (codex) braucht nur B-381a und läuft parallel zu B-381b in eigener Datei. Zustandstests von B-383 nach B-381a vorgezogen. Nur Doku, Aufteilung ungemessen.

## 20.12.2026 – Insel-Ansicht: Rahmen, Leiste, Event-Schild
- Rahmenlücken hinter den Ecken behoben (Clip vor Verschiebung in `drawWorldFrame`); Rahmen endet über der Leiste, Leiste läuft über die volle Breite wie auf der Karte der Welten (nur Desktop, Handy unverändert); Event-Schild "Weihnachtsdorf" nach Abschluss wieder lesbar.
- Kein neuer Test: reine Optik; `npm test` und e2e (insel-optik, screens, seitenebene, handy) grün. Nicht reproduziert: überlagerte Knöpfe unten links aus dem Nutzer-Screenshot.

## 20.12.2026 – Tagessiegel und Serie sichtbar
- Chip der Tageskarte zeigt dauerhaft Serie ("6 Tage") und Stand ("Serie sichern" / "Ziele 1/3" / "Siegel ✔"), pulsiert, solange heute noch abzuholen ist; Antippen öffnet die Karte jederzeit. Meldung "Tagessiegel erhalten!" im Spiel. Neu: `dailyStatus` in `daily.js` (Serie lebt nur, wenn heute noch zu retten). Ziel: Spieler motivieren, täglich zu kommen.
- Tests: 2 neue Unit-Tests (`dailyStatus`, Gegenprobe gegen `claimDaily`), DOM-Attrappe in 2 Tageskarten-Tests um `addEventListener`/`classList` ergänzt; `npm test` und e2e (221) grün. Chip jetzt 44 px hoch (Tippziel), auch auf dem kleinsten Handy sichtbar.
### 2026-12-20 · Menüstart und Kartenleiste
- Die Karte der Welten ist beim Laden sichtbar. Welt und Insel nutzen dieselbe Leiste.
- „Karte wählen“ öffnet eine spielbare Ortstafel. Escape schließt ein offenes Tonmenü zuerst.
- Browser-Tests decken den Einstieg, Kartenwahl und Leistenwechsel bis 320 px Breite ab.

### 2026-12-20 · Drehsperre auf Touchgeräten
- Im Hochformat bleibt das Spiel auch auf breiten Touchgeräten gesperrt. Der Titelbildschirm bittet klar ums Drehen.
- Tastenkürzel sind gesperrt. Offene Dialoge schließen, damit der Drehhinweis sichtbar bleibt.
- Browser-Test prüft die Sperre und den Kartenstart nach dem Drehen.

## 20.12. Schild-Schrift Inselansicht
- Fix: `.wp-plate` setzt dunkle Schrift (`--ink`), vorher Creme auf Papier (unlesbar).
- Dunkle Schilder (Event, gesperrt, Akt II) setzen ihre helle Schrift selbst, unverändert.
- `npm test` grün; e2e nicht lokal gelaufen, Optik nicht im Browser geprüft.

## 20.12. Anzeigen in die untere Leiste
- Medaillen-Zähler und Tagesserie wandern aus dem Kopf in die untere Leiste (flach ins Holz eingelassen, ohne Rahmen, ohne "Siegel ✔"); Stand steckt im Siegelbild und Tooltip.
- Handy quer: Leiste voll, Anzeigen bleiben oben rechts (nur Siegel und Zahl).
- Tests: npm test und e2e screens/layout/handy grün. Nur Optik, keine Logik.

## Tageskarte kleiner (20.12.)
- Karte "Heute" am Desktop 460 -> 320 px, Schrift/Abzeichen/Siegel kleiner (DAILY_CARD nur Desktop-Werte).
- Klick außerhalb schließt die Karte (pointerdown auf #start-screen, Chip ausgenommen).
- npm test grün, nur Optik/Bedienung, kein Spiel-Logik-Eingriff.

## 20.12. Weltkarte aufgeräumt
- Insel zeigt nur den Hauptweg: Bonus-/Event-Karten (Weihnachtsdorf, Grand-Prix-Ring, Manta Bay), freie „?“-Plätze und alle Gebietsnamen entfernt.
- Bonus-Karten öffnen ihre Tafel direkt auf der Karte der Welten (zentriert, Klick daneben schließt).
- Tests angepasst (Absicht geändert): insel-optik (Namen: keine mehr), e2e screens/handy/albtraum/insel-optik und Helfer `selectSpecial` in tile.mjs. Keine Prüfung abgeschwächt, nur Ort der Bonus-Karten verschoben.

### 20.12. Weltkarte: leere Inseln und Sackgassen-Wege entfernt
- Szene (Export `weltkarte-scene.svg`, Generator neu gelaufen): 9 Zierinseln ohne Karte raus (Pirateninsel-Sand bleibt), 3 Sandwege ohne Ziel raus
- Reine Optik, `npm test` grün (1296), kein e2e lokal gelaufen

### 20.12. Brief Akt III "Die Alte Welt" (B-379)
- Rolle orchestrator: /grillme mit dem Menschen, Brief `briefs/akt-3.md` neu gefasst: 6 Karten, Riesenmaß, eigene Architektur, erfundene Götter, freundlicher Titan.
- Tempelteich aus Akt III herausgenommen und für später aufgehoben (NACHT.md).
- Nur Doku, kein Code; nächster Schritt: grauer Weg der Karawanenrast.

### 20.12. Karte der Welten: Sackgassen-Wege auch dort entfernt
- Die Weltebene hat eine eigene Kopie der Szene (`welt2-entdeckt.svg`, `welt2-nebel.svg`): dieselben 3 Sandwege ohne Ziel raus (Nachfolge von #463)
- Reine Optik, `npm test` grün; Bild der Weltebene selbst angesehen

### 20.12. CLAUDE.md: Fixes direkt mergen
- Neue Zeile in "Arbeitsweise des Orchestrators": Bugfixes und visuelle Fixes mergt der Orchestrator bei grüner CI selbst (Mensch 20.12.)
- Nur Doku, kein Code

### 20.12. Insel "Die Alte Welt" (Akt III) abgenommen
- Rolle designer: vier Fassungen (Claude V1 und V1+, Codex V2 und V3), gewählt Codex V3 nach sieben Runden (Schwächen, Animationen, Wolken des Anfangs).
- Export `docs/design/export/alte-welt/`, Bauvorlage `elemente/Start-Alte-Welt.md`, Index 2l-3; noch kein Einbau.
- Lehre: Scratchpad wird beim Neustart geleert; Entwürfe sofort sichern (Codex-Stand per Protokoll wiederhergestellt, Claude-Quellen verloren).

### 2026-12-20 · Alte Welt (Akt III) auf dem Testserver
- Entdecktes Siegel öffnet die Insel aus Export 2l-3 mit 27 Animationen und Standbild bei reduzierter Bewegung.
- Sechs gesperrte Orte, Karawanenrast ohne Wolke mit „Bald spielbar“. Götterberg mit versetzter Wolkenbank aus dem Export.
- Unit-Lauf: 1297 grün, zwei Server-Tests durch Sandbox blockiert. Browserprüfung offen.
### 20.12. Story-Brief Akt III
- Rolle orchestrator: `briefs/akt-3-story.md` mit Ablauf und 13 Tafeltexten (Alva, Karawanenführerin, Oger-König, Orogas), Status zur Freigabe.
### 20.12. Brief Akt III: Nyktar und neue Gegner
- Rolle orchestrator: /grillme, Brief `briefs/akt-3-nyktar.md`, Idee B-384.
- Endboss Nyktar (Gott der Nacht, versöhnt), Bote Hermion, 5 neue Gegner, Plünderer entfallen.
- Nur Doku, kein Code.

## 20.12.2026 · orchestrator · /grillme Gegner Akt III
- Brief gegner-akt-3.md, Idee B-385; Fähigkeiten der 4 Gegner geklärt, Look nachtblau.
- Nächster Schritt: /design Gegner.

## 20.12.2026 · orchestrator · Backlog aufgeräumt
- B-381a/b, B-382, B-383 nach Archiv (fertig, PR #453); B-372, B-373 Bearbeiter codex.

## 20.12.2026 · orchestrator · Akt III: bekannte Gegner gemischt
- Briefe akt-3-nyktar.md und gegner-akt-3.md: bekannte Gegner in Wellen gemischt, Farben hell/dunkel.

## 20.12.2026 · designer · Gegner Akt III (B-385)
- 6 Bauvorlagen Gegner-* und SVGs in docs/design/export/gegner-akt3/, Index ergänzt; 2 Runden (hell/dunkel gemischt).
- Entwurf abgenommen; nächster Schritt Einbau Karawanenrast (Testserver).

## 2026-12-20 B-386 Karawanenrast grauer Weg
- developer: DRAFT_MAPS.caravan (nur /test.html), Steinhand 9 Kacheln, 6 Laternen (lanterns, nicht bebaubar, gestrichelter Kreis im grauen Rendering), Test in game.test.js; npm test grün

## 20.12.2026 · designer · Karawanenrast Entwurf (Akt III)
- 2 Runden, abgenommen; Export docs/design/export/karawanenrast/, Bauvorlage, Index 2l-4; 28 neue Hindernisse in DRAFT_MAPS.caravan (173 Bauplätze ohne Laternen).
- Testgrenzen der Probestrecke angepasst (Steinhand 12–16, Bauplätze >= 150). Einbau B-387 in neuer Sitzung. Tokens designer ca. 580k (über Richtwert).

## 2026-12-21 B-387 Karawanenrast gemalte Karte
- claude: Szene, Lichtkreise und 11 Figuren als `src/scenes/caravan-scene.js` (Generator `tools/gen-karawane-scene.mjs`), Bewegung und Sandtreiben `src/painted-caravan.js`, Theme an `DRAFT_MAPS.caravan` (Fahne unten, [0,13]); nur /test.html.
- Screenshots 1280/1920/2560/844 gleichen dem Entwurf, keine Konsolenfehler; Test `tests/caravan-optik.test.js`; npm test grün, e2e grün (ein Ausreißer wave-warning, allein grün).
- Krebspanzer und Riesenkrug lesbar genug, keine Nachzeichnung nötig.

## 2026-12-21 B-387 Karawanenrast Feinschliff nach Spieltest (Mensch)
- Lichtkreise dezenter (0,28), Sandkörner statt Striche, Sandnebel, Dunstschleier, Sandsturm alle 50 s, Aufklaren danach; alles nur Optik in `painted-caravan.js` und `CARAVAN_MOTION`.
- Handy und reduced motion: kein Sand, Nebel, Sturm; Schleier bleibt. npm test grün.

## 2026-12-21 B-387 Karawanenrast live (Mensch: "live schalten", Umfang: spielbar auf der Insel)
- `MAPS.caravan` (aus DRAFT_MAPS), `OLD_WORLD_ROUTE`, Insel-Schild klickbar, frei nach Albtraum-Sieg am letzten Ort von Akt II (`isMapPlayable`); `world: 'alte-welt'` hält sie aus Kapiteln und WORLD_ROUTE.
- Neu festgelegt (ungetestet, Spieltest des Menschen): Horde `CARAVAN_HORDE` (Schwerpunkt Skelett), Klagegeist ab Welle 9, Story-Tafeln Alva, Musik vorerst Erntefest-Titel.
- Tests angepasst, nicht abgeschwächt: Hindernisse 52, Tor-Nähe (Säule), Horde-Namen, Alte-Welt-Siegel, Sternkonto, e2e-Fixtur "completed", Sperrzähler im Dropdown; Karawanenrast-Test auf MAPS.

## 21.12. Atlas: neue Insel der Alten Welt (B-387)
- designer lieferte neue Atlas-Miniatur (welt2-entdeckt/nebel/nebelrand, motion.json) mit Karawanenrast-Hand, Orten, weiter weg vom Lindenreich; Anker in WORLDS_ATLAS angepasst.
- Selbst geprüft bei 1280/1920/2560/844, beide Zustände (entdeckt, Nebel). npm test 1309/1309.
- Hinweis: welt2-nebel.svg 1,0 MB, welt2-entdeckt.svg 0,8 MB (Wolken doppelt); bei Bedarf schlanker machen.

## 21.12. e2e schneller
- Messung je Datei (lokal, ~600 s gesamt): wave-row 55 s, handy 48, wave-warning 42, einstieg 33, ring 30, screens 29. CI-Shards 87–175 s (ungleich), Container-Start 20–29 s je Job.
- Feste Wartezeiten in wave-row und wave-warning gekürzt (Prüfungen unverändert): 55→36 s, 42→34 s.
- Offen (nur Mensch, ci.yml): Shards nach Laufzeit statt nach Dateireihenfolge verteilen, z. B. 6 Shards oder Dateien nach Gewicht.

### 2026-12-21 – agent/nacht-2026-12-21
- Nachtlauf: B-376 bis B-378 ins Backlog (B-378 blockiert, durch B-383 fast vorhanden), Konzepte Honigtal und Regenmühle, Vorschläge B-388 bis B-392.
- Kein Bau, keine Auto-Freigabe (Vorrat 3 oder mehr). `npm test` grün. Subagents: ideator 1.

## 22.12. Endlos-Tests gelöscht (Mensch: Endlos kommt nicht mehr)
- Gelöscht: tests/endless/, tests/e2e/endlos/, tests/balance/endless*.test.js, Skript test:endless. Endlos-Spielcode bleibt (noch per Testseite und ?endlos erreichbar).
- Albtraum-Tests bleiben: Akt II läuft im Code als Modus 'nightmare'.

## 22.12. Endlos-Spielcode entfernt (Mensch: Endlos kommt nicht mehr)
- Modus 'endless', Bonus-Wahl, Zinsen, Lauf-Speichern (endless-save.js), Rekorde/Abzeichen, ?endlos, toter Endlos-CSS und die Zeile in CLAUDE.md/AGENTS.md entfernt.
- Unverändert geprüft: alle Wellen, Gegnerwerte und Gold jeder Karte (Normal und Akt II) vorher/nachher identisch. npm test 1302/1302, e2e 227/227.
- Endlos-Teile aus bestehenden Unit-Tests und tests/balance/sim.js entfernt. Alte Endlos-Einträge in Spielständen werden beim Laden verworfen.

### 2026-12-22 – Codex-Bau-Schicht – B-377 Weltkarten-Klickton
- Offene Orte spielen „worldPick“, gesperrte „worldLocked“. Der Atlas zeigt auch nach der Rückkehr aus der Alten Welt die richtige Ortstafel.
- Prüfung: Unit- und Browser-Tests grün. Den im Review gefundenen Atlas-Randfall nachgebessert und im Browser bestätigt.
- Tool-Aufrufe je Agent ungemessen (Auditprotokoll fehlt). B-365 läuft bereits in PR #485. B-372, B-373 und B-375 bleiben offen.
## 2026-12-22 · Aufräumen 1/3 · Überholte Ideen ins Archiv
- Ergebnis: 51 gebaute, verworfene, ersetzte oder überholte Einträge aus `docs/IDEEN.md` nach `docs/archiv/IDEEN-aussortiert.md` verschoben (80 bleiben). Nichts gelöscht; die lokale Rest-Datei `cmp.html` entfernt.
- Entscheidung: Mensch 22.12. (Pakete 1 bis 3 freigegeben).

## 2026-12-22 · Aufräumen 2/3 · Tote Dateien
- Ergebnis: `src/nm-maps/flow.js` (nirgends geladen) und 71 Vorschaubilder in `docs/design/` (rund 35 MB, nirgends mit Namen genannt) gelöscht.
- Entscheidung: Mensch 22.12. (Pakete 1 bis 3 freigegeben).

## 2026-12-22 · Aufräumen 3/3 · Weltgrafiken nach assets/
- Ergebnis: Die zur Laufzeit geladenen Grafiken liegen jetzt in `assets/welten/` statt in `docs/design/export/` (Entwurfsquellen der Alten Welt bleiben dort). In drei Tests nur die Pfade angepasst.
- Folge: `export/alte-welt/vorschau.html` und `quelle/` finden die verschobenen Dateien nicht mehr am alten Ort.

## 2026-12-22 – Weltkarte: Steinhand wie auf der Karawanenrast
- Ort Karawanenrast auf der Insel "Die Alte Welt" zeigt jetzt die Steinhand samt Unterarm aus der Kartenszene; Zelte, Fackeln und Medaillon unverändert.
- Nur Optik (`assets/welten/alte-welt/orte/karawanenrast.svg`), `npm test` 1302 grün, im Browser angesehen.

## 2026-12-22 · Fix · Rahmen "Karte der Welten" und kompakte Karte "Heute"
- Ergebnis: Rahmen als 9-Teile-Grafik ohne Verzerrung; Tagesserie zählt beim ersten sichtbaren Anzeigen der Startseite (Variante A), Karte öffnet nur über den Chip, "Abholen" entfällt, `src/daily.js` unverändert.
- Entscheidung: Mensch 22.12. (Spiel-Logik und Tests in `tests/daily.test.js` freigegeben); npm test 1305 und e2e 228 grün.
## 2026-12-22 · B-393 · Brief "Horden mit Formation und Konter" (orchestrator)
- Ergebnis: fertig (nur Doku), Branch agent/brief-formationen.
- Entscheidungen: Mensch per /grillme: Formationen ab Welle 4, härtere Konter je Karte samt neuer Resistenzen, Frost nicht überall Pflicht, Verlust ohne Anpassung ab Mitte, Pilot Eiswelt und Vulkan.

## 2026-12-22 · B-362 Nachbesserung · Pfad B schwächer (Laser, Kettenblitz, Giftmeister)
- Ergebnis: fertig, offen bis zum Spieltest (nicht gemergt), Branch agent/b-ausbau-schwaecher.
- Entscheidungen: Mensch 22.12. „deutlich“: Laser alle in der Linie mit 20 % weniger Schaden, Kette Schaden 1,6 / Reichweite 2,4 / Abfall 0,9, Gift 6 Dosen und Deckel 2,5 %; drei Tests angepasst.

## 2026-12-22 · B-362 Nachbesserung · Gletscherherz schwächer
- Ergebnis: fertig, offen bis zum Spieltest (nicht gemergt), Branch agent/gletscherherz-schwaecher.
- Entscheidung: Mensch 22.12.: Flächen-Einfrieren zu stark, jeder 4. statt jeder 2. Treffer; zwei Tests auf den neuen Wert angepasst.

## 2026-12-22 · B-393 · Formationen und Resistenzen, Pilot Eiswelt und Vulkan (orchestrator)
- Ergebnis: fertig, offen bis zum Spieltest (nicht gemergt), Branch agent/horden-formationen.
- Entscheidungen: Trolle ohne neue Resistenz (Mensch: schon die stärksten). Werte ungetestet. Drei Horden-Prüfungen gelten für Formationskarten nur noch bis Welle 3 bzw. ohne "eine Kolonne".
- Nachtrag (Mensch 22.12.): Schild-Zeichen auf allen Karten für brechbaren Schutz; Schildbruch hebt bei Schildträgern die Sprengfestigkeit auf.
- Nachtrag (Mensch 22.12.): leichte Gegner sterben zu leicht. `LIGHT_HP` ab Welle 4 auf allen Karten: Flitzer 1,6, Fledermaus 1,5, Goblin 1,3 (ungetestet); Leben-Erwartungen in den Tests um den Faktor ergänzt.

## 2026-12-22 · B-394 · Akt II so schwer wie Akt I (orchestrator)
- Ergebnis: fertig, offen bis zum Spieltest (nicht gemergt), Branch agent/horden-formationen.
- Entscheidungen: `NIGHTMARE.active: false` (Gold, Leben, Gegner, Wellenzahl wie Akt I); Werte bleiben für die spätere Extra-Herausforderung. Bestehende Albtraum-Tests schalten sie ein.

## 2026-12-22 · Totengräber: Hügel am Eingang, mehr Leben (orchestrator)
- Wunsch des Menschen: HP 200 -> 450; auf allen sechs Karten liegt ein Grabhügel 2 bis 4 Kacheln hinter dem Eingang (fork: je einer an beiden Eingängen), weiter 3 Hügel je Karte.
- Tests angepasst (HP-Wert, fork-Hügel darf auf dem Zweitweg liegen, Schild-Test ohne Hügel an der Teststelle), neuer Test "Hügel gleich am Anfang". Spieltest offen.

## 2026-12-22 · Fix · e2e "Tageskarte: Serie zählt beim Laden" rot in der CI
- Ursache: Kurzmeldung (2,5 s) war auf dem langsamen Runner schon gelöscht, bevor der Test las; im Spiel nichts geändert.
- Fix: Test schreibt die Meldung beim Erscheinen mit und verlangt weiter genau "Tag 1 gezählt" (Mensch 22.12.).

## 2026-12-22 · Fix · Alva schaut seltener besorgt (orchestrator)
- Wunsch des Menschen: Standard vor Karten und bei Gegner-Erklärungen ist jetzt freundlich (vorher besorgt); auch Einstieg schritt2 und Niederlage früh/spät.
- Besorgt bleibt: Küstenwache vor dem Start, Niederlage mitte/Boss/Albtraum. npm test 1318 grün.

## 2026-12-22 · Giftmeister gegen Bosse schwächer (agent/giftmeister-boss)

- Mensch: Endbosse zu schwach, weil das %-HP-Gift zu stark ist. `bossPctFactor` 0,3 auf 0,1 (Stufe 3 gegen Bosse höchstens 0,9 % statt 2,5 % max. HP je s).
- Normale Gegner und Sockelschaden unverändert; Spieltest des Menschen entscheidet.

## 2026-12-22 · Fix · Steinhand auch in der "Karte der Welten"
- Ursache: #501 hatte nur die Insel-Ansicht geändert; `welt2-entdeckt.svg` und `welt2-nebel.svg` enthielten die alte Hand als eingebettete Kopie.
- Ergebnis: beide Dateien zeigen die Steinhand der Karte; npm test 1318 grün, gerendert angesehen.

## 2026-12-22 · Design · Alva im Olivenhain für Akt III
- Der Mensch hat Olivenhain als Akt-III-Outfit gewählt. Vier Gesichtsausdrücke mit ImageGen ergänzt, Outfit und Handpose beibehalten.
- Karawanenrast zeigt Staunen vor dem Start und Nachdenklichkeit nach dem Sieg. Weitere Einsätze stehen im Story-Brief; die Texte bleiben in Freigabe.
- Transparente WebP-Dateien, Story-Wechsel auf Desktop und Handy quer geprüft. `npm test`: 1319 grün.

## 2026-12-22 · Design · Alva lacht im Olivenhain-Outfit
- Auf Wunsch ein sechster Ausdruck mit offenem Lachmund und geschlossenen Lachaugen, mit ImageGen nach der gewählten Vorlage.
- Als `olivenhain-jubelnd` im Porträtset registriert und im Story-Brief für das Akt-III-Finale vorgesehen.
- `npm test`: 1319 grün.

## 2026-12-22 · Optik · Olivenhain auf der Karawanenrast
- Freundliches Porträt als Standard für Akt-III-Tafeln und Gegner-Erklärungen ausgewählt.
- Karawanenrast zeigt Jubel beim Sieg, Besorgnis bei Niederlage und Nachdenklichkeit bei den leuchtenden Runen auf der Tafel nach dem ersten Sieg.
- Einstieg, Sieg, Niederlage und Tafel nach dem Sieg in Chromium auf Desktop und Handy quer geprüft. `npm test`: 1320 grün.

## 2026-12-22 · Optik · Alva in Akt I und II im Lindenpfad-Outfit
- Codex-Porträts (freundlich, besorgt, jubelnd, mit Haarspange) als WebP ersetzen die Vektorbilder; Akt III bleibt Olivenhain.
- Einstieg und Akt-II-e2e grün (8/8), Screenshots 1280 und 844 geprüft.
- `npm test`: 1 Fehler schon auf main (Karawanenrast-Test erwartet noch "besorgt", #506 machte "freundlich" zum Standard).

## 2026-12-22 · B-394, B-376, B-391 · Brief Albtraum mit Fluch je Karte
- Ergebnis: fertig (nur Doku), Branch agent/brief-albtraum-fluch. Rolle: orchestrator, per /grillme.
- Entscheidungen (Mensch): Haken statt Sterne und Bronze/Silber/Gold in Akt I und II; Albtraum nach dem ersten Sieg wählbar, mit Fluch je Karte; Medaille und Goldmedaille. B-376 und B-391 entfallen, weil es keine Sterne mehr gibt.
- Offen: Freigabe zum Bau, Belohnung für Goldmedaillen, Flüche der übrigen Karten.

## 2026-12-22 · B-394 (Schritt 1) · Haken statt Sterne und Abzeichen
- Ergebnis: fertig, Branch agent/haken-statt-sterne. Rolle: orchestrator. Akt I und II zeigen "geschafft"; alte Spielstände bleiben erhalten.
- Tests: npm test 1318 grün, test:e2e 232 grün. Tests zu Sternen und Abzeichen auf den Haken umgestellt oder entfernt (Mensch 22.12. freigegeben).
- Entscheidungen: Speicherfeld `stars` bleibt (> 0 = gewonnen). Medaillen-Bildschirme und Gold-Anzeige ruhen hinter `NIGHTMARE.active` für den späteren Albtraum.
- Offen: Merge durch den Menschen; Nacht-Look und goldene Türme sind vorerst nicht neu freischaltbar.

## 2026-12-22 · B-394 (Schritt 2) · Wiese im Albtraum mit Fluch Nebel
- Ergebnis: fertig zum Spieltest, Branch agent/wiese-nebel, Entwurfs-PR, nicht gemergt. Rolle: orchestrator.
- Tests: npm test 1329 grün; e2e (9 betroffene Dateien) 104 grün, 1 rot: tests/e2e/albtraum.test.mjs verlangt, dass auf der Wiesen-Tafel kein "Albtraum" steht. Änderung entscheidet der Mensch.
- Entscheidungen: Schalter `curse` getrennt vom Modus; Medaillen in `progress.cursed`, altes Albtraum-Gold zählt als Goldmedaille.
- Offen: Spieltest (Werte ungemessen), Entscheidung zum roten Test, Merge durch den Menschen.

## 2026-12-22 · B-394 (Schritt 2) · Prüfung zum Albtraum-Knopf angepasst
- Ergebnis: fertig, Branch agent/wiese-nebel, PR #512 (Entwurf, nicht gemergt). Rolle: orchestrator.
- Tests: npm test 1329 grün; tests/e2e/albtraum.test.mjs 13 grün.
- Entscheidungen (Mensch): Die Wiesen-Tafel darf "Albtraum" nur in Fluchzeile und Knopf zeigen; für den Rest gilt die alte Prüfung weiter.

## 2026-12-22 · Werkzeug · Wochenbericht aus dem Ledger
- Ergebnis: fertig, Branch agent/wochenbericht. `npm run wochenbericht` (`tools/wochenbericht.mjs`): Überblick, offene Punkte, Entscheidungen des Menschen, Einträge je Tag.
- Tests: neu `tests/wochenbericht.test.js`, npm test 1326 grün; mit KW 51 und KW 52 des echten Ledgers ausgeführt.
- Entscheidungen: ohne Agent SDK und ohne KI, weil neue Abhängigkeiten eine Rückfrage brauchen und der Bericht so immer gleich ausfällt.

## 2026-12-22 · B-394 (Schritt 2) · Bronze, Silber, Gold und Fluch-Schild im Spiel
- Ergebnis: fertig, Branch agent/wiese-nebel, PR #512 (Entwurf, nicht gemergt). Rolle: orchestrator.
- Tests: npm test 1337 grün; e2e (8 betroffene Dateien) 101 grün. Die neuen Medaillen-Tests in tests/curse.test.js auf drei Stufen umgestellt.
- Entscheidungen (Mensch, nach dem ersten Test): Schwierigkeit passt. Drei Stufen statt zwei; Schild im Spiel erklärt den Nebel.

## 22.12.2026 – Ort-Tafel: „Albtraum-Fluch“ (B-394)
- Die Fluchzeile sagte nur „Fluch Nebel“, ohne Bezug zum Albtraum (Mensch mit Screenshot). Jetzt „Albtraum-Fluch Nebel:“.
- npm test und e2e albtraum grün, Tafel bei 1280x800, 844x390, 740x360, 667x375 ohne Scrollen.

## 22.12.2026 · orchestrator · B-395 Aufbruch in die Alte Welt (Branch agent/aufbruch-alte-welt)
- Drei Bilder und Kartenschiff von Codex (ImageGen), Alva in Bild 3 neu gezeichnet (Fassung A); Übergang in `src/voyage.js`, Route vom Vulkan zur Karawanenrast, `voyageSeen` im Spielstand.
- Tester: 3 Befunde behoben (doppeltes Enter, offene Vulkan-Tafel zuerst, Testseiten-Knopf), Reviewer APPROVE. `npm test` 1346 grün, e2e voyage/testpage/akt2-story/screens 45 grün. Mensch hat live freigegeben (22.12.).
## 22.12.2026 – Albtraum-Flüche für neun Karten (B-394)
- Wiedergänger, Frost, Gluthitze, Wenige Hände neu, Nebel auch auf der Küstenwache; Werte in CURSES, ungemessen. Optik in src/render-curse.js.
- Fluch steht grün im Spiel, Gold-Ziel dort entfällt (curseGoalView samt Testzeile entfernt, Wunsch des Menschen). Tests zu "nur die Wiese hat einen Fluch" auf die neue Verteilung umgestellt.
- Merge auf Wunsch des Menschen nach grüner CI, Spieltest offen.

## 2026-12-22 · Optik · Karawanenführerin zeigt Reue in Akt II
- Mit ImageGen neu gezeichnet. Gesicht in Dreiviertelansicht und Handhaltung am Gurt überarbeitet, Violett und Gold aus der bisherigen Figur übernommen.
- Ernst auf den Pirateninseln, in der Zwergenmine und am Glutfels. Reumütig nach dem Erntefest und vor der Wiese.
- Lindenpfad-Porträts aus main übernommen und im Spiel geprüft. Beide Akt-II-Ausdrücke in Chromium auf Desktop und Handy quer geprüft. `npm test`: 1341 grün.

## 2026-12-22 · Optik · Karawanenführerin auch in Akt I neu
- Frohen Ausdruck mit ImageGen aus derselben Figur wie für Akt II gezeichnet. Beide alten Spielporträts durch das neue Set ersetzt.
- Akt-I-Tafel nach dem Sieg auf der Wiese und beide Akt-II-Ausdrücke in Chromium auf Desktop und Handy quer geprüft. `npm test`: 1341 grün.

## 22.12. Akt-III-Musik (agent/akt3-musik)
Karawanenrast und Insel "Die Alte Welt" spielen "Ancient greek inspired folk" (Moonpub, Pixabay-Lizenz, KI-markiert; Mensch geladen). Ungenutzter Vorratstitel "Harvest Season" entfernt (20-MB-Grenze). Unit-Tests 1347 grün; Hörprobe durch den Menschen offen.

## 2026-12-22 · Design · Alvas Sommerentwürfe
- Drei neue Halbfiguren mit eigenem Outfit und eigener Frisur: Olivenhain, Küstenwind und Abendsonne.
- Mit ImageGen nach Alvas Vorlage gezeichnet, Handposen gesichtet, transparente PNGs in `docs/design/export/erzaehlerin/sommerentwuerfe/` abgelegt.
- Entwürfe zur Auswahl. Spielcode unverändert. `npm test`: 1318 grün.

## 2026-12-22 · Design · Alvas Lindenpfad-Outfit für Akt I
- ImageGen-Entwurf mit tief gebundenem Pferdeschwanz, beerenrotem Band, grüner Lindenweste und Leinenhemd.
- Freundlichen Grundausdruck und ruhige Handpose als Vorlage verwendet. Transparenter Entwurf in `docs/design/export/erzaehlerin/akt-1-entwurf/`.
- Zur Auswahl. `npm test`: 1318 grün.

## 2026-12-22 · Design · Haarspange für Alvas Lindenpfad-Outfit
- Kleine Messingspange mit zwei Lindenblättern über dem Ohr mit ImageGen ergänzt.
- Variante als transparentes PNG unter `docs/design/export/erzaehlerin/akt-1-entwurf/alva-lindenpfad-haarspange.png` gespeichert.
- `npm test`: 1318 grün.

## 22.12. Alte Welt anklickbar, Akt III, Home-Musik (agent/alte-welt-klick)
Auf der Karte der Welten ist jetzt die ganze Alte Welt anklickbar (vorher nur das Siegel); der Akt-Schalter hat "Akt III" (auch auf der Insel, zum Zurückwechseln).
Sind Akt I und II echt geschafft, läuft auf dem ganzen Startbildschirm die Akt-III-Musik (Wunsch Mensch). Tests: je ein Unit- und e2e-Test neu; Hörprobe durch den Menschen offen.

### 2026-12-22 · orchestrator · Spieltitel "Alva's Light – Tower Defense" und neues Icon
- Titel in Tab, Manifest, Handy-Name, Drehhinweis und Testseite; "Das Lindenreich" bleibt Name der Insel.
- Icon Wachturm mit Alvas Laterne (designer, Mensch 22.12.); drei e2e-Prüfungen auf den neuen Titel umgestellt.
- Offen: Markenprüfung des Namens (nur kurze Websuche).

### 2026-12-22 – Neues Titelbild Hochformat (designer, orchestrator)
- Drei Entwürfe, Mensch wählt V1 "Die Wacht am Morgen"; nur Hochformat, Bauvorlage docs/design/elemente/Titelbild-Hochformat.md.
- Geprüft: 360/375/390/768 in Chromium und WebKit, npm test, Handy-e2e. Offen: Ansicht auf echtem Handy durch den Menschen.

### 2026-12-22 · orchestrator · Tab-Icon lesbarer
- Turm mit Laterne war bei 16 px ein Fleck; Tab-Icon jetzt nur die Laterne, dunkel auf Gold (Mensch 22.12.). Handy-Icon unverändert.

### 2026-12-22 – Karte der Welten: Ortsnamen der Alten Welt
- Namen nur noch für aufgedeckte Orte (bisher Karawanenrast), Schrift von 41 auf 28 Szene-Einheiten.
- Branch `agent/welten-ortsnamen`; ein Test in `tests/worlds.test.js`, `npm test` 1349 grün, Screenshot geprüft.

### 2026-12-22 – Karte der Welten: Götterberg halb unter Wolken
- Zwei Kopien der vorhandenen Wolkenbank in `welt2-entdeckt.svg` (Wunsch Mensch); Insel-Ansicht unverändert.
- Branch `agent/goetterberg-wolke`; Screenshot geprüft, `npm test` ausgeführt.

## 22.12. Fix: Karawanenrast wie ein Ort in Akt I/II (Orchestrator)
Orts-Knopf mit Ring um die Steinhand, Fahne, Blase und Schild an der Hand, Tafel daneben statt mittig, Weiter-Knopf und Zähler auch in Akt III.

## 22.12. Akt III auf den Unterbau von Akt I/II, Fluch Karawanenrast (Orchestrator, Mensch: ja)
Reiseweg, Siegesfahne, Banner, Tasten und Freischaltung je Welt; Karawanenrast mit Fluch Gluthitze (Werte ungetestet).
curse.test.js: caravan in die Fluch-Liste ergänzt. Offen: Wolke löst sich auf und Wagen ab dem zweiten Ort.

## 23.12. Akt III: Gegner neu (Brief), Laternen raus (Orchestrator)
Brief akt-3-pruefung.md (B-396): Sagenwesen statt Schattengefolge. Karawanenrast ohne Laternen (Wunsch Mensch): 6 Kacheln wieder bebaubar, Laternen-Code weg.
Tests: Laternen-Prüfungen in game.test.js und caravan-optik.test.js entfernt (Gegenstand entfällt). npm test 1351 grün, e2e 240 grün.

## 23.12. Akt III: Entwurf der neun Gegner (designer)
Fläche XhdcuGgxLajYRR9fKsjGar, SVG in docs/design/export/gegner-akt3-pruefung/, Vorlage Gegner-Akt-III (B-396). Satyr in Runde 2 neu (am Handy nicht erkennbar).
Offen: Freigabe Mensch. Satyr und Hoplit bleiben beide (Mensch). Nichts eingebaut.
## 23.12. Akt III: Brief Endbosse (orchestrator)
Brief akt-3-endbosse.md (B-397): Zerberus und Talos statt Oger-König/Nekromantin. Satyr und Hoplit bleiben beide. Nur Doku.

## 23.12. Akt III: Entwurf der Endbosse (designer)
Fläche 1uWoqXmwT5DkuWuNVTze4t, SVG in docs/design/export/gegner-akt3-bosse/ (B-397). Runde 2: auf Wunsch furchteinflößend, Talos ohne Rüstung bleibt erkennbar.
Offen: Freigabe Mensch, Größe (ca. 3 Kacheln) am Spiel prüfen. Nichts eingebaut.

## 23.12. Akt III: Rollen neu (designer, Mensch)
Endbosse Zyklop und Medusa (größer, mit Effekten); Talos und Zerberus (erste Fassung) als normale Gegner; furchteinflößende Fassung verworfen und entfernt. Fläche XhdcuGgxLajYRR9fKsjGar.
Offen: Freigabe Mensch.

## 23.12. Akt III: Gegner aus Akt I (orchestrator)
Brief: Panzerkäfer, Fledermaus, Glutling, Irrlicht werden übernommen (Mensch). Skelett und Goblin-Abwandlungen offen. Nur Doku.

## 23.12. Akt III: keine Skelette (orchestrator)
Brief: Skelette kommen nicht in Akt III (Mensch); Karawanenrast braucht beim Einbau neuen Schwerpunkt. Nur Doku.

## 23.12. Akt III: Amazone und zwei Priester (designer)
Amazone statt Schildträger, Heilpriesterin statt Schamane, Orakel-Priester statt Magier; Fläche XhdcuGgxLajYRR9fKsjGar (14 Figuren). Offen: Freigabe Mensch. Nichts eingebaut.

## 23.12. Akt III: Besetzung Karawanenrast (orchestrator)
Brief: Besetzung festgelegt, Schwerpunkt Minotaurus. Einbau in neuer Sitzung, nur Testserver. Nur Doku.

## 2026-12-23 · Karawanenrast: neue Besetzung (nur Testserver, PR offen)
- Hoplit, Satyr, Zentaur, Golem, Amazone, Minotaurus (Sturm), Zyklop, Medusa (versteinert); Alva erklärt die neuen. Werte ungetestet (Spieltest Mensch), Entscheidungen im Brief akt-3-pruefung.md.
- Tester bestanden, Reviewer 1 Muss (Medusa ohne Schild-Kugel), behoben. game-wail ohne Karawanenrast, Stierherde statt Sandläufer in WAVE_FOCUS.
- Tool-Aufrufe (auch parallele Sitzungen möglich): {"main":2,"developer":54,"reviewer":12,"tester":23}

## 2026-12-23 · Karawanenrast: Nachbesserung nach Spieltest (PR #535, nur Testserver)
- Ohne Satyr und Käfer; Medusa stärker und sichtbar; Amazonen doppelte Leben mit Schild-Kreis; Formationen und Resistenzen wie Eiswelt; Musik lauter. +10 % Leben gewählt und gleich wieder entfernt (Mensch).
- npm test 1371, e2e 240 grün; Review ohne offene Muss-Punkte. Offen: Spieltest, Schild-Kreis und Schriftzug im Design-System nachtragen.

## 23.12. Eiswelt ohne Glatteis (orchestrator)
Mensch: Eiswelt in Akt I zu schwer. Karten-Modifikatoren (Kanone 0.95, Frost 0.7, Verlangsamung 0.85) und Karten-Text entfernt; gilt auch für Akt II (B-394).
Tests: Modifikator-Mechanik läuft jetzt auf einer Testkarte, keine Prüfung gestrichen. Spieltest offen.

## 23.12. Formationen und Resistenzen auf allen Karten (orchestrator)
Mensch: wie Eiswelt/Vulkan auf alle Karten in Akt I bis III und künftige, je Karte andere Formationen; Wiese bleibt klassisch. Neu: Sturmbock, Geleitzug, Wechselschritt.
Test verlangt für jede neue Karte eigene Folge und Resistenzen. Werte ungetestet, Spieltest offen; nur Testserver, nicht selbst mergen.

## 2026-12-23 · Karawanenrast + Gift/Laser: Mensch gibt Live-Gang frei (PR #535)
- Zusätzlich auf allen Karten: Giftmeister-Deckel 1,5 % (Gegner) / 0,5 % (Bosse) je Sekunde; Laserlanze je weiterem Gegner 20 % weniger; Amazone 225, Medusa 2500 Leben. Stand aus #536/#537 eingeholt, Karawanenrast behält die gespielte Formationsfolge.
- Entscheidung Mensch: ganzen PR bei grüner CI mergen; Werte teils ungespielt. Review APPROVE. Offen: Schild-Kreis und "Versteinert!" im Design-System nachtragen.

## 23.12. Karawanenrast: Amazonen schwächer (orchestrator)
Mensch: Amazonen zu stark. Leben 2,5-fach → 1,8-fach (225 → 162 Basis), Schild und Resistenzen unverändert.
Dazu rund ein Viertel weniger Amazonen in ihrer Sonderwelle (Welle 14: 40 → 30), dafür Golems, Zentauren und Hopliten. Testwert entsprechend angepasst (vom Menschen gewählt). Spieltest offen.

## 2026-12-23 Home-Musik als Reihenfolge
- Home spielt The Bard's Tale, Harvest Season, Exploration nacheinander (auch nach Akt II; die Insel Alte Welt behält Akt-III-Musik).
- 20-MB-Grenze bleibt (Mensch): die drei Titel sind HE-AAC 40 kbit/s; frei sind noch rund 0,3 MB.
- tests/screens.test.js: menuView erwartet nach Akt II jetzt die normale Menümusik (gewollte Änderung).

## 23.12.2026 · B-396 · Restliche Akt-III-Gegner und Gegnerbuch (orchestrator)
- Neu: Hydra (heilt sich, Gift stoppt das), Harpyie (fliegt), Talos (Ferse: Rüstung weg, schneller), Zerberus (je verlorenem Kopf schneller); nur Aussehen: Satyr, Heilpriesterin, Orakel-Priester. Alle mit Figur, Alva-Text und Bucheintrag.
- Werte ungetestet. Noch auf keiner Karte; Testseite hat "Gegner rufen". Neuer Test `tests/game-akt3.test.js`, keine alten Tests geändert.
- Offen: Spieltest und Merge durch den Menschen; Besetzung, Formations-Rang (`HORDE.rank`) und Karten-Aussehen kommen mit den nächsten Akt-III-Karten.

## 23.12.2026 · B-398 · Straße der Riesen, grauer Weg (orchestrator)
- `DRAFT_MAPS.giants`, nur /test.html: Kreuzweg (Mensch: neu, mehrere Ein- und Ausgänge): 2 Eingänge, 2 Ausgänge, gemeinsames Stück zwischen den Statuenfüßen. Besetzung Akt III wie Karawanenrast, dazu Talos (Horde ungetestet). Ohne Balancing; npm test grün, kein e2e. Freigabe des Wegs offen.

### 2026-12-23 · Straße der Riesen eingebaut (nur Testseite)
Gemalte Fassung 1 mit leichtem Sandtreiben, 16 neue Hindernisse (166 Bauplätze), Talos 1,5-fach gezeichnet (nur Optik). Branch `agent/strasse-der-riesen-grau`, kein PR.
npm test 1387 grün, e2e nicht gelaufen. Offen: Spieltest, Tokens `giants-*` in TOKENS.md, leeres Karten-Feld oben im Testmodus, Fassung 2 für die nächste Karte.

## 23.12. Straße der Riesen live auf der Insel (developer)
`MAPS.giants`, zweiter Ort der Alten Welt nach Sieg auf der Karawanenrast; Wolken über der Statue weichen; Story-Tafeln, Musik; Karawanenrast-Texte ohne Schatten. Neue Szene (76 Hindernisse), eigene Sonderwellen mit Talos, Hermion spricht die Anfangs-Tafeln; veraltete Tests auf den Stand gebracht (Mensch: ja).

### 23.12. Karte der Welten: Wolken wie auf der Insel
- Die Weltkarte blendet die Wolken freigeschalteter Orte der Alten Welt aus, zeigt deren Namen und deckt wie die Insel den Götterberg ab.
- Geprüft: npm test, e2e voyage/screens, Screenshots Insel gegen Weltkarte.

### 23.12. Karte der Welten: Schein folgt der Küste
- Der ovale Hover-Schein ragte über die Inseln hinaus; jetzt leuchtet die Küstenlinie (beide Inseln).
- Geprüft: npm test, e2e voyage/screens, Screenshots mit Zeiger auf beiden Inseln.

### 23.12. Straße der Riesen: mehr Kopfgeld (orchestrator)
- Spieltest des Menschen: etwas zu schwer. `MAPS.giants` Kopfgeld x1,2 auf x1,4, Startgold und Wellen unverändert. Spieltest offen.

### 23.12. Spieltest-Werte Akt III (PR #549)
- Straße der Riesen: Kopfgeld x1,4 statt x1,2. Medusa 2200 statt 2500 Leben (überall).
- Unit-Tests und CI grün, Merge auf Wunsch des Menschen; Spieltest läuft weiter.

### 23.12. Straße der Riesen: mehr Sand, leichter Nebel (orchestrator)
- Körner 176 auf 244 je 900 px, Verlauf reicht bis x 1000 statt 750; 30 Sandnebel-Schwaden (nur Desktop, ohne reduced motion), schwächer als Karawanenrast.
- Optik-Test in `tests/giants-optik.test.js` auf die neue Sandgrenze angepasst.

## 2026-12-23 · B-398 · Brief Versunkene Hallen (orchestrator)
- Ergebnis: fertig, Branch agent/brief-versunkene-hallen, nur Doku
- Tests: keine (kein Code)
- Entscheidungen/Abweichungen: per /grillme mit dem Menschen; Götterschalen sind eine neue Mechanik (Abweichung von akt-3.md "keine neuen Mechaniken"), Design in zwei Varianten
- Offen: grauer Weg, Freigabe, Werte im Spieltest

## 2026-12-23 · B-398 · Versunkene Hallen, grauer Weg
- Ergebnis: fertig, Branch agent/hallen-weg (nicht gepusht, nur Testseite über DRAFT_MAPS)
- Tests: npm test 1398 grün (kein E2E, kein Balancing)
- Entscheidungen/Abweichungen: Schwall spült nur den eigenen Steg bis zur Gabelung, Flieger nicht; Schalen laden nur während einer Welle (35 s); Hydra über horde.atLeast
- Offen: Spieltest (Rückspülweite, Ladezeit, Boss-Anteil), Freigabe vor /design

## 2026-12-23 · B-398 · Design Versunkene Hallen gewählt (orchestrator)
- Ergebnis: fertig, Branch agent/hallen-weg (grauer Weg, Schalen-Schaden, Design V1 und V2)
- Tests: npm test 1399 grün (Stand grauer Weg mit Schaden)
- Entscheidungen/Abweichungen: Mensch wählt V2 "Mondwache" (Nacht statt hellem Tag), Runde 2 mit Händen und Wasserfluss aus V1 und mehr Mystik
- Offen: Einbau in neuer Sitzung, Leistung der Nebel und Funken am Handy messen, Werte im Spieltest

## 2026-12-23 · B-398 · Versunkene Hallen, gemalte Optik "Mondwache" eingebaut (orchestrator)
- Ergebnis: fertig auf Branch agent/hallen-weg, nur Testseite, nicht gemergt; Logik und Werte unverändert
- Tests: npm test 1404, test:e2e 240 grün; 844x390 bei 4-fach gedrosselter CPU 0 bis 1 % Bilder über 20 ms (vorher 7 %, Riesen 0 %)
- Entscheidungen/Abweichungen: Figuren vorgerendert; Zeiger über Türmen durchscheinend; grauer Bau bleibt als Ladebild
- Offen: Spieltest; auf dem Handy sind die Wächtergesichter am Feldrand angeschnitten; Test auf echtem Gerät

## 2026-12-23 · B-398 · Versunkene Hallen live (orchestrator)
- Ergebnis: PR offen auf agent/hallen-live (Weltkarte, Story, Beschreibung, Musik, eigene Wellen "Hydra")
- Tests: npm test 1406, test:e2e 240 grün; Leben je Spiel 100,1 % der Straße der Riesen (gerechnet, kein Spieltest)
- Abweichungen: Testtabellen um hallen erweitert (Hindernisse, Wellen-Schwerpunkte, Orte, Ziel-Ausnahme Tempeltreppe)
- Offen: Ja des Menschen zu den neuen Wellen, dann Merge; Spieltest

## 2026-12-23 · B-398 Götter-Dialoge Akt III
- Karawanenrast, Straße der Riesen, Versunkene Hallen: neue Tafeln mit Hermion, Pyrrheus, Brontar, Chionea, Anemor (Mensch); vier Porträts als webp.
- Story je Zeitpunkt jetzt auch als Tafelliste (storyTiles). Tests an die neue Form angepasst; erster Sprecher bei Riesen/Hallen ist nun Brontar/Chionea, keine Prüfung entfernt.
- Offen: Texte für Runenhain, Orakel, Götterberg samt Götterlicht im Brief akt-3-story.md, Einbau mit den Karten.

## 2026-12-24 · Balancing · Stufe-3-Türme etwas stärker
- Ergebnis: fertig, nicht gemergt, Branch agent/stufe3-buff, PR #558
- Tests: npm test 1406 grün, keine Tests geändert
- Entscheidungen: Mensch 24.12. "kleiner Buff" für alle Stufe-3-Türme; umgesetzt als rund 5 % mehr Schaden (Faktor 1,9 → 2,0, Sturmspule 2,1, Kettenblitz 1,7).
- Offen: Spieltest; Merge entscheidet der Mensch.
- Nachtrag (Mensch 24.12. "vor allem Option A"): Pfad A rund 10 % (Faktor 2,1, Sturmspule 2,2), Pfad B rund 5 % (B-Faktoren gesenkt: Giftmeister 1,05, Gletscherherz 1,43, Laserlanze 0,76, Kettenblitz 1,7). Belagerungskanone bleibt bei 2 und steigt um rund 10 %, weil ein Test "mindestens doppelter Schaden" verlangt.

## 2026-12-24 · Sand in Akt III auf Handy und Tablet (Mensch)
- Karawanenrast und Straße der Riesen: Sand, Sandnebel, Sturm (dazu Goldstaub) laufen jetzt auch auf Touch-Geräten; vorher laut Bauvorlage abgeschaltet. reduced motion bleibt ohne.
- Optik-Tests angepasst (caravan-optik, giants-optik): "nur Desktop" heißt jetzt "nicht bei reduced motion". Offen: Ruckeln auf echten Geräten ungemessen.
- Endstand (Mensch 24.12. "Pfad A ca. 6 %, Pfad B ca. 3 %"): Faktor 2,02, Sturmspule 2,12, Kettenblitz 1,65, Giftmeister 1,07, Gletscherherz 1,45, Laserlanze 0,78. Belagerungskanone (2) steigt wie Pfad A um rund 6 % (Test "mindestens doppelter Schaden").
- Korrektur (Mensch 24.12. "nur Option A besser"): nur Pfad A stärker (Faktor 2,02, Sturmspule 2,12, rund 6 %). Pfad B effektiv wie vorher (Giftmeister 1,035, Gletscherherz 1,41, Laserlanze 0,753, Kettenblitz 1,6; Belagerungskanone 1,91, rund +1,5 % wegen Test "mindestens doppelter Schaden"). Ersetzt die Werte oben. Nur lokal, nicht gepusht.


## 2026-12-24 Meteor trifft erst beim Aufschlag
- Wunsch Mensch: Schaden am Ende des Falls (0,28 s nach dem Klick) statt beim Klick; getroffen wird, wer dann im Umkreis steht.
- Bestehende Meteor-Tests nutzen `meteorHit` (Aufschlag sofort), Prüfungen unverändert; ein neuer Test für die Verzögerung.

- 24.12.: Giftanzeige vereinheitlicht (Mensch): nur noch Tropfen, je Dosis einer bis 6 (Reihen zu 3); Dosenpunkte des Giftmeisters entfernt. Branch agent/gift-tropfen.

## 24.12. – Versunkene Hallen: Bauten am Eingang
18 Kacheln links am Eingang gesperrt (Mondschrein, Einbruch), 8 Kacheln Tempeltreppe am Ziel frei (30 Hindernisse, 153 Bauplätze).
Grund (Mensch): Bau zu Beginn reichte zum Sieg. Testwerte angepasst, Tor-Ausnahme jetzt Eingang statt Ziel.
Offen: Spieltest (Start schwer genug? Auffanglinie am Ziel zu stark?).


### 2026-12-24 · Akt III auf Canvas (Flackern auf Handy/Tablet)
- Ursache (vermutet, nicht am Gerät nachgestellt): CSS-Animationen im großen Inline-SVG. Neu `src/old-world-canvas.js`: SVG bleibt unsichtbare Vorlage, Canvas zeichnet, 30 Bilder/s.
- Bei künftigen Änderungen an Akt-III-Kunst: nur path/ellipse/circle/rect/text und die Transform-Funktionen aus insel-motion.json werden gezeichnet. Spieltest auf Tablet/Handy offen.
## 24.12. Hydra sichtbarer (Mensch 24.12.)
Heilung live angezeigt (Bodenring, aufsteigende Plus), Heilsperre-Zeichen größer und 0,9 s; Figur 1,25-fach; Leben 320 → 500, Heilung 2 % → 4 % je Sekunde; Sonderwellen Schlangenbrut 18 → 14 und Lagunenmarsch 11 → 9 Hydras wegen HP-Band (ungespielt).
Test B-257 Heilsperre in fx.test.js auf 0,9 s angepasst (Optik-Dauer absichtlich verlängert).

## 2026-12-25 · B-399 · Der Windkreis: Windwechsel und Optik (nur Testseite)
- Ergebnis: fertig, Branch agent/windkreis (nicht gepusht, kein PR). Karte in DRAFT_MAPS; Wind an beiden Gabeln, Anemor vor Welle 6/11/16, Ladezeit 12 s (alle Werte ungespielt, WIND in config.js).
- Tests: npm test 1424 grün, e2e testpage 11 grün. Zwei Zeichenfehler in windkreis-scene.svg behoben (Hügelkante hinter Zypresse, Morgenstreifen weich); quelle/scene.mjs nicht nachgezogen.
- Offen: Spieltest; 844 mit 4-facher Drosselung ohne GPU nur 20 Bilder/s (mit GPU 60); Design-System um runen-/map-windkreis-Tokens ergänzen.

- **Nachtrag Windkreis (B-399, 25.12.):** Mensch nach dem ersten Spielen: selbst drehen lohnt sich nicht, das Spiel soll drehen, damit man beide Wege ausbaut. Antippen entfernt, Drehplan `WIND.plan` (ab Welle 3 beim Start, ab 9 mitten in der Welle, ab 15 zweimal), Runen zählen herunter, Ansage 3 s vorher. 1425 Tests grün, Werte ungespielt.
- **Windkreis live (B-399, 25.12.):** vierter Ort der Alten Welt (Runenhain) nach den Versunkenen Hallen: Insel, Tafel, Musik, Story mit Anemor. Listen-Tests um die Karte ergänzt; Ziel mitten im Feld und vier Wegkombinationen sind eigene Ausnahmen in den Karten-Tests.

## 2026-12-25 Orogas klopft (B-399), Branch agent/orogas-klopft
- Karte als Probestrecke (nur Testseite): 145 Bauplätze, Horde 1,2-mal so schnell, Klopfen am Tor (KNOCK, Werte ungetestet), Riegel aus der Wellenzahl.
- Gemalte Szene nach Runde 3 mit drei Korrekturen (Druckwelle statt goldener Linien, Sternrune am sechsten Stuhl, hellerer Boden); neu src/figure-sprites.js, geteilt mit dem Windkreis.
- npm test 1440 grün, e2e testpage; Zeichenzeit volle Welle Median 3,7 ms (1280), 18,8 ms (844, 4x gedrosselt, headless).
### 2026-12-24 · B-399 Akt III: neun Kartenentwürfe (orchestrator, 9 designer parallel)
- Ergebnis: neun graue Wege und neun fertige Entwürfe (Runenhain, Orakel, Götterberg, je drei), Brief `akt-3-sechs-karten.md`, Index 2l-8. Kein Spielcode geändert.
- Geprüft per Skript: kein Hindernis auf dem Weg, 130 bis 144 Bauplätze, Szenen parsen, Echo gespiegelt. Flächen in Claude Design nicht live durchgeklickt.
- Tokens: 243.375 bis 291.912 je Karte, zusammen 2.417.918 (Zähler der Agenten-Läufe), je eine Runde; Richtwert 200.000 je Karte überschritten.
- Offen (Mensch): Auswahl und Reihenfolge, Nachbesserungen, Logik und Werte der Mechaniken, Spieltest.

### 2026-12-25 · B-399 Akt III Runde 2: sieben Karten nach der Weltkarte überarbeitet (orchestrator, designer parallel)
- Ergebnis: Runentore, Mondspiegel, Drei Tore, Singende Steine, Echo, Sechster Stuhl (r2) und Prüfung der Fünf (r4: alte Karte mit neuem Tempel); Übersicht `design/export/akt-3-runde-2.jpg`, Index 2l-8. Kein Spielcode geändert.
- Geprüft per Skript: kein Hindernis auf dem Weg, 140 bis 145 Bauplätze, Szenen parsen, Echo gespiegelt. Flächen in Claude Design nicht live durchgeklickt.
- Ablauf: Rechner-Ruhezustand hielt den Lauf von etwa 05:11 bis 10:40 an. Tokens je Karte ungemessen (Zähler bei fortgesetzten Agenten nicht eindeutig).
- Offen (Mensch): Durchsicht, Auswahl, Regeln und Werte der Mechaniken, Spieltest.

## 25.12. Akt III: Gerüst der Kartenmodule
Schnittstelle für sieben Probestrecken (src/maps/, src/painted-maps.js, Haken in game/render/main, Sprungwege, tower.buff).
Doku: docs/design/briefs/akt-3-kartenmodule.md. Karten selbst folgen; Browser-Weg (Antippen, Zeichnen) noch ungespielt.

### 2026-12-25 · B-399 Akt III: sieben Karten als Probestrecken (orchestrator, 8 developer)
- Ergebnis: Gerüst `src/maps/`, `src/painted-maps.js` (Brief `briefs/akt-3-kartenmodule.md`) und Runentore, Singende Steine, Mondspiegel, Drei Tore, Echo, Prüfung der Fünf, Sechster Stuhl spielbar auf der Testseite. Nichts live.
- Geprüft: npm test 1484 grün, e2e testpage, jede Karte eine Welle im Browser ohne Konsolenfehler.
- Offen (Mensch): Regeln und alle Zahlen ungetestet; Farben aus den Bauvorlagen fehlen in TOKENS.md.

## 2026-12-25 Akt III: Quellenvolk auf Drei Tore (r4), Mondspiegel (r3), Echo (r3)
Exporte unter `docs/design/export/`, Akteure über `src/actors.js` (`marked`, 1,2 s Rückzug); Zeichen als eckige Runen. Zeichnen der Akteure unter 0,3 ms je Bild. Offen: Abnahme durch den Menschen.

### 2026-12-25 Akt III: drei Völker auf den Testseiten-Karten (PR #570, nicht mergen)
- Steinlauscher (Runenhain), Quellenvolk (Orakel), Wolkenhirten (Götterberg) als reine Optik über `src/actors.js`; in der Welle ziehen sich Bewohner zurück.
- Geprüft: npm test 1497/1497, acht Karten im Browser bei 1280 px ohne Konsolenfehler. Offen: Spieltest, Handy-Ansicht, TOKENS.md, Windkreis ohne Steinlauscher.

## 2026-12-25 Akt III Feedback: Erklärkarten, Wetter, Wege, Mondschatten (PR #570, nicht mergen)
- Erklärkarte und Feldschilder für acht Sonderkarten; Wetterschicht auf allen Karten; Wegfarben der Akt-III-Szenen an den Boden angepasst (`src/path-style.js`); schwarzer Nebel um Gegner im Mondschatten.
- npm test 1504 grün, Browser ohne Konsolenfehler. Offen: Abnahme, Handy, was davon live geht.

## 2026-12-25 Akt III: Story neu erzählt, auf dem Test-Stand (PR #570, nicht mergen)
- Abgenommene Texte in `src/world-story.js` (Orakel und Götterberg in `WORLD_STORY_DRAFT`), Sprecher Selandra, Orogas, Ione; Testseite mit Knöpfen „vor der Karte“ / „nach dem Sieg“.
- Test angepasst: `tests/windkreis-live.test.js`, erster Sprecher im Windkreis ist jetzt Ione statt Anemor (abgenommener Text). npm test 1504 grün.

### 2026-12-25 · akt3-karten-bau: Wetter kräftiger, Windkreis belebt (Teststand)
- Wetter stärker, mehr Nebel in Akt III, dichter ab Versunkene Hallen; Windkreis und Karawanenrast ohne Zusatznebel.
- Windkreis: Steinlauscher und Tiere der Runentore neu verteilt (src/windkreis-folk.js, Test: nie auf Weg/Bauplatz), ziehen sich bei Wellen zurück.
- Draft-PR #570, nichts live.

### 2026-12-25 · akt3-karten-bau: Wolken statt Nebel, Regenschauer (Teststand)
- Akt III: einzelne ziehende Wolken statt Flächennebel; gemalte Nebelschwaden im Windkreis entfernt.
- Regenschauer (zieht auf und ab) auf Herbstland, Straße der Riesen, Runentore, Sechster Stuhl; dazu wie bisher Wiese, Piraten, Küste, Friedhof, Drei Tore.

### 2026-12-25 · akt3-karten-bau: Mondspiegel ohne Nebel (Teststand)
- Wolken, gemalte und ziehende Nebelschwaden entfernt; schwarzer Schattennebel an verschleierten Gegnern bleibt.

### 2026-12-25 · akt3-karten-bau: Runentore klarer (Teststand)
- Nebelschleier und Wetterwolken entfernt; Himmelswolken am Rand und Regenschauer bleiben.

### 2026-12-25 · akt3-karten-bau: Orogas klopft ohne Schleier (Teststand)
- Ziehende Wetterwolken entfernt, Funkeln bleibt.

### 2026-12-25 · akt3-karten-bau: Sandsturm bei Orogas klopft (Teststand)
- Gipfelsand und Körner ständig, Sandsturm in Böen (18 s von 36 s).

### 2026-12-25 · akt3-karten-bau: Orogas mit Karawanen-Sandsturm (Teststand)
- Eigene Sand-Striche verworfen; drawSandWind nutzt Schwaden, Körner und Sturmphase der Karawanenrast (ohne Dunstschleier).
### 2026-12-25 · Story Akt I und II verständlich
Spieler verstanden die Story nicht: Siegel, Nekromantin, Splitter und Verrat werden jetzt beim ersten Auftritt erklärt, „kleines Tor“ entfällt (#568).
Nur Texte (`src/world-story.js`), Brief `story-verstaendlich.md`, Vorschau als Artefakt vom Menschen freigegeben. Offen: Lesetest mit jemandem, der das Spiel nicht kennt.

## 2026-12-25 Hydra schwächer
Mensch: "Hydras sind zu stark". Leben 500 → 420, Heilung 4 % → 3 % je Sekunde (src/config.js). Nur npm test; Stärke ungespielt.

## 25.12. Akt-III: zwei neue Titel (agent/akt3-zwei-titel)
Straße der Riesen spielt "Misty Ridge", Windkreis "Mystical Celtic Instrumental" (Pixabay, Mensch bestätigt); music-fork auf HE-AAC 40 kbit/s wegen der 20-MB-Grenze. Drei Musik-Prüfungen in tests/*-live.test.js auf die neue Zuordnung angepasst.
Nur Testserver, Hörprobe durch den Menschen offen.

### 2026-12-25 · akt3-karten-bau: eigene Horden für Runentore, Mondspiegel, Drei Tore
- Heilpriesterin, Orakel-Priester, Irrlicht kommen dazu, Zerberus 420 Leben, Satyr entfernt (Mensch 25.12.); Werte ungespielt.
- Tests geändert: drei-tore Looks (neue Priester), game-akt3 ohne Satyr.

### 2026-12-25 · akt3-karten-bau: Zerberus größer, mit Feueratem
- Zeichen-Maßstab 1,35; Feuer aus jedem verbliebenen Kopf, nur Optik.

### 2026-12-25 · akt3-karten-bau: Runentore, Mondspiegel, Drei Tore spielbar (noch nicht live)
- Weltkarte (zwei Karten je Ort), Story-Entwürfe, Musik, eigene Horden; Runentore wieder in Fassung Runde 2 mit 132 Bauplätzen (Mensch 25.12.).
- Erklär-Knopf-Fehler behoben (lag über Bauplätzen). Tests geändert: Schwerpunkt je Welt, Ortslisten, Runentore 132 statt >=140, ohne Bewohner.
- Offen vor Live: Story-Freigabe, Musik-Lizenz.

### 2026-12-25 · akt3-zwei-orte: Runentore und Drei Tore als eigene Inselorte
- Eigene Wahrzeichen (orte/runentore.svg, dreitore.svg), Weg führt nacheinander hin, Umschalter in der Ort-Tafel entfernt (Mensch 25.12.).
- Tests auf acht Orte angepasst. Offen: Abnahme durch den Menschen.

### 2026-12-25 · runentore-linke-insel: Westterrasse kleiner, Mitte freier
- Mensch: nicht alles auf die erste Insel. Designer zeichnet Westterrasse neu (Buchtküste, Quellbecken, Hainbaum), Mitte freier; Bauplätze 28/71/33 (gesamt 132, Ostterrasse wie vorher).
- npm test grün (1507); Spieltest und Merge durch den Menschen offen.

### 25.12. – Gegner zäher (agent/gegner-zaeher)
- Leben: Schamane 40 → 70, Magier 55 → 90, Harpyie 45 → 70; Sonderwelle Lazarettschiffe etwas weniger Goblins (Schwerpunkt-Test).
- Wirkung auf Wellen: Anzahl Schamanen/Magier fast gleich, Harpyien rund 13 % weniger. npm test grün; Spieltest offen.
- Nachtrag (Mensch 25.12.): Gift halbiert die Heilung der Schamanen statt sie zu stoppen, jeder Schamane in Reichweite zählt voll; Magier nie unter den ersten 4 eines Trupps. Zwei Heil-Tests auf die neue Regel umgestellt, Test für Magier ergänzt. Offen: Spezialeffekt Magier.
- Nachtrag: Magier-Zauber sichtbar (Runenkreis, Lichtfäden, nur Optik; `src/render-wardcast.js`).

### 25.12. – Magier-Schild stärker (agent/magier-schild)
- Schild 5 % → 15 % der max. HP, Umkreis 1,5 → 2,5 Kacheln, Blase kräftiger mit dunkler Kante. npm test grün; Spieltest offen.

## 2026-12-25 Akt III: Volk auf Mondspiegel (r4) und Drei Tore (r5) neu
- Vom designer neu gezeichnet: ohne Flüsse und grüne Flecken; Wasser auf Drei Tore kommt aus einem Quellfels. Nur Optik, Wunsch und Abnahme des Menschen.
- Test angepasst (Optik-Zählung): Mondspiegel hat 50 statt 86 Akteure, `> 50` wurde `>= 50`. Töpfer 12 px nach rechts, damit er auf keinem Bauplatz steht.
### 2026-12-25 Bauplätze sichtbar (Prüfung der Fünf)
- Freie Kacheln dezent markiert (buildMarks, BUILD_MARKS), zwischen den Wellen und beim Bauen; Wunsch aus dem Spieltest.

### 2026-12-25 Fix: schwebende Ziege
- Prüfung der Fünf: Bergziege unten rechts stand neben der Felskante, jetzt auf dem Plateau (Export + Generator).

### 2026-12-25 Bauplatz-Rahmen wieder entfernt
- Kachel-Rahmen aus #578 gefielen nicht und sind zurückgenommen; andere Lösung offen.

### 2026-12-25 Schneller liefern
- scripts/shot-welt.mjs: Screenshots der Weltkarte ohne laufenden Server (ca. 7 s gemessen).
- docs/ci-vorschlag.md: Browser-Tests in 8 Teilen ohne den großen docs-Ordner; trägt ein Mensch ein.

### 2026-12-25 Die Prüfung der Fünf live (Götterberg)
- Eigener Ort nach den Drei Toren, Siegtafel Brontar/Selandra, Musik wie Karawanenrast. Wellen wie Windkreis (Mensch), dafür Ausnahmen in den Karten-Regeltests; Spielstärke ungetestet.

## Nacht 2026-12-28
- Nur Bericht: Stau-Grenze (9 offene PRs), keine Schicht gelaufen.
- `npm test` grün auf main. Bericht: `docs/nacht-berichte/2026-12-28.md`.

## 2026-12-29 Nachtlauf (Claude)
- Nur Bericht: Stau-Grenze (9 offene PRs), keine neuen Entscheidungen. `npm test` grün.
- Bericht: docs/nacht-berichte/2026-12-29.md

## 2026-12-30 Nachtlauf (Claude): nur Bericht
- Stau-Grenze (9 offene PRs), keine neuen Entscheidungen; `npm test` grün. Bericht `docs/nacht-berichte/2026-12-30.md`.

## 2026-12-31 Nachtlauf (Claude, Cloud)
- Nur Bericht: Stau-Grenze (9 offene PRs), keine Entscheidungen, main grün.
- Bericht: docs/nacht-berichte/2026-12-31.md

## 2027-01-02 Nachtlauf (Claude, Cloud)
- Nur Bericht: Stau-Grenze (10 offene PRs), keine Schicht gebaut. `npm test` grün.
- Bericht: `docs/nacht-berichte/2027-01-02.md`.
