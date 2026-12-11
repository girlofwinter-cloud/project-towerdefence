# Karte-Zangenangriff-Erntefest: Zangenangriff als Herbstdorf im Erntefest, zwei Varianten (A zurückhaltend, B mutig)
Brief: `docs/design/briefs/zangenangriff-erntefest.md`. Fläche (beide Varianten): https://claude.ai/artifact/5ejrn5ycaMo7JC2gEpwRCs. Weg, Raster 20x14, Wellenfahnen [0,0] und [0,10] sind unverändert (`MAPS.fork`, Bild `export/zangenangriff/raster.png`). Albtraum-Gegenstück erst nach der Wahl.

## Variante A (logik-gleich): Erntefest im Angriff
Entwurf: Fläche `Zangenangriff-A.dc.html` (Titel "Variante A (logik-gleich)", gleiche Fläche wie B). Quelle der Wahrheit: `docs/design/export/zangenangriff/zangenangriff-a-scene.svg` (statisch) plus `zangenangriff-a-motion.json` (Bewegung) und `figures-a/` (16 animierte Einzelteile), Generator `quelle-a/` (`node export.mjs`), Vorschauen `vorschau-a/` (1280, 1920, 2560, 844, je mit Platzhalter-Türmen, dazu alle Wegnachbarn). Weg, 55 Wegkacheln, 4 Hindernisse (`[10,1] [11,2] [15,11] [1,6]`), 2 Fahnenkacheln und 219 Bauplätze sind unverändert; nur Aussehen. Idee: Fest mitten im Angriff. Links ist es schon zertrampelt (Spuren), im Feld stehen die vier Hindernisse als Erzählstücke, rechts feiert das Dorf noch und wehrt sich mit Heugabeln; Ziel ist der Torturm des Dorfs.

### Maße
- Koordinaten in Rahmen-px: Feldursprung (50,50), Kachel 40, Kachel (c,r) liegt bei x=50+40c, y=50+40r. Szene-SVG viewBox "-340 -10 1580 680" (Inhalt gemalt von x -420 bis 1290, Boden -700..1600, y -320..1000; sichtbar bei 1280x800 x -78..978, 1920/2560 x -137..1036, 844x390 x -264..1164, immer y 0..660). Nur `path`, `ellipse`, `circle`, `rect`; kein `<g>`, `transform`, Verlauf oder Filter (`parseFigure` liest alle 3011 Elemente, 0 mal NaN/undefined).
- Nichts Hohes auf Bauplätzen: Alles außer den 4 Hindernissen steht im Außenrand (x < 50, x > 850, y < 50, y > 610) oder ist flache Bodenmalerei. Im Feld liegen nur kleine Dinge (Äpfel r 2,4, Kürbisse r 3,4, ein Strohhut, Fußspuren). Messung `quelle-a/overlap.mjs`: kein Teil mit `ink`-Kontur, größer als 14 px, deckt eine freie Kachel, ausgenommen die Krone des Festbaums (Hindernis `[10,1]`, ragt höchstens 12 px in die Nachbarkacheln wie jeder Baum im Spiel).
- Weg-Enden: Eingang oben `[-1,2]` bei y=150, unten `[-1,12]` bei y=550, beide laufen gerade aus dem Bild (Szene bis x -700); Ausgang endet an der Tür des Torturms (Tür bei x 881, y 574; Wegende x 906 unter der Wand, die Gegner verschwinden bei `[20,12]` = x 870 in der Tür). Gabelung `[10,7]`: Wegbreite läuft an den drei Enden auf 20 px Halbbreite aus, damit die Ränder sauber zusammenlaufen.
- Wege sind Pfade: Halbbreite 20 plus/minus 3 px (3 Sinuswellen), Kontur `ink` 3,4 px auf beiden Seiten, Rand `#7d5632`, Füllung `#d6ab70`, festgetretene Mitte `#e8c88e` (schmaler), Steinchen, Fußspuren, Grasbüschel; kein Mittelstreifen, kein Pflaster.

