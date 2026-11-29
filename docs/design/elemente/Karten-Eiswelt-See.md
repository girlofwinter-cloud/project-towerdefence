# Karte-Eiswelt-See (Nachfolger B-262): Gefrorener See in einer Lichtung und offenes Wasser rechts unten, Normal und Albtraum
Fläche: Claude Design "Eiswelt-See Overhaul" (Main = Normal Desktop, Albtraum-Desktop, Normal-Handy, Albtraum-Handy, Detail-See). Keine Bauteil-Bibliothek-Fläche. Backlog: B-<nr>. Stand: agent/tageseffekte@5100c93.

## Maße
- Koordinaten: **Entwurfs-px** (Feld ab 0,0, Kachel `unit` 57) für alle Pfade unten; Deko-Fußpunkte in **Fläche-px** (Desktop 1280x800, Feld ab 160,64, Kachel 48) wie `LANDMARKS`, Umrechnung `ex()/ey()`; Formen-Maßstab in Fläche-px, im Entwurf `· SC` (1,1875). Bewegung in **Spiel-px**: (Fläche − 160, Fläche − 64) · 5/6.
- See: links mittig, Fläche-px x 14–140, y 266–504, ganz im Bild bei 1280x800; frei von HUD-Leiste (endet y 62), Fahne (x ≥ 105, y ≥ 550) und Weg-Einlauf (y 640).
- **Kein Bach**: der See steht ohne Zufluss in seiner Lichtung (`BROOK` entfällt).
- Offenes Wasser rechts unten: geschwungene Fläche (nicht mehr gleich dicker Strich) vom rechten Rand (y 482–526) zum unteren Rand (x 1166–1200), Breite 34–48 Fläche-px, an der Biegung y 600–720 am breitesten; innerste Kante x 1166, mit Kontur 1151 > Feldrand 1120.
- Handy 844x390 quer: See bei x 62–135, y 116–253 CSS-px; HUD-Block deckt nur die obere linke Ecke, Fähigkeiten-Knöpfe sitzen auf dem Eis. Offenes Wasser liegt auf dem Handy unter der rechten Knopfspalte (nur Rand sichtbar).
- Alles außerhalb des Feldes inkl. halber Strichbreite: See max x −21,4 + 20,2 = −1,2; Wasser min x 1194,6 − 17,8 = 1176,8 > 1140 Entwurfs-px.

