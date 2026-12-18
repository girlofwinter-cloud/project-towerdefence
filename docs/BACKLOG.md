# Backlog

Status: `offen` (Mensch hat freigegeben) → `fertig` / `blockiert`. Die Pipeline nimmt Einträge von oben nach unten.
Ideen mit Status `vorschlag` stehen in `docs/IDEEN.md`. Zum Freigeben den Eintrag hierher verschieben und `offen` setzen.

## Format
```

### B-<nr>: <Titel>
- Status: offen
- Aufwand: S | M | L
- Idee: ...
- Akzeptanzkriterien:
  - ...
```

Erledigte Einträge (`fertig`) liegen in `docs/archiv/BACKLOG-fertig.md`. Beim Abschluss eines Durchlaufs wird der Eintrag dorthin verschoben.

---

### B-064: Restliche Türme im neuen Stil (Design-Overhaul)
- Status: erledigt
- Aufwand: M
- Idee: Kanone, Frost, Scharfschütze, Blitz mit je eigener Silhouette, Stufen sichtbar in der Form.
- Akzeptanzkriterien:
  - Alle 5 Typen auf einem Screenshot an der Silhouette unterscheidbar.
  - Reichweitenkreis und Auswahlrahmen bleiben sichtbar.

### B-065: Gegner Teil 1: Goblin, Flitzer, Troll (Design-Overhaul)
- Status: erledigt
- Aufwand: M
- Idee: `render-enemies.js`: Lauf-Phasen, Kontur, Bodenschatten.
- Akzeptanzkriterien:
  - Frost-Overlay, Heil-Aura und HP-Balken unverändert.
  - Drei Typen auf Handy-Screenshot unterscheidbar; mindestens 25 % Helligkeitsabstand zum Weg.

### B-066: Gegner Teil 2: Schamane, Schildträger, weitere (Design-Overhaul)
- Status: erledigt
- Aufwand: M
- Idee: Übrige Gegnertypen (inkl. Fliegende, Splitter/Tarn, sofern vorhanden). Zustände Schild, Heilung, Eingefroren zusätzlich über Form/Symbol.
- Akzeptanzkriterien:
  - Je Typ ein Screenshot-Beleg, keine reine Farbunterscheidung.

---

## Entwurf 2026-11-27: Mehr Abwechslung bei den Türmen (wartet auf Freigabe durch den Menschen)
Problem: Kanone (Fläche + Rückstoß) und Frost (Verlangsamung) decken fast alles ab; Pfeil und Blitz haben kaum eine eigene Aufgabe.
Idee: Jeder neue Gegner bremst gezielt Kanone oder Frost aus und belohnt einen anderen Turm. Bis zur Freigabe steht der Status auf `entwurf`, die Pipeline nimmt nur `offen`.
Wer gegen wen: Fledermaus → Pfeil, Blitz, Scharfschütze | Irrlicht → Blitz, Pfeil | Panzerkäfer → Pfeil, Blitz | Glutling → Blitz, Pfeil, Scharfschütze.
Reihenfolge (neu 27.11., freigegeben; je Zeile eine Sitzung mit `/pipeline`, dazwischen `/clear`). **Balancing erst ganz am Ende:** Die Logik-Einträge bauen nur die Mechanik mit vorläufigen Werten in `config.js` und Unit-Tests; `npm run test:balance` darf dort rot werden, wenn es nur um Zahlen geht (im Ledger vermerken, kein Merge auf main bis Schritt 5, alles auf einem Sammel-Branch `agent/stufe3-und-gegner`).
Zwei developer parallel (je eigene Sitzung, eigener Unter-Branch von `agent/stufe3-und-gegner`, in den Sammel-Branch mergen; beide ändern `game.js`/`config.js`, aber an getrennten Stellen: Türme bzw. Gegner/Wellen):
- Spur T, Türme: 1. B-175 → 2. B-176
- Spur G, Gegner: 1. B-179 (Elite-Gegner, Wellen) → 2. B-180 Logik (Phasen der Nekromantin)
- Danach gemeinsam: Balancing-Sitzung, alles zusammen messen und Werte einstellen, dann PR und Merge auf main.
- Spur O, designer (sofort, parallel): Skizzen Stufe 3 (B-172), Entwurf Nekromantin (B-180), dazu Effekt-Skizzen für die Stufe-3-Fähigkeiten (Mehrfachschuss, Gewitter, Brandfläche, Eisboden, Markierung) und das Elite-Abzeichen (B-179). Umsetzung der Optik (B-173, B-174, Optik B-180) nach den Logik-Schritten.

### B-181: Stufe 2 sichtbar wachsen lassen (nur Optik)
- Status: entwurf
- Aufwand: M
- Idee: Heute ist Stufe 2 nur Stufe 1 plus Goldband. Stufe 1 → 2 soll sichtbar wachsen (gleicher Grundkörper, etwas höher, mehr Details), damit der Sprung zur komplett neuen Endstufe (B-173/B-174) als Steigerung wirkt. Erst Skizze durch den designer, dann Umsetzung. Nach dem Block Stufe 3/Gegner.
- Akzeptanzkriterien:
  - Je Turm ein eigener `l2`-Eintrag in `src/figures.js`; Stufe 2 auf 1280x800 sichtbar höher als Stufe 1, Fuß bleibt auf der Kachel.
  - Werte aus dem Design-System, Screenshot Desktop und Handy.

## Neue Karte "Nachtfriedhof" (freigegeben 2026-11-28, neue Mechanik, eine Sitzung je Eintrag, in dieser Reihenfolge)

## Nachtfriedhof: neue Gegner (freigegeben 2026-11-28, nach B-210 bis B-212; Designer-Skizze Skizze: https://claude.ai/artifact/5VwK9kA9Eze6fY4KAQmjz9)

## Endlos-Modus (Bündel, zwei PRs)
Dritter Modus neben Normal und Albtraum, je Karte, eigener Modus von Welle 1 an (kein Normalspiel plus Verlängerung). Kein Sieg: man spielt, bis die Leben weg sind; Ergebnis ist die erreichte Welle, Rekord je Karte.
Entscheidungen des Menschen (28.11.2026):
- Freischaltung: auf einer Karte erst nach einem Sieg im Normalmodus.
- Neuladen mitten in der Welle: die Welle startet neu, der Lauf wird als "mit Wiederholung" markiert.
- Endlos + Albtraum: später, nicht im ersten Wurf.
- Kopfgeld steigt mit. Die Wand entsteht durch die Masse an Bossen und Eliten; Welle 99 fast unmöglich.
- Eigener Modus: gerafft statt Wellen 1 bis 20 wiederholen, Wellen-Themen und Bonus-Wahl von Anfang an, Meilensteine, ein Leben je Boss-Sieg. Spieltempo 2x/3x gibt es schon (SPEED_STEPS).
Begriff: "Stufe" = Wellennummer der bisherigen Kurve (`waveFor`/`hpScale`, Stufe > 20 aus B-230). Endlos-Welle n hat Stufe n + 2 (B-239, flachere Kurve).
PR 1 (Branch agent/endlos-modus): B-230 bis B-235 fertig, archiviert in docs/archiv/BACKLOG-fertig.md.
PR 2 (Branch agent/endlos-modus-2, vom Menschen für main freigegeben 29.11.2026): B-236 bis B-239 fertig, archiviert. Ursprünglich: B-236 → B-238 → B-237 → B-249 bis B-252 (Design-Kleinkram, später eigener PR) → B-239.

