# Karte-Strasse-der-Riesen (Akt III, Karte 2, Fassung 1): Spätsommerwiese, die Straße führt zwischen den riesigen heilen Füßen des Heilers hindurch
Fläche: https://claude.ai/artifact/Me1wHKh4f9ukvhsto4FwfN (Boards Main, Probe, Gegner, A1920, A2560, Handy844, Szene). Brief `briefs/akt-3.md`, `akt-3-pruefung.md`. Nur normal (`noNightmare`). Stand: agent/strasse-der-riesen-grau, Runde 1, Auswahl durch den Menschen offen. Alle Pfade relativ zu `docs/design/export/strasse-der-riesen/v1/`.

## Maße
- Rahmen-px: Canvas 900x660, Feld ab (50,50), Kachel 40; Kachel (c,r) = x 50+40c, y 50+40r. Szene `viewBox="-340 -10 1580 680"`. Sichtbar: 1280x800 x -78…978; 1920x1080/2560x1440 x -137…1037; Handy 844x390 wie Fenster-Verhältnis (x -264…1164).
- Weg: `DRAFT_MAPS.giants` unverändert (beide Wege). Band 40 px (dunkle Rille) / innen 29 px, Eckradius 30, Gabelungen (350,310) und (590,310) mit Füllstück; läuft an allen vier Enden aus dem Bild (y -70 / x -350 / x 1250 / y 730). Keine Mittellinie, Platten einzeln und unregelmäßig.
- Eingänge: Pfostenpaar mit rotem Wimpel (oben x 146/234, y 44; links x 34, y 486/554). Ausgänge: blaue Pfosten (rechts x 868, y 246/320; unten x 726/814, y 646). Pfosten stehen außerhalb des Felds, rein optisch.
- Füße: ein Paar derselben Figur nebeneinander, Fußformen 1:1 aus `assets/welten/alte-welt/orte/riesenstrasse.svg` (linker und rechter Inselfuß), Maßstab 2,3, dazu Sohle, Riemen mit Emblem, Nägel (`quelle/koloss.mjs`). Gemeinsame Standlinie (Zehen y 270, Sohle bis 286), Mitten x 71 und x 470, beide Beine laufen oben aus dem Bild (Dunst y -30…20). Der linke Fuß reicht x -24…166 und ist ab 1280x800 (x ab -78) und 844x390 ganz sichtbar. Zelte und Pilger an den Zehen. Weg frei.
- **Hindernisse (vollständige Liste, `giants-v1.json`; ersetzt `MAPS.giants.obstacles`), 76 Kacheln:**
  | Objekt | Kacheln [x,y] |
  |---|---|
  | Fuss rechts (Bein laeuft aus dem Bild) | [9,0] [10,0] [11,0] [9,1] [10,1] [11,1] [9,2] [10,2] [11,2] [8,3] [9,3] [10,3] [11,3] [12,3] [8,4] [9,4] [10,4] [11,4] [12,4] [8,5] [9,5] [10,5] [11,5] [12,5] |
  | Fuss links (Bein laeuft aus dem Bild) | [0,0] [1,0] [0,1] [1,1] [0,2] [1,2] [0,3] [1,3] [2,3] [0,4] [1,4] [2,4] [0,5] [1,5] [2,5] |
  | Riesentreppe mit Saeulenstuempfen | [18,0] [19,0] [18,1] [19,1] |
  | Riesenkelch mit ausgelaufenem Wasser | [4,12] [5,12] [4,13] [5,13] |
  | Alter Olivenbaum | [14,3] [15,3] [14,4] [15,4] |
  | Junger Olivenbaum unten | [10,10] [11,10] [10,11] [11,11] |
  | Liegende Saeule | [9,12] [10,12] [11,12] [12,12] [9,13] [10,13] [11,13] [12,13] |
  | Gestuerzter Steinkopf | [0,6] [1,6] [2,6] [0,7] [1,7] [2,7] [0,8] [1,8] [2,8] |
  | Riesenschild | [15,7] [16,7] [15,8] [16,8] |
