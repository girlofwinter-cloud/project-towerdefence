# Karte-GrandPrixRing-Albtraum (B-277 bis B-280): Grand-Prix-Ring im Albtraum als Neon-Nachtrennen unter Flutlicht, Variante A plus freundliche Effekte
Fläche: https://claude.ai/artifact/VqZn7kT4pfFTkE1mmTScE4#artboard-Karte-GrandPrixRing-Albtraum (Variante A, vom Menschen gewählt; Effekte 1-3 angelehnt an `#artboard-Karte-GrandPrixRing-Albtraum-B`, ohne Grusel). Backlog: B-277, B-278, B-279, B-280. Stand: agent/design-grandprix-bauvorlage@f57755d. Brief: `docs/design/briefs/grandprix-albtraum.md`.

Reihenfolge: B-277 -> B-278 -> B-279 -> B-280 (je ein Eintrag; B-278/B-279 dürfen als Block laufen). Kein Grusel: keine Geister, Grabsteine, Wracks, roten Augen.

## Maße
Gemeinsam für alle Teile:
- Weg, Hindernisse (Reifenstapel [18,1], [11,11]), Kiesbetten (`MAPS.race.gravel`), Bauplätze, Fahne [0,0] exakt wie `MAPS.race`. Nichts davon ändert sich.
- Einheiten: Kachel = 40 Spiel-px (`TILE`), Entwurfs-px 57 je Kachel (`PAINTED_STYLE.unit`, `K = TILE/57 = 0,7018`). Lage in Kacheln (Spalte, Zeile) ab Feld-Ecke oben links (0,0); Feld 20 x 14, Canvas-Rand 1,25 Kacheln (`FRAME_MARGIN`), dahinter Seitenzonen. Zahlen in Klammern = Entwurfs-px, wie `RACE_DECO` sie führt (dort übernehmen, nicht umrechnen).
- Bewegte Teile, die über die Canvas-Kante (Spalte -1,25 / 21,25, Zeile -1,25 / 15,25) reichen, zeichnen Canvas- und Seitenzonen-Ebene gleich (`drawSideMotion`), damit keine Stummel entstehen (vgl. Rotor-Fall in `RACE_DECO.pad`).
- Geräte: 1280x800, 1366x768, 844x390 (Handy quer) zeigen denselben Rasterweg. Auf 844x390 dürfen Masten 0, 2, 3 und die Tribüne links in der schmalen Seitenzone angeschnitten sein; ihre Lichtkegel liegen im Feld und bleiben sichtbar.

### B-277 Albtraum auf dem Ring spielbar (Logik/Balancing, nicht Designer-Teil)
- `MAPS.race.noNightmare` entfällt. Optik bis B-278: `src/nm-maps/race.js` bekommt nur `painted` (Boden `nm-meadow-1..3`, Weg-Rille `nm-meadow-path-groove`, sonst Tag-Weg) und `noVignette`. Kein `night-tint` auf dem Feld (wie Karte-Albtraum-Grundlage).
- Abhängigkeit: B-278 bis B-280 setzen B-277 voraus (Albtraum wählbar, `mapCards`/`mapSelectOptions` zeigen ihn).

### B-278 Nacht-Boden, Lichtinseln, Masten, Weg nachts
- Dunkelheit: ganze gemalte Fläche (Feld, Rand, Seitenzonen) mit `race-night-shade` α 0,55 (Dunkelgrad „mittel“). Keine Vignette: gleichmäßig, nur mit Löchern an den Lichtinseln.
- Lichtinseln (Ellipsen; Mitte in Kacheln ab Feld-Ecke, Halbachsen in Kacheln, Stärke):

| # | Mitte (Sp, Ze) | rx | ry | Stärke | Licht von |
|---|---|---|---|---|---|
| 0 | 3,6 / 2,5 | 4,0 | 2,4 | 1 | Mast 0 |
| 1 | 11,5 / 3,6 | 2,7 | 2,7 | 1 | Mast 1 |
| 2 | 17,5 / 7,0 | 2,4 | 3,2 | 1 | Mast 2 |
| 3 | 14,6 / 10,2 | 3,4 | 2,1 | 1 | Mast 3 |
| 4 | 3,6 / 11,4 | 4,0 | 2,2 | 1 | Mast 4 (Flackermast, B-280) |
| 5 | 1,4 / 6,9 | 1,9 | 3,0 | 0,55 | Tribüne links |

  Loch in der Dunkelheit je Insel: radialer Verlauf Deckung 1 (0) -> 0,85 (0,55) -> 0 (1). Lichttönung je Insel (Mischmodus screen): `race-night-lamp-glow` α 0,34 (0) -> 0,12 (0,6) -> 0 (1), mal Stärke.
