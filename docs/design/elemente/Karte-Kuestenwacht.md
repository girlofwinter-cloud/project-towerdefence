# Karte-Kuestenwacht (B-298 Teil B): gemalter Look der Küstenwacht, Burg-Festung im Abendrot, als fertige Szene-SVG
Fläche: Claude Design "Küstenwacht Burg-Festung im Abendrot" (`Karte-Kuestenwacht-A.dc.html`, `-A-1920`, `-A-844`; Tweak `showGrid`). Backlog: B-298 (Optik). Stand: agent/b298-kuestenwacht-weg. Nur Variante A (Mensch, 06.12.), nur normal (`noNightmare`).

Technik und Stil sind 1:1 die der Pirateninseln-Seeschlacht (`Main.dc.html`, Abendrot): Szene als eine SVG, `parseFigure` + `drawElements` in ein Offscreen-Canvas, bewegte Teile als kleine Figuren. Inselrezept, Wegrezept, Strichstärken und Animationsklassen sind übernommen, nur Inhalt und Thema sind Küstenwacht.

## Maße
- **Koordinaten: Rahmen-px** (Canvas 900x660, Feld ab (50,50), Kachel 40); Szene `viewBox="-190 -10 1280 680"` wie Pirateninseln (reicht seitlich 190 px über den Canvas: nötig bei 2560x1440 und 1920x1080). Sichtbar: 1280x800 x -78…978; 1920x1080 x -137…1037; 844x390 wie 1280 (Handy-Seitenstreifen links/rechts je 110 px).
- **Küste** (Optik vor Kachelform, Logik bleibt): Land beginnt an Spalte 4 / Zeile 4 und in der Vorstadt (Spalte 16 ab Zeile 0, Nordküste y ≈ 34 über dem Feld). Die gezeichnete Küste weicht höchstens 18 px (< halbe Kachel) von der Logikgrenze ab, Ecken sind gerundet (Radius 28 / 16). Gemessen mit `kuestenlinie.json` (Raster 8x8 je Kachel): jede Landkachel ≥ 75 % Land, jede Wasserkachel ≤ 28 % Land, **keine Kachel verletzt die Schwellen (Land ≥ 68 %, Wasser ≤ 31 %)**.
  - Landkacheln mit Wasseranteil: (16,2) 91 %, (16,3) 94 %, (4,4) 92 %, (5,4) 95 %, (6,4) 77 %, (7,4) 95 %, (11,4) 94 %, (13,4) 95 %, (14,4) 97 %, (15,4) 92 %, (4,5) 75 %, (4,9) 81 %, (4,10) 97 %, (4,12) 95 %
  - Wasserkacheln mit Landanteil: (15,0) 5 %, (15,1) 28 %, (4,3) 8 %, (5,3) 5 %, (7,3) 5 %, (8,3) 8 %, (9,3) 28 %, (10,3) 16 %, (12,3) 9 %, (13,3) 3 %, (14,3) 9 %, (15,3) 5 %, (3,6) 13 %, (3,7) 17 %, (3,10) 6 %, (3,11) 11 %, (3,13) 20 %
  - **Kachel-Änderungsvorschläge (Wasser <-> Land): keine nötig.** Optional (Mensch entscheidet): keine.