## Tokens
Keine neuen Tokens. Farben = vorhandene Paletten der Karte (Normal `MAPS.ice.theme.painted` bzw. `PAINTED_PALETTE`, Albtraum `src/nm-maps/ice.js` `painted`) und vorhandene Tokens.
| Teil | Normal | Albtraum |
|---|---|---|
| Kontur | `ink` #2b1a10 | `ink` #2b1a10 |
| Schneeufer See + Wasser | `painted.snow` #ffffff | `nm-snow-ice` #eef4ff (= painted.snow) |
| Uferschatten | `map-ice-2` #cfe1ee | `nm-ice-path-earth` #a8c2e2 |
| Eiskante (Saum innen), Schelfeis am Wasser | `map-ice-1` #eef6fb | `nm-rim-ice` #e6f6ff |
| Eis radial Rand → Mitte (Stopps 1 / .8 / .5 / 0) | `map-ice-1` #eef6fb → `map-ice-2` #cfe1ee → `map-ice-3` #a9c6dc → `map-ice-path-groove` #8fb0c8 | `nm-froz-a` #d8f0ff → `nm-froz-b` #9cc8ea → `nm-froz-c` #6a98c8 → `nm-ice-path-edge` #3a4a7a |
| Schelfeis-Strichel (dasharray 9 14) | `map-ice-2` | `nm-froz-b` |
| Risse Saum / Kern | #ffffff / `map-ice-path-edge` #4f6682 | `nm-rim-ice` / `nm-ice-path-groove` #1c2244 |
| Glanzstreifen | #ffffff α .5/.6/.35 | `nm-frost-light` #bff0ff α .5/.6/.35 |
| Eisloch (oben → unten), offenes Wasser (quer: Rand → Mitte → Rand = unten → oben → unten) | `map-ice-path-edge` #4f6682 → `painted.path[1]` #2f4560 | `nm-ice-water` #1e3a6a → `nm-ice-path-groove` #1c2244 |
| Glanz im Loch, Strömungs-Strichel | `painted.dots[2]` #7fe0ff | `nm-frost-rune` #7fe0ff |
| Leuchtring Loch | – | `nm-frost-rune` α .8, weich |
| Scholle | `map-ice-1` | `nm-froz-block` #cfeaf8 |
| Glitzer | #ffffff, `painted.dots[1]` #bff0ff | `nm-frost-light`, #ffffff |
| Wesen (nur Albtraum, Schalter, Standard aus) | – | `nm-ice-shadow` #1c2050 α .55, Schein `nm-rune-deep` #8a4aff α .22, Augen `nm-eye-frost` #9fe8ff |
| Deko | pine: `painted.pine` (#285f52/#2f6f5f/#3d8270), Stamm `PAINTED_PALETTE.trunk[0]`; bare: `trunk[1]` #7a4d27, Linie `pine[3]`; rock: `painted.rock` + Schneekappe `snow`; snowMound: Schnee `snow`, Linie `map-ice-2`; Schilf: Halme `theme.decor.woodDark` #6a7f96, Kolben `trunk[1]` | iceFir/iceFirSmall (`nm-fir-a/-b`, `nm-snow-ice`), bare: Stamm #3a3046 (wie iceFir), Linie `nm-icicle-map`; rockSnow, iceCrystal, snowMound; Schilf: Halme `nm-ice-path-earth`, Kolben `nm-grave-ice-b` #6a7494 |

## Formen/SVG
Ersetzt `LAKE`, `BROOK` (entfällt), `WATER`, `iceWater(k)` in `src/nm-maps/ice.js`. Gruppen `${k.id}-frozen-lake` und `${k.id}-open-water` bleiben.
```js
const LAKE = 'M-154.4 280.2 C-135.4 249.4 -66.5 239.9 -40.4 268.4 C-21.4 289.8 -30.9 330.1 -33.2 361 C-35.6 394.2 -23.8 434.6 -38 472.6 C-57 513 -114 522.5 -144.9 498.8 C-171 477.4 -166.2 437 -163.9 408.5 C-161.5 377.6 -173.4 315.9 -154.4 280.2 Z';
const LUMPS = [[-152, 275.5, 11.9], [-45.1, 261.2, 10.7], [-28.5, 363.4, 8.3], [-33.2, 467.9, 10.7], [-135.4, 513, 13.1], [-168.6, 403.8, 9.5]]; // Schneeklumpen am Ufer [x, y, r]
// Offenes Wasser als Fläche (Entwurfs-px); Mittellinie für Strömung/Schollen wie heute in Fläche-px (7 Punkte, waterSamples bleibt)
const WATER_SHAPE = 'M1365.6 496.4 C1330 503.5 1308.6 510.6 1287.2 524.9 C1254 546.2 1227.9 572.4 1220.8 603.2 C1211.2 641.2 1204.1 669.8 1208.9 695.9 C1213.6 731.5 1239.8 755.2 1235 779 C1230.2 812.2 1208.9 836 1206.5 862.1 C1204.1 883.5 1197 904.9 1194.6 933.4 L1235 933.4 C1237.4 904.9 1242.1 883.5 1246.9 864.5 C1254 838.4 1289.6 812.2 1287.2 783.8 C1284.9 755.2 1263.5 741 1265.9 717.2 C1268.2 684 1270.6 660.2 1268.2 641.2 C1265.9 612.8 1287.2 591.4 1308.6 579.5 C1325.2 570 1344.2 555.8 1365.6 548.6 Z';
const WATER = [[1310, 504], [1262, 520], [1214, 550], [1206, 600], [1198, 650], [1230, 720], [1184, 850]].map(([x, y]) => [ex(x), ey(y)]);
const WLUMPS = [[1199.4, 643.6, 10.7], [1280.1, 510.6, 10.7], [1287.2, 641.2, 11.9], [1218.4, 783.8, 9.5], [1270.6, 862.1, 10.7], [1187.5, 916.8, 9.5]];
const SHELF = 'M1230.2 589 L1242.1 574.8 L1251.6 584.2 L1239.8 596.1 Z M1218.4 667.4 L1225.5 650.8 L1235 662.6 L1225.5 676.9 Z M1277.8 684 L1270.6 669.8 L1261.1 684 L1270.6 695.9 Z M1242.1 764.8 L1251.6 750.5 L1258.8 764.8 L1249.2 774.2 Z M1216 874 L1223.1 859.8 L1232.6 871.6 L1223.1 883.5 Z'; // Schelfeis-Schollen am Rand
const HOLES = 'M-90.2 425.1 C-85.5 408.5 -57 406.1 -46.3 420.4 C-36.8 434.6 -51.1 452.4 -71.2 451.2 C-87.9 450.1 -95 438.2 -90.2 425.1 Z M-71.2 308.8 C-68.9 299.2 -52.2 296.9 -47.5 306.4 C-43.9 315.9 -54.6 323 -61.8 321.8 C-70.1 320.6 -73.6 315.9 -71.2 308.8 Z';
const CRACKS = 'M-71.2 434.6 L-92.6 410.9 L-99.8 380 M-92.6 410.9 L-125.9 422.8 L-144.9 413.2 M-57 422.8 L-42.8 394.2 L-47.5 361 M-76 448.9 L-87.9 482.1 L-80.8 505.9 M-49.9 441.8 L-33.2 446.5';
const GLARE = [['M-161.5 365.8 L-71.2 275.5 M-149.6 380 L-61.8 292.1', 14, 0.5], ['M-137.8 396.6 L-52.2 311.1', 5, 0.6], ['M-116.4 501.1 L-42.8 427.5', 9.5, 0.35]]; // [d, Breite, Deckkraft]
const CREATURE = 'M-123.5 315.9 C-142.5 358.6 -152 399 -137.8 437 C-125.9 467.9 -97.4 482.1 -109.2 508.2'; // nur Albtraum, Schalter
const EYES = 'M-134.2 294.5 L-124.7 296.9 L-129.4 302.8 Z M-108.1 294.5 L-117.6 296.9 L-112.8 302.8 Z';
```
Zeichenreihenfolge in `frozen-lake` (Breiten Entwurfs-px):
1. `LAKE` fill+stroke `ink` 40,4, LUMPS `ink` r+4,2 → LUMPS Ufer r → `LAKE` fill+stroke Ufer 32 → `LAKE` stroke Uferschatten 14,3 `translate(3.6 5.9)` α .8.
2. `LAKE` fill Eis radial (cx .56, cy .58, r .62). Clip `LAKE`: Uferschatten 26 `translate(4.8 10.7)` α .55 → Eiskante 18 α .95 → [Wesen] → GLARE → CRACKS Saum 4,3 α .9, Kern 1,7.
3. `LAKE` stroke `ink` 4.
4. HOLES fill+stroke Eiskante 8 → HOLES fill Loch-Verlauf + stroke `ink` 3 → Glanzbogen 'M-83.1 420.4 Q-71.2 414.5 -57 419.2 M-64.1 305.2 Q-57 301.6 -49.9 304' stroke Glanz im Loch 1,9 α .8.
5. Wesen (nur Albtraum, wenn Schalter an): CREATURE stroke `nm-rune-deep` 45 α .22 blur 7; stroke `nm-ice-shadow` 24 α .55 blur 4; Kopf ellipse (-121.1, 301.6) rx 22,6 ry 16,6 α .6; Kopfschein (-121.1, 296.9) rx 20,2 ry 11,9 `nm-eye-frost` α .35 blur; EYES fill `nm-eye-frost`.
Zeichenreihenfolge in `open-water`:
1. `WATER_SHAPE` fill+stroke `ink` 35,6, WLUMPS `ink` r+4,2 → WLUMPS Ufer r → `WATER_SHAPE` fill+stroke Ufer 28,5 → Uferschatten stroke 11,9 `translate(3.6 5.9)` α .8.
2. `WATER_SHAPE` fill Wasser (linear quer, Rand–Mitte–Rand) + stroke `ink` 3,6. Clip `WATER_SHAPE`: stroke Eiskante 11,9, darüber stroke `map-ice-2`/`nm-froz-b` 11,9 `dasharray 10.7 16.6` α .9 (gezacktes Schelfeis).
3. SHELF fill Eiskante, stroke `ink` 1,9.
4. Landmarke HELM (Albtraum) bleibt bei (1212, 484), steht oberhalb des Ufers.
Lichtung und Wasserufer (neue Liste `LAKE_DECO`, Fläche-px Fuß, nach y sortiert, nach See und Wasser gezeichnet; Bäume, Felsen, Hügel vorn verdecken Ufer teilweise). Art: P = Tanne (Normal `pine` s 0,7·g, Albtraum `iceFir` s 0,55·g), S = kleine Tanne (`pine` 0,5·g / `iceFirSmall` 0,85·g), B = `bare` 0,62·g, R = `rock` / `rockSnow` 0,95·g, M = `snowMound` 0,72·g, Q = Schilf 1·g, X = Normal kleine Tanne / Albtraum Landmarke SWORD:
```js
const LAKE_DECO = [[64, 116, 'P', 0.92], [112, 128, 'B', 1], [18, 140, 'P', 1], [146, 150, 'S', 1], [86, 192, 'M', 1], [36, 206, 'P', 0.95], [128, 244, 'X', 1], [12, 262, 'R', 1], [74, 268, 'Q', 1], [138, 334, 'Q', 0.9], [-2, 356, 'P', 0.92], [144, 404, 'R', 0.85], [6, 452, 'S', 0.9], [8, 470, 'Q', 1], [102, 508, 'M', 0.8], [40, 512, 'Q', 1.05], [70, 566, 'B', 0.95], [22, 584, 'P', 1.02], [50, 628, 'S', 0.9],
  // Wasser rechts unten
  [1282, 470, 'P', 0.95], [1160, 560, 'R', 0.9], [1236, 596, 'Q', 1], [1284, 610, 'P', 1], [1166, 646, 'Q', 0.9], [1150, 690, 'S', 0.9], [1276, 700, 'P', 0.95], [1214, 702, 'R', 0.7], [1252, 764, 'M', 0.9], [1150, 806, 'P', 1], [1266, 812, 'B', 0.95]]; // Fels (1214, 702) liegt im Wasser
// Albtraum zusätzlich iceCrystal Fuß (150, 300) s 0,55
```
Neue Form Schilf `reed` (Box 28 × 32, Fuß (14, 30)), Farben c.reed / c.reedHead / c.snow:
```html
<ellipse cx="15" cy="30" rx="13" ry="2.6" fill="SCHATTEN"/>
<path d="M6 30 Q4 18 7 9 M12 30 Q12 16 14 4 M18 30 Q20 20 24 12 M10 30 Q16 24 26 23" stroke="#2b1a10" stroke-width="4.6" fill="none" stroke-linecap="round"/>
<path d="(gleich)" stroke="REED" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<path d="M4.6 9 a2.6 5.4 0 1 0 5.2 0 a2.6 5.4 0 1 0 -5.2 0 M11.4 4.5 a2.6 5.4 0 1 0 5.2 0 a2.6 5.4 0 1 0 -5.2 0 M21.6 12 a2.4 5 0 1 0 4.8 0 a2.4 5 0 1 0 -4.8 0" fill="REED_HEAD" stroke="#2b1a10" stroke-width="2"/>
<path d="M5 4 a2.2 1.5 0 1 0 4.4 0 a2.2 1.5 0 1 0 -4.4 0 M11.8 -0.6 a2.2 1.5 0 1 0 4.4 0 a2.2 1.5 0 1 0 -4.4 0 M22 7.4 a2 1.4 0 1 0 4 0 a2 1.4 0 1 0 -4 0" fill="SCHNEE" stroke="#2b1a10" stroke-width="1.4"/>
```
Normal-Look braucht `pine`, `bare`, `rock` aus `render-painted.js` (Farben der Eiswelt-Palette) und `snowMound` aus `nm-maps/ice.js` mit Normal-Farben (Schnee `snow`, Linie `map-ice-2`, Schatten rgba(38,64,108,.18)).
Landmarken Albtraum (`LANDMARKS`): SWORD (108, 440) → (128, 244) (sonst auf dem See); alle anderen bleiben.
`RESERVE`/`dayReserve`: `lakeBox(LAKE, 30)` und `lakeBox(WATER_SHAPE, 20)` (statt BROOK und alter WATER-Box); LAKE_DECO ersetzt dort die Zufallsbäume.

## Zustände
- Normal (`daySvgUnder`) und Albtraum (`svgUnder`): gleiche Formen und Lagen, Palette und Deko-Formen laut Tabelle.
- Wesen unter dem Eis: Schalter im Albtraum-Thema (z. B. `underIce: false`), Standard aus; an = Schicht 7 plus Bewegung blink/pulse.
- Bewegung Normal (`day`): Strömung (3 Linien) und 4 bob-Schollen folgen dem neuen `WATER` automatisch (Farbe Strömung `painted.dots[2]`, Schollen `map-ice-1`); `LAKE_SPARKLE` (twinkle) = [[-95, 200], [-58.3, 188.3], [-28.3, 328.3], [-80, 343.3]]; neu ripple [-46.7, 305, 12, 5] und [-41.7, 218.3, 7, 3] (#ffffff); neu bob Scholle im Loch `at` [-50, 303.3] scale ·0,5. Summe Desktop 21 + 3 = 24, Handy 12 + 2 = 14.
- Bewegung Albtraum (`motion`): ripple See → [-46.7, 305, 16, 6]; ripple rechts (825, 420) → zweites Eisloch [-41.7, 218.3, 8, 3]; neu pulse Leuchtring [-46.7, 305] `nm-frost-rune` r 12 (dafür fall fein 18 → 17); glint/bob am Wasser bleiben. Wesen an: blink `at` [-85, 210], pulse Kopfschein `nm-eye-frost` [-85, 208.3] (dafür fog 5 → 4). Summe ≤ `maxDesktop` 60 / `maxCompact` 28.
- reduced motion: Bewegungsschicht steht (wie heute), Bild vollständig.
- Barrierefreiheit: reine Deko, kein Text, Bauplätze unverändert.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/nm-maps/ice.js` | `LAKE`, `WATER`, neu `WATER_SHAPE`, `WLUMPS`, `SHELF`, `HOLES`, `CRACKS`, `GLARE`, `CREATURE`, `EYES`, `LUMPS`, `LAKE_DECO`, Form `reed`; `BROOK` entfernen; `iceWater(k)` neu (Farben aus der Palette `c` des Looks); `LANDMARKS` SWORD; `RESERVE`, `LAKE_SPARKLE`, `motion`, `day` |
| `src/render-painted.js` | nur falls nötig: `pine`/`bare`/`rock` für `LAKE_DECO` im Normal-Look exportieren |
| `src/config.js` | nichts |

## Tests
- `tests/render.test.js` "B-262 Eiswelt: See, Bach und offenes Wasser …": Gruppen `day-frozen-lake`/`day-open-water` bleiben, Feldabstand hält (Werte oben); bleibt unverändert grün. Absolute Pfade nur mit Großbuchstaben; Klumpen relativ (werden übersprungen).
- `tests/nm-maps-k2.test.js` (IDs, Landmarken nicht auf Bauplätzen, Bewegung ≤ Obergrenze, reserve): bleiben grün.
- Neu in `tests/render.test.js`: Normal- und Albtraum-SVG enthalten `LAKE` und `WATER_SHAPE`, kein `BROOK`; Albtraum mit Schalter aus ohne Wesen (`nm-under-ice` fehlt), mit Schalter an mit; alle `LAKE_DECO`-Fußpunkte liegen im Rand (x < 160 oder x > 1120 Fläche-px) und auf keiner Feldkachel.

## Messbare Abnahme
- 1280x800 Normal und Albtraum: See ganz sichtbar (linke Uferkante x ≥ 0), Oberkante y ≥ 250 > HUD-Unterkante 62; kein Bach; Bäume auf allen vier Seiten des Sees (mindestens 1 Deko-Fußpunkt je Seite).
- 844x390 quer: mindestens 40 % der See-Box (x 62–135, y 116–253) nicht von HUD-Block oder Fähigkeiten verdeckt (`getBoundingClientRect`).
- Offenes Wasser: Breite schwankt sichtbar (34–48 Fläche-px), Schneeufer mit Kontur, mindestens 4 Deko-Teile am Ufer, davon 2 vor dem Ufer.
- Bewegungsteilchen Albtraum ≤ 60 / 28; Normal 24 / 14.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.


> Mensch 29.11.: Runde-2-Lösung gewählt (See im Rand, kein Bach, Wasser rechts unten). Variante C (See im Baufeld) verworfen.
