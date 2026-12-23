# Karte-Versunkene-Hallen (Akt III, Karte 3, Variante 1): Tempelterrasse in der türkisen Lagune, zwei Götterfiguren halten die kippbaren Schalen
Fläche: https://claude.ai/artifact/MAZq4eUGtCBsYnSfR8siEh (Boards Main, Desktop1280, Handy844, Probe, Raster, Referenz). Backlog: B-398. Stand: agent/hallen-weg@be30f4c. Runde 1, Freigabe durch den Menschen offen. Brief `docs/design/briefs/versunkene-hallen.md`. Nur normal (`noNightmare`). Pfade relativ zu `docs/design/export/versunkene-hallen/v1/`.

## Maße
- Rahmen-px: Canvas 900x660, Feld ab (50,50), Kachel 40. Szene `viewBox="-340 -10 1580 680"`. Sichtbar: 1280x800 x -78…978; 1920x1080 und 2560x1440 x -137…1037; 844x390 x -264…1164.
- Kachelplan `DRAFT_MAPS.hallen` unverändert: Wege, Schalen (9..11, 0..1) und (9..11, 12..13), Lagune, Treppe (18..19, 4..5 und 7..8). 57 Weg-, 40 Wasser-, 20 Hindernis-Kacheln, 163 Bauplätze (per `canBuild` gezählt). Keine neuen Hindernisse.
- Stege: Band 39 px (Kontur) / 29 px Stein, Eckradius 22, laufen links (x -352) und rechts (x 1252) aus dem Bild auf Dämmen. Keine Mittellinie. Oberer eigener Abschnitt (x 186…676, y<292): Goldrauten am Rand; unterer (y>328): Korallenscheiben.
- Zielringe (470,230) und (470,430) = Kacheln (10,4) und (10,9); flache Rinnen mit zwei Winkelpfeilen von der Schale dorthin (bebaubar, rein optisch).
- Spiegelbecken: Kacheln (6..11, 6..7), Spiegelbild-Anker (411,331), 236x78 px: heiler Giebel, sieben Säulen, sechs Throne.
- Rand: rechts Tempel mit drei Thronen (x 866…974, y 70…242) und Podest mit zwei Thronen plus leerem sechsten Sockel (x 860…976, y 420…480) = "oben stehen nur fünf".
- Figuren: obere von vorn (nur Mund und Kinn im Bild, Arme um die Schale), untere von hinten (Hinterkopf mit Korallenreif). Schalenrand-Mitte (470,78) und (470,556), Rand 116x46 px.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Holz (Boote, Leiter) | `wood-a`, `wood-b` | #a4672f, #7a4520 |
| Gold, obere Bahn | `gold` | #f2c14e |
- neu: `halls-sea` #38bcb8, `-deep` #27a0a6, `-deepest` #1a7f8e, `-light` #66d2c4, `-shallow` #a7ecd9, `halls-foam` #eafff2
- neu: `halls-ground` #b6c776, `-light` #cbd88c, `-glow` #dfe7a4, `-dark` #98ae60, `halls-tuft` #6f8f4a
- neu: `halls-marble` #eedfbd, `-light` #fdf6e3, `-dark` #cdb48a, `-line` #8a735a, `halls-stone` #d3c6ae, `-light` #efe6d0, `-dark` #a9997f
- neu: `halls-path` #f4e7c4, `-light` #fff6dc, `-dark` #d9c195, `-rim` #8a6c4c
- neu: `halls-coral` #d0603c (untere Bahn), `-light` #f08b62; `halls-water` #59cfc6; `halls-gem-off` #8a7a64
- `BOWL`-Farbe in `HALLS_BOWLS`: untere Schale #c9562f -> #d0603c.
- Kontrast gemessen (`quelle/pruef.mjs`): Weg zu Boden 1,50:1, Weg-Mitte 1,70:1, Wegrand 2,64:1, Kontur zu Boden 9,08:1.

