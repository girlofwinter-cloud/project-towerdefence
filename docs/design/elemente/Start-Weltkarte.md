# Start-Weltkarte (B-311, V3b "Das Lindenreich", erweiterbar): gemalte Weltkarte ersetzt das Bücherregal als Startbildschirm, Akt 1 bei Tag, Akt 2 als verfluchtes Land bei Nacht
Fläche: https://claude.ai/artifact/BcMUdU6WWFHdhrKGBWgWhN, Reihe V3b: #artboard-V3b-Weltkarte (Akt 1, 4 Siege), -Start (1 Sieg, Insel gesperrt), -Tafel, -Story, -Akt2, -Quer, -Klein, -Breit; Tweak `siege` 1|4. Reihe V3 bleibt als Vorgänger. Backlog: B-311 (B-311f). Stand: V3b (Runde 3), baut auf der abgenommenen V3 auf: gleiches Bild, gleicher Stil.
Dateien (Quelle, `docs/design/export/weltkarte/`): `weltkarte-scene.svg` (Land, Meer, Wege, Abzweigungen, Inselflächen, **ohne Ortsminiaturen**, 1497 Elemente), `orte/<id>.svg` (11 Miniaturen: meadow, ice, volcano, graveyard, fork, mine, coast, pirates, race, xmas, frei-insel), `orte/<id>-nacht.svg` (10 Nacht-Aufsätze), `weltkarte-akt2-delta.svg` (Nacht ohne Ortslichter, 466 Elemente), `nebel-<anker>.svg`/`fluch-<anker>.svg` (Wolkenbänke der 7 gesperrten Route-Orte; `-frei-ost|sued|west` sind nur dünner Dunst der freien Gebiete), `dunst-insel.svg`/`dunst-insel-nacht.svg`, `feuer-stoss.svg`, `weltkarte-motion.json`, `data.json`, `figures/` unverändert. Generator: `weltkarte-quelle/` (`node gen.mjs`, dann `node mk.mjs`; Pfade relativ). Alle SVG prüft `parseFigure` (45 Dateien, kein NaN).

## Erweiterbarkeit (neuer Ort, ohne die Szene neu zu malen)
| Fall | Schritte |
|---|---|
| Ort im Land | `orte/<id>.svg` zeichnen (Ursprung = Anker, Bodenplatte rx 118, ry 56, Inhalt y -112..+58), Anker `frei-ost`, `frei-sued` oder `frei-west` in `WORLD_ROUTE` belegen (Nebenweg); Dunst `nebel-`/`fluch-frei-x.svg` und das Schild `orte/frei-insel.svg` entfallen; gesperrt: eigene Wolkenbank (Generator `wolkenbank(id)`) + Schloss; offen: die Abzweigung führt schon zum Anker |
| Special auf Insel | Miniatur zeichnen, Anker `frei-nw`, `frei-no`, `frei-sw` belegen (Maßstab 0,62 / 0,5 / 0,58); `orte/frei-insel.svg` dort nicht mehr zeichnen |
Akt 1 und Wende bleiben unverändert. Ein neuer Ort braucht zusätzlich `orte/<id>-nacht.svg` und Story-Texte (`src/world-story.js`).