### Tokens
| Teil | Token | Wert |
|---|---|---|
| Boden (3 Stufen) | `map-fork-1/-2/-3` (neu) | #aea84c / #bcb858 / #8a8a3a (Herbstwiese) |
| Boden warm | `map-fork-ochre`, `-ochre-d` (aus `theme.painted.ground`) | #d9a94e / #c08a3c, Rost #8a5a2b |
| Licht | `map-fork-sun` (aus `theme.painted.sun`) | #ffe2a8, große Flecken op 0,15 (Bodenmalerei, kein Flächenlicht) |
| Weg | `map-fork-path-edge/-earth/-mid` | Rand #7d5632 / Füllung #d6ab70 / Mitte #e8c88e, Kontur `ink` #2b1a10 |
| Laub | `theme.painted.round` | rot #c9562f, orange #e0803a, gold #e8a93a |
| Kürbis | `fest-pumpkin` (neu) | #f08a24, Schatten #c9561c, Licht #ffb44e |
| Fachwerk | `fest-cream`, `fest-timber` (neu) | Putz #f3e1b8 / #d9bf8a, Holz #7a4d27 / #a8703a, Dach rost #b6502f / #8a3a22 / #d9744a |
| Wimpel | `fest-flag-1..4` (neu) | rot #c4452f, gelb #f2c14e, grün #5f8a3a, blau #3b6ea8 |
| Stein / Stroh | `fest-stone`, `fest-hay` (neu) | #8b8c94 / #b0b1b8; Stroh #e8c25a / #c4973a |
- Kernfarben (8): Wiesengrün-Gold #aea84c, Ocker #d9a94e, Wegsand #e8c88e, Laubrot #c9562f, Kürbis #f08a24, Putz #f3e1b8, Wimpelrot #c4452f, `ink` #2b1a10.
- Kontrast gemessen: Wegmitte #e8c88e zu Boden-Mitte #aea84c 1,54:1 (Soll 1,5), zu den hellsten Flecken #bcb858 1,29:1; deshalb liegt auf beiden Wegkanten die `ink`-Kontur (10,4:1 zur Wegmitte). Türme, Gegner, Lebensbalken im Screenshot mit allen Wegnachbarn bestückt gut lesbar (`vorschau-a/a-1280-alle-bauplaetze.png`, `a-844-alle-bauplaetze.png`).
- Kein Abdunkeln am Rand, keine Vignette. Lichtquellen nur sichtbar klein: Lampions (Radius 9 px Hof, op 0,18), Kochfeuer, Fenster, Tür des Torturms.

### Formen/SVG
- Szene: `zangenangriff-a-scene.svg`; Bewegung: `zangenangriff-a-motion.json` (Klassenwerte plus 32 Positionen mit Figur, x, y, Klasse, Phase); Figuren `figures-a/*.svg` (viewBox -70 -70 140 140, Anker (0,0)). Der developer codet nur die Bewegung (Klassen wie `painted-coast.js`) und den Eintrag `theme.painted.scene` für `fork`.
- Props (Index 1): `laubbaum` (Wald, Randreihe, Festbaum; Farbsatz Herbst: rot/orange/gold/grün), `tanne` (Waldrand), `fels` (Steinbruch, Skalierung 1,6 bis 3,4), `busch`. Alle über `prop()` in `quelle-a/lib.mjs` mit Herbst-Palette, kein Neuzeichnen.
- Wiederverwendet (Index 2, Küstenwacht `figures/`): `fahne-1..4` (Wimpel an Masten, Torturm, Erntekranz-Mast; Klasse wave), `flamme-2`, `flamme-3` (Kochstelle; flick), `rauch-faden`, `rauch-faden-2` (Schornsteine, Kessel; rise), `glitzer` (Brunnen; glitzer). Zeichenmuster aus Weihnachtsdorf V4 (Index 2d, `quelle-4/parts.mjs`): Pfad-Mittellinie mit Eckenrundung und wellige Ränder (`centerline`, `edges`), Fachwerkhaus-Bauart von `house2`, Wimpelkette nach `girlande`; die Teile selbst sind neu gezeichnet (Herbst statt Schnee), also "neu" mit Herkunft.
- Neue Teile (alle "neu", mit Namen, Quelle `quelle-a/`): 
  - Bauten: `haus` (Fachwerkhaus, Ziegel oder Stroh, Läden, Erntekranz an der Tür), `torturm` (Ziel, Tür mit Licht, Erntekranz, Lampions, Wimpel), `muehle` (Turm) und `muehle-fluegel` (animiert), `scheune` (offenes Tor mit Heu), `buehne` (Pavillon mit Herbststoff, drei Musikanten), `stand` (Marktstand Kürbisse/Äpfel), `kochstelle` (Kessel mit Feuer), `tisch` und `bank` (Festtafel mit Tuch, Brot, Krügen, Torte).
  - Erzählstücke (Hindernisse): `festbaum`, `brunnen`, `heuwagenKaputt`, `strohmann` (Kachelzuordnung unten).
  - Dekor: `erntekranz`, `wimpel` (Wimpelkette), `lampion`, `mast`, `kuerbis`, `apfel`, `ballen`, `garbe`, `fass`, `kiste`, `kuerbisReihe` (Beet, links zerschlagen), `mauer` und `stein` (Trockenmauer, Geröll), `zaunKaputt`.
  - Menschen: `mensch` (Dorfbewohner, Höhe 27 px bei s=1; Posen stand, run, carry, fork, play, dance, sit; Hüte strohhut, haube, huet, kopftuch): Musikanten (Fiedel, Trommel, Tanz), Tafelgäste, Köchin, Wachen mit Heugabel (Torturm, Waldweg), Flüchtende (Mutter mit Kind, Bauer mit Kürbis, Läufer rechts).
  - Spuren: `claw` (Krallenabdruck, drei Zehen, oben 1,0 klein, unten 1,45 groß), `furrow` (Schleifrinne), zertrampelte Beete (Bodenmalerei), Stoppelstreifen, umgeworfene Festtafel mit Scherben und Essen, Festbogen am Waldweg (ein Mast steht, der andere liegt abgebrochen).
