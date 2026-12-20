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

### B-365: Spielstände laden immer zuverlässig (Rest der Steam-Vorbereitung, Mensch 19.12.)
- Status: offen
- Aufwand: S
- Nacht: ja
- Bearbeiter: codex
- Freigabe: Mensch 19.12. (Steam entfällt; diese Anforderung bleibt)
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
- Freigabe: Mensch 20.12. (ausdrücklich, auch Balancing-Werte in config.js; Messung vorher/nachher im PR, PR mergt nur der Mensch)
- Idee: Giftmeister allein hebt den schwachen Spieler von 12 auf 24/30 Siege (stärkster B-Pfad); auf coast, pirates und xmas entscheidet er allein über Sieg oder Niederlage, trotz Commit `ac5b80e`. Hebel: Sockel Stufe 3 (4), Deckel je Gegner (3,5 %/s), Prozentschaden gegen Trolle. Alternativ Pfeil A eine eigene Aufgabe geben (z. B. Flitzer-Jagd).
- Akzeptanzkriterien:
  - Giftmeister liegt nach Messung nicht mehr deutlich über Kanone B und Scharfschütze B (Skript, schwacher Spieler)
  - Werte nur in `src/config.js`

### B-373: Kettenblitz (Blitz B) wieder wählbar machen
- Status: offen
- Aufwand: S
- Nacht: ja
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

### B-381a: Weltebenen Gerüst: Ortszustände, nächstes Ziel, Leiste, Weltzustand
- Status: offen
- Bearbeiter: claude
- Freigabe: Mensch 20.12.
- Aufwand: M
- Idee: Erster, kleiner Teil von B-381 (geteilt 20.12., damit Codex mit B-382 früher beginnen kann). Nur Gerüst, noch keine neue Optik: (1) reine Logik in `src/world-view.js` (kein DOM): vier Ortszustände (unerreicht, nächstes Ziel, geschafft, Sterne sammeln), nächstes Ziel nach `WORLD_ROUTE` (Gabelungen, Specials nie Ziel, alles geschafft), Weiterspielen-Ziel; (2) feste Leiste unten (Zurück, Aussehen, Gegnerbuch, Hilfe, Ton, Vollbild) und Leistenknopf "Karte der Welten" als Einstieg, der noch auf eine leere Ansicht zeigt; (3) Weltzustand (welche Welt ist aktiv, Ansicht Insel/Welten-Ebene) in `src/screens.js`, den B-381b und B-382 nutzen. Bauvorlage `docs/design/elemente/Start-Weltebenen.md`, Brief `docs/design/briefs/weltebenen.md`.
- Hinweis: Reihenfolge: zuerst, kleiner PR. Danach laufen B-381b (claude) und B-382 (codex) parallel. Schnittstelle (Funktionsnamen, Zustandsform) im PR-Text nennen. Die Unit-Tests für Ortszustände und nächstes Ziel gehören hierher (aus B-383 vorgezogen).
- Akzeptanzkriterien:
  - Tests für "nichts gewonnen", "Zwischenstand", "alles geschafft", "alles 3 Sterne", Gabelungen; Specials nie Ziel
  - Alte Spielstände laden; Insel sieht noch aus wie vorher, Leiste funktioniert
  - Nur Testserver, Mensch entscheidet Live
- Nacht-geeignet: nein (Risiko-Dateien)

