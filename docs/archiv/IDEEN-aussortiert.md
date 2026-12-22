# Aussortierte Ideen (Stand 22.12.2026)

Aus `docs/IDEEN.md` verschoben. Nicht gelöscht: bei Bedarf zurückholen.

## Ersetzt, verworfen oder abgelehnt

### B-166: Claude Design per Skript aus theme.js befüllen
- Status: vorschlag
- Aufwand: S
- Idee: Nach B-160. `scripts/design-artifact.mjs` baut aus `docs/design/system/` den Ordner für das Design-System in Claude Design (`project/tokens.json`, `README.md`, `components/…`) im Scratchpad; der Orchestrator veröffentlicht ihn mit einem Artifact-Aufruf. Im design-Skill wird Schritt 7 (Abgleich) zu: Skript laufen lassen, einmal veröffentlichen. Damit kein Abgleich von Hand mehr nötig ist.
- Akzeptanzkriterien:
  - Ein Lauf erzeugt einen Ordner, dessen `project/tokens.json` mit `docs/design/system/tokens.json` übereinstimmt; Veröffentlichung im selben PR wie die Token-Änderung.

### B-109: Herausforderungen je Karte (Abzeichen)
- Status: ersetzt durch Paket „Albtraum“ (B-182 bis B-186, im Backlog)
- Aufwand: M
- Idee: Je Karte 2 bis 3 optionale Bedingungen mit Abzeichen, z. B. „ohne Fähigkeiten“, „höchstens 2 Turmtypen“, „ohne Verkaufen“; gespeichert im Fortschritt. Wiederspielwert ohne neue Inhalte, macht nichts leichter. Risiko: jede Herausforderung per Simulation als schaffbar belegen. (Ideator, Spaß 4/5)
- Akzeptanzkriterien:
  - `CHALLENGES` in `config.js`; reiner Prüfer `checkChallenge(state, id)` in Node getestet (erfüllt/verletzt).
  - Abzeichen im Fortschritt gespeichert und in der Kartenauswahl sichtbar; alte Speicherstände laden (Test).

### B-110: Tagesherausforderung mit Zufalls-Modifikatoren
- Status: ersetzt durch Paket „Albtraum“ (B-182 bis B-186, im Backlog)
- Aufwand: M
- Idee: Ein Seed aus dem Datum wählt Karte und 1 bis 2 Erschwernisse (z. B. Gegner +10 % Tempo, Kanone −15 %, Start-Gold −20), dazu ein lokaler Tagesrekord. Nur Erschwernisse, also nie leichter. Risiko: unschaffbare Kombinationen, daher feste, per Simulation geprüfte Liste. (Ideator, Spaß 4/5)
- Akzeptanzkriterien:
  - `dailySetup(dateString)` deterministisch (Test: gleiches Datum gleich, anderes Datum anders).
  - Modifikatoren über den vorhandenen `modifiers`-Mechanismus; Rekord je Datum gespeichert.

### B-041: Endlos-Modus nach Welle 20
- Status: ersetzt durch B-230 bis B-239 (Endlos-Modus, Konzept vom 28.11.2026)

### B-083: Feste Bauplätze wie im Referenzbild (Spiel-Änderung, nur nach Freigabe)
- Status: vorschlag
- Aufwand: L
- Idee: Im Referenzbild gibt es feste Bauplätze, bei uns ist jede Nicht-Weg-Kachel bebaubar. Feste Plätze brauchen eine Config-Liste `buildSpots` je Karte, Prüfung in `canBuild`, Eingabe/Hover, neue Tests und Balancing (weniger Standorte, andere Strategie, Strategie-Tests neu). Bricht Annahmen der bisherigen Spielmechanik, daher nur nach ausdrücklicher Freigabe durch einen Menschen. Optik der Inseln siehe B-082.
- Akzeptanzkriterien:
  - Pro Karte `buildSpots` in `src/config.js`; `canBuild` erlaubt nur dort.
  - Alle Strategie-Läufe (Welle 20) auf allen Karten weiter gewinnbar; Zahlen im Ledger.
  - Test: Bauen außerhalb der Plätze scheitert; Hover zeigt freie/belegte Plätze.

### B-240: Kartentisch: gewählte Kachel ohne Anheben
- Status: überholt (B-245 Kartenreihe ersetzt den Kartentisch)
- Aufwand: S
- Idee: Designer-Prüfung Kartentisch (2026-11-28). `.map-card.current { transform: translateY(-6px) }` bricht die Rasterlinie (Desktop neben der Tafel wie ein Layoutfehler) und stößt auf dem Handy an den Kopf. Kennzeichnung nur über Rahmen `hl` und Schatten; Anheben nur bei Hover (-3 px). Entscheidung über die Fläche in Claude Design: https://claude.ai/artifact/UVZiBkQK3u7KWvzs9zRoc7
- Akzeptanzkriterien:
  - 1280x800 und 844x390: Oberkante der gewählten Kachel gleich der Reihennachbarn (±0,5); auf dem Handy nicht über `.start-head`.
  - Bauvorlage und MapCard-README angepasst.