- Geländeunterschied der Seiten: oben links Waldrand mit dichtem Laubwald, Waldboden und Laub, der Schwarm lauert (ein Augenpaar im Busch); unten links Steinbruch mit Felsen, Trockenmauer mit Durchbruch und tiefen Stampfern, die Kolonne bricht aus dem Fels. Rechts Dorfanger (warmer Boden).
- Die vier Hindernis-Kacheln (Fuß in Rahmen-px):
| Kachel | Fuß (x,y) | Erzählstück | Zeichnung (Größe) |
|---|---|---|---|
| `[10,1]` | 470, 126 | Festbaum: Linde mit Girlanden, drei Lampions, Erntekranz am Stamm | 62 x 74 px, Krone ragt höchstens 12 px über |
| `[11,2]` | 510, 164 | Dorfbrunnen mit Dach, Eimer, Wimpel, Kürbissen | 40 x 51 px |
| `[15,11]` | 670, 516 | umgestürzter Heuwagen: Rad ab, Heu und Kürbisse verstreut (Spur der Monster) | 44 x 34 px |
| `[1,6]` | 110, 324 | Strohmann im Festschmuck: Kürbiskopf, Strohhut, Schärpe | 42 x 58 px |
- Erzählstücke außerhalb des Felds (Positionen in Rahmen-px, Kacheln = (x-50)/40, (y-50)/40):
| Stück | Fuß | Kachel (c, r) |
|---|---|---|
| Torturm (Ziel) mit zwei Wachen mit Heugabeln | 881, 574 | 20,8 / 13,1 |
| Bühne mit Musikanten, Tänzer, Wimpelkette | 942, 332 | 22,3 / 7,1 |
| Festtafeln und Gäste | 905, 412 und 982, 446 | 21,4 / 9,1 und 23,3 / 9,9 |
| Kochstelle mit Köchin | 970, 514 | 23,0 / 11,6 |
| Marktstände (Kürbisse, Äpfel) | 1022, 488 und 1112, 478 | 24,3 / 10,95 und 26,6 / 10,7 |
| Erntekranz-Mast (Höhe 100 px) | 1022, 262 | 24,3 / 5,3 |
| Häuser 1 bis 4 | 900,122 / 984,114 / 1112,166 / 1150,336 | 21,3 / 1,8 / 23,4 / 1,6 / 26,6 / 2,9 / 27,5 / 7,2 |
| Mühle (Flügel Nabe bei 1227, 124) | 1226, 236 | 29,4 / 4,65 |
| Scheune | 1150, 640 | 27,5 / 14,75 |
| Festbogen am Waldweg (halb eingerissen) | -12, 114 | -1,55 / 1,6 |
| zerstörte Festwiese (Tafel, Bank, Ballen, Fässer, Flüchtende) | -62, 372 | -2,8 / 8,05 |
| Waldrand oben links (ca. 60 Bäume) | x -420 bis 12, y -100 bis 112 | - |
| Steinbruch unten links (Mauer, Felsen) | x -380 bis 40, y 450 bis 700 | - |
| Kürbisbeet unten (links zerschlagen), Strohballen und Garben | y 645 bis 655, x 60 bis 742 | - |
- Bewegung (sparsam, 32 Teile, alle im Außenrand, keine auf Bauplätzen): `wave` 8 Fahnen, `rise` 7 Rauchfäden, `flick` 2 Flammen, `glitzer` 13 (12 Lampion-Höfe `licht-lampion`, 1 Brunnen), `drift` 6 Blätter im Waldrand, `spin` 1 (Mühlenflügel, 24 s), `walk` 2 Dorfbewohner (12 s, 46 px). Werte in `zangenangriff-a-motion.json` (Quelle `kuestenwacht/animationen.json`, neu nur `spin`-Periode). `rise` im Spiel auf (14,-40) px kürzen. Spiel-Logik und Balancing unberührt.

