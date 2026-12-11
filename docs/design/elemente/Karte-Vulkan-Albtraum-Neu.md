# Karte-Vulkan-Albtraum-Neu: Vulkan im Albtraum "Der Drache ist erwacht" (Verbrannte Erde und Asche), Variante 1
Brief: `briefs/vulkan-neu.md`. Fläche: https://claude.ai/artifact/XYfiBhvRN18gHe6QBL1FUo (Board "Albtraum", Schalter Referenz Normal). Delta auf `Karte-Vulkan-Neu.md`: gleiche Szene, gleicher Weg, gleiche Wegpunkte, Spiel-Lava (Fluss, Tümpel, Brücke [13,11]), Fahne [0,9], Raster und Rand. Index 2k.

## Story
Glimmer ist erwacht (Runde A2): aufgerichtet, brüllend, 35 % größer als Normal, kräftiges Glutrot mit Rim-Light, Glutbauch, leuchtend gelbe Augen; sein Feuer brennt die Ruinen nieder. Der Boden ist verbrannte Erde: graue Ascheschichten, Aschehaufen mit Glutnestern, verkohlte Stümpfe, Aschewolken und Ascheregen (Auflage Mensch: "mehr nach verbrannt und asche"). Der Schatz ist verdorben (Fluchgold, grün). Gefällte Ritter (Gerippe mit rostigem Schwert), Schädel und Knochen liegen im Rand, im Dunkel glühen Augenpaare, Asche fällt. Keine Häuser, nur Ruinen (Mensch 11.12.).

