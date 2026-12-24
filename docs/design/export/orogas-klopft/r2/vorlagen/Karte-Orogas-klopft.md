# Karte-Orogas-klopft: letzte Karte von Akt III, ein uraltes Tor im Berg, hinter dem Orogas klopft
Fläche: https://claude.ai/artifact/MQ42n6pKzx3k9bUnzSE4NT#artboard-Main. Stand: Entwurf Runde 2 (24.12.), Handschrift Akt III, nicht abgenommen.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), Szene viewBox -340 -10 1580 680. 1280x800 zeigt x -78..978 (Vergleich: -62..962).
- Weg: `docs/design/export/orogas-klopft/weg.json` unverändert (54 Kacheln), Ziel [17,6]; Weg läuft auf der Torschwelle aus (x 776, y 310).
- Tor: Pfeiler x 728..778 und 968..1022, Öffnung x 778..968, Bogenansatz y 76, Schwelle y 292, Podest 292..364, drei Riesenstufen 364..448. Ragt oben aus dem Bild.
- Gesperrt 83 Kacheln, frei 143. Liste `hindernisse.json`:

| Gruppe | Kacheln |
|---|---|
| Tor mit Berg und Treppe | Spalten 17..19, Zeilen 0..9 ohne [17,6] |
| Bergarme links vom Tor | [16,0] [16,1] [16,7] [16,8] [16,9] |
| Tempelrest am Eingang | Spalten 3..4, Zeilen 0..3 |
| Olivenhain mit Mauerrest | Spalten 0..1, Zeilen 0..2 |
| Säule oben | Spalten 6..9, Zeilen 0..1 |
| Götterkopf | Spalten 0..1, Zeilen 7..9 |
| Säule unten | Spalten 6..9, Zeilen 10..11 |
| Sechster Stuhl | Spalten 14..16, Zeilen 10..12 |
| Reiselager | Spalten 0..1, Zeilen 12..13 |

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Weg | `map-caravan-path-*` (wie Karawanenrast) | #46261a, #64361f, #80452a, #985734, #b57648 |
| Stein | neu: `akt3-stone-l/-/-m/-d/-dd/-line` | #fff6e0, #f6e8cd, #e3cba6, #c7ad88, #a78a86, #7a5f66 |
| Schatten | `dune-shadow` | #7a4472 |
| Boden | neu: `map-orogas-1..3` | #e08e52, #f5b565, #c9733a |
| Berg | neu: `map-orogas-rock`, `-l`, `-d` | #c4756a, #e89c76, #8a4f6e |
| Torflügel | neu: `map-orogas-door`, `-l`, `-d` | #8d5a5c, #a86e66, #6e4252 |
| Torlicht | neu: `map-orogas-glow`, `-l` | #ffc84a, #fff0b0 |
| Götterzeichen | neu: `god-*` | #7fd6ae, #ff8a48, #bfeaff, #c9a8f0, #ffd23f |

Kontrast Wegmitte zum Boden wie Karawanenrast (gleiche Werte); nicht neu gemessen.

## Formen/SVG
- `orogas-klopft-scene.svg` (parseFigure verlustfrei, 2431 Elemente), einmal auf Offscreen-Canvas zeichnen.
- Ebenen: Szene, `strahlen-n` (Boden, unter Türmen und Gegnern), Torfiguren, Stimmung, Türme/Gegner, Effekte.
- `figures/*.svg` in Rahmen-px (bei 0,0 zeichnen). Reihenfolge je Riegelzahl n: `orogas-klopft-positions.json`, Feld `reihenfolge`.
- Bewegungswerte: `orogas-klopft-motion.json`; Keyframes-Vorbild `quelle/flaeche.mjs`.
- Herkunft: Pinsel, Weg, Dünen, Schatten, Runen, Zelte aus `karawanenrast/quelle`; Olive, Zypresse, Büschel, Säulen, Leiter, Reisende, Krüge, Mosaik aus `strasse-der-riesen/v1`; Orogas-Gesicht aus Runde 1. Neu: Tor, Treppe, Berg, Stuhl, Götterkopf.

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| 5 | Start | Glut in der Mittelfuge, 2 schmale Lichtstreifen |
| 4 | Riegel Anemor fällt | Spalt 18 px, 3 Streifen |
| 3 | Pyrrheus | Spalt 48, ein Auge oben, 5 Streifen |
| 2 | Chionea | Spalt 70, zwei Augen, Finger um die Kante, 6 |
| 1 | Selandra | Spalt 100, vier Finger, 7 |
| offen | Brontar | Flügel weg, freundliches Gesicht, winkende Hand, 8 Streifen |
| bereit | geladen | Ring mit Stern bei (873,16) pulsiert |
| wirkt | Antippen des Tors (x 730..1000, y 0..300) | Tor beult, 6 Geländewellen (0,14 s Versatz), Staub und Kiesel, Gegner stolpern 1,1 s |
| lädt | danach | dunkle Scheibe, Ring füllt sich |
| reduced motion | System | alles steht, Wellen/Staub/Partikel aus |

Spiel-Logik (Mensch): Riegelfall an Wellen 4/8/12/16/20, Stolperdauer, Reichweite, Ladezeit, Zurückschieben durch die Horde.

## Betroffene Dateien
`src/config.js` (MAPS, obstacles aus hindernisse.json), neu `src/painted-orogas.js`, `src/render-painted.js`, `src/game.js` (Mechanik), `src/main.js` (Antippen).

## Tests
- `tests/game.test.js`: keine obstacles auf dem Weg, mindestens 140 freie Bauplätze.
- `tests/render.test.js`: parseFigure liest Szene und alle Figuren; Figurenliste je Riegelzahl.
- Bestehende Tests unverändert.

## Messbare Abnahme
- 143 freie Bauplätze; 0 Hindernisse auf dem Weg.
- Screenshot 1280x800 gegen `vorschau-1280.png`, 844x390 gegen `vorschau-844.png`.
- Alle 6 Zustände gegen `mechanik.png`.