- Flutlichtmasten (Fuß, Kopf in Kacheln; Lampenbank zur Inselmitte gedreht, Winkel = atan2(Insel - Kopf) - 90°):

| Mast | Fuß (Sp, Ze) [Entwurf] | Kopf (Sp, Ze) [Entwurf] | Ziel | Winkel | Lage |
|---|---|---|---|---|---|
| 0 | -2,81 / 1,82 [-160,104] | -2,81 / -0,77 [-160,-44] | 0 | -62,9° | Seitenzone links oben |
| 1 | 12,47 / -0,11 [711,-6] | 12,47 / -0,88 [711,-50] | 1 | 12,3° | Canvas-Rand oben (teils hinter HUD) |
| 2 | 22,63 / 8,46 [1290,482] | 22,63 / 6,25 [1290,356] | 2 | 81,6° | Seitenzone rechts |
| 3 | 22,42 / 15,12 [1278,862] | 22,42 / 13,02 [1278,742] | 3 | 109,8° | Seitenzone rechts unten |
| 4 | 5,58 / 15,44 [318,880] | 5,58 / 14,14 [318,806] | 4 | 144,2° | Canvas-Rand unten, zwischen HUD-Gruppen sichtbar |

- Mast (Entwurfs-px, Maßstab K): zwei Beine Fuß (±4) -> Kopf (±4, +8), Strich `ink` 5 + `race-steel` 2, rund; Zickzack-Streben alle 14 px `race-steel` 1,4. Lampenbank 66 x 28, rx 4, `race-night-bank`, Kontur `ink` 3; 10 Lampen r 4,3 bei x -24..24 (Schritt 12), y -6 und 4, `race-night-lamp`, Kontur `ink` 1,2; Neonkante unten `M-33 13 h66` Strich 3 `necro-glow-2`. Lampenschein r 60 (`race-night-lamp` 1 -> `race-night-lamp-glow` 0,55 bei 0,3 -> 0) kommt aus B-280 (Puls), nicht ins Rasterbild.
- Lichtkegel (Rasterbild, außer Mast 4): Viereck von Kopf ±18 px quer zur Richtung bis Inselmitte ± w, w = 0,75 · √((rx·nx)² + (ry·ny)²); linearer Verlauf Kopf -> Insel `race-night-lamp-glow` α 0,85 (0) -> 0,28 (0,6) -> 0 (1); Ebene screen, Weichzeichnung 3 px, Ebenen-Deckkraft 0,58 (= 0,25 + 0,6 · 0,55).
- Weg nachts: Form, Curbs, Markierungen, Bremsspuren, Kies, Rand-Reifenstapel, Leitplanken wie Tag (`raceSvg`), liegen **unter** der Dunkelheit (werden mit abgedunkelt). Kiesbett bleibt hell genug (siehe Abnahme).
- Reflektoren (über der Dunkelheit): auf beiden Seiten des gerundeten Wegs (`roundedSampler`, Radius `RACE_TRACK.radius` 38), ab Weglänge 20 alle 57 Entwurfs-px (1 Kachel), Abstand 30 Entwurfs-px (0,53 Kacheln) von der Mittellinie; Kern r 2,1, Schein r 4 Weichzeichnung 3 α 0,7, beide `necro-glow-2`. 116 Punkte (104 im Feld), nur innerhalb x -190..1330, y -80..880.
- Hindernis-Reifenstapel [18,1] und [11,11] über der Dunkelheit (voll hell, wie Einheiten), Form `TIRES`, Maßstab 1,19, Fuß (r+1)·57-3.
- Zielbogen (`RACE_DECO.arch`, Spalte -0,12, Zeilen 9,82..12,25) über der Dunkelheit, dazu Lichterkette: je Bannerseite (x -23 und 9) Birnen von y 564 bis 638 alle 9 px (18 Birnen), Kern r 1,9 `race-night-bulb`, Kontur `ink` 0,8, Schein r 5 `gold` α 0,45 weich 3. Schild-Schrift „ZIEL“ in `necro-glow-2`.
- Boden: `nm-meadow-1..3` als Verlauf, Mähmuster wie Tag (`race-mow-light`/`race-mow-dark`), Grasbüschel `race-night-tuft` α 0,7 (keine auf Weg- und Kieskacheln). `lit`/`sun` der Palette aus (litOpacity 0), Mottle wie Wiese-Albtraum.

