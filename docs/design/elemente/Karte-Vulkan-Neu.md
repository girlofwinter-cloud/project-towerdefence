# Karte-Vulkan-Neu: Vulkan als "Der Drachenhort von Glutfels" (Glutabend), Variante 1, nur Normal
Brief: Auftrag Mensch 11.12. (kein Brief-Datei im Repo; Auflagen 11.12.: lebendiger Drache mit Feuer/Rauch, keine Häuser, nur Ruinen). Fläche: https://claude.ai/artifact/XYfiBhvRN18gHe6QBL1FUo (Main, Schalter Raster/Türme/Bewegung/Referenz heute). Weg (`MAPS.volcano.waypoints`), Fahnenkachel [0,9], Lava (Fluss, 4 Tümpel), Brücke [13,11], Modifikatoren (`enemySpeed` 1,15) unverändert. Albtraum: eigener späterer Auftrag. Stand: Branch agent/design-vulkan-neu, Runde 1. Ersetzt beim Einbau die Normal-Optik von `MAPS.volcano` (heute `theme.painted` ohne Szene, Lava aus `render-lava.js`/`PAINTED_STYLE.lava`).

## Story (Theme)
Im Glutabend liegt der Feuerberg still, nur die Lava rinnt. Der Drache **Glimmer** hortet seinen Schatz: er liegt auf dem Goldhaufen neben dem **Drachenmaul-Tor** (Steinbogen mit Hörnern und Zähnen, der Weg endet im Tor, dahinter glänzt Gold) und speit alle 10 s Feuer und Rauch. Von Westen ziehen Plünderer über den **Ascheweg** heran: vorbei am zerborstenen Eingangstor, einer Ruine der Aschenwacht, den Rippen eines Urdrachen und einer eingestürzten Schmiede. **Wo ein Drache wohnt, steht kein Haus (Mensch 11.12.):** nur Ruinen, Schatz, Drache, Lava, Fels, verkohlte Bäume; keine Fenster-, Laternen- oder Fackellichter. Tageszeit: Glutabend, weil nur Lava, Schatzglanz und das Drachenfeuer leuchten und der warme Basaltboden hinter Türmen hell lesbar bleibt (Lava-Orange hebt sich vom gedämpften Braun ab).
Erzählend dazugezeichnet (mit Namen): Glimmer (Drache), Drachenmaul-Tor, Der Hort (Schatzhügel mit Krone), Goldspur, Drachennest mit 3 Eiern, Drachenrippen, Ruine der Aschenwacht, Ruine der Aschenesse, Wächterfels mit Kiste, Der Glutberg, Feuerberg mit Glutsee (Rand), Obsidianspitzen, Basaltsäulen, Glutkristalle, zerborstene Torpfosten, umgestürzter Karren, Nordwand mit Lavafall.

## Maße
- Rahmen-px wie Eiswelt neu: Feldursprung (50,50), Kachel 40 (`TILE`), Kachel (c,r) bei x=50+40c, y=50+40r. Szene-SVG viewBox "-340 -10 1580 680" (Boden -700..1600 / -320..1000). Sichtbar: 1280x800 x -78..978, 1920x1080 und 2560x1440 x -137..1037, 844x390 x -264..1164, immer y 0..660. (Der Auftrag nannte "Kachel 64 px"; im Spiel gilt `TILE` 40, die Zeichnung folgt dem Spiel.)
- Eingang: Ascheweg läuft links bei y=510 (Zeile 11) aus dem Bild; Fahnenkachel [0,9] bleibt frei. Ziel: Weg biegt bei [16,3] nach rechts, verlässt das Feld bei x=850, endet im Drachenmaul-Tor (Bogen x 858..938, y 128..232, Weg endet bei x 930).
- Wegband: Halbbreite 19 +/- 3 px (`centerline`-Muster/`edges` aus Zangenangriff lib-b), `ink`-Kontur 3,6 px beidseitig, Füllung `#c2a58e`, Rand `#8a6b5a`, keine Mittel- oder Spurlinie (Mensch 11.12.: natürlich), nur Farbflecken, Steinchen und kurze Aschestriche.
- Lava (Spiel-Logik, nur Zeichnung): Fluss über die Kachelmitten Spalte 13, Sprung nach Spalte 12 in Zeile 5..8, läuft oben (Lavafall durch die Nordwand bei x 590) und unten aus dem Bild; Breite 29 px + Kruste 3 px + `ink` 2,5 px bleibt innerhalb der Kachelspalte (+/- 21 px). Tümpel (231,330) 31x66, (428,390) 32x33, (751,350) 32x33. Brücke `bruecke` (Prop, Steinfarben) 62 px breit auf (590,510), Maßstab 0,6. Alle Lavakacheln liegen frei von Deko; Glühen (halbtransparent, r <= 36 px) nur an der Lava selbst.
- **Hindernis-Kacheln (Spalte, Zeile), 54 Stück** (heute 3: [1,8], [7,1], [18,8]); Quelle `OBST` in `vulkan-quelle/boden.mjs`, Feld `hindernisse` in `vulkan-motion.json`. Vorschlag `obstacleGroups`, `obstacles` = Vereinigung. **Die Logik entscheidet der Mensch nach dem Spieltest.**