- **Wasserwege bleiben frei** (Bootsroute = Kachelmitten, Bandbreite 40): kleinster Abstand Insel/Figur zur Wegmitte 59 px (`riff`), 55 px (`leucht`); Deko-Boote ≥ 42 px.
- **Stege** (docks): Nord Steg x 533–567, y 176–254 (Kachel (12,4) plus 34 px ins Wasser, Planken quer, Seilrand, vier Pfosten, Wimpel am Landende), West Steg x 166–256, y 493–527 (Kachel (4,11) plus 44 px ins Wasser). Wege starten in der Stegmitte (550,222) bzw. (222,510).
- **Tore** (16,5) und (16,12): zwei kompakte Sandstein-Torhäuser (Rahmen-x 849–881, y 248–292 und 528–572; Torachse y 270 / 550), Material wie die Burg: Körper `#ead6bd`, Kontur `ink` 2.6, Lichtseite `coast-stone-a`, Schattenseite `coast-stone-c`, niedrige Zinnenzähne auf beiden Kanten. Torbogen West (Tiefe 15, Höhe 30) dunkel `#3a2a3a` mit Fallgitter (4 Querstäbe `#8a9298`, 3 Längsstäbe `#6f787e`), Ostmündung dunkel. Fackeln wie am Burgtor: je zwei Feuerschalen `brazier` (Skala 0.6) bei x 840, y Torachse -28 und +38, mit `flamme`/`flick`. Fahnenmast (870, y-22, Höhe 22) mit kleiner `wave`-Fahne (14 x 9); Wachen x 886, Laternen x 924. Weg läuft durch (Wegbreite 36.8). Zeichencode: `export/A/mauer-bauteile-quelle.mjs` (`gateBlock`).
- **Vorstadt** (Spalten 16–19, bebaubar): nur Hindernisse, je eine Kachel gefüllt (Fußpunkt = Kachelmitte + 15/16 px): (17,1) Haus mit Schornstein, (19,2) Schuppen, (16,3) drei Fässer, (18,7) Fachwerkhaus, (16,8) drei Kisten, (19,9) Steinhaus, (17,10) Brunnen, (16,13) Heukarren, (18,0) Wachzelt. Felsen am Küstenland (7,5) (15,10) (6,13): Felsgruppe (Fels 1.5 + Fels 0.8 + Busch + Büschel). Keine Deko auf freien Bauplätzen außer Büscheln (74), Blüten (22), Muscheln, Seesternen und drei kleinen Küstenfelsen am Strand außerhalb der Kachelmitte.
- **Inseln im Meer** (Rezept Pirateninseln: Flachwasser mit Schaumrand, Sand mit Kontur 3.6, Gras mit Kontur 2.4; Mitte / Radien): Wachturm-Insel (-52,412; 80x40, Rundturm 74 hoch mit Fahne, Feuerschale, Steg), Leuchtfeuer-Fels (634,158; 31x21, Turm mit Feuer), Felsnadeln (336,184; 50x14, drei Felsen, Möwen), Kiefern-Insel (150,186; 28x13), Riff (-108,338; 20x10), Klein (-112,190; 26x12), Süd (-78,612; 76x28, Kiefern und Zelt), Süd2 (136,606; 34x15), Top (410,6) und Top2 (-130,20). Lagune unten (458,684; 84x46, Sandrand, Wasser, Steg x 430–442). Keine Insel berührt die Wasserkacheln der Bootsroute.
- **Stadtmauer** (schlankes Sandstein-Band in Draufsicht, tritt zurück und fasst die Stadt nur ein; Rahmen-x 857–873, Schlagschatten bis 878): Stücke y 104–248, 292–528, 572–654 (Lücken = Torhäuser an Zeile 5 und 12). Aufbau: Körper `#e6cfb4` (= Burgmauer) 16 px breit, Kontur `ink` 2.6 (wie Häuser), Lichtseite `coast-stone-a`, Schattenseite `coast-stone-c` (Deckkraft .4), dezente Fugen alle 14 px (`coast-stone-line` .3), niedrige **Zinnen** 4.5 x 6, Teilung 11, auf beiden Kanten (Kontur 2). Keine Nischen, kein Ziegelmuster. **Nur zwei Ecktürme**, kaum breiter als die Mauer, gebaut wie der Burgturm (`roundTower` r 12, Höhe 46, `wall #dcc3a8`, Kegeldach `coast-terra`, Licht `#d98a5a`, k 1.7): Nord (865,108) mit kleiner Fahne, Süd (865,664). Keine Türme dazwischen; mit den zwei Torhäusern vier Bauwerke. **Anschlüsse ohne Lücke**: Mauerstücke stoßen exakt an die Torhäuser (Nord y 104–248 an Torhaus y 248; Mitte y 292–528 zwischen Torhäusern y 292 und 528; Süd y 572–654 unter Torhaus y 572) und laufen unter die Ecktürme (Turmfuß y 108 bzw. 664), Torhaus zeichnet über der Mauer (Sortierschlüssel Tor 300/580 > Mauer 290/570). Südmauer `wallH` x 872–1100 (beginnt am Südturm), y 668, Höhe 16 (statt 24, ohne Bögen); Nordmauer des Burghofs `wallH` x 938–1100, y 500 (Burg, unverändert). Zeichencode: `export/A/mauer-bauteile-quelle.mjs` (`wallV`).
- **Stadt rechter Rand** (x 856–1110, bei 1280 nur bis x 978 sichtbar, bei 1920 bis 1037): Straßennetz mit gleicher Schichtung wie der Feldweg (alle Straßen je Schicht gemeinsam: `ink` .18 Breite+8, `ink`, `path-edge`, `path-earth`, `path-mid`, Mittellinie gestrichelt nur auf der Hauptstraße), damit Kreuzungen sauber verschmelzen: Hauptstraße N–S x 906 (y 50–628) und Gasse x 1000 (y 150–270 und 550–628), Querstraßen y 150 und y 628 (x 906–1110), Plätze als Ellipsen in denselben Schichten: Marktplatz (1040,150), Platz (1052,270), Burgplatz (1010,528), Torplatz (906,54). Keine Straße endet abrupt, keine läuft durch Haus oder Mauer (Straßen enden an Bildrand x 1110 oder am nächsten Straßenstück). Gebäude: **sechs Turmtypen**, bewusst verschieden: Wachturm NW (schmal, Spitzdach), Torturm Quadrat mit Pyramidendach, Torturm Quadrat Flachdach mit Zinnen, Rundturm mit Schieferkegel (870,522), Glockenturm (1082,134, offener Glockenstuhl mit Zwiebelhaube), Pulverturm rund (868,668); dazu Eckturm quadratisch (870,612) und Burgturm rund (958,454, Terrakotta-Kegel). **Burg als Blickfang**: Bergfried quadratisch 50 x 104 (1060,452) mit vier Ecktürmchen `coast-terra`, Torhaus (1010,506) mit dunklem Torbogen und Fahne, Halle (1000,452) mit Schieferdach und Schornstein, Rundturm (958,454). Häuser (`house2`, `hall`): neun Grundformen in Größe, Dachform, Wandfarbe (`coast-plaster`, `coast-terra`, `coast-slate`) und Fensteranzahl unterschiedlich, kein Haus doppelt in gleicher Größe und Farbe; Schornsteinrauch `rise`. Nordkai (Steinband mit Pollern entlang der Küste, Galeone liegt davor).
- **Seeschlacht im Meer** (Elemente aus der Seeschlacht-Fläche, Abendrot; Rumpf-Figuren neu gezeichnet im selben Stil, alle abseits der Bootsrouten, Abstand zur Routenmitte >= 60 px): zwei **angreifende Fregatten** `fregatte` (ca. 104 px lang, Bug nach rechts zur Stadt, Rumpf dunkelviolett `#4a3a48` mit Streifen `#7a2630`, fünf Kanonenpforten, drei Masten mit Segeln, rote Flagge) bei (80,58) Skala 0.75 (oberer Meeresstreifen, Rahmen: Wellenfahne liegt laut `buildPaintedScene` bei Rahmen-x 1–62, y 171–250, die Fregatte hat >= 100 px Abstand; Spieloberfläche verdeckt bei 1280 die Segel, der Rumpf bleibt sichtbar) und (-14,548) Skala 0.85; je Fregatte `flash` (Mündungsfeuer an der Bugpforte, Rahmen (x+38*s, y+2*s)), zwei `puffa` (Pulverrauch = Seeschlacht-Rauch) und zwei Einschläge `kugel` + `fontaene` im freien Wasser: (176,64), (232,64) bzw. (214,600), (196,636). Zwei **brennende Wracks** `wrack` (ca. 88 px, geknickter Rumpf, Rippen, abgebrochener Mast, zerrissenes Segel) bei (620,90) Skala 0.85 Neigung -6 Grad und (450,176) Skala 1.0 Neigung 5 Grad (Rauch nur `drift`, keine Funken, damit nichts in die Bootsroute steigt), je vier `flamme` (`flick`) plus `glut`, fünf `ember`, zwei `rise`-Rauchsäulen und ein `drift`-Rauch; dazu vier treibende `planke` (`drift`) bei (490,160), (396,156), (600,118), (205,160), alle >= 42 px von den Routenlinien. Wellenring (`ink`-freier Schaumring `cream`) um jedes Wrack und jeden Einschlag.
- **Wellenfahne**: zeichnet das Spiel auf `flagTiles` (0,2) (0,3) (Rahmen x 50–90, y 130–210); die Szene lässt dort offenes Wasser mit Sonnenspur.
- Handy 844x390: gleiches Bild skaliert, Seitenstreifen wie Pirateninseln; Szene unverändert.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Konturen | `ink` | #2b1a10 |
| Weg (wie Pirateninseln) | `path-edge`, `path-earth`, `path-mid`, `path-dot` | #8f5f34, #d5a566, #e8c185, #fff2c8 |
| Holz, Stege, Boote | `wood-a`, `wood-b`, `wood-fig-a`, `wood-fig-b`, `map-pirate-plank-light` | #a4672f, #7a4520, #c88a4c, #8a5326, #e7b77a |
| Fahnen, Dächer | `flag-red`, `gold`, `gold-light`, `cream` | #c4452f, #f2c14e, #ffe27a, #fff3d2 |
| Fels | `pirate-rock`, `pirate-rock-dark` | #9aa3a8, #6f787e |
| Seestern, Muschel, Flasche | `pirate-star`, `pirate-shell`, `pirate-bottle` | #ff9a5a, #f7c9c0, #9fd8c4 |
- neu: `map-dusk-sea-1` = #f9a64e, `map-dusk-sea-2` = #e0683e (bei 55 %), `map-dusk-sea-3` = #b3353c, Meer oben -> unten (Verlauf `coast-sea`, Abendrot der Seeschlacht)
- neu: `map-dusk-sun` = #ffe08a (Sonnenschein, Deckkraft 0.5) und `map-dusk-sun-core` = #fff0c8 (Kern 0.6, Lichtflecken 0.16, Schaum, Glanz), `map-dusk-streak` = #ffe9a8 (Sonnenspur, 4 px Streifen)
- neu: `map-dusk-deep` = #c24a5a (Tiefenflecken 0.28), `map-dusk-mark` = #8e2530 (Wellenstriche 0.45)
- neu: `map-dusk-shallow` = #ffcf86 (Flachwasser und Wasserring), `map-dusk-sand` = #e9b067 (Strand), `map-dusk-sand-light` = #f6cd8a (Sandflecken)
- neu: `map-dusk-grass` = #7f9a3a, `map-dusk-grass-light` = #adbd52 (Flecken 0.45), `map-dusk-tuft` = #4b5c24 (Halme)
- neu: `coast-stone-a` = #f3dcc0 (Stein Licht), `coast-stone-b` = #d9b99a, `coast-stone-c` = #a78a86 (Schattenseite), `coast-stone-line` = #7a5f66 (Fugen), `coast-plaster` = #f6e3c0, `coast-terra` = #b8623a, `coast-slate` = #6a5a78 (violettes Dach), `coast-flame` = #ffb347 (Fackel/Feuerschale)
- Kontrast (gemessen): `ink` zu `map-dusk-sea-1` 8,4:1, zu `map-dusk-sea-2` 4,9:1, zu `map-dusk-sea-3` 2,8:1 (Meer unten dunkelrot, dort stehen nur helle Figuren/Inseln mit eigener Kontur); `ink` zu `map-dusk-grass` 5,2:1; `path-earth` zu `map-dusk-grass` 1,4:1, getrennt durch `ink`-Kontur 36.8 px (wie Pirateninseln); Gras zu Sandband durch `ink` 2.4.

