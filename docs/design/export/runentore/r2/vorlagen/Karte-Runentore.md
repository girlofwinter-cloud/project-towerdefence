# Karte-Runentore: Akt III, Runenhain Karte B (Runde 2). Drei Terrassen des zerrissenen Hangs über dem Nebelmeer, vier Runentore.
Fläche: https://claude.ai/artifact/Vu6aQWHM5cmp667FHFSTSM. Backlog: neu. Stand: Entwurf 25.12. Weg unverändert aus docs/design/export/runentore/weg.json. Ersetzt Runde 1.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50). Szene viewBox -340 -10 1580 680, Ausschnitt wie Windkreis: k = min(H/640, B/920), Mitte x=450.
- Wege: 3 getrennte Stücke, Eckradius 34, gewellt (positions.json `wege`).
- Tore (Wegkachel): A hinein [5,2], A heraus [8,3], B hinein [12,11] (antippbar), B heraus [15,2]. Torstein hinten Fuß (+17,-19) zur Kachelmitte, Höhe 82; vorn (-18,+39), Höhe 50; Lichtoval 44x76, Mitte (0,-8).
- Schwebende Steine (positions.json `steine`): großer Stein Spitze (450,157), Höhe ca. 138; sieben kleinere im Halbkreis, zwei davon über den Rissen.
- Orogas (`quelle/riese.mjs`, Teil der Szene): ORIGINALPFADE aus `assets/welten/alte-welt/insel-grund.svg` (Elemente 1092 bis 1179), waagrecht gespiegelt, Massstab 0,44 ohne Verzerrung: X = 783 + (820 - u) * 0,44, Y = 20 + (v - 302) * 0,44; Konturstaerke mal 1,85; Flaechen 20 %, Linien 24 % in `#c4dbd2` gemischt. Sichtbar etwa x 783 bis 959, y 20 bis 105 (228 px breit bei 1280). Nichts neu zeichnen. Dunstwolken nur am Huegelfuss (y 108 bis 112). Kachel [19,1] ist Abbruch ohne Boden. Atem: `figures/atem.svg` an positions.atem [850,13], 6,5 s (motion.json `riese`); das Gesicht bewegt sich nicht.
- Freie Bauplätze 143 (74 direkt am Weg), Wegkacheln 62. Spalten 6 und 14 sind Abgrund.

| Gesperrt (außer Spalten 6, 14) | Kacheln |
|---|---|
| Abbruch am Eingangsgrat | [0,9] [1,9] [2,9] [3,9] [0,11] [1,11] [2,11] [3,11] [5,10] |
| Zypressen oben links | [0,0] |
| Hainstein (Kreisstein West) | [2,3] [3,3] [2,4] [3,4] |
| Gestuerzter Runenstein | [2,8] [3,8] [3,7] |
| Tor A hinein | [5,1] [5,3] |
| Tor A heraus | [8,2] [8,4] |
| Tor B hinein | [12,10] [12,12] |
| Tor B heraus | [15,1] [15,3] |
| Grosser Stein (Sockel) | [9,2] [10,2] |
| Kreisstein Mitte oben | [10,4] [10,5] [10,6] [11,5] |
| Zerbrochener Scheibenring | [10,8] [9,9] [10,9] [10,10] |
| Kreisstein Ost | [16,4] [17,4] [16,5] |
| Olivenbaum der Ostterrasse | [16,7] [16,8] [17,8] |
| Abbruch vor Orogas | [17,0] [18,0] [19,0] [19,1] |
| Abbruchkante unten | [7,13] [13,13] |

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10, 2.2 bis 3.2 px |
| Weg | neu `map-runenhain-path-0..4` | #46301f #654327 #8a6340 #a67d55 #bd966a |
| Boden | neu `map-runenhain-ground/-meadow/-shade` | #87a893 #b4c381 #7e9e92 |
| Stein | neu `map-runenhain-stone/-light/-dark/-rune/-gold` | #567378 #739b95 #415a63 #fff6a1 #f2c14e |
| Fels unter den Terrassen | neu `map-runentore-rock/-lit/-dark/-deep` | #87917c #b0ad8c #5d7068 #425a5c |
| Nebelmeer | neu `map-runentore-sea/-cloud/-cloud-shade` | #c4dbd2 #f4efda #b9d3cb |
| Torlicht / umgestellt | neu `rune-gate` / `rune-gate-turned` | #3fe0d0 / #ffbf4d |

