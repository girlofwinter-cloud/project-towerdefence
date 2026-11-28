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

### B-214: Gegner Klagegeist (Nachtfriedhof)
- Status: offen
- Aufwand: M
- Idee: Lähmt alle 6 s Türme im Radius 1,5 für 1,5 s; belohnt verteiltes Bauen. Grob: HP 70, Tempo 1,3, Belohnung 8, Leck 1, ab Welle 9.
- Akzeptanzkriterien:
  - Test: gelähmter Turm schießt nicht.
  - Sichtbarer Ring und Lähm-Zeichen am Turm, nicht nur über Farbe.

### B-217: Nachtfriedhof Balancing (ganz am Ende, nach B-213 bis B-215)
- Status: offen
- Aufwand: M
- Idee: Balancing der fertigen Karte mit neuen Gegnern und Rotation, normal und Albtraum. Stand ohne neue Gegner (2026-11-28): perfekt Welle 20 mit 10/10 Leben, Kanonen-Mix Welle 20 mit 4 Leben.
- Akzeptanzkriterien:
  - Balancing-Sim: Welle 20 ohne Lebensverlust mit optimalem Spiel möglich; ohne Türme an den Nebenwegen gehen Leben verloren. Kanonen-Mix mitmessen.
  - Zahlen (GRAVEYARD, Gegnerwerte) legt der Orchestrator dem Menschen vor dem Merge vor.

## Endlos-Modus (Bündel, zwei PRs)
Dritter Modus neben Normal und Albtraum, je Karte, eigener Modus von Welle 1 an (kein Normalspiel plus Verlängerung). Kein Sieg: man spielt, bis die Leben weg sind; Ergebnis ist die erreichte Welle, Rekord je Karte.
Entscheidungen des Menschen (28.11.2026):
- Freischaltung: auf einer Karte erst nach einem Sieg im Normalmodus.
- Neuladen mitten in der Welle: die Welle startet neu, der Lauf wird als "mit Wiederholung" markiert.
- Endlos + Albtraum: später, nicht im ersten Wurf.
- Kopfgeld steigt mit. Die Wand entsteht durch die Masse an Bossen und Eliten; Welle 99 fast unmöglich.
- Eigener Modus: gerafft statt Wellen 1 bis 20 wiederholen, Wellen-Themen und Bonus-Wahl von Anfang an, Meilensteine, ein Leben je Boss-Sieg. Spieltempo 2x/3x gibt es schon (SPEED_STEPS).
Begriff: "Stufe" = Wellennummer der bisherigen Kurve (`waveFor`/`hpScale`, Stufe > 20 aus B-230). Endlos-Welle n hat Stufe 2n für n <= 10, sonst n + 10.
PR 1 (Branch agent/endlos-modus): B-230 bis B-235 fertig, archiviert in docs/archiv/BACKLOG-fertig.md.
PR 2 (Branch agent/endlos-modus-2, nicht selbst mergen, Mensch testet auf dem Testserver): B-236 → B-238 → B-237 → B-245 bis B-248 (Design-Kleinkram) → B-239.

### B-236: Endlos-Modus: Bonus-Wahl alle 5 Wellen
- Status: offen
- Aufwand: M
- Idee: Nach jeder 5. Endlos-Welle drei Boni zur Auswahl aus `ENDLESS.bonusPool` (z. B. +20 % Schaden eines Turmtyps, +Reichweite, stärkerer Frost, +2 Leben, Kopfgeld +15 %, Fähigkeit lädt schneller). Angebot über den Lauf-Seed, Boni stapeln begrenzt, werden im Spielstand gespeichert. Ersetzt B-040 für den Endlos-Modus.
- Akzeptanzkriterien:
  - Test: gleicher Seed -> gleiches Angebot; gewählter Bonus wirkt genau einmal und bleibt nach Laden erhalten; Stapel-Grenze.
  - UI-Test: Auswahl erscheint, Welle startet erst nach der Wahl (Auto-Start wartet).

### B-237: Endlos-Modus: Meilensteine und Abzeichen
- Status: offen
- Aufwand: S
- Idee: Meilensteine bei Welle 25, 50 und 75 (Bronze, Silber, Gold, wie die Albtraum-Abzeichen B-183) je Karte in `progress.endless[mapId].badge`, kurzer Moment im Spiel und Anzeige in der Kartenwahl.
- Akzeptanzkriterien:
  - Test: Abzeichen nur bei Erreichen, nie herabgestuft, bereinigt beim Laden.