### B-279 Rand: Tribünen, Videowand, Banden, Rennleitung, Startampel, Landeplatz
Ersetzt im Albtraum die Tag-Tribüne links und die Streckenposten; Rennleitungs-Fahne, Hubschrauber und Grill entfallen nachts (Brief: Tag-Tribüne und Posten nicht dazu).
- Nacht-Tribüne links: x -158..-60, y 198..512 = Sp -2,77..-1,05, Ze 3,47..8,98. Grund `race-night-stand`, Kontur `ink` 3, rx 5; Sitzreihen senkrecht alle 14 px `race-night-stand-line` 3. Köpfe in 7 Spalten (x -150, -136, -122, -108, -94, -80, -67), Reihen alle 13 px, jede zweite Spalte +6; Hemd/Haut aus `C.shirts`/`C.skins`, Kontur `ink` 1,2; darüber `race-night-crowd-shade` α 0,12. 26 % der Köpfe halten ein Handy: Rechteck 3 x 4 rx 1 `cream`, Schein r 6,5 `nm-rim-a` α 0,6 weich 3 (Marke `phone`).
- Dach außen: x -184..-158 (Sp -3,23..-2,77), `race-night-roof`, Kontur `ink` 3; Lampen alle 34 px ab y 210 (9 Stück): Gehäuse 14 x 12 `race-night-bank`, Lampe r 3,6 `race-night-lamp`; Schein r 13 (B-280). Neonkante bei x -158, Strich 2,5 + Schein 8 α 0,4 weich 7, `necro-glow-2`.
- Neonband vor dem Publikum x -56 (Sp -0,98), Strich 3 + Schein 10 α 0,45 weich 7, `necro-glow-2`.
- LED-Banden x -52..-38 (Sp -0,91..-0,67), 5 Felder je 62,8 px hoch, Grund `race-night-led`, Kontur `ink` 1,5; Schrift senkrecht (-90°), 9 px wie Tag-Banden, Breite 54, plus Schein-Kopie weich 3 α 0,9. Texte/Farben: GOBLIN-GRIP `gold`, OGERKRAFT ÖL `necro-glow-2`, FUNKENBRÄU `ice-b`, TROLLHAMMER `hp-good`, KOBOLD-KOLBEN `necro-glow-2`. Leitplanke davor x -28 (Sp -0,49), y 196..514.
- Videowand: x -170..-60, y 524..588 (Sp -2,98..-1,05, Ze 9,19..10,32). Rahmen `race-night-led` rx 5, Kontur `ink` 3; Schein darum (+6 px) `necro-glow-2` α 0,35 weich 7; Bild (Einzug 5, rx 2) `race-night-screen`; Karofahne 18 x 12 (Muster `p-karo`) bei (+14, +12) mit Stab 22 `race-line`; „NACHT“ 15 px `cream`, Kontur `ink` 3, Mitte (+70, +26); „GRAND PRIX“ 13 px `necro-glow-2`, Breite 88, Mitte (+55, +48), mit Schein-Kopie. Füße bei +22 und +88, Länge 10, `ink` 5.
- Obere Tribüne: y -74..-16 (Ze -1,30..-0,28), über die ganze Breite samt Seitenzonen (wie `RACE_DECO.top`), Grund `race-night-stand`, Kopfreihen y -62/-49/-36/-23 als Muster (Breite 84, Abstand 12, versetzt 6), darüber `race-night-crowd-shade` α 0,2. 70 Handys wie links (Marke `phone`). LED-Band y -15..-2, `race-night-led`, Kontur `ink` 1,5, Wörter alle 140 px ab x -130: NACHTRENNEN, FUNKENBRÄU, GOBLIN-GRIP, NACHTRENNEN, OGERKRAFT ÖL (Breite = Zeichen · 7, 9 px), abwechselnd `necro-glow-2`/`gold`, Schein-Kopie weich 3 α 0,8. Neonkante y -16 Strich 2,5 + Schein 8 α 0,4.
- Rennleitung (`RACE_DECO.control`, Mitte Sp 20,81, Fuß Ze 5,79): Tag-Form unter der Dunkelheit; darüber hell: Fensterschein um die Kanzel (Kanzel ±30, ±24) radial `nm-warm-light` α 0,7 -> 0; Kanzel (Einzug 3) `nm-warm-light` α 0,9, zwei Sprossen bei x ±gw/6 `ink` 2; zwei Köpfe r 3,4 `race-night-figure` bei (X-10, Schaft-oben-12) und (X+14, -11); Schaftfenster 14 x 20 rx 2 bei 22 % und 52 % der Schafthöhe; Sockelfenster 22 x 16 bei X±24, y Sockel+15; alle `nm-warm-light`, Kontur `ink` 2. Aufschrift RENNLEITUNG `cream` mit `ink` 3 über der Dunkelheit. Rotlicht (1204,72 = Sp 21,12, Ze 1,26): Kern r 3,5 `race-lamp-red`, Schein r 14 `race-lamp-red` α 0,9 -> 0 (Blinken B-280).
- Startampel (`RACE_DECO.lights`, Sp -2,56..-1,93, Ze 0,04..1,54) über der Dunkelheit: Kasten `race-karo-dark`, Lampen r 7; im Rasterbild alle aus (`race-lamp-off`), an = B-280 (Art `lamp`); Schein r 16 `race-lamp-red`, Glanzpunkt r 2 `race-night-lamp-hi` bei (-2,-2).
- Landeplatz (`RACE_DECO.pad`, Mitte Sp 20,63, Ze 10,53, r 0,56): Tag-Form ohne Hubschrauber unter der Dunkelheit; 10 Randlichter auf r 32 alle 36° ab 0°: Kern r 2,6 `race-night-pad-light`, Kontur `ink` 1, Schein r 7 `hp-good` α 0,35 weich 3 (still).
- Rand-Reserve (keine Rand-Deko dort): `raceDecoParts()`-Boxen ohne `stand`, `marshal`, `grill` plus Nacht-Tribüne [-186,190,-26,516], Videowand [-176,518,-54,600], Masten (Fuß-Box ±36 px um die Bank).

