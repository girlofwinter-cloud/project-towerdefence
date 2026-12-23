# Karte-Strasse-der-Riesen (Akt III, Karte 2, Fassung 1 brieftreu): warme Spätsommerwiese, die alte Straße führt zwischen den Füßen einer Riesenstatue hindurch
Fläche: https://claude.ai/artifact/Me1wHKh4f9ukvhsto4FwfN (Boards Main, Probe, Gegner, A1920, A2560, Handy844, Szene). Brief `briefs/akt-3.md`, `akt-3-pruefung.md`. Nur normal (`noNightmare`). Stand: agent/strasse-der-riesen-grau, Runde 1, Auswahl durch den Menschen offen. Alle Pfade relativ zu `docs/design/export/strasse-der-riesen/v1/`.

## Maße
- Rahmen-px: Canvas 900x660, Feld ab (50,50), Kachel 40; Kachel (c,r) = x 50+40c, y 50+40r. Szene `viewBox="-340 -10 1580 680"`. Sichtbar: 1280x800 x -78…978; 1920x1080/2560x1440 x -137…1037; Handy 844x390 wie Fenster-Verhältnis (x -264…1164).
- Weg: `DRAFT_MAPS.giants` unverändert (beide Wege). Band 40 px (dunkle Rille) / innen 29 px, Eckradius 30, Gabelungen (350,310) und (590,310) mit Füllstück; läuft an allen vier Enden aus dem Bild (y -70 / x -350 / x 1250 / y 730). Keine Mittellinie, Platten einzeln und unregelmäßig.
- Eingänge: Pfostenpaar mit rotem Wimpel (oben x 146/234, y 44; links x 34, y 486/554). Ausgänge: blaue Pfosten (rechts x 868, y 246/320; unten x 726/814, y 646). Pfosten stehen außerhalb des Felds, rein optisch.
- Hindernisse (bestehend, unverändert, `giants-v1.json` `bestehend`): oberer Statuenfuß (9..11,3..5) mit stehendem Bein bis y 88, Beinschiene, Leiter; unterer Fuß (9..11,7..9) am Knöchel gebrochen (bleibt unter y 335, Zeile 6 frei); Steinkopf (0..2,6..8) mit Licht in Auge und Mund-Tür; Säule (8..11,0..1); Schild (15..16,7..8); Schwert (19,8..11); Lager (8..9,12).
- **Zusätzliche Hindernisse (16 Kacheln, beim Einbau in `DRAFT_MAPS.giants.obstacles` ergänzen; `giants-v1.json` `neu`):**
  | Objekt | Kacheln [x,y] | Zeichnung (Rahmen-px) |
  |---|---|---|
  | Riesenhand mit Donnerkeil | [0,1] [1,1] [0,2] [1,2] | x 40–135, y 70–200 (Keilspitzen bis 1 Kachel darüber hinaus) |
  | Riesentreppe mit Säulenstümpfen | [18,0] [19,0] [18,1] [19,1] | x 772–850, y 10–130 |
  | Riesenkelch mit Wasser | [4,12] [5,12] [4,13] [5,13] | x 208–290, y 538–610 |
  | Alter Olivenbaum | [14,3] [15,3] [14,4] [15,4] | x 610–695, y 170–250 |