## Formen/SVG
| Datei | Inhalt |
|---|---|
| `versunkene-hallen-scene.svg` | gesamte Statik (2008 Elemente, ~455 KB), `parseFigure`-geprüft, kein `<g>`/`transform`/`<use>`/`url()`, kein `NaN` |
| `figures/schale-{oben,unten}.svg`, `-vorn`, `-kipp` | Schale, Finger und Vorderrand, gekippte Schale. Ursprung = Randmitte |
| `figures/guss-{oben,unten}.svg` | Strahl Schale -> Zielkachel, Ursprung = Randmitte der Schale |
| `figures/schwall-krone.svg`, `schwall-spur.svg` | Welle auf dem Steg, Fahrtrichtung -x |
| `figures/spiegelbild.svg` | sechs Throne und Giebel |
| `figures/{kringel,glitzer,fisch,boot,fallstrang,tropfen,flamme,wimpel,vogel}.svg` | Bewegungsteile |
| `versunkene-hallen-positions.json` | [Figur, x, y, Klasse, Phase s, Maßstab] |
| `versunkene-hallen-motion.json` | alle Animationswerte, Schalen (Lage, Wasser, Füllsteine, Ring, Kippen), Spiegel-Bruch, Schwall, reduced motion |
| `quelle/` | Generator: `scene.mjs`, `riesen.mjs`, `teile.mjs`, `figuren.mjs`, `render.mjs`, `probe.mjs`, `flaeche.mjs`, `pruef.mjs` |
- Malreihenfolge: Szene -> Figuren (positions) -> Spiegelbild -> Schalen (Grundkörper, Wasser, vorn) -> Gegner und Türme (Schwall-Spur und Guss unter den Gegnern-Figuren wie heute `drawBowls`) -> **Füllsteine und Ring zuletzt, über den Türmen** (Türme in Reihe 2 verdecken sonst den Füllstand der oberen Schale).
- Index: Säule (ionisch) nach Inselbild Index 2l-3, Zypresse/Boot/Fels/Busch nach 2l-5, Laternen der Dämme neu. Neu: Götterfigur vorn und hinten, Götterschale (voll/füllt/kippt), Thron, Tempelfront mit fünf Thronen, Spiegelbild, Steg-Dämme, Lagunenboden mit versunkenen Resten, Wasserfall aus Schale, Riesenkapitell mit Leiter, Seerose.

## Zustände
- Voll (charge 1): Wasser bis zum Rand, 6 Steine an (oben Rauten Gold, unten Kreise Koralle), pulsierender Ring, Tropfen an der Lippe, 3 Glitzersterne. Hover: Ring Deckkraft 1, Zeiger pointer.
- Füllt sich: Wasser-Ellipse wächst (ry 4 -> 16,5), Steine einzeln (`floor(charge*6)`), kein Ring. Antippen: Meldung wie heute ("Die Schale füllt sich noch").
- Kippt: `-kipp` statt Schale, Guss wächst in 0,14 s zum Ziel, Krone läuft an `pour.front` den Steg zurück, Spur 120 px, nasser Steg verblasst in 2,5 s; Spiegelbild bricht 1,6 s in 12 Streifen mit 3 Ringen.
- Außerhalb der Welle: Füllstand bleibt stehen (Logik). Pause: Animationen der Schalen stehen.
- reduced motion: Ring und Tropfen ohne Puls, Spiegelbild ruhig, keine Fische/Vögel/Strom/Kringel-Bewegung; Guss als Standbild.
- Handy quer: gleiche Ebenen; Fische, Glitzer der Lagune und Vögel dürfen entfallen. Tippfläche Schale = 3x2 Kacheln (bei 844x390 ca. 71x47 CSS-px, >= 44).
- Information nie nur über Farbe: Rauten gegen Kreise (Steg-Rand, Zielring, Füllsteine) und Lage oben/unten.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `tools/gen-hallen-scene.mjs` (neu, Muster `gen-riesen-scene.mjs`) | erzeugt `src/scenes/halls-scene.js` aus Szene, Figuren, Positionen |
| `src/painted-halls.js` (neu) | Bewegung nach `motion.json`, Schalen und Schwall |
| `src/render.js` | `drawBowls`/`drawHallsGrey` durch gemalte Fassung ersetzen (grauer Rückfall beim Laden bleibt), Füllsteine/Ring nach den Türmen |
| `src/render-painted.js` | Szene `halls` wie `giants` |
| `src/config.js` | `theme.painted: { scene: 'halls', noCastle: true, noFlag: true }`, `HALLS_MOTION`, Farbe untere Schale |
- Kartenkennung `hallen`, `bowlAt`/`pourBowl` und Kachelplan bleiben.

## Tests
- Bestehende Tests zu Schalen (`bowlAt`, `pourBowl`, `bowlStep`) unverändert grün; grauer-Bau-Zähltests dürfen angepasst werden (Optik).
- Neu `tests/render.test.js`: Szene parst, >= 1500 Elemente, kein `NaN`; Füllsteine = `floor(charge*6)`; Füllsteine werden nach den Turmfiguren gezeichnet.
- Neu `tests/decor.test.js`: >= 150 Bauplätze (163).

## Messbare Abnahme
- `#game` bei 1280x800, 1920x1080, 2560x1440, 844x390 weicht von `vorschau/szene-*.png` höchstens in Kantenglättung und Animation ab (Schalen: oben voll, unten halb).
- Bei voller Schale ist der Ring sichtbar, auch wenn auf (9..11, 2) Türme stehen.
- Während `pour` liegt die Krone an `pour.front` (+-4 px).
- Kein Abdunkeln am Rand; `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.
