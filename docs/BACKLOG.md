# Backlog

Neu angelegt am 19.12.2026 (Mensch: der alte war oft veraltet). Der alte Stand liegt unverändert in `docs/archiv/BACKLOG-alt-2026-12-19.md`; daraus nur übernehmen, was nach Prüfung gegen Code und Ledger noch stimmt.

Status: `offen` (Mensch hat freigegeben) → `fertig` / `blockiert`. Die Pipeline nimmt Einträge von oben nach unten.
Ideen mit Status `vorschlag` stehen in `docs/IDEEN.md`. Zum Freigeben den Eintrag hierher verschieben und `offen` setzen.
Der Mensch gibt frei. Ausnahme (Mensch 19.12.): Der Nachtlauf gibt bei leerem Vorrat bis zu 2 Einträge je Nacht selbst frei, nur durch das mechanische Tor in `.claude/skills/nachtlauf/SKILL.md` (2d); solche Einträge tragen `Freigabe: automatisch`. Wird ein Eintrag gebaut, danach nach `docs/archiv/BACKLOG-fertig.md` verschieben. Einträge, die länger als zwei Wochen `offen` stehen, prüft die Pflege-Schicht des Nachtlaufs gegen Code und Ledger.

## Format
```

### B-<nr>: <Titel>
- Status: offen
- Aufwand: S | M | L
- Nacht: ja   (optional: darf der Nachtlauf allein bauen; nur ohne Spiel-Logik, Balancing, Mechanik, Design)
- Bearbeiter: codex | claude   (optional; ohne Angabe: codex)
- Idee: ...
- Akzeptanzkriterien:
  - ...
```

Erledigte Einträge (`fertig`) liegen in `docs/archiv/BACKLOG-fertig.md`.

---


### B-341: Karte Jahrmarkt "Das Fest der letzten Lichter": grauer Weg (manuell, Mensch 19.12.)
- Status: blockiert
- Nacht: nein
- Grund: Der Mensch übernimmt den Jahrmarkt selbst.
- Aufwand: M
- Idee: Teil A nach Brief `docs/design/briefs/jahrmarkt.md`: Weg als Schleife um die Mitte (Riesenrad), im Raster, Hindernisse für Zelte/Karussell, mindestens ca. 150 Bauplätze, grauer Weg ohne Optik. Checkliste `.claude/skills/pipeline/neue-karte.md`. Danach Freigabe durch den Menschen, dann designer (nicht Teil dieses Eintrags). Kein Balancing, kein e2e.
- Akzeptanzkriterien:
  - Karte in `config.js` (`MAPS`), Weg zusammenhängend, Start und Ziel am Rand, Weg nur waagerecht/senkrecht, nie ein Symbol.
  - Bauplätze = 280 minus Weg- und Hinderniskacheln, nicht unter ca. 150 (Test).
  - `npm test` grün; nur Testserver, nie selbst mergen.