### B-249: Endlos-Kopfzähler auf dem Handy ohne Überlauf
- Status: offen (auf dem Kartenblatt-Stand bauen, B-253 ist auf main)
- Aufwand: S (style.css, Block für Handy quer)
- Idee: Auf dem Handy `.bc-word` ausblenden (aria-label bleibt); `.badge-count` mit `width: auto; min-width: 120px`, Symbol 32 px, Schrift `num-small`. Frei werdende Breite an `.start-title` (ergänzt B-242).
- Akzeptanzkriterien:
  - Auf 667x375 und 844x390 mit "Rekord 132 · Abzeichen 18" liegt jedes Kind von `.badge-count` mindestens 4 px innerhalb der Pille.
  - Auf 667 ist `.start-title` mindestens 150 px breit oder zeigt einen Kurztitel ohne Ellipse; e2e endlos.test.mjs erweitert.

## Kartenwahl als aufgeschlagenes Kartenblatt (freigegeben 2026-11-29, eigener PR, nicht selbst mergen: Mensch testet auf dem Testserver)

### B-253: Startbildschirm: Kartenblatt (Variante B) ersetzt die Kartenreihe
- Status: fertig bis auf Blätterleisten (PR #171, vom Menschen am 29.11.2026 für live freigegeben); offen: Blätterleisten ab 7 Karten, erst mit der 7. Karte bauen
- Aufwand: L
- Bauvorlage: `docs/design/elemente/Startbildschirm-Kartenblatt.md` (Maße, Tokens, Zustände, Tests, messbare Abnahme). Entwurf: https://claude.ai/artifact/UVZiBkQK3u7KWvzs9zRoc7 (Boards „Kartenblatt – fertig“ und „Kartenblatt – mehr Karten“).
- Entscheidungen des Menschen (29.11.2026): zwei Schritte (Reiter wählt, „Spielen“ startet; Doppelklick auf offenen Reiter startet direkt); neue Kurzbeschreibungen der Karten (`MAP_INFO`) wie im Entwurf; „Erst Normal gewinnen“ statt „Normal-Sieg nötig“; Goldknopf bei gesperrter Karte führt zum nächsten Schritt („Zu <Vorgänger>“); ab 7 Karten Variante 1 (Reiterspalte mit Blätterleisten, Marke „neu“).
- Akzeptanzkriterien:
  - Desktop 1280x800, Handy 844x390 und 667x375 wie im Entwurf, alle drei Modi (Normal, Albtraum, Endlos) und gesperrte Zustände; Titel nie abgeschnitten, kein Scrollen.
  - Endlos: Rekord, Meilenstein-Medaillen, „Fortsetzen (Welle N)“/„Neuer Lauf“ (Handy „Weiter (N)“/„Neu“) funktionieren wie heute.
  - Neue Tokens (Buchseiten `paper-*`, `nm-paper-*`, `ok-green`, Maße `size-book`, `size-map-tab`, `size-play-h`, `size-book-preview`) zuerst im Design-System ergänzen (`node scripts/design-tokens.mjs`); nicht mehr gebrauchte Kartenreihe-Tokens entfernen.
  - Tests laut Bauvorlage (screens `bookView`, `tabWindow`; e2e Bedienung); bestehende Kartenwahl-Tests auf die neue Struktur umziehen, ohne Prüfungen zu schwächen.
- Aufteilung (29.11.2026, kleiner geschnitten; ein Branch `agent/kartenblatt`, ein Commit je Schritt, e2e und Review einmal am Ende):
  - B-253a: Tokens im Design-System + reine Logik in `src/screens.js` (`bookView`, `tabView`, `MAP_INFO`) mit Unit-Tests. Kein DOM.
  - B-253b: Desktop: Buch + Reiter in `index.html`/`style.css`, `mountStartScreen` (Reiter wählt, Goldknopf, Doppelklick, ↑/↓, Enter, ←/→), alte Kartenreihe raus, bestehende e2e-Tests umziehen.
  - B-253c: Handy 844x390 und 667x375 (Buch einseitig) plus e2e-Maße.
  - Zurückgestellt: Blätterleisten ab 7 Karten (`tabWindow`, `.tabs-up`/`.tabs-down`, Marke „neu“). Heute gibt es 6 Karten, also baut man das erst mit der 7. Karte. Status dafür: offen, nicht in diesem PR.


## Turm-Rollen und Endlos-Tiefe (freigegeben 2026-11-29, Spieler-Feedback Wiese Endlos Welle 88; neue Mechaniken: nicht selbst mergen, Mensch testet auf dem Testserver)
Reihenfolge (Mensch 29.11.): zuerst was alle Modi betrifft: B-259 (fertig, PR #168), dann B-257/B-258 (Prototyp "Turm-Rollen" https://claude.ai/artifact/4xqpggtFS2Cp3CoQ6DKZom, Variante D "Königsjäger" gewählt; Bauvorlagen Tuerme-Koenigsjaeger, Effekte-Gift, Effekte-Netz, Effekte-Mehrfachschuss, Effekte-Schutzbruch, Effekte-Gewitter in docs/design/elemente/; neue Tokens aus den Vorlagen vor dem Bauen ins Design-System; Normal und Albtraum zuerst gut balancieren). Endlos-Einträge B-255, B-256, B-260 zurückgestellt: erst nach den Turm-Rollen anfassen.

### B-255: Endlos: Wetter je Welle (Platzierung und Turmwahl statt einer Turmsorte)
- Status: offen (zurückgestellt, erst nach B-257/B-258)
- Aufwand: L
- Idee: Spieler-Feedback 29.11. (Wiese bis Welle 88): Ab Welle 30 gibt es nichts mehr zu entscheiden, das Brett voller Scharfschützen auf Höchststufe (plus Frost) gewinnt. Messung (volles Brett, Höchststufe, Wiese): nur Scharfschützen halten Welle 70 ohne Lebensverlust wie das perfekte Spiel, der Kanonen-Mix nicht. Lösung: Im Endlos-Modus bringt ab Welle 10 jede Welle ein Wetter (per Lauf-Seed, nie zweimal dasselbe hintereinander, eine Welle vorher in der Vorschau angekündigt). Jedes Wetter stärkt eine Turmsorte und schwächt eine andere, so dass kein reines Brett alle Wetter übersteht:
  - Nebel: Reichweite aller Türme mal 0,6 (trifft den Scharfschützen mit Reichweite 6 am stärksten), Türme nah am Weg zählen.
  - Sturm: Geschosse langsamer (mal 0,6), Blitzturm +25 % Schaden und +2 Kettensprünge.
  - Frostnacht: Frost verlangsamt und friert länger, Kanonen-Brand aus.
  - Hitzewelle: Frost-Verlangsamung halbiert, Kanone +25 % Schaden.
  - Klar: kein Effekt (Pause zwischen den Wettern).
  Alle Zahlen in `ENDLESS.weather` (src/config.js), Wirkung in game.js, Anzeige im HUD und in der Wellen-Vorschau. Zusammen mit B-256 wird Umbauen zwischen den Wellen zur Strategie. Offen für den Menschen: Ab welcher Welle, jede Welle oder jede zweite, und ob Verkaufen im Endlos-Modus mehr erstattet.
- Akzeptanzkriterien:
  - Unit-Tests: Wetter deterministisch je Seed und Welle, nie zweimal hintereinander, Effekte wirken (Reichweite, Schaden, Verlangsamung) nur in der Welle.
  - Balancing (tests/balance/endless.test.js): Das volle Brett nur aus Scharfschützen (und eins nur aus Blitztürmen) verliert mindestens 10 Wellen früher als das perfekte Spiel; das perfekte Spiel erreicht weiter etwa Welle 70 bis 90.

### B-256: Endlos: Überstufen über die Höchststufe (Gold sinnvoll ausgeben)
- Status: offen (zurückgestellt, erst nach B-257/B-258)
- Aufwand: M
- Idee: Messung 29.11.: Ab etwa Welle 30 ist das Brett voll und alles auf Höchststufe, danach stapelt sich das Gold (Lauf-Ende Wiese: Kanonen-Mix rund 370.000, nur Blitz rund 130.000). Im Endlos-Modus lassen sich Türme über die Höchststufe hinaus aufrüsten (Überstufe 1, 2, ...), jede Stufe +15 % Schaden, Kosten verdoppeln sich je Stufe. Dann bleibt bis zum Schluss die Frage „welchen Turm verstärke ich“ (passend zum Wetter aus B-255). Zahlen in `ENDLESS.overLevel` (src/config.js).
- Akzeptanzkriterien:
  - Unit-Tests: Überstufe nur im Endlos-Modus, Kosten und Schaden wie in config, Speichern/Fortsetzen (src/endless-save.js) behält die Stufe.
  - Balancing: in den Endlos-Läufen bleibt das Gold bis Welle 60 unter einem festen Deckel (z. B. 20.000), die Wand (Welle 99 unerreichbar) bleibt.

### B-260: Endlos: Nebelhexe (Gegner im Nebel nur aus der Nähe treffbar)
- Status: offen (zurückgestellt, erst nach B-257/B-258)
- Aufwand: M
- Idee: Neuer Gegner nur im Endlos-Modus (zuerst in einer Themen-Welle ab etwa Welle 30). Nebel-Aura 1,5 Kacheln: Gegner darin können nur von Türmen getroffen werden, die höchstens 2,5 Kacheln entfernt sind, egal welche Reichweite der Turm hat. Bremst das volle Scharfschützen-Brett (Reichweite 6), belohnt Türme dicht am Weg und Frost an der Stelle. Ersetzt die Idee "Schattenläufer" (gleiche Wirkung, aber ein klares Ziel). Neuer Gegnertyp: Entscheidung des Menschen, Optik per /design.
- Akzeptanzkriterien:
  - Unit-Tests: Ziele im Nebel nur für nahe Türme wählbar, Aura endet mit dem Tod der Hexe.
  - Balancing: Scharfschützen-Brett (endlessBoardWave) verliert mit Nebelhexen-Wellen früher; Wand Welle 99 bleibt.

## Tages-Effekte (freigegeben 2026-11-29, eigener PR, nicht selbst mergen: Mensch testet auf dem Testserver)

### B-261: Kleine Bewegungseffekte auf allen normalen Karten (freundlich, glänzend)
- Status: in Prüfung (Testserver, PR offen)
- Aufwand: M
- Idee: Mensch 29.11.: wie im Albtraum kleine Effekte, damit es netter aussieht; im Normal-Look freundlich und glänzend. Jeder Fluss fließt sichtbar (Wasser zügig, Lava träge; glint mit mehreren Linien). Bausteine wiederverwenden: Bewegungsschicht aus render-nightmare.js (NM_MOTION-Arten), Positionen aus den nm-maps-Dateien. Je Kartendatei neben `motion` eine Liste `day` (helle, warme Farben, viel Glitzer/Glanz, weniger Teilchen, Nebel nur ganz leicht, nichts Gruseliges: keine Augen, kein Blut, keine Irrlichter). Kein warmes Turmlicht im Normal-Look. Vorschlag: Wiese Wasserglanz, Seeringe, Glitzer, Pollen; Eiswelt leichter Schnee, Eisglitzer, Schollen, Wasserglanz; Zangenangriff Rauch, Lava-Puls, wenige Funken; Zwei Fronten Portale pulsieren sanft, Ringe, Glitzer; Vulkan Lavaglanz, Becken, Rauch, Funken; Nachtfriedhof Laternen warm, Mondglanz, Glühwürmchen.
- Akzeptanzkriterien:
  - Tests (tests/render.test.js): jede normale Karte liefert Tages-Teilchen, Handy höchstens maxCompact, reduzierte Bewegung steht still, Albtraum-Listen unverändert.
  - e2e grün, Screenshots Desktop und Handy im PR.

### B-262: Eiswelt: gefrorener See im Rand (nur Normal-Look, nur Optik)
- Status: in Prüfung (Testserver, PR offen, mit B-261)
- Aufwand: S
- Idee: Mensch 29.11.: der Eiswelt fehlt ein See, Normal soll sich an Albtraum halten: gefrorener See mit Bach (links) und offenes Wasser (rechts) aus src/nm-maps/ice.js wiederverwenden, gleiche Formen und Lagen, Normal-Palette, reserve-Zonen auch im Normal-Look, alle Bauplätze bleiben, keine Wasserkacheln. Nur im Normal-Look, Albtraum-Eiswelt unverändert. Glanz/Glitzer über die Tagesliste aus B-261 (ripple/twinkle).
- Akzeptanzkriterien:
  - Test (tests/render.test.js oder decor): See liegt komplett außerhalb des Spielfelds, Bauplätze der Eiswelt unverändert, Albtraum zeichnet ihn nicht.
  - e2e grün, Screenshot Desktop und Handy im PR.

### B-264: Endlos: eigener Hintergrund der Kartenauswahl (Abenddämmerung)
- Status: erledigt (PR, Branch agent/endlos-hintergrund)
- Aufwand: S
- Idee: Mensch 30.11.: Endlos braucht im Menü einen eigenen Hintergrund. Gewählt: Variante V1 „Abenddämmerung zum Horizont“ (Sonnenuntergang, Weg zum Horizont, Meilensteine 25/50/75, ∞-Fahne). Bauvorlage: docs/design/elemente/Start-EndlosHintergrund.md. Nur CSS (`#start-screen::after`), keine Spiel-Logik.
- Akzeptanzkriterien:
  - Abschnitt „Messbare Abnahme“ der Bauvorlage.
  - e2e-Test: `::after` im Modus Endlos sichtbar, bei Normal/Albtraum nicht.

### B-265: Endlos-Hintergrund: Weg über Hügelketten ins Unendliche (Fassung A)
- Status: erledigt (Branch agent/endlos-weg-horizont)
- Aufwand: S–M
- Idee: Mensch 30.11.: Kritik an B-264, „die Straße geht nicht ins Unendliche“, einfaches Nach-hinten-Ziehen abgelehnt. Designer-Fassung A gewählt: vier Hügelketten, Weg verschwindet hinter Kuppen und taucht schmaler wieder auf bis unter die Sonne. Bauvorlage: docs/design/elemente/Start-EndlosHintergrund.md, Abschnitt „Fassung A“. Nur CSS.
- Akzeptanzkriterien:
  - Abnahme aus dem Abschnitt „Fassung A“ der Bauvorlage.
  - Bestehender e2e-Test endlos-hintergrund bleibt grün (Zahl der Hintergrundebenen darf angepasst werden, Optik absichtlich geändert).


## Grand-Prix-Ring Albtraum: Feinschliff Schwierigkeit (freigegeben 2026-12-04)

### B-281: Grand-Prix-Albtraum: Wellen 1 bis 19 schwerer, Welle 20 bleibt
- Status: fertig (Mensch 04.12.: statt Messtabelle Spieltest auf dem Testserver; nur Flitzer, Fledermaus, Irrlicht in Welle 1–18 +20 % Leben)
- Aufwand: M
- Idee: Spieltest Mensch 04.12.: Gold im Ring-Albtraum beim ersten Versuch, „Map ist leicht, nur Runde 20 ist schwierig“. Das Gold-Skript (goldSearch) verliert dagegen in Welle 20 fünf Leben, unterschätzt den Menschen also. Ziel: Wellen 1 bis 19 im Ring-Albtraum spürbar fordernder, Welle 20 nicht schwerer. Varianten messen (nur auf race im Albtraum, z. B. HP-Faktor oder Gegnerzahl je Wellenabschnitt), Werte in `src/config.js`. Vorher stärkere Skript-Strategie für race suchen (Skript = beste Strategie), damit die Messung nicht täuscht.
- Akzeptanzkriterien:
  - Messtabelle vorher/nachher (Kanonen-Mix, perfektes Spiel, Gold-Spiel, Leben je Wellenabschnitt) im PR, vom Menschen vor der Zahlenänderung gesehen.
  - Andere Karten und der Normalmodus unverändert (Balancing-Tests grün).
  - Spieltest des Menschen auf dem Testserver vor dem Merge.

## Normal-Regal: warme Deko (freigegeben 2026-12-05, Optik, Mensch schaut auf dem Testserver)
### B-285: Normal-Regal: Lampe, Sanduhr, Messing, Goldprägung, Lichtstrahl mit Staub
- Status: offen
- Aufwand: M
- Idee: Das Normal-Regal im Startmenü bekommt ein warmes Gegenstück zur Albtraum-Stimmung: Öllampe und Sanduhr in den Buchlücken, Messingecken, Goldprägung und Messingkappen an den Büchern, Holzmaserung am Brett, warmer Lichtstrahl schräg von oben mit Lichtfleck auf dem Brett und langsam schwebenden Staubkörnchen. Zielbild: Claude Design „Normal-Regal hübscher“ (https://claude.ai/artifact/AeVjXP3XeXUMZ8doDW7H3M), Variante A. Bauvorlage: `docs/design/elemente/Start-Regal-Normal-Deko.md`.
- Akzeptanzkriterien:
  - Alles aus der Bauvorlage (Maße D/Q/K, Tokens, Zustände, Tests, messbare Abnahme), neues Token `lamp-glow` im Design-System.
  - Albtraum-Regal unverändert.
  - Vergleichsbilder 1280x800 und 844x390 im PR; Mensch schaut auf dem Testserver vor dem Merge.


## Pirateninseln Albtraum: Eisige Nordsee (freigegeben 2026-12-05, Mensch wählte Variante B „so umsetzen“)

### B-291: Pirateninseln im Albtraum als Eisige Nordsee
- Status: offen
- Aufwand: L
- Idee: Albtraum der Pirateninseln freischalten (`noNightmare` entfällt) mit der Optik „Eisige Nordsee“: verschneite Inseln mit Kiesel-Ring, festgefrorenes Schiff, Polarlicht nur im Wasser, Schneefall, Orca statt Hai (gleiche Wirkung), Eisloch als Strudel. Statische Optik kommt als fertige SVG des designers (Bauvorlage `docs/design/elemente/Karte-Pirateninseln-Albtraum.md`, Brief `docs/design/briefs/piraten-albtraum.md`); developer codet nur Einbindung, Animation, Reichweiten-Kontur auf Schnee und fehlende Token.
- Akzeptanzkriterien:
  - Albtraum auf den Pirateninseln wählbar; Normal-Pirateninseln unverändert; perfektes Spiel bis Welle 20 möglich (Leitplanke), nicht leichter als Normal.
  - Screenshot im Spiel gleicht dem Entwurf (1280/1920/2560/844); bebaubare Inseln und Reichweiten auf Schnee klar erkennbar; reduced motion stoppt Animationen.
  - Nur Testserver bis zur Freigabe; Live entscheidet der Mensch.

## Neue Karten schneller bauen (freigegeben 2026-12-06, Mensch: "alle 6 Punkte"; Ziel gleiche Qualität, weniger Wiederholung pro Karte)
Reihenfolge und Spuren: Spur A (developer) B-292 dann B-293; Spur B (designer) B-295 dann B-294; Spur C (orchestrator) B-296; B-297 nach B-292. Eine Sitzung je Eintrag. Änderungen an Tests (B-292, B-293) und `.claude/` (B-295, B-296) hat der Mensch mit diesem Block freigegeben; Prüfungen werden nie gelöscht oder abgeschwächt, nur von Einzelkarten-Annahmen auf Karten-Flags umgestellt.

### B-292: Karten-Tests entkoppeln (Flags statt Einzelkarten-Annahmen)
- Status: erledigt
- Aufwand: L
- Idee: Tests laufen über die Kartenliste `MAPS`; Besonderheiten (Albtraum vorhanden, Bauen nur auf Inseln, Tunnel, Endlos ja/nein, Balancing-Ausnahme) stehen als Flags an der Karte in `config.js`. Eine neue Karte hängt sich ein, ohne alte Tests anzufassen.
- Akzeptanzkriterien:
  - Liste aller heutigen Einzelkarten-Ausnahmen in Tests (Randwald, Klippen, Burg, `noNightmare`, Fortschritts-Zähltests, Kartenzahl/Reihenfolge, `pirates` in Balancing) und ihre Ersetzung durch Flags im PR.
  - Gleiche Abdeckung wie vorher (Anzahl geprüfter Fälle je Karte vorher/nachher im PR); keine Prüfung gelöscht oder schwächer.
  - Nachweis: Testkarte als Kopie einer bestehenden Karte hinzufügen bricht keinen Test (nur im PR gezeigt, nicht eingecheckt).

### B-293: Regal und Menü wachsen mit der Kartenliste
- Status: erledigt
- Aufwand: M
- Idee: Regal, Buch, Lesezeichen und Vorschau legen sich aus der Kartenliste aus. e2e-Test über 1 bis 12 Karten je Kapitel bei 844x390, 667x375, 1280x800.
- Akzeptanzkriterien:
  - Kein Abschneiden, kein Überlappen bei den Größen; gilt auch für lange Kartennamen.
  - Nur UI-Tests lokal (render/input/screens + e2e).

### B-294: Prop-Bibliothek im Design-System
- Status: erledigt (Bau 06.12.: src/props.js, props/, Tokens, Abgleich-Regel; Pirateninseln-Szenen unverändert)
- Aufwand: L
- Idee: Wiederkehrende SVG-Teile aus Wiese, Eiswelt, Vulkan, Friedhof, Zwergenmine, Pirateninseln (Palmen, Felsen, Bäume, Schnee, Wellen, Lampen, Zäune u. a.) als benannte Symbole mit Tag-/Nacht-Palette im Design-System; Bauvorlagen verweisen darauf.
- Akzeptanzkriterien:
  - Liste der Teile nach Häufigkeit in den bestehenden Karten; erste Auswahl dem Menschen gezeigt.
  - Mindestens eine bestehende Szene baut mit Symbolen und sieht unverändert aus (Screenshot-Vergleich).
  - Abgleich-Regel in der Design-System-README ergänzt.
  - Eis-Gruppe (Wunsch des Menschen 06.12., für künftige Eis-Karten): Teile aus der Pirateninseln-Albtraum-Szene (`pirates-nightmare-scene.js`, Eisige Nordsee) als Symbole mit Schnee-Palette: Schnee-Insel mit Kiesel-Ring, Eisscholle, festgefrorenes Schiff, Eisloch, Orca-Silhouette; Bewegung (Polarlicht nur im Wasser, Schneefall, Reichweite dunkel gestrichelt auf Schnee) als wiederverwendbare Schicht. Inventur um diese Gruppe ergänzen, Nutzen für Eiswelt prüfen.

### B-295: Ein Entwurf für Normal und Albtraum
- Status: erledigt
- Aufwand: S
- Idee: Ablauf "Neue Karte" in `designer.md`, `design/SKILL.md`, `bauvorlage-format.md`: ein Zielbild-Set, eine Bauvorlage mit Albtraum-Delta (Palette, Licht, Deko) auf derselben Szene; nur Varianten als Skizze, nur die gewählte wird ausgearbeitet.
- Akzeptanzkriterien:
  - Änderung nur in `.claude/` und Bauvorlage-Format; im PR Beispiel am Ablauf der Pirateninseln.

### B-296: Checkliste "Neue Karte" und Rand-Kontaktbogen
- Status: erledigt
- Aufwand: M
- Idee: Checkliste im Pipeline-Skill: Musik vorab vom Menschen laden, Vorschau, Regal, Balancing-Ausnahmen, Turmlicht/Reichweiten auf dem Untergrund, Rand. Dazu ein Skript, das Screenshots bei 844/1280/1920/2560 auf einem Bogen ausgibt.
- Akzeptanzkriterien:
  - Skript in `tests/` oder `tools/`, ohne neue Abhängigkeit (Playwright ist vorhanden); Bogen für jede Karte in Normal und Albtraum.

### B-297: Wellen-Vorlage und Balancing-Ausnahmen aus Flags
- Status: erledigt
- Aufwand: M
- Idee: Neue Karte startet mit dem Wellenprofil der ähnlichsten Karte, skaliert nach Weglänge und Gegnertempo; die Sim zeigt nur die Abweichung zur Zielkurve. Balancing-Ausnahmen kommen aus Karten-Flags (B-292). Der Spieltest des Menschen bleibt der Maßstab.
- Akzeptanzkriterien:
  - Hilfsfunktion in `tests/balance/sim.js` plus Beispiel an einer bestehenden Karte; Balancing-Zahlen bestehender Karten unverändert.

### B-298: Karte „Küstenwache“, Teil A: grauer Weg und Wasserregel (nur Testserver)
- Status: freigegeben (Mensch 06.12. „du entscheidest“; Teil B Optik erst nach Freigabe des grauen Wegs)
- Aufwand: L
- Idee: Brief `docs/design/briefs/kuestenwacht.md`. Grauer Weg im Raster: Wasser oben/links (~40 %, nicht bebaubar), zwei Wasserwege mit je einer Anlegestelle, zwei Landwege zu zwei Stadttoren. Gegner im Wasserabschnitt sind nur für Türme ab Reichweite 5 (Schwellwert in `config.js`, entschieden 06.12.) als Ziel wählbar; Meteor und Kälteschock treffen dort nicht. Wellen kommen zeitversetzt mit Zufall (fester Seed testbar) auf beiden Stegen.
- Akzeptanzkriterien:
  - Test: im Wasser trifft nur der Scharfschütze, an Land alle Türme; Meteor/Kälteschock ignorieren Boote.
  - Beide Landungen und Tore funktionieren; Leben-Verlust an beiden Toren; Karten-Flags nach Checkliste, nur Testserver (nicht in der Kartenreihe live).
  - Perfektes Spiel bis Welle 20 als Leitplanke (Sim), Mensch macht den Spieltest.

## Küstenwache Albtraum: Geisterflotte (Start 2026-12-06, Mensch: "Entwicklung soll starten")

### B-299: Küstenwache im Albtraum als Geisterflotte
- Status: offen (nur Testserver, kein Selbst-Merge: Mensch entscheidet über Live)
- Aufwand: L
- Idee: `noNightmare` der Karte `coast` entfällt; Albtraum mit der Optik „Geisterflotte“ (Mondnacht, Geisterschiffe, Irrlichter, Nebel, warme Stadt). Statische Szene, Figuren und Animationen kommen fertig vom designer: `docs/design/export/kuestenwacht-geisterflotte/` (+ Normal-Figuren aus `export/kuestenwacht/figures/`), Bauvorlage `docs/design/elemente/Karte-Kuestenwacht-Geisterflotte.md`, Übergabe-Hinweise in `docs/IDEEN.md` (I-Küstenwache-Geisterflotte), Brief `docs/design/briefs/kuestenwache-albtraum.md`. Developer codet Einbindung, Verlauf `coast-sea-ghost`, Animation, vier Hindernisse (Positionen als Vorschlag, Mensch entscheidet), Außenrand.
- Akzeptanzkriterien:
  - Albtraum auf der Küstenwache wählbar; Normal unverändert; Weg und Wasserregel unverändert.
  - Albtraum-Zahlen aus `NIGHTMARE`, kein eigenes Balancing; perfektes Spiel bis Welle 20 messen und berichten (Leitplanke).
  - Screenshot gleicht dem Entwurf bei 844/1280/1920/2560; Türme, Boote, Balken lesbar; reduced motion stoppt Animationen.

## Weihnachtsdorf und Skin-Baukasten (Brief `docs/design/briefs/weihnachtsdorf.md`, Mensch 07.12.; neue Mechanik: nicht selbst mergen, Mensch entscheidet Live; eine Sitzung je Eintrag, in dieser Reihenfolge)

### B-300: Skin-Baukasten für Gegner (Daten statt Code)
- Status: fertig
- Aufwand: M
- Idee: Skin-Sätze als Datendateien (`gegnertyp -> Aufsätze mit svg, anker, skala`), Anker je Gegnertyp einmal zentral, Einhängen in `enemyFigure` (figures.js) ähnlich `nm`. Kein Einfluss auf Spielwerte. Erster Satz nur als Testdaten (ein paar Platzhalter-Aufsätze).
- Akzeptanzkriterien:
  - Skin an/aus ändert keine Werte in `game.js` (Test); Gegner ohne Eintrag bleiben unverändert.
  - Neuer Satz = nur Datendatei, keine Änderung an `render.js`; Einfrieren, Albtraum-Look und Boss-Figuren funktionieren mit Skin.
  - `npm test`, e2e einmal am Ende.

### B-301: Skin-Schalter und Zeitfenster
- Status: fertig (nach B-300)
- Aufwand: S
- Idee: Menü-Schalter „Skins“ für alle Karten, Speicherung in progress/localStorage; Zeitfenster je Satz in `config.js` (Datum injizierbar); Schalter außerhalb des Fensters verborgen; geheimer Code öffnet unabhängig vom Datum.
- Akzeptanzkriterien:
  - Tests für Fenster (vor, in, nach), Schalter und Code; Handy-Layout des Menüs bleibt lesbar.

### B-302: Karte Weihnachtsdorf: grauer Weg
- Status: Entwurf fertig, wartet auf Freigabe des Menschen (PR agent/weihnachtsdorf)
- Aufwand: M
- Idee: nach `feedback-neue-karte-erst-grauer-weg`: Weg im Raster, Bauplätze, Hindernisse, mittelschwer, nur `npm test`; kein Balancing, kein e2e. Danach Freigabe durch den Menschen.

### B-302b: Weihnachtsdorf: Designer-Paket vorbereiten (Orchestrator, vor B-303a, Mensch 07.12.)
- Status: Entwurf fertig, wartet auf Palette-Freigabe des Menschen (docs/design/briefs/weihnachtsdorf-auftrag.md)
- Aufwand: S
- Idee: Der designer ist der teuerste Schritt, darum soll ihm alles vorbereitet sein (Vorlage `docs/design/designer-paket.md`): Weg als Kachelliste, Palette per `tools/farbvorschau.mjs` (der Mensch sieht sie vorher), Lichter und Animationen, Wiederverwendungsliste aus dem Index, Referenzbilder, Skin-Anker aus B-300, Unterschied der zwei Versionen, Abnahmeliste. Ergebnis ist ein Auftragstext in `docs/design/briefs/weihnachtsdorf-auftrag.md`, vollständig, damit der designer nichts nachfragen muss.
- Akzeptanzkriterien: alle zehn Pflichtpunkte des Pakets sind ausgefüllt; Palette vom Menschen gesehen; höchstens eine Korrekturrunde beim designer.

### B-303a: Weihnachtsdorf: mehrere fertige Designs in Claude Design (designer, Mensch 07.12.)
- Status: offen (nach Freigabe B-302)
- Aufwand: L
- Idee: Der Mensch will **keine Skizzen**, nur **fertige Designs**, und **mehr als eine Version** in Claude Design sehen. Der designer legt **zwei** fertige Karten-Looks vor (Standard zwei; drei nur auf Wunsch), je vollständig gemalt in Szene-SVG (Außenrand für breite Fenster inklusive) und mit den Beispiel-Skins in fertiger Qualität (Niveau der Karten-Referenz, Runde 2). Varianten unterscheiden sich in Stimmung und Aufbau (Vorschläge des designers, z. B. Dorfplatz bei Nacht, Verschneiter Hang mit Hütten). Bausteine aus dem Index. Der Mensch wählt eine; die andere bleibt als Entwurf im Archiv, nie live.
- Akzeptanzkriterien: zwei fertige Versionen, Link im Bericht, je Teil „Index-ID oder neu“; designer prüft selbst bei 1280/1920/2560/844.

### B-303b: Weihnachtsdorf: gewählte Version vollständig machen (restliche Skins, Skin-Satz „weihnacht“ komplett, designer)
- Status: offen (nach B-300 und Freigabe B-302)
- Aufwand: L
- Idee: designer liefert Szene als SVG (Außenrand für breite Fenster inklusive) und die Skin-Sammlung als eine SVG; developer bindet nur Animation (Schnee, Lichter), Logik und Daten ein. Eis-Bausteine aus dem Index wiederverwenden.
- Akzeptanzkriterien: Screenshot gleicht dem Entwurf bei 844/1280/1920/2560; reduced motion stoppt Animationen.

### B-304: Weihnachtssound
- Status: offen (nach B-301; Aufnahmen und Lizenz-Check macht der Mensch)
- Aufwand: S
- Idee: Glöckchen und ruhige Musik, folgen dem Skin-Schalter und den Reglern Musik/Effekte.

- Hinweis zu B-300 bis B-304 (Mensch 07.12.): Baukasten ist für spätere Themen gedacht. B-300 trägt Pfad und Anker, B-303 die Satz-Liste in `docs/design/INDEX.md` (1c) ein; Abschlussbericht nennt je Teil „wiederverwendet oder neu“.

### B-305 Gegner-Skins als Belohnung im Menü „Aussehen“ (fertig, Aufwand S)
Sieg auf der Event-Karte im Zeitfenster schaltet den Satz dauerhaft frei (`SKIN_UNLOCKS`, `progress.skins`); Bedienung nur noch als Zeile im Menü Aussehen, Startknopf `.skin-open` und Code „hohoho“ entfernt; Hinweis auf der Siegesseite.

### B-306: Weihnachts-Start-Promo (Regal-Deko, Wandschild, Kartenhinweis), Variante A (Mensch 08.12.)
- Status: umgesetzt auf Branch agent/xmas-promo, wartet auf Mensch (Testserver, Merge). Dazu Event-Buch "Weihnachten" (immer offen, außerhalb der Kapitelkette), Weihnachtsdorf fest mit Skin, Event-Musik nur im Startmenü. Offen: Schild/Siegel bei 845–1279 px; 7 e2e-Tests gelöscht, Mensch prüft nach 06.01.
- Aufwand: M (nur Optik/UI, keine Spiel-Logik)
- Idee: Im Zeitfenster `SKIN_WINDOWS.weihnacht` (Modus Normal) bekommt das Start-Regal Weihnachtsdeko, Wandschild (Handy: Siegel) und Kartenhinweis „Sieg schaltet den Weihnachts-Skin frei“ (nach Freischaltung grün mit Haken; nach Fensterende verschwindet der Hinweis). Außerhalb des Fensters normales Regal. Karte `xmas` spielt immer mit Skin (`MAP_SKINS`, schon umgesetzt).
- Vorlagen: `docs/design/export/weihnachtsdorf/vorlagen/Start-Weihnachts-Regal.md` und `...-Kartenhinweis.md` (nur Variante A), SVG-Teile in `start-promo/`, Bewegung `start-promo-motion.json`. Prototyp: https://claude.ai/artifact/AAzG1vpxAUczoxwWqVYP73
- Akzeptanzkriterien: Screenshot gleicht Variante A bei 844/1280; reduced motion stoppt Animationen; Zeitfenster und Freischaltzustand per Test (Logik in skin-switch.js nutzen); nur UI-Tests (render/input/screens + e2e).

### B-312: Design-Werkzeugkasten und mitwachsende Prop-Bibliothek
- Status: offen (Mensch 12.12.)
- Teil B-312a erledigt. Für PNG-Exporte und Ausschnitte gibt es `tools/design-kit/snap.mjs`. Übrige Werkzeuge, Szenenbau und Props bleiben offen.
- Ausbauidee zur Freigabe (13.12.): gemeinsamer Viewer für Kartenentwürfe im privaten Design Studio mit Pause, Raster, Albtraum-Umschalter und Gegnerdemo. Jede Variante liefert ihre eigene Szene und Bewegung.
- Aufwand: M (nur Werkzeuge und Doku, keine Spiel-Logik)
- Idee: Die je Karte neu geschriebenen Hilfsskripte in `docs/design/export/*/…-quelle/` (`shoot`, `snap`, `check`, `build-dc`, `export`, 6 fast gleiche Sätze) einmal allgemein nach `tools/design-kit/` übernehmen, dazu eine gemeinsame Mal-Bibliothek (Kontur `ink`, Bodenschatten, Pinselstrich, Palette aus Tokens) aus den besten `lib.mjs`/`lib-b.mjs`. Bibliothek wächst mit: neue Teile der letzten Karten (z. B. Lampion, Fahne, Rauchfaden vom Erntefest, Drachenteile vom Vulkan) als Props nach `docs/design/system/props/` und `src/props.js`; künftig übernimmt der Orchestrator Prop-Vorschläge des designers beim Einbau jeder Karte. Regel für den designer steht schon in `.claude/agents/designer.md`.
- Akzeptanzkriterien:
  - `tools/design-kit/` mit README (ein Aufruf je Schritt); mindestens eine vorhandene Szene (z. B. Eiswelt) baut damit unverändert (Screenshot-Vergleich).
  - Neue Props mit Tag-/Nacht-Farbsatz, Abgleich SVG ↔ `src/props.js` per Test in `tests/` (wie B-294).
  - Ersparnis messen: Tool-Aufrufe/Tokens der nächsten Karte gegen bisherige Läufe (audit.jsonl, Ledger), sonst "ungemessen".

### B-311a: Weltkarte: Story-Texte Akt 1 und Wende (Orchestrator)
- Status: fertig (12.12., Mensch-Freigabe), Texte in `src/world-story.js` mit Test `tests/world-story.test.js`; Grand-Prix als Special mit eigener Geschichte
- Aufwand: S (nur Text)
- Idee: Je Ort 2–3 Sätze vor dem ersten Start und nach dem ersten Sieg, rote Linie "Fluch breitet sich aus" (Horde fällt ein, Spur bis zur Quelle Pirateninseln, Wende: Drache Glimmer erwacht am Glutfels). Route aus `docs/design/elemente/Start-Weltkarte.md`. Ersetzt die Platzhalter in `docs/design/export/weltkarte/data.json`.
- Akzeptanzkriterien: Texte als Daten (config.js oder eigene Datei), Mensch gibt frei; deutsch, je Tafel höchstens 3 Sätze.

### B-311f: Weltkarte: Designer-Runde 3 Erweiterbarkeit und Grand-Prix-Insel
- Status: fertig, V3b vom Menschen abgenommen (12.12.)
- Aufwand: M (designer, Sonnet)
- Idee: Auf Basis V3 (`docs/design/export/weltkarte/`): Grand-Prix-Ring aus dem Land nehmen (Weg dorthin entfällt, Route 8 Orte), als Special auf eine Insel im Meer (gesperrt: im Dunst mit Schloss, Hinweis "Nach 3 Siegen"); 2–3 weitere freie Inselplätze für künftige Specials; 3–4 freie Gebiete im Land unter Wolkenbänken "Unerforscht" mit vorbereiteter Weg-Abzweigung; Ortsminiaturen aus der Szene lösen, je Ort eigene SVG mit Anker in `data.json`/`weltkarte-motion.json` (auch für die freien Plätze).
- Akzeptanzkriterien: Fläche Reihe V3b neben V3, Bauvorlage `Start-Weltkarte.md` und INDEX nachgezogen; Szene ohne Miniaturen + 10 Einzel-SVG prüft `parseFigure`; Handy 844/667 weiter ohne Scrollen.

- Entschieden (Mensch 12.12., für B-311b/c): Sternzähler zählt nur die Hauptroute (x / 24), Grand-Prix-Insel und Weihnachtsdorf zählen nicht.

### B-311c: Weltkarte: Startbildschirm Akt 1 (UI, nur Testserver)
- Status: fertig (12.12., Mensch-Freigabe), dazu auf Wunsch die Albtraum-Ansicht (Umschalter Akt I | Akt II, Freischaltung weiter über 3 Sterne)
- Aus B-311b: hier von der Kapitel- auf die Ort-Freischaltung umschalten (`isSiteOpen`, `nextSite`, `routeStars`, `newlyOpenedSites` mit `structuredClone` vor `recordResult`); Kapitel-Tests in progress/screens dann nur nach Rückfrage ändern (Regel 2).
- Aufwand: L
- Idee: Weltkarte nach Bauvorlage `docs/design/elemente/Start-Weltkarte.md` ersetzt das Regal in `screens.js`: Szene `weltkarte-scene.svg`, Plaketten mit Sternen/Medaille, "Weiter hier", Wolkenbänke mit Namen und Schloss, Siegesfahnen, Planwagen, Goldring, Sternezähler, Akt-Banner, Event-Ort Weihnachtsdorf; Ort-Tafel mit "Spielen"; Handy 844/667 kleine Schilder; Animationen aus `weltkarte-motion.json` (Drache in Akt 1 nur als Schatten).
- Akzeptanzkriterien: ganze Karte ohne Scrollen bei 1280x800, 844x390, 667x375, breite Fenster ohne leere Ränder; höchstens 2 Klicks bis "Spielen"; reduced motion stoppt Animationen; Screenshot neben Fläche V3. e2e zu Regal/Kartenblatt müssen umgestellt werden: vorher Mensch fragen (Regel 2).

### B-311d: Weltkarte: Story-Tafeln im Spielablauf
- Status: im PR (13.12.), Spieltest und Merge-Entscheidung beim Menschen. Umgesetzt mit Alvas Sprachbox statt gemalter Story-Tafel mit Bild; die Wende-Tafel bleibt bei B-311e.
- Aufwand: M
- Idee: Story-Tafel (Bild + Text, "Weiter"/"Überspringen") beim ersten Start eines Orts und nach dem ersten Sieg; am Ort über "Geschichte lesen" nachlesbar; gesehen-Status im Fortschritt.
- Zusatz (Mensch 13.12.): Erzählerin ist Alva (B-329, `docs/design/export/erzaehlerin/`), große Halbfigur mit Sprachbox auf dem Startbildschirm.
- Akzeptanzkriterien: Tafel erscheint je Ort nur einmal automatisch (Test); überspringbar per Klick und Taste; alte Spielstände laden.

### B-311e: Weltkarte: Übergang zu Akt II und Albtraum-Weg
- Status: im PR (14.12.), Spieltest und Freigabe für Live beim Menschen.
- Aufwand: L
- Ablauf: Ein Sieg an jedem Hauptort von Akt I bis zu den Pirateninseln schließt den Akt ab. Danach öffnet der Dialog der Nekromantin die Nachtkarte bei der Wiese und den Umschalter. Wer den Hauptweg bereits abgeschlossen hat, holt den Dialog beim nächsten Weltkartenbesuch nach.
- Freischaltung: Albtraum-Siege öffnen den jeweils nächsten Hauptort. Bereits erspielte Abzeichen zählen weiter. Bonusorte mit Albtraum sind nach der Wende spielbar, sobald sie in Akt I offen sind. Die Drei-Sterne-Regel entfällt.
- Akzeptanzkriterien: Akt II bleibt bis zum Dialog verborgen und gesperrt. Der Übergang wird gespeichert. Freischaltung und alte Spielstände per Node- und Browser-Test prüfen. Spieltest auf dem Testserver, Mensch entscheidet Live.


### B-331: Akt II ist der Rückweg
- Status: im PR (14.12.), Spieltest und Freigabe für Live beim Menschen.
- Aufwand: S
- Idee: Akt II läuft den Weg zurück: Pirateninseln, Küstenwache, Zwergenmine, Erntefest, Nachtfriedhof, Wiese, Eiswelt, Vulkan (`docs/design/briefs/akt-2-story.md`). Akt I unverändert.
- Akzeptanzkriterien: Freischaltung und Wegzeichnung in Akt II folgen der neuen Reihenfolge (Node-Test); bereits gewonnene Albtraum-Orte bleiben offen.

### B-332: Akt II: Story-Tafeln, Alva fehlt
- Status: im PR (14.12.), Spieltest und Freigabe für Live beim Menschen.
- Aufwand: M
- Idee: Texte aus `docs/design/briefs/akt-2-story.md` als Tafeln in Akt II (vor dem ersten Albtraum-Start, nach dem ersten Albtraum-Sieg, Abschluss und Fest nach dem Vulkan). Alva fehlt nach dem Nachtfriedhof bis zum Vulkansieg.
- Akzeptanzkriterien: jede Tafel nur einmal automatisch, gespeichert, überspringbar, am Ort nachlesbar (Node-Test); alte Spielstände laden; keine Ersatzbilder mit falschem Ausdruck.

## Abdeckungs-Vorschau (freigegeben 2026-12-19)
### B-334: Abdeckungs-Vorschau beim Platzieren
- Status: offen (Mensch 19.12.)
- Aufwand: S
- Spaß: hoch
- Idee: Der Geisterturm vor dem Bauen zeigt neben dem Reichweitenring die Wegstücke in Reichweite als goldene Kacheln und eine kleine Plakette "12 Wegfelder". So sieht man auf dem freien Raster sofort den besten Platz, auch ohne Vorwissen. Hilft dem Einstieg ohne Erklären, ändert nichts am Balancing.
- Gibt es schon: Reichweitenring (`RANGE_STYLE`), Bau-Hinweis (B-313); B-108 (alle Reichweiten per Taste R) ist etwas anderes. Abdeckungszahl/Weg-Hervorhebung nicht gefunden.
- Akzeptanzkriterien:
  - Reine Funktion in `game.js` oder `path.js` liefert die Wegkacheln im Radius, ohne DOM testbar (Test mit zwei bekannten Positionen).
  - `render.js` zeichnet die Kacheln nur im Bau-Modus, Farben und Maße aus Tokens oder `config.js`.
  - Auf dem Handy ist die Plakette nicht vom Finger verdeckt (e2e 844x390).
  - Spielstand und Balancing unverändert.

