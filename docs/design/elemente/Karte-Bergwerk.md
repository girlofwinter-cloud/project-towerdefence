# Karte-Bergwerk (B-282): gemalter Look der Karte Bergwerk, Variante 2 "Canyon (vorher)" mit Berg, Zwergengesicht-Toren und Zwergensiedlung im Rand
Fläche: Claude Design, Fläche "Bergwerk – Kartenentwurf" → `Variante2.dc.html`, Tweak `palette` = "Canyon (vorher)" (Quelle der Formen: Generator `gen.mjs` des designers, Werte unten vollständig übernommen). Backlog: B-282. Stand: agent/b282-bergwerk@24dc19c.

Koordinaten: **Rahmen-px** = Bild 900×660 mit Rand `FRAME_MARGIN` 50 px je Seite; **Spiel-px** = Rahmen-px − 50; Kachel (c,r) = Spiel-px / 40 (TILE 40). Kachelmitte (c,r) = Rahmen (70+40c, 70+40r). Alles Große liegt im Rand (x<50, x>850, y<50, y>610) oder auf Bergkacheln.

## Maße

### Weg (unverändert, nur Optik)
- Sichtbare Stücke wie im grauen Bau (`visiblePieces`): A1 (9,-1)→(9,3)→(4,3)→(4,7)→(9,7); A2 (16,7)→(16,11)→(20,11); B2 (4,10)→(4,12)→(-1,12). Ein-/Ausgänge laufen gerade bis an den Bildrand.
- **Gleisweg** (statt gestrichelter Mitte), Breiten in Rahmen-px bei Kachel 40, je Stück als Polyline, `lineJoin round`:
  1. groove 45 px, Deckkraft 0.55; 2. Kontur `ink` 37 px; 3. edge 32 px; 4. earth 27 px; 5. mid 13 px, Deckkraft 0.8.
  6. Schwellen: alle 11 px quer, Länge 22 px, Strich 4.2 (Holz dunkel) darüber 2.2 (Holz hell), `lineCap round`.
  7. Schienen: zwei Parallelen im Abstand ±6 px zur Mittellinie, Ecken auf Gehrung (Versatzpunkt = Punkt + 6·(n1+n2)), Strich 2.8 Schiene, darüber 1.0 Schienenglanz Deckkraft 0.8.
  8. Schotter: je Segment Länge/9 Punkte, r 0.8–2.1, Querversatz 9–12 px (nicht zwischen den Schienen), 3 Schotterfarben zufällig.
  9. Grasbüschel an den Kanten: je 26 px einer, Versatz ±17.5 px, Größe 0.8 (vorhandene Büschel-Form aus `render-painted.js` wiederverwenden).

### Berg (nicht bebaubar)
- Hindernis-Kacheln für die Logik (57, ersetzen `obstacles` (8,8)/(11,8); Berg deckt jede zu ≥ 50 %, Weg-/Torkacheln ausgenommen):
  `[[12,5],[13,5],[9,6],[10,6],[11,6],[12,6],[13,6],[14,6],[15,6],[16,6],[10,7],[11,7],[12,7],[13,7],[14,7],[15,7],[4,8],[5,8],[6,8],[7,8],[8,8],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[15,8],[4,9],[5,9],[6,9],[7,9],[8,9],[9,9],[10,9],[11,9],[12,9],[13,9],[14,9],[5,10],[6,10],[7,10],[8,10],[9,10],[10,10],[5,11],[6,11],[7,11],[8,11],[9,11],[10,11],[5,12],[6,12],[7,12],[8,12],[9,12],[10,12]]`
  `obstacleReason`: 'Hier steht der Berg'. Stollenkacheln, die jetzt im Berg liegen, sind damit ebenfalls gesperrt (Absicht: Stollen läuft im Berg).
- Bergfuß: geschlossene Catmull-Rom-Kurve durch 35 Punkte (Rahmen-px, im Uhrzeigersinn), Bezier-Form unten unter Formen/SVG:
  `[[408,318],[430,298],[480,284],[560,278],[640,282],[700,292],[738,318],[742,348],[733,358],[688,362],[684,400],[676,420],[640,430],[590,426],[540,432],[500,442],[490,470],[502,520],[484,560],[440,580],[380,586],[320,582],[272,568],[256,540],[254,490],[258,454],[206,448],[200,420],[214,392],[222,382],[290,376],[360,378],[404,374],[414,372],[414,326]]`
  Freihalten (geprüft): Weg A1 unten y ≤ 369 bei x < 410; Weg B2 x ≤ 249; Weg A2 x ≥ 691; Tore liegen obenauf.
