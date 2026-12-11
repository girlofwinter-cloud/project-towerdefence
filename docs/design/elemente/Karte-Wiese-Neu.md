# Karte-Wiese-Neu: Wiese als Frühlingsmorgen in Lindenbach ("Aufbruch"), Variante 1
Brief: `docs/design/briefs/wiese-neu.md`. Fläche: https://claude.ai/artifact/8KK54G2m4TJ84E4NYb815h (Titel "Wiese neu – Variante 1"). Weg (`MAPS.meadow.waypoints`), Fluss, See, Brücke [1,2], Wellenfahne [0,3] unverändert. Albtraum: eigener Auftrag, nicht Teil dieser Vorlage. Stand: Branch agent/brief-wiese-neu, Runde 1.

## Story (Theme)
Frühlingsmorgen in Lindenbach: Heute bricht die erste Karawane des Jahres zur Frühlingsmesse auf, die Planwagen stehen schon am Lindentor (Ziel). Aus dem Nebelmoor im Westen kommen Kobolde über den Handelsweg: Koboldsteine, Warntafel mit Koboldgesicht, Pilzring, ein umgekippter Bäckerkarren mit verstreuten Brötchen und der fliehende Bäckerjunge zeigen den Eingang. Wer das Tor hält, lässt die Karawane sicher aufbrechen.

## Maße
- Rahmen-px: Feldursprung (50,50), Kachel 40, Kachel (c,r) liegt bei x=50+40c, y=50+40r. Szene-SVG viewBox "-340 -10 1580 680" (Inhalt x -420..1290, Boden -700..1600 / y -320..1000). Sichtbar: 1280x800 x -78..978, 1920x1080 und 2560x1440 x -137..1037, 844x390 x -264..1164, immer y 0..660.
- Eingang: Weg läuft links bei y=150 (Zeile 2) aus dem Bild (Szene bis x -700). Ziel: Weg endet rechts auf dem Dorfplatz (Ellipse Mitte 958/510, 62x40) hinter dem Lindentor; die Gegner verlassen das Feld bei x=850 (Tor).
- Wegband: Halbbreite 19 +/- 3 px, `ink`-Kontur 3,6 px beidseitig, Rand `#8f5f34`, Füllung `#e8c58a`/`#e3bf82`, Steinchen, Fußspuren, Grasfransen; kein Mittelstreifen.
- Nichts Hohes auf Bauplätzen außer den 17 Hindernis-Kacheln: Im Feld liegen sonst nur flache Bodenmalerei (Tupfer, Gras, Blümchen r <= 2,3 px). Aufbauten der Hindernisse ragen nach oben in den Rand (Mühle, Linde) bzw. leicht über Nachbarkacheln (Linde ca. +-35 px seitlich, Kirschbaumkrone bis y 480).
- Hindernis-Kacheln (Spalte, Zeile), 17 Stück (vorher 2: [8,1] Fels, [12,12] Baum):
  - Findling mit Wegweiser (neu gedeutet aus Fels): [8,1]
  - Lindenbach-Wassermühle: [2,0] [3,0] [2,1] [3,1] (Fuß y 128 am Weg, Mühlrad bei (118,97) über dem Fluss)
  - Lindenmutter (große Linde mit Schaukel, Bank): [14,0] [15,0] [14,1] [15,1] (Fuß (650,126))
  - Bienenstand: [18,6] (Fuß (792,326))
  - Kirschbaum in Blüte (aus dem Baum [12,12]): [12,12] (Fuß (550,566))
  - Schafkoppel (Zaun, 3 Schafe, Lamm): [7,12] [8,12] [7,13] [8,13] (Fläche x 330..410, y 530..610)
  - Torturm (Lindentor Nord): [19,10] (Fuß (836,488), Turm bis y 332)
  - Wachhaus (Lindentor Süd, niedrig, Dach endet y 532): [19,12] (Fuß (836,568))
  Keine Kachel liegt auf Weg, Wasser oder [0,3]. Vorschlag `obstacleGroups` wie Weihnachtsdorf (`XMAS_OBSTACLE_GROUPS`): Namen oben, `obstacles` = Vereinigung; Quelle `OBST` in `quelle/boden.mjs`, auch in `wiese-v1-motion.json` Feld `hindernisse`.
