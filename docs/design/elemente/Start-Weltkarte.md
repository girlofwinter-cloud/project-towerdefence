# Start-Weltkarte (B-311, V3 "Das Lindenreich", Basis V1-Szene + Wolkenbänke, Fahnen, Planwagen, fliegender Drache aus V2): gemalte Weltkarte ersetzt das Bücherregal als Startbildschirm, Akt 1 bei Tag, Akt 2 als verfluchtes Land bei Nacht
Fläche: https://claude.ai/artifact/BcMUdU6WWFHdhrKGBWgWhN#artboard-V3-Weltkarte (Akt 1), #artboard-V3-Tafel, #artboard-V3-Story, #artboard-V3-Akt2, #artboard-V3-Akt1-Quer, #artboard-V3-Akt1-Klein, #artboard-V3-Breit. Backlog: B-311. Stand: Entwurf V3 (Runde 2, letzte).
Dateien (Quelle, `docs/design/export/weltkarte/`): `weltkarte-scene.svg` (Akt 1, 2239 Elemente), `weltkarte-akt2-delta.svg` (Akt-2-Aufsatz: `props-nacht`, `wash`, `lichter`, `fluch` inkl. leere Drachenmulde am Vulkan, 727 Elemente), `nebel-<ort>.svg` und `fluch-<ort>.svg` (Wolkenbänke, je 8, Tag und Akt 2 mit roten Augen), `feuer-stoss.svg` (aus `docs/design/export/vulkan/vulkan-figures/`), `weltkarte-motion.json` (Orte, Weg mit Fackelpunkten, Animationen, Drache, Feuer). Figuren von V2 unverändert: `siegesfahne`, `wagen`, `leuchtfeuer`, `drache` (`docs/design/export/weltkarte/figures/`). Generator: `docs/design/export/weltkarte/weltkarte-quelle/` (gen, places, lib). Nach `docs/design/export/weltkarte/`. Beide SVG prüft `parseFigure` (Szene 2890, Delta 1068 Elemente, kein NaN).

## Maße
Szene-Koordinaten (Einheiten, E): viewBox `0 -100 2400 1200`. **Sichere Zone** x 400..2000, y 0..1000: dort liegen alle Orte, Wege, Plaketten. Der Rest (Meer, Inseln, Wal, Schiffe, Wolken) füllt breite Fenster.
- Maßstab `s = min(W/1600, H/1000)`; Szene mittig auf (1200, 500): `tx = W/2 - 1200 s`, `ty = H/2 - 600 s`; Bildschirm-px = `tx + x s`, `ty + (y + 100) s`. Kein Scrollen, kein Zoom, keine Vignette.
- Gemessen: 1280x800 s 0,8 (Land x 150..1230 px); 844x390 s 0,39; 667x375 s 0,375; 1920x1080 s 1,08; 2560x1080 s 1,08 (Szene 2592 px breit, deckt); 2560x1440 s 1,44.
- Orte (Anker = Mitte der Bodenplatte, E) und Plattenradius (rx, ry): Wiese 1180,540 · Eiswelt 860,270 · Vulkan 1390,200 · Nachtfriedhof 1790,340 · Erntefest 1760,650 · Grand-Prix-Ring 1470,800 · Zwergenmine 1030,790 · Küstenwache 700,600 · Pirateninseln 520,320 (96,46) · Weihnachtsdorf (Event, eigene Insel im Westmeer) 500,740 (86,40); alle anderen (118,56). Miniatur reicht von y-112 bis y+58.
- **Route (Reihenfolge nach Geografie, im Uhrzeigersinn aus der Mitte):** Wiese → Eiswelt → Vulkan → Nachtfriedhof → Erntefest → Grand-Prix-Ring → Zwergenmine → Küstenwache → Pirateninseln (Schiffsweg). Schwierigkeit: Kapitel 1 (Wiese, Eis, Vulkan), Kapitel 2 (Friedhof, Erntefest), Kapitel 3 (Ring, Mine), danach die neueren Karten Küste, Piraten: entspricht `MAP_BOOKS`-Reihenfolge, Abweichung: Erntefest vor Ring (Geografie). Orte-Reihenfolge steht in `weltkarte-motion.json` (`route[].von/nach`, Weg `d` ist am Plattenrand gekappt).
- Ort-Knopf (Treffer): Breite `max(50, 240 s)`, Höhe von y-112 bis Plakette unten, mindestens 60 px; bei 844x390 sind das ca. 94 x 96 px, bei 667x375 ca. 90 x 90 px (≥ 44).
- Plakette (unter der Bodenplatte): Name `nfs = 15 k` px, Sterne `15 k` px, k = 1 (Desktop), 1,2 (1920), 0,74 (844 quer), 0,7 (667); Innenabstand 4 k / 11 k, Rand 3 k, Rundung 11 k + 2.
- Oberleiste: Zurück-Knopf rund 46 k, mindestens 44 px; Titelplakette (nur Desktop/breit, 52 hoch); Sternzähler rechts (Pille 52 k, mindestens 40 hoch); Band „AKT I · DIE HORDE FÄLLT EIN“ oben mittig (36 k, mindestens 26).
- Tafel (Ort angeklickt): 320 x ca. 268 (Desktop), 262 (844), 244 (667); „Spielen“ 54 / 46 hoch, ≥ 44; sitzt rechts oder links vom Ort, nie über der Oberleiste. **Höchstens 2 Klicks bis Spielen** (Ort, dann Spielen).
- Story-Tafel: 760 x ca. 400 (Desktop), 700 (844), 600 (667); Bild 300 x 300 (Ausschnitt der Szene, Zoom 1,7), Text, „Überspringen“, „Weiter“ (54 hoch).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur überall | `ink` | #2b1a10, Ort-Miniaturen 3 bis 3,5 E, Küste 5 E |
| Holzplaketten, Oberleiste | `wood-a` → `wood-b` | #a4672f → #7a4520 |
| Plakette erledigt, Tafel Tag | `paper-a` → `paper-b` | #f6e7c3 → #efdcae; Text `paper-text` #5a3a22 (7,5:1) |
| Goldknopf „Spielen“ | `gold-btn-a` → `gold-btn-b` | #ffd45a → #e08a1c, Rand 4 px |
| Sterne an/aus | `gold` / ink 0,28 | #f2c14e |
| Akt 2 Holz | `nm-wood-moss-a/b` | #5e4e66 → #30263a |
| Akt 2 Papier | `nm-paper-a/b` | #3b2f4a, #33283f |
- neu: `world-sea` = #a6c9bd (Meer Tag), `world-sea-night` = #4b5878 (Meer mit Akt-2-Wash), Zweck: Hintergrund der Weltkarte hinter der SVG.
- neu: `world-route` = #d8362b (Reiseweg, Rand ink 11, Linie 6, Strichfolge 16 11), `world-route-nm` = #c080ff (Akt 2).
- neu: `world-fog` = #f6efdc (Nebel Tag), `world-fog-nm` = #4a3d7a, Deckkraft je Ellipse 0,62..0,95 (Akt 2 x 0,66).
- neu: `world-curse` = #b060ff (Fluchadern, Glut #ff7a1f), `world-wash` = #1a1650 Deckkraft 0,58 (Nachtschleier).
- Schrift: `display` (Lilita One, wie im Spiel), Fließtext Trebuchet MS.

