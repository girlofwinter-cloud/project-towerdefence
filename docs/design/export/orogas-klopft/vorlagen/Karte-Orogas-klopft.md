# Karte-Orogas-klopft: letzte Karte von Akt III, ein riesiges Tor mit fünf Riegeln, hinter dem Orogas klopft
Fläche: https://claude.ai/artifact/CGccBvbjRhczYJ3k7P5ZsG#artboard-Main. Backlog: offen. Stand: Entwurf Runde 1 (24.12.), Mensch hat noch nicht abgenommen.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), Szene viewBox -340 -10 1580 680. 2560x1440 zeigt x -137..1037, 1280x800 x -78..978, 844x390 x -264..1164.
- Weg: `weg.json` unverändert (54 Kacheln); Ziel [17,6], Weg endet optisch am mittleren Riegel (x 752).
- Tor: Rahmen x 754..982, y 170..450; Öffnung x 780..956, Bogen ab y 196, Schwelle 440. Ursprung aller Torfiguren (868,318). Kacheln [17..19, 3..9] ohne [17,6].
- Gesperrt 96 Kacheln, frei 130 (Begründung: die zwei Steinwellen und die umgestürzten Säulen sind die Karte; wie Pirateninseln 121 / Küstenwache 130). Liste in `hindernisse.json`:

| Gruppe | Kacheln | Zahl |
|---|---|---|
| Orogas-Tor | [17,3] [18,3] [19,3] [17,4] [18,4] [19,4] [17,5] [18,5] [19,5] [18,6] [19,6] [17,7] [18,7] [19,7] [17,8] [18,8] [19,8] [17,9] [18,9] [19,9] | 20 |
| Saeulenhalle (schief geklopft) | [0,0] [1,0] [0,1] [1,1] [0,2] [1,2] | 6 |
| Goettertempel | [3,0] [4,0] [3,1] [4,1] [3,2] [4,2] | 6 |
| Goetterfeuer | [3,3] [4,3] [3,4] [4,4] | 4 |
| Orogas-Gong | [0,7] [1,7] [0,8] [1,8] [0,9] [1,9] | 6 |
| Orogas-Stab | [11,2] [12,2] [11,3] [12,3] [11,4] [12,4] | 6 |
| Gedeck fuer einen Berg | [4,10] [5,10] [6,10] [7,10] [4,11] [5,11] [6,11] [7,11] | 8 |
| Der sechste Stuhl | [14,10] [15,10] [14,11] [15,11] [14,12] [15,12] | 6 |
| Fuenf kleine Throne | [16,12] [17,12] [18,12] | 3 |
| Steinwelle innen | [15,0] [14,1] [14,2] [14,3] [13,5] [13,6] [13,7] [14,9] | 8 |
| Steinwelle aussen | [9,0] [8,4] [8,5] [8,7] [8,8] [9,10] [9,11] | 7 |
| Domino-Saeule Nordwest | [7,1] [6,1] [6,0] [5,0] | 4 |
| Domino-Saeule West | [6,7] [5,7] [4,7] | 3 |
| Domino-Saeule Nordost | [19,2] [18,2] [18,1] [17,1] [17,0] | 5 |
| Domino-Saeule Suedost | [17,10] [18,10] [18,11] [19,11] | 4 |

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Terrasse 1..3 | neu: `map-orogas-1..3` | #a8767a, #c08a78, #8d627a |
| Fugen/Schatten | neu: `map-orogas-crack`, `-shade` | #6a4668, #4a2b52 |
| Weg | neu: `map-orogas-path-groove/-edge/-earth/-mid` | #4f3222, #b07a5c, #dcb088, #ebc99b |
| Fels, Fels hell, Fels dunkel | neu: `map-orogas-rock/-l/-d` | #8d6a78, #ae8a8c, #664b6b |
| Himmel, Wolken | neu: `map-orogas-sky`, `-cloud-a/b/c` | #4d376c, #b57ea6, #eba99c, #ffd0a4 |
| Torlicht | neu: `map-orogas-glow/-l` | #ffc84a, #fff0b0 |
| Riegel Anemor/Pyrrheus/Chionea/Selandra/Brontar | neu: `god-*` | #66c79c, #ee7438, #a5dcf2, #bd9ce8, #ffd23f |
| Orogas Stein, Bart, Moos, Gewand | neu: `orogas-skin/-beard/-moss/-robe` | #b49d8d, #c4ad99, #7d9140, #66782f |