### B-280 Bewegung und Effekte
Reihenfolge = Wichtigkeit (Budget schneidet von hinten). Summe **Desktop 23, Handy 14** (Grenzen `NM_MOTION.maxDesktop` 60 / `maxCompact` 28).

| # | Art | Desktop/Handy | Wo | Werte |
|---|---|---|---|---|
| 1 | `lamp` (vorhanden) | 1/1 | Startampel, `raceMarks().lamp` | wie Tag, Farbe `race-lamp-red` |
| 2 | `beacon` (vorhanden) | 1/1 | Rotlicht Rennleitung | wie Tag |
| 3 | `flicker` (neu, Effekt 1) | 1/1 | Mast 4 (Kopf Sp 5,58, Ze 14,14) | siehe unten |
| 4 | `car` (neu, Effekt 2) | 1/1 | unterer Rand, Spur Ze 14,6 | siehe unten |
| 5 | `pulse` Gruppe | 1/1 | Lampenschein Masten 0-3 | r 42 Spiel-px, `race-night-lamp-glow`, base 0,6, alpha [0,8, 1], period 3,2 |
| 6 | `pulse` Gruppe | 1/1 | 9 Dachlampen Tribüne links | r 9, `race-night-lamp-glow`, base 0,5, alpha [0,8, 1], period 3,2 |
| 7 | `twinkle` (vorhanden) | 14/6 | Marke `phone` (Handys, Blitzlicht) | `nm-rim-a`, alpha [0,1, 0,9], period 2,6 |
| 8 | `fog` mit `at` (Effekt 3) | 3/2 | Lichtinseln 1, 3, 4 | siehe unten |