## Formen/SVG
Fertige Dateien (vom designer erzeugt, wörtlich übernehmen; alle in Rahmen-px, mit `parseFigure` geprüft). Quelle im Scratchpad `export/A/`:
| Datei | Inhalt | Elemente |
|---|---|---|
| `kuestenwacht-scene.svg` | ganze statische Szene: Meer (`rect` mit `url(#coast-sea)` als erstes Element), Sonne, Sonnenspur, Lichtflecken, Küste (Schaumrand, Sand, Gras), Inseln, Lagune, Wege, Stege, Hindernisse, Feld-Gräser, Rand unten, Stadt mit Burg, Wachturm-Insel, Wasserstriche, statische Ringe | 1349 (`path`, `circle`, `ellipse`, `rect`, `polygon`), keine `g`, `use`, `transform`, `style`, Klassen, Filter oder Text |
| `figures/*.svg` (62 Dateien, 29 Figurenarten) | bewegte Teile, Ursprung (0,0) = Anker, viewBox -70 -70 140 140 | 1–17 je Figur |
| `positions.json` | 171 Instanzen: `figur`, `x`, `y`, `klasse`, optional `rot` (Grad), `spiegeln`, `skala`, `phase_s` | – |
| `animationen.json` | Periode, Bewegung, Pivot, Herkunft je Klasse | – |
| `kuestenlinie.json` | Küsten-Polygon für den Kachel-Test | 164 Punkte |
- Ablage im Repo (Vorschlag): `src/scenes/coast-scene.js` mit `export const COAST_SCENE = \`…\``, `COAST_FIGURES` (Name -> SVG), `COAST_POSITIONS`, `COAST_LINE`. Reines Datenmodul, keine Logik.
- Einziger Verlauf: `fill="url(#coast-sea)"` am ersten `rect`. In `GRADIENTS` (`src/svg-figure.js`): `'coast-sea': { type: 'linear', x1: 0, y1: 0, x2: 0, y2: 1, stops: [[0, '#f9a64e'], [0.55, '#e0683e'], [1, '#b3353c']] }` (Kommentar: Token-Namen `map-dusk-sea-*`).
- Tiefenreihenfolge in der Szene steht fest (Sprites sind schon nach Fußpunkt y sortiert). Die Figuren kommen pro Frame über die Szene (Reihenfolge der Liste); Boote, Galeone, Möwen zuletzt.
- Zeichnen wie `painted-pirates.js`: Szene einmal je Größe rastern (`drawElements`), pro Frame nur die Figuren aus `positions.json` (ca. 300 Elemente, weniger als Pirateninseln mit 33 Kringeln plus Figuren). Fahnen-Pivot: Tuch `fahne-n` hängt an (0,0), dreht/skaliert um die linke Kante.
- Wiederverwendet: Parser/Zeichner `svg-figure.js`, Rastern einmal je Größe, Wellenfahne, Wegschichtung der Pirateninseln, Brückenrezept (als Steg), Hai-Wippen, Kringel, Strudel (`FIG strudel`, Augen drehen), Rauch/Flamme/Funken der Seeschlacht-Fläche. Neu (Canvas-Aufwand siehe Animationen): Möwen, ziehender Schaum, Wellenringe, Glitzer, Delfin, Wanderer.

