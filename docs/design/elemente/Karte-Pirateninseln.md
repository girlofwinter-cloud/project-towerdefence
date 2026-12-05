# Karte-Pirateninseln (B-289): gemalter Look der Karte Pirateninseln, Stil A "Comic, verspielt", als fertige Szene-SVG
Fläche: Claude Design, Fläche "Pirateninseln" → `Karte-Pirateninseln.dc.html` ("Kartenentwurf – Comic"), Tweaks `showGrid`, `showShot`, `gefahr`. Backlog: B-289 (Optik als Folge-Eintrag). Stand: agent/b289-piraten-weg@1a4c3cd.

**Neuer Weg (Mensch freigegeben):** Das Spiel zeichnet die Szene nicht nach, sondern liest die vom designer erzeugte SVG mit dem vorhandenen Parser `parseFigure` (`src/svg-figure.js`) und zeichnet sie einmal mit `drawElements` in ein Offscreen-Canvas. Bewegte Teile (Hai, Strudel, Wellen-Kringel) sind eigene kleine Figuren.

## Maße
- **Koordinaten: Rahmen-px** des Spiels: Canvas 900×660 (`VIEW_WIDTH`×`VIEW_HEIGHT`), Feld ab (50,50) (`FRAME_MARGIN`), Kachel 40. Kachel (c,r) = x 50+40c, y 50+40r.
- **Szene** `scene.svg`: viewBox `-190 -10 1280 680`. Sie reicht seitlich 190 px über den Canvas hinaus (nötig bei 2560x1440 und 1920x1080: 137 px; 1280x800: 78 px) und oben/unten 10 px. Inhalt: Meer, Lichtflecken, drei Inseln (Schaum, Flachwasser, Strand mit `ink`-Kontur, Gras, Grasflecken, Muscheln, Büschel), Weg mit roter Schatzspur, drei Seilbrücken, Strandpalmen, Hindernisse (1,8), (3,5), (3,8), (5,2) und (19,9), Wasser-Deko, im Feld-Wasser das Seeungeheuer mit Wasserlinie (Spalten 7–10, Zeilen 1–3), damit es bei hohen Fenstern nicht im Rand abgeschnitten wird, links unter dem Schiff das rundum runde Palmeninselchen (Rahmen-x ≈ −15–60, Zeilen 5–7, Rand und Wasserkacheln der Spalte 0, mit Abstand zur Westinsel), Außenrand (Schiff, Truhe auf X mit Münzen, Flagge, Kisten, Zelt, Kompass, Randpalmen, Büsche, Möwen, Ruderboot). Nicht darin: Wellenfahne (zeichnet das Spiel wie bisher auf `flagTiles` (0,1)), Hai, Strudel, Kringel.
- **Hai** `shark.svg`, Ursprung = Anker (381.2, 514), liegt in Kachel (8,11), ganz im Wasser, Breite ≈ 44 px.
- **Strudel** `whirl.svg`, Ursprung = Anker (590, 271.6), Kachel (13,5), ganz im Wasser, ≈ 40×32 px; Teile `eye0`, `eye1` drehen um (−6.8,−4.4) bzw. (6.8,−4.4) relativ zum Ursprung.
- **Kringel** `curl.svg` (Ursprung = Mitte, 22×9 px) an den 33 Stellen aus `curls.json` (`[x, y, Phase]`, Rahmen-px), alle auf freien Wasserflächen.
- Wegende: Weg läuft bis zur Truhe x 1340 Entwurf = Rahmen 882 (Kachel 20,8); bei 844x390 ganz sichtbar.
- **Strandpalmen** stehen nur auf Wasserkacheln mit Strandanteil, also nie auf Bauplätzen: (0,4) (3,0) (7,8) (3,13) (8,8) (12,13) (8,13) (17,0) (16,13) (13,8). Palmengruppen auf den Hinderniskacheln (1,8), (3,5), (3,8), (5,2) und (19,9). Keine Palme auf einer bebaubaren Kachel, keine Sonderregel beim Bauen.
- **Küste** (Optik vor Kachelform): große Bögen; jede Inselkachel zeigt ≥ 68 % Land, jede Wasserkachel (ohne Weg) ≤ 31 % Land, Hai- und Strudelkachel 0 %. Teil-Land-Kacheln:
  - Inselkacheln mit Wasseranteil: (1,2) 87 %, (1,11) 84 %, (2,12) 91 %, (5,1) 79 %, (5,11) 93 %, (5,12) 82 %, (6,10) 92 %, (9,6) 68 %, (9,11) 89 %, (10,6) 95 %, (11,6) 90 %, (12,6) 80 %, (14,5) 83 %, (14,10) 82 %, (15,1) 83 %, (15,12) 93 %, (17,13) 96 %
  - Wasserkacheln mit Strandanteil: (0,2) 6 %, (0,4) 14 %, (0,5) 12 %, (0,6) 10 %, (0,7) 15 %, (0,8) 18 %, (0,9) 17 %, (0,10) 8 %, (1,1) 9 %, (2,0) 9 %, (2,13) 7 %, (3,0) 14 %, (3,13) 14 %, (4,0) 7 %, (4,13) 12 %, (6,2) 9 %, (7,3) 10 %, (7,4) 10 %, (7,5) 11 %, (7,6) 10 %, (7,7) 12 %, (7,8) 14 %, (7,9) 14 %, (8,8) 13 %, (8,9) 14 %, (8,12) 11 %, (8,13) 12 %, (12,13) 18 %, (13,3) 6 %, (13,4) 4 %, (13,6) 11 %, (13,8) 31 %, (13,9) 18 %, (13,10) 12 %, (14,11) 5 %, (14,12) 5 %, (16,0) 6 %, (16,13) 14 %, (17,0) 14 %, (18,0) 9 %, (19,1) 11 %

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Meer oben → unten (Verlauf `pirate-sea`) | `map-pirate-sea-1` → `map-pirate-sea-2` | #6fdbe0 → #2aa5b8 |
| Flachwasser-Saum | `map-pirate-shallow` | #a8ece6 |
| Kringel, Schaum, Glanz | `water-glint` | #e8fbff |
| Strand | `water-sand`, Flecken `map-pirate-sand-light` | #e8d18a, #f3e3a6 |
| Gras, Flecken, Büschel | `map-meadow-2`, `map-meadow-1`, `map-meadow-3` | #6aa83f, #9bd25a, #3f7a35 |
| Konturen | `ink` | #2b1a10 |
| Weg | `path-edge`, `path-earth`, `path-mid`, `path-dot` | #8f5f34, #d5a566, #e8c185, #fff2c8 |
| Schatzspur, X, Flaggen | `flag-red` | #c4452f |
| Brücke, Holz | `wood-fig-a`, `wood-fig-b`, `wood-a`, `wood-b`, `wood-fig-c`, `map-pirate-plank-light` | #c88a4c, #8a5326, #a4672f, #7a4520, #a9703d, #e7b77a |
| Truhe, Münzen, Funkeln, Fenster | `gold`, `gold-light`, `gold-btn-a` | #f2c14e, #ffe27a, #ffd45a |
| Segel, Augen | `cream` | #fff3d2 |
| Strudel / Hai / Seeungeheuer / Kompass | `map-pirate-whirl` / `pirate-shark` / `pirate-monster` / `pirate-parchment` | #1d7f9a / #7d93a8 / #5fb06a / #f0dcae |
- neu: `map-pirate-sea-1` = #6fdbe0, `map-pirate-sea-2` = #2aa5b8, `map-pirate-shallow` = #a8ece6, `map-pirate-whirl` = #1d7f9a, `map-pirate-sand-light` = #f3e3a6, `map-pirate-plank-light` = #e7b77a
- neu: `pirate-shark` = #7d93a8, `pirate-monster` = #5fb06a, `pirate-parchment` = #f0dcae, `pirate-rock` = #9aa3a8, `pirate-rock-dark` = #6f787e, `pirate-crab` = #e0603a, `pirate-shell` = #f7c9c0, `pirate-star` = #ff9a5a, `pirate-bottle` = #9fd8c4, `pirate-flower` = #ffd36a
- Palette (Checkliste Neue Karte): Boden = Gras `map-meadow-1..3` auf Strand; Weg = `path-*` + Spur; Tupfen Blüten/Muscheln; Bäume = Palme; Fels `pirate-rock`; Klippe entfällt; keine Vignette; kein Licht; Wasser `map-pirate-*`.
- Kontrast (gemessen): `path-earth` zu `map-meadow-2` 1,3:1, zu `water-sand` 1,5:1 – getrennt durch `ink`-Kontur (37 px Weg, wie Wiese); Gras zu Strand 1,9:1 plus `ink`; `ink` zu `map-pirate-sea-1` 10,2:1.