- **Effekt 1 Flackermast** (`flicker`, nur Mast 4; Masten 0-3 pulsen ruhig): Periode 9 s, Helligkeit a(t) linear zwischen Stützstellen [Anteil, a]: [0, 1], [0,04, 0,25], [0,05, 1], [0,08, 0,1], [0,09, 0,9], [0,10, 0,2], [0,12, 1], [1, 1]. a wirkt auf Lichtkegel (Sprite, α 0,58 · a, screen), Lampenschein r 42 (α 0,8 · a) und die 10 Lampen (Abdeckung `race-night-bank` α 0,85 · (1 - a)). Lichtinsel 4 bleibt hell (keine Spielwirkung). Funken: bei jedem Einbruch (0,04 und 0,08) 3 Funken ab Bank-Unterkante, r 1,6 `bolt`, 0,6 s, fallen 18 px, seitlich ±8 px, α 1 -> 0. Der Mast-4-Kegel steht deshalb nicht im Rasterbild, sondern als einmal gebautes Sprite (Weichzeichnung beim Bauen, nicht je Bild).
- **Effekt 2 Neon-Rennwagen** (`car`): alle 11 s eine Fahrt von x -180 nach 980 Spiel-px (Sp -4,5..24,5) in 4,2 s, links nach rechts, Spur y 584 (Ze 14,6, zwischen Feldkante 14,0 und Canvas-Kante 15,25), Ein-/Ausblenden 0,25 s. Fährt vor Mast 4, Leitplanke und Rand-Reifen; darf hinter HUD-Gruppen verschwinden. Wagen + Spur einmal als Sprite bauen, je Bild ein `drawImage`. Formen siehe Formen/SVG.
- **Effekt 3 Dunstbänke** (`fog` mit neuem Feld `at`, `rx`, `ry`): Mitten (Spiel-px) Insel 1 (460, 144), Insel 3 (584, 408), Insel 4 (144, 456); rx 130, ry 20, Farbe `race-night-haze`, alpha [0,10, 0,16], Schwanken ±50 px, Periode 16 s (Grundwerte `NM_MOTION.fog`); über dem Boden, unter Einheiten (Bewegungsebene), auf das Feld geclippt (wie heute). Handy: Inseln 1 und 3.
- **Effekt 4 Randschein** (`halo` in `src/nm-maps/race.js`, nur Albtraum-Look dieser Karte): heller Rand um jede Turm- und Gegnerfigur. Je Sprite-Schlüssel einmal gebaut: Figur-Alpha 8-mal versetzt (±1,5 px, auch diagonal) zeichnen, `source-in` mit `race-night-halo` füllen, beim Bauen 1 px weichzeichnen; je Bild ein `drawImage` vor der Figur. Kein `shadowBlur`, kein `ctx.filter` je Bild. Nicht für Reichweite, Bauvorschau, Lebensbalken, Geschosse. Ergänzt `nm-rim` und `nm-warm-light`, ersetzt nichts.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Boden 1..3 | `nm-meadow-1` / `-2` / `-3` | #6e927c / #476a5e / #34504e |
| Weg Rille / Kontur / Linie / Asphalt / Mitte | `nm-meadow-path-groove` / `ink` / `race-line` / `race-asphalt` / `race-asphalt-light` | #1f302c / #2b1a10 / #f6f1e4 / #5a5e68 / #6c707a |
| Curb, Karo, Reifen, Kies | `flag-red`-Curb wie Tag, `race-karo-dark`, `race-tire`/`race-tire-hi`, `race-gravel`/`-dot`/`-light` | wie Tag |
| Mähmuster | `race-mow-light` / `race-mow-dark` | wie Tag |
| Dotkind / Tupfen | `tuft`, `race-night-tuft` (3 x) | #8fb59a |
| Bäume / Fels / Klippe | entfällt (`treeChance` 0, `noCliffs`) | |
| Vignette | 0 (`noVignette`), kein `night-tint` auf dem Feld | |
| Licht | Lichtinseln (oben), `nm-warm-light` unter Türmen bleibt | #ffe2a0 |
| Dunkelheit | `race-night-shade`, Deckkraft 0,55 | #0c1330 |
| Neon (Reflektoren, Bänder, Banden, Videowand) | `necro-glow-2` | #ff5fd0 |
| Banden-Farben | `gold`, `ice-b`, `hp-good` | #f2c14e, #8fd8f2, #74d048 |
| Fenster Rennleitung | `nm-warm-light` | #ffe2a0 |
| Handy-Leuchten, Blitzlicht | `nm-rim-a`, `cream` | #e8f4ff, #fff3d2 |
| Rotlicht, Ampel an/aus | `race-lamp-red`, `race-lamp-off` | #ff4a3a, #5a2a26 |
| Funken | `bolt` | #fff6a8 |
| Kontur überall | `ink` | #2b1a10 |
- neu: `race-night-shade` = #0c1330, Dunkelheit über dem gemalten Bild des Rings im Albtraum (Deckkraft 0,55, Löcher an Lichtinseln).
- neu: `race-night-lamp` = #fffbe0, Flutlicht-Lampen und Lampenkern.
- neu: `race-night-lamp-glow` = #fff1c0, Lichtkegel, Lichtinsel-Tönung, Lampenschein.
- neu: `race-night-bank` = #2e2c38, Gehäuse der Lampenbänke.
- neu: `race-night-stand` = #2a2840, Tribünen-Grund nachts.
- neu: `race-night-stand-line` = #3a3858, Sitzreihen nachts.
- neu: `race-night-roof` = #1c1b2a, Tribünendach nachts.
- neu: `race-night-led` = #14122a, LED-Banden und Videowand-Rahmen.
- neu: `race-night-screen` = #241a44, Bild der Videowand, Cockpit des Rennwagens.
- neu: `race-night-crowd-shade` = #120f24, Schattenschleier über dem Publikum (α 0,12 links, 0,2 oben).
- neu: `race-night-figure` = #3a3044, Köpfe in der Rennleitung.
- neu: `race-night-tuft` = #8fb59a, Grasbüschel nachts.
- neu: `race-night-bulb` = #fff6c8, Birnen am Zielbogen.
- neu: `race-night-pad-light` = #c8ffb0, Randlichter Landeplatz.
- neu: `race-night-lamp-hi` = #ffd0c8, Glanzpunkt der Ampel-Lampe.
- neu: `race-night-haze` = #d8e0e8, Dunstbänke im Flutlicht (α 0,10..0,16).
- neu: `race-night-halo` = rgba(255,243,210,0.55), Randschein um Türme und Gegner (cream α 0,55).
- Kontrast (gemessen nach WCAG-Formel): `necro-glow-2` auf `race-night-led` 6,8:1; `gold` auf `race-night-led` 10,9:1; `cream` mit `ink`-Kontur auf `race-night-screen` > 12:1. Weg in dunklen Zonen: Asphalt-Fläche zu Boden ~1:1 (wie am Tag 1,1:1), erkennbar über Randlinie `race-line` abgedunkelt (~2,5:1) und Reflektoren `necro-glow-2` (~4,4:1 zum dunklen Boden).