| Gruppe | Kacheln | Fußpunkt (Rahmen-px) | Aufbau / Überhang |
|---|---|---|---|
| Der Glutberg (Vulkankegel mit Krater) | [5..8,0..1] (8, darunter [7,1] von heute) | Fuß y 126, x 240..422 | Krater (330,17), Spitze y 4, Rauch zwei Fäden; Überhang je 12 px seitlich |
| Ruine der Aschenwacht | [0..1,2..3] | Turmstumpf Fuß y 206, x 60..130 | bis y 134, Mast bis y 114 |
| Drachenrippen | [6..8,4..5] | Boden y 276, x 290..410 | Schädel links, 5 Rippenbögen, Wirbelsäule, bis y 240 |
| Der Alte Brandbaum | [1,8] (von heute) | (110,404) | Prop `kahlbaum`, Maßstab 0,58, Krone bis y 357 |
| Basaltsäulen | [14..15,5..6] | Boden y 316..326 | 8 Säulen bis y 268 |
| Glutkristalle | [11..12,9..10] | Boden y 482 | 6 Props `kristall` (rot), Hof r 40 |
| Obsidianspitzen mit Schlot | [17..18,0..1] | Fuß y 124..128 | 6 Spitzen bis y 50, Rauchfaden aus dem Schlot (797,121) |
| Der Hort (Schatzhügel) | [18..19,4..5] | Fuß (812,288) | Münzhügel rx 44 bis y 226, Krone, Kiste, Edelsteine, 5 Glanzpunkte |
| Wächterfels mit Kiste | [18,8] (von heute) | (792,407) | Fels bis y 377, Kiste offen |
| Drachennest | [0..1,12..13] | Mitte (90,584) | Reisigring rx 41, 3 Eier |
| Ruine der Aschenesse | [5..7,12..13] | Fuß y 608 | zwei Mauerreste, Essenbogen, Balken, Amboss, kalt (kein Licht, kein Rauch) |
| **Glutsee (Hindernis-See, KEINE Spiel-Lava)** | [18..19,11], [17..19,12..13] (8) | Mitte (852,576), rx 128, ry 68 | Lava-Optik mit Steinring und Goldglanz am Ufer, ruhig; nur Zeichnung und Hindernis, kein Lava-Schaden; Logik entscheidet der Mensch (evtl. später echte Lava); gespeist vom Lavastrom des Feuerbergs (nur Rand, x > 850, berührt keine Feldkachel) |
- Keine Hindernis-Kachel liegt auf Weg, Fahne [0,9] oder Lava. **Bauplätze: 280 - 46 Weg - 54 Hindernisse (inkl. 8 See) - 19 Lava (15 Fluss ohne Brücke, 4 Tümpel) - 1 Fahne = 160** (Richtwert 150 eingehalten; vorher 211). Freie Kacheln tragen nur flache Bodenmalerei (Tupfer r <= 2,5 px, dunkle Haarrisse, Aschestriche, matte Glutpünktchen r <= 2,2).
- Im Rand (nie auf Bauplätzen): **Drache Glimmer** auf eigenem Goldhaufen bei x 825..1010, y 190..335 rechts vom Tor (Bauplatz [19,5] ist Hort-Hindernis, kein Überlapp mit freien Kacheln); Feuerberg (Massiv x 868..1264, Krater (972,20)) mit Lavastrom (x 944..1016, nur Rand, berührt keine Feldkachel) die Flanke hinab bis in den Glutsee im Feld (nur Zeichnung, Spiel-Lava ist ausschließlich die Fluss-/Tümpelkachel-Liste); träge animiert über `effekte.lavaGlint` (Strähnen 1 und 2); Nordwand (Fuß y 36..46) mit Lavafall bei x 590; links verkohlte Bäume, Felsen, zerborstene Torpfosten (-26,478/544), umgestürzter Karren (-88,584); unten Felsen und kahle Bäume, vereinzelt rote Kristalle.
- Handy 844x390: gleiche Szene; HUD links verdeckt Teile des Eingangs (bekannte Schwäche aller Karten).