## Formen/SVG
Fertige Dateien (vom designer erzeugt, wörtlich übernehmen):
| Datei (Scratchpad `piraten/export/`) | Inhalt | Größe |
|---|---|---|
| `scene.svg` | ganze Szene, 642 Elemente (`path`, `circle`, `ellipse`, `rect`), keine `g`, `use`, `transform`, Muster, Clip, Filter oder Text | 88 KB |
| `shark.svg` | Hai ruhig, 9 Elemente | 1 KB |
| `whirl.svg` | Strudel ruhig, Körper + `<g data-part="eye0|eye1">` | 1 KB |
| `curl.svg`, `curls.json` | Kringel-Form, 33 Stellen mit Phase 0–2 | < 1 KB |
| `figures.json` | Anker, Wippen, Drehdauer | < 1 KB |
- Ablage im Repo (Vorschlag): `src/scenes/pirates-scene.js` mit `export const PIRATES_SCENE = \`…\`` (Inhalt von scene.svg) sowie `PIRATES_SHARK`, `PIRATES_WHIRL`, `PIRATES_CURL`, `PIRATES_CURLS`. Reines Datenmodul, keine Logik.
- Einziger Verlauf: `fill="url(#pirate-sea)"` am ersten `rect`. In `GRADIENTS` (`src/svg-figure.js`) eine Zeile ergänzen: `'pirate-sea': { type: 'linear', x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, '#6fdbe0'], [1, '#2aa5b8']] }` (Kommentar: Token-Namen).
- Zeichnen: `const sc = parseFigure(PIRATES_SCENE).all;` einmal je Karte; beim Rastern des Hintergrunds (dort, wo heute `rasterizePainted` das Bild liefert) ein Canvas in Geräte-px anlegen, `ctx.scale(s)`, `ctx.translate(190 + ext, 10)` passend zum sichtbaren Ausschnitt, `drawElements(ctx, sc)`. Bild danach wie andere Karten per `drawImage`.
- Wiederverwendet: Parser und Zeichner `svg-figure.js`, Rasterung einmal je Größe wie `render-painted.js`, Wellenfahne, Wegschichtung/Farben der Wiese, Brückenidee der Wiese. Neu (keine Karte hat es): Meer, runde Inseln, Hai, Strudel, Piraten-Rand.

