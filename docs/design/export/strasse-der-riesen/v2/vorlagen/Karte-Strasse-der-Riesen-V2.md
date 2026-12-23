# Karte-Strasse-der-Riesen (Akt III, Karte 2, Fassung 2 "Nach Brontars Gewitter"): Olivenwiese im Abendlicht nach dem Regen, gefallene Riesenstatue (Kopf-Herberge, zwei Füße, Blitz, Helm), helles Riesenpflaster
Fläche: https://claude.ai/artifact/U1gjHPsk6PqwPNpbjgZ2xk (Boards Main und Probe klickbar, A1920, A2560, Handy844, Szene). Brief `briefs/akt-3.md`. Stand: Entwurf Runde 1, agent/strasse-der-riesen-grau (`DRAFT_MAPS.giants`), Wahl gegen Fassung 1 offen.

## Maße
- Rahmen-px (Canvas 900x660, Feld ab (50,50), Kachel 40): Kachel (c,r) = x 50+40c, y 50+40r. Szene `viewBox="-340 -10 1580 680"`. Sichtbar: 1280x800 x -78…978; 1920x1080 und 2560x1440 x -137…1037; 844x390 x -264…1164.
- **Weg** unverändert (`waypoints`, `extraPaths`). Band 39,6 px (Rand), Belag 31,6 px, Eckradius 26; Eingänge laufen oben bis y -40 und links bis x -350, Ausgänge unten bis y 705 und rechts bis x 1250. Kreuzungen (7,6) und (13,6) mit geradem Füllstück. Keine Mittellinie, Platten einzeln (Zufallsraster).
- **Bestehende Hindernisse** (45 Kacheln, unverändert), neu gedeutet:
  | Kacheln | Zeichnung |
  |---|---|
  | (9..11, 3..5) | oberer Statuenfuß auf Mäandersockel, Schienbeinstumpf bis y 118 (ragt in (10..11, 2)), Leiter, Laterne |
  | (9..11, 7..9) | unterer Fuß, Stumpf nur bis y 334 (Weg in Zeile 6 bleibt frei), Pilgerschrein |
  | (0..2, 6..8) | Riesenkopf als Herberge: Auge = Fenster, Mund = Tür, Ofenrohr, Leiter; Locken ragen in den linken Rand (x -70) |
  | (8..11, 0..1) | gestürzte Säule mit Kapitell und Ranke |
  | (15..16, 7..8) | Bronzeschild als Regenbecken mit Spatzen |
  | (19, 8..11) | goldener Blitz Brontars (statt Schwert), ragt bis y 356 |
  | (8..9, 12) | Lager: zwei Zelte, Feuer |
- **Neue Hindernisse (16 Kacheln, in `DRAFT_MAPS.giants.obstacles` ergänzen):**
  | Objekt | Kacheln [x,y] |
  |---|---|
  | Olivenhain | [1,1] [2,1] [1,2] [2,2] |
  | Zypressen | [15,0] [16,0] [19,0] [19,1] |
  | Gefallene Riesenhand (Rastplatz) | [12,12] [13,12] [14,12] [12,13] [13,13] [14,13] |
  | Olivenbäume | [5,12] [6,12] |
- **Bauplätze**: 280 − 53 Weg − 61 Hindernisse = **166** (vorher 182).
- **Turm-Probe** (`render/probe-tuerme.png`, `turm-probe.png`): echte Türme aus `src/render-towers.js`, Stufe 1–3 gemischt, alle freien Nachbarkacheln aller Hindernisse. Kopf, Füße, Schild, Blitz, Hand bleiben erkennbar; Säule, Lager, Olivenhain und Zypressen werden im Extremfall großteils verdeckt (Säule links sichtbar, Lager an den Zeltspitzen).
- Rand (nur Optik): rechts Helm der Statue (x 900..1150, y 378..600), Riesenohr, Säulenstümpfe oben aus dem Bild; links Säulen, Riesentreppe, Trommeln, Ölkrüge; Oliven und Zypressen ringsum. Bei 1280 sichtbar: ein Teil des Helms, Ohr, Leiter/Haar am Kopf.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Boden | neu `riesen-wiese` / `-light` / `-ll` / `-dark` / `-deep` | #718140, #8a964a, #b3b35e, #58703e, #435b45 |
| Abendgold | neu `riesen-gold` / `-light` | #d9b04c, #f0d074 |
| Pflaster | neu `riesen-platte` / `-light` / `-dark` / `-bett` / `-kante` / `-rinne` | #edd29a, #f9e6b6, #dbba82, #c9a871, #856440, #4a3320 |
| Marmor | neu `riesen-marmor` / `-light` / `-mid` / `-dark` / `-linie` | #ead9b8, #fdf3dc, #c9ae88, #9d8578, #77606a |
| Bronze, Grünspan | neu `riesen-bronze` / `-light` / `-dark`; `riesen-patina` / `-dark` | #b9823a, #e6b860, #7c5428; #5fa08a, #3d7464 |
| Wasser | neu `riesen-wasser` / `-light` / `-dark`, `-himmel` | #6fb6c4, #c4ecec, #3c7f98, #ffd9a0 |
| Flora | neu `riesen-olive` / `-light` / `-dark`, `riesen-zypresse` / `-light` / `-dark` | #8fa36a, #b5c286, #5f7a52; #3f6444, #5f8552, #2a4a3a |
| Schatten, Wolke | neu `riesen-schatten`, `riesen-sturm` | #3d3a5c (0,2–0,3), #5a4a7a (0,17) |
| Helmkamm | neu `tent-red` (wie Karawanenrast) | #c0503c |
- **Kontrast gemessen** (Luminanz im Szenenbild, Weg d<13 px gegen Boden d 30–60 px): Mittel 1,82:1, Median 1,78:1. Platte zu `riesen-wiese` rechnerisch > 2,3:1.

