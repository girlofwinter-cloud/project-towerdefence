# Karte-Das-Echo: gespiegeltes Theater am Orakel (Akt III), jeder Turm schiesst schwaecher auch drueben
Fläche: https://claude.ai/artifact/EWvKUjHWMDd3GV2bMEqaHd (Artboards Main, Mechanik, TurmProbe). Backlog: B-<nr>. Stand: Entwurf, nicht eingebaut. Index: neu.
Idee: Links ist der Ruf, rechts sein Echo (dasselbe Theater, Jahrhunderte zu spät): Kacheln gespiegelt, Malerei rechts gealtert.

## Maße
- Raster 20x14, Kachel 40, Feld ab (50,50), Szene viewBox `-340 -10 1580 680` (Außenrand bis 2560x1440 enthalten). Spiegelachse x=450.
- Weg: `docs/design/export/echo/weg.json` unverändert (68 Wegkacheln). Eingang [9..10,-1] oben, Ziel Quelle [9..10,11..13] (x 410..490, y 490..610).
- Hindernisse: `hindernisse.json`, 72 Kacheln, 140 freie Bauplätze (jeder Turm wirkt doppelt, daher unter 150). Ersetzt alle `obstacles` aus weg.json ([18..19,0..1] und [19,6..7] bleiben als Ölbaum bzw. Tuchsäule).

| Hindernis (links; rechts Spalte 19-s) | Kacheln | Links | Rechts |
|---|---|---|---|
| Bühnentor | 6..8 x 0..1 | heil | Giebel gebrochen, Ranke |
| Riesenmaske | 5..7 x 3..5 | Lorbeer, Mohnschleife | Bruch, Efeu, Nest, Eule im Auge |
| Riesin Echo | 4..6 x 10..11 | ruft (Hand am Mund) | lauscht (Hand am Ohr) |
| Ölbaum mit Amphoren | 0..1 x 0..1 | 2 Amphoren | eine zerbrochen |
| Tuchsäule | 0 x 6..7 | Mohnrot | Himmelblau |
| Mohnwinkel | 0..1 x 13 | Säulentrommel | Lyra |
| Klangstein | 9..10 x 6..7 | Mechanik | |
| Ehrenplatz, fünfter Zuschauer (Finger an den Lippen) | 9..10 x 9..10 | Deko | |
| Quelle | 9..10 x 11..13 | Ziel | |

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
- neu: `map-echo-1..3` = #efe0b8 / #f8ecca / #dfca9a, Boden; `map-echo-path-earth/-mid/-edge/-groove` = #c2895a / #d6a271 / #7a4f30 / #9d6a42; `map-echo-meadow` = #c5b76c; `map-echo-stone` = #ddc396
- neu: `echo-ton` = #8fdcf2, `echo-saum` = #1f6f9a, Echo-Turm und Echo-Schuss
- Tupfen: dotKind Mohnblatt #d8432f, Kiesel #b8996c, Grasbüschel #a3a05c. Fels, Klippe, Vignette, Wasser-Ebene: entfällt. Bäume (Ölbaum, Zypresse) sind in der Szene.
- Kontrast Wegmitte #c2895a gegen Boden #efe0b8: ca. 2,2:1.

## Formen/SVG
- `echo-scene.svg`: alles Statische, parsebar mit `parseFigure` (nur path/ellipse, keine Verläufe). Größe 687 KB, ca. 4000 Elemente: einmal in ein Offscreen-Canvas zeichnen.
- `figures/*.svg` (eigener Ursprung): taube, taube-grau, taube-auf, taube-ab, tuch-rot, tuch-blau, ruf-ring, welle-ring, echo-sockel, schuss (nur Vorschau), echo-schuss, blatt, glanz, flirren, kreis, falter, eule-auge.
- `echo-positions.json` (Orte), `echo-motion.json` (alle Zeiten, Größen, Deckkraft), Generator `quelle/gen.mjs`.
- Echo-Turm (Canvas, Offscreen je Typ/Stufe, gecacht; Vorbild `quelle/probe.mjs`): Turmfigur; `source-atop` mit `echo-ton` Alpha 0.74; `destination-out` Streifen 1,4 px alle 5 px; 1,3 px Saum in `echo-saum`; darunter `echo-sockel` bei Fußpunkt (0,+12 zur Kachelmitte). Deckkraft 0.66..0.86.
- Zeichenfolge: Szene, Stimmung (Tuch, Tauben, Ringe, Glanz), Gegner und Türme (nach y), Schallwellen und Schüsse, Flugtauben und Blätter (nur kleine Teile).

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| bereit | keine Schüsse | Klangstein still; Masken und Riesin rufen alle 3,6 s, rechts 0,6 s später |
| Echo erscheint | Turm gebaut | Echo-Turm auf Spiegelkachel skaliert 1.4 nach 1 in 0,5 s; Kachel bleibt bebaubar |
| eigener Turm auf Spiegelkachel | Bau dort | echter Turm ersetzt die Echo-Darstellung dieser Kachel; das fremde Echo nur noch als Sockelring (Vorschlag, Logik entscheidet der Mensch) |
| lädt | Schuss | drei ruf-ring vom Turm zum Klangstein (0,1..0,85 s) |
| wirkt | Welle am Stein | welle-ring 0.5 nach 1.9 in 0,6 s |
| Nachklang | danach | Wellen zum Echo (0,95..1,65 s), Echo-Schuss = drei blaue Bögen (1,65..2,1 s) |
| Verkauf | Turm weg | Echo verweht (Deckkraft auf 0, welle-ring) |
| reduced motion | Systemeinstellung | alle Schleifen stehen, Echo und Sockel bleiben, Schallweg als gestrichelte Linie (Turm, Stein, Echo) |
- Unterscheidung nie nur über Farbe: Echo hat Streifen, Saum, gestrichelten Sockel; Echo-Schuss ist ein Bogen, kein Bolzen.
- Hover/Fokus/zu teuer/Stufe 1-3/eingefroren: wie im Spiel; Echo übernimmt Stufe und Pfad der Figur.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | Karte `echo` (Wege aus weg.json, obstacles aus hindernisse.json, Welle/Zahlen); Echo-Schadensfaktor als Platzhalter (Mensch) |
| `src/game.js` | Echo-Schuss vom Spiegelpunkt (19-s, z) mit schwächerem Schaden: neue Mechanik, entscheidet der Mensch |
| `src/scenes/echo-scene.js`, `src/painted-echo.js` | Szene und Bewegung (neu) |
| `src/render.js` | Einhängen, Echo-Figur |
Keine IDs/Klassen in index.html/style.css betroffen.

## Tests
- Bestehende bleiben unverändert (Kartenliste-Tests ggf. um die neue Karte ergänzt).
- Neu `tests/game.test.js`: Hindernisse und Weg gespiegelt; kein Hindernis auf Weg; Echo trifft vom Spiegelpunkt; Verkauf entfernt Echo. `tests/render.test.js`: Szene parsebar, kein NaN.

## Messbare Abnahme
- 140 freie Kacheln, 72 gesperrt, für jede gesperrte [s,z] auch [19-s,z].
- `#game` bei 1280x800 und 844x390 entspricht `vorschau-1280.png` bzw. `vorschau-844.png`.
- Turm auf (4,7): Echo auf (15,7) innerhalb eines Frames, Kachel (15,7) bleibt anklickbar.
- `npm test` grün, Konsole ohne Fehler.

## Albtraum-Delta
entfällt: kein Albtraum-Modus mehr (ersetzt durch Akt II).