## Zustände
- **Normal** (einziger Look, Tag-/Albtraum-Look entfallen: `noNightmare`). Zeichenfläche zeigt 1280x800 (mit HUD), 1920x1080 (ohne HUD), 844x390 (Handy quer).
- **Animationen** (Klasse, Anzahl, Periode, Amplitude, Ursprung, Herkunft; Werte auch in `animationen.json`):
| Klasse | Figuren (Anzahl) | Periode | Bewegung | Ursprung/Pivot | Herkunft, Aufwand |
|---|---|---|---|---|---|
| `bob` | Segler, Ruderboote, Galeone, Bojen, 2 Fregatten, 2 Wracks (15) | 2.6 s | y 0 -> -3.2 px (Sinus) | Wasserlinie Mitte | wiederverwendet (Hai-Wippen) |
| `curl` | Kringel (26) | 3.2 s | x -2 -> +2 px, Phasen 0/-1.1/-2.2 s | Mitte | wiederverwendet |
| `wave` | Fahnen (7: 4 Tortürme/Burg, Wachturm, 2 Stege) | 1.2 s | Maßstab (1,1) <-> (0.9,1.08) | linke Kante, Mitte | wiederverwendet (Wellenfahne) |
| `spin` | Strudel-Augen (2) | 6 s | 360 Grad | Auge Mitte | wiederverwendet (Strudel) |
| `rise` | Schornsteinrauch (9) und Rauchsäulen der Wracks (4) | 6 s | linear (0,0) -> (40,-60), Maßstab .6 -> 1.5, Deckkraft 0 -> .9 -> 0 | Mitte | Seeschlacht-Fläche, S |
| `drift` | Rauchwolke Leuchtfeuer (1), Wrackrauch (2), Fässer und Planken treiben (6) | 9 s | hin und zurück (18,-6) px | – | Seeschlacht-Fläche, S |
| `flick` | Flammen und Glut (Leuchtfeuer, Feuerschale, Torfackeln, Wracks: 17) | 0.5 s | Maßstab (1,1) <-> (0.88,1.14) | Fuß Mitte | Seeschlacht-Fläche, S |
| `ember` | Funken (3 am Leuchtfeuer, 10 an Wracks) | 2.4 s | (0,0) -> (12,-40), Deckkraft 0 -> 1 -> 0 | Mitte | Seeschlacht-Fläche, S |
| `flash` | Mündungsfeuer (2) | 3.6 s | Stufen: 0-12 % sichtbar, Maßstab 1 -> 1.25 | Mitte | Seeschlacht-Fläche 1:1, S |
| `puffa` | Pulverrauch (4) | 3.6 s | (0,0) -> (14,10) px, Maßstab .4 -> 1.4, Deckkraft 0 -> .95 -> 0 | Mitte | Seeschlacht-Fläche 1:1, S |
| `ball` + `splash` | Kugel fällt (-80 -> 0 px) und Wasserfontäne (4 Einschläge) | 3.6 s | Kugel 12 % des Zyklus, Fontäne Maßstab .2 -> 1.05 -> 1 -> (1,.6), Pivot 50 % 85 % | Fußpunkt | Seeschlacht-Fläche 1:1, S |
| `ring` | Wellenring (3) um Felsen | 3.6 s | Maßstab .55 -> 1.5, Deckkraft .9 -> 0 | Mitte | neu, S |
| `schaum` | ziehender Schaum an der Küste (19) | 3.2 s | x 0 -> 4 px entlang der Küste, Deckkraft .3 -> 1; `rot` aus positions.json | Mitte | neu, S |
| `glitzer` | Sonnenspur (22) | 3 s | Deckkraft .1 -> 1 -> .1 | Mitte | neu, S |
| `gull` | Möwen (4) | 9 s | (-40,6) -> (0,-8) -> (40,6), Schleife | Mitte | neu, S |
| `leap` | Delfin (1) | 6 s | Sprung wie `animationen.json` | Mitte | neu, M |
| `walk` | Bewohner (3) | 12 s | y 0 -> 46 px hin und her | Fuß | neu, S |
- **reduced motion**: alle Figuren in Anfangslage, `rise` Deckkraft .6 stehend, `ember`, `leap`, `flash`, `puffa`, `ball`, `splash` unsichtbar.
- Lesbarkeit: Wegband bleibt durch `ink`-Kontur 36.8 px getrennt; Türme/Gegner/HUD bleiben auf dem Gras erkennbar (Gras `map-dusk-grass` ist ruhig, keine Vignette, kein Abdunkeln am Rand); fertiges Licht nur als Sonne/Spur auf dem Wasser, kein Flächenlicht über Inhalt.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/coast-scene.js` (neu) | Datenmodul (Szene, Figuren, Positionen, Küstenlinie) |
| `src/svg-figure.js` | `GRADIENTS['coast-sea']` |
| `src/painted-pirates.js` (Muster) bzw. `src/render-painted.js` / `src/render.js` | für `coast`: Hintergrund aus `COAST_SCENE` statt Grau; graue Platzhalter (`COAST_GREY`, Stege/Tore-Markierung) aus; Figuren pro Frame |
| `src/config.js` | `MAPS.coast.theme.painted` Kennzeichen Szene `coast`; Animationswerte als Stilwerte (`COAST_MOTION`) |
| `docs/design/system/TOKENS.md` | neue Tokens (Orchestrator) |
IDs/Klassen: keine neuen im DOM. Spiel-Logik und Zahlen unverändert.

## Tests
- Bleiben grün: `tests/game.test.js` (Weg, Stege, Tore, Hindernisse, Küstenwacht-Logik), e2e Küstenwacht (falls vorhanden).
- `tests/render.test.js`: Optik-Zähltest "graue Platzhalter" der Küstenwacht darf auf "Szene statt Platzhalter" umgestellt werden (Regel 2, im PR begründen).
- Neu `tests/painted.test.js` (Küstenwacht): (a) `parseFigure(COAST_SCENE)` liefert 1521 Elemente, nur der Verlauf `coast-sea`, keine NaN-Box; (b) Kachel-Test mit `COAST_LINE` (8x8 Raster je Kachel): Landkacheln (Spalte 4–15 ab Zeile 4, Spalten 16–19) ≥ 68 % Land, Wasserkacheln ≤ 31 %; (c) keine Figur aus `COAST_POSITIONS` der Klassen `bob`, `drift`, `leap` liegt näher als 42 px an einer Wasserweg-Mittellinie; (d) jeder Eintrag aus `COAST_POSITIONS` verweist auf eine vorhandene Figur und liegt in der viewBox; (e) alle 36 Figuren parsen ohne NaN.
- Schriften/Kurvennamen: entfällt (die Karte hat keine Schriftzüge am Weg).

## Messbare Abnahme
- Screenshot `#game` bei 1280x800, 1920x1080, 2560x1440 und 844x390 gleicht der Zeichenfläche (Küste, Stege, Tore, Wachturm-Insel, Leuchtfeuer, Burg im Rand, Wege laufen aus dem Bild in die Stadtstraßen; kein leerer Streifen am Rand).
- Bauen auf Landkacheln mit Wasseranteil (4,4), (6,4), (4,5) gelingt wie bisher, auf (9,3) (Wasser, 28 % Land) wird abgelehnt: Logik unverändert.
- Kein Abdunkeln am Rand; Frame-Zeit nicht schlechter als Pirateninseln (Szene einmal gezeichnet, pro Frame ca. 300 Figurenelemente).
- Wasserwege frei: kein Deko-Teil innerhalb 38 px der Bootsroute-Mittellinie.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.

