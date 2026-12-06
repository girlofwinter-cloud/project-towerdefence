# Karte-Kuestenwacht-Albtraum: Sturm-Nacht, Gewitternacht über dem Hafen, Delta auf der Normal-Szene
Fläche: keine (Mensch 06.12.: freie Exploration, Prüfung per Render der SVG). Backlog: Albtraum Küstenwache (Brief `briefs/kuestenwache-albtraum.md`, Textkarte 1). Stand: agent/geschmack.
Props: nur eigene Teile, Index-ID im Text. Wiederverwendet aus `export/kuestenwacht/`: Szene, Küste, Stege, Tore, Stadt, Wege, Figuren (flamme*, glut*, rauch*, puffa*, flash*, kugel, fontaene, fahne*, glocke, moewe, fass, planke, boje, wanderer*, strudel*), Klassen `curl`, `drift`, `rise`, `ember`, `spin`, `gull`, `walk`; `pulse` aus NM_MOTION.pulse. Neu: Wolkenbank, `gischt`, `blitz`, `regen`, `schein`, 3 Hindernisse.

## Maße
- Szene `export/kuestenwacht-albtraum/kuestenwacht-albtraum-scene.svg`, viewBox `-190 -10 1280 680` (Rahmen-px, Feld ab (50,50), Kachel 40), gleiche Geometrie wie Normal: Küste, Stege, Tore, Wege, Wasserwege, Stadt unverändert (Delta nur Farbe plus neue Elemente). Eigene Datei `positions.json` (249 Instanzen, Normal minus `glitzer` und `delfin` plus neue), `animationen.json`.
- Wolkenbank (Rand, unter Küste/Inseln/Stadt, nur y < 46, x < -90 und y > 624): 63 Kreise mit Kontur `ink` 5, Licht/Schatten je Wolke. Nichts liegt im Feld (50..850 x 50..610).
- Blitze nur im Rand: (-120,112), (330,36), (700,668, Skala 0.55); Lichtkranz `s1-iceglow` r 58 endet vor dem Feld.
- Regen: 78 Striche `regen` (12 x 2.4 px), davon 66 im Rand, 12 im Feld.
- Hindernisse (neu, gemalt, Fußpunkt Kachelmitte, in der Szene eingezeichnet): `hindernis-treibwrack` Kachel (5,8) (gestrandeter Rumpf, Lampe glimmt); `hindernis-treibgut-fass` (9,5) (zwei Fässer, Planke); `hindernis-kutter-gekentert` (14,9) (umgedrehtes Boot). Alle drei Kacheln frei von Weg, Steg und Wasser, nächster Weg-Abstand >= 43 px, Bauplätze bleiben erreichbar. Developer trägt sie in `config.js` `obstacles` der Albtraum-Karte ein (Spiel-Logik, Entscheidung Mensch/Orchestrator; Balancing nicht geprüft).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Meer oben/Mitte/unten | `map-storm-sea-1/-2/-3` (Verlauf `coast-sea-storm`) | #1b2a6b, #24418f (55 %), #2c5aa8 |
| Land, Flecken, Halme | `map-storm-grass`, `-grass-light`, `-tuft` | #2e4548, #415b5f, #1c2d30 (Nachtfassung 06.12.; vorher #4a8272, #6fa68e, #2c5748, zu hell) |
| Stein Licht/Mitte/Schatten/Fuge | `map-storm-stone-a/-b/-c/-line` | #c9d3ea, #a5b1d2, #7e86ad, #535b84 |
| Flachwasser, Schaum, Tiefenflecken | `map-storm-shallow`, `-foam`, `-deep` | #5486d6, #e1eaff, #0e1546 |
| Wolke Fläche/Licht/Schatten | `map-storm-cloud`, `-cloud-light`, `-cloud-dark` | #48528c, #7b89c4, #2e3768 |
| Blitz | `map-storm-bolt` | #f4f8ff (Kontur `ink`) |
| Regen | `map-storm-rain` | #d6e2ff |
| Strand nass | `map-storm-sand` | #9a9dbd |
| Fregatte Rumpf/Segel | `map-storm-hull`, `-sail` | #24224a, #6f7aa6 |
| Gegnerboot Rumpf | `map-storm-boat` | #9a6f8e |
- Nachtfassung (06.12., Land wirkte wie Tag): Weg gedämpft `map-storm-path-edge/-band/-mid/-dot` #5c4636, #a48a5c, #c4ac7c, #ece2c4 (Stadtstraßen #b08a58/#caa572); Dächer nachtblau `map-storm-roof` #3b4a8c, Licht #4f5fa4, Turm #2e3a78; Mauerstein #a2b0d4 (vorher #c9d3ea). Unverändert: Fackeln, Fenster `#ffd36a`, Holz, Flaggen.
- Verlauf `coast-sea-storm` in `GRADIENTS` (`src/svg-figure.js`): `{ type:'linear', x1:0,y1:0,x2:0,y2:1, stops:[[0,'#1b2a6b'],[0.55,'#24418f'],[1,'#2c5aa8']] }`. Sonst nur vorhandene Namen (`s1-glow`, `s1-iceglow`), keine negativen/NaN-Maße.