## Maße
Szene-Koordinaten (Einheiten, E): viewBox `0 -100 2400 1200`. **Sichere Zone** x 400..2000, y 0..1000: dort liegen alle Orte, Wege, Plaketten. Der Rest (Meer, Inseln, Wal, Schiffe, Wolken) füllt breite Fenster.
- Maßstab `s = min(W/1600, H/1000)`; Szene mittig auf (1200, 500): `tx = W/2 - 1200 s`, `ty = H/2 - 600 s`; Bildschirm-px = `tx + x s`, `ty + (y + 100) s`. Kein Scrollen, kein Zoom, keine Vignette.
- Gemessen: 1280x800 s 0,8 (Land x 150..1230 px); 844x390 s 0,39; 667x375 s 0,375; 1920x1080 s 1,08; 2560x1080 s 1,08 (Szene 2592 px breit, deckt); 2560x1440 s 1,44.
- **Ebenen (unten nach oben):** Meerfarbe, `weltkarte-scene.svg`, Miniaturen nach y sortiert (`orte[id].datei`, viewBox `-180 -170 360 260`: Rechteck x = Anker.x - 180·m, y = Anker.y - 170·m, Breite 360·m, Höhe 260·m, in Szene-Koordinaten), Akt 2: Delta, dann Nacht-Aufsätze (gleiche Rechtecke), Animationen und Wege, Fahnen, Wolken/Dunst, Drache, Plaketten, Oberleiste, Tafel.
- Orte (Anker, E) und Plattenradius (rx, ry): Wiese 1180,540 · Eiswelt 860,270 · Vulkan 1390,200 · Nachtfriedhof 1790,340 · Erntefest 1760,650 · Zwergenmine 1030,790 · Küstenwache 700,600 (alle 118,56) · Pirateninseln 520,320 (96,46) · Weihnachtsdorf 500,740 (86,40, Event) · **Grand-Prix-Insel 1888,848 (Platte 92,44, Miniatur-Maßstab 0,76, Insel rx 106, ry 52, Special)**.
- Freie Gebiete im Land (Platte 118,56): `frei-ost` 1505,440 · `frei-sued` 1515,718 · `frei-west` 935,545. Abzweigung je Gebiet in der Szene (Sandweg 11 E, Rand `ink` 17 E, Wegweiser am Abzweig), Pfad `freieGebiete[id].abzweigung`. Keine Bäume, Berge oder Deko im Umkreis (rx 138, ry 94 um Anker.y - 18).
- Freie Inselplätze (rx, ry, Maßstab): `frei-nw` 478,150 (72,36; 0,62) · `frei-no` 1944,196 (56,30; 0,5) · `frei-sw` 650,896 (68,34; 0,58); darauf `orte/frei-insel.svg` (Schild mit „?“), nicht klickbar, ohne Plakette.
- **Route (8 Orte):** Wiese → Eiswelt → Vulkan → Nachtfriedhof → Erntefest → Zwergenmine → Küstenwache → Pirateninseln (Schiffsweg). Erntefest → Mine läuft südlich (y bis 880) über die vorhandene Brücke. Abschnitte in `weltkarte-motion.json` (`route[7]`, Weg `d` am Plattenrand gekappt).
- Ort-Knopf (Treffer): Breite `max(50, 240 s)`, Höhe von y-112 bis Plakette unten, mindestens 60 px; bei 844x390 sind das ca. 94 x 96 px, bei 667x375 ca. 90 x 90 px (≥ 44).
- Grand-Prix-Plakette: Knopf-Unterkante = y(Anker.y + 38) + Plakettenhöhe, bei Handy y(Anker.y + 14) + Höhe (sonst bei 844x390 und 667x375 unten abgeschnitten); Tag „Nach 3 Siegen“ (`paper-a`) bzw. „Bonus“ (#2a6ab0, `cream`).
- **Freie Gebiete treten zurück** (Mensch 12.12.): keine Wolkenbank, keine Schrift, keine Plakette, kein Schloss, nicht klickbar. Nur (1) Dunst `nebel-frei-x.svg` / Akt 2 `fluch-frei-x.svg` (6 Ellipsen rx 22..96, Deckkraft 0,24..0,34, 3 Wellenstriche 3 E; ohne `ink`, ohne Schatten; Drift wie die Wolken ±14 E / 22 s) und (2) das Schild mit „?“ `orte/frei-insel.svg` am Anker, Maßstab 0,8, in der Miniaturen-Ebene (Akt 2 vom `wash` abgedunkelt, kein Nacht-Aufsatz). Gleiches Zeichen wie auf den freien Inseln.
- Tafelhöhe nach Textlänge: Zeilen = aufrunden(Zeichen · Schrift · 0,49 / Textbreite), Höhe = 206 (Handy 160, breit 232) + Zeilen · Schrift · 1,38; damit liegt die Tafel ganz im Fenster.
- Sternzähler: nur Route, „x / 24“ (die Bonus-Karte zählt nicht mit).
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
- neu: `world-fog-free` = #f6efdc (Dunst freie Gebiete, Deckkraft 0,24..0,34, Wellenstriche #ffffff 0,6), `world-fog-free-nm` = #b9a8e0 (Akt 2, Deckkraft x 0,62, Striche #d8ccf4 0,37).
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
Gemalte Szene, nie Lineal-Formen; Gebäude als eigene SVG-Formen mit `ink`-Kontur. `weltkarte-scene.svg` enthält vier Inselplätze, drei Abzweigungen, Meer mit Höhenlinien, Land mit Biomen, Küste, Flüsse (2 + 1 Zufluss), Gebirge, Wald, Brücke, Wegweiser, Lager, Ruinen, Steinkreis, Kompass, Seeungeheuer, Wal, Inseln. Aus Prop-Bibliothek (Index `props`): `tanne` (Tag, `@schnee`, Nacht), `laubbaum`, `kahlbaum` (+ `@augen` Nacht), `fels` (+ `@schnee`), `palme`, `busch`, `laterne` (Nacht), `kristall`, `eisschiff`, `bruecke`. In den Miniaturen (V1, unverändert, jetzt `orte/*.svg`): Mühle, Hütten, Windmühle, Drache, Vulkan, Kapelle, Gräber, Festbühne, Maibaum, Rennring, Mine, Leuchtturm, Piratenwrack, Weihnachtsbaum (alle in `scripts`-freier Form, Quelle: Generator im Scratchpad, SVG ist verbindlich).
Dynamisch (kommt nicht aus der SVG, `weltkarte-motion.json`): `route[7]` Wegabschnitte (Pfad `d`), `animationen[]` (ortsunabhängig, absolute Lage) und `orte[id].animationen[]` (relativ zum Anker; Lage und Maßstab mit `massstab` multiplizieren), `specials.race.bonusNachSiegen` = 3 (im Spiel aus `config.js`). Planwagen statt Zelt (siehe V3-Änderungen).
Akt 2: gleiche Szene und Miniaturen, darüber `weltkarte-akt2-delta.svg` (`props-nacht`, `wash`, `lichter`, `fluch`: Adern und Lachen), dann je Ort `orte/<id>-nacht.svg` (Lichtinsel, Fenster, Aura; Vulkan: Glut, leere Drachenmulde).
Animationen (Klassen wie Wiese/Küstenwacht, Werte in der JSON): `spin` Windmühle 14 s, Förderrad 8 s; `rise` Rauch 4,5 s; `flame` 0,9 s; `flag` 1,4 s; `bob` Schiffe 4,2 s; `cloud` 60 bis 120 s (nur Tag); `fogdrift` 9 s; `march` Wegstriche 1,2 s (nur der nächste Abschnitt); `pulse` Goldring 1,8 s. `prefers-reduced-motion`: alle stehen.

## Zustände
- Ort **erledigt**: Plakette Papier, 0 bis 3 Sterne, bei 3 Sternen Medaille am Namen (Tag gold, Akt 2 violett). Weg dahin durchgezogen rot gestrichelt.
- Ort **offen (nächster)**: Goldring pulsiert, Zusatz „Weiter hier“, Planwagen am Wegbeginn, Weg dorthin läuft (march).
- Ort **gesperrt**: Nebel über Ort und Weg, Schloss-Symbol, Plakette dunkel/grau, Sterne blass, „Noch im Nebel“ in der Tafel, „Gesperrt“ im Knopf (Opazität 0,5). Information nie nur über Farbe: Schloss und Text.
- **Grand-Prix-Insel gesperrt** (< 3 Siege): `dunst-insel.svg` über der Miniatur (Drift wie Wolken), Schloss, dunkle Plakette mit Tag „Nach 3 Siegen“, Tafel „Öffnet nach 3 Siegen“, Knopf „Gesperrt“. **Offen:** Dunst weg, heller Ring (kein Puls, „Weiter hier“ bleibt der Route), Tag „Bonus“, Tafel „Bonus-Karte“. Dunst löst sich beim Freischalten wie die Wolken (1,6 s).
- **Frei (noch ohne Karte):** dünner Dunst und „?“-Schild, bis ein Ort den Anker belegt; optisch klar hinter gesperrten Orten.
- **Event (Weihnachtsdorf)**: immer offen, rote Plakette mit blauem „Event · immer offen“; abseits des Wegs, nicht Teil der Route.
- **Gewählt**: heller Ring, Tafel. **Hover**: Plakette -2 px. **Fokus**: 3 px cream-Rahmen. **Tafel zu**: Kreuz (44 px) oder erneut klicken.
- **Story-Tafel**: beim ersten Start eines Orts und nach dem ersten Sieg; „Weiter“ (letzte Seite „Zur Karte“), „Überspringen“, nachlesbar über „Geschichte lesen“ in der Ort-Tafel. Wende am Ende von Akt 1: Tafel „Der Fluch erwacht“ (Bild nachts am Vulkan), danach Wechsel zu Akt 2 (Weg beginnt wieder an der Wiese, Fluchadern, Vulkan im Glut).
- **Akt 2**: Oberleiste und Plaketten in `nm-wood`, Papier `nm-paper`, Band violett „AKT II · DER FLUCH ERWACHT“, Fortschritt eigener Zähler (Albtraum-Sterne). Umschalter Normal | Albtraum entfällt.
- Kontrast: Plakettentext #2b1a10 auf #efdcae > 10:1; Tafeltext #5a3a22 auf #efdcae 7,5:1; Akt 2 cream auf #33283f > 11:1; gesperrte Plakette cream auf #6a5a48 4,9:1.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/screens.js` | Startbildschirm Weltkarte; Orte als Knöpfe; Tafel; Story-Tafel; Akt-Wechsel; Special gesperrt/offen |
| `src/render-world.js` (neu) | Ebenen wie unter Maße; Szene, Delta, `orte/*.svg` per `parseFigure` einmal laden und als Bild cachen; Wege, Wolken, Dunst, Animationen nach `weltkarte-motion.json` |
| `src/config.js` | `WORLD_ROUTE` (id, Typ route/special/event, Anker, Plattenradius, Maßstab), Bonus-Schwelle 3 |
| `src/progress.js` | Freischaltung Ort für Ort aus bestehenden Siegen, Special nach 3 Siegen, Akt 2 aus Albtraum-Siegen |
| `index.html`, `style.css` | Start-Container; Plaketten und Tafeln als HTML-Knöpfe |
IDs und Klassen: bestehende Start-IDs für Spielen und Code-Schalter (e2e); neu `#world`, `.world-place[data-map]`, `#world-card`, `#world-story`.

## Tests
- Betroffen: `tests/e2e` der Kartenwahl und Regal-Tests (müssen angepasst werden; das entscheidet der Mensch, da Eingabe/Bedienung). `tests/screens.test.js`: bleibt, soweit Karten-Reihenfolge und Sterne getestet werden.
- Neu: `tests/render.test.js` (`parseFigure` liest Szene, Delta und jede `orte/*.svg` ohne NaN, Anzahl Elemente > 0, Teile `props-nacht`, `wash`, `lichter`, `fluch` vorhanden); `tests/screens.test.js` (Freischaltung: alter Spielstand mit gewonnener Karte 3 öffnet Orte 1 bis 4; Route hat 8 Orte, Grand-Prix und Event nicht darin; Special zu bei 2, offen bei 3 Siegen; ein zusätzlicher Ort bricht keinen alten Spielstand; höchstens 2 Klicks bis Spielen); e2e (Weltkarte bei 1280x800, 844x390, 667x375 ohne Scrollbalken, Ort anklicken zeigt Tafel mit „Spielen“).

## Messbare Abnahme
- `document.documentElement.scrollWidth/Height` gleich Fenstergröße bei 1280x800, 844x390, 667x375, 1920x1080, 2560x1440; Szene deckt das Fenster (kein Rand sichtbar).
- Jeder Ort-Knopf misst ≥ 44 x 44 px (`getBoundingClientRect`) bei 844x390 und 667x375; „Spielen“ und Kreuz der Tafel ≥ 44 px hoch.
- Orte, Plaketten, Oberleiste und Tafel überlappen sich nicht mit dem Zähler/Zurück-Knopf (Rechteckprüfung); Plaketten liegen ganz im Fenster (bei 1280x800 alle, auch Weihnachtsdorf und Pirateninseln).
- Mit 4 gewonnenen Orten: Orte 1 bis 4 Plakette Papier mit Sternen, Ort 5 Goldring, Orte 6 bis 8 im Nebel mit Schloss; Weg 1→4 durchgezogen; Grand-Prix-Insel offen; die drei freien Gebiete zeigen nur Dunst und „?“-Schild (keine Wolkenbank, keine Schrift, kein Knopf).
- Mit 1 Sieg: Grand-Prix-Insel im Dunst mit Schloss und „Nach 3 Siegen“.
- Plaketten überlappen sich bei 1280x800, 844x390, 667x375, 1920x1080, 2560x1440 nicht und liegen ganz im Fenster.
- Screenshot bei 1280x800 weicht von der Zeichenfläche `#artboard-V3b-Weltkarte` nur in Kantenglättung und Animationsphase ab.
- Zeichenzeit der Szene (Cache als Bild nach erstem Zeichnen) < 4 ms je Frame ohne Animationen; Animationen höchstens 43 kleine Figuren je Frame.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler; keine Änderung in `game.js`, `config.js` Balancing.