### B-241: Kartentisch: Handy-Tafel ohne leeres Mittelfeld
- Status: überholt (B-245 Kartenreihe ersetzt den Kartentisch)
- Aufwand: S bis M
- Idee: Im Normalmodus bleibt die 1fr-Reihe der Tafel leer (~100 px auf 844x390, ~80 px auf 667x375). Füllen mit gedimmter Albtraum-Vorschauzeile (3 Abzeichen-Slots), Vorschau breiter; schmale Tafel (<300) Inhalt senkrecht mittig.
- Akzeptanzkriterien:
  - 844x390 und 667x375 normal: Abstand letzter Inhalt bis `.map-play` höchstens 24 px; kein Scrollen; "Spielen" mindestens 48 hoch.

### B-242: Kartentisch: Kopftitel auf 667x375 nicht abschneiden
- Status: überholt (B-245 Kartenreihe ersetzt den Kartentisch)
- Aufwand: S
- Idee: "Wähle de…" auf 667x375. Unter 700 px Breite kürzerer Titel oder kleinere Schrift; Sternezähler ohne das Wort "Sterne".
- Akzeptanzkriterien:
  - 667x375 und 740x360: `.start-title` ohne Abschneiden; Kopf bleibt 56 hoch.

### B-243: Kartentisch: Tafel einheitlich ausrichten, nächste Bedingung zuerst
- Status: überholt (B-245 Kartenreihe ersetzt den Kartentisch)
- Aufwand: S
- Idee: Name/Sterne in der Tafel in Normal und Albtraum gleich ausgerichtet; Handy `.map-need` linksbündig; in `.map-cond` zuerst die nächste Abzeichen-Stufe, Gold danach.
- Akzeptanzkriterien:
  - 1280x800: `.map-name` in beiden Modi gleiche x-Lage (±2); 844x390 Albtraum gesperrt: `.map-need` links an `.map-name` (±4).

### B-271: Grand-Prix-Ring: Bremstafeln 3-2-1 vor Kurve (17,10)
- Status: verworfen (Mensch 04.12.: nur Kiesbett B-270 gebaut)
- Aufwand: S
- Idee: Drei Bremstafeln 3-2-1 im rechten Rand neben der Geraden vor K6 (x 1136 Entwurfs-px, Zeile 6,6–8,6), Skizze im Artboard „Weitere Ideen“. Kein Bauplatz betroffen.
- Akzeptanzkriterien:
  - Tafeln ganz im Rand, nicht auf Feldkacheln; Test decor (dayReserve deckt die Box).

### B-272: Grand-Prix-Ring: gemähtes Karo im leeren Innenfeld
- Status: verworfen (Mensch 04.12.: nur Kiesbett B-270 gebaut)
- Aufwand: S
- Idee: Flaches Karo-Mähmuster im Innenfeld Spalte 13–16, Zeile 4–7, Deckkraft höchstens 0,14, bleibt bebaubar (Skizze „Weitere Ideen“).
- Akzeptanzkriterien:
  - Türme und Bauvorschau auf dem Karo klar lesbar (Screenshot); nur Optik.

### B-273: Grand-Prix-Ring: Siegerpodest mit Pokal beim ZIEL
- Status: verworfen (Mensch 04.12.: nur Kiesbett B-270 gebaut)
- Aufwand: S
- Idee: Siegerpodest mit Pokal im linken Rand unten beim ZIEL (x 18–138, y 660–740 Entwurfs-px), Gegenstück zur Startampel. Achtung: muss im Canvas-Rand liegen, wenn es sich bewegen soll (links außerhalb des Canvas steht alles still).
- Akzeptanzkriterien:
  - Liegt im Rand, verdeckt Ziel-Bogen und Weg nicht; Test decor.

### B-274: Grand-Prix-Ring: Kies-Spritzer schneller Gegner in den Auslaufzonen
- Status: verworfen (Mensch 04.12.: nur Kiesbett B-270 gebaut)
- Aufwand: M
- Idee: Schnelle Gegner werfen in den Zonen K1, K5, K6, K7 3–5 Kieskörner auf (macht Tempo sichtbar). Nur Zeichnen, entfällt bei reduzierter Bewegung. Setzt B-270 voraus.
- Akzeptanzkriterien:
  - Teilchen gedeckelt (Desktop/Handy), keine bei reduced motion; Test fx.

### B-275: Grand-Prix-Ring: Posten und Tribüne reagieren auf das Spiel
- Status: verworfen (Mensch 04.12.: nur Kiesbett B-270 gebaut)
- Aufwand: M
- Idee: Boss auf der Strecke → Streckenposten zeigen gelbe Flaggen; geschaffte Welle → Karo-Flagge schwenken, Tribüne macht La-Ola. Liest nur den Spielzustand, keine Änderung der Spiel-Logik. Hinweis: Tribüne und linke Posten liegen außerhalb des Canvas und bewegen sich heute gar nicht (siehe Befund Bewegung außerhalb des Canvas) – vorher lösen.
- Akzeptanzkriterien:
  - Zustand nur gelesen (kein Eingriff in `game.js`); Test render für Flaggenfarbe je Zustand; reduced motion: still.

