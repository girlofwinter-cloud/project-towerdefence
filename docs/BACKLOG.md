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

## Albtraum-Feinschliff, nur S (freigegeben 2026-11-28, nur Optik)

### B-201: Albtraum Zangenangriff: Weg-Kontrast anheben
- Status: offen
- Aufwand: S
- Idee: Weg (`path.main #d6ab70`) hebt sich kaum vom hellbraunen Boden ab (Muss-Befund). Weg heller/kühler (Richtung `#ecdcb8`) oder Boden ca. 15 % dunkler, nur Theme-Farben in `src/config.js`.
- Akzeptanzkriterien:
  - Luminanzabstand Weg-Mitte zu Boden mindestens 25 % (Pixelprobe im Screenshot).

### B-202: Albtraum Zwei Fronten: Weg aufhellen
- Status: offen
- Aufwand: S
- Idee: Weg und Boden beide lila-grau, nur die Kanten tragen die Lesbarkeit. Weg heller (cremig-lila), Boden etwas dunkler.
- Akzeptanzkriterien:
  - Luminanzabstand Weg-Mitte zu Boden mindestens 25 %.

### B-203: Albtraum Vulkan: Bodenrisse beruhigen, Weg wärmer
- Status: offen
- Aufwand: S
- Idee: Leuchtende Bodenrisse sind so laut wie die Lava, Feld wirkt unruhig. Risse ca. 50 % weniger Dichte/Deckkraft, volles Leuchten nur für Lavaflüsse. Weg-Mitte `#8b7468` wärmer setzen.
- Akzeptanzkriterien:
  - Höchstens halb so viele Rissstriche pro Fläche, Lavaflüsse unverändert.

### B-204: Albtraum Zangenangriff: Glut-Deko vom Weg nehmen
- Status: offen
- Aufwand: S
- Idee: Orange Glut-Schnörkel und Glimmpunkte liegen auf dem Weg und sind mit Effekten verwechselbar. Nur neben den Weg legen.
- Akzeptanzkriterien:
  - Kein Deko-Element überlappt Wegkacheln, Test in `tests/decor`.

### B-206: Albtraum-Wiese: mehr Baum- und Buschaugen
- Status: offen
- Aufwand: S
- Idee: Jeder 2.-3. Randbaum (oben/rechts) bekommt ein Augenpaar im Astloch (`twistedTreeEyes` öfter), dazu 2-3 Büsche unten mit selten blinzelnden Augen (period ~8 s). Teilchen-Budget: `blink` 10 -> 14, `rise` 24 -> 18. Nur Rand, mind. 1 Kachel Abstand zum Weg, Handy höchstens halb so viele, Augen höchstens 6 px.
- Akzeptanzkriterien:
  - Mindestens 8 sichtbare Augenpaare im Rand (Desktop 1280x800).
  - Test: kein neues Element auf Weg-Kacheln; Teilchensumme unter `maxDesktop`/`maxCompact`.

### B-209: Kleine Gruselelemente auf den übrigen Albtraum-Karten (nur S-Teile)
- Status: offen
- Aufwand: S je Karte
- Idee: Je Karte zuerst ein S-Element: Eis – schwache Augen hinter Eisblöcken (alpha 0,5) oder Atemwölkchen aus dem Tannendickicht; Zangenangriff – Glutaugen in verkohlten Baumstümpfen; Zwei Fronten – Augen in den Gruftfenstern blinzeln echt, Geisterschleier zwischen Grabsteinen; Vulkan – Augenpaare mit Lid in Basaltspalten.
- Akzeptanzkriterien:
  - Je Karte sichtbar im Screenshot, nicht auf dem Weg (Test), Teilchenbudget eingehalten, Augen nicht mit Glutpunkten/Gegnern verwechselbar.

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

## Grand-Prix-Ring (freigegeben 2026-12-04)

