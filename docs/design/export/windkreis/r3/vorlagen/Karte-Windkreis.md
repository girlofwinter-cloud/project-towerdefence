# Karte-Windkreis: Runenhain von Nahem, schwebende Runensteine, Wind dreht den Weg
Fläche: https://claude.ai/artifact/PXCjdt5Le5Uze91uknPRRk. Backlog: B-399. Stand: Entwurf Runde 3 (letzte Runde, ersetzt Runde 1 und 2 vollständig). Licht: blaue Stunde kurz vor Sonnenaufgang. Dateien neben dieser Vorlage: `windkreis-scene.svg`, `windkreis-motion.json`, `windkreis-positions.json`, `figures/`, `hindernisse.json`, Generator `quelle/`.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), Szene viewBox -340 -10 1580 680. Wege: `docs/design/export/windkreis/weg.json` (unverändert). Ziel [8,7], Schwellenplatte Mitte (383,347).
- Weg gezeichnet mit Eckradius 42 px und bis 3,8 px Windung (`quelle/weg.mjs`, `line`); die Logik bleibt auf den Kacheln.
- Steine: `positions.steine` (x, y = untere Spitze in Ruhe, boden = Schattenhöhe). Großer Stein 101 x 258 px (boden 446, hover 30, sx 1.66, sy 1.6, Verjüngung nach oben spitz .46), Spitze bei y 173; kleine bis 93 px hoch.
- Gesperrt 66 Kacheln, frei 131 (`hindernisse.json`). Gegenüber weg.json entfallen die namenlosen Blöcke; der Windstein sperrt [9..10, 5..9] statt [9..10, 6..8].
- Tippfläche großer Stein: `positions.antippen` (x 394, y 180, 112 x 240 px).
- Lesbarkeit trotz Überragen (innerer oberer Weg, y 230, x 415 bis 485): Stein ist oben schmal; danach Windschleier, dann Weg-Schimmer (Pfad M424 230H476, #c9a67c, 34 px, Deckkraft .24; M420 230H480, #e8cfa4, 16 px, .16), Gegner immer über dem Stein. Keine zusätzlichen gesperrten Kacheln.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Stein Runenhain | neu: `runen-pet` / `-light` / `-dark` | #567378 / #739b95 / #415a63 |
| Gold, Rune | neu: `runen-gold` / `runen-gelb` | #f2c14e / #fff6a1 |
| Türkis, Scheibenrand | neu: `runen-tuerkis` / `runen-mint` | #64dcd0 / #84ead5 |
| Hang | neu: `map-windkreis-1..3` | #4a8080 / #5b958e / #32616e |
| Weg (Grundfarben, Farbgang schon in der SVG) | neu: `map-windkreis-path-groove/-edge/-earth/-mid` | #46301f / #654327 / #8a6340 / #a67d55 mal (.8,.8,.84) plus (8,8,16) |
| Ruhender Weg | neu: `map-windkreis-ruht` | #0e1a2c, Breiten 40/34/24 px, Deckkraft .12/.15/.12 |
| Windschleier | `motion.schleier.farben` | aktiv #64dcd0 .34, #d8fff0 .42, Kern #fff6a1 .88; Ansage (geist) #84ead5 |
| Farbgang blaue Stunde | `quelle/licht.mjs` | Faktor (.5,.68,.72) plus (6,14,22); Lichtfarben (Runen, Türkis, Funken, Morgenstreifen) ausgenommen; kein Randverlauf |

## Formen/SVG
- `windkreis-scene.svg` (statisch, 2800 Formen, 537 KB; Farbwerte bereits blaue Stunde): Hang, Berg, ferner Nebel, Scheibe, Weg, Bäume, Säulen, Zelte, gestürzter Riesenstein. Einmal in ein Offscreen-Canvas rendern.
- Alles Bewegte liegt in `figures/*.svg` (Ursprung = Ankerpunkt); Lage in `positions.json`, Zeiten in `motion.json`; der Windschleier ist eine reine Funktion (`quelle/schleier.mjs`, `schleier(P, L, d, len, breite, phase)`), die der developer übernimmt. Alle Dateien laufen durch `parseFigure` ohne Verlust, keine Filter.
- Zeichenreihenfolge: Szene, bereit-ring, schwade-tief, [runenbild], ruht-x, glanz-y, Halme/Blätter, Pfeilplatten, Anemor, Fuchs, je Stein (schwade-fuss, [kranz-hinten], aura, stein, rune, [kranz-vorn]), Windschleier, Weg-Schimmer, Stern, [spirale], Glitzer, Leuchtpunkte, Lichtstaub, Funkel, Rauch, Nebelbänke, dann Türme und Gegner.
- Menge je Bild: 9 Windschleier (beim Drehen beide Hälften, rund 14), 22 Halme/Blätter am Weg, 22 kreisende Blätter, 26 Kranzteilchen, 36 Glitzer, 28 Leuchtpunkte, 8 Lichtstaub, 7 Funkel, 2 Rauch, 20 Nebel-Sprites (7 Boden, 7 Stein, 6 Bank). Figuren einmal als Offscreen-Bitmap cachen, per `drawImage` zeichnen; Schleier je Bild als Pfade.
- Zeichenzeit (Anhaltspunkt, headless Chromium, ohne Türme und Gegner, `quelle/zeit.mjs`): 1280 rund 5,2 ms, 844 rund 1,9 ms je Bild. Beim Einbau im Spiel neu messen.

## Zustände
| Zustand | sichtbar |
|---|---|
| Wind A / B bereit | aktive Hälfte: warmer Schimmer, breite Windschleier (140 x 14 px, 58 px/s, Schweif hinten dünn, Kopf vorn dicht, türkis nach blassgelb), geneigte Halme; ruhende Hälfte: dunkler kühler Erdweg mit lückenhaften Schwaden bis auf die Wiese; Pfeilplatten an [3,7] und [13,7]; Ring um die Scheibe, Stern pulst, sechs Runen hell und atmen reihum |
| lädt n von 6 | kein Ring; Runen leuchten im Uhrzeigersinn nach (`positions.runde`), Auren erst bei 6 |
| dreht (1,8 s) | großer Stein dreht um die senkrechte Achse, Auren reihum, Runenbild auf der Scheibe, Staubspirale, Bodennebel hebt sich 26 px, Schleier (180 x 16 px, 520 px/s) laufen um beide Ringe, ruhende Richtung rückwärts, Anemor |
| Ansage | Anemor oben links (`anemor-pustet`, groß, halb durchscheinend, Kontur nur Gesicht und Hand, Maß 1.15), Atemstoß aus zwei Schleiern, pulsende Geister-Schleier auf der künftigen Hälfte, Fuchs wacht auf |
| reduzierte Bewegung | alles steht; Richtung bleibt durch Schleierform, Halme und Pfeilplatten lesbar; Glitzer und Nebel sichtbar, Zustandswechsel ohne Übergang |

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/painted-windkreis.js` (neu) | Szene und Figuren zeichnen, Werte aus den JSON-Dateien |
| `src/config.js` | Karte `windkreis`, Hindernisse aus `hindernisse.json`; Ladedauer (Platzhalter 12 s) und Ansage entscheidet der Mensch |
| `src/game.js` | Windwechsel (Mechanik, eigener Eintrag, Freigabe Mensch) |

## Tests
- `tests/render.test.js`: Szene parst vollständig; je Wind nur dessen Schleier; `schleier()` liefert Pfade ohne NaN, ruhende Hälfte nur `ruht-*`; Zustände bereit/lädt/dreht/Ansage wählen die Figuren der Tabelle.
- `tests/game.test.js`: kein Hindernis auf beiden Wegfassungen; mindestens 130 Bauplätze.

## Messbare Abnahme
- Screenshot `#game` bei 1280x800 entspricht `vorschau-1280.png` (nur Kantenglättung weicht ab); bei 844x390 ist die aktive Hälfte im Standbild erkennbar; alle Gegner heben sich auf beiden Hälften vom Weg ab (`gegner-probe.png`).
- 131 freie Kacheln; Kartenhintergrund samt Effekten unter 6 ms je Bild bei 1280 auf dem Entwicklungsrechner.
- `npm test` grün, Konsole ohne Fehler.