## Formen/SVG
Statisch: die Szene-SVG (Wegband, Land, Inseln, Wolken, Hindernisse) per `parseFigure`; Figuren: `export/kuestenwacht-albtraum/figures/*.svg` überschreiben gleichnamige Normal-Figuren (fregatte, fregatte-2 als dunkle Silhouetten mit Mastlaterne, Heck- und Bullaugenlicht; wrack, wrack-2; boot-*, kielwasser-*, segel-*, galeone, kringel, ring, schaum umgefärbt). Neu: `gischt` (Wellenkamm 44 x 18, x24 mit Klasse `curl`), `blitz`, `regen`, `schein` (Lichtkranz r 24 an 4 Torfackeln, Burg, Burgtor, Glocke, Klasse `pulse`). Wracks glimmen über die vorhandenen `glut*`/`flamme*`. Schiffsnamen entfallen (kein Text im Parser).

## Zustände
- Animationen siehe `animationen.json`: `bob` 2.0 s, 5.5 px und 2.5 Grad; `wave` 0.7 s; `flick` 0.35 s; `rain` 0.9 s; `strike` 11 s (Doppelschlag, 0.45 s); `pulse` 2.6 s.
- reduced motion: Figuren in Anfangslage, `rain` und `strike` unsichtbar, `pulse` Deckkraft 0.7 stehend.
- Handy 844x390: gleiche Szene skaliert; Regen halbieren (`NM_MOTION.maxCompact`-Muster).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/coast-nightmare-scene.js` (neu) | Datenmodul Szene, Figuren, Positionen |
| `src/svg-figure.js` | `GRADIENTS['coast-sea-storm']` |
| `src/painted-coast.js` / `src/render-painted.js` | Albtraum wählt Szene und Figurensatz, Klassen `rain`, `strike`, Sturmwerte |
| `src/config.js` | `COAST_MOTION` Albtraum-Werte, `obstacles` der drei Kacheln (Logik, Mensch) |

## Tests
- Bestehend bleiben grün (Normal unverändert). Neu `tests/painted.test.js`: `parseFigure` der Szene ohne NaN, nur Verläufe `coast-sea-storm`, `s1-glow`, `s1-iceglow`; jede Position verweist auf eine Figur und liegt in der viewBox; kein `blitz`/Wolke im Feldrechteck (50,50,800,560) außer Regen; Hindernis-Kacheln nicht auf Weg/Wasser.

## Messbare Abnahme
- Screenshot `#game` Albtraum bei 1280x800, 1920x1080, 844x390: Wegband klar (gemessen Wegmitte zu Land 2,2:1, Normal 1,4:1), Gegnerboot zu Meer >= 2:1 plus helle Kielwasser, kein Flächenlicht im Feld, Küste/Stege/Tore pixelgleich zu Normal.
- Kein Blitz oder Wolke im Feld; Regen im Feld höchstens 12 Striche.