## Selbstprüfung gegen Referenz (Pirateninseln + `STILREGELN.md`)
Kontur auf allen Kanten: ja. Wege laufen aus dem Bild (in die Stadt): ja. Kein dunkler Rand, keine Vignette: ja. Großes nur im Rand oder auf freien Wasserflächen (Wachturm-Insel, Burg, Galeone): ja. Rand rundum belebt (oben Inseln/Boote/Hafen, links Wachturm-Insel, unten Kiefern/Lagune, rechts Stadt): ja. Feldmitte luftig: ja. Effekte wiederverwendet: ja (Wippen, Kringel, Fahnen, Strudel, Rauch, Flamme), Neues begründet (Schaum, Ringe, Glitzer, Möwen, Delfin, Wanderer). Küste organisch mit Sandband und gestricheltem Schaumrand, höchstens halbe Kachel Abweichung: ja. Ein Bildsatz, Normal (kein Albtraum): ja.

- Seeschlacht und Stadt: Tests `parseFigure` für alle 29 Figurenarten (keine NaN, nur erlaubte Elemente); Positionstest: kein Wrack/keine Fregatte/Einschlagstelle innerhalb 38 px der Bootsrouten-Mittellinie (Routen R1 y 82-138 bis x 578 und Spalte 12 bis y 218, R2 x <= 138 ab y 242 bis 498 und y 482-538 ab x 82); Straßentest: alle Straßen-Endpunkte liegen am Bildrand, auf einem Platz oder auf einem anderen Straßenstück.