## Formen/SVG
```js
// Neon-Rennwagen, Box 36 x 14 Spiel-px, Ursprung oben links, Fahrtrichtung +x, Boden y 14.
// Sprite einmal bauen (Box -44..60 x 0..14 inkl. Spur und Scheinwerfer), Drehpunkt keiner.
const CAR_BODY = new Path2D('M1 11 L3 7 L11 6 L15 2 L22 2 L26 6 L34 8 L36 11 Z');   // necro-glow-2, ink 1.5
const CAR_WING = new Path2D('M0 3 H6 V6 H0 Z');                                     // race-night-bank, ink 1
const CAR_COCKPIT = new Path2D('M16 3.5 L21 3.5 L23.5 6 L14.5 6 Z');                // race-night-screen, cream-Glanz 1 px oben
const CAR_STRIPE = new Path2D('M11 8.5 H30');                                       // race-line, Strich 1.5
// Räder: arc(8, 11, 3) und arc(29, 11, 3), race-tire, ink 1.5. Rücklicht: rect(0.5, 7, 2, 2) race-lamp-red.
const CAR_HEADLIGHT = new Path2D('M36 9 L58 5 L58 13 Z');                           // race-night-lamp α 0.3
// Rücklichtspur: Linie (-42, 8) -> (1, 8), Verlauf race-lamp-red α 0 -> 0.55, Strich 3; darunter Schein Strich 8 α 0.2.

// Lampenbank eines Masts, Entwurfs-px, Mitte (0,0) = Mastkopf, gedreht um Winkel aus der Masttabelle, Maßstab K.
const MAST_BANK = new Path2D('M-29 -15 H29 Q33 -15 33 -11 V9 Q33 13 29 13 H-29 Q-33 13 -33 9 V-11 Q-33 -15 -29 -15 Z'); // race-night-bank, ink 3
const MAST_NEON = new Path2D('M-33 13 h66');                                        // necro-glow-2, Strich 3
// Lampen: x in [-24,-12,0,12,24], y in [-6,4], r 4.3, race-night-lamp, ink 1.2.
```
- Mastbeine/Streben, Lichtkegel, Tribünen, Videowand, Rennleitung-Fenster als SVG-Text im gemalten Bild wie `raceDecoSvg` (Generator der Fläche: Funktionen `mast`, `beam`, `nightStand`, `topStand`, `controlLit`, `padLit`; Werte oben vollständig).