## Tokens
Palette (8 Kernfarben): Basalt-Boden `#5d4640` (hell `#765a51`, dunkel `#47342f`), Ascheweg `#c2a58e`, Lava `#ff7a1f` (Kern `#ffc23a`, heiß `#ffe58a`, Rand `#e0541a`), Glut `#ff5a1a`, Gold `#f2c14e`, Drachenhaut `#d4503a`, Fels `#7b6a66`, Kontur `ink` #2b1a10. Code: `C` in `vulkan-quelle/lib.mjs`.

| Teil | Token | Wert |
|---|---|---|
| Boden 3 Stufen | `map-volcano-1/-2/-3` (neu, Szene malt Flecken) | #765a51 / #5d4640 / #47342f; Haarrisse #382826; Aschetupfen #8a7c78 |
| Weg | `map-volcano-path-*` (neu) | Füllung #c2a58e, hell #dcc6b0, Rand #8a6b5a, dunkel #5f4639, Kontur `ink` |
| Lava | `lava / lava-core / lava-hot / lava-crust / lava-plate` (vorhanden) | #ff7a1f / #ffc23a / #ffe58a / #2a1a17 / #4a2a22; dazu neu `map-volcano-lava-edge` #e0541a |
| Glut (Halo) | `nm-lava-glow` (vorhanden) | #ff5a1a, Deckkraft 0,09..0,14 |
| Fels, Basalt | `map-volcano-rock-*` (neu) | #7b6a66 #a69590 #54453f #3b2d2a; Basalt #4a3a38 / #6a5654 |
| Ruinenstein | `theme.painted.stone` (vorhanden) | #a89890 #7d6e68 #54463f, hell #cdbfb6 |
| Brücke (Stein) | `map-volcano-bridge` (vorhanden) | #9a8a80, #6a5a52, #3a2c28, #54463f |
| Gold, Schatz | `treasure-*` (neu) | #f2c14e hell #ffe27a dunkel #b9851d, tief #7a5410; Rubin #d83a4a |
| Drache | `dragon-*` (neu) | Haut #d4503a hell #ee7a56 dunkel #9a3326; Bauch #f2c98a; Knochen #e8dcc2 #b5a488 |
| Verkohlter Baum | `kahlbaum` (Prop, vorhanden) | Stamm #241a18 / #3a2a26 |
| Schatten | `shade` | rgba(30,12,10,.34) |
- Kontrast gemessen (WCAG-Formel) Weg #c2a58e zu Boden #5d4640 = 3,75:1, zu Boden hell #765a51 = 2,71:1 (Pflicht >= 1,5); Türme (Sand #d8c08a) zu Boden 4,9:1; dazu `ink`-Kontur beidseitig. Lava #ff7a1f zu Boden #5d4640 = 3,33:1, gesättigt orange gegen gedämpftes Braun, einzige Fläche in diesem Orange (Tümpel, Fluss, Krater, Glutsee, Rauch-/Feuerfarben nur an Drache und Kratern).
- Kein Abdunkeln am Rand, keine Vignette, kein Flächenlicht (nur kleine Höfe an Lava, Kristallen, Schatzglanz).