## Gegnerboote (Ergänzung, Normal; Albtraum später)
Fläche: `Karte-Kuestenwacht-Gegnerboote.dc.html` (Boote waagerecht/senkrecht, normal/groß, 1x und 3x, grauer Punkt = Beispielgegner). Dateien: `export/A/figures/boot-h.svg`, `boot-v.svg`, `boot-gross-h.svg`, `boot-gross-v.svg`, `kielwasser-h.svg`, `kielwasser-v.svg`, `kielwasser-gross-h.svg`, `kielwasser-gross-v.svg`, Hinweise `export/A/gegnerboote-positionen.json`. Quelle des Zeichencodes: `gen2/boats.mjs` (Scratchpad).
- **Ursprung (0,0) = Fußpunkt des Gegners** (`e.x`, `e.y`) mittig auf dem Deck; der Entwickler setzt Boot und Kielwasser auf `e.x`, `e.y`. Bug nach +x (waagerecht, Fahrt nach links: `scale(-1 1)` um den Ursprung) bzw. nach +y (senkrecht, nur Fahrt nach unten).
- **Maße** (Rahmen-px, gemessen mit `getBBox`): `boot-h` x -20..27, y -9..10 (Rumpf 42 lang); `boot-v` x -11..11, y -24..24; `boot-gross-h` x -32..41, y -22..14 (Rumpf 71 lang, Fahnenmast hinten); `boot-gross-v` x -16..16, y -36..36 (Mast links). Kielwasser: `-h` x -64..30, y 0..13; `-v` y -62..28; `-gross-h` x -93..44; `-gross-v` y -90..40 (Bugwelle an der Spitze, zwei Spurstriche hinter dem Boot, gestrichelter Wellenring).
- **Welche Route nimmt was:** R1 waagerecht (y 82–138, x <= 578) und R2 waagerecht (y 482–538, x 82–166): `*-h`; R1 senkrecht (Spalte 12, x 522–578, nach unten bis Steg y 218) und R2 senkrecht (x <= 138 von oben, Spalte x 82–138): `*-v`. Normal für normale Gegner, `gross` für Bosse und große Gegner.
- **Tokens:** Rumpf `#4a3a48` (= Fregatte), Streifen `#7a2630`, Reling `wood-fig-a`/`wood-fig-b`-Töne (`#c88a4c`, `#8a5326`), Deck `wood-b` `#7a4520`, Bugzier `gold`, Fahne `flag-red`, Schaum `map-dusk-sun-core` `#fff0c8`, Kontur `ink` 2.4 (groß 3).
- **Animation (nur vorhandene Klassen):** Boot `bob` (2.6 s, y 0 -> -3.2 px, Phase je Gegner `(id * 0.7) mod 2.6` negativ), Kielwasser `schaum` (3.2 s, 0 -> 4 px, bei senkrecht in y). Herkunft: Fregatte/Wrack-Rumpfstil der Küstenwacht-Fläche, `bob`/`schaum`/`ring` ebenfalls von dort (aus der Seeschlacht-Fläche übernommen); neu gezeichnet nur die kleinen Rümpfe und das Kielwasser.
- **Tiefenreihenfolge:** Kielwasser (e.y - 1), Boot (e.y - 0.5), Gegner (e.y), danach Einschläge/Ringe. Der Gegner steht auf dem Deck, sein Fuß überdeckt die Reling nicht (kein Vordergrund-Teil nötig).
- **Steg (einfachste Lösung, keine Logik):** Der Gegner geht an Land, das Boot verschwindet mit ihm. Optional (nur Optik): Boot bleibt 1.0 s am Stegende (ohne Gegner, Kielwasser aus) und blendet aus; Positionsliste im Renderer, nicht in `game.js`.
- **Schadens-Rückmeldung:** Kanonentreffer im Wasser mit vorhandenen `kugel` + `fontaene` (3.6 s) an `(e.x, e.y + 8)` und `ring`; keine neue Figur.
- **Betroffene Dateien:** `src/render*.js` (Boot unter Wassergegner zeichnen), Datenmodul `src/scenes/coast-scene.js` (Figuren), `src/config.js` (Stilwerte Boot).
- **Tests:** `parseFigure` für alle acht Boots-/Kielwasserfiguren ohne NaN-Box; Ursprung am Fußpunkt (Test: Deck-Mittelpunkt der Figur liegt bei (0,0), Boot-Box enthält den Punkt (0,0)); Boot zeichnet nur im Wasserkachel-Zustand der Route.
- **Messbare Abnahme:** Boot liegt bei 1x unter dem Gegnersprite (Gegnerfuß innerhalb der Boot-Box), Fahrtrichtung rechts/unten zeigt Bug in Fahrtrichtung, Boot verdeckt nicht die Bootsroute-Lesbarkeit (Breite <= 36 px unter dem Gegner).

- **Export-Prüfung (Node)**: keine negativen oder NaN-Werte bei `width`, `height`, `r`, `rx`, `ry` in `kuestenwacht-scene.svg` und den Figuren (Torplatz-Ellipse mit ry -0.2 entfällt, die Zeichenhelfer lassen Elemente mit Maß <= 0.05 weg); alle Instanzen in `positions.json` liegen in der viewBox (Schaum-Striche außerhalb entfernt, 162 Instanzen); Test: `parseFigure` plus Regex-Prüfung auf `-` in Maßattributen und `NaN`.