### Zustände
- Normal: wie Vorschau. Nacht-Look, Albtraum ("Fest verwüstet") folgen erst nach der Wahl der Variante als Delta auf dieser Szene (eigener Auftrag).
- Hover/Klick auf Fahnen `[0,0]`, `[0,10]` bleibt wie auf allen Karten (Spiel zeichnet Fahne und Zahl).
- reduced motion: alle Teile stehen in der Anfangslage; `rise` Deckkraft 0,6 stehend; `glitzer` 0,7 stehend (steht in der motion-Datei).
- Handy 844x390: ganze Karte sichtbar, Szene wie Vorschau `a-844.png`; Informationen nie nur über Farbe (Hindernisse haben eigene Silhouetten).

### Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/zangenangriff-scene.js` | neu: `ZANGEN_SCENE` als String aus `zangenangriff-a-scene.svg` (wie `xmas-scene.js`), Einbau in `SCENES` (`src/painted-pirates.js`) |
| `src/config.js` | `MAPS.fork.theme.painted.scene: 'fork'` (nur Look); `obstacles`, `waypoints`, `flagTiles` unverändert |
| `src/painted-zangen.js` | neu: Bewegung nach `zangenangriff-a-motion.json` (Klassen wave, rise, flick, glitzer, drift, spin, walk; Figuren aus `figures-a/`) wie `painted-coast.js`; Aufruf in `src/render.js` neben den anderen Karten |
- IDs und Klassen, die bleiben: `#game`, `#tp-map`, Karte `fork`, Raster 20x14.

### Tests
- Bestehende Tests bleiben grün (`npm test`, Logik unverändert, Hindernisse unverändert). Optik-Zähltests (Szene, Figuren) dürfen angepasst werden; im PR nennen.
- Neu in `tests/render.test.js`: (1) `ZANGEN_SCENE` hat nur `path/ellipse/circle/rect` und kein `NaN`/`undefined`, `parseFigure` liefert 3011 Elemente; (2) alle Positionen der motion-Datei liegen außerhalb der Bauplätze (x < 50 oder x > 850 oder y < 50 oder y > 610) oder auf einer Hindernis-Kachel; (3) Wegkacheln und Hindernisse aus `config.js` sind die in dieser Datei genannten.
- e2e Smoke: Karte `fork` starten, Welle laufen lassen, keine Konsolenfehler.

### Messbare Abnahme
- Screenshots `#game` bei 1280x800, 1920x1080, 2560x1440, 844x390 wie `vorschau-a/`: Wegrand beidseitig sichtbar `ink`, Türme und Gegner (alle Typen) auf allen Wegnachbarn hell und lesbar, kein Abdunkeln am Rand.
- 219 Bauplätze, 55 Wegkacheln, 4 Hindernisse an den genannten Kacheln, 2 Fahnenkacheln.
- Wegmitte zu Bodenmitte mindestens 1,5:1 (gemessen 1,54).
- Torturm: Tür bei x 881, die Gegner enden bei `[20,12]` (x 870) in der Tür; Szene hat links und rechts keinen Sackgassen-Abschluss im Bild.
- Selbstprüfung gegen die Referenz: Detaildichte hoch am Rand, Feldmitte luftig, Konturen auf allen Kanten, vorhandene Props und Küstenwacht-Figuren genutzt.