### B-387: Karawanenrast: gemalte Karte einbauen (nur Testserver, Mensch 20.12.)
- Status: fertig (PR #480 Optik, Live-Schaltung 21.12. PR folgt)
- Nacht: nein
- Bearbeiter: claude
- Idee: Abgenommenen Entwurf (2 Runden, https://claude.ai/artifact/49VaEe5jZ6ovaiLAW22F8b) einbauen: Szene-SVG + motion.json aus `docs/design/export/karawanenrast/`, Bauvorlage `docs/design/elemente/Karte-Karawanenrast.md`, Muster wie andere gemalte Karten (`src/render-painted.js`, `src/painted-<karte>.js`). Lichtkreise der Laternen aus `karawanenrast-lichtkreise.svg`. Hindernisse sind schon in `DRAFT_MAPS.caravan`. Karte bleibt nur über /test.html erreichbar. Beim Einbau Krebspanzer (oben rechts) und Riesenkrug lesbarer nachzeichnen lassen, falls nötig.
- Akzeptanz: Screenshot aus dem Spiel neben dem Entwurf bei 1280/1920/2560/844; Weg, Laternen, Gegner lesbar; npm test und e2e grün.

### B-386: Karawanenrast: grauer Weg mit Steinhand und Laternen-Positionen (Mensch 20.12.)
- Status: fertig (PR #476, #478)
- Nacht: nein
- Bearbeiter: claude
- Idee: Erste Karte Akt III als grauer Weg (Ablauf "Neue Karte"): Weg aus `docs/design/nacht/2026-12-20/karawanenrast/weg.json`, Hindernisse laut Konzept, aber Sphinxkopf (14..15,7..8) durch größere Steinhand ersetzt (Brief `docs/design/briefs/akt-3.md`, Details). Dazu Laternen-Positionen am Weg als Kartendaten (nur Markierung, keine Mechanik; für Schattenläufer B-385). Nur Testserver.
- Akzeptanz: Karte auf /test.html spielbar, graue Kacheln, Hindernisse und Laternen-Markierungen sichtbar; Test in tests/ für Weg und Kartendaten; npm test grün; kein Balancing.

### B-365: Spielstände laden immer zuverlässig (Rest der Steam-Vorbereitung, Mensch 19.12.)
- Status: blockiert
- Aufwand: S
- Nacht: ja
- Bearbeiter: codex
- Freigabe: Mensch 19.12. (Steam entfällt; diese Anforderung bleibt)
- Prüfung 21.12.: Gültige Daten können beim Laden wegfallen. Reproduktion und Verhalten in `docs/SPIELSTAND.md`. Die Korrektur braucht eine Freigabe für Änderungen am Ladeverhalten.
- Idee: Laden darf nie scheitern und nie Fortschritt verlieren. Alle Speicherstellen (`td-progress-v1` Fortschritt und Kosmetik, `td-endless-v1`, Ton und Einstellungen) lesen auch beschädigte, abgeschnittene, alte oder zukünftige Daten ohne Absturz und behalten, was gültig ist. Nur Prüfung und Tests, neues Format oder Export nur, wenn eine Lücke es erzwingt (dann melden, nicht still einbauen).
- Akzeptanzkriterien:
  - Tests für: leerer Speicher, kaputtes JSON, falscher Typ, fehlende Felder (altes Format), unbekannte Felder, Speicher wirft (privater Modus). Gültige Teile bleiben erhalten.
  - Ergebnis in `docs/SPIELSTAND.md` (kurz): Schlüssel, was jeweils passiert, gefundene Lücken. Keine echten Speicherstände ändern, keine Tests abgeschwächt.

### B-338a: Englisch, Teil 1: Text-Schicht und Sprachschalter (Nachtlauf, Mensch 19.12.)
- Status: zurückgestellt (Mensch 19.12.: Englisch erstmal nicht nötig)
- Nacht: nein
- Bearbeiter: codex
- Aufwand: M
- Idee: Erster Schnitt von B-338 (Steam-Grundlage 1). Neue `src/texts.js` mit `de`/`en` und `t('key')` (Rückfall auf Deutsch), Sprache in `progress` gespeichert, Standard nach `navigator.language`, Schalter im Menü. Übersetzt wird nur Schicht 1: HUD, Turm-Panel, Ringmenü (`TARGET_MODE_NAMES`, Turmnamen aus `TOWER_TYPES`), Pausen- und Hauptmenü. Alva-Sätze, Story-Tafeln, Gegner-Erklärungen, Karten-Texte folgen als B-338b ff. (nicht Teil dieses Eintrags). Keine Spiel-Logik, kein Balancing; nur Text-Aufrufe ersetzen.
- Akzeptanzkriterien:
  - `de` und `en` haben dieselben Schlüssel (Test in `tests/`); fehlt ein Schlüssel, Rückfall auf Deutsch.
  - Sprachschalter gespeichert, Wechsel ohne Neuladen; alte Spielstände laden.
  - Deutsche Texte unverändert (bestehende Tests grün, nichts abgeschwächt).
  - Neue Texte nur in `texts.js`; Kommentare bleiben Deutsch, Bezeichner Englisch.
  - `npm test` grün; e2e nur wenn UI-Layout berührt, englische Texte auf 667x375 nicht abgeschnitten.
  - Nie selbst mergen, wenn Einstellungen oder Menü-Layout sich sichtbar ändern (PR zeigen).

### B-338b: Englisch, Teil 2: Einstieg und Erzählerin Alva (Nachtlauf, nach B-338a)
- Status: zurückgestellt (Mensch 19.12.: Englisch erstmal nicht nötig)
- Nacht: nein
- Bearbeiter: codex
- Aufwand: M
- Idee: Texte aus `src/alva-talk.js`, `src/story-talk.js`, `src/tutorial.js`, `src/tutorial-view.js` (Einstieg, Erststart-Hinweise, Gegner-Erklärungen) nach `texts.js` (`de`/`en`). Englischer Ton: warm, kurz, Alva bleibt die Erzählerin; Ihr/Euch wird "you". Keine Logik ändern.
- Akzeptanzkriterien:
  - Schlüsselgleichheit `de`/`en` (Test), Rückfall Deutsch; deutsche Texte unverändert.
  - Bestehende Einstieg- und Tutorial-Tests grün, unverändert.
  - Englische Sprechblasen auf 667x375 nicht abgeschnitten (e2e nur bei Layoutänderung).

### B-338c: Englisch, Teil 3: Karten, Gegner und Menüs (Nachtlauf, nach B-338b)
- Status: zurückgestellt (Mensch 19.12.: Englisch erstmal nicht nötig)
- Nacht: nein
- Bearbeiter: codex
- Aufwand: M
- Idee: Kartennamen, Gegner- und Turm-Beschreibungen, Fähigkeiten (`ABILITIES`), Wellen-Hinweise (`TIP`), Siegel-/Niederlage-Texte, Kartenbuch und Startbildschirm in `src/screens.js` nach `texts.js`. Namen aus `config.js` über Schlüssel statt fester Strings; Werte und Balancing bleiben unberührt.
- Akzeptanzkriterien:
  - Schlüsselgleichheit `de`/`en`; Wächter-Test: keine neuen deutschen Literale in `screens.js` und `config.js`-Namen.
  - `npm test` grün, keine Tests abgeschwächt; Kartenbuch bei 667x375 nicht abgeschnitten.

### B-338d: Englisch, Teil 4: Story-Tafeln Akt I und II, Weltkarte (Nachtlauf, nach B-338c)
- Status: zurückgestellt (Mensch 19.12.: Englisch erstmal nicht nötig)
- Nacht: nein
- Bearbeiter: codex
- Aufwand: M
- Idee: `src/world-story.js` (`WORLD_STORY`, `WORLD_STORY_ACT2`, `WORLD_TURN`, Aktentitel, `SPEAKERS`) und Weltkarten-Beschriftungen nach `texts.js`. Ton und Figuren wie im deutschen Text (Briefe `docs/design/briefs/akt-2-story.md`, `story-stimmen.md`); Eigennamen (Lindenbach, Frostmark, Alva) bleiben.
- Akzeptanzkriterien:
  - Schlüsselgleichheit `de`/`en`; jede Tafel nur einmal automatisch, wie bisher; deutsche Texte unverändert.
  - Längste englische Tafel bei 667x375 lesbar (e2e).
  - Danach B-338 in IDEEN auf `fertig` (Rest: Audio-Sprecher/Store-Texte offen, nicht Teil dieser Einträge).

### B-371: Pfad A und B bei Stufe 3 angleichen (Messung 20.12., Entscheidung Mensch offen)
- Status: offen
- Aufwand: M
- Idee: Schwacher Spieler (ohne Fähigkeiten, 10 Karten × 3 Seeds, Skript, ungemessen als Spieltest): Pfad A überall 12/30 Siege, Pfad B überall 25/30. Wer auf Stufe 3 A wählt, spielt klar schwächer. A anheben oder B zurücknehmen, damit beide eine echte Wahl sind. Zuerst B-372 bis B-374, dann hier den Rest messen.
- Akzeptanzkriterien:
  - Messung mit dem Skript vorher/nachher im PR (Siege A überall, B überall, je Turm B allein); Ziel: Abstand A zu B klein, kein Turm mit B allein deutlich über den anderen
  - Werte nur in `src/config.js`; Tests nach Regel 2, Spiel-Logik-Änderungen entscheidet der Mensch
  - Spieltest des Menschen ist Maßstab

### B-372: Giftmeister (Pfeil B) weiter abschwächen oder Pfad A stärken
- Status: offen
- Aufwand: S
- Nacht: ja
- Bearbeiter: codex
- Freigabe: Mensch 20.12. (ausdrücklich, auch Balancing-Werte in config.js; Messung vorher/nachher im PR, PR mergt nur der Mensch)
- Idee: Giftmeister allein hebt den schwachen Spieler von 12 auf 24/30 Siege (stärkster B-Pfad); auf coast, pirates und xmas entscheidet er allein über Sieg oder Niederlage, trotz Commit `ac5b80e`. Hebel: Sockel Stufe 3 (4), Deckel je Gegner (3,5 %/s), Prozentschaden gegen Trolle. Alternativ Pfeil A eine eigene Aufgabe geben (z. B. Flitzer-Jagd).
- Akzeptanzkriterien:
  - Giftmeister liegt nach Messung nicht mehr deutlich über Kanone B und Scharfschütze B (Skript, schwacher Spieler)
  - Werte nur in `src/config.js`

### B-373: Kettenblitz (Blitz B) wieder wählbar machen
- Status: offen
- Aufwand: S
- Nacht: ja
- Bearbeiter: codex
- Freigabe: Mensch 20.12. (ausdrücklich, auch Balancing-Werte in config.js; Messung vorher/nachher im PR, PR mergt nur der Mensch)
- Idee: Einziger B-Pfad, der schlechter ist als A (8/30 gegen 12/30 Siege; verliert auf mine, manta, pirates, xmas, coast). Commit `a3f92cf` hat ihn gedrückt, vermutlich zu weit. Teilweise zurücknehmen oder dem Pfad einen Einsatz geben, den A nicht hat (z. B. Bonus gegen Gruppen).
- Akzeptanzkriterien:
  - Blitz B liegt nach Messung mindestens gleichauf mit Blitz A und unter Giftmeister
  - Werte nur in `src/config.js`; Mensch entscheidet, ob Rücknahme oder neue Rolle

### B-374: Scharfschütze bekommt eine eigene Rolle (Mechanik, Mensch entscheidet)
- Status: offen
- Aufwand: M
- Idee: Ohne Scharfschütze gewinnt das Skript öfter (15/30 gegen 12/30 mit) und auf 9 von 11 Karten gleich. Rolle suchen, z. B. mehr Schaden gegen Troll und Boss (Troll verursacht 132 von rund 184 Lebensverlusten), eventuell Boss-Eigenschaft (Schild nur für Scharfschütze durchschlagbar). Vorher `/grillme`, da neue Mechanik.
- Akzeptanzkriterien:
  - Brief in `docs/design/briefs/` nach `/grillme`
  - danach Umsetzung mit Test; Messung: ohne Scharfschütze spürbar schlechter auf Karten mit Trollen und Boss

### B-375: Sondergegner-Effekte spürbar machen (Messung 20.12., Entscheidung Mensch offen)
- Status: offen
- Aufwand: M
- Nacht: ja
- Freigabe: Mensch 20.12. (ausdrücklich, auch Balancing-Werte in config.js; Messung vorher/nachher im PR, PR mergt nur der Mensch)
- Idee: Messung (Skript, schwacher Spieler, 11 Karten × 3 Seeds, ungemessen als Spieltest): Schaltet man den Effekt ab, ändert sich bei Magier, Irrlicht, Panzerkäfer und Totengräber nichts, bei Glutling, Klagegeist, Nekromantin und Schildträger kaum (2 bis 6 von 364 Verlustpunkten). Nur die Schamanen-Heilung wirkt (ohne sie 17/33 statt 15/33 Siege). Den Lebensverlust verursacht fast nur der Troll (132 von rund 184). Effekte verstärken, nicht neue Gegner bauen. Vorschläge: Magier Schutz 5 % anheben, Irrlicht weicht jedem 2. Geschoss aus (dodgeEvery 3 → 2), Panzerkäfer mehr Schalenschichten, Klagegeist längere Lähmung (1,5 → 2,5 s) bei kürzerem Intervall, Totengräber mehr Skelette und schwerer zu töten, Nekromantin Skelette früher/schneller. Jeder Sondergegner bekommt eine eigene Gegenwehr (Irrlicht: schnelle Geschosse, Klagegeist: Fernwaffe, Käfer: viele schwache Treffer), passend zu B-374. Schamane prüfen: wirkt als Einziger, ist er zu stark?
- Akzeptanzkriterien:
  - Je Gegner Messung vorher/nachher im PR (Effekt aus gegen an): Effekt ändert Siege oder Verlust spürbar, ohne dass eine Karte unschaffbar wird
  - Werte nur in `src/config.js`; Tests nach Regel 2, Spiel-Logik und Balancing entscheidet der Mensch
  - Spieltest des Menschen ist Maßstab; eventuell als Block mit B-374


### B-376: Weltkarte: Tafel hebt das nächste Stern-Ziel hervor (Mensch 20.12.)
- Status: offen
- Aufwand: S
- Bearbeiter: codex
- Freigabe: Mensch 20.12. (berührt `style.css`, darum ohne `Nacht: ja`)
- Idee: In `worldCardHtml` trägt das erste noch nicht erreichte Stern-Ziel die Klasse `wc-next` (goldener Pfeil), damit man auf dem Handy nicht suchen muss.
- Akzeptanzkriterien:
  - Karte mit 1 von 3 Sternen: genau ein Listenpunkt mit `wc-next`, der zweite Stern; bei 3 Sternen keiner (`tests/screens.test.js`)
  - Darstellung bei Desktop und 667x375 lesbar (Mensch prüft)

### B-377: Weltkarte: Klickton am Ort, dumpfer Ton bei gesperrtem Ort (Mensch 20.12.)
- Status: offen
- Aufwand: S
- Nacht: ja
- Bearbeiter: codex
- Freigabe: Mensch 20.12.
- Idee: Klick auf einen offenen Ort spielt `worldPick`, auf einen gesperrten `worldLocked`; die Tafel nennt weiter `chapterNeed`. Der Klick-Ton wird vermutlich in `src/main.js` verdrahtet (Nachtlauf 21.12.: Hinweis, `main.js` ist Risiko-Datei; Mensch hat trotzdem freigegeben).
- Akzeptanzkriterien:
  - Offener Ort löst genau ein Ereignis `worldPick` aus, gesperrter genau `worldLocked` ohne Spielstart (`tests/screens.test.js`)
  - Ereignisse in `src/sound-events.js` eingetragen, vorhandene Töne aus `assets/` wiederverwendet (kein neuer Ton ohne Lizenzfrage)

### B-378: Testseite: Weltkarte-Zustand per Knopf setzen (Mensch 20.12.)
- Status: blockiert (Nachtlauf 21.12.: weitgehend schon da)
- Aufwand: S
- Bearbeiter: claude
- Freigabe: Mensch 20.12.
- Idee: Knöpfe "Alles offen", "Nur Anfang", "Akt II frei" an der Testseite. Prüfung 21.12.: `WORLD_PRESETS` in `src/test-tools.js` (B-383) hat schon "Nichts gewonnen", "Zwischenstand", "Alles geschafft", "Alles 3 Sterne", "Akt 3 entdeckt" samt Tests in `tests/test-tools.test.js`; `allOpen` hängt an `TEST_MODE`. Es fehlt höchstens ein Knopf "Akt II frei". Mensch entscheidet: `streichen: B-378` oder `einbauen`-Rest benennen.
- Akzeptanzkriterien:
  - Nur falls Rest gewünscht: Knopf "Akt II frei" in `WORLD_PRESETS` mit Test in `tests/test-tools.test.js`