- Gipfel (17): `[Spitze x, Spitze y, Fuß links x, Fuß rechts x, Fuß y]`, gezeichnet aufsteigend nach Fuß y (hinten zuerst):
  `[[560,222,488,640,360],[470,262,414,530,345],[655,250,595,720,340],[520,292,460,590,380],[612,298,552,680,392],[490,332,440,560,422],[580,340,520,650,428],[650,350,610,684,418],[232,404,204,262,452],[300,392,256,360,470],[360,384,300,420,482],[440,384,396,500,472],[480,352,450,540,445],[290,452,258,350,548],[350,432,292,420,572],[420,440,360,482,578],[468,470,420,502,550]]`
  Flanken mit je 3 Zwischenpunkten bei t = 1/4, 2/4, 3/4; fester Versatz `j_k = sin(i·7.3 + k·2.1)` (i = Gipfel-Index, k = 0..5): links (+3·j[k−1], +2·j[k+2]), rechts (+3·j[k], +2·j[k+1]). Fertige Polygone: siehe `PEAK_POLYS` unten.
- Hauptgipfel (12,5) mit Gipfelbanner: Stange (560,196)–(560,224), Wimpel `M561 197 L580 201 L573 206 L580 211 L561 211 Z`.
- Erzadern auf Gipfel-Index 0, 2, 4, 6, 10, 11, 14, 15: Start (ax − (ax−bl)·0.15, ay + (by−ay)·0.3), Zickzack `l-5 8 l4 5 l-6 9 l3 6`, Strich 2.2, Punkt r 1.8 bei (x0−4, y0+19). Kein Glow.
- Kristalle am Berg (Rahmen-px, Maßstab): (600,404,0.8) (330,540,0.8) (520,372,0.6) (430,520,0.7) (270,470,0.5) (660,380,0.55). Erzrutsche (Holz): `M500 404 L520 440 L540 432`, Strich 6 `ink` + 3.5 Holz hell.
- Geröll am Fuß: 60 Ellipsen rx 2.5–5, ry 2–3.2 entlang des Fußes (0–6 px nach innen), nicht näher als 22 px an der Wegmitte.
- Schlagschatten des Bergs: Fuß-Form um (+6, +8) versetzt, `ink` Deckkraft 0.22 (weich, wie Bodenschatten anderer Objekte).

### Stollentore (Zwergengesichter, je 1 Kachel, ±3 px Überstand)
- Ausgang (16,7) und (4,10): Gesicht frontal, Öffnung nach unten (Süden), Anker Kachelmitte. Form `GATE_S`.
- Eingang (9,7): Zwergenkopf im Profil, blickt nach Westen, Mund = Stollen, Anker Kachelmitte (430,350). Form `GATE_W`.

### Wellenanzeige: Bronzegong im oberen Rand
- Box Rahmen-px x 362–414, y 2–48 (über Spalte 8, links neben dem Bergtor), Gongscheibe Mitte (388,28) r 17, Zahl in `cream` mit `ink`-Umriss 3 px, 19 px fett. Pfosten x 366 und 410 (y 4–46), Querbalken y 6 (x 362–414).
- `flagTiles: []` – die Kacheln (10,0)(11,0)(10,1) werden wieder bebaubar. Klick auf die Gong-Box startet die Welle wie heute die Fahne (Box im Rand wie `flagBoxes`).
- Bei 1280x800 liegt der obere Rand weitgehend unter der Spielleiste; sichtbar bleibt die Lücke etwa Spalte 8–9 (Ressourcenleiste endet bei Spalte ≈ 8.1, Kartenwahl beginnt bei ≈ 9.1, gemessen im grauen Bau). Der Gong sitzt genau in dieser Lücke.