## Maße und Zustände
- Rahmen, Kachel 40, Feldursprung (50,50), Sichtfenster, Hindernis-Kacheln (54) und Bauplätze (160) **wie Normal**; Liste in `Karte-Vulkan-Neu.md`. Keine neuen Hindernisse.
- Szene `export/vulkan-albtraum/vulkan-albtraum-scene.svg` (2366 Elemente, parseFigure lossless, NaN/undefined 0), Brücke `vulkan-albtraum-bruecke.svg` (eigene Ebene), Bewegung `vulkan-albtraum-motion.json` (97 Positionen, 13 Figuren), Figuren `vulkan-albtraum-figures/`. Generator `vulkan-albtraum-quelle/` (`node albtraum.mjs ..`, dann `node motion.mjs ..`, je im Quelle-Ordner).
- Delta-Teile (Rahmen-px): flache Glut-Höfe unter Weg und Objekten (Glutsee (852,576), Drache (880,290), Deckkraft 0.1), Rußflecken nur im Außenrand, 12 Risse nur im Außenrand (Deckkraft 0.8, dünn, nur die Lavaflüsse leuchten voll), 3 Gerippe (-170,270), (1000,628), (40,650), 7 Schädel mit Knochen im Rand, Brandspuren und Glut auf den Ruinen Aschenwacht (x 50..130, y 130..210) und Aschenesse (x 250..370, y 530..610) (beide Hindernis), Fluchgold-Glimmen am Hort (810,292).
- Figuren neu: `augenpaar-glut` (14 Positionen, Klasse `blink`, davon 2 auf Hindernissen), `asche-flocke` (16, Klasse `fall`, nur Außenrand x<30 oder x>880), `flamme-glut` (4 auf den brennenden Ruinen, Klasse `flacker`). Übernommen und nachtgegradet: Drache (Teile 12 % größer, Feuerstoss Maßstab 0.95, Richtung -80 Grad, Mund (947,249), bei 1280 voll sichtbar), `glut-funke` (+8 Positionen), `gold-glanz`, `rauch-faden`, `rauch-puff`, `glut-ring`.
- Lavastrom Feuerberg zum Glutsee und Fließanimation `lavaGlint` wie Normal (Strom gleich breit, mündet nahtlos, Ringe bei (951,558)); Lava heißer (Kern #ffd45c, Heiß #fff0b4, Rand #e63c10, Kruste #120a0d). Ebenenreihenfolge wie Normal: Szene, Fließanimation, Brücke, Figuren, Türme.

## Tokens (neu:, Glutnacht)
Boden `#2a1d22 #38282e #46343a #1f1519 #170e12`, Weg `#a58b82` (hell `#c4aaa0`, dunkel `#6a5049`, Rand `#44302d`), Tinte `#0f0709`, Drache `#4a1620` (hell `#d4401c`, dunkel `#2a0c14`, Bauch `#ff8a2a`, Auge `#ffe05a`), Fluchgold `#b5d24a` (hell `#e4f58a`, dunkel `#6f8f1f`), Knochen `#d9ccb0`, Riss `#ff5a1a` / Kern `#ffc23a`. Alle übrigen Farben aus `nacht()` in `albtraum.mjs` (Helligkeit 0.05 + 0.52 * l^1.25, Hue 8).
- Kontrast gemessen (WCAG): Weg gegen Boden 5,10:1, gegen hellsten Boden `#38282e` 4,38:1, Turm-Platzhalter `#d8c08a` gegen Boden 9,12:1.

## Bewegung
Neue Klassen `blink` (Augen, 5 s, selten blinzeln), `fall` (Aschenflocke 9 s, Verschiebung (0,-34) -> (10,52), Drehung 160 Grad), `flacker` (Flamme 0.9 s). Alle anderen Klassen wie Normal. prefers-reduced-motion: Flocken und Flammen entfallen (`hideReduced`). Handy 844: Flocken jede zweite Position.

## Betroffene Dateien, Tests
Wie Normal: `src/config.js` (Albtraum-Karte in `src/nm-maps/volcano.js`, Szene eintragen), `src/painted-volcano.js` (Albtraum-Szene als Konstante), `src/render-nightmare.js` (`NM_MOTION` Klassen). Tests: render/fx-Zähltests nur anpassen (Optik); Hindernisse und Bauplätze unverändert.

## Messbare Abnahme
- `parseFigure` liest alle 2366 Elemente, kein `NaN`/`undefined`.
- Bei 1280, 1920, 2560, 844 kein abgedunkelter Rand, Weg gegen Boden >= 1,5:1, Türme/Gegner auf allen Wegnachbarn lesbar; Feuerstoss bei 1280 voll sichtbar.
- Hindernisse (54) und Bauplätze (160) identisch zu Normal; Aschenregen, Augen, Risse und Knochen nur im Außenrand oder auf Hindernissen, keine Fläche über Bauplätzen.
- Lavastrom mündet nahtlos in den Glutsee, Fließanimation sichtbar, Brücke über der Animation.

## Runde A2: Drache, Feuer, Asche (ersetzt die Drachen-Teile oben)
- Drache (alle Figuren neu, ersetzen `drache-koerper/-kopf/-schwanz/-fluegel`): `drache-albtraum-koerper` (atmen, Scale 1.35, Anker (893,322)), `-kopf` (kopf, Scale 1.35, rot -70, Anker (912,246), Maulpunkt lokal (64,9)), `-fluegel` (fluegel, Anker (877,258), weit gespreizt über dem Hort, Spitze bei etwa (788,230)), `-fluegel-fern` (Anker (896,258)), `-schwanz` (schwanz, Anker (853,354)). Zeichenreihenfolge: fluegel-fern, schwanz, koerper, fluegel, kopf. Körper-Zone x 841..980, y 215..385; nur der Flügel liegt links von x 850 und nur über dem Hindernis Hort (x 770..850, y 210..290). Rumpf links x ~841 (Hinterkeule, Flügelrand), kein Bauplatz verdeckt außer wenigen Pixeln Schatten.
- Kontrast Drache `#e8582e` gegen Boden `#2d2729` 4,09:1 (gegen hellsten Boden `#3b3436` 3,39:1, dazu schwarze Kontur `#140809` und Rim-Light `#ffb472`).
- Feuer (Maulpunkt (953,169), Richtung -100 Grad, Länge 165 px, Zone x 880..985, y 0..175, Rand über dem Tor, kein Bauplatz, kein Flächenlicht): `feuer-stoss` drei Zungen (rot -100 / -92 / -108, Scale 2.5 / 2.2 / 2.0, phase_s 0 / 0.15 / 0.3, Klasse feuerstoss), `maul-flamme` (immer an, flacker), `feuerball` (Klasse `ball`, fliegt von 12 bis 40 % des 10-s-Takts 85 % der Figurbreite), `funkenflug` (2 Schichten, Klasse `funkenflug`), `glutwolke` (925,30, Klasse `puff2`). Takt 10 s, alle Teile gleiche Phase. Developer-Takt: Kopf hebt sich bei 8 % (wie Normal-Klasse kopf), Feuer 6 bis 40 %.
- Brennende Ruinen: `flamme-glut` neu (drei Zungen), 3 auf der Aschenwacht (70,194), (100,190), (124,196), 3 auf der Aschenesse (290,586), (320,582), (348,588), Scale 0.7 bis 0.85 (Flammenhöhe <= 36 px, nur auf Hindernis-Kacheln).
- Asche (Szene): graue Aschefläche, Ascheschichten flach unter Weg und Objekten, Aschestaub an den Wegrändern (unter dem Weg, keine Linie), 7 Aschehaufen mit Glutnestern und 8 verkohlte Stümpfe nur im Außenrand, Asche auf Hort (Fluchgold bestäubt) und Gerippen. Figuren: `asche-flocke` 32 Positionen (Ascheregen nur Außenrand), `asche-band` 6 Wolkenbänder (Klasse `drift`, nur Außenrand).
- Neue Klassen: `ball`, `funkenflug`, `puff2`, `drift` (Werte in `vulkan-albtraum-motion.json`, `klassen`). Szene 2553 Elemente, 18 Figuren, 127 Positionen.

## Runde A3: Drache kompakt, Tor frei (ersetzt Maße und Positionen der Runde A2 für Drache und Feuer)
- Drache steht im freien Rand rechts unter dem Tor (Körperzone x 852..978, y 290..430), Scale 1.1: `drache-albtraum-koerper` (907,382), `-kopf` (922,320, rot -70), `-fluegel` (894,345, rot 30, Scale 0.88), `-fluegel-fern` (909,345, Scale 1.0), `-schwanz` (874,408). Das Drachenmaul-Tor (x 857..940, y 128..230) und der Weg [19,3] bleiben frei; bei 1280 liegt alles bei x <= 978 und y >= 0.
- Feuer: schmale senkrechte Säule rechts neben dem Tor (Zone x 935..978, y 30..258, Maulpunkt (956,258), Richtung -90 Grad, Länge 200 px): `feuer-stoss` (schmal, Scale 2.9 / 2.4 / 2.0, rot -90 / -86 / -93), `maul-flamme`, `feuerball` (Scale 1.2), `funkenflug` (schmal), `glutwolke` (945,40, Scale 0.6, ab y 28 im Bild).

## Runde A4: Drache 40 px weiter links (ersetzt Positionen aus A3)
- `drache-albtraum-koerper` (867,382), `-kopf` (882,320, rot -50, Scale 1.3), `-fluegel` (854,345), `-fluegel-fern` (869,345), `-schwanz` (834,408); Feuer, Maulflamme, Ball, Funkenflug bei Maulpunkt (946,264) (Richtung -90 Grad), Wolke wie A3. Körperzone x 812..940, y 290..430: Tor frei, Feuersäule bei x 925..965.
- **Logik-Vorschlag (Mensch entscheidet):** Der Drache steht nun über den Kacheln [19,6..9] (x 810..850, y 290..450), die im Normal Bauplätze sind. Vorschlag: diese 4 Kacheln als Hindernis "Drachenlager" (Hort nach unten verlängert), dann 156 Bauplätze (>= 150). Ohne diese Änderung verdeckt der Drache dort Bauplätze (Türme werden darüber gezeichnet).