## Formen/SVG
- Quelle der Wahrheit: `docs/design/export/vulkan/vulkan-scene.svg` (statisch, 2059 Elemente path/ellipse/circle/rect, kein `<g>`/`<use>`/Filter, `parseFigure` liest alle 2055 ohne Verlust, kein NaN/undefined), `vulkan-motion.json` (Klassen, 9 Figuren, 50 Positionen, Lava-Glanzlinien, Lichter, Effekte, Hindernisse), `vulkan-figures/*.svg` (9 Teile, viewBox -70 -70 140 140, Anker (0,0)), Generator `vulkan-quelle/` (`node export.mjs <ordner>` baut Szene, Figuren, motion.json; `build-dc.mjs` die Fläche; Prüfbilder `vorschau.mjs`, `comp.mjs`, `snap.mjs`; Vorschauen `vulkan-vorschau/`).
- Spiel zeichnet bei dieser Szene Boden, Weg, Hindernisse, Bäume, Deko, Brücke und **auch die Lava** NICHT selbst (die Szene malt sie; `render-lava.js` darf nur das Glühen ("pulse") oder gar nichts über der Szene zeichnen, sonst doppelt); Lava-Schaden, Überhitzen und Kachellogik bleiben unberührt. Wellenfahne [0,9] bleibt Overlay. Muster: `meadow`/Eiswelt (`noCastle`).
- Props (Index 1): `kahlbaum` (Brandbäume, Rand), `fels`-artige Brocken (eigene Form `brocken`, nicht das Prop, weil Basaltfarbe), `kristall` (rot), `bruecke` (Stein). Aus Index 2: `rauch-faden` (Küstenwacht), Muster `flacker`/`glitzer` (Eiswelt 2h `eisglitzer` als `gold-glanz`).
- **Neu (Quelle `vulkan-quelle/`):** Hindernisse `glutberg`, `ruine` (Aschenwacht), `rippen`, `brandbaum`, `saeulen`, `kristalle`, `obsidian`, `hort`, `waechter`, `nest`, `esse` (Ruine); Rand `feuerberg` mit Drachenmaul-Tor, `glutsee`, `nordwand` mit Lavafall, Torpfosten, Karren, Goldspur; Bausteine `blob`, `rpoly`, `brocken`, `muenzen`, `kiste`, `gem`, `edgesN` (lib.mjs/boden.mjs); Figuren `drache-koerper`, `drache-kopf`, `drache-schwanz`, `drache-fluegel`, `feuer-stoss`, `rauch-puff`, `glut-funke`, `gold-glanz`; Klassen `atmen`, `kopf`, `schwanz`, `fluegel`, `feuerstoss`, `puff`, `funke`.
- Außenrand: oben Nordwand, links Aschenöde (kahle Bäume, Felsen), links unten Karren, unten Felsen, rechts Feuerberg mit Tor, Drache, Goldspur und Glutsee (sparsam; Großes nur im Rand). Nichts Hohes auf Bauplätzen außer den Hindernis-Gruppen.

## Zustände
- Normal; Bewegung (Klassen in `vulkan-motion.json`):
  - **Drache Glimmer** (Teile in der Reihenfolge schwanz, fluegel, koerper, kopf, feuer-stoss, rauch-puff; Positionen in `positionen`, Daten in `drache`): `atmen` (Körper, 3,6 s), `kopf` (10 s: hebt sich bei 8 %, Feuer, senkt sich bei 38 %), `schwanz` (3,4 s), `fluegel` (5 s), **Feuer-Takt** `feuerstoss` (Periode 10 s, sichtbar ca. 3 s ab 6 %, Mundpunkt (947,249), Richtung -80 Grad (fast senkrecht, Figur-Maßstab 0,8), Länge 56 px, bei 1280 voll sichtbar (Flammenspitze x ca. 975), Maßstab 0,2 -> 1), `puff` (zwei Rauchwölkchen, zweite um 4,5 s versetzt).
  - Lava träge: `effekte.lavaGlint` (4 Strähnen, gestrichelte helle Linien, Strichversatz 7 bis 14 px/s nach Süden, innerhalb der Lavabreite); `funke` Glutfunken an 12 Positionen; `rise` Rauch aus 5 Kratern und Schloten; `glitzer` Schatzglanz an 14 Stellen.
- `prefers-reduced-motion`: alle Figuren stehen in der Anfangslage (Feuer, Rauch, Funken, Glitzer entfallen, Lavalinien stehen). Handy 844: Glitzer und Funken jede zweite Position.
- Türme und Gegner liegen über der Szene, kein eigener Zustand der Karte. Der Feuerstoss ist reine Optik, trifft nichts, liegt im Rand.