### Bergtor (Eingang oben, Rand)
- Felswand über den ganzen oberen Rand y 0–44 (Wellenlinie, Kontur 2.6), Portal Mitte x 430: Pfeiler x 396–464, y −2–48, Öffnung x 411–449, Runen im Sturz. Laterne nur rechts (468,34); links entfällt (Gong).
- Hornbläser-Zwerg (498,44) mit Hörnerhelm, sanftes Wippen.

### Rand: Zwergensiedlung (alles Rahmen-px)
- **Canyonwände** links und rechts: Wand vom Bildrand bis Innenkante x 30–50 (links) bzw. 850–870 (rechts), Knick alle 30–55 px, Kontur `ink` 2.6, 18 Schichtlinien je Seite (2–4 px, Fels hell/dunkel, Deckkraft 0.8).
- **Felswohnungen** in den Wänden: links y 92, 156, 220, 300, 372 bei x 18/26 im Wechsel; rechts y 84, 150, 228, 300, 360 bei x 882/874. Je Rundtür 16×22, Bogenrahmen Torstein hell 3 px, Fenster 6×5 `window`, Balkonbalken 28 px Holz, Leiter zur nächsten Wohnung.
- **Steinwächter** (gemeißelter Zwergenkopf) links oben, Mitte (22,120), Maßstab **0.8** (Entwurf war 1.0 und ragte 8 px ins Feld), Augen `crystal` flackernd.
- **Schmiede** links (26,438) mit Schmied-Zwerg (14,452), Hammer schwingt. Rauch über den Festungen: (14,440), (888,408).
- Rechts: Kristallgruppe (884,120, Maßstab 1.1), Hauer-Zwerg mit Grubenlampe (885,196; B-283: von 874 nach außen, sonst ragt die schwingende Hacke ins Feld), Erzhaufen (880,400), Wache mit Axt und Hörnerhelm (878,430).
- **Unten**: Gleis y 654 von x 90 bis 810; Häuserzeile: Haus (150,646, Breite 40, Dach 1), Erzhaufen (200,650), Haus (262,646, Dach 2, Rune), Schmiede (360,650), Lore mit Schieber-Zwerg (540,650, fährt −60…+120 px, 7 s), Haus (650,646), Erzhaufen (700,652), Haus (760,648, Breite 38, Dach 2).
- **Seilbahn** im unteren Rand: Seil `M60 616 Q450 628 840 616`, Masten x 60/450/840 (Dreibock y 610–662), Kübel mit Kristallen bei x 150/330/560/740, wandern ±40 px (6 s, hin und her).
- **Oben** (meist unter der Leiste, trotzdem zeichnen): Haus (170,44), Haus (270,46, Dach 2), Schmiede (640,46), Haus (740,44).
- **Zwergenfestungen** (Burgen) an den Wegenden: links Tor auf y 550 (Weg B2), rechts Tor auf y 510 (Weg A2). Felsmassiv vom Bildrand bis höchstens x 50 bzw. ab x 850 (Entwurf ragte bis 56/58 px: horizontal auf 0.88 stauchen), Fassade 44 breit mit 4 Zinnen, eckiges Zwergentor mit gestuftem Sturz und Runen, 2 Fenster `window`, Banner `map-mine-flag` an der Stange (+20, −82…−112).
- Zwerge insgesamt: Schmied, Hauer, Wache, Lorenschieber, Hornbläser (5), Maßstab 1.35 der Grundfigur, Fußpunkt wie angegeben.

### Boden (Feld)
- Grundfarbe `map-mine-2`, 40 weiche Flecken (Ellipsen rx 60–150, ry 40–100, Blur 28 px, Deckkraft 0.35–0.7) in den 5 Fleckfarben.
- 9 helle Gesteinsschicht-Linien (`map-mine-strata`, 2 px, Deckkraft 0.35).
- Streudeko wie bei anderen Karten (Kiesel mit `ink`-Rand, Büschel, Moosflecken, Risse, Lichtpunkte, kleine Kristalle). Nicht auf Weg (Abstand ≥ 26 px zur Wegmitte) und nicht auf Bergkacheln.
- **Kristalle auf Bauplätzen: ohne Glow**, Maßstab 0.45, höchstens 8 im Feld; leuchten darf nichts im Feld.
- Licht: diagonaler Farbstich über das ganze Bild, oben links `map-mine-sun` Deckkraft 0.16 → Mitte 0 → unten rechts `map-mine-dusk` Deckkraft 0.10. Kein Abdunkeln am Rand, keine Vignette.

