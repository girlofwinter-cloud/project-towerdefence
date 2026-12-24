# Karte-Versunkene-Hallen-V2 (B-398): "Die Mondwache", Nacht über leuchtender Lagune, im Spiegelbecken ewiger Tag
Fläche: https://claude.ai/artifact/SycXKpCLUQiycnGTcwB59C (Board Main: Schalen antippbar). Backlog: B-398. Runde 2 (vom Menschen gewählte Variante, mehr Mystik). Stand: agent/hallen-weg@be30f4c. Index: Karte neu (V2).

## Maße
Rahmen-px (Kachel 40, Feld ab 50,50; Canvas = Rahmen - 50). Szene viewBox -340 -10 1580 680. Weg, Hindernisse, Wasser, Schalen-Kacheln unverändert aus `DRAFT_MAPS.hallen`. 163 Bauplätze, 57 Weg, 20 Hindernis, 40 Wasser.

| Teil | Index | Lage (Rahmen-px) | Kacheln |
|---|---|---|---|
| Wächter oben, Goldschale vor dem Kinn in zwei Steinhänden | neu; Hände/Schale/Kipp/Guss aus V1 (`v1/quelle/riesen.mjs`, `figuren.mjs`) | Kopf (470,62), Schalenmitte (470,84), Faktor 0,9 | 9..11/0..1, Arme reichen ca. 10 px in Spalte 8 und 12 |
| Wächterin unten, Kupferschale auf dem Kopf, Arme erhoben | wie oben | Kopf (470,636), Schalenmitte (470,548) | 9..11/12..13 |
| Spiegelbecken, sechs Throne | neu | x 287..533, y 288..372 | 6..11/6..7 |
| Stege mit Gold-/Kupfer-Einlagen | neu | entlang Weg | Wegkacheln |
| Runenschreine (runde Stufen, zwei Säulen, Bogen, Hängekristall) | neu | Mitte x 812, Fuß y 270/390, Höhe bis y 184/304 | 18..19/4..5 und 7..8 |
| Tempelterrasse, Tor, 5 Throne, leerer Sockel mit Geisterthron | neu | Sockel (874,168), Throne x 904..976 | Rand, bei 1280 sichtbar |
| Buchten, Quellschalen mit Fall, Schläferkopf, versunkene Hallen, Lotus, Zelte | neu (Quellschalen: Motiv `alte-welt`) | wie Szene | Wasser/Rand |
| Nebel, Funken, Runenleuchten, Geisterthron, Schläferaugen | Nebel nach `nebel-band` (Weihnachtsdorf), Funken nach `goldstaub`/`glut-funke`, Runen nach Insel (`alte-welt/quelle/art.mjs`) | `positions.json` | Wasser/Rand/Boden |

Zeichenreihenfolge: Szene-SVG, Spiegel, Ringe, Wächter, Nebel, Runenleuchten, Stegwasser, Guss, Kleinteile, Funken, Türme/Gegner, Perlen, Bereit-Ring, Zeiger.

## Wasser beim Guss (Kern, Werte in motion.json "guss")
Die Logik bleibt: `pour.front` läuft in 1 s linear vom Treffpunkt [15,6] zur Gabelung [3,6] (rund 24 Kacheln); die Stegmitte unter der Schale ([10,4] bzw. [10,9]) passiert sie bei t = 0,46 s.
1. t 0..0,14: Hände kippen die Schale (`schale-*-kipp`), Arme 3 px mit.
2. t 0..0,12: Strahl (`guss-*`) wächst vom Ausguss (470,122 bzw. 470,523) zur Stegmitte (470,230 bzw. 470,430); Aufprall-Schaum. Von dort schießt ein dünner heller Film (Breite 11) nach Osten zum Treffpunkt.
3. Ab t 0,1: Die Spül-Front mit Kamm (`schwall`) läuft vom Treffpunkt nach Westen. Alles von `pour.front` bis `to` ist Wasser (ganzes Stück, `strokeStretch(ctx, path, pour.front, b.to)`, Breite 29/25/11). Bei t 0,46 läuft sie durch die Einschlagstelle, bei t 1,0 erreicht sie die Gabelung. Damit ist der ganze Steg zwischen Gabelung und Treffpunkt nass.
4. Der Strahl speist bis 0,75 s, reißt bis 1,0 s ab; Schale bei 0,7 s zurück (leer).
5. 1,8 s Nachlauf: ganzes Stück bleibt nass und verblasst.

## Tokens
neu: `map-hallen-sea-1..3` = #0f3a57, #14506a, #1b7486 (Lagune); `map-hallen-glow-1..2` = #2fc3bb, #8ff0dc; `map-hallen-1..3` = #8faab0, #7e9aa3, #6c8791 (Boden); `map-hallen-joint` = #59727e; `map-hallen-path-groove/-edge/-earth/-mid` = #8d7a62, #c9b58c, #eadfc2, #f8f0d8; `map-hallen-marble/-shade` = #e6e2d8, #aaa6bb; `bowl-gold` = #f2c14e (wie HALLS_BOWLS oben), `bowl-cu` = #c9562f (unten); `map-hallen-mirror-sky` = #f6cf7c, #ffe7ab, #e39a5c. Kontur `ink` #2b1a10. Kontrast Wegmitte #eadfc2 zu Boden #7e9aa3: 2,2:1 (gerechnet).

