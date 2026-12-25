# Karte-Drei-Tore (Akt III, Orakel, Quellenvolk), Runde 3 "mehr Leben"
Fläche: https://claude.ai/artifact/ARRPxbCMLjBDcXjHENDRGA . Stand: Entwurf, Abnahme offen. Ersetzt die Optik von Runde 2; Weg, Hindernis-Kacheln, Köpfe, Siegel, Mechanik, Zustände unverändert (dafür gilt export/drei-tore/r2/vorlagen/Karte-Drei-Tore.md).
Dateien: drei-tore-scene.svg, drei-tore-motion.json, drei-tore-positions.json (Feld `leben`), figures/ (89), hindernisse.json, quelle/ (node export.mjs, pruef.mjs, probe.mjs, views.mjs, flaeche.mjs, perf.mjs).

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), viewBox -340 -10 1580 680. 141 freie Bauplätze (65 am Weg), wie Runde 2.
- Menschen 20 bis 23 px hoch, Häuser 46 bis 56 x 36 bis 46 px (nur im Rand, außer Töpferhaus auf [5..6,10..11]).
- Gruppe "Pilgerzelt" heißt jetzt "Haus der Toepfer" (gleiche Kacheln).

## Farben (neue Token-Vorschläge)
| Token | Wert |
|---|---|
| map-oracle-ground / -hi / -lo | #dcae78 / #ecc48a / #a37a7a |
| map-oracle-grass / -hi / -lo | #8aa436 / #b6c648 / #5a7c34 |
| map-oracle-sea / -hi | #1f8fae / #4cc2c4 |
| map-oracle-stream / -hi / -lo | #2fb6c0 / #9be6da / #1d7486 |
| map-oracle-sky | #35549c / #7a66ae / #e4707e / #ffb45c |
| map-oracle-folk-wine / -terra / -teal | #9c2c4c / #cc5c32 / #23899a |
| map-oracle-blossom | #dc4890 |
| map-oracle-light-warm / -cool | #ff9446 / #4f62ac |

## Zeichenreihenfolge
Szene, stiller Weg, Köpfe, Stimmung, Akteure ohne `luft` (nach y), Gegner, Türme, Akteure mit `luft`, Schließ-Effekte, Prophezeiung, Siegel.

## Animation (Bauteil "Akteure", neu)
- Jeder Eintrag in positions.leben: { fig, x, y, art, p, ph, amp, pts, v, s, sx, luft }.
- Bewegung genau nach `pose(a, t)` in quelle/leben.mjs (reine Funktion, nach src/ übernehmen). Liefert x, y, sx, sy, s, rot (Grad, für figureSet in Radiant), al.
- Zeichnen: figureSet(...).draw(ctx, fig, x, y, { sx: s*sx, sy: s*sy, rot: rot*PI/180, alpha: al }).
- reduced motion: pose(a, 0), ohne art `aufflug-flug` und `schwarm`.
- compact (Handy): jeden zweiten `wasserstrich`, `falter`, `bluetenblatt` weglassen.
- side (breite Fenster): Akteure mit zeichnen (shownIn(true)).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| src/scenes/drei-tore-scene.js | Szene, Figuren, Positionen neu aus dem Export (Szene 1,0 MB SVG, 4828 Formen; Runen wie bisher ersetzen) |
| src/painted-drei-tore.js | Akteure zeichnen (below, above, side, still); nebel-Positionen aus positions.nebel |
| src/maps/drei-tore.js, src/config.js, src/game.js | unverändert |

## Tests
- tests/render.test.js: jedes Figuren-SVG ohne Verlust; pose() liefert für alle Akteure bei t = 0, 1, 30 endliche Werte.
- tests/render.test.js: kein Akteur (außer Luft, Falter, Schwarm, Blüten, Rauch) steht auf einer Wegkachel (wie quelle/pruef.mjs).

## Messbare Abnahme
- #game bei 1280x800, 1920x1080, 2560x1440, 844x390 entspricht vorschau-*.png.
- Akteure kosten unter 1 ms je Bild headless (gemessen 0,27 / 0,46 / 0,71 ms bei 844 / 1280 / 1920).
- Gegner sind mindestens doppelt so hoch wie Bewohner (gegner-probe.png).
- npm test grün, Konsole ohne Fehler.

## Runde 4 (ruhiger, gilt vor den Angaben oben)
- Export aus designs/drei-tore-r4 (Szene 3076 Formen, 848 KB). Horizont dunstig: map-oracle-sky #8f98b8 / #a9a4bc / #c9b0b4 / #e2c6ae, Meer #93aeb6 / #a8bcbc, Galerie #c2aea6, nur vier Silhouetten. Boden #cfae8a / #ddc09c / #9c8084, Grün #93a058 / #adb56a / #6e8250.
- 104 Akteure (vorher 159), davon 39 mit `hide: true`.
- Rückzug: läuft eine Welle, blenden Akteure mit `hide` in 1,2 s aus und danach wieder ein (pose(a, t, welle) liefert al = 0; das Überblenden macht der Zeichner). Tiere, Wasser, Rauch bleiben.
