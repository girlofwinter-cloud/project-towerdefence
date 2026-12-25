# Karte-Pruefung-der-Fuenf (Akt III, Götterberg): heller Tag, Tempel oben, fünf Götterstatuen erwachen nacheinander
Fläche: https://claude.ai/artifact/8Qa3q6Jhan1ujGRySya3QV . Backlog: B-<nr>. Stand: Entwurf 25.12., Runde 3.
Quelle: `pruefung-der-fuenf-scene.svg`, `-motion.json`, `-positions.json`, `figures/`, Generator `quelle/` (`node build.mjs`), Kacheln `hindernisse.json`.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), Szene viewBox `-340 -10 1580 680`. Sichtbar: 1280x800 x -78..978, 844x390 x -264..1164. y 0..660.
- Weg wie `weg.json` (unverändert). Gemalter Weg endet im Seitentor des Tempels bei x 462, y 110.
- Hindernisse: 85 Kacheln in 11 Gruppen, 145 freie Bauplätze, 51 davon direkt am Weg. `obstacles` durch `hindernisse.json.alle` ersetzen.
- Götter (Fußpunkt x,y / Maßstab): Anemor 230,564/0.9; Pyrrheus 450,527/0.9; Chionea 630,525/0.9; Selandra 630,367/0.84; Brontar 170,285/0.86. Figurenursprung = Mitte Sockelunterkante, Box -64..64 x -152..14.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Weg, 4 Lagen (wärmer) | neu `map-fuenf-path-groove/-edge/-earth/-mid` | #5e341c, #85522c, #a86c3c, #bb8049, Kiesel #d8a366 |
| Cremestein | Akt III | #f6e8cd, #c7ad88, #a78a86, Linien #7a5f66 |
- neu: `map-fuenf-1..3` = #fdf7ea, #f1e6cd, #e9dabb (Cremefels), `map-fuenf-cliff` = #a995c4 / #9884b8 (nur Abbruchkanten)
- neu: `map-fuenf-sky` = #8ecbee, `-cloud` = #ffffff, `-cloud-shade` = #d3dff0
- neu: `map-fuenf-realm-anemor/pyrrheus/chionea/selandra/brontar` = #b4d283, #dc9e7c, #c6e4fa, #c3b2ee, #aab7d2 (weiche Bodenflächen ohne Kontur, in der Szene-SVG enthalten)
- neu: `god-anemor/pyrrheus/chionea/selandra/brontar` = #6fbf8c, #e8742c, #5fabdc, #9a82d0, #e8b21c (Heller: #cdf0d4, #ffc98a, #d8f3ff, #e6dcff, #ffec8a)
- Tupfen: #f4eef8, #b7a6cd, #9b86b9. Zypresse #4f6f70/#769590, Busch #8fa67e/#bccb9c.

## Formen/SVG
- Hintergrund: `pruefung-der-fuenf-scene.svg` (1815 Elemente, `parseFigure` verlustfrei), einmal in den Karten-Cache (gemessen 9,2 ms einmalig).
- Götter: `figures/<gott>-stein|prueft|freund.svg`. Fortschritt: `figures/fortschritt-<gott>.svg` (Stuhl und Tempelsiegel, Szenenkoordinaten).
- Effekte: `figures/fx-*.svg` (Ursprung 0,0), Orte und Bewegung in `-positions.json` (`boden`, `wetter`, `freund`, `hilfe`, `bahn`, `stimmung`), Zeiten in `-motion.json`.
- Reihenfolge: Szene, Fortschritt, Freundring, `boden`, Götter (nach y), Türme und Gegner, `wetter`, Freund-Funken, `stimmung`, `hilfe`, `bahn`, Lichttor. Statuen liegen unter den Türmen.
- Animierte Figuren drehen/skalieren um ihren Ursprung.

## Zustände
| Zustand | Sichtbar |
|---|---|
| wartet | Cremestein, Augen zu, Moos, Risse; Stuhl petrol ohne Zeichen |
| prüft | volle Farben nach Porträt (Haut, Haar, Gewand), Sockelsiegel in Gottesfarbe, Schleier und Teilchen: Wind/Blätter, Glut/Hitze, Reif/Kristalle/Flocken, Mondsee/Silber, Wolken/Blitze |
| Freund, bereit | volle Farben, warmer Goldsockel, sanftes Lächeln, Goldkranz, Ring am Boden, Stuhl in Gottesfarbe, Siegel am Tempel |
| Übergang zu Freund | Lichtbahn Gott, Stuhl, Tempelsiegel (22 Funken, je 0,075 s Verzug, 1,1 s) |
| fünfter Freund | Lichttor 4 s (`fx-torlicht`) |
| Hilfe wirkt (3 s) | Rückenwind (Zeile 9) / Glutschlag (Zeile 12) / Eisblüten (Spalte 12) / Mondblick (Zeile 4) / Kettenblitz (Spalte 5, Zeile 4) |
| lädt (20 s) | wie bestehende Fähigkeiten (Ladering), Figur ohne Effekt |
- Antippen: Rechteck 112x146 mal Maßstab über dem Fußpunkt; bei 844x390 kleinstes 56x72 css-px.
- Reduced motion: alles steht; fallende, treibende, steigende Teile ausgeblendet; Blitze und Hilfen als Standbild.
- Information nicht nur über Farbe: Augen, Mund, Kranz, Siegelzeichen, Text.
- Wirkungen, Dauer und Zahlen sind Platzhalter; der Mensch entscheidet.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | neue Karte (Weg, obstacles, Wellen, Mechanik-Zahlen) |
| `src/painted-pruefung.js` (neu) | Szene, Götter, Effekte |
| `src/game.js` | Götter-Zustände und Wirkungen (Spiel-Logik, Mensch entscheidet) |
| `src/main.js` | Antippen der Statuen |

## Tests
- Neu `tests/render.test.js`: kein Hindernis auf dem Weg, Szene ohne Verlust gelesen. `tests/game.test.js`: Zustandsfolge und Hilfe nur als Freund, sobald Logik steht. Bestehende Tests unverändert.

## Albtraum
entfällt: Albtraum-Modus durch Akt II ersetzt.

## Messbare Abnahme
- 145 bebaubare Kacheln.
- `turm-probe.png`: alle fünf Gesichter sichtbar mit 52 Türmen rund um die Bauten.
- Screenshot `#game` bei 1280x800, 1920x1080, 2560x1440, 844x390 entspricht `vorschau-*.png`.
- Zeichnen je Bild ohne Türme/Gegner unter 4 ms (gemessen 3,0 ms in headless Chromium).
- `npm test` grün, Konsole ohne Fehler.