## Zustände
- Normal (Albtraum, Dunkelgrad 0,55): wie Fläche; alle Einheiten, Reichweiten, Bauvorschau, Lebensbalken voll hell (liegen über dem Rasterbild, Dunkelheit ist Teil des Hintergrunds).
- Turm gewählt / Bauvorschau / zu teuer / eingefroren / Boss / Stufe 1-3: unverändert wie auf anderen Albtraum-Karten, dazu Randschein (Effekt 4) um Figur, auch eingefroren und golden.
- Welle läuft / Pause: Bewegung läuft nach Uhrzeit wie andere Albtraum-Karten.
- Normal-Look (Tag) dieser Karte: unverändert (nur `day`-Liste, kein Halo, keine Nacht-Teile).
- Handy (`compactMotion`): Budget 14 (Tabelle), Rest gleich.
- reduced motion: alles steht (T = 0): Ampel 3 Lampen an, Rotlicht an, Flackermast hell (a = 1, keine Funken), Rennwagen ausgeblendet (`hideStill`), Dunst an Startlage, Puls und Funkeln still. Randschein bleibt (still).
- Barrierefreiheit: Weg nicht nur über Farbe erkennbar (Randlinie, Curbs, Reflektor-Reihe); Hindernisse voll hell mit Form; Kies über Kornmuster. Keine Tippziele (nur Kartenbild).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | B-277: `MAPS.race.noNightmare` weg; Musik `nightmare.byMap.race` (Vorschlag Titel der Wiese, Mensch entscheidet). B-280: `NM_MOTION.flicker` {period 9, curve, sparks 3, sparkLife 0.6, sparkFall 18, sparkDrift 8, sparkR 1.6}, `NM_MOTION.car` {period 11, drive 4.2, from -180, to 980, y 584, fade 0.25}; Werte B-278/B-279 als `RACE_NIGHT` (Inseln, Masten, Dunkelgrad 0,55, Reflektor-Abstände) |
| `src/nm-maps/race.js` | B-277 `painted`; B-278 `svgOver` (Tag-Deko unter Dunkelheit, Tönung, Dunkelheit, Reflektoren, Kegel 0-3), `svgDeco` (Masten, Zielbogen, Hindernisse); B-279 Rand in `svgDeco`, `reserve`, `marks` (phone, lamp, beacon, masts); B-280 `motion`, `halo` |
| `src/painted-race.js` | Hilfen für Nachtteile (`raceNightSvg`, Marken `phone`); Tag-Funktionen unverändert |
| `src/render-nightmare.js` | Arten `flicker`, `car`; `fog` mit `at`/`rx`/`ry` |
| `src/sprites.js` | `haloSprite(key, sprite, color, r)` (einmal je Schlüssel) |
| `src/render-towers.js`, `src/render-enemies.js` (oder `render.js` Zeile ~354) | Halo vor der Figur, wenn `nightmareOf(mapId).halo` und Look Albtraum |
| `src/nm-maps/index.js` | Kopfkommentar um `halo`, `flicker`, `car` ergänzen |
| `docs/design/system/TOKENS.md` | 17 neue `race-night-*` |
IDs: keine DOM-Änderung; `#map-select`, `#game` bleiben.