### B-381b: Weltebenen Insel: Optik (Marker, Sprechblase, Schild, Pergamentrahmen)
- Status: offen
- Bearbeiter: claude
- Freigabe: Mensch 20.12.
- Aufwand: M
- Idee: Zweiter Teil von B-381: Design aus `docs/design/elemente/Start-Weltebenen.md` (Insel = Variante 1, abgenommen 20.12.) in `src/render-world.js`, `style.css` und `src/screens.js` einbauen: Ortsmarker/Fähnchen statt Plaketten, Sprechblase "Weiter hier!", Weiterspielen-Knopf (global, 1 Klick), ein Fortschrittsschild, Pergamentrahmen, Gebietsnamen als gemalte Schrift. Baut auf dem Gerüst aus B-381a.
- Hinweis: Reihenfolge: nach B-381a; parallel zu B-382. B-381b fasst `render-world.js` an, B-382 legt eine neue Datei `src/render-worlds.js` an; gemeinsame Stellen (`screens.js`, `style.css`) klein halten und vor dem Merge von `main` holen.
- Akzeptanzkriterien:
  - Alle Ansichten ohne Scrollen bei 1280x800, 1920x1080, 844x390, 667x375; Tippziele mindestens 44 px; Grand Prix bei 844 nicht verdeckt
  - Nächstes Ziel erkennbar, Weiterspielen: 1 Klick, auch bei allem geschafft ("Sterne sammeln") und bei parallelen Zweigen
  - Akt II (Fluch) in Nachtfassung; alte Spielstände laden
  - Nur Testserver, Mensch entscheidet Live
- Nacht-geeignet: nein (Layout, Mensch-Abnahme)

### B-382: Weltebenen Einbau 2: Welten-Ebene mit Karte der Welten (ab Akt 3)
- Status: offen
- Bearbeiter: codex
- Freigabe: Mensch 20.12.
- Aufwand: L
- Idee: Neue Ansicht "Karte der Welten" (Welt-Szene aus Variante 2, UI aus Variante 1; Dateien in `docs/design/export/weltebenen/`, Bauvorlage `docs/design/elemente/Start-Weltebenen.md`): Insel als Miniatur im Meer, Akt 3 als unbekanntes Land im Nebel (Zustände Nebel und Entdeckt), Specials (Weihnachtsdorf, Grand Prix, Manta Bay) als Inseln im Meer, Siegel je Welt (Sterne x/y). Leistenknopf "Karte der Welten" auf der Insel, "Zur Insel" auf der Welten-Ebene, Überblendung 280 ms (ohne bei `prefers-reduced-motion`). Akt II: Lindenreich-Miniatur und Specials in Nachtfassung. Form der Alten Welt: erst nach Wahl des Menschen (Entwurf 1 rund, Entwurf 2 "unbekanntes Land mit Schiff", siehe Bauvorlage und Fläche). Braucht B-381a und den Beginn von Akt 3 (B-379).
- Hinweis: Reihenfolge: nach B-381a (gemergt), parallel zu B-381b; neue Ansicht in eigener Datei `src/render-worlds.js`. Form der Alten Welt: Entwurf 1 (rund), gewählt vom Menschen 20.12.
- Akzeptanzkriterien:
  - Beide Zustände (Nebel, Entdeckt) bei 1280, 1920, 844, 667 ohne Scrollen, nichts unter der Leiste, Plaketten und Siegel überlappen nicht
  - Wechsel Insel <-> Welten-Ebene per Knopf; Weiterspielen wirkt über Welten hinweg und führt direkt zum Kartenblatt des Ziels
  - Startansicht bleibt die Welt des Fortschritts; alte Spielstände laden
  - Nur Testserver, Mensch entscheidet Live
- Nacht-geeignet: nein (neue Ansicht, Risiko-Dateien)

### B-383: Weltebenen: Tests und Testseite (Zustände, Weiterspielen, Handy-Maße)
- Status: offen
- Bearbeiter: claude
- Freigabe: Mensch 20.12.
- Aufwand: M
- Idee: Zu B-381b/B-382 (die Zustandstests für Ortszustände und nächstes Ziel liegen jetzt in B-381a): Tippziele und Layoutmaße (Handy-Budget aus dem Brief), `parseFigure`/NaN-Prüfung der Welt-SVGs; Testseite bekommt Knopf, der den Weltzustand setzt (Nichts gewonnen, Zwischenstand, alles geschafft, Akt 3 entdeckt). Vorbild: B-378.
- Hinweis: Reihenfolge: nach B-381b und B-382.
- Akzeptanzkriterien:
  - Tests laufen in `npm test`; Zustandsknöpfe öffnen jede Ansicht auf `/test.html`
- Nacht-geeignet: nein (Eingabe/Layout, Mensch prüft Tests)
