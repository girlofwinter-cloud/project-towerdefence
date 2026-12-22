

### B-177: Ungenutzte Wisch-Helfer entfernen (Aufräumen nach B-137)
- Status: fertig
- Aufwand: S
- Idee: Seit B-137 nutzt nur noch die Testdatei `clampScroll`, `scrollEdges`, `gestureKind`, `dragScroll` in `src/viewport.js` und `VIEWPORT.tapSlop` in `src/config.js`. Samt ihrer Unit-Tests entfernen (Testlöschung freigegeben vom Menschen 2026-11-27). Dazu Token für die Handy-Bedienspalte (104 px, `--col` in `style.css`) ins Design-System.
- Akzeptanzkriterien:
  - Keine Wisch-Funktionen mehr im Code, `npm test` und e2e grün, Spalte als Token in `docs/design/system/`.

### B-167: Fledermäuse: Flieger, die Kanone und Frost nicht treffen (Spiel-Logik)
- Status: fertig
- Aufwand: M
- Idee: Einfachere Variante von B-036 (ersetzt sie): Fledermäuse folgen dem normalen Weg (kein eigener Luftweg, `path.js` bleibt), fliegen aber. Türme haben `hitsAir`: Pfeil, Scharfschütze und Blitz ja; Kanone und Frost nein (auch kein Flächenschaden, keine Verlangsamung). Der Kettenblitz kann auf Fledermäuse überspringen. Fähigkeiten (Meteor, Kälteschock) treffen sie.
- Werte als Vorschlag in `ENEMY_TYPES.bat`: hp 30, speed 1.8, reward 3, leak 1. Kommen in Schwärmen von 6 bis 10.
- Akzeptanzkriterien:
  - Tests: Kanone und Frost zielen nicht auf Fledermäuse, und der Flächenschaden der Kanone verletzt sie nicht. Pfeil und Scharfschütze treffen sie, und der Kettenblitz springt auf sie über.
  - Die Turm-Info zeigt "Trifft Flieger" bzw. "Trifft keine Flieger". Die Fledermaus hat eine eigene Figur und einen Bodenschatten, der unter ihr versetzt liegt (damit man sieht, dass sie fliegt).
  - Wann sie in den Wellen vorkommen, regelt B-171.

### B-168: Irrlicht: weicht langsamen Geschossen aus (Spiel-Logik)
- Status: fertig
- Aufwand: M
- Idee: Ein flackerndes Licht, das in großen Abständen läuft (nie in Klumpen). Geschosse mit `projectileSpeed` unter `dodgeBelow` (z. B. 11, das trifft Kanone 7 und Frost 10) verfehlt es mit `dodgeChance` (z. B. 0,7). Flächenschaden nimmt es nicht, Rückstoß wirkt nicht. Blitz (sofort), Pfeil (12) und Scharfschütze (30) treffen normal.
- Werte als Vorschlag: hp 60, speed 1.5, reward 6, Abstand beim Erscheinen 1,5 s.
- Akzeptanzkriterien:
  - Tests mit festem Zufall (Seed): Ausweichen nur bei langsamen Geschossen, kein Flächenschaden und kein Rückstoß; Blitz und Pfeil treffen immer.
  - Ein ausgewichenes Geschoss zeigt sichtbar "Verfehlt" (kurzes Aufflackern). Alle Zahlen stehen in `config.js`.

### B-169: Panzerkäfer: Schale fängt die ersten Treffer ab (Spiel-Logik)
- Status: fertig
- Aufwand: M
- Idee: Eine Schale mit `shellHits` Schichten (z. B. 5). Jeder Treffer nimmt eine Schicht ab und macht keinen Schaden, egal wie stark er ist. Viele kleine Treffer (Pfeil mit Aufwärmen, jeder Sprung des Kettenblitzes) knacken die Schale schnell. Große Einzeltreffer (Kanone, Scharfschütze) verpuffen an ihr. Flächenschaden zählt als ein Treffer je Käfer. Verlangsamung wirkt auch auf die Schale.
- Werte als Vorschlag: hp 120, speed 1.0, reward 10, leak 2. Laufen in Gruppen von 3 bis 5 mit den Trollen.
- Akzeptanzkriterien:
  - Tests: Die ersten `shellHits` Treffer machen 0 Schaden und danach normalen Schaden. Jeder Sprung des Kettenblitzes zählt als ein Treffer. Der Scharfschütze ignoriert zwar Rüstung, aber nicht die Schale.
  - Die Schale ist sichtbar (Schichten bzw. Risse); fällt die letzte Schicht, gibt es einen Splitter-Effekt.

### B-170: Glutling: immun gegen Verlangsamung und Einfrieren (Spiel-Logik)
- Status: fertig
- Aufwand: S
- Idee: Ein schneller Feuergeist (`slowImmune: true`): Frost-Treffer machen nur ihren kleinen Schaden, es gibt kein Verlangsamen und kein Einfrieren. Der Kälteschock wirkt nur halb. Auf der Vulkankarte kommt er öfter vor (`themed`).
- Werte als Vorschlag: hp 70, speed 2.0, reward 6.
- Akzeptanzkriterien:
  - Tests: Frost verlangsamt nicht und friert nicht ein, der Kälteschock wirkt mit halber Stärke.
  - Die Turm-Info des Frostturms nennt die Ausnahme. Der Glutling hat eine eigene Figur mit Glut-Partikeln.

### B-171: Wellen-Mix mit den neuen Gegnern und Messung "jeder Turm wird gebraucht" (Balancing)
- Status: fertig
- Aufwand: M
- Idee: B-167 bis B-170 in `waveFor` einbauen (Vorschlag: Fledermäuse ab Welle 6, Glutlinge ab 8, Irrlichter ab 10, Panzerkäfer ab 11). Je Karte über `themed` andere Schwerpunkte, damit nicht jede Karte dieselbe Lösung hat.
- Messung in `tests/balance/`:
  - Neue Strategie "nur Kanone + Frost" (z. B. `['cannon','cannon','frost','cannon']`): Sie darf Welle 20 nicht mehr ohne Lebensverlust schaffen (vorher messen und den Wert festhalten).
  - Jede Karte bleibt perfekt spielbar (siehe "Perfektes Spiel möglich"); die perfekte Reihenfolge enthält Pfeil oder Blitz.
  - Ziel "recht schwer, aber gut" bleibt: Die stärkste Mischung wird mitgemessen und darf nicht leichter werden als heute.
- Freiwillig, nur wenn die Messung es zeigt: Die Kanone wird leicht abgeschwächt, z. B. fällt ihr Flächenschaden zum Rand hin auf 50 % ab. Darüber entscheidet der Mensch gesondert.
- Akzeptanzkriterien:
  - `npm run test:balance` ist grün mit den neuen Messungen. Die Wellen-Vorschau zeigt die neuen Gegner mit Symbol.