## Variante B (mutig): Erntefest im Feld
Entwurf: Fläche `Zangenangriff-B.dc.html` (Titel "Variante B (mutig)"), Quelle der Wahrheit `docs/design/export/zangenangriff/zangenangriff-b-scene.svg` plus `zangenangriff-b-motion.json`. Idee: das Fest steht mitten im Feld (Bühne, Tafeln, Markt, Scheune, Mühle, Kürbisfeld, Hof), mitten im Fest brechen die Monster ein. Oben (Schwarm) ziehen die Gegner durch ein Weizenfeld mit verbrannten Halmen, Klauenspuren und umgestürztem Karren; unten (Kolonne) aus dem Fichtenwald mit tiefen Stampfern und zerschlagenen Kürbissen; Ziel ist das Dorftor mit Erntekranz und Wachen mit Heugabeln.

### Maße
- Koordinaten in Rahmen-px des Spiels: Feldursprung (50,50), Kachel 40, Kachel (c,r) liegt bei x=50+40c, y=50+40r. Szene-SVG viewBox "-340 -10 1580 680" (Inhalt gemalt von x -420 bis 1240, Hintergrund -700..1600); die Szene liest `src/svg-figure.js` ohne Verlust (nur path, ellipse, circle, rect, kein `<g>`, kein transform, kein Verlauf).
- Bildausschnitte: 1280x800 zeigt x -78..978, 1920x1080 und 2560x1440 zeigen x -137..1037, Handy 844x390 zeigt x -264..1164 (Höhe immer y 0..660). Das Dorf rechts (x ab 877) und der Wald links sind nur in den breiten Ausschnitten voll zu sehen; das Dorftor (x 870..960) ist ab 1280 zu sehen.
- Bauplätze: 55 Wegkacheln im Feld, 2 Fahnenkacheln, **56 blockierte Kacheln**, **167 Bauplätze** (Richtwert 150). Bauplätze mit Weg in der 8er-Nachbarschaft: 105 (vorher 107 mit den alten 4 Hindernissen). Keine blockierte Kachel liegt 4er-benachbart zum Weg; nur [2,8] und [11,4] berühren den Weg diagonal.
- **Hindernis-Kacheln (Spalte, Zeile), Entscheidung des Menschen** (`MAPS.fork.obstacles` ersetzt die heutigen `[10,1] [11,2] [15,11] [1,6]`, die entfallen; [1,6] liegt im Garbenfeld):
  - Windmühle: [12,0] [13,0] [12,1] [13,1]
  - Festscheune: [7,0] [8,0] [9,0] [7,1] [8,1] [9,1]
  - Eichen-Hain: [5,0] [6,0]
  - Strohballen-Turm: [2,0] [3,0]
  - Fachwerkhaus: [16,0] [17,0] [18,0]
  - Garbenfeld mit Vogelscheuche: [0,6] [1,6] [2,6] [0,7] [1,7] [2,7] [0,8] [1,8] [2,8]
  - Festbühne (Pavillon): [11,3] [12,3] [13,3] [11,4] [12,4] [13,4]
  - Festtafeln: [12,5] [13,5]
  - Marktplatz (Apfelstand, Brunnen, Bäckerstand): [6,7] [7,7] [8,7]
  - Apfelbaum: [1,9]
  - Kürbisfeld: [5,12] [6,12] [7,12] [8,12] [9,12] [5,13] [6,13] [7,13] [8,13] [9,13]
  - Bauernhof: [12,10] [13,10] [14,10] [12,11] [13,11] [14,11]
  - Heuwagen: [15,12] [16,12]
  - Als `obstacles`-Liste (Datei `zangenangriff-b-motion.json`, Schlüssel `hindernisse`, je Element) 56 Paare; Quelle `zangenangriff-b-quelle/boden.mjs` (`OBST`).