### Handy quer (844x390)
- Gleiches Bild skaliert (ganze Karte sichtbar, kein Scrollen). Gong-Box muss mit Spielleiste nicht kollidieren: Abnahme per Screenshot; liegt sie verdeckt, Gong im Querformat in den linken Rand neben (0,0) verschieben (Box x 2–48, y 52–98 Rahmen-px), Kacheln bleiben frei.
- Animationen (Zwerge, Lore, Seilbahn, Rauch) bei quer unverändert; bei `prefers-reduced-motion` alle stehend.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur überall | `ink` | #2b1a10 |
| Zahl im Gong | `cream` | #fff3d2 |
| Weg Rand | `map-volcano-path-edge` (wiederverwendet) | #4a3836 |
| Augen-Glühen Hinweis, Laternenkern | `gold-light` | #ffe27a |
| Laterne | `gold-btn-a` | #ffd45a |
| Gong Glanz/Ring | `gold` | #f2c14e |
- neu: `map-mine-1` = #d68e5e, Boden hell (Fleck)
- neu: `map-mine-2` = #c47a52, Boden Grund
- neu: `map-mine-3` = #a8583c, Boden dunkel (Fleck); weitere Fleckfarben `map-mine-blot-a` = #b0623f, `map-mine-blot-b` = #cf9a68, `map-mine-blot-c` = #dba070
- neu: `map-mine-path-groove` = #7a3a26, Weg-Schatten außen; auch Risse im Boden
- neu: `map-mine-path-earth` = #6a5a56, Gleisbett
- neu: `map-mine-path-mid` = #74645e (Entwurf #7c6c66 hatte 1,49:1 zu `map-mine-2`, knapp unter 1,5; leicht dunkler)
- neu: `map-mine-gravel-a/b/c` = #3a2e2c / #8c7c74 / #5a4a46, Schotter
- neu: `map-mine-rail` = #3a3436, `map-mine-rail-shine` = #c9c3bd, Schienen
- neu: `wood-dark` = #6e4528, `wood-mid` = #8a5a30, `wood-light` = #a0683c, Schwellen, Balken, Pfosten, Leitern
- neu: `map-mine-rock-light` = #e8a878, `map-mine-rock` = #b86a48, `map-mine-rock-dark` = #844032, Berg, Canyonwand, Felsen
- neu: `map-mine-peak` = #f0c090, Gipfelkappe
- neu: `map-mine-carved-a/b/c` = #e0b08a / #c08060 / #8a5040, gemeißelter Stein (Tore, Festungen, Häuser, Wächter)
- neu: `map-mine-crystal` = #5fd0c0, `map-mine-crystal-shine` = #e0fff8, Kristalle, Erz in Loren
- neu: `map-mine-rune` = #c9a24a, Runen, Helmbänder, Moos-Kappen
- neu: `map-mine-vein` = #d8a860, Erzadern (gedämpft, kein Glow)
- neu: `map-mine-eye` = #ffb347, Augen der Tore (ruhig), Fenster, Glut
- neu: `map-mine-flag` = #2f6f8a, Banner Festungen und Gipfel
- neu: `map-mine-roof-a` = #3f5a6a (Linie #5f7a8a), `map-mine-roof-b` = #6a3a2a (Linie #8a5a40), Dächer
- neu: `map-mine-strata` = #ffd8a8, Schichtlinien
- neu: `map-mine-sun` = #ffcf7a, `map-mine-dusk` = #5a2a4a, Licht-Farbstich
- neu: `map-mine-tuft` = #7a8a3a, `map-mine-moss` = #a26a3a, Büschel/Flecken; Kiesel #e0a878 / #8a4a32 / #c8865a (`map-mine-pebble-a/b/c`)
- neu: `map-mine-smoke` = #e8d8c8 (Rand #a08070), Rauch
- Zwerge: Haut #f0b98a, Wange #e08a6a, Stiefel #4a3a2c, Gürtel #5a3a22, Helm #9a979e, Axt #b9bcc4; Kittel #2f6f8a / #5a3a6a / #2f5a3a / #8a6a2a / #8a3a2e; Bärte #f0e0d0 / #c46a2a / #8a5a30 / #f0e0b0 / #f0d090 (als `dwarf-*` eintragen, wenn Zwerge auf weiteren Karten kommen; sonst lokal in `painted-mine.js`).
- Palette-Satz für `theme.painted`: Boden 3 Stufen = `map-mine-1..3`; Weg = groove/edge/earth/mid wie oben; Tupfen (`dotKind` 'stone') = Kiesel a/b/c; Bäume: keine (Canyon); Fels = rock-light/rock/rock-dark; Klippe = Canyonwand (rock); Vignette: keine; Licht = sun/dusk.