- Bauplätze: 280 − 53 Wegkacheln − 61 Hindernisse = **166**. Turm-Probe (`turm-probe.png`, `vorschau/probe-tuerme.png`; echte Türme, Stufe 1–3): 91 Türme auf allen freien Kacheln rund um jedes Hindernis, 75 Bauplätze liegen an keinem. Überdeckung im Objekt-Rechteck: Säule 41 %, Hand 38 %, Schild 37 %, Bein oben 36 %, Olive 35 % (Messbox), Schwert 28 %, Treppe 26 %, Fuß unten 25 %, Kopf 20 %, Kelch 3 %, Lager 64 %. Kein Objekt verschwindet; Lager und unteres Drittel des Kopfs (Mund-Tür) leiden am stärksten.
- Rand (nur Optik): links liegender Rumpf mit Gewandfalten, Gürtel, Zelt auf der Brust und Arm zur Hand; Brunnen unten links; rechts Tempelsockel mit drei Säulen (zwei laufen oben aus dem Bild), eingestürzter Bogen, Zypressen, Oliven; Sonne oben rechts.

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
| `strasse-der-riesen-scene.svg` | gesamte Statik, 2488 Elemente, `parseFigure`-geprüft, kein `<g>`/`url()`/`transform`/`<use>`, kein `NaN` |
| `figures/*.svg` (7), `strasse-der-riesen-positions.json` | bewegte Teile, Ursprung = Fuß/Mitte: `feuer-flamme`, `wimpel`, `kopf-glut`, `rauch-puff`, `funke`, `vogel`, `zypresse`; je Eintrag [Figur, x, y, Klasse, Phase s, Maßstab] |
| `strasse-der-riesen-motion.json` | alle Animationswerte, Goldstaub, reduced motion |
| `giants-v1.json` | bestehende und neue Hindernis-Kacheln |
| `quelle/` | `scene.mjs`, `objekte.mjs`, `rand.mjs`, `weg.mjs`, `lib.mjs`, `render.mjs`, `probe.mjs`, `pruef.mjs`, `zoom.mjs`, `flaeche.mjs`, `compose.mjs` |
- Malreihenfolge: Szene → Figuren → Goldstaub und Sandtreiben (Canvas, Nachtrag Runde 2) → Gegner und Türme. Figuren nicht in die Szene backen.
- Wiederverwendet (Index 2l-4 Karawanenrast): `lib.mjs`-Malhelfer, `feuer-flamme`, `wimpel`, Zelt, Amphore, Treppe, Runenzeichen; Sandtreiben als Muster für Goldstaub; Statue nach dem Inselbild (Index 2l-3: Sandalen, Goldband, Donner). Neu: Riesenfuß mit Bein, Steinkopf, Rumpf mit Arm, Donnerkeil-Hand, liegende Säule, Riesenschild, Riesenschwert, Riesenkelch, Olive, Zypresse, Tempelsäulen, Bogen, Brunnen, Mosaik, Wegpfosten.

## Zustände
- Normal (einziger Look). Animationen nach `motion.json`: Feuer 0,5 s, Wimpel 1,3 s, Kopflicht 2,4 s, Rauch aus dem Ohr 4,2 s, Blitzfunken 2,6 s, Vögel kreisen 9 s, Zypressen 5 s, Goldstaub (18 Punkte, r 2–3).
- reduced motion: Grundstellung; Rauch, Funken, Goldstaub aus; Kopflicht konstant.
- Handy: gleiche Ebenen, Goldstaub weglassen.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/giants-scene.js` (neu) | Datenmodul (Szene, Figuren, Positionen), Generator nach Muster `tools/gen-karawane-scene.mjs` |
| `src/painted-giants.js` (neu), `src/render-painted.js` | Zeichnen wie Karawanenrast: Szene einmal rastern, Figuren je Frame, Goldstaub |
| `src/config.js` | 16 neue Kacheln in `DRAFT_MAPS.giants`; `obstacleReason` um Hand, Treppe, Kelch, Olive ergänzen; Palette; Freischalten entscheidet der Mensch |
| `docs/design/system/TOKENS.md` | neue Tokens nach Wahl der Fassung |
Kartenkennung `giants`, Weg und bestehende Hindernisse bleiben.

## Tests
- `tests/old-world-giants.test.js`: bleibt grün, solange es keine Hindernis-Anzahl festschreibt (nicht ausgeführt); neue Kacheln sind Spiel-Logik, Freigabe Mensch liegt vor (Nachricht im Auftrag).
- `tests/render.test.js`: Szene parst, ≥ 2000 Elemente, kein `NaN`; Figurenpositionen in x -340…1240, y -10…670.
- `tests/decor.test.js`: kein Hindernis auf Weg, keine Kachel doppelt, ≥ 150 Bauplätze.

## Messbare Abnahme
- `#game` bei 1280x800, 1920x1080, 2560x1440, 844x390 weicht von `vorschau/szene-*.png` höchstens in Kantenglättung und Animation ab.
- 166 Bauplätze; 61 Hindernis-Kacheln; Weg identisch zu `DRAFT_MAPS.giants`.
- Zeile 6 zwischen den Füßen: Wegband y 290–330 frei von Zeichnung (Schattenspitzen ausgenommen).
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