- **Delta zu `MAPS.giants.obstacles`:** neu (31) [0,0] [0,3] [0,4] [0,5] [1,0] [1,3] [1,4] [1,5] [2,3] [2,4] [2,5] [8,3] [8,4] [8,5] [9,2] [9,13] [10,2] [10,10] [10,11] [10,12] [10,13] [11,2] [11,10] [11,11] [11,12] [11,13] [12,3] [12,4] [12,5] [12,12] [12,13]; entfallen (16) [8,0] [8,1] [8,12] [9,7] [9,8] [9,9] [10,7] [10,8] [10,9] [11,7] [11,8] [11,9] [19,8] [19,9] [19,10] [19,11].
- `obstacleReason`: "Hier stehen die Füße des Riesen, liegen Trümmer oder steht ein Olivenbaum".
- Bauplätze: 280 − 53 − 76 = **151**. Turm-Probe (`vorschau/probe-tuerme.png`, `probe-alles.png`): 59 Türme rund um alle Hindernisse.
- Details (`quelle/details.mjs`, statisch, ohne eigene Kacheln): rechts Holzgerüst mit Pilgern und Wimpelleine am Knöchelband, Leiter, schlafende Katze, Tauben; links Holztreppe auf die Sandale, Ranke, Nest mit Eiern zwischen den Zehen; an beiden Laternen, Moos, Opferschälchen, Blumen. Steinkopf mit Licht und Donnerschild wieder im Feld, Riesenschwert im rechten Rand (x 882–922), Ziegen im Rand, flache Blumen im Feld (bebaubar), Zelt an der liegenden Säule. Lupe: `vorschau/zoom-fuesse.png`.
- Rand (nur Optik): links Säulenreste, Felsen, Oliven, Zypressen, Brunnen; rechts Tempelsockel, Bogen, Zypressen, Oliven; Sonne oben rechts. Unten im Feld: liegende Säule, junger Olivenbaum, Kelch, Mosaike.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Holz | `wood-a`, `wood-b` | #a4672f, #7a4520 |
| Gold | wie Bestand `gold` | #f2c14e |
- neu: `giants-ground` #d8b45a, `-light` #e8c96e, `-glow` #f7df94, `-dark` #bd9443 (Boden); `giants-meadow` #a5a64c, `-light` #c2bc5e, `-dark` #77833a
- neu: `giants-shadow` #6b4470 (Bau- und Bodenschatten, Deckkraft 0,18–0,3, Richtung links unten)
- neu: `giants-marble` #e6d3ae, `-light` #fbf0d6, `-dark` #c4a984, `-break` #9c846f, `-line` #7a6350
- neu: `giants-bronze` #b9772f, `-light` #e6ab50, `-dark` #7a4a22; `giants-patina` #4e9c8c, `-light` #83c4ae; `giants-strap` #b4493a, `-light` #d56a50
- neu: `giants-path-groove` #4f3222, `-edge` #6e472f, `-earth` #8d6041, `-mid` #a3764f, `-flag` #c9a87d, `-flag-light` #dfc396
- neu: `giants-cypress` #47683a/#324d2e/#6e8f47, `giants-olive` #8f9e66/#697c4c/#bac48a, `giants-water` #3fa9b4/#9ad9d2, `giants-glow` #ffd86a/#fff0b0
- Kontrast gemessen (WCAG, `quelle/pruef.mjs`): Weg-Mitte zu Boden 2,01:1, Weg-Erde 2,73:1, Weg-Mitte zu hellstem Boden 3,03:1.

## Formen/SVG
| Datei | Inhalt |
|---|---|
| `strasse-der-riesen-scene.svg` | gesamte Statik, 3084 Elemente, `parseFigure`-geprüft, kein `<g>`/`url()`/`transform`/`<use>`, kein `NaN` |
| `figures/*.svg` (7), `strasse-der-riesen-positions.json` | bewegte Teile, Ursprung = Fuß/Mitte: `feuer-flamme`, `wimpel`, `kopf-glut`, `rauch-puff`, `funke`, `vogel`, `zypresse`; je Eintrag [Figur, x, y, Klasse, Phase s, Maßstab] |
| `strasse-der-riesen-motion.json` | alle Animationswerte, Goldstaub, reduced motion |
| `giants-v1.json` | bestehende und neue Hindernis-Kacheln |
| `quelle/` | wie bisher, neu `koloss.mjs` (Insel-SVG skaliert, Lager), `shift.mjs` (Säule verschoben) |
- Malreihenfolge: Szene → Figuren → Goldstaub und Sandtreiben (Canvas, Nachtrag Runde 2) → Gegner und Türme. Figuren nicht in die Szene backen.
- Wiederverwendet (Index 2l-4 Karawanenrast): `lib.mjs`-Malhelfer, `feuer-flamme`, `wimpel`, Zelt, Amphore, Treppe, Runenzeichen; Sandtreiben als Muster für Goldstaub; Statue nach dem Inselbild (Index 2l-3: Sandalen, Goldband, Donner). Neu: Riesenfuß mit Bein, Steinkopf, Rumpf mit Arm, Donnerkeil-Hand, liegende Säule, Riesenschild, Riesenschwert, Riesenkelch, Olive, Zypresse, Tempelsäulen, Bogen, Brunnen, Mosaik, Wegpfosten.