## Formen/SVG
Alle Pfade in Rahmen-px bzw. relativ zum Anker (0,0); im Code über `new Path2D(d)` mit `translate(anker)` (wie `painted-graveyard.js`). Die Gipfel sind fertig berechnete Polygone.

**Bergfuß** (Rahmen-px):
```
M408 318 C410.7 313.3 418 303.7 430 298 C442 292.3 458.3 287.3 480 284 C501.7 280.7 533.3 278.3 560 278 C586.7 277.7 616.7 279.7 640 282 C663.3 284.3 683.7 286 700 292 C716.3 298 731 308.7 738 318 C745 327.3 742.8 341.3 742 348 C741.2 354.7 742 355.7 733 358 C724 360.3 696.2 355 688 362 C679.8 369 686 390.3 684 400 C682 409.7 683.3 415 676 420 C668.7 425 654.3 429 640 430 C625.7 431 606.7 425.7 590 426 C573.3 426.3 555 429.3 540 432 C525 434.7 508.3 435.7 500 442 C491.7 448.3 489.7 457 490 470 C490.3 483 503 505 502 520 C501 535 494.3 550 484 560 C473.7 570 457.3 575.7 440 580 C422.7 584.3 400 585.7 380 586 C360 586.3 338 585 320 582 C302 579 282.7 575 272 568 C261.3 561 259 553 256 540 C253 527 253.7 504.3 254 490 C254.3 475.7 266 461 258 454 C250 447 215.7 453.7 206 448 C196.3 442.3 198.7 429.3 200 420 C201.3 410.7 210.3 398.3 214 392 C217.7 385.7 209.3 384.7 222 382 C234.7 379.3 267 376.7 290 376 C313 375.3 341 378.3 360 378 C379 377.7 395 375 404 374 C413 373 412.3 380 414 372 C415.7 364 415 335 414 326 C413 317 405.3 322.7 408 318 Z
```
**PEAK_POLYS** (17 Polygone, Rahmen-px, Reihenfolge wie Gipfelliste; Füllung `map-mine-rock`, Kontur `ink` 2.4, Schattenflanke = Spitze → rechte Punkte → (ax+(br−ax)·0.15, by) mit `map-mine-rock-dark` Deckkraft 0.85, Lichtkante links `map-mine-rock-light` 3.5 px, Kappe `M(ax−6, ay+9) L(ax, ay+1) L(ax+6, ay+9) L(ax+2, ay+7) L(ax−1, ay+11) Z` in `map-mine-peak`):
```json
[[[488,360],[506,325.5],[526.6,292.7],[539.4,254.7],[557,225],[560,222],[563,225],[582.6,254.8],[597.4,291],[620.1,327.2],[640,360]],[[414,345],[430.6,326],[442.1,303.5],[453.4,281],[467,265],[470,262],[473,265],[485.1,281],[497.4,305.2],[517.6,324.3],[530,345]],[[595,340],[612.7,319.3],[622.5,293.3],[639.9,272.4],[652,253],[655,250],[658,253],[668.7,272.4],[687.4,296.8],[706.4,315.8],[720,340]],[[460,380],[475.3,358.1],[487.3,334.2],[507.5,315.7],[517,295],[520,292],[523,295],[534.8,315.6],[557.5,336.1],[572.7,356.2],[590,380]],[[552,392],[564.6,366.9],[581.7,344.8],[599.7,323.3],[609,301],[612,298],[615,301],[628.7,323.3],[648.7,343.4],[660.6,368.3],[680,392]],[[440,422],[449.7,397.6],[467.4,378.6],[477.9,354.7],[487,335],[490,332],[493,335],[509.9,354.8],[525.4,375.1],[539.7,401.1],[560,422]],[[520,428],[534.5,405.7],[552.8,385.9],[562.7,360.4],[577,343],[580,340],[583,343],[600.3,360.5],[612.7,383.7],[632,407.9],[650,428]],[[610,418],[622.2,402.5],[630.6,384.4],[637.2,365.1],[647,353],[650,350],[653,353],[659.1,365.1],[664.2,385.5],[677.8,401.4],[684,418]],[[204,452],[213.9,441.9],[215.8,426.5],[224.3,415.6],[229,407],[232,404],[235,407],[237.3,415.5],[246.3,429.9],[257.4,438.5],[262,452]],[[256,470],[267.8,451],[275.1,429.1],[291.1,412.9],[297,395],[300,392],[303,395],[312.1,412.9],[332.1,431.5],[345.8,448.6],[360,470]],[[300,482],[313,456.1],[329.1,432.4],[347.9,410.4],[357,387],[360,384],[363,387],[374.1,410.4],[392.9,431.6],[402.9,456.9],[420,482]],[[396,472],[404.1,448],[420,429.3],[430,406.6],[437,387],[440,384],[443,387],[457,406.6],[471,426],[482.1,451.3],[500,472]],[[450,445],[456.4,421.1],[468,400.5],[470.6,373.9],[477,355],[480,352],[483,355],[498,374],[508.1,397.8],[524,423.7],[540,445]],[[258,548],[267.8,525.2],[275.1,500.7],[279,474],[287,455],[290,452],[293,455],[306.1,474],[317,501.2],[336.9,524.7],[350,548]],[[292,572],[309.5,539],[319.2,500.8],[334.3,466.2],[347,435],[350,432],[353,435],[365.7,466.2],[383.8,504],[405.5,535.8],[420,572]],[[360,578],[376.3,544.3],[387,507],[406.7,475.7],[417,443],[420,440],[423,443],[432.5,475.6],[452.7,509.8],[467.8,541.5],[482,578]],[[420,550],[430.4,528.9],[442.6,509.1],[459,492],[465,473],[468,470],[471,473],[475.1,492],[488,508.9],[491.9,529.1],[502,550]]]
```
**GATE_S** (Ausgangstor, Anker Kachelmitte; `eyes-x` = Augen-Gruppe für das Glühen):
```svg
<g><ellipse cx="2" cy="17" rx="24" ry="6" fill="#2b1a10" opacity="0.22"/><g transform=""><path d="M-23 18 Q-25 -10 -12 -21 Q0 -27 12 -21 Q25 -10 23 18 Z" fill="#b86a48" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-16 -15 Q-4 -25 10 -19" fill="none" stroke="#e8a878" stroke-width="3" stroke-linecap="round"/><path d="M-17 -6 Q-17 -20 0 -21 Q17 -20 17 -6 Z" fill="#e0b08a" stroke="#2b1a10" stroke-width="2"/><path d="M-18 -6 H18" stroke="#2b1a10" stroke-width="3.5" stroke-linecap="round"/><path d="M-18 -6 H18" stroke="#c9a24a" stroke-width="1.6" stroke-linecap="round"/><path d="M-15 -5 Q-19 14 -8 19 H8 Q19 14 15 -5 Z" fill="#c08060" stroke="#2b1a10" stroke-width="2"/><path d="M-12 2 v12 M12 2 v12 M-6 15 v4 M6 15 v4" stroke="#8a5040" stroke-width="1.6"/><g class="eyes-x"><rect x="-11" y="-4" width="6" height="3" rx="1" fill="#ffb347" stroke="#2b1a10" stroke-width="1"/><rect x="5" y="-4" width="6" height="3" rx="1" fill="#ffb347" stroke="#2b1a10" stroke-width="1"/></g><path d="M-8 19 V7 Q0 -1 8 7 V19 Z" fill="#2b1a10"/><path d="M-4 1 Q0 4 4 1" fill="none" stroke="#2b1a10" stroke-width="1.8"/></g></g>
```
**GATE_W** (Eingang (9,7), Profilkopf, Anker Kachelmitte):
```svg
<g><ellipse cx="4" cy="22" rx="24" ry="5" fill="#2b1a10" opacity="0.25"/>
```
**Zwerg** (Grundfigur, Fußpunkt (0,0), im Spiel ×1.35; Werkzeug je Figur: Hammer/Spitzhacke schwingen um die Schulter (+4·dir, −13), Axt, Horn, Lampe):
```svg
<g class="bob"><ellipse cx="0" cy="1" rx="9" ry="2.6" fill="#2b1a10" opacity="0.25"/>
```
Häuser, Schmiede, Erzhaufen, Lore, Kristall, Felsbrocken, Festung, Seilbahn, Felswohnung und Steinwächter: Formen wie `Variante2.dc.html` (Funktionen `house`, `forge`, `oreHeap`, `oreCart`, `crystal`, `boulder`, `fortress`, `ropeway`, `cliffHomes`, `statue` im Generator, liegt beim Orchestrator); Maße: Haus Wand 40×24, Dach mit 5 px Überstand und 14 px Höhe, Rundtür 12×17, Schornstein 8×16 mit Rauch; Schmiede 50×32 mit Pultdach, Esse 20×20, Glut 12×7 `map-mine-eye`, Kamin 8×20; Erzhaufen 30×16 mit 6 Erzbrocken `map-mine-crystal`; Lore 26×13 auf zwei Rädern r 3.6.