Kontrast Wegmitte (#ebc99b) zu `map-orogas-1` (#a8767a): rund 2,4:1 (rechnerisch, nicht am Spiel gemessen). Riegel zusätzlich durch Symbol unterscheidbar (Wind, Flamme, Flocke, Mond, Blitz).

## Formen/SVG
- Statisch: `orogas-klopft-scene.svg` (465 KB, 2656 Elemente, parseFigure verlustfrei). Einmal auf ein Offscreen-Canvas rendern.
- Zustandsfiguren `figures/*.svg` (Ursprung in `positions.json`): `tor-0..5`, `ritzen-1..5`, `auge-1..3`, `lid-0..3`, `finger-1,2`, `riegel-<gott>`, `liegt-<gott>`, `gesicht`, `winkhand`, `welle-1..6`, `staubwolke`, `kiesel`, `klopfstern`, `bereit-ring`, `taumel`, `gong-klang`, `tee-ringe`.
- Stimmung: `wolke`, `fahne-<gott>`, `flamme`, `dampf`, `funkel`, `vogel`, `falter`, `maus`, `mausarm`.
- Zusammensetzung je Riegelzahl n: Funktion `torLagen(n)` in `quelle/compose.mjs` ist die Zeichenreihenfolge.
- Werte aller Bewegungen: `orogas-klopft-motion.json`; Keyframes als Vorbild in `quelle/flaeche.mjs`.
- Herkunft: Mal-Helfer aus Straße der Riesen; alle Formen neu; Orogas nach `sprecher/akt-3-entwurf/orogas-gemuetlich.png`; Tempel nach `assets/welten/alte-welt/orte/goetterberg.svg`.

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| 5 Riegel | Start | Licht in den Ritzen, leises Klopfen alle 3,4 s (Tür ruckt 1,4 px, Staub, Kiesel) |
| 4 | Welle 4: Anemor-Riegel fällt | Spalt 12 px, Licht; Riegel liegt an der Schwelle, Fassung behält Götterfarbe |
| 3 | Welle 8: Pyrrheus | Spalt 30, ein Auge blinzelt |
| 2 | Welle 12: Chionea | Spalt 40, Finger um die Kante |
| 1 | Welle 16: Selandra | Spalt 58, mehr Gesicht, vier Finger |
| offen | Welle 20: Brontar | freundliches Gesicht, winkende Hand |
| bereit | geladen | goldener Ring mit Stern pulsiert am Schlussstein |
| wirkt | Antippen (Tor, Tippziel ≥ 80 x 280 px) | Tür beult 9 px, sechs Wellenbögen (0,11 s Versatz), Staub, Kiesel, Gong klingt, Tee zittert, Gegner stolpern 1,1 s mit Sternen |
| lädt | nach dem Klopfen | Schlussstein dunkel, Ring füllt sich |
| reduced motion | Systemeinstellung | alles steht, Wellen/Staub/Partikel aus, Torzustand bleibt |

Offen für den Menschen: Ob der Riegelfall an Wellen 4/8/12/16/20 hängt (Brief: alle vier Wellen), Stolperdauer, Reichweite (ganze Karte im Entwurf), Ladezeit. Ob die Horde Riegel zurückschiebt (Brief "will die Riegel vorschieben"), ist Spiel-Logik und hier nicht gestaltet.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | neuer `MAPS`-Eintrag (Weg, obstacles aus `hindernisse.json`, Wellen), Zahlen der Mechanik |
| `src/painted-orogas.js` (neu), `src/render-painted.js` | Szene-SVG, Figuren, Animation |
| `src/game.js` | Mechanik (Entscheidung des Menschen) |
| `src/main.js` | Antippen des Tors (Maus, Touch, Taste) |

## Tests
- Neu `tests/game.test.js`: keine obstacles auf dem Weg, mindestens 130 freie Bauplätze; Klopfen nur wenn geladen (nach Festlegung der Logik).
- Neu `tests/render.test.js`: `parseFigure` liest Szene und alle Figuren; je Riegelzahl die Figurenliste.
- Bestehende Tests bleiben unverändert.

## Messbare Abnahme
- Screenshot `#game` bei 1280x800 entspricht `vorschau-1280.png` (abgesehen von Kantenglättung), bei 844x390 `vorschau-844.png`.
- Auge (≥ 28 x 20 px) und Finger liegen bei Feld-x ≤ 850.
- Gegner auf allen Wegstücken erkennbar (`gegner-probe.png`), 93 Türme um die Bauten lassen Weg und Tor lesbar (`turm-probe.png`).
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler; Animation ohne sichtbares Ruckeln (Szene als Offscreen-Bild).