## Zustände
- **Hai ruhig**: wippt 3,2 px auf und ab, 2,6 s, Sinus. (Zustand "aktiv" mit Sprung kommt mit der Wirkung, eigener Eintrag; Form in der Zeichenfläche, Tweak `gefahr`.)
- **Strudel ruhig**: `eye0`/`eye1` drehen je 360° in 6 s um ihre Mitte; Körper steht.
- **Kringel**: schwingen waagrecht ±2 px (4 px Hub), 3,2 s, Phase 0 / −1,1 / −2,2 s je nach dritter Zahl.
- **reduced motion** (`prefers-reduced-motion`): Hai, Strudel und Kringel stehen still (Anfangslage).
- Albtraum und Endlos: entfällt (`noNightmare`, `noEndless`). Handy quer: gleiches Bild skaliert.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/pirates-scene.js` (neu) | Datenmodul mit den SVG-Strings und Kringel-Liste |
| `src/svg-figure.js` | `GRADIENTS['pirate-sea']` |
| `src/render-painted.js` bzw. `src/render.js` | für `pirates`: Hintergrund aus `PIRATES_SCENE` statt `buildPaintedSvg`; `drawIslandsGrey`/`drawHazardMarks` für diese Karte aus; Hai, Strudel, Kringel pro Frame über dem Bild |
| `src/config.js` | `MAPS.pirates.theme.painted` Kennzeichen Szene `pirates`; Animationswerte (Wippen, Drehen, Schwingen) als Stilwerte |
| `docs/design/system/TOKENS.md` | neue Tokens (Orchestrator) |

## Tests
- Bleiben grün: `tests/game.test.js` B-289 (Weg, Bauen nur auf Inseln, Hai/Strudel-Position).
- `tests/render.test.js` 'B-289 … graue Platzhalter …': Optik-Zähltest, darf auf "Szene statt Platzhalter" umgestellt werden (Regel 2, im PR begründen).
- Neu `tests/painted.test.js`: (a) `parseFigure(PIRATES_SCENE)` liefert 642 Elemente, keines mit unbekanntem Verlauf, keine NaN-Box; (b) Hai- und Strudelanker liegen in ihrer Kachel ((8,11), (13,5)); (c) jede Kringel-Stelle liegt im Wasser (Kachel nicht Insel, oder im Rand).

## Messbare Abnahme
- Screenshot `#game` 1280x800, 1920x1080, 2560x1440, 844x390 gleicht `export-render.png` des designers (Weg, Brücken, Hai, Strudel, Schiffsbug, Truhe sichtbar; kein leerer Streifen am Rand).
- Bauen auf (9,6), (12,6), (5,1) gelingt; auf (8,11), (13,5), (13,8) wird abgelehnt.
- Kein Abdunkeln am Rand; Frame-Zeit wie Bergwerk (Szene einmal gezeichnet, pro Frame 2 Figuren + 33 Kringel).
- `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.

## Selbstprüfung gegen Referenz
Kontur auf allen Kanten: ja. Wege laufen aus dem Bild (Schiff, Truhe): ja. Kein dunkler Rand: ja. Großes nur im Rand oder auf freien Wasserkacheln: ja. Rand rundum belebt: ja. Feldmitte luftig: ja. Effekte wiederverwendet: ja (siehe oben).