### Wiederverwendet
- Wegschichtung (groove, ink, edge, earth, mid) und Teilstücke aus `render-painted.js` (`visiblePieces`), Grasbüschel, Kiesel, Lichtpunkte, weiche Bodenflecken und Bodenschatten wie auf allen gemalten Karten.
- Laternen-Glow (radialer Verlauf `gold-light` → transparent) wie Torbogen-Laternen im Nachtfriedhof.
- Rauch: Partikel wie `BOSS_ENTRY`-Staub (`render-fx.js`) in `map-mine-smoke`, aufsteigend.
- Hinweis kurz vor dem Austritt: Logik `tunnelExitWarnings` und `TUNNEL.warnTime` (0.6 s) unverändert; nur die Optik wechselt.
- Neu als gemaltes SVG (Begründung: kommt in keiner Karte vor): Berg, Zwergengesicht-Tore, Gleisweg, Canyonwände, Siedlung, Zwerge, Gong, Seilbahn.

## Zustände
- **Tor ruhig**: Augen 6×3 `map-mine-eye`.
- **Tor warnt** (`tunnelExitWarnings` liefert den Ausgang): Augen 8×5 `gold-light`, dazu Glow r 18 (`gold-light` → transparent, Deckkraft 0.5) um (Tor x, Tor y − 3); Flackern 0.6 s in 2 Stufen (1 ↔ 0.25). Ersetzt den Staub des grauen Baus (`TUNNEL_STYLE.dust*` entfällt für diese Karte). B-283 (Mensch 05.12., wie Entwurf Variante2): dazu 6 Staubwolken aus dem Mund (Puff 1.1 s, drei Gruppen versetzt 0/0.35/0.7 s, Maßstab 0.4→1.5) und Helmlampe r 16 bei (Tor + 16, −14), Flackern 0.45 s in 3 Stufen; Werte in `TUNNEL_STYLE`. Hinweis nicht nur über Farbe: Augen werden zugleich größer, und es gibt Glow.
- **Eingang (9,7)**: B-283 (Mensch 05.12.): im Takt, alle 6 s ein Schub von 1.8 s (0.2 s weich ein/aus): Profil-Auge glüht, Helmlampe flackert, Staub aus dem Mund; sonst ruhig. reduced motion: ruhig. Werte in `TUNNEL_STYLE.entry`.
- **Gong**: Zahl = aktuelle Welle; Klick startet wie die Fahne; Fokus wie die bestehende Fahne.
- **Animationen**: Zwerge wippen (2 px, 2.4 s), Hammer/Hacke schwingen (−35°…25°, 0.9 s), Lore (7 s), Seilbahn (6 s), Rauch (2.4 s), Banner wehen (1.6 s), Laterne flackert (1.3 s). **reduced motion**: alles stehend, Warn-Augen dauerhaft hell (ohne Flackern).
- **Albtraum**: entfällt (`noNightmare: true`).
- **Handy quer**: siehe Maße.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | `MAPS.mine`: `obstacles` = 57 Bergkacheln, `obstacleReason`, `flagTiles: []` + Gong-Box im Rand, `theme.painted` mit Palette (Tokens oben), Kennzeichen für Szene `mine`; `TUNNEL_STYLE` ggf. um Augen-Werte ergänzen |
| `src/painted-mine.js` (neu) | Szene und SVG: Berg, Tore, Gleisweg-Zusatz (Schwellen, Schienen), Siedlung, Festungen, Gong, Zwerge (Muster `painted-graveyard.js`/`painted-race.js`) |
| `src/render-painted.js` | Szene `mine` einbinden (`buildPaintedScene`, `buildPaintedSvg`), Gleisweg-Option |
| `src/render.js` | Tunnel-Hinweis für `mine`: Augen-Glühen statt Staub; Animationen der Randfiguren |
| `docs/design/system/TOKENS.md` | neue Tokens (Orchestrator vorher) |
Keine IDs/Klassen in `index.html`/`style.css` betroffen.

