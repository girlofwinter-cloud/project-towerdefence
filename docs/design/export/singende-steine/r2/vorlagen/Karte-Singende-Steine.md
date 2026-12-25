# Karte-Singende-Steine (Akt III, Runenhain, Runde 2): warmer Nachmittag, Mutterstein mit Klangrillen, sieben wandernde singende Steine
Fläche: https://claude.ai/artifact/6pVk5qpmVvez7nZV9Cw79u. Backlog: B-399. Stand: Entwurf 25.12., ersetzt Runde 1.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50); Szene viewBox -340 -10 1580 680. Weg: weg.json unverändert. Bei 1280x800 sichtbar x -62..962, y 10..650.
- Mutterstein: Spitze unten (530,160), Höhe 139, auf Scheibe (530,168) rx 90 ry 37; vier stumme Trabanten am Rand.
- Singende Steine: Lage in singende-steine-positions.json > steine (x, tip, Höhe 62 bis 70, Sockel y = 50+40*(Zeile+2)-11).
- Gesperrt 80 Kacheln inkl. 14 Steinkacheln, frei 142, direkt am Weg 69. Gruppen: hindernisse.json.
- Stärkste freie Plätze (Wegkacheln in Radius 3): (4,5)10, (7,6)10, (8,6)10, (11,8)10, (2,4)9.
- Türme in der Reihe unter einem Stein verdecken dessen untere Hälfte (turm-probe.png); Splitter, Funke, Siegel liegen deshalb über den Türmen.

## Tokens
neu: map-song-1..3 = #97af7c / #c4c977 / #e3d57f (Boden, Wiese, Sonnenseite), map-song-shade #5f7f6a, map-song-path #46291a #66401f #8a5830 #a87240 #c4925a, map-song-glow #ffe98a, map-song-ring #fff2a0. Stein wie Weltkarte: #567378 #739b95, Rune #fff6a1, matt #a9d0bf, Gold #f2c14e, Türkis #64dcd0.

## Formen/SVG
- singende-steine-scene.svg: alles Statische (3236 Formen, parseFigure liest alle), ohne Filter, use, Verlauf, Bild.
- figures/*.svg (Ursprung = Anker): stein-1..7, rune-1..7, aura-1..7, kreis, kreis-fest, klangring, halte-reif, siegel, splitter-0..2, funke, lied-funke, turm-schein, mutter-glanz, mutter-welle, rille-0..5 (Ursprung 0,0 = Rahmen), klopf, finger, pollen, glanz, falter, blatt, dunst, strahl.
- Werte: singende-steine-motion.json, Positionen: singende-steine-positions.json.
- Reihenfolge: Szene, rillen, kreise, klangring, turm-schein, mutter, finger, Steine (mit aura, rune), Gegner, Türme, splitter/funke/siegel, lied-funke, Luft (strahl, dunst, pollen, falter, blatt).
- Weltkarten-Steinformen: assets/welten/alte-welt/orte/runenhain.svg (Umformung in quelle/stones.mjs).

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| still | Grundzustand | schwebt 3 px, Rune matt |
| als Nächstes | nächster Stein der Wanderung | Aura und Rune glimmen 2,2 s, Funke über dem Stein |
| singt | einer der drei | 8 px höher, Rune hell, Aura, Kreis r 104 mit Perlen, 2 Klangringe am Sockel, 3 Lichtrauten |
| festgehalten | Antippen (erneut: lösen) | zusätzlich Goldreif am Sockel, Schloss-Siegel, kreis-fest (doppelter Goldring, 4 Rauten): Form, nicht nur Farbe |
| Lied wandert | Wellenende | 11 Funken im Bogen vom alten zum neuen Stein, Rillen leuchten von innen nach außen, Welle vom Mutterstein |
| Klopfen | alle 6,7 s | Ring vom Mutterstein, Staub an den Sockeln, Finger der Riesenhand hebt sich |
| Turm im Kreis | Abstand Turmmitte <= 104 px | turm-schein unter dem Turm |
| reduced motion | Systemeinstellung | alles steht, Zustände wechseln sofort |
Tippziel je Stein 76x100 Rahmen-px (bei 844x390 mindestens 46x60 CSS-px). Kein Text im Feld.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | MAPS-Eintrag (Weg, 80 Hindernisse), Kreisradius, Anzahl, Bonus als Zahlen |
| `src/game.js` | Lied-Zustand, Antippen, Verstärkung (Logik, Mensch) |
| `src/painted-songstones.js` (neu), `src/render-painted.js` | Szene, Figuren, Animation |
| `src/main.js` | Klick auf Steinkacheln |
e2e-IDs unverändert.

## Tests
- Neu in tests/game.test.js: drei aktiv; wandert je Welle um 1; fester Stein bleibt; erneutes Antippen löst.
- Neu in tests/render.test.js: Szene parst ohne Verlust, jeder Zustand zeichnet.

## Messbare Abnahme
- Kein Hindernis auf dem Weg; genau 142 bebaubare Kacheln.
- #game 1280x800 entspricht vorschau-1280.png; 844x390: sieben Steine einzeln erkennbar.
- Antippen: Zustand fest in unter 100 ms sichtbar.
- `npm test` grün, Konsole ohne Fehler.