- Überstände: Dächer, Markisen, Baumkronen und das Bühnendach ragen höchstens 20 px nach oben über ihre blockierten Kacheln (Bühnendach bis y 146 über Zeile 2, Markisen und Hof-Dach bis 8 px), Heu auf dem Wagen bis 10 px. Das ist nur Zeichnung über Bauplätzen; Türme werden darüber gezeichnet.
- Wegfreiheit: der Weg bleibt unverändert; Gegner laufen auf den Mittellinien der Wegpunkte.

### Tokens
| Teil | Token / Wert |
|---|---|
| Boden oben (Stoppelfeld) | `#d9a94e`, Rost `#c08a3c`, Erde `#8a5a2b`, Licht `#e8bd62` / `#f2cf7c` |
| Boden unten (Herbstgras) | `#b3b45a`, `#a8a950`, Schatten `#868838`, Licht `#c6c566`, Wald-Moos `#76843a` |
| Weg | Belag `#e0b87f`, Licht `#e8c88e`, Rand `#7d5632`, Kontur `ink` (#2b1a10) |
| Laub | `#c9562f`, `#e0803a`, `#e8a93a`, `#f6c27a` |
| Kürbis | `#e8782a`, Licht `#f4a043`, Schatten `#b4521a`, Stiel `#6f7a30` |
| Holz / Dach / Putz | `#a8703a`/`#7a4d27`/`#6e4d2a`; Ziegel `#b9553a`/`#d97a52`/`#82301f`; Stroh `#e6c066`; Putz `#f1dcae`; Stein `#b9aa94` |
| Stoff | Rot `#c4452f`, Gelb `#f2c14e`, Moos `#6f8a3a`, Blau `#4a74d6`, Burgund `#8a3a3a` |
- Kernfarben (8): Stoppelgold, Herbstgras-Oliv, Wegsand, Laub-Rot, Laub-Orange, Kürbis-Orange, Holzbraun, Ziegelrot; Kontur immer `ink`. Fehlende Token: `neu:` `map-fork-b-*` je Farbe wie in der Tabelle (Werte stehen in `zangenangriff-b-quelle/lib-b.mjs`, Objekt `C`).

### Formen/SVG
- Szene und Bewegung: `zangenangriff-b-scene.svg` (aus `zangenangriff-b-quelle/scene.mjs`, Aufruf `node scene.mjs <szene.svg> <anims.json>`, danach `node motion.mjs <anims.json> zangenangriff-b-motion.json`), animierte Einzelteile in `zangenangriff-b-figures/` (Ursprung (0,0) = Anker), Positionen und Klassenwerte in `zangenangriff-b-motion.json`. Keine Pfadlisten hier.
- Props (Index 1, `src/props.js`, Herbst-Palette aus `MAPS.fork.theme.painted`): `laubbaum` (Eichen, Apfelbaum, Rand, mit Laubfarben 4 Sätze), `tanne` (Fichtenwald, Palette `#3f5a2c` bis `#b5c97a`), `fels` (Wald), `busch` (untere Randreihe), `zaun` (Kürbisfeld), `laterne` (Tag-Farbsatz, mit kleinem Lichthof: Bühne, Tor).
- Wiederverwendet (Index 2d Weihnachtsdorf `quelle-4/lib.mjs`): `Scene`, `rng`, `f`, `pl`; Idee `girlande` als `wimpel` (eigene Dreiecks-Variante); Licht-Höfe nach `halo` (Index 2d, gestapelte Ellipsen).
- Wiederverwendet (Index 2 Küstenwacht `figures/`): `rauch-faden`, `fahne-2`, `flamme`, `moewe` (als Krähe), `wanderer-1`, `wanderer-2`; Klassen `wave`, `spin`, `rise`, `flick`, `curl`, `gull`, `walk` aus `animationen.json` (unverändert).
- **Neue Teile (alle neu, Namen):** Pfad-Band mit gerundeten Ecken und wechselnder Breite (`centerline`/`edges`), Garbe, Strohballen, Kürbis (heil/zerschlagen, Kürbislaterne), Erntekranz, Wimpelkette, Klauenabdruck, Stampfer, Dorfbewohner (`person`, 9 Posen und Hüte), Fachwerkhaus, Windmühle, Festscheune, Strohballen-Turm, Eichen-Hain, Garbenfeld mit Vogelscheuche, Festbühne (Pavillon mit Musikanten), Festtafel (heil), umgestürzte Tafel mit Hund, Marktstand (Apfel, Brot), Brunnen, Apfelbaum mit Früchten, Kürbisfeld mit Zaun und Schubkarre, Bauernhof mit Hühnern, Heuwagen mit Kindern, Weizenfeld, Fichtenwald, zerbrochener Zaun, verbrannte Halme, umgestürzter Karren, Erntebaum (Dorfplatz), Dorfplatz-Tisch, Dorftor mit Wachen; animiert neu: `muehlenfluegel` (Klasse `spin`), `lampion` (Klasse `curl`).
- Erzählung: Fest (Bühne mit Fiedler, Trommler und jubelnder Tänzerin, Girlanden, Lampions, Tafel mit Kürbissuppe, Brot, Äpfeln) mitten im Angriff (umgeworfene Tafel, Hund holt die Wurst, Kinder verstecken sich im Heu, Bauern mit Heugabeln am Scheunentor, am Weizenfeld und am Tor, Erntehelfer und Holzfäller fliehen, Kürbis-Laternen leuchten weiter).

### Zustände
- Normal (Szene statisch plus Bewegung: Mühlenflügel dreht, Schornsteinrauch steigt (`rise`), Fahnen wehen (`wave`), Lampions schwingen (`curl`), Kürbislaternen flackern (`flick`), Krähen kreisen (`gull`), zwei Dörfler gehen (`walk`)). `prefers-reduced-motion`: alle stehen in der Anfangslage.
- Handy 844x390: ganze Karte sichtbar, kein Scrollen; Türme, Gegner und Balken liegen auf allen Wegnachbarn auf hellem Grund (Platzhalter-Bild).
- Kein Abdunkeln am Rand, keine Vignette, keine Flächenbeleuchtung; Licht nur als kleine Höfe an Laternen (Radius 6 bis 18 px, Deckkraft unter 0,25 je Schicht).
- Albtraum: entfällt in dieser Runde.

### Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | `MAPS.fork.obstacles` auf die 56 Kacheln oben (Spiel-Logik: Mensch entscheidet), `theme.painted.scene` auf neue Szene `fork-erntefest`, Rückfall-Palette bleibt |
| `src/scenes/fork-scene.js` (neu) | Szene-SVG wörtlich als String, wie `xmas-scene.js` |
| `src/painted-fork.js` (neu, nach Vorbild `painted-weihnacht.js`) | Bewegung nach `zangenangriff-b-motion.json`, keine Spiel-Logik |
| `tests/render.test.js` | Szene lesbar mit `parseFigure`, keine `NaN`, Positionen im Rahmen |
- Spiel-Logik und Balancing: die 56 Hindernisse ändern die Platzwahl (105 von 107 Wegnachbarn bleiben frei). Sims nur Leitplanke; Welle 20 ohne Lebensverlust muss mit optimalem Spiel gehen; Entscheidung nach Spieltest durch den Menschen.

### Tests
- Neu: Szene parst mit `parseFigure` (Elementzahl größer 3000, kein `NaN`, nur path/ellipse/circle/rect); `obstacles` liegen nicht auf Wegkacheln und nicht auf Fahnenkacheln, keine Doppelten; Anzahl Bauplätze mindestens 150.
- Bestehend: Logik-Tests zu `fork` ändern sich nur, wo sie die alten 4 Hindernisse nennen (Mensch entscheidet).

### Messbare Abnahme
- Screenshot `#game` bei 1280x800, 1920x1080, 2560x1440 und 844x390: ganze Karte (bei Handy Feld 20x14 vollständig), Wegbänder zusammenhängend, Wege laufen links und unten an den Bildrand, Ziel am Dorftor.
- Jede der 56 blockierten Kacheln liegt vollständig unter ihrem Bauwerk (Raster-Overlay der Fläche: rote Kacheln decken Gebäude); 167 Bauplätze.
- Türme (Platzhalter 28 px) auf allen 105 Wegnachbarn heben sich vom Boden ab (Bild der Fläche mit "Türme"), Lebensbalken lesbar.
- Szene-SVG höchstens 500 KB (heute 480 KB), Laden und Zeichnen ohne spürbaren Einbruch (Bildrate gleich der Karte Weihnachtsdorf).
- `npm test` grün; `npm run test:e2e` grün; Konsole ohne Fehler.
