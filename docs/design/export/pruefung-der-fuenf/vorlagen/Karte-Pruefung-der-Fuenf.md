# Karte-Pruefung-der-Fuenf: Akt III, Götterberg, fünf erwachende Götterkolosse
Fläche: https://claude.ai/artifact/B9pyeZxtLtP72hcBTdkVcz . Backlog: B-<nr>. Stand: Entwurf 24.12., Runde 1.
Quelle: `pruefung-der-fuenf-scene.svg`, `-motion.json`, `-positions.json`, `figures/`, Generator `quelle/`, Kacheln `hindernisse.json`.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), Szene viewBox `-340 -10 1580 680`. Sichtbar: 1280x800 x -78..978, 844x390 x -264..1164.
- Weg wie `weg.json` (`waypoints`, `extraPaths` leer). Der gemalte Weg endet im Seitentor des Tempels bei x=462, y=110.
- Hindernisse: 95 Kacheln in 11 Gruppen (`hindernisse.json`), 135 freie Bauplätze. Weniger als 150, weil die fünf Kolosse (51 Kacheln) und drei Himmelsrisse (20) die Karte ausmachen (freiheit.md: rund 130 in Ordnung). `weg.json.obstacles` durch `hindernisse.json.alle` ersetzen.
- Kolosse (Fußpunkt x,y / Maßstab): Anemor 228,607/1.10; Pyrrheus 430,527/1.02; Chionea 670,568/1.06; Selandra 630,368/0.93; Brontar 150,328/1.16. Figurenursprung = Mitte Sockelunterkante, Box -80..80 x -140..10.
- Eingang: auf den ersten 6 Wegkacheln Windtor (Sp. 0..1) links, Anemor (Sp. 3..5) rechts.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
- neu: `map-fuenf-1..3` = #fbf6ea, #eee4d0, #d6c6a8 (Marmor)
- neu: `map-fuenf-path-groove/-edge/-earth/-mid` = #2b1a10, #a9713f, #cf9b5c, #dcae6c (Kontrast Weg-Mitte zu Marmor ca. 1,6:1, Kontur ink)
- neu: `map-fuenf-sky` = #8ecbee, `-abyss` = #5ba3df
- neu: `god-anemor/pyrrheus/chionea/selandra/brontar` = #7fbf8c, #ef7b2c, #69b4e8, #a993d8, #f2c230

## Formen/SVG
- Hintergrund: `pruefung-der-fuenf-scene.svg` (994 Elemente, von `parseFigure` verlustfrei gelesen), einmal in den Karten-Cache zeichnen.
- Götter: `figures/<gott>-stein|prueft|freund.svg`. Fortschritt: `figures/fortschritt-<gott>.svg` (Rinne, Reif-Bogen, Stuhl, ohne Ursprung: Szenenkoordinaten), Rinne nur außerhalb des Wegs (bereits ausgeschnitten).
- Effekte: `figures/fx-*.svg`, Orte und Verzögerungen in `-positions.json` (`stimmung`, `stoerung`, `hilfe`, `freund`), Zeiten in `-motion.json`.
- Zeichenreihenfolge: Szene, Fortschritt, je Gott (nach y): Freundring, Figur; danach Türme und Gegner wie im Spiel; Stimmung; Störung; Freund-Funken; Hilfe. Reihenfolge Figur vor Türmen ist Pflicht (Türme liegen über den Sockeln).
- Weltkarten-Miniatur als Vorlage: Kuppel, Giebel, goldenes Tor, Ratsbank mit fünf Stühlen und leerem sechsten.

## Zustände
| Zustand | Sichtbar |
|---|---|
| wartet | Steinfigur, Augen zu, Moos und Risse, keine Effekte; Rinne matt, Reif matt, Schale leer |
| prüft | Farbe, offene Augen, Braue, gestrichelte Zone, Störung: Nebel+Böen / Hitzeschlieren+Funken / Reifsterne+Schnee / Mondstrahlen / Gewitterwolken+Blitze |
| Freund, bereit | Lächeln, goldener Ring, Funken, leuchtende Rinne, Bogen, Stuhl und Schale in Gottesfarbe |
| Hilfe wirkt (3 s) | Rückenwind (Pfeile gegen Laufrichtung auf Zeile 9) / Glutschlag (Hammer, Funkenringe) / Eisblüten (Sp. 12, Zeile 8) / Mondblick (Strahlen auf Zeile 4) / Kettenblitz (Sp. 5, Zeile 4) |
| lädt (20 s) | Figur und Ring ohne Effekt, Ladering wie bei bestehenden Fähigkeiten |
- Radien Störzone in px: 150, 130, 140, 140, 150 (Anemor bis Brontar). Alle Werte, Dauer (4 Wellen) und Wirkungen sind Platzhalter; der Mensch entscheidet.
- Antippen: Treffer = Rechteck 120x128 (mal Maßstab) über dem Fußpunkt, alle >= 44 px auch bei 844x390 (kleinstes 66x71 css-px).
- Reduced motion: alles steht; steigende, fallende, treibende Teile ausgeblendet.
- Information nicht nur über Farbe: Stein/Farbe, Augen, Mund, Ring, Text am Gott.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | neue Karte (Weg, obstacles, Wellen, Mechanik-Zahlen) |
| `src/painted-pruefung.js` (neu) | Szene, Figuren, Effekte |
| `src/game.js` | Götter-Zustände und Wirkungen (Spiel-Logik, Mensch entscheidet) |
| `src/main.js` | Antippen der Kolosse |

## Tests
- Neu `tests/render.test.js`: kein Hindernis auf Weg; Szene ohne Verlust gelesen. `tests/game.test.js`: Zustandsfolge und Hilfe nur als Freund, sobald Logik steht. Bestehende Tests unverändert.

## Albtraum
entfällt: Albtraum-Modus durch Akt II ersetzt.

## Messbare Abnahme
- `turm-probe.png`: alle fünf Gesichter sichtbar mit 92 Türmen rund um die Hindernisse (auch die Reihe darunter).
- 135 bebaubare Kacheln; Screenshot `#game` bei 1280x800 und 844x390 entspricht `vorschau-1280.png`/`vorschau-844.png`.
- `npm test` grün, Konsole ohne Fehler.