- Bauplätze: 280 - 39 Weg (im Feld) - 13 Wasser (Fluss 5 + Brücke ausgenommen, See 8; Brücke [1,2] ist Weg) - 17 Hindernisse = **211 freie Bauplätze** (vorher 225; Richtwert 150 aus dem Brief eingehalten). Leichteste Einstiegskarte bleibt; Spieltest und Balancing-Entscheid beim Menschen, Sims nur Leitplanke, Welle 20 ohne Lebensverlust muss mit optimalem Spiel gehen.
- Handy 844x390: gleiche Szene, HUD links verdeckt Teile des Eingangs (wie bei den anderen Karten, bekannte Schwäche).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Boden Verlauf oben links -> unten rechts | `theme.painted.ground` (Rückfall, PAINTED_PALETTE) | #9bd25a / #6aa83f / #3f7a35; Szene malt #86c64c Grund mit Flecken #a6dc6a, #c6ee8a, #66a840, #468a38 |
| Weg | `map-meadow-path-*` (neu) | Rand #8f5f34 / Füllung #e3bf82, #e8c58a / Licht #f0d6a0 / Kontur `ink` #2b1a10 |
| Wasser | `map-meadow-water-*` (neu) | #47b2dc / hell #94dff2 / tief #2c88ba / Ufer #efdda6 |
| Laub | `theme.painted.round`, `pine` | Krone #3f9a3f #58b24e #b6e276; Blüte rosa #e88aa8 #f6aec6 #ffe3ec, weiß #dfe9d0 #f3f7e9 |
| Holz, Putz, Dach | `lindenbach-*` (neu) | Holz #a8703a / #7a4d27 / #c88a4c; Putz #fbf0d6 / #e0cfa6; Dach rot #c8553d / #e27a5a / #8e3a2a, blau #5f7fa8 |
| Stein, Stroh, Wolle | `lindenbach-*` (neu) | Stein #cbc3b0 / #8f8872; Stroh #e6c066; Wolle #fffaf0 |
- neu: Tokens der Zeilen "neu" tragen die genannten Hex-Werte ein (Namen nach Konvention `map-<karte>-<teil>`); Kontur überall `ink` (#2b1a10).
- Kernfarben (8): Frühlingsgrün #86c64c, Weg #e3bf82, Wasser #47b2dc, Dachrot #c8553d, Putz #fbf0d6, Blütenrosa #f4a3bd, Holz #a8703a, `ink` #2b1a10.
- Kontrast gemessen am Bild: Wegmitte #e3bf82 zu Boden #86c64c ca. 1,6:1, dazu `ink`-Kontur beidseitig; Türme, Gegner, Lebensbalken, Reichweiten im Spiel mit allen Wegnachbarn bestückt gut lesbar (`vorschau/final-alle-*.png`, Gegner auf Wegkacheln `final-few-*.png`).
- Kein Abdunkeln am Rand, keine Vignette, kein Flächenlicht (nur kleine weiche Sonnenflecken op 0,13 und Morgendunst-Tupfer über Wasser op 0,3).

## Formen/SVG
- Quelle der Wahrheit: `docs/design/export/wiese/wiese-v1-scene.svg` (statisch, 378 KB, ca. 3500 Elemente: path/ellipse/circle/rect, kein `<g>`/`<use>`, `parseFigure` liest ohne Verlust, kein NaN/undefined), `wiese-v1-motion.json` (Klassen, Figuren, 92 Positionen), `wiese-v1-figures/*.svg` (12 Teile, viewBox -70 -70 140 140, Anker (0,0)), Generator `wiese-v1-quelle/` (`node scene.mjs <svg> <anims.json>`, `figuren.mjs`, `motion.mjs`). Der developer codet nur Bewegung und Logik (Muster `painted-coast.js`, Eintrag `theme.painted.scene` in `MAPS.meadow`, Szene unter `src/scenes/meadow-scene.js` wie `coast-scene.js`, `SCENES` in `painted-pirates.js`).
- Spiel zeichnet bei dieser Szene Fluss, See, Brücke, Hindernisse, Bäume, Burg und Fahne NICHT selbst (`noCastle`, Wasser/Brücke aus der Szene); die Wellenfahne [0,3] bleibt Spiel-Overlay. Prüfbild: `quelle/shoot.mjs`.
- Props (Index 1): `laubbaum` (Randreihe, Kirschbaum mit Rosa-Farbsatz, Weißblüher, Krone der Lindenmutter als eigener gemalter Kronenaufbau), `tanne` (Rahmenwald), `busch`, `farn`, `fels` (Findling, Randfelsen). Farbsätze über `prop()` in `quelle/lib.mjs` (Frühling).
- Wiederverwendet (Index 2, Küstenwacht `figures/`): `rauch-faden` (Mühle, Häuser; rise), `moewe` als Schwalbe (gull), `glitzer` (Wasserglanz, Tau; glitzer). Wiederverwendet aus Zangenangriff-Erntefest (Index 2e): `haus()` aus `objekte.mjs` (3 Häuser mit Frühlingsfarben, Läden grün/rot/blau, ohne Erntekranz), `person()`, `wimpel()`, `tuft()`, `centerline()/edges()` (Wegband), `claw`-Spuren, Weihnachtsdorf `Scene`.
- Neue Teile (alle "neu", Quelle `quelle/objekte.mjs`, `rand.mjs`, `figuren.mjs`):
  - Hindernisse: `findling` (Fels mit Wegweiser), `muehle` (Wassermühle, Fachwerk, Steinsockel, Mehlsäcke, Wassertrog) + animiert `muehlrad`, `linde` (Lindenmutter mit Stammhöhle, Vogelhaus, Bank) + animiert `schaukel`, `bienenstand` (3 Bienenkörbe auf Holzbock) + animiert `biene`, `kirsche` (Kirschbaum mit Blütenblättern am Boden) + animiert `blatt`, `koppel` (Zaun, Schafe, Lamm, Trog), `lindentor` = `torturm` + `wachhaus` (Banner mit Lindenblatt) + animiert `fahne-linde`.
  - Erzählstücke im Rand: `menhir` (Koboldstein mit Zeichen, 2x), Warntafel mit Koboldgesicht, `pilz`-Ring, umgekippter Bäckerkarren mit Brötchen, Bäckerjunge (person run), Hasen, Spuren (claw), `planwagen` (2, Karawane) mit `ochse` (2), Bäckerstand mit Markise, `brunnen`, Gemüsebeet mit Vogelscheuche, Kisten und Fässer, Wimpelketten (Frühlingsfarben), Steg mit Ruderboot und Angler, Schilf, Seerosen; gemalte `bruecke` (Holz, Planken quer, Geländer, Steinfüße; ersetzt die Prop-Brücke).
  - Animiert (neue Figuren): `muehlrad`, `schaukel`, `fahne-linde`, `ente`, `schmetterling-rosa`, `schmetterling-gelb`, `biene`, `blatt`, `libelle`.
- Außenrand (Index 3 Regel "Großes nur im Rand"): oben dichte Baumreihe mit Blütenbäumen (y 14..48), links Wald (x < 40) mit Eingangs-Bereich frei, unten Baum-/Buschreihe (y 656..670), rechts Dorf Lindenbach x 850..1060 (3 Fachwerkhäuser, Karawane, Brunnen, Stand, Platz) und Wald ab x 1100; Wald endet nie in dunklem Rand.

## Zustände
- Normal; Bewegung: je Klasse siehe `wiese-v1-motion.json`: `spin` Mühlrad 14 s, `swing` Schaukel 3,2 s (+-9 Grad um die Aufhängung), `wave` Torfahne 1,2 s, `rise` Rauch 6 s, `drift` Enten 9 s, `gull` Schmetterlinge und Schwalben 9 s, `summ` Bienen und Libellen 1,6 s (Radius 5 px), `blatt` Blütenblätter 7 s, `glitzer` Wasserglanz und Tau 3 s. Neue Klassen `swing`, `summ`, `blatt` sind in der motion-Datei beschrieben (Werte nach Fläche).
- `prefers-reduced-motion`: alle Figuren stehen in der Anfangslage; Glitzer, Blätter, Schmetterlinge entfallen. Handy 844: Bewegung unverändert, Glitzer darf auf Handy halbiert werden (Performance).
- Wellenfahne [0,3]: wird vom Spiel gezeichnet (steht im Fluss, kein Bauplatz). Türme/Gegner liegen über der Szene; Tür des Torturms ist nur Deko (kein Zustand).
- Kontrast Text: entfällt (Karte enthält keinen Text; Torbanner und Warntafel nur Zeichen).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/meadow-scene.js` | neu: `MEADOW_SCENE` (SVG-String aus `wiese-v1-scene.svg`) |
| `src/painted-pirates.js` (oder `painted-meadow.js` nach Muster `painted-coast.js`) | `SCENES.meadow`, Figuren aus `wiese-v1-motion.json` animieren (Klassen) |
| `src/config.js` | `MAPS.meadow`: `obstacles` (17 Kacheln, Gruppen), `theme.painted: { scene: 'meadow', noCastle: true, ... }`, `MEADOW_MOTION` (Klassenwerte), Rückfall-Palette bleibt; `paintedWater` entfällt für die Szene (Wasserkacheln unverändert) |
| `src/render-painted.js` | Wasser/Brücke/Burg/Fahne bei Szene nicht doppelt zeichnen (wie `coast`) |
| `tests/` | siehe Tests |
IDs und Klassen, die bleiben müssen: `#game`, Karten-ID `meadow`, `flagTilesOf` [[0,3]], `MAPS.meadow.waypoints`, `river`, `lake`, `bridges`, `water`.

## Tests
- Bleiben unverändert grün: `tests/game.test.js` Z.875 (Hindernis-Größe gleich Konfiguration), B-103 (Z.881, mit `obstacleGroups` als Ausnahme von "2 bis 4"), Weg- und Wasser-Tests, perfect/Balancing (`test:balance`, nur Leitplanke).
- Mensch entscheidet: Spiel-Logik (neue Hindernisse), Balancing-Messung der Wiese (Welle 20 ohne Lebensverlust mit optimalem Spiel, Skript `goldSearch`).
- Neu: `tests/render.test.js` Szene parst (`parseFigure(MEADOW_SCENE)` >= 3000 Elemente, kein NaN); `tests/decor.test.js`: kein Hindernis auf Weg/Wasser/Fahne, Anzahl 17; `tests/painted.test.js`: Figuren-Positionen der motion-Datei liegen im viewBox, Figurnamen existieren.

## Messbare Abnahme
- 17 Hindernis-Kacheln wie oben, keine auf `path`/`water`/[0,3]; freie Bauplätze = 211 (Skript `quelle/shoot.mjs` meldet "Bauplätze 211").
- Screenshots 1280x800, 1920x1080, 2560x1440, 844x390 mit Türmen auf allen Wegnachbarn und Gegnern auf dem Weg: Türme, Balken, Reichweiten sichtbar; Beispiele `vorschau/final-alle-*.png`.
- Weg gegen Boden: `ink`-Kontur vorhanden (Zoom `vorschau/eingang.png`, `tor.png`); Eingang (Koboldsteine, Warntafel, Wellenfahne) und Ziel (Lindentor, Banner, Karawane) auf den ersten Blick erkennbar.
- Kein Randabdunkeln: Mittelwert-Helligkeit der äußeren 50 px >= Mittelwert Feld - 5 % (Screenshot-Messung).
- Dateigröße Szene <= 450 KB, Zeichenzeit je Frame gegenüber heutiger Wiese höchstens +2 ms (Szene wird einmal je Größe gerastert, wie `coast`).
- `npm test` grün, Konsole ohne Fehler.