## V3-Änderungen gegenüber V1 (Mensch 12.12.: V1-Land und Meer bleiben, Rest ausdünnen)
- **Land ausgedünnt:** Einzelbäume auf etwa ein Drittel, dafür Gruppen zu 3 bis 4; keine Blumenpunkte; 2 statt 4 Hütten (je Region höchstens 3 Erzählteile: Wegweiser x6, Lagerfeuer x2, Ruinen x2, Horden-Lager x2, Steinkreis, Fußspuren nur 3 Gruppen). Rund um die Plaketten bleibt es frei.
- **Weg:** Sandpfad (Rand `ink` 21, Belag #ecd8a6, 15 breit) in der Szene für alle Abschnitte außer dem Seeweg; **Brücke** mit Planken quer zum Weg (66 x 38, Geländer entlang des Wegs). Reiseweg als rote Strichlinie bleibt als Fortschrittszeichen darüber (fertig Rand 11, Linie 6; nächster Abschnitt läuft).
- **Wolkenbänke** statt Nebel-Ellipsen: `nebel-<ort>.svg`, variiert je Ort (Breite 88 bis 128 + 0,8·rx, 6 bis 10 Wolken, 2 bis 4 Begleitwölkchen, Tönung je Ort), `ink`-Kontur; Namensschild und Schloss liegen als HTML darüber; Drift ±14 E in 22 s, Versatz 2,6 s je Ort; löst sich beim Freischalten auf (Deckkraft 1 → 0, 1,6 s, dy -40).
- **Siegesfahne** (V2) an jedem geschafften Ort bei (x - 112, y + 10) Fuß, Maßstab 0,8, pendelt 4 Grad / 1,8 s. **Planwagen** (V2) am Anfang des Abschnitts zum offenen Ort (`route[].wagen`), Maßstab 0,85, wippt 3 px / 0,6 s. **Goldring** um den offenen Ort pulsiert 1,8 s.
- **Drache Glimmer:** schlafend am Vulkan (V1-Miniatur). Akt 1: nur Vorbote als schwarzer Schatten (Deckkraft 0,14, Maßstab 0,9, quert in 50 s von x 700 nach 2100 bei y 330, kein Feuer). Akt 2: Mulde am Vulkan leer, **fliegender Drache** (V2-Figur, Maßstab 1,5, ca. 320 x 144 E) kreist auf Ellipse (Mitte 1330,330; rx 340; ry 70; 20 s; spiegelt in der zweiten Hälfte) und **speit Feuer im 10-s-Takt**: `feuer-stoss.svg` (140 x 140, Maßstab 1,8, Länge ca. 126 E) am Maul (86, 4)·1,5; Keys wie `VOLCANO_MOTION.feuerstoss` (Anteil → Deckkraft, Maßstab): 0→(0;0,2) 0,06→(0;0,2) 0,2→(1;1) 0,25→(1;1,06) 0,3→(1;1) 0,4→(0;0,8); Lichthof Radius 64 E, `rgba(255,170,60,.55)`, liegt unter Plaketten und Schildern, verdeckt keinen Ort. Reduced motion: Drache steht bei (1330,330), kein Feuer, kein Schatten.
- **Akt 2:** Mond, Fensterlichter, warme Lichtinseln (Ellipsen #ffb347 Deckkraft 0,1 je Ort), Leuchtfeuer (V2) statt Fahnen an befreiten Orten, **Fackelweg** (Fackeln 18 E neben dem Weg alle ca. 92 E, flackern 0,9 s), Fluchadern vom Vulkan, Fluchwolken mit roten Augen statt Nebel.
- **Handy:** Maßstab `s = min(W/1600, H/1000)` auf der sicheren Zone: Südküste und Piratenweg bleiben sichtbar; Schilder `k` = 0,68 (844) und 0,64 (667), gesperrte Orte zeigen Namen und Schloss.

## Formen/SVG
Gemalte Szene, nie Lineal-Formen; Gebäude als eigene SVG-Formen mit `ink`-Kontur. `weltkarte-scene.svg` enthält Meer mit Höhenlinien, Land mit Biomen, Küste, Flüsse (2 + 1 Zufluss), Gebirge, Wald, Orte (10 Miniaturen), Brücke, Wegweiser, Lager, Ruinen, Steinkreis, Kompass, Seeungeheuer, Wal, Inseln. Aus Prop-Bibliothek (Index `props`): `tanne` (Tag, `@schnee`, Nacht), `laubbaum`, `kahlbaum` (+ `@augen` Nacht), `fels` (+ `@schnee`), `palme`, `busch`, `laterne` (Nacht), `kristall`, `eisschiff`, `bruecke`. Neu gezeichnet (V1, unverändert): Mühle, Hütten, Windmühle, Drache, Vulkan, Kapelle, Gräber, Festbühne, Maibaum, Rennring, Mine, Leuchtturm, Piratenwrack, Weihnachtsbaum (alle in `scripts`-freier Form, Quelle: Generator im Scratchpad, SVG ist verbindlich).
Dynamisch (kommt nicht aus der SVG, `weltkarte-motion.json`): `route[8]` Wegabschnitte (Pfad `d`), `nebel` (je Ort 17 Ellipsen), `animationen[]` (Art, Lage, Pfade; 43 Stück). Planwagen statt Zelt (siehe V3-Änderungen).
Akt 2: gleiche Szene, darüber `weltkarte-akt2-delta.svg` in der Reihenfolge `props-nacht` (Nacht-Palette der Bäume), `wash`, `lichter` (Fenster, Feuer, Leuchtturmstrahl, Vulkanglut, Augenpaare), `fluch` (Fluchadern vom Vulkan, Lachen, Aura je Ort). Meer, Mond, Nebel violett.
Animationen (Klassen wie Wiese/Küstenwacht, Werte in der JSON): `spin` Windmühle 14 s, Förderrad 8 s; `rise` Rauch 4,5 s; `flame` 0,9 s; `flag` 1,4 s; `bob` Schiffe 4,2 s; `cloud` 60 bis 120 s (nur Tag); `fogdrift` 9 s; `march` Wegstriche 1,2 s (nur der nächste Abschnitt); `pulse` Goldring 1,8 s. `prefers-reduced-motion`: alle stehen.

## Zustände
- Ort **erledigt**: Plakette Papier, 0 bis 3 Sterne, bei 3 Sternen Medaille am Namen (Tag gold, Akt 2 violett). Weg dahin durchgezogen rot gestrichelt.
- Ort **offen (nächster)**: Goldring pulsiert, Zusatz „Weiter hier“, Planwagen am Wegbeginn, Weg dorthin läuft (march).
- Ort **gesperrt**: Nebel über Ort und Weg, Schloss-Symbol, Plakette dunkel/grau, Sterne blass, „Noch im Nebel“ in der Tafel, „Gesperrt“ im Knopf (Opazität 0,5). Information nie nur über Farbe: Schloss und Text.
- **Event (Weihnachtsdorf)**: immer offen, rote Plakette mit blauem „Event · immer offen“; abseits des Wegs, nicht Teil der Route.
- **Gewählt**: heller Ring, Tafel. **Hover**: Plakette -2 px. **Fokus**: 3 px cream-Rahmen. **Tafel zu**: Kreuz (44 px) oder erneut klicken.
- **Story-Tafel**: beim ersten Start eines Orts und nach dem ersten Sieg; „Weiter“ (letzte Seite „Zur Karte“), „Überspringen“, nachlesbar über „Geschichte lesen“ in der Ort-Tafel. Wende am Ende von Akt 1: Tafel „Der Fluch erwacht“ (Bild nachts am Vulkan), danach Wechsel zu Akt 2 (Weg beginnt wieder an der Wiese, Fluchadern, Vulkan im Glut).
- **Akt 2**: Oberleiste und Plaketten in `nm-wood`, Papier `nm-paper`, Band violett „AKT II · DER FLUCH ERWACHT“, Fortschritt eigener Zähler (Albtraum-Sterne). Umschalter Normal | Albtraum entfällt.
- Kontrast: Plakettentext #2b1a10 auf #efdcae > 10:1; Tafeltext #5a3a22 auf #efdcae 7,5:1; Akt 2 cream auf #33283f > 11:1; gesperrte Plakette cream auf #6a5a48 4,9:1.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/screens.js` | Startbildschirm: Weltkarte statt Regal und Kartenblatt; Orte als Knöpfe über der Szene; Tafel; Story-Tafel; Akt-Wechsel |
| `src/render-world.js` (neu) | Szene und Delta per `parseFigure` einmal laden und auf Canvas zeichnen; Wegabschnitte, Nebel, Animationen nach `weltkarte-motion.json` |
| `src/config.js` | `WORLD_ROUTE` (Reihenfolge, Anker, Plattenradius, Story-Texte); `MAP_BOOKS` nur noch Übergang |
| `src/progress.js` | Freischaltung Ort für Ort aus bestehenden Siegen (alte Spielstände: gewonnene Orte offen), Akt 2 aus Albtraum-Siegen |
| `index.html`, `style.css` | Start-Container; Plaketten und Tafeln als HTML-Knöpfe |
| `docs/design/export/weltkarte/` | die drei Quelldateien |
IDs und Klassen, die bleiben müssen: bestehende Start-IDs für Spielen und Code-Schalter (e2e, `tests/e2e`); neue: `#world`, `.world-place[data-map]`, `#world-card`, `#world-story`.

## Tests
- Betroffen: `tests/e2e` der Kartenwahl und Regal-Tests (müssen angepasst werden; das entscheidet der Mensch, da Eingabe/Bedienung). `tests/screens.test.js`: bleibt, soweit Karten-Reihenfolge und Sterne getestet werden.
- Neu: `tests/render.test.js` (`parseFigure` liest beide SVG ohne NaN, Anzahl Elemente > 0, Teile `props-nacht`, `wash`, `lichter`, `fluch` vorhanden); `tests/screens.test.js` (Freischaltung: alter Spielstand mit gewonnener Karte 3 öffnet Orte 1 bis 4; Route hat 9 Orte, Event nicht darin; höchstens 2 Klicks bis Spielen); e2e (Weltkarte bei 1280x800, 844x390, 667x375 ohne Scrollbalken, Ort anklicken zeigt Tafel mit „Spielen“).

## Messbare Abnahme
- `document.documentElement.scrollWidth/Height` gleich Fenstergröße bei 1280x800, 844x390, 667x375, 1920x1080, 2560x1440; Szene deckt das Fenster (kein Rand sichtbar).
- Jeder Ort-Knopf misst ≥ 44 x 44 px (`getBoundingClientRect`) bei 844x390 und 667x375; „Spielen“ und Kreuz der Tafel ≥ 44 px hoch.
- Orte, Plaketten, Oberleiste und Tafel überlappen sich nicht mit dem Zähler/Zurück-Knopf (Rechteckprüfung); Plaketten liegen ganz im Fenster (bei 1280x800 alle, auch Weihnachtsdorf und Pirateninseln).
- Mit 4 gewonnenen Orten: Orte 1 bis 4 Plakette Papier mit Sternen, Ort 5 Goldring, Orte 6 bis 9 im Nebel mit Schloss; Weg 1→4 durchgezogen.
- Screenshot bei 1280x800 weicht von der Zeichenfläche `#artboard-Main` nur in Kantenglättung und Animationsphase ab.
- Zeichenzeit der Szene (Cache als Bild nach erstem Zeichnen) < 4 ms je Frame ohne Animationen; Animationen höchstens 43 kleine Pfade je Frame.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler; keine Änderung in `game.js`, `config.js` Balancing.