## Formen/SVG
Ordner `docs/design/export/strasse-der-riesen/v2/`:
| Datei | Inhalt |
|---|---|
| `strasse-der-riesen-scene.svg` | gesamte Statik, 3416 Elemente, mit `parseFigure` geprüft, kein `<g>`, `url()`, `transform`, `<use>`, `NaN` |
| `figures/*.svg` (10), `strasse-der-riesen-positions.json` | bewegte Teile, Ursprung = Anker; [Figur, x, y, Klasse, Phase s, gespiegelt] in Malreihenfolge |
| `strasse-der-riesen-motion.json` | Skalierung je Klasse und alle Animationswerte |
| `quelle/` | `lib`, `weg`, `objekte`, `scene`, `figuren`, `compose`, `probe`, `flaeche` (.mjs) |
| `giants-v2.json`, `turm-probe.png`, `gegner-probe.png`, `render/` | neue Kacheln, Proben, Vorschauen 1280/1920/2560/844 |
- Malreihenfolge: Szene → Figuren → Wolkenschatten (Canvas, `wolken`) → Türme und Gegner.
- Herkunft Figuren: `feuer-flamme`, `wasserglanz` 1:1 Karawanenrast; `rauch` 1:1 Weltkarte; `gluehwuermchen` 1:1 Wiese-Albtraum; `gold-glanz` 1:1 Vulkan. Neu: `augenlicht`, `funke`, `wasserring`, `spatz`, `adler`. `lib.mjs` (S, smooth, blob) aus Karawanenrast; neu gezeichnet: Kopf, Füße, Säulentrommeln, Schild, Blitz, Helm, Hand, Ohr, Olive, Zypresse, Riesenpflaster.

## Zustände
- Normal (einziger Look; `noNightmare`). Albtraum: entfällt, Modus abgeschafft.
- Animationen: `flackern` Feuer, `glanz` Pfützen, `ring` Kreise im Schild, `auge` Glühen in Auge/Tür/Schrein, `rauch` Ofenrohr, `funke` Blitz, `blitzen` Bronzeglanz, `pick` Spatzen, `gluehen` Glühwürmchen, `kreisen` Adler (Brontars Vogel) mit Schatten 34/46 px (Schatten nur im Spiel, Fläche ohne), `wolken` Wolkenschatten.
- reduced motion: Grundstellung; `funke`, `ring`, `rauch`, `kreisen`, `wolken` aus; `auge` 0,6.
- Handy: `wolken` und `gluehen` weglassen (Performance).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/giants-scene.js` (neu), `tools/gen-riesen-scene.mjs` (neu) | Datenmodul nach Muster `tools/gen-karawane-scene.mjs` |
| `src/painted-giants.js` (neu), `src/render-painted.js` | wie `painted-caravan.js`: Szene einmal rastern, Figuren je Frame; neue Klassen `ring`, `auge`, `rauch`, `funke`, `blitzen`, `pick`, `gluehen`, `kreisen`, Wolken |
| `src/config.js` | 16 Hindernisse ergänzen, `obstacleReason` "Hier liegen die Trümmer der Riesen (Statue, Kopf, Säule, Schild, Blitz, Hand)" (Text: Schwert → Blitz), Palette |
| `docs/design/system/TOKENS.md`, `src/props.js` | Tokens und Props `olive`, `zypresse` nach Wahl |
IDs: Kartenkennung `giants` unverändert.

## Tests
- `tests/render.test.js`: Szene parst (≥ 3000 Elemente, kein `NaN`); Figurenpositionen in x -340…1240, y -10…670.
- `tests/decor.test.js`: keine Hindernis-Kachel auf Wegkacheln; 61 Hindernisse, 166 Bauplätze. Ändern bestehende Tests zu `giants` die Hinderniszahl, entscheidet der Mensch.
- Keine Balancing-Tests.

## Messbare Abnahme
- Screenshot `#game` bei 1280x800, 1920x1080, 2560x1440, 844x390 weicht von `render/szene-*.png` nur in Kantenglättung und Animation ab.
- Weg zu Boden (Mittel) ≥ 1,5:1; Gegner aus Akt III auf dem Weg lesbar (`render/probe-gegner.png`).
- Kein Abdunkeln am Rand, keine Vignette.
- 280 − Weg − Hindernisse = 166.
- `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.