### B-270: Grand-Prix-Ring: Kiesbett-Auslaufzonen an den schnellen Kurven
- Status: offen
- Aufwand: M
- Idee: Entwurf in Claude Design „Grand-Prix-Ring: Auslaufzonen“ (https://claude.ai/artifact/3iWRvSSWQAqNHX1oc8ThBX), Empfehlung Variante A. Kiesbett-Fächer außen an K1 (5,2), K5 (17,2), K6 (17,10), K7 (12,10) (Kurven nach Geraden ≥ 5 Kacheln), optional K3 (11,5) und K9 (6,8). Form je Ecke: Fächer um den Bogenmittelpunkt der Wegecke, Innenradius 74, Außenradius 120 (K6 128), Einlauf 34 + 34 schräg, Auslauf K1 51 / K5 63 / K6 74 / K7 0 mit Abschrägung 28 (Entwurfs-px, Kachel 57). Neue Tokens `race-gravel` #dcc9a0, `race-gravel-dot` #a48d68, `race-gravel-light` #f3e8cc; Kornmuster 9 px, 4 Punkte r 0,7–1,1; Kontur ink 0,55, 2 px (Handy mind. 2 Spiel-px); Ebene Deckkraft 0,85, unter Curbs, über Gras/Mähmuster. Werte als `RACE_TRACK.runoff`, gezeichnet in `src/painted-race.js`. Nur Optik, alle Kacheln bleiben bebaubar. Mensch 04.12.: nur die Empfehlung (K1, K5, K6, K7), keine optionalen Kurven, K6 und K7 getrennt.
- Akzeptanzkriterien:
  - Test render: jede Zone ≥ 18 Spiel-px von der Wegmitte, bebaubare Kacheln unverändert, Reifenstapel bleiben auf (18,1) und (11,11).
  - Screenshot 1280x800: Kies-Kontur trennt Weg und Zone sichtbar; Türme auf (18,11) und (11,10) klar erkennbar; Handy 844x390 lesbar.
  - Tokens zuerst in `docs/design/system/` ergänzen (Abgleich-Regel README).

### B-276: Grand-Prix-Ring im Albtraum (Neon-Nachtrennen) – Paket
- Status: offen (Mensch 04.12.: Variante A komplett, dazu nette Effekte; nur Testserver, Live entscheidet der Mensch)
- Aufwand: L (Summe von B-277 bis B-280)
- Idee: Brief `docs/design/briefs/grandprix-albtraum.md`, Bauvorlage `docs/design/elemente/Karte-GrandPrixRing-Albtraum.md`, Zielbild https://claude.ai/artifact/VqZn7kT4pfFTkE1mmTScE4#artboard-Karte-GrandPrixRing-Albtraum. Reihenfolge und Spuren: B-277 zuerst (eigene Sitzung, Spur Logik); danach B-278, B-279, B-280 als ein Block (eine Sitzung, Spur Optik). Optik darf parallel zu B-277 starten, sobald `noNightmare` auf dem Branch weg ist.
- Akzeptanzkriterien: alle Einträge B-277 bis B-280 fertig; Screenshot `#game` bei 1280x800 und 844x390 neben dem Zielbild im PR.

### B-277: Albtraum auf dem Grand-Prix-Ring spielbar + Balancing
- Status: offen
- Aufwand: M
- Idee: `noNightmare` bei `MAPS.race` entfernen, Albtraum mit den normalen Regeln (NIGHTMARE) und `enemySpeed` 1.25 der Karte; schlichte Nachtfärbung, bis B-278 da ist. Ring in die Albtraum-Messungen aufnehmen (tests/balance/albtraum.test.js), goldSearch und Kanonen-Mix. Werte vor jeder Zahlenänderung dem Menschen zeigen.
- Akzeptanzkriterien:
  - Albtraum auf dem Ring in der Kartenauswahl wählbar (Freischaltung wie die anderen Karten), e2e-Test.
  - Perfektes Spiel bis Welle 20 ohne Lebensverlust möglich; Ring im Albtraum nicht leichter als normal; Messwerte im PR.

### B-278: Grand-Prix-Albtraum: Nacht-Boden mit Lichtinseln
- Status: offen
- Aufwand: M
- Idee: Nach Bauvorlage Teil B-278: Dunkelschicht (Dunkelgrad 0,55) mit ausgesparten Lichtinseln von 5 Flutlichtmasten, Kegel; Weg, Curbs, Neon-Reflektoren, Kiesbetten (Halbdunkel, sichtbar), Reifenstapel, Zielbogen mit Lichterkette nachts. Alles vorgerendert, keine Kosten je Bild.
- Akzeptanzkriterien: Messbare Abnahme der Bauvorlage, Teil B-278 (u. a. Insel mind. 1,8x heller als Lücke; Türme/Gegner in Licht und Dunkel gleich hell).

### B-279: Grand-Prix-Albtraum: Rand mit Nacht-Tribüne
- Status: offen
- Aufwand: M
- Idee: Nach Bauvorlage Teil B-279: neue Nacht-Tribüne links, obere Tribüne, Videowand, LED-Banden, Rennleitung, Startampel, Landeplatz; alles im Rand.
- Akzeptanzkriterien: Messbare Abnahme der Bauvorlage, Teil B-279 (u. a. kein Teil auf einer Feldkachel, Test).

### B-280: Grand-Prix-Albtraum: Bewegung und nette Effekte
- Status: offen
- Aufwand: M
- Idee: Nach Bauvorlage Teil B-280: Funkeln, Pulsen, Rotlicht aus Variante A; dazu angelehnt an Variante B, aber freundlich: ein Mast flackert kurz mit Funken, Neon-Rennwagen mit Rücklichtspur im unteren Rand (ca. alle 11 s), leichter Dunst im Flutlicht, heller Randschein (vorberechneter Halo) um Türme und Gegner auf dieser Karte.
- Akzeptanzkriterien: Messbare Abnahme der Bauvorlage, Teil B-280 (Budget bewegter Teile Desktop/Handy, bei reduzierter Bewegung steht alles still).