## Was der developer codet (Feuer-/Rauch-Takt und Rest)
- `src/scenes/volcano-scene.js` (`VOLCANO_SCENE` = String aus `vulkan-scene.svg`), `src/painted-volcano.js` (Muster `painted-meadow.js`): Figuren aus `vulkan-motion.json` zeichnen, `VOLCANO_MOTION` in `config.js`. **Takt:** `t = (Zeit + phase_s) mod periode_s / periode_s`; `feuerstoss`: Deckkraft/Maßstab nach Tabelle (0-6 % 0, 6-20 % wachsen, 20-30 % flackern, 30-40 % abklingen); `kopf` Drehwinkel nach Tabelle; `puff` je Wolke wie `rise` nur im Fenster 5-45 %. Reihenfolge: Szene, Figuren, dann Türme/Gegner/Balken. Lava-Glanzlinien als `setLineDash` mit wanderndem `lineDashOffset`. Kein Flächenlicht, Feuer nur als Figur (kein Licht auf Bauplätzen).
- `src/config.js`: `MAPS.volcano.theme.painted = { ...bisheriges, scene: 'volcano', noCastle: true }`; `obstacles`/`obstacleGroups` nach Mensch-Entscheid (Vorschlag 54 Kacheln, Quelle `hindernisse`); `obstacleReason` "Hier steht eine Ruine, ein Fels oder ein Hort".
- Bestehende Lava-Darstellung (`render-lava.js`, `PAINTED_STYLE.lava` in `render-painted.js`) bei Szene abschalten, Logik (`lava`, `lavaRiver`, `bridges`) unverändert.

## Tests (Vorschlag)
- `tests/render.test.js`: `VOLCANO_SCENE` parst mit `parseFigure` ohne Verlust (2059 Elemente), kein NaN/undefined; keine Hindernis-Kachel auf `flagTiles`, Weg oder Lava; Bauplätze >= 150; jede Figur der motion.json existiert als Datei; Positionen im viewBox; Positionen von `drache` (Mund) nicht über freien Bauplätzen (x > 850 oder Hindernis).
- Bestehende Tests `game.test.js` (volcano, perfektes Spiel mit kühlen Plätzen), `albtraum-randfaelle.test.js`: laufen weiter, solange `obstacles` unverändert; mit 46 Kacheln neu zu prüfen (Mensch).

## Messbare Abnahme
- Screenshot `#game` bei 1280x800, 1920x1080, 2560x1440, 844x390: Eingang (Fahne [0,9], Weg links), Ziel (Drachenmaul-Tor, Drache, Hort) und alle Wegecken ohne Lücke in der Wegkontur; kein dunkler Rand.
- Alle 19 Lavakacheln sind Lava (orange mit Kruste), Brücke [13,11] liest sich als Steinbrücke; keine Deko liegt auf Lavakacheln.
- Auf jeder Wegnachbar-Kachel ein Turm: Turm, Reichweite, Lebensbalken lesbar (Prüfbilder `vulkan-vorschau/tuerme-*.jpg`).
- Weg zu Boden >= 1,5:1 (gemessen 2,71 bis 3,75).
- `vulkan-scene.svg`: 2059 Elemente = `parseFigure` 2055; `grep -c "NaN\|undefined"` = 0.
- 160 freie Bauplätze (Zählung `motion.json` `bauplaetze`); Welle 20 ohne Lebensverlust: Spieltest des Menschen.
- Feuerstoss alle 10 s, nie über Bauplätzen; `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
- Keine Häuser, Fenster-, Laternen- oder Fackellichter in der Szene.

## Ebenenreihenfolge Lava und Brücke (Runde 5c)
- Von unten: (1) `vulkan-scene.svg`, (2) Fließanimation `effekte.lavaGlint` (straehnen, lavaBaender, einlauf), (3) `vulkan-bruecke.svg` (gleiche viewBox, deckt Brückenkachel [13,11] samt Geländern), (4) Figuren, (5) Türme, Gegner, Balken. Festgehalten in `vulkan-motion.json` Feld `ebenen`.
- Bänder und Strähnen laufen unter der Brücke durch und sind dort verdeckt; keine Aussparung nötig. Weg-Rand und Kristalle liegen nicht auf der Lavabahn (geprüft, keine Überlappung).
- Stromeinlauf in den Glutsee: Strom gleich breit bis in die Seefläche, Ringe (`glut-ring`) exakt bei [951,558].