### B-238: Endlos-Modus: Zinsen auf gespartes Gold
- Status: offen
- Aufwand: S
- Idee: Am Ende jeder Endlos-Welle ENDLESS.interest (z. B. 5 %) Zinsen auf nicht ausgegebenes Gold, gedeckelt (z. B. höchstens 50 je Welle). Passt zum Startgold-Gedanken "Gold bestmöglich einsetzen": jede Welle die Wahl zwischen jetzt bauen und sparen. Vom Menschen freigegeben 28.11.2026.
- Akzeptanzkriterien:
  - Test: Zinsen nur im Endlos-Modus, gedeckelt, nach Wellenende genau einmal; Balancing in B-239 mitmessen.

### B-245: Endlos-Kopfzähler auf dem Handy ohne Überlauf
- Status: offen
- Aufwand: S (style.css, Block für Handy quer)
- Idee: Auf dem Handy `.bc-word` ausblenden (aria-label bleibt); `.badge-count` mit `width: auto; min-width: 120px`, Symbol 32 px, Schrift `num-small`. Frei werdende Breite an `.start-title` (ergänzt B-242).
- Akzeptanzkriterien:
  - Auf 667x375 und 844x390 mit "Rekord 132 · Abzeichen 18" liegt jedes Kind von `.badge-count` mindestens 4 px innerhalb der Pille.
  - Auf 667 ist `.start-title` mindestens 150 px breit oder zeigt einen Kurztitel ohne Ellipse; e2e endlos.test.mjs erweitert.

### B-246: Bonus-Wahl: Handy-Schriften auf Tokens, "20 %" ohne Umbruch
- Status: offen
- Aufwand: S (style.css, Texte in config.js bonusPool)
- Idee: Handy: `.bc-name` auf `label` 15/20, `.bc-text` auf `body-small` 14/1.3, `.bc-stack` auf `ring-text` 13/1.3. Geschütztes Leerzeichen vor "%" in den Bonus-Texten.
- Akzeptanzkriterien:
  - Auf 667x375 alle Schriften in #bonus-pick mit Token-Werten (13, 14, 15); keine Zeile beginnt mit "%"; `.bonus-panel` höchstens 180 px hoch, ohne Scrollen.

### B-247: Endlos-Wellenende: Meilenstein und Zinsen zusammen sichtbar
- Status: offen
- Aufwand: S (main.js trackEndlessRun, style.css)
- Idee: Meilensteine (25/50/75) fallen immer auf eine Bonus-Wahl-Welle: die Plakette (#bonus-pick, z-index 19) verdeckt die Meldung (#message, z-index 14), und der zweite flash überschreibt die Zinsen. Eine gemeinsame Meldung "Bronze-Abzeichen! · Zinsen +12" (ttl 3), bei offener Bonus-Wahl über der Plakette (z-index > 19 oder Kopfzeile in `.bonus-panel`).
- Akzeptanzkriterien:
  - e2e: Welle 25 endet mit Zinsen > 0; #message enthält "Meilenstein" und "Zinsen"; elementFromPoint in der Mitte von #message ist #message, auch bei sichtbarem #bonus-pick.

### B-248: Endlos-HUD: Wellenzahl und Rekord bleiben in der Plakette
- Status: offen
- Aufwand: S (style.css, ggf. hud.js-Text)
- Idee: Handy: Rekord kleiner (`badge` 14/17) unter die Wellenzahl statt rechts anhängen ("115 Rekord 128" läuft aus der Plakette).
- Akzeptanzkriterien:
  - Auf 667x375 und 844x390 bei Welle 115 und Rekord 128 liegt #wave vollständig in der HUD-Plakette (Bounding-Box-Test).

### B-239: Endlos-Modus: Balancing
- Status: offen
- Aufwand: M
- Idee: Simulation bis zum Verlieren (mit fester Bonus-Wahl), stärkste Strategie (Kanonen-Mix) mitmessen. Zielwerte: einfache Strategien verlieren um Welle 25 bis 35, Kanonen-Mix etwa 50 bis 60, Welle 99 bei gutem Spiel fast unmöglich wegen der Boss-Masse, nicht wegen Gold-Mangel. Laufzeit im Rahmen halten.
- Akzeptanzkriterien:
  - Test in `tests/balance/`: erreichte Wellen je Strategie in den Zielbereichen; kein Lauf erreicht Welle 99.
