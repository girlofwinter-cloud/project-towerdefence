# Karte-Windkreis: Runenhain von Nahem, schwebende Runensteine, Wind dreht den Weg
Fläche: https://claude.ai/artifact/9C1d4LBxdqCmj62c8PwWiX. Backlog: B-399. Stand: Entwurf Runde 2 (ersetzt Runde 1 vollständig). Dateien neben dieser Vorlage: `windkreis-scene.svg`, `windkreis-motion.json`, `windkreis-positions.json`, `figures/`, `hindernisse.json`, Generator `quelle/`.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), Szene viewBox -340 -10 1580 680. Wege: `docs/design/export/windkreis/weg.json` (unverändert). Ziel [8,7], Schwellenplatte Mitte (383,347).
- Weg gezeichnet mit Eckradius 42 px und bis 3,8 px Windung (`quelle/weg.mjs`, `line`); die Logik bleibt auf den Kacheln.
- Steine: `positions.steine` (x, y = untere Spitze in Ruhe, boden = Schattenhöhe). Großer Stein 98 x 175 px, kleine 36 bis 80 px hoch.
- Gesperrt 66 Kacheln, frei 131 (`hindernisse.json`). Gegenüber weg.json entfallen die namenlosen Blöcke; der Windstein sperrt [9..10, 5..9] statt [9..10, 6..8].
- Tippfläche großer Stein: `positions.antippen` (x 396, y 232, 108 x 200 px).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Stein Runenhain | neu: `runen-pet` / `-light` / `-dark` | #567378 / #739b95 / #415a63 |
| Gold, Rune | neu: `runen-gold` / `runen-gelb` | #f2c14e / #fff6a1 |
| Türkis, Scheibenrand | neu: `runen-tuerkis` / `runen-mint` | #64dcd0 / #84ead5 |
| Hang | neu: `map-windkreis-1..3` | #87a893 / #a9c6a6 / #587a7a |
| Weg | neu: `map-windkreis-path-groove/-edge/-earth/-mid` | #46301f / #654327 / #8a6340 / #a67d55 |

## Formen/SVG
- `windkreis-scene.svg` (statisch, 2667 Formen, 540 KB): Hang, Berg, ferner Nebel, Scheibe, Weg, Bäume, Säulen, Zelte, gestürzter Riesenstein. Einmal in ein Offscreen-Canvas rendern.
- Alles Bewegte liegt in `figures/*.svg` (Ursprung = Ankerpunkt); Lage in `positions.json`, Zeiten in `motion.json`. Alle Dateien laufen durch `parseFigure` ohne Verlust, keine Filter.
- Zeichenreihenfolge: Szene, bereit-ring, schwade-tief, [runenbild], ruht-x, glanz-y, Halme/Blätter, Windfäden, Pfeilplatten, Ansage, Fuchs, je Stein (schwade-fuss, [kranz-hinten], aura, stein, rune, [kranz-vorn]), Stern, [spirale], Glitzer, Leuchtpunkte, Lichtstaub, Funkel, Rauch, Nebelbänke, dann Türme und Gegner.
- Menge je Bild: 15 Windfäden, 30 Halme/Blätter am Weg, 22 kreisende Blätter, 26 Kranzteilchen, 82 Glitzer, 45 Leuchtpunkte, 8 Lichtstaub, 7 Funkel, 2 Rauch (zusammen 237 Kleinteile), 20 Nebel-Sprites (7 Boden, 7 Stein, 6 Bank). Jede Figur einmal als Offscreen-Bitmap cachen und per `drawImage` mit Deckkraft zeichnen (besonders `schwade-*`, `ruht-*`, `glanz-*`: viele durchscheinende Lagen). Auf dem Handy dürfen Glitzer und Leuchtpunkte halbiert werden.

## Zustände
| Zustand | sichtbar |
|---|---|
| Wind A / B bereit | aktive Hälfte: warmer Schimmer, leuchtende Fäden mit hellem Vierstrahl-Kopf vorn, geneigte Halme; ruhende Hälfte: stille graublaue Nebeldecke, Weg erkennbar; Pfeilplatten an [3,7] und [13,7]; Ring um die Scheibe, Stern pulst, sechs Runen hell und atmen reihum |
| lädt n von 6 | kein Ring; Runen leuchten im Uhrzeigersinn nach (`positions.runde`), Auren erst bei 6 |
| dreht (1,8 s) | großer Stein dreht um die senkrechte Achse, Auren reihum, Runenbild auf der Scheibe, Staubspirale, Bodennebel hebt sich 26 px, `stoss` läuft um beide Ringe, Anemor |
| Ansage | Anemor oben links (`anemor-pustet`), Atemstoß, pulsende `windfahne-geist` auf der künftigen Hälfte, Fuchs wacht auf |
| reduzierte Bewegung | alles steht; Richtung bleibt durch Fadenkopf, Halme und Pfeilplatten lesbar; Glitzer und Nebel sichtbar, Zustandswechsel ohne Übergang |

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/painted-windkreis.js` (neu) | Szene und Figuren zeichnen, Werte aus den JSON-Dateien |
| `src/config.js` | Karte `windkreis`, Hindernisse aus `hindernisse.json`; Ladedauer (Platzhalter 12 s) und Ansage entscheidet der Mensch |
| `src/game.js` | Windwechsel (Mechanik, eigener Eintrag, Freigabe Mensch) |

## Tests
- `tests/render.test.js`: Szene parst vollständig; je Wind nur dessen Fäden, ruhende Hälfte nur `ruht-*`; Zustände bereit/lädt/dreht/Ansage wählen die Figuren der Tabelle.
- `tests/game.test.js`: kein Hindernis auf beiden Wegfassungen; mindestens 130 Bauplätze.

## Messbare Abnahme
- Screenshot `#game` bei 1280x800 entspricht `vorschau-1280.png` (nur Kantenglättung weicht ab); bei 844x390 ist die aktive Hälfte im Standbild erkennbar.
- 131 freie Kacheln; Kartenhintergrund samt Effekten unter 4 ms je Bild auf dem Entwicklungsrechner (ungemessen, beim Einbau messen).
- `npm test` grün, Konsole ohne Fehler.