### B-290: Regal ab 4 Kapiteln: 3-Deckel-Fenster plus Buchrücken
- Status: vorschlag
- Aufwand: M
- Idee: Erst nötig, wenn Kapitel 4 kommt. Höchstens 3 Buchdeckel sind sichtbar: das nächste gesperrte Kapitel und die zwei davor. Ältere und fernere Kapitel stehen als schmale Buchrücken mit Nummer und Stern bzw. Schloss daneben, auf dem Desktop mit senkrechtem Namen. Das Fenster wandert mit dem Fortschritt. Ab 8 Kapiteln braucht das Regal Pfeile zum Blättern (noch nicht entworfen). Entwurf: Flächen „Regal-5-Kapitel“ und „Handy-5-Kapitel“ (https://claude.ai/artifact/M9RbQekDb2F4ynniG5onoX).
- Akzeptanzkriterien:
  - Bei 5 Kapiteln sind die Deckel auf dem Desktop etwa 330 px breit und die Rücken 64 px; bei 667 sind es 168 px und 34 px. Nichts läuft über den Rand.
  - Neue Tokens `book-4-a/b`, `book-5-a/b` und `size-chapter-spine` im Design-System.
  - Ein Buchrücken öffnet sein Kapitel und ist per Tastatur erreichbar.

## Gebaut (Ledger, Code oder main)

### B-036: Fliegende Gegner
- Status: vorschlag
- Aufwand: L
- Idee: Flieger ignorieren den Weg und fliegen in gerader Linie zum Ziel. Nur Pfeilturm, Scharfschütze und Blitzturm treffen sie. Bricht die Annahme "alle Gegner folgen dem Weg" in `game.js`.
- Akzeptanzkriterien:
  - `ENEMY_TYPES.flyer` mit `flying: true`; Türme haben `canHitAir`.
  - Test: Kanone und Frostturm ignorieren Flieger, Pfeilturm trifft sie, Flieger verliert Leben am Ziel.
  - Wellen ab etwa Welle 8 enthalten Flieger, Balancing-Tests bleiben grün.

### B-039: Verzweigte Upgrades auf Stufe 3
- Status: vorschlag
- Aufwand: L
- Idee: Bei Stufe 3 wählt der Spieler einen Pfad, z. B. Kanone → Brandbombe (Brennschaden) oder Streubombe (größerer Radius). Verbindet Türme mit echten Entscheidungen.
- Akzeptanzkriterien:
  - `branches` je Turmtyp in `src/config.js`.
  - Test: Pfadwahl ändert Werte, ist endgültig, Verkaufswert berücksichtigt die Kosten.
  - Turm-Info zeigt die Wahl verständlich an.

### B-287: Bergwerk im Albtraum (Verlassene Mine)
- Status: aufgeteilt in B-287a–c (BACKLOG, 2026-12-05)
- Aufwand: L
- Idee: Das Bergwerk bekommt eine Albtraum-Fassung als nächtliche, verlassene Zwergenmine mit Geister-Zwergen, Augen in den Stollen und glühenden Kristallen. Brief: `docs/design/briefs/bergwerk-albtraum.md`.
- Akzeptanzkriterien:
  - Albtraum auf dem Bergwerk wählbar (`noNightmare` entfällt), nur Testserver bis Freigabe.
  - Perfektes Spiel bis Welle 20 möglich (Leitplanke), nicht leichter als Normal auf dem Bergwerk.
  - Alle Einheiten auf 1280x800 und 844x390 auch im Dunkeln lesbar.

### B-288: Pirateninseln (Schatzkarten-Karte)
- Status: vorschlag
- Aufwand: L
- Idee: Eine Piratenkarte im Look einer Schatzkarte. Gebaut wird nur auf 3 bis 4 Inseln, und die Gegner ziehen vom Schiff über Inseln und Brücken zum Schatz-X. Ein Hai und ein Strudel helfen ein wenig. Zwei Zielbilder: gemalt mit Schatzkarten-Details, und eine freie Pergament-Version. Brief: `docs/design/briefs/piraten.md`.
- Akzeptanzkriterien:
  - Auf den ersten Blick als Piraten-Schatzkarte erkennbar (1280x800 und 844x390); Bauen nur auf Inseln (~35–45 % des Felds).
  - Hai und Strudel sichtbar, mit kleiner Wirkung, Zahlen in `config.js`; die Karte ist nicht leichter als der Vulkan.
  - Perfektes Spiel bis Welle 20 möglich (Leitplanke); nur Testserver bis zur Freigabe.

### B-291: Pirateninseln im Albtraum (Seeschlacht im Abendrot oder Eisige Nordsee)
- Status: freigegeben (Variante B, siehe BACKLOG)
- Aufwand: L
- Idee: Die Pirateninseln bekommen eine Albtraum-Fassung ohne Grusel. Der designer zeichnet zwei mutige Zielbilder (Seeschlacht im Abendrot, Eisige Nordsee), der Mensch wählt eines. Nur Optik; der Hai wirkt gleich, bekommt aber einen neuen Look. Brief: `docs/design/briefs/piraten-albtraum.md`.
- Akzeptanzkriterien:
  - Albtraum auf den Pirateninseln wählbar; perfektes Spiel bis Welle 20 möglich (Leitplanke), nicht leichter als Normal.
  - Desktop (1280x800) und Handy (844x390) gut lesbar, auch zwischen Rauch und Effekten; bebaubare Inseln sofort erkennbar.
  - Nur Testserver bis zur Freigabe.

### B-298: Karte „Küstenwacht“ (Hafenstadt, Angriff übers Meer)
- Status: vorschlag
- Aufwand: L
- Idee: Eine Hafenstadt wird vom Meer angegriffen. Gegner fahren auf Booten über zwei Wasserwege, im Wasser trifft sie nur der Scharfschütze (Meteor und Kälteschock nicht), an zwei Anlegestellen landen sie und laufen auf zwei Landwegen zu zwei Toren. Brief: `docs/design/briefs/kuestenwacht.md`.
- Akzeptanzkriterien:
  - Im Wasserabschnitt trifft nur Reichweite ab Schwellwert (Scharfschütze), an Land alle Türme; Test belegt es.
  - Zwei Landungen, zwei Tore; perfektes Spiel bis Welle 20 möglich (Leitplanke).
  - Desktop (1280x800) und Handy (844x390) gut lesbar.
  - Neue Mechanik: nur Testserver, Mensch entscheidet über Live.

### I-Küstenwache-Geisterflotte: Albtraum der Küstenwache als Geisterflotte (Vorschlag)
- Status: vorschlag (Mensch 06.12. „ja“ zum Anlegen; Bauen erst nach Freigabe, nur Testserver, kein Selbst-Merge)
- Idee: Mondnacht, grüne Irrlichter, Geisterschiffe, Stadt warm beleuchtet. Entwurf: `docs/design/export/kuestenwacht-geisterflotte/` (Szene, positions.json, animationen.json, figures/), Bauvorlage `docs/design/elemente/Karte-Kuestenwacht-Geisterflotte.md`, Artefakt https://claude.ai/artifact/5h4tFvMUuTtHzXz3uxYWbQ. Brief: `docs/design/briefs/kuestenwache-albtraum.md`.
- Für den developer: (1) Verlauf `coast-sea-ghost` in `src/svg-figure.js` (Stops `[[0,'#0d3440'],[0.55,'#082436'],[1,'#040f22']]`); (2) vier Hindernisse in `config.js` `obstacles` für den Albtraum: Geisterwrack (9,5), Grabstein (5,9), Anker (13,10), Irrlichtfels (9,12), **Hindernisse und Wirkung entscheidet der Mensch**; (3) Animationen aus `animationen.json`; (4) Szene und Außenrand einbauen; nur Testserver.
- Grenzen: keine Änderung am Weg, kein Balancing ohne den Menschen.

### B-307: Zangenangriff neu malen als Erntefest-Dorf (Theme/Story)
- Status: vorschlag
- Idee: Zangenangriff komplett neu gemalt, Qualität wie Küstenwache/Weihnachtsdorf; Theme: Erntefest im Herbstdorf, Monster brechen aus zwei Richtungen ein. Zwei Varianten: A logik-gleich, B mutig mit neuen Hindernissen im Feld. Neue Karten haben künftig immer Theme/Story. Brief: `docs/design/briefs/zangenangriff-erntefest.md`.
- Akzeptanz: Dorf und Fest auf den ersten Blick; Qualität wie Küstenwache; geprüft bei 1280/1920/2560/844; bei B Welle 20 ohne Lebensverlust möglich, Mensch entscheidet nach Spieltest.
- Albtraum (11.12., /entwurf): "Fest verwüstet" als Mondnacht mit Kürbislaternen, Delta auf Normal-B, fertig als Entwurf (Szene, Bewegung, Fläche); Bauvorlage `docs/design/elemente/Karte-Zangenangriff-Erntefest-Albtraum.md`, Brief `docs/design/briefs/zangenangriff-erntefest-albtraum.md`. Einbau erst nach Wahl und Logik-Freigabe von Normal-B, nur Testserver.

### B-308: Wiese neu malen mit Theme (erste Karte)
- Status: vorschlag
- Idee: Wiese (`meadow`, Startkarte) komplett neu gemalt, Qualität wie Küstenwache/Erntefest; heller Frühlingsmorgen, Weg/Fluss/See/Brücken logisch gleich, neue Hindernisse im Feld erlaubt, Story erfindet der designer. Eine Variante, Albtraum später. Brief: `docs/design/briefs/wiese-neu.md`.
- Akzeptanz: Eingang, Ziel und Weg auf den ersten Blick klar; Qualität wie Küstenwache; geprüft bei 1280/1920/2560/844; Welle 20 ohne Lebensverlust möglich, Mensch entscheidet nach Spieltest.

### B-309: Eiswelt neu malen mit Theme (Normal + Albtraum)
- Status: vorschlag
- Idee: Eiswelt (`ice`) komplett neu gemalt, Stimmung Pirateninseln "Eisige Nordsee", kalter Tag, mutig; Weg/Bauplätze/Balancing bleiben, Story vom designer, Albtraum frei als schwerere Version. Brief: `docs/design/briefs/eiswelt-neu.md`.
- Akzeptanz: Eingang, Ziel und Weg auf den ersten Blick klar; Qualität wie Wiese neu; geprüft bei 1280/1920/2560/844; Welle 20 ohne Lebensverlust möglich, Mensch entscheidet nach Spieltest.
- Tests: keine (nur Doku/Export).

### B-310: Vulkan neu malen mit Theme (Normal + Albtraum)
- Status: vorschlag
- Idee: Vulkan (`volcano`) komplett neu gemalt, Thema Feuerdrachen, Lava und Schatz, Stimmung wie heutiger Vulkan, Licht designer frei, mutig; Weg/Bauplätze/Balancing bleiben, Story vom designer, Albtraum frei als schwerere Version. Brief: `docs/design/briefs/vulkan-neu.md`.
- Akzeptanz: Eingang, Ziel und Weg auf den ersten Blick klar; Qualität wie Eiswelt neu; geprüft bei 1280/1920/2560/844; Welle 20 ohne Lebensverlust möglich, Mensch entscheidet nach Spieltest.
- Tests: keine (nur Doku/Export).

### B-316: Eigene Horde je Karte (Pilot: Eiswelt und Vulkan)
- Status: freigegeben, ins Backlog (13.12.)
- Idee: Jede Karte bekommt einen deutlichen Gegner-Schwerpunkt und 3 bis 4 angekündigte Sonderwellen aus vorhandenen Gegnern, auch im Albtraum. Brief: `docs/design/briefs/karten-horden.md`.
- Akzeptanz: gewohnter Aufbau verliert auf den Pilotkarten Leben, mit angepasstem Aufbau Welle 20 schaffbar; beide Karten spielen sich klar verschieden (Spieltest); übrige Karten unverändert.
- Tests: Unit-Tests für die Wellen je Karte (Sonderwellen an den festen Stellen, Vorschau passt zu den Spawns); keine Balancing-Tests.

### B-326: Manta Bay im Albtraum (Nachtrennen an der Bucht)
- Status: vorschlag
- Idee: Nachtrennen am Meer mit Neon, Leuchten und Gala-Glamour, ohne Grusel. Brief: `docs/design/briefs/manta-bay-albtraum.md`.
- Akzeptanz: Albtraum auf Manta Bay wählbar; auf den ersten Blick ein Nachtrennen am Meer; Einheiten auf Desktop und Handy quer gut lesbar; Schwierigkeit per menschlichem Spieltest.

### B-328: Manta Bay, Fahrerlager links oben (Normal und Albtraum)
- Status: vorschlag
- Idee: Transporter, zwei Zelte und Vorführ-Rund auf der leeren Wiese links oben, Schildkröte ins Wasser. Bauvorlage `docs/design/elemente/Karte-Manta-Bay-Albtraum.md`.
- Entschieden 13.12. (Mensch): 8 Kacheln gesperrt; Fahrerlager Normal gebaut (`src/painted-manta-lager.js`).
- Akzeptanz: Fläche links oben gefüllt; keine Türme auf Zelten oder Transporter, falls gesperrt.

### B-329: Alva als Erzählerin und geführter Einstieg (Wiese)
- Status: vorschlag
- Aufwand: L
- Idee: Alva, eine junge Kastellanin, begleitet den Spieler durchs ganze Spiel und bringt ihm in den ersten Runden auf der Wiese das Spielen bei, ohne Erklärtexte. Figur gewählt (13.12.): `docs/design/export/erzaehlerin/`. Brief: `docs/design/briefs/kastellan-einstieg.md`.
- Akzeptanzkriterien:
  - Ein neuer Spieler setzt in unter 30 Sekunden ohne Lesen seinen ersten Turm.
  - Er gewinnt die Wiese beim ersten Versuch (Spieltest mit einer fremden Person).
  - Kleinste Version: Alva mit Sprachbox und die drei geführten Schritte (setzen, Welle, ausbauen) auf der Wiese.
  - Neue Texte stehen in einer Textdatei (Vorbereitung Englisch).

### B-333: Akt II: Pirateninseln als Nacht der Entführung
- Status: Entwurf abgenommen 14.12., Einbau siehe BACKLOG
- Idee: Die Akt-II-Fassung der Pirateninseln ersetzt die "Eisige Nordsee": Nacht und Geister im Stil der Geisterflotte, ein Geisterschiff trägt Alvas Licht fort. Brief: `docs/design/briefs/piraten-akt2.md`.
- Akzeptanzkriterien: Wendung auf den ersten Blick spürbar; Wegverlauf und Akt I unverändert; 3 bis 4 neue Hindernisse nur in Akt II; lesbar bei 1280/1920/2560/844; nicht mit der Küstenwache zu verwechseln; Schwierigkeit entscheidet der Spieltest.

### B-336: Gegner-Buch (Bestiarium) im Menü
- Status: freigegeben (nach BACKLOG, 19.12.)
- Aufwand: M
- Spaß: mittel
- Idee: Ein Buchrücken im Menü zeigt jeden schon getroffenen Gegner als gemaltes Kärtchen mit Namen, Schwäche und Tipp; nicht gesehene als Schattenriss. Nachschlagen plus Sammelspaß, ohne Schwierigkeitsänderung.
- Gibt es schon: Alvas Gegner-Erklärungen beim ersten Auftreten (B-329), Regal/Bücher (`SHELF`, `MAP_BOOKS`), `progress.js`. Zum Nachschlagen nichts.
- Akzeptanzkriterien:
  - `progress.js` merkt sich gesehene Gegnertypen (Test Speichern/Laden).
  - Liste aus `ENEMY_TYPES` und Texten, neue Gegner erscheinen ohne weiteren Code.
  - Desktop und 667x375 ohne Scrollen und Abschneiden (e2e).
  - Alte Spielstände bleiben gültig (fehlendes Feld = leer).

### B-362: Stufe 3 mit Pfadwahl (konkretisiert B-039)
- Status: fertig (B-362, PR #421)
- Aufwand: L
- Nacht: nein
- Idee: Beim Aufrüsten auf Stufe 3 wählt der Spieler zwischen heutiger Fähigkeit (Pfad A) und einem neuen Pfad B, endgültig, für alle fünf Türme. Brief: `docs/design/briefs/stufe3-verzweigung.md`.
- Gibt es schon: feste Stufe-3-Fähigkeiten (`master` in `config.js`, B-175/B-176/B-257/B-258). Fehlt: `branches`, Auswahl-UI, Pfad-Optik, Pfad B.
- Akzeptanzkriterien:
  - Pfadwahl je Turm in Node getestet (ändert Werte, endgültig, Verkaufswert); alte Spielstände laden.
  - Zwei Knöpfe im Turm-Menü, Pfad am Turm sichtbar, Desktop und Handy lesbar (Screenshot).

### B-367: Totengräber auf Bergwerk, Eiswelt, Vulkan, Piraten/Erntefest
- Status: eingebaut (Branch agent/totengraeber-einbau, nur Testserver, Mensch entscheidet Live)
- Idee: Der Totengräber gräbt nicht nur auf dem Friedhof, sondern auf vier weiteren Karten an eigenen gemalten Grabstellen im Karten-Thema (immer 3 Skelette, Figur unverändert, Dosierung wie Friedhof). Brief: `docs/design/briefs/totengraeber-karten.md`. Neue Mechanik, nur Testserver; Mensch entscheidet Live.
- Akzeptanzkriterien:
  - Grabstellen je Karte als gemalte Form in der Bauvorlage, lesbar auf Desktop und Handy.
  - Totengräber gräbt dort, Skelette steigen aus der Stelle auf (Node-Test); Friedhof unverändert.

### B-380: Weltebenen: Hierarchie auf der Weltkarte, Welten-Ebene ab Akt 3 (Brief)
- Status: vorschlag
- Aufwand: L
- Idee: Schritt 1: heutige Insel bekommt Hierarchie (kleine Marker, vier Ortszustände, Weiterspielen-Knopf, ein Fortschrittsschild, feste Leiste unten, Gebietsnamen im Land). Schritt 2 mit Akt 3: Welten-Ebene mit mehreren Landmassen. Brief: `docs/design/briefs/weltebenen.md`.
- Akzeptanzkriterien:
  - Alle Ansichten ohne Scrollen (1280x800, 1920x1080, 844x390, 667x375), nichts verdeckt
  - Nächstes Ziel auf den ersten Blick erkennbar; Weiterspielen: 1 Klick (auch bei allem geschafft)
  - Alte Spielstände laden; nur Testserver, Mensch entscheidet Live
- Nacht-geeignet: nein (Design-Brief, neue Ansicht)

## Überholt: Endlos-Modus entfernt, alte Albtraum-Zeichnungen neu gemalt oder gelöscht

### B-201: Albtraum Zangenangriff: Weg-Kontrast anheben
- Status: freigegeben (BACKLOG)
- Aufwand: S
- Idee: Weg (`path.main #d6ab70`) hebt sich kaum vom hellbraunen Boden ab (Muss-Befund). Weg heller/kühler (Richtung `#ecdcb8`) oder Boden ca. 15 % dunkler, nur Theme-Farben in `src/config.js`.
- Akzeptanzkriterien:
  - Luminanzabstand Weg-Mitte zu Boden mindestens 25 % (Pixelprobe im Screenshot).

### B-202: Albtraum Zwei Fronten: Weg aufhellen
- Status: freigegeben (BACKLOG)
- Aufwand: S
- Idee: Weg und Boden beide lila-grau, nur die Kanten tragen die Lesbarkeit. Weg heller (cremig-lila), Boden etwas dunkler.
- Akzeptanzkriterien:
  - Luminanzabstand Weg-Mitte zu Boden mindestens 25 %.

### B-203: Albtraum Vulkan: Bodenrisse beruhigen, Weg wärmer
- Status: freigegeben (BACKLOG)
- Aufwand: S
- Idee: Leuchtende Bodenrisse sind so laut wie die Lava, Feld wirkt unruhig. Risse ca. 50 % weniger Dichte/Deckkraft, volles Leuchten nur für Lavaflüsse. Weg-Mitte `#8b7468` wärmer setzen.
- Akzeptanzkriterien:
  - Höchstens halb so viele Rissstriche pro Fläche, Lavaflüsse unverändert.

### B-204: Albtraum Zangenangriff: Glut-Deko vom Weg nehmen
- Status: freigegeben (BACKLOG)
- Aufwand: S
- Idee: Orange Glut-Schnörkel und Glimmpunkte liegen auf dem Weg und sind mit Effekten verwechselbar. Nur neben den Weg legen.
- Akzeptanzkriterien:
  - Kein Deko-Element überlappt Wegkacheln, Test in `tests/decor`.

### B-205: Albtraum-Signatur: leises Weg-Glühen in Weltfarbe (mutig)
- Status: vorschlag
- Aufwand: M
- Idee: Einheitlicher, statischer, leiser Glüh-Strich am Wegrand in der Weltfarbe auf allen Albtraum-Karten. Stärkt Einheitlichkeit und Lesbarkeit. Neues Token je Welt im Design-System.
- Akzeptanzkriterien:
  - Wegrand auf allen 5 Karten sichtbar, Frame-Zeit unverändert, Token in `docs/design/system/`.

### B-206: Albtraum-Wiese: mehr Baum- und Buschaugen
- Status: freigegeben (BACKLOG)
- Aufwand: S
- Idee: Jeder 2.-3. Randbaum (oben/rechts) bekommt ein Augenpaar im Astloch (`twistedTreeEyes` öfter), dazu 2-3 Büsche unten mit selten blinzelnden Augen (period ~8 s). Teilchen-Budget: `blink` 10 -> 14, `rise` 24 -> 18. Nur Rand, mind. 1 Kachel Abstand zum Weg, Handy höchstens halb so viele, Augen höchstens 6 px.
- Akzeptanzkriterien:
  - Mindestens 8 sichtbare Augenpaare im Rand (Desktop 1280x800).
  - Test: kein neues Element auf Weg-Kacheln; Teilchensumme unter `maxDesktop`/`maxCompact`.

### B-207: Albtraum-Augen folgen dem Geschehen
- Status: vorschlag
- Aufwand: M
- Idee: Pupillen aller Albtraum-Augen verschieben sich um höchstens 1 px Richtung Mauszeiger oder nächsten Gegner. Gemeinsames Merkmal aller Albtraum-Karten, in `src/render-nightmare.js`.
- Akzeptanzkriterien:
  - Test prüft Pupillenversatz <= 1 px und Richtung; bei `prefers-reduced-motion` statisch.

### B-208: Albtraum-Wiese: Schattenhand und Irrlichter
- Status: vorschlag
- Aufwand: M
- Idee: Alle 20-30 s taucht kurz (1,5 s) eine dunkle Hand am Seeufer auf; statt einzelner `rise`-Funken 2 langsam pendelnde türkise Irrlichter mit Halo.
- Akzeptanzkriterien:
  - Höchstens 1 Hand gleichzeitig, nie auf dem Weg; Teilchenzahl nicht höher als heute.

### B-209: Kleine Gruselelemente auf den übrigen Albtraum-Karten
- Status: freigegeben (BACKLOG)
- Aufwand: M (je Karte S)
- Idee: Je Karte zuerst ein S-Element: Eis – schwache Augen hinter Eisblöcken (alpha 0,5) oder Atemwölkchen aus dem Tannendickicht; Zangenangriff – Glutaugen in verkohlten Baumstümpfen; Zwei Fronten – Augen in den Gruftfenstern blinzeln echt, Geisterschleier zwischen Grabsteinen; Vulkan – Augenpaare mit Lid in Basaltspalten. Später (M): Gesicht unter dem Eis, Krähen, Grabhand, Lava-Schlitzauge.
- Akzeptanzkriterien:
  - Je Karte sichtbar im Screenshot, nicht auf dem Weg (Test), Teilchenbudget eingehalten, Augen nicht mit Glutpunkten/Gegnern verwechselbar.

### B-254: Endlos: Kleinkram aus dem Review von PR #164
- Status: vorschlag
- Aufwand: S
- Idee: (1) Speicherstand-Prüfung: Summe der Bonus-Stapel höchstens floor(Welle / 5) (src/endless-save.js, manipulierte Stände). (2) Zinsen nur einmal anzeigen (Münz-Effekt am Weg oder Meldung, nicht beides; src/game.js / src/main.js). (3) Bonus-Karte als Bauteil ins Design-System. (4) Lauf ab Welle 25 mit „neuer Lauf“ verworfen: Karte zeigt Abzeichen zusammen mit „Noch nicht gespielt“ (Rekord erst am Laufende).
- Akzeptanzkriterien: je Punkt ein Unit-Test bzw. Bauteil-Eintrag.

## Steht im Backlog

### B-311: Weltkarte mit Kampagne statt Bücherregal
- Status: freigegeben, ins Backlog (B-311a bis B-311f, 12.12.)
- Idee: Gemalte Pergament-Landkarte eines Reichs ersetzt das Bücherregal; Weg Ort für Ort freigeschaltet (Wiese Start), kurze Story-Tafeln (rote Linie „Fluch breitet sich aus“), Event-Ort abseits, Albtraum als Akt 2. Brief: `docs/design/briefs/weltkarte-kampagne.md`.
- Akzeptanz: alle Orte ohne Scrollen bei 1280x800/844x390/667x375; höchstens 2 Klicks bis „Spielen“; alte Spielstände laden, gewonnene Orte offen (Test); kleinste Version Akt 1 komplett.
- Tests: Freischaltung und Spielstand-Übernahme in Node (progress), Layout per e2e.

### B-338: Englisch als zweite Sprache (Text-Schicht)
- Status: vorschlag (braucht /grillme für den Umfang, Steam-Grundlage 1)
- Aufwand: L
- Spaß: niedrig (kommerziell Pflicht)
- Idee: UI-Texte, Alva-Sätze, Gegner- und Turmnamen wandern in `src/texts.js` mit `de`/`en`, Sprachschalter im Menü, Standard nach `navigator.language`. Erst Menü, HUD, Turm-Panel, Einstieg; Story-Tafeln danach.
- Gibt es schon: nichts gefunden; Texte verstreut, auch in config.js (`TOWER_TYPES`-Namen, `TARGET_MODE_NAMES`).
- Akzeptanzkriterien:
  - `t('key')` mit Rückfall auf Deutsch; Test: `de` und `en` haben dieselben Schlüssel.
  - Wächter-Test meldet neue deutsche Literale in Schicht 1 (Menü, HUD, Panel).
  - Sprachschalter gespeichert, Wechsel ohne Neuladen.
  - Englische Texte auf 667x375 nicht abgeschnitten (e2e).

### B-341: Neue Karte "Jahrmarkt: Das Fest der letzten Lichter"
- Status: vorschlag (Brief fertig: `docs/design/briefs/jahrmarkt.md`; als Nächstes grauer Weg, dann designer; nur Testserver)
- Aufwand: L
- Spaß: hoch
- Idee: Freundlichste Karte, Abend mit Lichterketten, Riesenrad als großes Feldelement, Zelte und Karussell als Hindernisse. Gegenpol zu Friedhof und Mine. Geschichte: das letzte Fest vor dem Winter, die Gegner stören die Lichter. Albtraum später: verlassener Rummel.
- Gibt es schon: Erntefest (Fest-Stimmung, `docs/design/export/zangenangriff/`), Lichter und Laternen in `src/props.js`, Weihnachtsdorf (Lichterketten). Kein Jahrmarkt in Karten und Briefs (grep 19.12.).
- Fehlt: Brief, Weg, Entwurf (Riesenrad, Zelte, Karussell mit Bewegung), Story-Text.
- Idee (geschärft 19.12.): Jahrmarkt als Falle der Gegner, Abenddämmerung, Weg als Schleife um das Riesenrad, mutiges Feld, nur Optik und Story. Details im Brief.
- Akzeptanzkriterien: Riesenrad und Lichterketten auf den ersten Blick; ca. 150+ Bauplätze; Abnahme bei 1280/1920/2560/844.
- Nacht-geeignet: nein (grauer Weg und Entwurf nach Freigabe; Karten-Schichten nie selbst mergen)

### B-376: Weltkarte: Tafel hebt das nächste Stern-Ziel hervor (Nachtlauf 20.12.)
- Status: freigegeben (Mensch 20.12., nach BACKLOG)
- Aufwand: S
- Idee: In `worldCardHtml` trägt das erste noch nicht erreichte Stern-Ziel die Klasse `wc-next` (goldener Pfeil), damit man auf dem Handy nicht suchen muss.
- Akzeptanzkriterien:
  - Karte mit 1 von 3 Sternen: genau ein Listenpunkt mit `wc-next`, der zweite Stern; bei 3 Sternen keiner (`tests/screens.test.js`)
  - Darstellung bei Desktop und 667x375 lesbar (Mensch prüft)
- Gibt es schon: Stern-Ziele mit Haken `src/screens.js` (`starGoals`, `worldCardHtml`), Sterne am Ort (`wp-stars`) / Fehlt: Markierung `wc-next` (grep in `src/`, `style.css` ohne Treffer)
- Nacht-geeignet: nein (braucht Änderung an `style.css`)
- Nacht-Vorschlag: entschieden

### B-377: Weltkarte: Klickton am Ort, dumpfer Ton bei gesperrtem Ort (Nachtlauf 20.12.)
- Status: freigegeben (Mensch 20.12., nach BACKLOG)
- Aufwand: S
- Idee: Klick auf einen offenen Ort spielt `worldPick`, auf einen gesperrten `worldLocked`; die Tafel nennt weiter `chapterNeed`.
- Akzeptanzkriterien:
  - Offener Ort löst genau ein Ereignis `worldPick` aus, gesperrter genau `worldLocked` ohne Spielstart (`tests/screens.test.js`)
  - Ereignisse in `src/sound-events.js` eingetragen, vorhandene Töne aus `assets/` wiederverwendet (kein neuer Ton ohne Lizenzfrage)
- Gibt es schon: `chapterNeed` und Ortsklick in `src/screens.js`, Ereignisliste `src/sound-events.js` / Fehlt: `worldPick`, `worldLocked` (grep in `src/` ohne Treffer)
- Nacht-geeignet: ja (kein Risiko-File; Prüfung beim Freigeben: `src/main.js` nicht nötig)
- Nacht-Vorschlag: entschieden

### B-378: Testseite: Weltkarte-Zustand per Knopf setzen (Nachtlauf 20.12.)
- Status: freigegeben (Mensch 20.12., nach BACKLOG)
- Aufwand: S
- Idee: Knöpfe "Alles offen", "Nur Anfang", "Akt II frei" an der Testseite erzeugen den passenden Fortschritt für die Weltkarte.
- Akzeptanzkriterien:
  - Helfer "Nur Anfang": `mapCards` meldet genau eine offene Karte; "Alles offen": alle offen (`tests/screens.test.js`)
  - Knöpfe in `src/test-page.js`, Logik als reine Funktion in `src/test-tools.js`
- Gibt es schon: Schalter "Alles offen" (`allOpen`, `src/test-page.js` Zeile 18, `src/screens.js` `mapCards`) / Fehlt: Stufen "Nur Anfang" und "Akt II frei"
- Nacht-geeignet: ja
- Nacht-Vorschlag: entschieden
