# Karte-Das-Echo (Runde 2): gespiegeltes Halbrund des Orakels am hellen Mittag, jeder Turm schießt schwächer auch drüben
Fläche: https://claude.ai/artifact/EZUYkccwvkhavhgHSTHjFZ (Main, Handy844, Szene, Breit, Mechanik, TurmProbe, Referenz). Backlog: B-<nr>. Stand: Entwurf, nicht eingebaut. Index: neu (Zuschauerfigur wie Mondspiegel R2, Weg/Bäume/Zelte nach Handschrift).

## Maße
- Raster 20x14, Kachel 40, Feld ab (50,50), Szene viewBox `-340 -10 1580 680`. Spiegelachse x=450. Weg: `export/echo/weg.json` unverändert. Eingang oben [9..10], Ziel Quelle [9..10,11..13].
- Hindernisse: `hindernisse.json`, 72 Kacheln, 140 frei (72 direkt am Weg). Ersetzt alle `obstacles` aus weg.json.

| Bau (links; rechts Spalte 19-s) | Kacheln | Links heil | Rechts verfallen |
|---|---|---|---|
| Zuschauer am Rand | 1..2 x 0..1 | Figur | ohne Haupt, Ranke |
| Zuschauer am Eingang | 6..7 x 0..1 | Figur | Risse, Ranke |
| Eingangssäule | 8 x 0..1 | Säule mit Gold | Stumpf |
| Steinbank | 7..8 x 3 | Quader, Krug | gebrochen, Ranke |
| Schallgefäß (Echeion) | 4..5 x 3..4 | Bronze aufrecht | umgestürzt, Grünspan |
| Bühnenrest | 5..6 x 7..8 | Säulen, Gebälk, Tuch | Gebälk gestürzt |
| Säulentrommeln | 4 x 7..8 | Stapel | verrutscht |
| Ölbaum mit Krügen | 4..5 x 10..11 | | dürrer Ast, Scherben |
| Zypressen | 3 x 10..11 | gerade | schief, Ranke |
| Opferstein (Achse) | 9..10 x 3 | | rechte Hälfte mit Riss |
| Klangstein (Mechanik) | 9..10 x 6..7 | glatt | Ausbruch |
| Fünfter Zuschauer (Achse) | 9..10 x 9..10 | | rechte Hälfte mit Riss |
| Quelle (Ziel) | 9..10 x 11..13 | | |

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10, 3,2 px groß, 2..2,6 px klein |
| Stein | Handschrift | #f6e8cd / #c7ad88 / #a78a86 |
| Weg | Handschrift | #46261a, #64361f, #80452a, #985734, Kiesel #b57648 |
- neu: `map-echo-himmel` = #7cc3df/#97d3e2/#bce4e2, `map-echo-meer` = #5fbcc0, `map-echo-boden` = #d9c6ac, `map-echo-rang` = #f1ddb2..#d2b481, `map-echo-kante` = #fbeecb/#fffaea, `map-echo-schatten` = #7a4472 (0,25..0,35), `echo-ton` = #4fb8e0, `echo-saum` = #1f6f9a.
- Licht: Mittagssonne hoch links oben, warmer Schein oben links, violette Gegenseite; kurze Schatten nach rechts unten. Kein Randabdunkeln. Palmen/Tupfen/Vignette/Wasser-Ebene: entfällt.
- Kontrast Weg #80452a gegen Boden #e4ca96: ca. 4:1.

## Formen/SVG
- `echo-scene.svg`: alles Statische, 2825 Elemente (nur `path`, `ellipse`, keine Gruppen, `parseFigure`-tauglich). Einmal ins Offscreen-Canvas zeichnen.
- `figures/*.svg` (eigener Ursprung): ruf-ring, welle-ring, klangglimmen, siegel-glimmen, stern, glanz, pollen, flirren, kreis, wolke, falter, taube(-grau/-auf/-ab), tuch-rot, tuch-blau, blatt, schuss, echo-schuss, echo-sockel.
- Orte `echo-positions.json`, Zeiten/Größen `echo-motion.json`, Generator `quelle/`.
- Echo-Turm (Offscreen je Typ/Stufe cachen; Vorbild `quelle/probe.mjs`): Turmfigur, `source-atop` `echo-ton` Alpha 0.72, Streifen 1,4 px alle 5 px (`destination-out`), Saum 1,3 px `echo-saum`, darunter `echo-sockel` bei Fußpunkt +12; Deckkraft 0,82..0,97.
- Zeichenzeit (Chromium, lokal): Szene parsen 6 ms, erstes Bild 12 ms, je Bild 0,4 ms (1280) / 0,2 ms (844) mit 131 bewegten Formen.
- Reihenfolge: Szene, Stimmung, Gegner und Türme nach y, Schallwellen und Schüsse, Flugtauben und Blätter.

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| bereit | keine Schüsse | Klangstein glimmt, alle 8 s Ring; rechts blasser, 0,6 s später |
| Echo erscheint | Turm gebaut | Echo auf Spiegelkachel, Sockelring, 1.4 nach 1 in 0,5 s; Kachel bleibt bebaubar |
| echter Turm auf Spiegelkachel | Bau dort | echter Turm ersetzt die Echo-Darstellung (Vorschlag, Logik entscheidet der Mensch) |
| lädt | Schuss | drei ruf-ring zum Klangstein |
| wirkt (großer Moment) | Welle am Stein | zwei welle-ring 0.9 nach 5 in 0,9 s, fünf Siegel leuchten von innen nach außen |
| Nachklang | danach | Schall zum Echo, Echo-Schuss (Bögen) |
| Verkauf | Turm weg | Echo verweht |
| reduced motion | System | Schleifen stehen, Echo und Sockel bleiben, Schallweg gestrichelt |
Unterscheidung nie nur über Farbe: Streifen, Saum, gestrichelter Sockel, Bogen statt Bolzen. Hover, zu teuer, Stufe, eingefroren: wie im Spiel.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | Karte `echo` (Wege aus weg.json, obstacles aus hindernisse.json); Echo-Faktor und Wellen als Platzhalter (Mensch) |
| `src/game.js` | Schuss vom Spiegelpunkt (19-s, z) schwächer: neue Mechanik, entscheidet der Mensch |
| `src/scenes/echo-scene.js`, `src/painted-echo.js` | neu |
| `src/render.js` | einhängen, Echo-Figur |
Keine IDs/Klassen in index.html/style.css.

## Tests
- Bestehende bleiben unverändert (Kartenlisten ggf. ergänzen).
- Neu `tests/game.test.js`: Weg und Hindernisse gespiegelt, nichts auf dem Weg, 140 freie, Echo trifft vom Spiegelpunkt, Verkauf entfernt Echo. `tests/render.test.js`: Szene parsebar, kein NaN.

## Messbare Abnahme
- 140 freie Kacheln, 72 gesperrt, für jede gesperrte [s,z] auch [19-s,z].
- `#game` bei 1280x800 und 844x390 entspricht `vorschau-1280.png` bzw. `vorschau-844.png`.
- Turm auf (6,4): Echo auf (13,4) im selben Frame, Kachel (13,4) bleibt anklickbar.
- `npm test` grün, Konsole ohne Fehler.

## Albtraum-Delta
entfällt: kein Albtraum-Modus mehr.