## Formen/SVG
- `hallen-v2-scene.svg` (statisch; parseFigure 0 Fehler, keine Verläufe, Filter, Klassen; 1598 Elemente).
- `figures/*.svg`: kopf-oben(-wach), kopf-unten(-wach), arme-oben/-unten, schale-oben/-unten(-vorn, -kipp), schale-wasser, perle-oben/-unten/-aus, guss-oben/-unten, schwall, zeiger-oben/-unten, spiegel, nebel-a/-b/-c, rune-1..6, funke-gold, funke-tuerkis, geist-thron, schlaefer-augen, ring, schimmer, flamme, feuer, glanz, irrfunke, fall.
- `hallen-v2-positions.json`, `hallen-v2-motion.json`, Generator `quelle/gen.mjs`.
- Props: keine aus `src/props.js`. Vorschlag neu: `lotuslicht`, `saeule` (`column` in gen.mjs), `nebel` (`nebel()` in gen.mjs).

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| voll | charge = 1 | Augen offen, Wasser groß, 5 Perlen, Bereit-Ring, 3 Zeiger in Schalenfarbe |
| füllt sich | charge < 1 | Augen zu, Wasser scale 0,45..1, Perlen je 20 % |
| gießt | pour | Schale gekippt, Strahl, Stegwasser, Kamm, Spiegel bricht (1,8 s), Runen hell |
| Handy (compact) | kleines Feld | 9 Nebel, 1 Funke je Quelle |
| reduced motion | Systemeinstellung | alles steht; Guss = 0,4 s stehendes Stegwasser |
Nie nur Farbe: Lage oben/unten, Perlenzahl, Augen, Zeiger. Tippziel 132x126 Rahmen-px, bei 844x390 (Faktor 0,59) 78x74 CSS-px. Keine Schrift in der Szene.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/painted-hallen.js` (neu), `src/scenes/hallen-scene.js` (neu) | Szene und Figuren laden, Bewegung nach motion.json |
| `src/render.js` | `drawHallsGrey`/`drawBowls` durch gemalte Fassung ersetzen (Zustände aus `state.bowls`: charge, pour.front) |
| `src/config.js` | nur Optik: `theme`, `HALLS_GREY` ersetzen; keine Logik-Zahlen |
Die Klickfläche bleibt die Kachelfläche aus `HALLS_BOWLS` (tile/size); der obere Kopf ragt ca. 46 px über das Feld, dort ist nicht klickbar (Schale liegt im Feld).

## Tests
`tests/halls-bowls.test.js` bleibt unverändert. Neu in `tests/render.test.js`: Szene parst ohne NaN; Augen-Figur nur bei charge 1; Schalenwasser-Skalierung folgt charge.

## Messbare Abnahme
- Screenshot `#game` 1280x800 und 844x390 entspricht den Boards Main und Handy844.
- Während eines Gusses ist bei t = 1,0 s der ganze Steg zwischen [3,6] und [15,6] mit Wasser bedeckt; bei t = 0,46 s liegt die Front unter dem Strahl (±1 Kachel).
- Bei charge 0,6 leuchten genau 3 Perlen; bei 1 sind die Augen offen.
- Mit Türmen auf allen Nachbarkacheln bleiben die Perlen beider Schalen sichtbar.
- Nebel und Funken liegen nie über Türmen oder Gegnern; kein Nebelplatz auf Weg oder Bauplatz-Mitte.
- `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler; Zeichenzeit der Karte nicht merklich über Straße der Riesen (messen; Nebel als einmal vorgerenderte Sprites, je Frame nur verschieben).

## Nachtrag 24.12. (Mensch: Start zu leicht): Bauten am Eingang und freier Vorplatz rechts
Code in `quelle/gen.mjs` (`shrine`, `breach`, `forecourt`, `entrance`; eigener Seed, als letzte Ebene). Statisch, keine Bewegung, keine neuen Figuren. Stand: 30 Hindernisse, 153 Bauplätze (ersetzt die Zahlen oben).

| Teil | Index | Kacheln | Rahmen-px |
|---|---|---|---|
| Mondschrein: Podest mit Stufenfront, Säulentor mit Mondzeichen, abgebrochener Giebel, Stümpfe, Säulentrommel | neu (`column` wiederverwendet) | gesperrt [0..2, 4..5] | x 52..168, y 195..289 (Giebel ragt 15 px in Zeile 3) |
| Einbruch: Wasserloch mit zwei Säulenstümpfen, versunkenem Giebelfeld, Steinfaust mit Dreizack, Seerosen | neu (`sunkColumn`, `column`, `wave` wiederverwendet) | gesperrt [0..2, 7..10] | x 52..168, y 333..488 |
| Freier Steinboden mit zwei Mosaiken, Moos, Gras (Runenschreine entfallen) | wie Bodenmosaike | frei [18..19, 4..5] und [18..19, 7..8] | x 770..850, y 210..450 |

`src/config.js` `MAPS.hallen.obstacles`: 18 Kacheln links dazu, die 8 Kacheln `[18|19, 4|5|7|8]` weg; `obstacleReason` ohne „Tempeltreppe“; in `tests/game.test.js` 30 statt 38 und die Tor-Ausnahme `c >= 18` entfällt.
Abnahme: auf allen 18 Kacheln links ist im Screenshot 1280 und 844 ein Bau oder Wasser; rechts stehen Türme auf freiem Boden; Weg nirgends verdeckt.