## Tests
- `tests/game-tunnel.test.js`: alle B-282-Tests müssen grün bleiben. 'Bauen über Stollenkacheln erlaubt …' wird durch die Bergkacheln teilweise berührt (Stollenkacheln liegen nun im Berg): Test prüft Logik → **Mensch entscheidet**, ob er auf freie Stollenkacheln außerhalb des Bergs umgestellt wird.
- `tests/render.test.js` 'Render: versteckter Gegner (Tunnel) wird nicht gezeichnet, Staub am Ausgang': erwartet Staub; Optik-Zähltest, darf auf Augen-Glühen umgestellt werden (Regel 2, im PR begründen).
- 'Wellenfahne: flagBoxes liefert je Eingang eine Box im Rand' und `flagTilesOf`-Tests: Bergwerk mit `flagTiles: []`, Box im Rand prüfen.
- Neu `tests/painted.test.js`: (a) keine Bergkachel liegt auf dem Weg oder einem Tor; (b) jede der 57 Kacheln ist Hindernis, (10,0)(11,0)(10,1) sind bebaubar; (c) Gong-Box liegt vollständig im oberen Rand (y + h ≤ 50 Rahmen-px); (d) Szene `mine` erzeugt ein SVG ohne Elemente im Feld außer Weg, Bergkacheln, Toren und Kleindeko.
- Balancing: 57 Hindernisse ändern Bauplätze → `npm run test:balance` und perfektes Spiel bis Welle 20; Bewertung durch Spieltest des Menschen.

