# Karte-Orogas-klopft: letzte Karte von Akt III, Lichttor am Götterberg über den Wolken
Fläche: https://claude.ai/artifact/XbPaaYBpTS8d1r8xabmzUE#artboard-Main. Stand: Entwurf Runde 3 (25.12.), an die Weltkarte angepasst, nicht abgenommen.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), Szene viewBox -340 -10 1580 680. 1280x800 zeigt x -78..978.
- Weg: `docs/design/export/orogas-klopft/weg.json` unverändert, Ziel [17,6]; der Erdweg läuft bei x 762, y 310 auf das Podest aus.
- Tor: Fußpunkt Schwelle y 296; Öffnung x 794..922, Scheitel y 102; Pfeiler x 766..794 und 922..950; Giebel 756..960 / y 46..112; Kuppel bis y 0; Flügelspitzen x 734 und 976; Podest y 292..338; Treppe y 330..680 nach unten rechts (bei y<=450 nur in Spalten 18..19, darunter x>=856).
- Bauplätze frei: 145, gesperrt 81, Wegkacheln 54. Liste `hindernisse.json` (maßgeblich).

| Gruppe | Kacheln |
|---|---|
| Lichttor, Berg, Treppe | Spalten 18..19 Zeilen 0..9; Spalte 17 Zeilen 0..5 und 7..9 |
| Fuß des Berges | [16,0] [16,1] [16,2] |
| Tempelrest | Spalten 3..4 Zeilen 0..3 |
| Zypressen, Olivenbaum | Spalten 0..1 Zeilen 0..2 |
| Liegende Säule oben | Spalten 6..9 Zeilen 0..1 |
| Herabgestürzter Tempelflügel | Spalten 0..1 Zeilen 7..9 |
| Säulentrommeln unten | Spalten 6..9 Zeilen 10..11 |
| Sechster Stuhl | Spalten 14..16 Zeilen 10..12 |
| Reiselager | Spalten 0..1 Zeilen 12..13 |

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Stein, Gold, Petrol | neu: `map-goetterberg-cream/-d`, `-gold/-d`, `-pet/-l/-d` | #f6e8cd, #c7ad88, #f2c14e, #c89430, #50777a, #509996, #35565c |
| Boden | neu: `map-goetterberg-rock/-l/-ll/-d/-dd/-x` | #b7a0d0, #cdb9e0, #e9def4, #957cb8, #7a619f, #5c467f |
| Abendton | neu: `map-goetterberg-rose/-l` | #dd9fc4, #efc3da |
| Wolken | neu: `map-goetterberg-cloud/-shade` | #fbeadc, #cbb8da (Rand: #ece0f0, #b7a2d0) |
| Torlicht | neu: `map-goetterberg-glow/-l` | #ffd469, #fff6c8 |
| Weg | neu (mauvebraun, abweichend von `map-caravan-path-*`) | #4a2a2a, #68402f, #83543f, #99694f, #b78a72 |
| Götterzeichen | neu: `god-*` | #7fd6ae, #ff8a48, #bfeaff, #c9a8f0, #ffd23f |

## Formen/SVG
- `orogas-klopft-scene.svg`: parseFigure verlustfrei, 2143 Elemente, einmal auf Offscreen-Canvas.
- Ebenen: Szene, `strahlen-n` (Boden, unter Türmen und Gegnern), Torfiguren, `ritzen-n`, Stimmung, Türme/Gegner, Goldstaub, Wellen.
- `figures/*.svg` in Rahmen-px (bei 0,0 zeichnen; Stimmungsfiguren um ihren Punkt). Reihenfolge je Riegelzahl n: `orogas-klopft-positions.json`, `reihenfolge`; `ritzen-n` steht zweimal (Schein unter und über den Flügeln).
- Bewegungswerte: `orogas-klopft-motion.json`; Keyframes-Vorbild `quelle/flaeche.mjs`.
- Herkunft: Weg, Zelte, Krüge, Reisende, Olive, liegende Säule, Riegel aus Runde 2 / `strasse-der-riesen/v1`; Tor, Kuppel, Flügel, Säulen nach `assets/welten/alte-welt/orte/goetterberg.svg` neu gezeichnet; Fels, Stufenringe, Wolken, Treppe, Licht, Orogas (nach Porträt) neu.

## Zustände
| n | Auslöser | Sichtbar |
|---|---|---|
| 5 | Start | Licht in der Mittelfuge, 3 kurze Lichtfächer |
| 4 | Anemor fällt | Spalt 16 px, 4 Fächer |
| 3 | Pyrrheus (Riegel y 166) | Spalt 40, ein Auge, 5 |
| 2 | Chionea (Riegel y 272) | Spalt 58, zwei Augen, Finger um die Kante, 6 |
| 1 | Selandra | Spalt 80, vier Finger, 7 |
| offen | Brontar | Orogas mit Stab und Hand am Rahmen, 8 Fächer |
| bereit | geladen | Ring mit Stern auf der Giebelscheibe (858,84) |
| wirkt | Antippen x 736..976, y 0..300 | Tor beult 6 px, 6 Wellen auf den Geländestufen (0,16 s Versatz), Goldkiesel springen 14 px, Staub, Gegner stolpern 1,1 s |
| lädt | danach | dunkle Scheibe auf (858,84), Ring füllt sich |
| reduced motion | System | alles steht; Wellen, Staub, Partikel aus |

Spiel-Logik (Mensch): Riegelfall an Wellen 4/8/12/16/20, Stolperdauer, Reichweite, Ladezeit, Zurückschieben durch die Horde.

## Betroffene Dateien
`src/config.js` (MAPS, obstacles aus hindernisse.json), neu `src/painted-orogas.js`, `src/render-painted.js`, `src/game.js` (Mechanik), `src/main.js` (Antippen).

## Tests
- `tests/game.test.js`: keine obstacles auf dem Weg, mindestens 140 freie Bauplätze.
- `tests/render.test.js`: parseFigure liest Szene und alle Figuren; Figurenliste je Riegelzahl.

## Messbare Abnahme
- 145 freie Bauplätze, 0 Hindernisse auf dem Weg.
- 1280x800 gegen `vorschau-1280.png`, 844x390 gegen `vorschau-844.png`, sechs Zustände gegen `mechanik.png`.
- Zeichenzeit (headless, Szene als Bitmap): Ruhe 1,6 ms, Klopfen 4,0 ms bei 1280.