## Formen/SVG
- `runentore-scene.svg` (statisch, 3194 Formen, parseFigure verlustfrei, ca. 585 KB): Himmel, Orogas-Gesicht, ferne Inseln, Terrassen, Scheibe, Weg, Risse, Bauten, Dunst. Als Offscreen-Canvas zwischenspeichern.
- `figures/*.svg` (Ursprung 0,0 = Anker), Lage `runentore-positions.json`, Zeiten `runentore-motion.json`.
- Zeichenreihenfolge: Szene, schleier, wolke, Sprungbahnen (Band + Funken), Steine, Tore (hinten, film, wirbel, vorn), voegel, glitzer, Gegner, Türme, UI. Türme und Gegner immer über allen Effekten.
- Teile aus Windkreis R3 (Zypresse, Busch, Säule, Block, Zelt, Fels, Tuft) und Runenstein aus `assets/welten/alte-welt/orte/runenhain.svg`. Neu: Terrasse mit Felswand, Riss, Nebelinsel, schlafendes Riesengesicht, Runentor.

## Zustände (Tor [12,11])
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| lädt | Start und nach Ehrenrunde, 18 s (Vorschlag) | film-matt, Wirbel blass, ladung-0..8 füllt sich, Bahn türkis nach [15,2] |
| geladen | Ladung voll | film hell, ring-geladen pulsiert 1.0..1.07, ladung-8 |
| umgestellt | Antippen | Tor und [8,3] gold, Wirbel rückwärts, Goldbahn [12,11] nach [8,3], türkise Bahn auf 30 Prozent |
| Ehrenrunde | erste Figur der Gruppe im Tor | Goldbahn breiter (1.8) und dichter, Funken an beiden Toren, großer Stein leuchtet auf |
- Sprung: Figur auf .15 skalieren und ausblenden (0.35 s), 7 Funken, drüben umgekehrt (0.45 s).
- reduced motion: alles steht; Zustand bleibt durch Farbe, Ring, Steinchen und Bahn lesbar. Torpaare: 1 bzw. 2 Kristalle über dem hinteren Stein.
- Tippfläche Rahmen-px x 512..588, y 412..524 (bei 844x390 46x68 CSS-px). Sie ragt in Nachbarkacheln: Vorschlag, dort Turmbau/Turmwahl Vorrang geben, außer das Tor ist geladen und die Kachel leer (offen, developer und Mensch).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | MAPS: Wege, Hindernisse (hindernisse.json), Tor-Paare, Ladezeit (Zahlen: Mensch) |
| `src/game.js`, `src/path.js` | Sprung zwischen Wegstücken, Umstellen für die nächste Gruppe (neue Spiel-Logik: Mensch) |
| `src/painted-runentore.js`, `src/render-painted.js` | Szene cachen, Figuren nach motion.json animieren |
| `src/main.js` | Tippfläche Tor |

## Tests
- `tests/game.test.js`: Sprung Ende Stück 1 zu Start 2; umgestelltes Tor schickt genau eine Gruppe nach [8,3], danach wieder [15,2]; Antippen beim Laden wirkungslos.
- `tests/render.test.js`: vier Zustände zeichnen ohne NaN.

## Messbare Abnahme
- Hindernisse = hindernisse.json, Bauplätze 143, keine Hinderniskachel auf dem Weg.
- Screenshots bei 1280x800, 1920x1080, 2560x1440, 844x390 entsprechen vorschau-*.png.
- Alle Zustände wie mechanik.png; `npm test` grün, Konsole ohne Fehler.
- Zeichenzeit (gemessen, Headless-Chromium): Szene einmal 16 ms, Zwischenbild 9 ms ohne Grafikbeschleunigung, bewegte Teile 3,3 ms je Bild (1174 Formen).

## Albtraum-Delta
entfällt: kein Albtraum-Modus.
## Kartenkarte/Musik
Vorschaubild aus vorschau-1280.png, Name "Die Runentore".