## Messbare Abnahme
- Screenshot `#game` 1280x800 und 844x390: Weg, alle drei Tore und beide Festungen sichtbar; kein Randobjekt ragt über x 50 / 850 bzw. y 50 / 610 ins Feld (außer Berg auf seinen Kacheln).
- Kontrast: `map-mine-path-earth` zu `map-mine-2` ≥ 1,9:1 (gemessen 1,95), `map-mine-path-mid` zu `map-mine-2` ≥ 1,5:1; `ink`-Kontur des Wegs zu `map-mine-1` 6,3:1; Türme (`stone-a`) auf `map-mine-2` 2,3:1 mit `ink`-Rand.
- Kacheln (10,0)(11,0)(10,1) bebaubar, alle 57 Bergkacheln melden 'Hier steht der Berg'.
- Bei Warnung leuchten die Augen des richtigen Ausgangs ab 0,6 s vor dem Austritt; ohne Warnung nicht (Unit-Test).
- Gong-Zahl lesbar in der Lücke der Spielleiste bei 1280x800; bei 844x390 nicht verdeckt (sonst Ausweichlage oben).
- Keine Glow-Effekte auf Bauplätzen; kein Abdunkeln am Rand (Eckpixel nicht dunkler als `map-mine-3`).
- Frame-Zeit mit Randanimationen nicht merklich höher als auf Nachtfriedhof (Hintergrund als gerastertes Bild, animierte Figuren einzeln).
- `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.

## Selbstprüfung gegen Referenz (Runde 2)
Kontur auf allen Kanten: ja. Wege laufen aus dem Bild: ja. Kein dunkler Rand: ja. Großes nur im Rand bzw. auf Bergkacheln: ja (Steinwächter/Festungen auf ≤ 50 px korrigiert). Detaildichte Rand: ja (Siedlung rundum). Effekte wiederverwendet: ja (Liste oben).