### B-172: Stufe 3 als eigene Gestalt: Skizzen für alle fünf Türme (Design)
- Status: fertig (PR #115, 27.11.)
- Aufwand: S
- Idee: Der `designer` skizziert für jeden Turm die Stufe 3 als eigene Gestalt (keine Feinarbeit, nur zum Vorstellen) in der Bauteil-Bibliothek in Claude Design und schreibt dazu je eine Bauvorlage für den `developer`. Vorschläge:
  - Pfeil → "Adlerhorst": höher, mit Wimpel und Adlerkopf; die Pfeile ziehen eine helle Spur.
  - Kanone → "Mörserfestung": Doppelrohr auf einem Steinsockel; beim Schuss eine Rauchwolke, die Explosion mit Feuerring und kurzem Rußfleck.
  - Frost → "Eiszitadelle": ein schwebender, sich drehender Kristall, dezenter Frostnebel am Fuß; eingefrorene Gegner stecken im Eisblock.
  - Scharfschütze → "Falkenauge": Fernrohr mit Glanz; kurz vor dem Schuss ein Zielstrahl, dann eine Leuchtspur über die ganze Strecke.
  - Blitz → "Sturmspule": eine Spule mit Kugel und ständigem leisen Knistern; der Kettenblitz ist dicker und verästelt, am Boden blitzt es kurz hell.
  - Für alle gilt: Beim Aufwerten auf Stufe 3 gibt es eine Lichtsäule (Aufstiegs-Effekt). Die Figur bleibt im 20x14-Raster und auch auf dem Handy erkennbar.
  - Auch die neuen Fähigkeiten der Stufe 3 aus B-175/B-176 brauchen eine Optik (Mehrfachschuss, Brandfläche, Frostaura, Markierung, Überladung). Die Skizzen zeigen sie mit.
- Akzeptanzkriterien:
  - Je Turm eine Fläche "Stufe 1/2/3 nebeneinander" in Claude Design. Die Farben kommen aus `docs/design/system/`.

### B-173: Stufe 3: Pfeil, Kanone und Frost umsetzen (nur Optik)
- Status: fertig (PR #115, 27.11.)
- Aufwand: M
- Idee: Die Bauvorlagen aus B-172 in `render-towers.js`, `tower-fx.js` und `render-fx.js` umsetzen, einschließlich der Optik der Stufe-3-Fähigkeiten aus B-175/B-176 (die Logik dazu kommt von dort).
- Akzeptanzkriterien:
  - Auf einem Screenshot ist die Stufe 3 sofort von der Stufe 2 zu unterscheiden (Silhouette, nicht nur Farbe).
  - Effekte haben eine Obergrenze an Partikeln (Zahl in `config.js`) und sind bei `prefers-reduced-motion` abgeschwächt.
  - Tests in `tests/render.test.js` bzw. `tests/fx.test.js` laufen; `npm test` und `npm run test:e2e` sind grün.

### B-174: Stufe 3: Scharfschütze und Blitz umsetzen, dazu der Aufstiegs-Effekt (nur Optik)
- Status: fertig (PR #115, 27.11.)
- Aufwand: M
- Idee: Wie B-173 für die übrigen zwei Türme, dazu die Lichtsäule beim Aufwerten auf Stufe 3 (auch für Pfeil, Kanone, Frost), auf Wunsch mit einem eigenen Klang (Datei wählt der Mensch).
- Akzeptanzkriterien: wie B-173. Mit 20 Türmen der Stufe 3 bleibt die Bildrate auf dem Handy-Testprofil stabil.

### B-175: Stufe 3 kann etwas Neues: Grundgerüst, Pfeil und Blitz (Spiel-Logik)
- Status: fertig (PR #115, 27.11.)
- Aufwand: M
- Idee: Jeder Turm bekommt auf Stufe 3 eine feste neue Fähigkeit (`TOWER_TYPES[typ].master` in `config.js`, Text in der Turm-Info wie bei `special`). Einfacher als die Pfadwahl aus B-039; die bleibt als spätere Erweiterung möglich. Die Kosten für Stufe 3 dürfen dafür steigen (Wert über B-171 messen). Zuerst die beiden schwachen Türme:
  - Pfeil "Adlerhorst", **Mehrfachschuss**: schießt gleichzeitig auf bis zu 3 Ziele in Reichweite (Ziel 2 und 3 mit z. B. 60 % Schaden). Das Aufwärmen gilt für das Hauptziel. Stark gegen Fledermaus-Schwärme und Panzerkäfer.
  - Blitz "Sturmspule", **Gewitter** (Wunsch des Menschen statt Überladung): Alle 3 s schlägt zusätzlich ein Blitz in den dichtesten Gegnerpulk in Reichweite ein und macht Flächenschaden (trifft auch Flieger). Werte in `config.js`. Messung 27.11.: im Mix (Kanone, Pfeil, Blitz, Frost) ist der Blitz konkurrenzfähig, als Hauptturm (2× Blitz) fällt die Strategie auf Wiese schon in Welle 5. Falls nötig auch die Grundwerte anheben.
- Akzeptanzkriterien:
  - Tests: Die Fähigkeit wirkt nur auf Stufe 3; Mehrfachschuss trifft verschiedene Ziele und nie dasselbe doppelt; Gewitter hält seinen Takt je Turm ein, trifft das Zentrum des dichtesten Pulks und alle Gegner im Radius, auch Flieger.
  - In der Turm-Info steht schon auf Stufe 2 "Auf Stufe 3: ..." als Vorschau.
  - `npm run test:balance` ist grün; die Wirkung wird in B-171 mitgemessen.

### B-176: Stufe 3 kann etwas Neues: Kanone, Frost, Scharfschütze (Spiel-Logik)
- Status: fertig (PR #115, 27.11.)
- Aufwand: M
- Idee: Wie B-175 für die übrigen Türme. Die Kanone bekommt bewusst nur eine kleine Fähigkeit, weil sie heute schon zu stark ist; Frost und Scharfschütze bekommen eine, die das Zusammenspiel mit anderen Türmen belohnt.
  - Kanone "Mörserfestung", **Brandfläche**: Die Explosion hinterlässt 2 s lang brennenden Boden mit geringem Schaden über Zeit (z. B. 15 % des Treffers je Sekunde). Gegen die Panzerkäfer-Schale zählt Brandschaden nicht als Treffer.
  - Frost "Eiszitadelle", **Eisboden** (Wunsch des Menschen statt Spröde): Am Treffpunkt bleibt z. B. 3 s lang eine Eisfläche (Radius in `config.js`), die jeden Gegner darauf verlangsamt, auch Nachzügler. Glutling und Flieger sind nicht betroffen.
  - Scharfschütze "Falkenauge", **Markieren**: Das getroffene Ziel ist 3 s lang markiert und nimmt von allen Türmen z. B. 25 % mehr Schaden. Gut gegen Bosse und Trolle zusammen mit Pfeil und Blitz.
- Akzeptanzkriterien:
  - Tests: Brandfläche (Dauer, Schaden, zählt nicht für die Schale), Eisboden (Dauer, Radius, verlangsamt nur am Boden, nicht Glutling/Flieger, kein Stapeln mit normalem Frost über das Maximum) und Markieren (Aufschlag nur solange das Ziel markiert ist).
  - Die Turm-Info zeigt die Fähigkeit, und der Zustand ist am Gegner sichtbar (Optik aus B-173/B-174).
  - Die Strategie "nur Kanone + Frost" darf durch Stufe 3 nicht wieder zur besten werden (Messung aus B-171).
- Entscheidung des Menschen: Brandfläche wirkt wie Lava durch die intakte Käfer-Schale (gewollt).

### B-179: Gegner fordernder machen, passend zu den Stufe-3-Fähigkeiten (Balancing)
- Status: fertig (PR #115, 27.11.)
- Aufwand: M
- Idee: Spieltest 27.11.: Die neuen Gegner machen Spaß, aber für einen guten Spieler ist nur Welle 5 knapp, der Rest ist leicht. Türme dürfen stärker werden (B-175/B-176), die Gegner sollen aber mitwachsen, ohne dass das Spiel zu schwer wird. Lieber mehr Abwechslung als nur mehr HP:
  - **Elite-Gegner** ab etwa Welle 8: einzelne Gegner einer Welle bekommen eine Eigenschaft (z. B. schneller, Schild, Selbstheilung) und tragen ein sichtbares Abzeichen. Werte in `config.js`.
  - **Gemischtere Wellen** in der Mitte (Welle 6 bis 12), damit nicht nur Welle 5 die einzige harte Stelle ist. Die Spitze bei Welle 5 eher glätten als verschärfen.
  - Erst danach, falls nötig: HP-Zuwachs leicht anheben.
- Akzeptanzkriterien:
  - Läuft im selben Block wie B-175/B-176 oder direkt danach und wird gemeinsam gemessen: Stärkste Strategie (Kanonen-Mix mit Fähigkeiten) und perfektes Spiel gewinnen weiter auf jeder Karte; einfache Strategien verlieren spätestens in der Spätphase.
  - Tests für Elite-Eigenschaften in `tests/game`; `npm run test:balance` grün.

### B-180: Nekromantin als echter Endboss (Balancing + Optik)
- Status: fertig (PR #115, 27.11.)
- Aufwand: M
- Idee: Spieltest 27.11.: Die Nekromantin wirkt nicht wie ein Endboss (heute 1000 HP, ruft alle 8 s zwei Skelette). Zwei Teile:
  - **Buff:** z. B. unter 50 % HP eine zweite Phase: ruft schneller und mehr Skelette, kurzer Schutzschild beim Phasenwechsel. Zusätzlich HP oder Rüstung anheben, nach Messung. Werte in `config.js`.
  - **Design:** neuer Entwurf durch den `designer` (`/design`): größer als normale Gegner, Umhang, Stab mit Leuchten, Aura am Boden, eigener Effekt beim Phasenwechsel und Lebensbalken als Boss-Leiste. Erst Skizze in Claude Design, dann Bauvorlage.
- Akzeptanzkriterien:
  - Tests: Phasenwechsel genau einmal bei der Schwelle, Beschwörungstakt der zweiten Phase, Schild-Dauer.
  - Gemeinsam mit B-179 messen: perfektes Spiel gewinnt weiter auf jeder Karte.
  - Optik nach Design-System „Gemalt und warm“; Screenshot Desktop und Handy.
- Entscheidungen des Menschen (27.11.): Boss-Leiste gilt für alle Bosse (auch Oger-König); die 14 neuen Tokens des designers (necro-*, boss-bar, boss-shield, bolt, cloud, soot, mark, elite-ring) sind freigegeben. Auf dem Handy quer darf die Boss-Leiste (240 × 32, oben mittig, nicht anklickbar) als Ausnahme über Feldkacheln liegen. Stufe 3 der Türme wird eine komplette Verwandlung (neues Gebäude): Entwürfe Adlerhorst (Marmor/Gold), Mörserfestung (Basalt/Lava), Eiszitadelle (Eispalast), Falkenauge (Ziegel-Leuchtturm), Sturmspule (Eisen-Dreibein mit Gewitterwolke) am 27.11. freigegeben. Weitere 13 Tokens (marble-a/-b/-c, ice-deep, brick-a/-b/-line, darkwood-a/-b, iron-a/-b, copper-a, electric) freigegeben.

### B-178: Fehlende Effekte der neuen Gegner (Logik-Ereignisse + Optik)
- Status: erledigt
- Aufwand: S
- Idee: Drei Effekte aus den Bauvorlagen (`docs/design/elemente/Gegner-*.md`) fehlen, weil die Logik kein Ereignis liefert. `game.js` soll dafür nur Effekt-Einträge in `state.effects` schreiben (wie `dodge`/`shellBreak`), das Zeichnen kommt in `render-fx.js`. Spielwerte ändern sich nicht.
  - Glutling: Frostturm-Treffer erzeugt `steam` (Dampfwölkchen, kurzes Aufzischen), nicht nur beim Kälteschock.
  - Panzerkäfer: jede verlorene Schicht erzeugt `shellChip` (2 kleine Splitter); der große Bruch bleibt `shellBreak`.
  - Irrlicht: der `dodge`-Effekt bekommt Gegner-ID und Richtung, damit das seitliche Zucken (ca. 9 px) gezeichnet werden kann und je Irrlicht nur ein "Verfehlt" gleichzeitig erscheint.
- Akzeptanzkriterien:
  - Tests in `tests/game.test.js`: die drei Ereignisse entstehen genau in diesen Fällen (nicht bei Pfeil auf Glutling, nicht bei Lava auf Käfer).
  - Tests in `tests/fx.test.js`: Zeichnen ausgewogen (save/restore), robust bei kaputten Werten, abgeschwächt bei `prefers-reduced-motion`.
  - `npm test` grün, `npm run test:balance` unverändert grün.

### B-188: Lautstärkeregler für Musik und Effekte
- Status: fertig
- Aufwand: M
- Idee: Wunsch des Menschen (28.11.2026, ersetzt die frühere Entscheidung „kein Lautstärkeregler“): Tippen auf den Ton-Knopf oben rechts öffnet ein kleines Feld mit zwei Schiebern, „Musik“ und „Effekte“ (je 0–100 %). Der Ton an/aus bleibt erhalten (Taste M schaltet weiter stumm). Werte werden gespeichert und wirken sofort. Eigener PR von main, nicht im Albtraum-Paket.
- Akzeptanzkriterien:
  - Reine Logik (Speichern/Laden, Begrenzung 0..1, Umrechnung auf Gain) in Node getestet; alte Speicherstände ohne Werte laden mit 100 %.
  - Musik-Schieber wirkt auf die Musik-Lautstärke, Effekte-Schieber auf alle Effekte; 0 % ist still, ohne den Ton-Schalter zu ändern.
  - Tastatur und Touch bedienbar, Tippziele ≥ 44 px, Desktop 1280x800 und Handy quer ohne Überlappung (Screenshots); e2e grün.
  - Farben und Maße aus dem Design-System (Bauteile Holzleiste/Plakette, runder Knopf).

### B-182: Albtraum-Modus: Grundlage
- Status: fertig
- Aufwand: M
- Idee: Neuer Spielmodus `nightmare`, der je Karte freigeschaltet wird, sobald sie normal mit 3 Sternen geschafft ist. Die Stufe ist fest und liegt als `NIGHTMARE` in `config.js` (vorläufige Werte): Start-Gold −30 %, Kopfgeld −20 %, 5 statt 10 Leben, Reparatur nur einmal, höheres spätes HP-Wachstum, mehr Elite-Gegner. Umsetzung über den vorhandenen `modifiers`-Mechanismus. Wählbar in der Kartenauswahl (Knopf „Albtraum“ auf freigeschalteten Karten).
- Akzeptanzkriterien:
  - Neues Spiel mit `mode: 'nightmare'` übernimmt alle `NIGHTMARE`-Werte (Unit-Test je Wert); der Normalmodus bleibt unverändert (Test).
  - Freischaltung nur bei 3 Sternen normal (Test); alte Spielstände laden weiter (Test).
  - Albtraum-Ergebnisse überschreiben keine Normal-Rekorde oder -Sterne.

### B-183: Albtraum-Abzeichen Bronze/Silber/Gold
- Status: fertig
- Aufwand: M
- Idee: Drei Abzeichen je Karte: Bronze = Welle 20 geschafft, Silber = ohne Lebensverlust, Gold = ohne Lebensverlust plus eine Kartenbedingung. Die Bedingungen liegen in `config.js` (Vorschläge: Wiese „ohne Fähigkeiten“, Eis „ohne Frostturm“, Gabelung „höchstens 3 Turmtypen“, Zwillinge „ohne Verkaufen“, Vulkan „höchstens 3 Turmtypen“). Die Prüfung läuft rein in der Logik und zählt während des Spiels mit.
- Akzeptanzkriterien:
  - `checkGoldCondition(state, mapId)` in Node getestet (erfüllt und verletzt, je Bedingungsart).
  - Abzeichen werden im Fortschritt gespeichert, nur verbessert und nie verschlechtert (Test); alte Spielstände laden (Test).
  - Während des Spiels ist sichtbar, ob die Gold-Bedingung noch erfüllt ist (kleine Anzeige im HUD).

### B-184: Albtraum-Optik: Stimmung, Siegbildschirm, Abzeichen-Wand
- Status: fertig
- Aufwand: M
- Idee: Der Modus soll sich sofort anders anfühlen: dunklerer Himmel und rötliches Licht über dem vorhandenen Licht-System, eigener Siegbildschirm mit groß einfliegendem Abzeichen (ähnlich wie das Elite-Abzeichen aus B-179) und Sound. In der Kartenauswahl tragen die Karten ihre Abzeichen, dazu ein Zähler „Abzeichen 7 / 15“. Farben und Maße kommen aus dem Design-System. Vorher baut der designer einen Prototyp mit `/design`.
- Akzeptanzkriterien:
  - Render-Test: Nacht-Tönung ist nur im Albtraum aktiv; das Spielfeld bleibt 20x14.
  - Screenshots Desktop 1280x800 und Handy quer ohne Überlappung; e2e grün.
  - Siegbildschirm zeigt das höchste neue Abzeichen; ohne neues Abzeichen gibt es den normalen Albtraum-Siegbildschirm.

### B-185: Kosmetik-Belohnungen
- Status: fertig
- Aufwand: M
- Idee: Belohnungen, die nichts leichter machen: Gold-Abzeichen auf einer Karte schaltet für diese Karte einen Nacht-Look auch im Normalmodus frei. Gold auf allen Karten schaltet goldene Turm-Varianten frei. Beides lässt sich in einem kleinen Menü an- und abschalten und wird im Fortschritt gespeichert.
- Akzeptanzkriterien:
  - Freischaltlogik rein und in Node getestet; Spielwerte bleiben unverändert (Test: gleiche Simulation mit und ohne Kosmetik ergibt das gleiche Ergebnis).
  - Auswahl bleibt nach Neuladen erhalten (Test); Render-Test der goldenen Variante.

### B-186: Albtraum-Balancing (grob)
- Status: fertig
- Aufwand: M
- Idee: Die `NIGHTMARE`-Werte grob einstellen, nicht perfekt: Der Kanonen-Mix (stärkste Strategie) soll im Albtraum Leben verlieren oder knapp scheitern, und Silber soll mit angepasstem Spiel möglich bleiben. Danach testet der Mensch selbst und gibt Rückmeldung zu den Werten.
- Akzeptanzkriterien:
  - Simulation in `tests/balance/` misst je Karte den Kanonen-Mix im Albtraum und gibt Welle und Leben aus (Messung, keine harte Grenze).
  - `npm run test:balance` für den Normalmodus bleibt grün und unverändert.

### B-187: Eigene Musik im Albtraum
- Status: fertig
- Aufwand: S
- Idee: Wunsch des Menschen (28.11.): Der Albtraum braucht eine eigene, dunklere Musik. Ein Titel für alle Karten im Albtraum, z. B. `SOUND.music.nightmare` neben `byMap` in `config.js`, mit Lautstärkefaktor per RMS-Messung wie bei B-118. Die Datei lädt der Mensch selbst herunter (CC0, Lizenz bestätigt er), Umwandlung per `afconvert` nach `assets/music/`, Nachweis in `assets/sounds/LIZENZ.md`. Bis die Datei da ist, wird die Mechanik mit dem normalen Kartentitel als Rückfall gebaut.
- Akzeptanzkriterien:
  - `pickMusicUrl` (src/sound-events.js) wählt im Albtraum den Albtraum-Titel und sonst den Kartentitel (Unit-Test); ohne Albtraum-Datei gilt der Kartentitel.
  - Asset-Grenzen im Test bleiben eingehalten (3 MB je Musikdatei, 15 MB gesamt (vom Menschen am 28.11. angehoben)).

### B-189: Albtraum deutlich schwerer
- Status: fertig
- Aufwand: S
- Idee: Rückmeldung des Menschen nach eigenem Spiel (28.11.2026): Der Albtraum war keine Herausforderung. Erste Fassung (+40 % Leben ab Welle 1, Kopfgeld −20 %) war zu schwer (verloren in Welle 1–5). Endgültig nach zweitem Spieltest: Gegner-Leben gestuft (`NIGHTMARE.hpSteps`: Welle 1–7 ×1, 8–11 ×1,2, ab 12 ×1,4; auch Bosse und Elite, nicht Lava/Meteor), Kopfgeld wie normal, mehr Elite ab Welle 8 (`eliteEarlier` 2, `eliteBonus` 2). Dazu: Gold-Anzeige im verletzten Zustand lesbar, Testmodus „Unbegrenztes Gold“ standardmäßig aus.
- Akzeptanzkriterien:
  - Stufen wirken nur im Albtraum (Unit-Tests über den echten Spawn-Ablauf); Normalmodus unverändert.
  - `tests/balance/albtraum.test.js` misst je Karte; Grenzen an die gewollt höhere Schwierigkeit angepasst (Entscheidung des Menschen).

## Albtraum-Design (freigegeben vom Menschen am 28.11.2026, Entwurf: https://claude.ai/artifact/VqZn7kT4pfFTkE1mmTScE4)
Ersetzt die Skizzen-Optik (Filter) durch das ausgearbeitete Design. Nur Optik, Mechanik unverändert. Kein dunkler Rand/Vignette. Ein Branch `agent/albtraum-design`.

### B-190: Gegner im Albtraum-Look
- Status: erledigt
- Aufwand: M
- Idee: Alle 13 Gegner und Elite im Albtraum nach Bauvorlage `docs/design/elemente/Gegner-Albtraum.md` (dunklerer Körper, glühende Augen, Randlicht, Fußaura je Kartenstil).
- Akzeptanzkriterien:
  - Werte aus der Bauvorlage, Zahlen in config.js, Zeichnen nur in render*.
  - Normalmodus unverändert; reduced motion beachtet; `npm test` und e2e grün.

### B-191: Kartenauswahl und Menü Aussehen im Albtraum
- Status: erledigt
- Aufwand: M
- Idee: Nach `Albtraum-Kartenauswahl.md` und `Kosmetik-Aussehen.md`. Vorschaubilder im Nacht-Look folgen den Karten (B-194ff).
- Akzeptanzkriterien:
  - Bestehende IDs/Klassen bleiben, e2e `albtraum`/`kosmetik` grün; Tippziele ≥ 44 px, Kontrast ≥ 4,5:1.

### B-192: Sieg- und Niederlage-Bildschirm im Albtraum
- Status: erledigt
- Aufwand: M
- Idee: Nach `Albtraum-Sieg.md` (einfliegende Medaille, Bedingungen mit Haken/Kreuz, Belohnung, Niederlage mit Tipp).
- Akzeptanzkriterien:
  - `#end-look` öffnet das Menü Aussehen; Desktop und Handy quer; e2e grün.

### B-193: HUD im Albtraum: Holz je Kartenstil, Plakette, Boss-Leiste, Gold-Anzeige, Medaille
- Status: erledigt
- Aufwand: M
- Idee: Nach `HUD-Albtraum-Holz.md`, `Albtraum-Gold-Anzeige.md`, `Albtraum-Abzeichen.md`. „Gold verpasst · ohne Fähigkeiten“ statt Durchstreichen, auch auf dem Desktop.
- Akzeptanzkriterien:
  - HUD-Holz wechselt je Karte nur im Albtraum/Nacht-Look; Normalmodus unverändert; e2e grün.

### B-194: Albtraum-Karten: Grundlage statt Filter
- Status: erledigt
- Aufwand: M
- Idee: Nach `Karte-Albtraum-Grundlage.md`: eigener Look je Karte statt Nacht-Filter, Vignette entfernen, Rand-Deko, Flüsse/Wege laufen über den Rand, Animationen mit reduced motion und Partikel-Obergrenze. Nacht-Look-Kosmetik nutzt denselben Look.
- Akzeptanzkriterien:
  - Keine Vignette/Abdunkelung; keine Deko auf Bauplätzen (Test); Normalmodus ohne Nacht-Look unverändert.

### B-195 bis B-199: Albtraum-Karten Wiese, Eiswelt, Zangenangriff, Zwei Fronten, Vulkan
- Status: erledigt
- Aufwand: je M
- Idee: Je Karte nach `Karte-<Name>-Albtraum.md` (Wiese A, Eiswelt C kalt, Zangenangriff B Steppe, Zwei Fronten C Gruft, Vulkan B Lava). Reichweitenanzeige bleibt wie heute.
- Akzeptanzkriterien:
  - Weg, Wasser/Lava, Hindernisse und Bauplätze exakt wie `MAPS`; Animationen laufen, bei reduced motion aus; Bildrate auf Handy nicht spürbar schlechter.
  - Werte aus dem Design-System, Screenshot Desktop und Handy.

### B-200: Home-Knopf immer sichtbar im HUD
- Status: fertig
- Aufwand: S
- Idee: Der Haus-Knopf (bisher nur im Pause-Schild, PR #135) sitzt dauerhaft im HUD neben Pause/Tempo. Vor dem Verlassen einer laufenden Partie kommt eine Rückfrage. Aus dem Pause-Schild fällt er weg.
- Akzeptanzkriterien:
  - Haus-Knopf ist im laufenden Spiel ohne Pause sichtbar und bedienbar (Desktop und Handy-Querformat).
  - Klick fragt nach; Bestätigen führt ins Menü, Abbrechen spielt weiter.
  - Optik nach Design-System (Tokens), keine Überlappung mit anderen HUD-Elementen.
  - Test in tests/input bzw. render, e2e grün.

### B-210: Mechanik: Nebenwege mit Start mitten auf der Karte (Friedhof-Spawns)
- Status: fertig
- Aufwand: M
- Idee: `MAPS.<id>.graveyards`: Liste von Nebenwegen (Wegpunkte ab einem Friedhof im Feld bis in den Hauptweg oder zum Ausgang). Unabhängig von der Welle kommt alle `GRAVEYARD.interval` Sekunden je Friedhof ein Trupp von `GRAVEYARD.size` Skeletten (Zahlen in `config.js`, ab Welle `GRAVEYARD.fromWave`). Reine Logik in `game.js`, nutzt bestehende `paths`/`lane`.
- Akzeptanzkriterien:
  - Tests in `tests/game`: Trupps erscheinen am Friedhof-Startpunkt, im Takt, nur während einer laufenden Welle; Karten ohne `graveyards` unverändert.
  - Friedhofkacheln sind nicht bebaubar; Welle gilt erst als beendet, wenn auch Trupps besiegt/durch sind.


### B-211: Karte Nachtfriedhof: Wege und Balancing
- Status: fertig
- Aufwand: M
- Idee: Neue Karte `graveyard` (20x14): ein langer Hauptweg vom Rand, Lage nach Skizze Variante B (https://claude.ai/artifact/5VwK9kA9Eze6fY4KAQmjz9#artboard-VarianteB): Hauptweg in Schlangen von links oben nach rechts unten. Friedhof Ost oben Mitte-rechts nah an der ersten Biegung, kurzer Nebenweg mündet früh. Friedhof West abseits in der Ecke links unten (dort baut man sonst nicht), Nebenweg ca. 3-4 Kacheln am unteren Rand, mündet etwa in der Mitte des Hauptwegs; dort braucht man einen eigenen Turm. Wenige Hindernisse.
- Akzeptanzkriterien:
  - Balancing-Sim: Welle 20 ohne Lebensverlust mit optimalem Spiel möglich; ohne Türme an den Nebenwegen gehen Leben verloren. Kanonen-Mix mitmessen.
  - Karte in der Kartenauswahl wählbar.


### B-212: Karte Nachtfriedhof: Optik
- Status: fertig
- Aufwand: M
- Idee: Dunkles Moor, Nebel, Grabsteine und Gruft an den Friedhöfen, Farben aus dem Design-System (Tokens). Rand mit Bäumen, keine Vignette. Friedhof leuchtet kurz, wenn ein Trupp kommt.
- Akzeptanzkriterien:
  - Weg-Kontrast zum Boden mindestens 25 % Luminanz; Friedhöfe auf Desktop und Handy klar erkennbar (Screenshots).


### B-216: Nachtfriedhof Albtraum-Variante
- Status: fertig
- Aufwand: M
- Idee: Albtraum-Optik laut Skizze (Fläche "Albtraum"): dunkler, glühende Gruft-Tore, rote Augen im Wald, Glutrisse, violetter Nebel; gleiche Wege. Nach B-212.
- Akzeptanzkriterien:
  - Weg-Kontrast zum Boden mindestens 25 % Luminanz; Screenshots Desktop und Handy.

### B-215: Gegner-Rotation Nachtfriedhof
- Status: erledigt
- Aufwand: S
- Idee: Auf `graveyard` fallen Glutling (`ember`) und Fledermaus (`bat`) weg: Feuer passt nicht ins Moor, Flieger würden die Nebenwege entwerten. Skelett und Nekromantin bleiben.
- Akzeptanzkriterien:
  - `MAPS.graveyard` mit Liste ausgeschlossener Typen; Test: weder `ember` noch `bat` erscheinen.
  - Balancing: Welle 20 ohne Lebensverlust machbar.

### B-213: Gegner Totengräber (Nachtfriedhof)
- Status: erledigt
- Aufwand: M
- Idee: Hält 2 s an einem Grabhügel am Weg und gräbt 3 Skelette aus, dann läuft er weiter. Früh töten verhindert den Trupp. Grob: HP 160, Tempo 0,9, Belohnung 10, Leck 2, ab Welle 7.
- Akzeptanzkriterien:
  - Werte in `ENEMY_TYPES`; Test in `tests/game`: vor dem Graben getötet = 0 Skelette, sonst 3.
  - Grabhaltung sichtbar; perfektes Spiel auf der Karte bleibt möglich.

### B-230: Endlos-Modus: Stufen über 20
- Status: fertig (agent/endlos-modus, PR 1 Endlos-Modus)
- Aufwand: M
- Idee: `waveFor`/`hpScale` für Stufe 21+ über `ENDLESS` in `src/config.js`: normale Gegner gedeckelt, Leben +4 % je Stufe, Bosse wachsen (`endlessBossCount`), mehr Eliten. Stufen 1 bis 20 unverändert.
- Akzeptanzkriterien:
  - Test `tests/endless.test.js`: Stufen 1 bis 20 unverändert, 21 bis 150 gültig, Bosse monoton.

### B-231: Endlos-Modus: geraffte Wellenkurve
- Status: fertig (agent/endlos-modus, PR 1 Endlos-Modus)
- Aufwand: S
- Idee: `endlessStage(n)` (Stufe 2n für n <= ENDLESS.rampWaves = 10, danach n + 10) und `endlessWaveFor(n, mapId, mods)` = `waveFor(endlessStage(n), ...)`. Die Gegner-Leben nutzen ebenfalls die Stufe. Startgold im Endlos-Modus ENDLESS.startGold: viel Gold von Anfang an (Richtwert 600, Wunsch des Menschen 28.11.: "das Gold bestmöglich einsetzen"); das laufende Kopfgeld wächst nur mäßig, damit Gold knapp und wertvoll bleibt. Feinwert in B-239.
- Akzeptanzkriterien:
  - Test: Stufe(1)=2, Stufe(10)=20, Stufe(11)=21, streng steigend; endlessWaveFor(5) gleicht waveFor(10).

### B-232: Endlos-Modus: Wellen-Themen mit Vorschau
- Status: fertig (agent/endlos-modus, PR 1 Endlos-Modus)
- Aufwand: M
- Idee: Jede Endlos-Welle bekommt ein Thema aus `ENDLESS.themes` (z. B. "Gemischt", "Fledermausschwarm", "Panzerkolonne", "Glut-Sturm", "Geisterwelle", "Bossparade"), das die Spawn-Liste verändert (Anteile verschieben, Gesamtstärke ungefähr gleich; "Bossparade" erst ab einer Mindeststufe). Auswahl über einen Seed-Zufall je Lauf (`run.seed`), kein Thema zweimal hintereinander. Vorschau: Thema und Zusammenfassung der nächsten Welle sind vor dem Start abrufbar.
- Akzeptanzkriterien:
  - Test: gleicher Seed -> gleiche Themenfolge; nie zweimal dasselbe Thema hintereinander; jede Themenwelle gültig; Vorschau entspricht der später gespawnten Welle.

### B-233: Endlos-Modus: Modus in createGame, Rekord
- Status: fertig (agent/endlos-modus, PR 1 Endlos-Modus)
- Aufwand: M
- Idee: `createGame({ mode: 'endless', seed })`: kein Status `won`, keine MAX_WAVES-Grenze, Verlust beendet den Lauf. Kopfgeld und Wellenbonus wachsen mit der Stufe (Kurve in ENDLESS). Nach jedem Boss-Sieg ein Leben zurück (bis zum Startwert). Rekord getrennt in `progress.endless[mapId] = { bestWave, retried? }` (wie `progress.nightmare`), Freischaltung über einen Sieg der Karte im Normalmodus.
- Akzeptanzkriterien:
  - Test: nach Welle 20 läuft das Spiel weiter; Boss-Sieg gibt ein Leben (gedeckelt); bestWave nur bei Verbesserung; kaputte Daten bereinigt (`sanitizeProgress`); ohne Normal-Sieg nicht freigeschaltet.

### B-234: Endlos-Modus: Lauf speichern und fortsetzen
- Status: fertig (agent/endlos-modus, PR 1 Endlos-Modus)
- Aufwand: M
- Idee: Nach jeder geschafften Welle automatisch speichern (nur zwischen Wellen: Türme mit Stufe/Zielmodus, Gold, Leben, Welle, Seed, Abklingzeiten, später Boni), Schlüssel `td-endless-v1` je Karte. Neuladen mitten in der Welle setzt auf den Stand vor der Welle zurück und markiert den Lauf als "mit Wiederholung". Lauf verloren -> Spielstand gelöscht, Rekord bleibt.
- Akzeptanzkriterien:
  - Test: speichern + laden + N Wellen simulieren ergibt dasselbe Ergebnis wie ohne Unterbrechung.
  - Test: kaputter oder fremder Spielstand wird verworfen, ohne Absturz.

### B-235: Endlos-Modus: Kartenwahl, HUD, Vorschau, Endbildschirm
- Status: fertig (agent/endlos-modus, PR 1 Endlos-Modus)
- Aufwand: M
- Idee: Modus-Auswahl in der Kartenwahl (gesperrt mit Hinweis bis zum Sieg), Knopf "Fortsetzen (Welle 27)". HUD: "Welle 27" ohne "/20", Rekord, Thema der nächsten Welle als Vorschau, kurzer Moment "Neuer Rekord!". Endbildschirm: erreichte Welle, Rekord, besiegte Gegner und Bosse. Optik nach Design-System, Desktop und Handy.
- Akzeptanzkriterien:
  - render/input/screens-Tests und e2e: Fortsetzen-Knopf nur mit Spielstand, HUD ohne Wellenzahl-Obergrenze, Vorschau sichtbar.

### B-214: Gegner Klagegeist (Nachtfriedhof)
- Status: erledigt
- Aufwand: M
- Idee: Lähmt alle 6 s Türme im Radius 1,5 für 1,5 s; belohnt verteiltes Bauen. Grob: HP 70, Tempo 1,3, Belohnung 8, Leck 1, ab Welle 9.
- Akzeptanzkriterien:
  - Test: gelähmter Turm schießt nicht.
  - Sichtbarer Ring und Lähm-Zeichen am Turm, nicht nur über Farbe.

### B-217: Nachtfriedhof Balancing (ganz am Ende, nach B-213 bis B-215)
- Status: erledigt
- Aufwand: M
- Idee: Balancing der fertigen Karte mit neuen Gegnern und Rotation, normal und Albtraum. Stand ohne neue Gegner (2026-11-28): perfekt Welle 20 mit 10/10 Leben, Kanonen-Mix Welle 20 mit 4 Leben.
- Akzeptanzkriterien:
  - Balancing-Sim: Welle 20 ohne Lebensverlust mit optimalem Spiel möglich; ohne Türme an den Nebenwegen gehen Leben verloren. Kanonen-Mix mitmessen.
  - Zahlen (GRAVEYARD, Gegnerwerte) legt der Orchestrator dem Menschen vor dem Merge vor.

### B-247: Nachtfriedhof: Grab-Skelette langsam, mit Aufsteigen aus dem Grab
- Status: fertig
- Aufwand: S
- Idee: Vom Menschen gewünscht (2026-11-28). Skelette aus den Friedhof-Trupps (B-210) und aus den Grabhügeln des Totengräbers (B-213) laufen mit 0,6 Kacheln/s statt 0,9 (normale Skelette, z. B. der Nekromantin, bleiben 0,9). Friedhof-Skelette steigen beim Erscheinen sichtbar aus dem Boden, wie die ausgegrabenen Skelette des Totengräbers (riseProgress).
- Akzeptanzkriterien:
  - Test: Friedhof- und Totengräber-Skelette haben speed 0,6 (mal enemySpeed-Modifikator), Nekromanten-Skelette 0,9; Zahlen in config.js.
  - Test: Friedhof-Skelette haben riseAt/riseIdx; Aufsteigen nur Optik, reduced motion ohne Animation.
  - Balancing gemessen (`npm run test:balance`), Ergebnis an den Menschen vor dem Merge.
### B-245: Startbildschirm: Kartenreihe mit Blättern (ersetzt Kartentisch)
- Status: fertig
- Aufwand: M
- Idee: Variante C aus Claude Design (vom Menschen freigegeben, https://claude.ai/artifact/UVZiBkQK3u7KWvzs9zRoc7#artboard-VarianteC). Eine Reihe mit 5 großen Karten je Seite, runde Blätter-Pfeile, Seitenpunkte, ein Klick startet. Detailtafel und Zwei-Klick-Wahl entfallen. Bauvorlage: `docs/design/elemente/Startbildschirm-Kartenreihe.md`.
- Akzeptanzkriterien: siehe "Messbare Abnahme" in der Bauvorlage; Eingabe-/Layout-Tests des Kartentischs werden ersetzt (Liste im PR, Freigabe durch den Menschen).

### B-246: Nachtfriedhof neu zeichnen (Variante B "Gräberallee, Moorpfad")
- Status: fertig
- Aufwand: L
- Idee: Der Mensch hat den Neuentwurf Variante B freigegeben (https://claude.ai/artifact/UcdkuEe2bRMz4ou8M17vot#artboard-VarianteB, Albtraum: #artboard-VarianteBAlbtraum). Moorweg aus nasser Erde, Friedhöfe mit Eisenzaun und Torbogen, Nebenwege als Moos-Allee ohne Straße, ruhiger Rand. Nur Zeichnen: Weg-Daten, graveyards, graveMounds, obstacles bleiben. Bauvorlage: `docs/design/elemente/Karte-Nachtfriedhof-B.md`.
- Akzeptanzkriterien: siehe "Messbare Abnahme" in der Bauvorlage; Totengräber auf dem Moorweg gut sichtbar (Screenshot).

### B-236: Endlos-Modus: Bonus-Wahl alle 5 Wellen
- Status: fertig (PR 2 Endlos, 29.11.2026)
- Aufwand: M
- Idee: Nach jeder 5. Endlos-Welle drei Boni zur Auswahl aus `ENDLESS.bonusPool` (z. B. +20 % Schaden eines Turmtyps, +Reichweite, stärkerer Frost, +2 Leben, Kopfgeld +15 %, Fähigkeit lädt schneller). Angebot über den Lauf-Seed, Boni stapeln begrenzt, werden im Spielstand gespeichert. Ersetzt B-040 für den Endlos-Modus.
- Akzeptanzkriterien:
  - Test: gleicher Seed -> gleiches Angebot; gewählter Bonus wirkt genau einmal und bleibt nach Laden erhalten; Stapel-Grenze.
  - UI-Test: Auswahl erscheint, Welle startet erst nach der Wahl (Auto-Start wartet).

### B-237: Endlos-Modus: Meilensteine und Abzeichen
- Status: fertig (PR 2 Endlos, 29.11.2026)
- Aufwand: S
- Idee: Meilensteine bei Welle 25, 50 und 75 (Bronze, Silber, Gold, wie die Albtraum-Abzeichen B-183) je Karte in `progress.endless[mapId].badge`, kurzer Moment im Spiel und Anzeige in der Kartenwahl.
- Akzeptanzkriterien:
  - Test: Abzeichen nur bei Erreichen, nie herabgestuft, bereinigt beim Laden.

### B-238: Endlos-Modus: Zinsen auf gespartes Gold
- Status: fertig (PR 2 Endlos, 29.11.2026)
- Aufwand: S
- Idee: Am Ende jeder Endlos-Welle ENDLESS.interest (z. B. 5 %) Zinsen auf nicht ausgegebenes Gold, gedeckelt (z. B. höchstens 50 je Welle). Passt zum Startgold-Gedanken "Gold bestmöglich einsetzen": jede Welle die Wahl zwischen jetzt bauen und sparen. Vom Menschen freigegeben 28.11.2026.
- Akzeptanzkriterien:
  - Test: Zinsen nur im Endlos-Modus, gedeckelt, nach Wellenende genau einmal; Balancing in B-239 mitmessen.

### B-239: Endlos-Modus: Balancing
- Status: fertig (PR 2 Endlos, 29.11.2026)
- Aufwand: M
- Idee: Simulation bis zum Verlieren (mit fester Bonus-Wahl), stärkste Strategie (Kanonen-Mix) mitmessen. Zielwerte: einfache Strategien verlieren um Welle 25 bis 35, Kanonen-Mix etwa 50 bis 60, Welle 99 bei gutem Spiel fast unmöglich wegen der Boss-Masse, nicht wegen Gold-Mangel. Laufzeit im Rahmen halten.
- Akzeptanzkriterien:
  - Test in `tests/balance/`: erreichte Wellen je Strategie in den Zielbereichen; kein Lauf erreicht Welle 99.

### B-259: Falkenauge: roter Laser statt weißer Schuss-Spur
- Status: fertig (29.11.2026)
- Aufwand: S
- Idee: Spieler-Feedback 29.11.: Der Laser des Scharfschützen mit Auge (Höchststufe Falkenauge) soll rot sein, nicht weiß. Heute: Schuss-Spur hellgelb (config.js sniper.beam), Zielstrahl dünn #ff4f6e. Neu nur auf der Höchststufe: Schuss-Spur und Zielstrahl kräftig rot, Zielstrahl dicker mit hellem Kern; Stufe 1-2 bleiben gelb. Farben als Token im Design-System; Optik im Prototyp "Turm-Rollen" (Claude Design).
- Akzeptanzkriterien:
  - Render-Test: Höchststufe zeichnet rote Spur, Stufe 1-2 gelbe.
  - e2e grün.

### B-250: Bonus-Wahl: Handy-Schriften auf Tokens, "20 %" ohne Umbruch
- Status: fertig (2026-11-29, Branch agent/endlos-ui)
- Aufwand: S (style.css, Texte in config.js bonusPool)
- Idee: Handy: `.bc-name` auf `label` 15/20, `.bc-text` auf `body-small` 14/1.3, `.bc-stack` auf `ring-text` 13/1.3. Geschütztes Leerzeichen vor "%" in den Bonus-Texten.
- Akzeptanzkriterien:
  - Auf 667x375 alle Schriften in #bonus-pick mit Token-Werten (13, 14, 15); keine Zeile beginnt mit "%"; `.bonus-panel` höchstens 180 px hoch, ohne Scrollen.

### B-251: Endlos-Wellenende: Meilenstein und Zinsen zusammen sichtbar
- Status: fertig (2026-11-29, Branch agent/endlos-ui)
- Aufwand: S (main.js trackEndlessRun, style.css)
- Idee: Meilensteine (25/50/75) fallen immer auf eine Bonus-Wahl-Welle: die Plakette (#bonus-pick, z-index 19) verdeckt die Meldung (#message, z-index 14), und der zweite flash überschreibt die Zinsen. Eine gemeinsame Meldung "Bronze-Abzeichen! · Zinsen +12" (ttl 3), bei offener Bonus-Wahl über der Plakette (z-index > 19 oder Kopfzeile in `.bonus-panel`).
- Akzeptanzkriterien:
  - e2e: Welle 25 endet mit Zinsen > 0; #message enthält "Meilenstein" und "Zinsen"; elementFromPoint in der Mitte von #message ist #message, auch bei sichtbarem #bonus-pick.

### B-252: Endlos-HUD: Wellenzahl und Rekord bleiben in der Plakette
- Status: fertig (2026-11-29, Branch agent/endlos-ui)
- Aufwand: S (style.css, ggf. hud.js-Text)
- Idee: Handy: Rekord kleiner (`badge` 14/17) unter die Wellenzahl statt rechts anhängen ("115 Rekord 128" läuft aus der Plakette).
- Akzeptanzkriterien:
  - Auf 667x375 und 844x390 bei Welle 115 und Rekord 128 liegt #wave vollständig in der HUD-Plakette (Bounding-Box-Test).

### B-257: Pfeilturm wird "Jäger": Giftpfeile, Höchststufe Fangnetz (alle Modi)
- Status: fertig (PR #179, 29.11.)
- Aufwand: L
- Idee: Spieler-Feedback 29.11.: Pfeil ist nutzlos, andere Türme sind trotz Preis besser. Jeder Turm soll eine klare Rolle haben (Kanone Massen, Frost Bremsen, Scharfschütze Bosse/Panzer, Pfeil Jäger, Blitz Schutzbrecher). Grundturm: Giftpfeile, feste Giftwerte je Stufe (kein Prozent-Schaden, sonst Bosskiller), stapelt bis 3 Dosen, wirkt außerhalb der Reichweite weiter, sperrt solange Heilung (Schamane) und Selbstheilung (Elite regen). Ersetzt "Aufwärmen". Höchststufe "Königsjäger" (ersetzt Adlerhorst; Mehrfachschuss bleibt: bis zu 3 Giftpfeile je Salve auf verschiedene Gegner, Nebenziele mit extraDamage, jeder Pfeil vergiftet) mit Fangnetz: nach 4 Salven ist ein Netz geladen und wartet; es fliegt nur, wenn ein Netz-Ziel in Reichweite ist (Flieger, Irrlicht, Glutling, Boss), auch wenn der Turm gerade ein anderes Ziel beschießt; sonst weiter Giftpfeile. Wirkung: Flieger 3 s am Boden (Kanone und Frost treffen sie), Irrlicht 3 s ohne Ausweichen, Glutling 1 s festgehalten (gegen Frost immun), Boss kurz gebremst. Normale Gegner bekommen kein Netz. "Netz bereit" am Turm sichtbar. Kosten (Mensch 29.11.): Baupreis Pfeil 50 -> 60, Aufrüsten skaliert wie bisher (Stufe 2: 45, Königsjäger: 180, gesamt 285); Feinabstimmung erst nach der Messung. Regel: das Netz nimmt Gegnern ihren Schutz vor anderen Türmen. Alle Zahlen in config.js. Optik: Bauvorlagen Tuerme-Koenigsjaeger, Effekte-Gift, Effekte-Netz.
- Akzeptanzkriterien:
  - Unit-Tests (tests/game.test.js): Gift-Schaden über Zeit, Stapel bis 3, Heilsperre für Schamane und regen-Elite, Mehrfachschuss vergiftet alle Ziele der Salve; Netz: lädt nach 4 Salven, fliegt nur bei Netz-Ziel in Reichweite (sonst bleibt es geladen), Flieger am Boden treffbar von hitsAir=false-Türmen, Irrlicht weicht im Netz nicht aus, Glutling festgehalten, Boss nur gebremst, Dauer.
  - Balancing: perfektes Spiel Welle 20 ohne Lebensverlust auf allen Karten (Normal und Albtraum), schwache Strategien scheitern weiter, Albtraum-Regenerations-Eliten bleiben spürbar. Messung vorher/nachher als Tabelle für den Menschen.

### B-258: Blitzturm wird "Schutzbrecher", Gewitter verbessert (alle Modi)
- Status: fertig (PR #183, 30.11.)
- Aufwand: M
- Idee: Spieler-Feedback 29.11.: Blitz ist gut, aber man weiß nicht wogegen. Grundturm: Jeder Kettensprung löscht Magier-Schild (ward), knackt eine Käferschale (shell) und durchschlägt Elite-Schild. Höchststufe Gewitter: Einschlag bevorzugt geschützte Gegner und Zauberer (Magier, Nekromantin) statt dichtestem Pulk und bricht Schutz im ganzen Umkreis. Kein Kurzschluss (vom Menschen als zu stark verworfen). Zusatz Mensch 30.11.: Höchststufe soll mehr Schaden machen (wirkte schwach gegen die Kanone), alle drei Hebel: Gewitter öfter/stärker, schwächerer Kettenabfall nur auf Stufe 3, eigener Stufe-3-Schadensfaktor. Messung zeigte den Blitz schon vorher nicht schwächer; Werte vorsichtig, gedeckelt durch die Grenze "Stufe 3 nicht übermächtig" (Gewitter 2,5 s/2x, Abfall 0,93, Faktor 2,0). Danach (Spieltest Mensch: gegen Bosse/Trolle zu schwach) Überladung: Hauptziel verliert zusätzlich 0,2 % seiner aktuellen HP (0,3 % kippt "Stufe 3 nicht übermächtig" auf twin). Endlos ist ab jetzt nicht Teil des Balancings (`npm run test:endless` separat). Danach (Spieltest: Schutzbruch wirkt kaum, gemessen bestätigt) Rüstung brechen: jeder Blitztreffer (auch Gewitter) nimmt Schildträgern nach dem Treffer 3 s die Rüstung, alle Türme treffen dann voll; kleiner Riss-Schild über dem Balken, solange der Bruch wirkt. Schaden bleibt (Mensch 30.11.).
- Akzeptanzkriterien:
  - Unit-Tests: Kette entfernt ward/Schalenschicht/Elite-Schild, Gewitter-Zielwahl bevorzugt Geschützte, Schutzbruch im Umkreis.
  - Balancing wie B-257 (Normal, Albtraum, Endlos), Tabelle vorher/nachher.


### B-266: Grand-Prix-Ring spielbar (schlichte Optik) + Balancing
- Status: fertig (B-266: PR #196; B-267: agent/rennstrecke-weg, Testserver)
- Aufwand: M
- Idee: Neue Karte `race` „Grand-Prix-Ring“ nach Bauvorlage `docs/design/elemente/Karte-Rennstrecke.md` (Schritt 1). Weg [[-1,2],[5,2],[5,5],[11,5],[11,2],[17,2],[17,10],[12,10],[12,8],[6,8],[6,11],[-1,11]] (Länge 55, Ein- und Ausgang links), Hindernisse (18,1) und (11,11), Wellenfahne (0,3), Boden und Erdweg wie die Wiese (ohne Fluss/See). Freischalten nach dem Nachtfriedhof, kein Albtraum-Knopf. Neue Karte: nicht selbst mergen, Testserver, Mensch entscheidet.
- Akzeptanzkriterien:
  - Tests in tests/game: kein Hindernis und keine Fahnenkachel auf dem Weg, 223 Bauplätze.
  - tests/progress.test.js um `race` in MAP_ORDER erweitert (vom Menschen freigegeben 30.11.), sonst keine Teständerung.
  - test:balance mit starker Strategie (goldSearch, Kanonen-Mix mitmessen): Welle 20 ohne Lebensverlust möglich, Schwierigkeit „recht schwer“ gemessen; Zahlen und ggf. Ausgleich entscheidet der Mensch.

### B-267: Grand-Prix-Ring: Asphaltweg mit Curbs, Markierungen und Reifenstapeln
- Status: fertig (B-266: PR #196; B-267: agent/rennstrecke-weg, Testserver)
- Aufwand: M
- Idee: Bauvorlage Karte-Rennstrecke Schritt 2. Neue Tokens zuerst ins Design-System.
- Akzeptanzkriterien:
  - Beide Wegkanten gleich (Kontur + weiße Randlinie), Test und Screenshot-Ausschnitte waagrecht/senkrecht.
  - Weg ohne Endkappe bis an den Bildrand; Curbs nur an Kurven; Markierungen ganz auf dem Asphalt (Test); Kontrast-Tests grün.
  - Wiederverwendung (Wunsch Mensch 30.11.): vorhandene Rendering-Effekte und Zeichenhelfer der bisherigen Karten nutzen (z. B. gemalter Weg, Landmarken, Fahnen, Rauch, Lichter, Bewegungsschicht `drawNightmareMotion`/`NM_MOTION`, Partikel aus `fx-system`), statt neu zu bauen; neu nur, was es noch nicht gibt, und im PR begründen.

### B-268: Grand-Prix-Ring: Rand-Deko
- Status: fertig (agent/rennstrecke-weg, PR #197, Testserver)
- Aufwand: L
- Idee: Bauvorlage Karte-Rennstrecke Schritt 3: Tribünen mit Banden, Startampel, Zielbogen, Rennleitung, Garagen, Boxengasse, Fankurve, Landeplatz mit Hubschrauber, Streckenposten.
- Akzeptanzkriterien:
  - Überhang höchstens 0,3 Kacheln (Test), keine Deko auf Bauplätzen; Screenshots 1280x800 und 844x390.
  - Wiederverwendung (Wunsch Mensch 30.11.): vorhandene Rendering-Effekte und Zeichenhelfer der bisherigen Karten nutzen (z. B. gemalter Weg, Landmarken, Fahnen, Rauch, Lichter, Bewegungsschicht `drawNightmareMotion`/`NM_MOTION`, Partikel aus `fx-system`), statt neu zu bauen; neu nur, was es noch nicht gibt, und im PR begründen.

### B-269: Grand-Prix-Ring: Animationen
- Status: fertig (agent/rennstrecke-weg, PR #197, Testserver)
- Aufwand: M
- Idee: Bauvorlage Karte-Rennstrecke Schritt 4: Rotor dreht, Fahnen wehen, Startampel, Blinklicht, jubelndes Publikum, Grillrauch; Weg wie B-261.
- Akzeptanzkriterien:
  - 42/20 Teilchen (Desktop/Handy), reduced motion steht still (Test + Screenshot-Vergleich), Bildrate wie Wiese.
  - Wiederverwendung (Wunsch Mensch 30.11.): vorhandene Rendering-Effekte und Zeichenhelfer der bisherigen Karten nutzen (z. B. gemalter Weg, Landmarken, Fahnen, Rauch, Lichter, Bewegungsschicht `drawNightmareMotion`/`NM_MOTION`, Partikel aus `fx-system`), statt neu zu bauen; neu nur, was es noch nicht gibt, und im PR begründen.

### B-270: Grand-Prix-Ring: Kiesbett-Auslaufzonen an den schnellen Kurven
- Status: fertig (PR #207)
- Aufwand: M
- Idee: Entwurf in Claude Design „Grand-Prix-Ring: Auslaufzonen“ (https://claude.ai/artifact/3iWRvSSWQAqNHX1oc8ThBX), Empfehlung Variante A. Kiesbett-Fächer außen an K1 (5,2), K5 (17,2), K6 (17,10), K7 (12,10) (Kurven nach Geraden ≥ 5 Kacheln), optional K3 (11,5) und K9 (6,8). Form je Ecke: Fächer um den Bogenmittelpunkt der Wegecke, Innenradius 74, Außenradius 120 (K6 128), Einlauf 34 + 34 schräg, Auslauf K1 51 / K5 63 / K6 74 / K7 0 mit Abschrägung 28 (Entwurfs-px, Kachel 57). Neue Tokens `race-gravel` #dcc9a0, `race-gravel-dot` #a48d68, `race-gravel-light` #f3e8cc; Kornmuster 9 px, 4 Punkte r 0,7–1,1; Kontur ink 0,55, 2 px (Handy mind. 2 Spiel-px); Ebene Deckkraft 0,85, unter Curbs, über Gras/Mähmuster. Werte als `RACE_TRACK.runoff`, gezeichnet in `src/painted-race.js`. Nur Optik, alle Kacheln bleiben bebaubar. Mensch 04.12.: nur die Empfehlung (K1, K5, K6, K7), keine optionalen Kurven, K6 und K7 getrennt.
- Akzeptanzkriterien:
  - Test render: jede Zone ≥ 18 Spiel-px von der Wegmitte, bebaubare Kacheln unverändert, Reifenstapel bleiben auf (18,1) und (11,11).
  - Screenshot 1280x800: Kies-Kontur trennt Weg und Zone sichtbar; Türme auf (18,11) und (11,10) klar erkennbar; Handy 844x390 lesbar.
  - Tokens zuerst in `docs/design/system/` ergänzen (Abgleich-Regel README).

### B-201: Albtraum Zangenangriff: Weg-Kontrast anheben
- Status: fertig
- Aufwand: S
- Idee: Weg (`path.main #d6ab70`) hebt sich kaum vom hellbraunen Boden ab (Muss-Befund). Weg heller/kühler (Richtung `#ecdcb8`) oder Boden ca. 15 % dunkler, nur Theme-Farben in `src/config.js`.
- Akzeptanzkriterien:
  - Luminanzabstand Weg-Mitte zu Boden mindestens 25 % (Pixelprobe im Screenshot).

### B-202: Albtraum Zwei Fronten: Weg aufhellen
- Status: fertig
- Aufwand: S
- Idee: Weg und Boden beide lila-grau, nur die Kanten tragen die Lesbarkeit. Weg heller (cremig-lila), Boden etwas dunkler.
- Akzeptanzkriterien:
  - Luminanzabstand Weg-Mitte zu Boden mindestens 25 %.

### B-203: Albtraum Vulkan: Bodenrisse beruhigen, Weg wärmer
- Status: fertig
- Aufwand: S
- Idee: Leuchtende Bodenrisse sind so laut wie die Lava, Feld wirkt unruhig. Risse ca. 50 % weniger Dichte/Deckkraft, volles Leuchten nur für Lavaflüsse. Weg-Mitte `#8b7468` wärmer setzen.
- Akzeptanzkriterien:
  - Höchstens halb so viele Rissstriche pro Fläche, Lavaflüsse unverändert.

### B-204: Albtraum Zangenangriff: Glut-Deko vom Weg nehmen
- Status: fertig
- Aufwand: S
- Idee: Orange Glut-Schnörkel und Glimmpunkte liegen auf dem Weg und sind mit Effekten verwechselbar. Nur neben den Weg legen.
- Akzeptanzkriterien:
  - Kein Deko-Element überlappt Wegkacheln, Test in `tests/decor`.

### B-276: Grand-Prix-Ring im Albtraum (Neon-Nachtrennen) – Paket
- Status: fertig (Branch agent/grandprix-optik, Testserver; Live entscheidet der Mensch)
- Aufwand: L (Summe von B-277 bis B-280)
- Idee: Brief `docs/design/briefs/grandprix-albtraum.md`, Bauvorlage `docs/design/elemente/Karte-GrandPrixRing-Albtraum.md`, Zielbild https://claude.ai/artifact/VqZn7kT4pfFTkE1mmTScE4#artboard-Karte-GrandPrixRing-Albtraum. Reihenfolge und Spuren: B-277 zuerst (eigene Sitzung, Spur Logik); danach B-278, B-279, B-280 als ein Block (eine Sitzung, Spur Optik). Optik darf parallel zu B-277 starten, sobald `noNightmare` auf dem Branch weg ist.
- Akzeptanzkriterien: alle Einträge B-277 bis B-280 fertig; Screenshot `#game` bei 1280x800 und 844x390 neben dem Zielbild im PR.

### B-277: Albtraum auf dem Grand-Prix-Ring spielbar + Balancing
- Status: fertig (Branch agent/grandprix-optik, Testserver; Live entscheidet der Mensch)
- Aufwand: M
- Idee: `noNightmare` bei `MAPS.race` entfernen, Albtraum mit den normalen Regeln (NIGHTMARE) und `enemySpeed` 1.25 der Karte; schlichte Nachtfärbung, bis B-278 da ist. Ring in die Albtraum-Messungen aufnehmen (tests/balance/albtraum.test.js), goldSearch und Kanonen-Mix. Werte vor jeder Zahlenänderung dem Menschen zeigen.
- Akzeptanzkriterien:
  - Albtraum auf dem Ring in der Kartenauswahl wählbar (Freischaltung wie die anderen Karten), e2e-Test.
  - Perfektes Spiel bis Welle 20 ohne Lebensverlust möglich; Ring im Albtraum nicht leichter als normal; Messwerte im PR.

### B-278: Grand-Prix-Albtraum: Nacht-Boden mit Lichtinseln
- Status: fertig (Branch agent/grandprix-optik, Testserver; Live entscheidet der Mensch)
- Aufwand: M
- Idee: Nach Bauvorlage Teil B-278: Dunkelschicht (Dunkelgrad 0,55) mit ausgesparten Lichtinseln von 5 Flutlichtmasten, Kegel; Weg, Curbs, Neon-Reflektoren, Kiesbetten (Halbdunkel, sichtbar), Reifenstapel, Zielbogen mit Lichterkette nachts. Alles vorgerendert, keine Kosten je Bild.
- Akzeptanzkriterien: Messbare Abnahme der Bauvorlage, Teil B-278 (u. a. Insel mind. 1,8x heller als Lücke; Türme/Gegner in Licht und Dunkel gleich hell).

### B-279: Grand-Prix-Albtraum: Rand mit Nacht-Tribüne
- Status: fertig (Branch agent/grandprix-optik, Testserver; Live entscheidet der Mensch)
- Aufwand: M
- Idee: Nach Bauvorlage Teil B-279: neue Nacht-Tribüne links, obere Tribüne, Videowand, LED-Banden, Rennleitung, Startampel, Landeplatz; alles im Rand.
- Akzeptanzkriterien: Messbare Abnahme der Bauvorlage, Teil B-279 (u. a. kein Teil auf einer Feldkachel, Test).

### B-280: Grand-Prix-Albtraum: Bewegung und nette Effekte
- Status: fertig (Branch agent/grandprix-optik, Testserver; Live entscheidet der Mensch)
- Aufwand: M
- Idee: Nach Bauvorlage Teil B-280: Funkeln, Pulsen, Rotlicht aus Variante A; dazu angelehnt an Variante B, aber freundlich: ein Mast flackert kurz mit Funken, Neon-Rennwagen mit Rücklichtspur im unteren Rand (ca. alle 11 s), leichter Dunst im Flutlicht, heller Randschein (vorberechneter Halo) um Türme und Gegner auf dieser Karte.
- Akzeptanzkriterien: Messbare Abnahme der Bauvorlage, Teil B-280 (Budget bewegter Teile Desktop/Handy, bei reduzierter Bewegung steht alles still).

### B-282: Neue Karte „Bergwerk“ mit Tunneln (neue Mechanik, nur Testserver)
- Status: fertig (PR #220; Optik Variante 2 „Canyon“, Berg nicht bebaubar, Gong, Gegner 0,8 Leben und Tempo)
- Aufwand: L
- Idee: Gegner verschwinden in zwei kurzen Stollen (unsichtbar, nicht treffbar, Effekte laufen weiter) und tauchen auf der anderen Seite eines Wegs wieder auf; Staub am Ausgang kündigt sie an. Brief: `docs/design/briefs/bergwerk.md`. Zuerst grauer Weg (Ablauf „Neue Karte“), dann `/design`.
- Akzeptanzkriterien:
  - Gegner im Tunnel werden von Türmen und Fähigkeiten nicht getroffen; Unit-Test in `tests/game`.
  - Perfektes Spiel bis Welle 20 möglich; Spieltest des Menschen auf dem Testserver.
  - Ein- und Ausgänge auf einen Blick lesbar.

## Bergwerk: Effekte auf der Karte (freigegeben 2026-12-05, nur Optik)

### B-283: Bergwerk: Randfiguren und Maschinen bewegen sich
- Status: fertig
- Aufwand: M
- Idee: Mensch 05.12.: alle Animationen aus der Bauvorlage docs/design/elemente/Karte-Bergwerk.md (Abschnitt „Zustände“ und „Rand: Zwergensiedlung“), die noch fehlen. Rauch, Glut und Laterne gibt es schon (src/nm-maps/mine.js). Neu: 5 Zwerge wippen (2 px, 2.4 s), Hammer des Schmieds und Hacke des Hauers schwingen (−35°…25°, 0.9 s), Lore mit Schieber-Zwerg fährt (−60…+120 px, 7 s), Seilbahn-Kübel wandern ±40 px (6 s, hin und her), Augen des Steinwächters flackern (crystal). Banner entfallen (Mensch will keine blauen Flaggen). Vorhandene Arten der Bewegungsschicht (render-nightmare.js: bob, blink, car, spin, flicker …) wiederverwenden; neue Art nur mit Begründung. Bewegte Teile dürfen dann nicht mehr fest im SVG stehen.
- Akzeptanzkriterien:
  - Alle genannten Animationen sichtbar auf Desktop und Handy quer, nur im Rand (nichts ragt ins Feld).
  - reduced motion: alles steht, Figuren an ihrem Grundplatz.
  - Tunnel-Warnaugen an den Toren unverändert.
  - Test in tests/render.test.js oder tests/painted.test.js (z. B. Bewegungsliste von mine enthält die neuen Arten, Lagen im Rand).

### B-284: Startmenü: Bücher-Übersicht (Regal mit Lesezeichen, Buch offen, Albtraum-Regal)
- Status: fertig
- Aufwand: L
- Idee: Das Startmenü zeigt ein Regal mit drei Kapitel-Büchern („Aufbruch“, „Umzingelt“, „Wunderwerke“), die Karten stecken als Lesezeichen darin. Klick auf Buch oder Lesezeichen schlägt das Buch auf (Atlas-Look, nur Karten des Kapitels) und ersetzt damit das Kartenblatt aus B-253 im Aussehen. Moduswahl Normal | Albtraum am Regal und als Register im offenen Buch (Endlos ausgegraut); Albtraum zeigt Regal und Buch dunkel mit Stimmung (Mond, Kerzen, Spinnweben). Brief: `docs/design/briefs/buecher-uebersicht.md`, Zielbild https://claude.ai/artifact/Uh2YkNuN4ssmcECnhdtD4J (Mensch freigegeben 05.12.), Bauvorlage `docs/design/elemente/Start-Buecherregal.md` (Teile A bis C).
- Akzeptanzkriterien:
  - Vor dem Bau: neue Tokens aus der Bauvorlage im Design-System (`docs/design/system/`, Claude Design abgeglichen; Orchestrator).
  - Alle 8 Karten mit Sternen auf einem Bildschirm (1280x800, 844x390, 667x375), ohne Scrollen, Titel nicht abgeschnitten.
  - Von jeder Karte höchstens 2 Klicks bis „Spielen“; „Zurück zum Regal“ im offenen Buch.
  - Wechsel Normal/Albtraum im offenen Buch behält die gewählte Karte; Albtraum gesperrt unter 3 Sternen mit Schloss und Hinweis.
  - Nach dem Laden Regal, nach einer Partie das Buch der gespielten Karte.
  - Albtraum-Look ohne Vignette, Text-Kontrast mindestens 4,5:1, bei reduzierter Bewegung kein Flackern.
  - Abnahme: Screenshots aus dem Spiel neben der Fläche. Ersetzen der B-253-Screen-Tests (Reiter, Blätterleiste) entscheidet der Mensch im PR.

## Bergwerk im Albtraum (Variante A „Mondnacht, Kristallschein“, Dämmerung, freigegeben 2026-12-05, nur Testserver, Live entscheidet der Mensch)
Reihenfolge: B-287a, dann B-287b und B-287c (ein Block möglich). Bauvorlage: `docs/design/elemente/Karte-Bergwerk-Albtraum.md`, Brief: `docs/design/briefs/bergwerk-albtraum.md`. Achtung: Tests, die beim Bergwerk `noNightmare` erwarten, sind Spiel-Logik; Änderung vorher dem Menschen zeigen. Perfektes Spiel bis Welle 20 im Bergwerk-Albtraum muss gehen, nicht leichter als Normal (aus B-287).
### B-287a: Bergwerk-Albtraum: Nachtpalette und Tokens
- Status: fertig (Testserver, PR offen, Live entscheidet der Mensch)
- Aufwand: S
- Idee: Das Bergwerk wird im Albtraum wählbar (`noNightmare` entfällt) und bekommt die Nachtpalette aus `docs/design/elemente/Karte-Bergwerk-Albtraum.md` (kalte Mondnacht, violetter Fels, dunkle Fenster, grünliche Laternen über `goldA`/`goldLight`). Keine Abdunkel-Fläche, Formen unverändert. Zielbild: Claude Design https://claude.ai/artifact/VqZn7kT4pfFTkE1mmTScE4#artboard-Karte-Bergwerk-Albtraum.
- Akzeptanzkriterien:
  - Palette in `src/nm-maps/mine.js` → `painted`, vollständig inkl. `mine.dwarf`; Tokens `nm-mine-*` im Design-System.
  - Kontraste laut Abnahme (Weg-Mitte ≥ 1,5:1 zu `nm-mine-2`), `checkNoVignette` grün.
  - Unit-Test (a) der Bauvorlage; Screenshots 1280x800 und 844x390 im PR; nur Testserver, Live entscheidet der Mensch.
### B-287b: Bergwerk-Albtraum: Licht und Grusel im Rand
- Status: fertig (Testserver, PR offen, Live entscheidet der Mensch)
- Aufwand: M
- Idee: Lichtinseln aus Kristallen, Erzadern und grünen Grubenlaternen an den drei Toren, letzte Glut in der Schmiede; im Rand Spinnweben, Knochen, umgekippte Loren und liegendes Werkzeug, Seilbahn still. Werte und Lagen aus der Bauvorlage, Abschnitte „Licht“ und „Grusel und Verfall“.
- Akzeptanzkriterien:
  - Außenrand für breite Fenster nach Abschnitt „Außenrand“ (Terrassen-Zusätze, feste Teile, Ecken-Spinnweben), Unit-Tests (f), (g), Screenshot 1920x1080.
  - Alle Lagen wie in der Bauvorlage; kein Glow und keine Deko-Mitte auf bebaubaren Kacheln (Unit-Test b).
  - Warnung am Ausgang: Staub `nm-mine-dust`, Laterne wechselt auf `gold-light` (render-Test).
  - reduced motion: alles stehend; Frame-Zeit nicht merklich höher als Nachtfriedhof-Albtraum; Vergleichsbilder im PR.
### B-287c: Bergwerk-Albtraum: Geister-Zwerge und Stollen-Augen
- Status: fertig (Testserver, PR offen, Live entscheidet der Mensch)
- Aufwand: M
- Idee: Die fünf Zwerge der Siedlung arbeiten als blasse, durchscheinende Geister weiter (gleiche Figuren mit Geister-Palette, Deckkraft 0,54, langsamer), und tief in jedem Stollenmund blinzeln gelbgrüne Augen (`blink`, Handy × 1,5). Werte aus der Bauvorlage, Abschnitte „Geister-Zwerge“ und „Stollen-Augen“.
- Akzeptanzkriterien:
  - Auch die vier Geister-Zwerge und die Terrassen-Stollenaugen im Außenrand (Abschnitt „Außenrand“).
  - Geister über Option `ghost` in `render-nightmare.js`, keine neuen Figurenformen.
  - Unit-Tests (c), (d), (e) der Bauvorlage; Augen tauchen nur im Albtraum auf.
  - Screenshots 1280x800 und 844x390 mit sichtbaren Geistern und Augen im PR; Mensch prüft auf dem Testserver.

### B-289: Gesperrtes Kapitel: nur Schloss + Vorkapitel, Hinweis-Punkt auf fehlender Karte
- Status: fertig (05.12., Variante A ohne Sternplätze, Entscheidung des Menschen)
- Lesezeichen gesperrter Karten zeigen in Normal nur das Schloss. Gesperrte Bücher zeigen Schloss + „Kapitel N-1“; Bedingung und Stand nur im aria-label. Karten ohne Stern im sperrenden Kapitel tragen einen pulsierenden Punkt in `gold-light` (ohne Animation bei `prefers-reduced-motion`).

### B-311b: Weltkarte: Route und Freischaltung Ort für Ort (Logik)
- Status: fertig (12.12.), Logik in `WORLD_ROUTE` und `progress.js`, noch nicht verdrahtet (B-311c); Sprung Erntefest → Zwergenmine ist ok (Mensch 12.12.)
- Aufwand: M
- Idee: `WORLD_ROUTE` in `config.js` (Wiese → Eiswelt → Vulkan → Nachtfriedhof → Erntefest → Zwergenmine → Küstenwache → Pirateninseln; Specials abseits: Weihnachtsdorf immer offen, Grand-Prix-Insel als Bonus-Karte nach 3 gewonnenen Orten (Mensch 12.12., Zahl in `config.js`); Mensch 12.12.: Grand-Prix passt nicht in die Story). Erweiterbar: Orte mit Typ (Route, Nebenweg, Special), freie Anker aus der Szene ersetzt die Kapitel aus `MAP_BOOKS`; `progress.js` öffnet den nächsten Ort nach einem Sieg; Code-Schalter/Testseite öffnen weiter alles.
- Akzeptanzkriterien: Node-Tests für Freischaltung und Spielstand-Übernahme (alte Stände: gewonnene Orte offen, nächster Ort offen; ein zusätzlicher Ort in `WORLD_ROUTE` bricht keinen alten Spielstand; Grand-Prix-Insel zu bei 2, offen bei 3 Siegen, alte Stände mit Grand-Prix-Sieg: offen); Schwierigkeitssprung Erntefest → Zwergenmine prüfen (Mensch entscheidet); Albtraum bleibt bis B-311e auf dem bisherigen Weg erreichbar.

### B-312a: SVG-Szenen als PNG exportieren
- Status: fertig (12.12.2026), Teil von B-312.
- Gemeinsames snap.mjs mit README, optionalem Ausschnitt und Skalierung. Eiswelt vollständig und im vergrößerten Ausschnitt bytegleich mit dem bisherigen Export.

### B-313: Erststart: Hinweis, wie man einen Turm baut
- Status: fertig (13.12.2026)
- Aufwand: S
- Idee: Beim allerersten Spiel sieht man nur "Welle 1 starten", die Türme erscheinen erst nach einem Klick auf die Wiese. Ein pulsierender Bauplatz mit "Hier tippen und Turm bauen" zeigt den Weg; kein ganzes Tutorial.
- Akzeptanzkriterien:
  - Hinweis erscheint nur, solange noch nie ein Turm gebaut wurde, und verschwindet nach dem ersten Turm dauerhaft (Test).
  - Er verhindert weder Bauen noch Wellenstart; alte Spielstände mit Fortschritt sehen ihn nicht.
  - Desktop und Handy quer (844x390) lesbar; reduced motion ohne Pulsieren.

### B-314: Weltkarte: "Hier starten" beim ersten Mal
- Status: fertig (13.12.2026)
- Aufwand: S
- Idee: Solange noch nichts gespielt wurde, steht an der Wiese "Hier starten" statt "Weiter hier".
- Akzeptanzkriterien:
  - Leerer Spielstand: "Hier starten"; sobald etwas gespielt wurde: "Weiter hier" (Test).

### B-315: Weltkarte: dünner Schleier über jedem noch nicht gespielten Gebiet
- Status: fertig (13.12.2026); der nächste Ort bleibt ohne Schleier, Deckkraft 0,14 am Bild abgenommen (Mensch 13.12.)
- Aufwand: M
- Idee: Jedes Gebiet, das noch nie gespielt wurde, behält seinen eigenen dünnen Schleier über dem Land ringsum; beim gespielten Gebiet ist das Land klar. Ortsbilder, Plaketten und Wolken bleiben klar darüber. Nur sehr schwach: 0,18 Deckkraft über alles hat dem Menschen schon zu stark verblasst (13.12.).
- Akzeptanzkriterien:
  - Schleier je Ort, nur solange dort noch nie gespielt wurde (auch ohne Sieg zählt als gespielt), nur in Akt I (Test).
  - Weiche Ränder, keine sichtbaren Kreise oder Kanten zwischen den Gebieten.
  - Mensch nimmt Stärke und Ausdehnung vor dem Merge am Bild ab.

## Eigene Horde je Karte (freigegeben 2026-12-13, Brief `docs/design/briefs/karten-horden.md`; Balancing: nicht selbst mergen, Mensch testet auf dem Testserver)

### B-316: Eigene Horde je Karte, Pilot Eiswelt und Vulkan
- Status: fertig (13.12., Mensch: Testserver abgenommen, Merge freigegeben)
- Idee: Eiswelt "Panzerkolonne" (Schildträger, Trolle, Panzerkäfer), Vulkan "Glutsturm" (Glutlinge, Flitzer). Je Karte 4 feste Sonderwellen (7, 11, 14, 18), in der Wellen-Vorschau mit Namen angekündigt, weniger Goblins ab Welle 6, Bosse bleiben mit passendem Begleittrupp und leicht anderer Zusammenstellung. Albtraum gleicher Charakter. Endlos und übrige Karten unverändert.
- Akzeptanz: gewohnter Aufbau verliert auf den Pilotkarten Leben, mit angepasstem Aufbau Welle 20 schaffbar; beide Karten spielen sich klar verschieden (Spieltest des Menschen); übrige Karten unverändert.
- Tests: Unit-Tests für die Wellen je Karte; keine Balancing-Tests.

### B-317: Warnung vor schweren Wellen, Gold-Nachschub in der Eiswelt
- Status: fertig (13.12., Mensch: Testserver abgenommen, Merge freigegeben)
- Idee: Mensch 13.12. nach Spieltest: Eiswelt viel schwerer, mehr Gold nötig; schwere Wellen ankündigen. Vor jeder Sonderwelle sichtbare Warnung (Desktop und Handy quer); Eiswelt zahlt davor einen Gold-Nachschub (80/120/150/200, Werte ungetestet).
- Akzeptanz: Warnung erscheint in der Pause vor jeder Sonderwelle mit Namen (und Nachschub), auch bei 667x375, verdeckt keine Bedienung; Nachschub genau einmal je Sonderwelle.
- Ergänzt 13.12. (Mensch): Pergament-Plakette für jede Wellen-Vorschau; Boss-Wellen und Finale auf allen Karten zwei Wellen vorher.
- Tests: Nachschub in game, Text in hud, Layout e2e.

### B-318: Sonderwellen je Spiel aus einem Vorrat
- Status: fertig (13.12., Mensch: Testserver abgenommen, Merge freigegeben)
- Idee: Mensch 13.12.: "Jedes Spiel etwas anders". Je Karte mindestens 6 Sonderwellen; je Spiel werden 4 verschiedene per Seed auf die Wellen 7/11/14/18 gezogen, vorher angekündigt.
- Akzeptanz: gleicher Seed gleiche Folge; Vorschau, Warnung und Spawns passen zusammen; Endlos unverändert.
- Tests: Ziehung deterministisch, keine Wiederholung im Spiel.

### B-319: Eigene Horde für alle Karten
- Status: fertig (13.12., Mensch: Testserver abgenommen, Merge freigegeben)
- Idee: Mensch 13.12.: alle übrigen Karten bekommen Schwerpunkt, Sonderwellen-Vorrat und angepasste Bosse wie in B-316, auch im Albtraum.
- Akzeptanz: jede Karte klar eigener Charakter; Wellen 1-5 unverändert; Mensch testet.
- Wiese bleibt klassisch (Mensch 13.12.).
- Tests: je Karte per Schleife über MAPS.

### B-333: Akt II: Pirateninseln "Die Nacht der Entführung" einbauen
- Status: fertig (14.12.; Mensch: merge bei grüner CI ohne vorherigen Testserver-Spieltest)
- Idee: Bauvorlage `docs/design/elemente/Karte-Pirateninseln-Akt2.md`, Export `docs/design/export/piraten-akt2/` ersetzen die "Eisige Nordsee"; neue Hindernisse (5,8), (11,12), (15,4), (15,12) als `nightmareObstacles`.
- Akzeptanzkriterien: Akt II zeigt die neue Szene mit Bewegung; Akt I unverändert; die Nordsee-Zähltests in `tests/painted.test.js` werden ersetzt (im PR genannt); Desktop und Handy angesehen; Spieltest auf dem Testserver, Mensch entscheidet Live.

### B-334: Abdeckungs-Vorschau beim Platzieren
- Status: fertig (19.12., Abdeckungs-Vorschau)
- Aufwand: S
- Spaß: hoch
- Idee: Der Geisterturm vor dem Bauen zeigt neben dem Reichweitenring die Wegstücke in Reichweite als goldene Kacheln und eine kleine Plakette "12 Wegfelder". So sieht man auf dem freien Raster sofort den besten Platz, auch ohne Vorwissen. Hilft dem Einstieg ohne Erklären, ändert nichts am Balancing.
- Gibt es schon: Reichweitenring (`RANGE_STYLE`), Bau-Hinweis (B-313); B-108 (alle Reichweiten per Taste R) ist etwas anderes. Abdeckungszahl/Weg-Hervorhebung nicht gefunden.
- Akzeptanzkriterien:
  - Reine Funktion in `game.js` oder `path.js` liefert die Wegkacheln im Radius, ohne DOM testbar (Test mit zwei bekannten Positionen).
  - `render.js` zeichnet die Kacheln nur im Bau-Modus, Farben und Maße aus Tokens oder `config.js`.
  - Auf dem Handy ist die Plakette nicht vom Finger verdeckt (e2e 844x390).
  - Spielstand und Balancing unverändert.

### B-336: Gegnerbuch im Menü
- Status: fertig (19.12., auf `agent/b336-gegnerbuch`)
- Brief: `docs/design/briefs/gegnerbuch.md`, Bauvorlage: `docs/design/elemente/Menue-Gegnerbuch.md`.
- Ein dezentes Buchsymbol öffnet in beiden Akten Alvas Feldbuch mit Porträts, Schattenrissen, Schwächen und Kontertipps.
- Begegnungen werden beim Auftauchen gespeichert. Bei alten Spielständen übernimmt das Buch Alvas bisherige Erklärungen.

### B-363: Tagesbelohnung mit Serie (Idee aus Realm Rewind, Mensch 19.12.)
- Status: fertig (19.12., PR folgt)
- Aufwand: S
- Bearbeiter: claude
- Freigabe: Mensch 19.12.
- Idee: Wer das Spiel an einem neuen Tag öffnet, kann einmal "abholen" und erhöht seine Tagesserie. Pro Kalenderwoche wird ein verpasster Tag verziehen (Schutz), eine längere Lücke setzt auf Tag 1 zurück. Meilensteine bei 3, 7, 14 und 30 Tagen als Abzeichen. Bewusst **ohne Spielvorteil** (kein Gold, keine Sterne): reine Sammel- und Rückkehr-Belohnung, damit nichts am Balancing hängt. Vorlage zum Nachlesen: Repo `towerdefence-two`, `sim/meta/daily_rewards.gd` und `docs/DECISIONS.md` ("Daily return loop").
- Hinweise für den Bau: reine Logik in neuer Datei `src/daily.js` (kein DOM), Datum als UTC-Tag `YYYY-MM-DD` hineinreichen (testbar), Speicherung als neues Feld in `progress.js`. Anzeige schlicht: kleine Karte beim Start der Startseite, einmal pro Sitzung, in `screens.js`.
- Akzeptanzkriterien:
  - Abholen zahlt nur, wenn Heute > letzter Tag (Uhr zurückstellen bringt nichts); Test.
  - Serie: +1 am Folgetag, ein verpasster Tag je Woche verziehen, längere Lücke setzt zurück; Tests.
  - Alte Spielstände laden (fehlendes Feld = keine Serie); Test Speichern/Laden.
  - Karte lesbar bei Desktop und 667x375, ohne Scrollen.

### B-364: Tagesquests (Idee aus Realm Rewind, Mensch 19.12.)
- Status: fertig (19.12., PR folgt)
- Aufwand: S
- Bearbeiter: claude
- Freigabe: Mensch 19.12. (nach B-363, nutzt dessen Datums-Logik)
- Idee: Je Tag drei kleine Ziele aus einer festen Liste (z. B. "Gewinne eine Karte", "Wirf 5-mal Meteor", "Erreiche Welle 10"). Auswahl deterministisch aus dem Datum. Fortschritt zählt aus vorhandenen Spielereignissen. Belohnung ohne Spielvorteil: ein Tagessiegel je Tag, an dem alle drei erfüllt sind, mit Zähler. Nur Ziele, die ohne Endlos-Modus (gesperrt) und ohne Spiel-Logik-Änderung erreichbar sind.
- Hinweise für den Bau: Liste `DAILY_QUESTS` in `src/config.js` (nur dieser Eintrag am Balancing-Ort, keine Spielwerte ändern), Zähl-Logik in `src/daily.js`, Ereignisse nur lesen. Keine Änderung an `game.js`; fehlt ein Ereignis, das Ziel weglassen.
- Akzeptanzkriterien:
  - Gleiche Datum gleiche Quests, anderes Datum andere; Test.
  - Fortschritt je Datum gespeichert, am neuen Tag zurückgesetzt; Test Speichern/Laden.
  - Anzeige der drei Ziele auf derselben Karte wie B-363; lesbar bei Desktop und 667x375.

## Verworfen: Steam-Vorbereitung B-344 bis B-361 (Mensch 19.12.: kein Steam mehr)

B-346/B-354 (Spielstände) leben als B-365 weiter. Ursprünglicher Text:

## Steam – zuerst eine offline spielbare Windows-Demo

B-344 bis B-351 sind unabhängige Doku-Aufträge für den Nachtlauf. B-352 bis B-361 sind gesperrte Etappen. Vor dem Öffnen Voraussetzungen prüfen und größere Etappen in einzelne Änderungen aufteilen. Optionale Funktionen sind keine Release-Bedingung.

### B-344: Steam – Desktop und Offline-Betrieb prüfen
- Status: verworfen
- Aufwand: M
- Nacht: nein
- Bearbeiter: codex
- Idee: In docs/STEAM-AUDIT.md Startpfad, Netzwerkzugriffe, Assets, Vollbild und Testwerkzeuge mit Codefundstellen erfassen.
- Akzeptanzkriterien:
  - Je Befund vorhandene Funktion, Lücke und reproduzierbaren Prüfschritt angeben. Ungetestetes kennzeichnen.

### B-345: Steam – Windows-Technik auswählen helfen
- Status: verworfen
- Aufwand: M
- Nacht: nein
- Bearbeiter: codex
- Idee: In docs/STEAM.md Electron und mindestens eine Alternative für das bestehende Canvas-Spiel vergleichen.
- Akzeptanzkriterien:
  - Offline-Start, Browser-Parität, Build auf Mac/Windows, Updates, Steam-Anbindung und neue Abhängigkeiten mit Quellen dokumentieren. Entscheidungsvorlage ohne Installation.

### B-346: Steam – Spielstände absichern helfen
- Status: verworfen
- Aufwand: M
- Nacht: nein
- Bearbeiter: codex
- Idee: In docs/STEAM-SAVES.md Speicherorte, Schlüssel und Fehlerfälle von Fortschritt, Kosmetik und Einstellungen erfassen.
- Akzeptanzkriterien:
  - Testfälle für Neustart, Update, beschädigte Daten, Sicherung und Cloud-Konflikt angeben. Keine echten Speicherstände ändern.

### B-347: Steam – Weg zur Demo planen
- Status: verworfen
- Aufwand: M
- Nacht: nein
- Bearbeiter: codex
- Idee: In docs/STEAM-ROADMAP.md die folgenden Etappen über B-Nummern verknüpfen, auch wenn sie bereits archiviert sind.
- Akzeptanzkriterien:
  - Für Windows-Demo, Steam-Test und Veröffentlichung jeweils Voraussetzungen, Abnahmekriterien und Entscheidungen des Menschen nennen.

### B-348: Steam – Erste Spielrunde prüfen
- Status: verworfen
- Aufwand: M
- Nacht: nein
- Bearbeiter: codex
- Idee: In docs/STEAM-PLAYTEST.md den Weg vom frischen Profil über die Wiese bis zur nächsten Karte dokumentieren.
- Akzeptanzkriterien:
  - Tutorial, Menüs, Fortschritt, Gegner- und Turmtexte, Lesbarkeit und Barrieren prüfen. Beobachtungen von offenen menschlichen Spieltests trennen.

### B-349: Steam – Englisch vorbereiten
- Status: verworfen
- Aufwand: M
- Nacht: nein
- Bearbeiter: codex
- Idee: Für B-338 in docs/STEAM-TEXTE.md sichtbare Texte nach Modul und Bildschirm inventarisieren.
- Akzeptanzkriterien:
  - Dynamische Texte, Platzhalter und mögliche Überläufe mit Beispielen und Testgrößen aufführen. Übersetzungsumfang bleibt offen.

### B-350: Steam – Rechtenachweise sammeln
- Status: verworfen
- Aufwand: M
- Nacht: nein
- Bearbeiter: codex
- Idee: In docs/STEAM-ASSETS.md Bilder, Musik, Sounds und Schriften mit vorhandenen Herkunftsbelegen erfassen.
- Akzeptanzkriterien:
  - Unbekannte Rechte, KI-Anteile sowie offene Bild- und Markenrecherche markieren. Keine Freigaben vermuten oder Dateien hochladen.

### B-351: Steam – Store und Release vorbereiten
- Status: verworfen
- Aufwand: M
- Nacht: nein
- Bearbeiter: codex
- Idee: In docs/STEAM-RELEASE.md anhand aktueller Steamworks-Quellen eine Checkliste mit Prüfdatum erstellen.
- Akzeptanzkriterien:
  - Konto, Inhaltsfragebogen inklusive KI, Demo, Store-Grafiken, Trailer, Screenshots, Systemanforderungen, Build und beide Reviews abdecken. Keine Einreichung.

### B-352: Steam – Offline-Windows-Build
- Status: verworfen
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach menschlicher Technikwahl und Freigabe der Abhängigkeiten aus B-345 ein reproduzierbares Paket bauen.
- Akzeptanzkriterien:
  - Start auf sauberem Windows ohne Entwicklungsumgebung und Internet nachweisen. Testseite und interne Werkzeuge ausschließen, Browser-Version prüfen.

### B-353: Steam – Desktop-Bedienung
- Status: verworfen
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-352 Fenster, Vollbild, Auflösung, Grafikoptionen, Pause, Fortsetzen und Beenden gegen den Bestand prüfen und Lücken einzeln umsetzen.
- Akzeptanzkriterien:
  - Wechsel während einer Partie, Fokusverlust und Neustart mit gespeicherten Einstellungen testen.

### B-354: Steam – Lokale Spielstände
- Status: verworfen
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-346 und B-352 Speicherformat und Migration abstimmen, Sicherung und Wiederherstellung einbauen.
- Akzeptanzkriterien:
  - Fortschritt nach Update und Wiederherstellung anhand von Testprofilen belegen.

### B-355: Steam – Demo abnehmen
- Status: verworfen
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-348 und B-352 bis B-354 Demo-Umfang festlegen und Befunde einzeln abarbeiten. Englisch über B-338 nach /grillme.
- Akzeptanzkriterien:
  - Externen Erstspieltest und Leistung bei großen Wellen mit Hardwareangaben dokumentieren. Blockierende Fehler vor Demo-Freigabe beheben.

### B-356: Steam – Steam-Start und Overlay
- Status: verworfen
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach Demo-Abnahme, App-ID und Freigabe der Integration einen privaten Testbuild vorbereiten.
- Akzeptanzkriterien:
  - Installation, Start, Overlay, Offline-Verhalten und Update über Steam protokollieren.

### B-357: Steam – Steam Cloud
- Status: verworfen
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-354 und B-356 synchronisierte Dateien und Konfliktverhalten abstimmen.
- Akzeptanzkriterien:
  - Zwei Geräte, Offline-Fortschritt und Konflikt mit gesicherten Testprofilen prüfen.

### B-358: Steam – Erfolge und Langzeitziele
- Status: verworfen
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach /grillme Herausforderungen, Meisterschaftsziele, Geheimnisse, Belohnungen und besondere Modi priorisieren. B-336, B-342 und B-343 einbeziehen.
- Akzeptanzkriterien:
  - Optionale Ideen getrennt festhalten. Für gewählte Steam-Erfolge Auslöser und einmalige Vergabe definieren, Umsetzung separat freigeben.

### B-359: Steam – Controller und Steam Deck
- Status: verworfen
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-356 Zielgeräte festlegen und Bedienung prüfen.
- Akzeptanzkriterien:
  - Menüs, Turmplatzierung, Fähigkeiten, Pause und Lesbarkeit auf Zielgerät dokumentieren. Ranglisten und Workshop separat als spätere Optionen bewerten.

### B-360: Steam – Store-Auftritt
- Status: verworfen
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-350 und B-351 Name und Positionierung abstimmen, Texte DE/EN, Icon, Kapselgrafiken, Spielszenen und Trailer vorbereiten.
- Akzeptanzkriterien:
  - Nur belegte Funktionen zeigen, Material und Rechte vom Menschen abnehmen lassen. Gestaltung nach Brief.

### B-361: Steam – Veröffentlichung
- Status: verworfen
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-355, B-356 und B-360 die Checkliste B-351 mit dem Menschen durchgehen.
- Akzeptanzkriterien:
  - Systemanforderungen durch Messungen belegen, zugesagte Funktionen prüfen, Store- und Build-Freigabe dokumentieren. Preis, Konto und Veröffentlichung entscheidet der Mensch.


### B-366: Tageskarte: Abzeichen mit echter Belohnung und Feinschliff (Mensch 19.12.)
- Status: fertig (PR B-366b, 19.12.)
- Aufwand: M
- Nacht: nein
- Bearbeiter: claude (designer, dann developer)
- Freigabe: Mensch 19.12. (Abzeichen sollen "cool" sein, auch ohne Spielvorteil); alle vier Belohnungen unten gewählt (Mensch 19.12.)
- Idee: Die vier Serien-Abzeichen (3, 7, 14, 30 Tage) werden gemalte Sammelstücke mit Kosmetik-Belohnung im "Aussehen"-Menü, nach dem Muster der Albtraum-Abzeichen (B-184/B-185: Medaille in Bronze, Silber, Gold, Belohnung Nacht-Look und goldene Türme). Keinerlei Spielvorteil.
- Vorschlag Motiv (Lindenreich, schlicht): eine Laterne, die mit jeder Stufe mehr Licht bekommt: 3 Tage Funke (Bronze), 7 Tage Flamme (Silber), 14 Tage Leuchtfeuer (Gold), 30 Tage Mondlicht-Laterne (Mondsilber mit leichtem Glimmen). Medaillenrahmen und Band aus `src/badge-art.js` wiederverwenden (Index-ID statt neu prüfen), nur die Mitte neu.
- Belohnungen (nur Optik, alle vier vom Menschen gewählt):
  - 3 Tage: Alva begrüßt dich mit einer Tageszeile (Text, `alva-talk.js`).
  - 7 Tage: Glühwürmchen schweben um die Türme und über der Weltkarte (vorhandene Partikel-Effekte, abschaltbar, "Weniger Bewegung" beachten).
  - 14 Tage: Zierwimpel an den Türmen in wählbarer Farbe (Aussehen-Menü).
  - 30 Tage: Mondlicht-Stimmung auf der Weltkarte (Laternen leuchten) und das Abzeichen glimmt neben dem Titel.
- Feinschliff der Karte (aus dem Screenshot-Befund): Pillen werden die Abzeichen selbst (gesperrt als Silhouette, nächstes hervorgehoben, Beschriftung "Tage"); Quest-Kreise mit Häkchen beim Erfüllen deutlich; das Tagessiegel als gemaltes Siegel statt Zahl.
- Hinweise: Optik und Zielbild zuerst über `/design` (Brief nicht nötig, Eckdaten stehen hier); Freischaltung aus `progress.daily.badges` (steht schon), Auswahl im "Aussehen"-Menü wie `cosmetics.js` (fehlender Eintrag = an). Nie Gold, Sterne, Schaden oder Kosten.
- Akzeptanzkriterien:
  - Abzeichen offen, gesperrt und je Stufe gezeichnet (Größen wie die Albtraum-Abzeichen), Desktop und 667x375 lesbar.
  - Jede Belohnung ist im "Aussehen"-Menü an- und abschaltbar, Standard an; Test Freischaltung nach Serie.
  - Alte Spielstände und `?tageskarte` unverändert; keine Test abgeschwächt, `npm test` und e2e grün.

### B-366b: Tageskarte-Abzeichen einbauen (Design fertig, Mensch 19.12.)
- Status: fertig (PR B-366b, 19.12.)
- Aufwand: L
- Nacht: nein
- Bearbeiter: claude (developer)
- Freigabe: Mensch 19.12. (Weitermachen nach Zielbild-Abnahme); Annahmen aus dem Design: Wimpel an allen Turmtypen, Glühwürmchen auf Handy halbiert, Hero zeigt das nächste Abzeichen
- Idee: B-366 nach Bauvorlage `docs/design/elemente/Tageskarte-Abzeichen.md` umsetzen: Abzeichen-Zeichencode aus `docs/design/export/tageskarte-abzeichen/daily-badge-art.mjs` nach `src/badge-art.js`, neue Tageskarte, Tagessiegel, vier Belohnungen als Kosmetik im "Aussehen"-Menü (`cosmetics.js`). Zielbild: https://claude.ai/artifact/79yuoHi9LTLH85W68RuJLd. In Teilen möglich (Abzeichen und Karte, dann je Belohnung).
- Akzeptanzkriterien: wie B-366 plus Tests aus der Bauvorlage; Wimpelposition am echten Turm messen; Alva-Tageszeilen sind Vorschläge.

### B-362: Stufe 3 mit Pfadwahl (konkretisiert B-039)
- Status: fertig (PR #421, 20.12.; Balancing entscheidet der Spieltest des Menschen)
- Aufwand: L
- Nacht: ja
- Bearbeiter: codex
- Freigabe: Mensch 19.12. (Ausnahme: `Nacht: ja` trotz Spiel-Logik/Mechanik, ohne vorheriges `/design`; der Mensch hat die Regel für diesen Eintrag ausdrücklich aufgehoben)
- Idee: Beim Aufrüsten auf Stufe 3 wählt der Spieler zwischen heutiger Fähigkeit (Pfad A, `master`) und einem neuen Pfad B, endgültig, für alle fünf Türme. Pfad-Paare, Umfang und Grenzen im Brief `docs/design/briefs/stufe3-verzweigung.md`. Auswahl als zwei Knöpfe im Turm-Menü, Pfad am Turm sichtbar, gleiche Kosten, alle Modi gleich.
- Hinweise für den Bau: Wegen der Größe in Teilen bauen (zuerst Grundgerüst `branches`, Auswahl-Logik und -UI mit einem Turm, dann die übrigen vier; jeder Teil ein eigener PR). Optik des Pfad-Merkmals schlicht aus vorhandenen Aufstiegs-Effekten ableiten, keine neuen Zeichnungen. Werte von Pfad B vorsichtig unter oder gleich Pfad A, Balancing entscheidet der Spieltest des Menschen. Nie selbst mergen: PR bleibt für den Menschen (Spiel-Logik).
- Akzeptanzkriterien:
  - Pfadwahl je Turm in Node getestet (ändert Werte, endgültig, Verkaufswert); alte Spielstände laden.
  - Zwei Knöpfe im Turm-Menü, Pfad am Turm sichtbar, Desktop und Handy lesbar (Screenshot, e2e nur wenn der Browser geht).
  - Keine Tests abgeschwächt, `npm test` grün.

### B-381a: Weltebenen Gerüst: Ortszustände, nächstes Ziel, Leiste, Weltzustand
- Status: fertig (PR #453, 20.12.)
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
- Status: fertig (PR #453, 20.12.)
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
- Status: fertig (PR #453, 20.12.)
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
- Status: fertig (PR #453, 20.12.)
- Bearbeiter: claude
- Freigabe: Mensch 20.12.
- Aufwand: M
- Idee: Zu B-381b/B-382 (die Zustandstests für Ortszustände und nächstes Ziel liegen jetzt in B-381a): Tippziele und Layoutmaße (Handy-Budget aus dem Brief), `parseFigure`/NaN-Prüfung der Welt-SVGs; Testseite bekommt Knopf, der den Weltzustand setzt (Nichts gewonnen, Zwischenstand, alles geschafft, Akt 3 entdeckt). Vorbild: B-378.
- Hinweis: Reihenfolge: nach B-381b und B-382.
- Akzeptanzkriterien:
  - Tests laufen in `npm test`; Zustandsknöpfe öffnen jede Ansicht auf `/test.html`
- Nacht-geeignet: nein (Eingabe/Layout, Mensch prüft Tests)


### B-377: Weltkarte: Klickton am Ort, dumpfer Ton bei gesperrtem Ort (Mensch 20.12.)
- Status: fertig
- Aufwand: S
- Nacht: ja
- Bearbeiter: codex
- Freigabe: Mensch 20.12.
- Idee: Klick auf einen offenen Ort spielt `worldPick`, auf einen gesperrten `worldLocked`; die Tafel nennt weiter `chapterNeed`. Der Klick-Ton wird vermutlich in `src/main.js` verdrahtet (Nachtlauf 21.12.: Hinweis, `main.js` ist Risiko-Datei; Mensch hat trotzdem freigegeben).
- Akzeptanzkriterien:
  - Offener Ort löst genau ein Ereignis `worldPick` aus, gesperrter genau `worldLocked` ohne Spielstart (`tests/screens.test.js`)
  - Ereignisse in `src/sound-events.js` eingetragen, vorhandene Töne aus `assets/` wiederverwendet (kein neuer Ton ohne Lizenzfrage)