## Tests
- Bestehend, Änderung nötig (B-277, entscheidet der Mensch): `tests/game.test.js:4310` (`MAPS.race.noNightmare === true`), `tests/screens.test.js:772-775` (Ring ohne Albtraum in `mapCards`/`mapSelectOptions`). Balancing: `tests/balance/albtraum.test.js` um `race` (perfektes Spiel bis Welle 20, nicht leichter als Normal, Kanonen-Mix).
- Bestehend, bleiben grün: Normal-Look-Tests Ring (`tests/painted.test.js` ab ~1982), `tests/nm-maps-k1/k2.test.js` Budget-Tests (Ring kommt in die Schleife).
- Neu B-278 (`tests/painted.test.js` oder `tests/nm-maps-k2.test.js`): Albtraum-SVG `race` enthält 6 Insel-Löcher, 5 Masten, 116 Reflektoren, Dunkelheit-Deckkraft 0,55; Hindernisse und Zielbogen stehen im SVG nach der Dunkelheit; `buildable` identisch zum Normal-Look.
- Neu B-279: kein Teil der Rand-Deko (Tribünen, Videowand, Banden, Ampel, Masten) überdeckt eine Feldkachel mehr als heute der Tag-Zielbogen (Box gegen [0,0,1140,798]); Marken `phone` vorhanden (> 50).
- Neu B-280 (`tests/nm-maps-k2.test.js`, `tests/render.test.js`): `motionParticles('race')` 23 Teile, compact 14, Reihenfolge der Tabelle; `flicker` a(0,045) < 1, a(0,5) = 1, reduced a = 1 und 0 Funken; `car` x(0) = -180, x(4,2) = 980, y 584, reduced unsichtbar; Dunst-Mitten an Inseln 1, 3, 4; Halo: `spriteStats.builds` steigt je Schlüssel genau einmal, zweites Bild baut nichts; Proxy-Kontext zeigt beim Zeichnen keinen gesetzten `shadowBlur`/`filter`; kein Halo im Normal-Look und auf anderen Karten.

## Messbare Abnahme
- B-277: Albtraum auf dem Ring in `#map-select` wählbar; `npm test`, `npm run test:balance` grün.
- B-278: Pixelprobe 1280x800 in Lichtinsel 1 (Kachel 11,3) mindestens doppelt so hell wie in dunkler Kachel (8,12); Randlinie zu dunklem Boden ≥ 2,5:1, Reflektor ≥ 4:1; Kiesbett-Kachel (18,9) heller als Gras daneben (18,8) um ≥ 1,5:1.
- B-278: Gegner (Goblin, Tank) und Turm (Kanone 1) in dunkelster Kachel (8,12) auf Screenshot 1280x800 und 844x390 klar erkennbar (Vergleichsbild im PR).
- B-279: Screenshot `#game` 1280x800 zeigt Nacht-Tribüne, Videowand, obere Tribüne in HUD-Lücken, Rennleitung mit Fenstern, Landeplatz mit 10 Lichtern; weicht von der Fläche nur in Kantenglättung ab.
- B-280: Bildzeit mit allen Effekten bei 1280x800 ≤ +1 ms gegenüber Normal-Look (Performance-Panel, 10 s Welle); Rennwagen in 12 s genau einmal sichtbar; Flackern höchstens 2 Einbrüche je 9 s; `prefers-reduced-motion` (Playwright `reducedMotion: 'reduce'`): zwei Screenshots im Abstand 2 s pixelgleich.
- Alle: Konsole ohne Fehler, `npm test`, `npm run test:e2e` grün; Karte nur auf Testserver, Live entscheidet der Mensch.

## Selbstprüfung gegen Referenz (`docs/design/karten-referenz/`)
- Detaildichte wie Runde 2 (Tribünen mit Publikum, Masten, Banden, Reflektoren): ja.
- Rand ohne Abdunkeln-Vignette, Großes nur im Rand, Weg läuft aus dem Bild: ja (gleichmäßige Nacht, Löcher an Inseln).
- Konturen `ink` auf allen Kanten: ja.
- Vorhandene Effekte wiederverwendet (`lamp`, `beacon`, `pulse`, `twinkle`, `fog`, `nm-warm-light`, `nm-rim`): ja; neu begründet: `flicker` (Wunsch Mensch, eine Stelle), `car` (Wunsch Mensch), Halo (Lesbarkeit dunkler Gegner).
- Kontrast: ja über Linie/Reflektoren; Asphaltfläche in Dunkelzonen bewusst ~1:1 wie am Tag.
- Kartenkarte im Startbildschirm: Albtraum-Karte des Rings mit vorhandenem Vorschau-Mechanismus, Name „Grand-Prix-Ring“; Musik offen (Frage).

## Offen (Frage an den Menschen, nicht Teil der Einträge)
- HUD-Holz im Albtraum auf dieser Karte (B-193): violettes Albtraum-Holz wie Fläche oder eigenes Nacht-Holz?
- Musik `nightmare.byMap.race`: Titel der Wiese (Vorschlag) oder eigener?
