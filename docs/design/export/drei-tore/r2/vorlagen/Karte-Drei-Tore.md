# Karte-Drei-Tore (Akt III, Orakel), Runde 2
Fläche: https://claude.ai/artifact/6otfoBqBAdkgUBzLMKWxXs . Stand: Entwurf, Runde 2. Ersetzt Runde 1 (andere Optik, gleiche Mechanik).
Export: <ordner>/drei-tore-scene.svg, drei-tore-motion.json, drei-tore-positions.json, figures/, hindernisse.json, quelle/ (node export.mjs, probe.mjs, views.mjs, bogen.mjs, flaeche.mjs).

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), Szene viewBox -340 -10 1580 680. Weg unverändert aus weg.json, Ziel Quelle [11..12,9..10], Mitte (530,450).
- 68 Wegkacheln, 71 gesperrt (inkl. Quelle), 141 freie Bauplätze, davon 65 direkt am Weg.
- Fünf stärkste freie Plätze (Wegkacheln im Umkreis 2,6): [8,5]=11, [8,7]=11, [7,7]=10, [7,5]=9, [4,7]=9.
- Siegel: links (116,194), oben (406,68), rechts (784,194), Radius 17,5, Tippziel 48. Maul: links (64,150), oben (470,100), rechts (836,150).

## Farben (neue Token-Vorschläge)
| Token | Wert |
|---|---|
| map-oracle-ground / -hi / -lo | #c9af9d / #d9c1a9 / #a18c8c |
| map-oracle-stone / -hi / -lo | #d9c6ab / #f4e5c6 / #b09a90 |
| map-oracle-peak | #c3ae9f / #dccab4 / #a08d8e |
| map-oracle-water | #64dcd0 / #a9f0e4 / #2f9c98 / #3f6a70 |
| map-oracle-dusk | #7d6a9e / #a883a8 / #d697a0 / #f2b791 |
| path | #46261a #64361f #80452a #985734 (wie Karawanenrast) |

## Formen (nicht neu zeichnen)
- drei-tore-scene.svg: Boden, Halbrund-Stufen, Abendhimmel mit Kamm, Ränge, Weg, Zuschauer mit Sternbild, Bauten, Quelle. Nur path, circle, ellipse; parseFigure ohne Verlust.
- figures/kopf-<links|oben|rechts>-<fels|hinten|unter|ober|auge|auge-zu>.svg: in Rahmen-px gezeichnet, Ursprung (0,0), Reihenfolge wie genannt.
- Übrige figures/*.svg um den Ankerpunkt: nebel-a/b/c, still, rauch, wolke-bild, welle, stoss, lichtbogen, staub, flamme, funke, glanz, glanz-blau, punkt, siegel, siegel-leer, siegel-ring.
- Zeichenreihenfolge: Szene, stiller Weg, Köpfe, Stimmung (Nebel, Quelle, Funken, Glitzer), Gegner, Türme, Effekte beim Schließen, Prophezeiung, Siegel.
- Herkunft: Zypresse, Olive, Zelt, Krug, Reisender, Stein, Büschel aus export/strasse-der-riesen/v1 (quelle/sdr). Glyphen ebenda. Köpfe, Zuschauer, Halbrund, Dreifuß, Schatzhaus, Quelle, Siegel neu (Zuschauer und Zeichen nach assets/welten/alte-welt/orte/orakel.svg).

## Animation
Alle Werte in drei-tore-motion.json, alle Positionen in drei-tore-positions.json (siegel, maul, faeden, aeste, nebel, glanz, motten, flammen, wolke).

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| bereit | Welle noch nicht genutzt | Mäuler offen, Augen und Glut an, Siegel pulsieren |
| Prophezeiung | vor jeder Welle, 5 s | Rauchbild über der Quelle mit den echten Gegnerfiguren, Lichtfäden mit Perlen zu den offenen Toren |
| schließt | Antippen Kopf oder Siegel, 0,6 s | Faden zum Tor, Lichtring aus der Quelle (1,1 s), Kiefer mahlen zusammen, Staub |
| wirkt | bis Wellenende | Augen zu, Funken aus, Ast liegt im violetten Nebel, andere Siegel grau |
| Nachklang | Wellenende, 0,7 s | Maul öffnet, Staub |
| lädt | danach 3 s | Siegel grau mit füllendem Ring |
| reduced motion | Systemeinstellung | alles steht, Zustandswechsel ohne Übergang |
- Gegner kommen aus dem Maul: links ab x 66 einblenden, rechts bis x 834, oben ab y 104. Spawn und Logik unverändert.
- Gesperrtes Tor ist ohne Farbe erkennbar (Maul zu, Lider, Nebel auf dem Ast).

## Hindernisse (obstacles)
| Teil | Kacheln |
|---|---|
| Kopf links mit Gipfel | [0,0] [1,0] [0,1] [1,1] [0,3] [1,3] [0,4] [1,4] |
| Kopf oben mit Gipfel | [8,0] [9,0] [11,0] [11,1] [12,0] |
| Kopf rechts mit Gipfel | [18,0] [19,0] [18,1] [19,1] [18,3] [19,3] [18,4] [19,4] |
| Fuenf Zuschauer auf den Raengen | [2,0] [4,0] [6,0] [15,0] [17,0] |
| Feuerschalen an den Toren | [3,1] [16,1] |
| Stele am oberen Tor | [6,1] [6,2] |
| Runenstele am rechten Tor | [15,2] [15,3] |
| Honigkuchen-Opfer am linken Tor | [2,3] [2,4] |
| Zypresse am rechten Tor | [17,3] [17,4] |
| Dreifuss der Seherin | [8,2] [9,2] [8,3] [9,3] |
| Schrifttafeln | [4,2] [5,2] [4,3] [5,3] |
| Alter Olivenbaum | [5,4] [6,4] [5,5] [6,5] |
| Gestuerzte Saeule | [5,7] [6,7] |
| Saeulenstumpf | [9,7] |
| Runenstein in der Schleife | [9,5] |
| Schatzhaus der Pilger | [12,3] [13,3] [12,4] [13,4] |
| Gebrochene Saeule | [11,5] |
| Opferaltar | [14,5] [15,5] |
| Opfergaben an der Kreuzung | [11,7] [12,7] |
| Pilgerzelt | [5,10] [6,10] [5,11] [6,11] |
| Zypressenpaar an der Quelle | [14,10] [14,11] |
| Quelle (Ziel) | [11,9] [12,9] [11,10] [12,10] |

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| src/config.js | Karte mit Weg und obstacles |
| src/scenes/drei-tore-scene.js, src/painted-drei-tore.js | neu (Szene, Köpfe, Bewegung) |
| src/render.js, src/main.js | einhängen, Antippen Kopf/Siegel |
| src/game.js | nur nach Freigabe der Mechanik (Mensch) |

## Tests
- tests/render.test.js: jedes Figuren-SVG ohne Verlust; Köpfe zeichnen je Zustand ohne Fehler; reduced motion ohne Zeitabhängigkeit.
- tests/game.test.js: obstacles und Weg disjunkt, freie Bauplätze = 141.

## Messbare Abnahme
- #game bei 1280x800, 1920x1080, 2560x1440, 844x390 entspricht vorschau-*.png.
- Alle drei Köpfe mit Augen und Maul bei allen vier Größen sichtbar; Siegel werden von keinem Turm verdeckt (liegen über den Türmen).
- Sechs Zustände aus mechanik.png erreichbar. Zeichenzeit je Bild (headless, Szene als Bitmap) 1280: ca. 3 ms, 844: ca. 2 ms.
- npm test grün, Konsole ohne Fehler.