## Zustände
- Normal (einziger Look). Animationen nach `motion.json`: Feuer (Lager und zwei Opferschalen, 0,5 s), Wimpel 1,3 s, Kopflicht 2,4 s, Rauch aus dem Ohr 4,2 s, Vögel 9 s, Zypressen 5 s, Goldstaub. Blitzfunken entfallen.
- reduced motion: Grundstellung; Rauch, Funken, Goldstaub aus; Kopflicht konstant.
- Handy: gleiche Ebenen, Goldstaub weglassen.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/giants-scene.js` | neu erzeugen mit `node tools/gen-riesen-scene.mjs` (Szene und Positionen) |
| `src/painted-giants.js` | keine Änderung; Listen `funken` und `schale` entfallen in den Positionen |
| `src/config.js` | `MAPS.giants.obstacles` und `obstacleReason` wie oben |
| `docs/design/system/TOKENS.md` | neue Tokens nach Wahl der Fassung |
Kartenkennung `giants`, Weg und bestehende Hindernisse bleiben.

## Tests
- `tests/old-world-giants.test.js`: bleibt grün, solange es keine Hindernis-Anzahl festschreibt (nicht ausgeführt); neue Kacheln sind Spiel-Logik, Freigabe Mensch liegt vor (Nachricht im Auftrag).
- `tests/render.test.js`: Szene parst, ≥ 2000 Elemente, kein `NaN`; Figurenpositionen in x -340…1240, y -10…670.
- `tests/decor.test.js`: kein Hindernis auf Weg, keine Kachel doppelt, ≥ 150 Bauplätze.

## Messbare Abnahme
- `#game` bei 1280x800, 1920x1080, 2560x1440, 844x390 weicht von `vorschau/szene-*.png` höchstens in Kantenglättung und Animation ab.
- 151 Bauplätze; 76 Hindernis-Kacheln; Wege unverändert.
- Weg zwischen den Füßen (x 166…376) frei von Zeichnung.
- Kein Abdunkeln am Rand; `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.

## Nachtrag Runde 2 (Wahl Fassung 1, Wunsch Mensch): leises Sandtreiben
Übergang Wüste → Grün: das Sandtreiben der Karawanenrast wiederverwenden, ohne Sturm. Werte: `strasse-der-riesen-motion.json` `sandtreiben` (einzige Quelle), Standbild `vorschau/szene-1280-sand.png`, Referenz-Rechnung `quelle/sand.mjs`. Alles andere an der Karte bleibt.

| Wert | Karawanenrast (alt, `CARAVAN_MOTION`) | Straße der Riesen (neu) |
|---|---|---|
| Körner je 900 px Breite, 3 Ebenen | 220 / 110 / 40 (370) | 100 / 56 / 20 (176), dazu Auslauf |
| Radius px | 0,45–0,9 / 0,7–1,3 / 1,0–1,8 | 1,0–1,6 / 1,4–2,2 / 2,0–2,8 (größer: heller Boden) |
| Tempo px/s | 40 / 75 / 120 | 22 / 40 / 62 |
| Deckkraft | 0,5 / 0,6 / 0,5 | 0,48 / 0,55 / 0,48 |
| Wackeln px | 5 / 8 / 10 | 4 / 5 / 7 |
| Farben | #ffe3a8, #fff0c8, #f5b565 | #fff0c8, #b8692f, #e8843d |
| Richtung / Böe | -30° / 7 s | -30° / 9 s |
| Sturm, Feinsand, Schweif, Schwaden, Schleier, Dunst | ja | nein (keine Flächentrübung) |
| Verteilung | gleichmäßig | voll bis x 150 (Rahmen-px), linear auf 0 bis x 750; Deckkraft mal min(1, 4·Dichte) |

- Zustände: Handy (`compact`) und reduced motion ohne Sandtreiben. Der Goldstaub bleibt wie beschrieben.
- Ebene: über Szene und Figuren, unter Türmen und Gegnern.
- Betroffene Dateien: `src/painted-giants.js` (Körner-Schleife wie `drawSand` in `src/painted-caravan.js`; besser dort als gemeinsame Funktion mit Parametern herausziehen, Karawanenrast unverändert, `stormLevel` entfällt), `src/config.js` (`GIANTS_MOTION.sand` mit den Werten oben).
- Test: `tests/render.test.js`: mit `reduced` und mit `compact` kein Sandkorn; rechts von x 750 kein Sandkorn; Karawanenrast-Werte unverändert.
- Abnahme: Standbild 1280 mit Sand wie `vorschau/szene-1280-sand.png` (Kornlagen dürfen abweichen, Dichte und Verlauf gleich); Gegner und Türme liegen über dem Sand.
