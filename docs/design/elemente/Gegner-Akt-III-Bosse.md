# Gegner-Akt-III-Bosse: Zerberus (Zwischenboss) und Talos (Endboss)
Fläche: https://claude.ai/artifact/1uWoqXmwT5DkuWuNVTze4t. Backlog: B-397. Stand: agent/brief-akt3-endbosse@0a99b5d. Status: Entwurf Runde 2, nicht freigegeben. Export-Ziel: docs/design/export/gegner-akt3-bosse/.

## Maße
Entwurfs-px (Kachel 57, k = TILE/57), OHNE bossScale (Endmaße). Fußpunkt (w/2, h) der logischen Box, FIGURE_STYLE.enemyFoot unter der Wegmitte. viewBox der Datei: 24 px Rand links/rechts/oben, 8 unten (nur Anzeige).
| Figur | SVG | Box | Sichtbar (boxOf) | Handy 844x390 (CSS) | Radius (Vorschlag) |
|---|---|---|---|---|---|
| Zerberus 3/2/1 Köpfe | zerberus3.svg, zerberus2.svg, zerberus1.svg | 132x112 | bis 174x119 (3,1x2,1 Kacheln) | ca. 85x58 | 18 |
| Talos gepanzert | talos.svg | 124x150 | 158x157 (2,8x2,8 Kacheln) | ca. 77x77 | 20 |
| Talos Ferse offen | talosFerse.svg | 124x150 | 175x157 | ca. 86x77 | 20 |
| Kopfverlust (Overlay) | zerberusPuff.svg | 80x80, Anker Mitte (40,40) | - | ca. 39 | - |
| Bruch (Overlay, gleiche Box wie Talos) | talosBruch.svg | 124x150 | - | - | - |
Zum Vergleich: Oger-König 125x135, Nekromantin 119x144. Türme reichen 1,8 Kacheln hoch, Türme in der Reihe darunter verdecken Teile der Boss-Figur wie bei heutigen Bossen.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10, 2,5 bis 3,8 |
| Bodenschatten | figure-shadow | rgba(20,30,40,.45) |
| Gold | `gold-btn-a` (nah) | #f2c14e / #ffd45a |
Körperfarben nur in den SVGs, keine neuen Tokens: Zerberus #3b2442 / #271730 / #8a5c94, Schnauze #6d4560, Rachen #4a0f16, Glut #ff8a1f, Eisen #6b6f7e; Talos Bronze #c07c26 / #ffc766 / #754210, Patina #4f8f7a, Glut #ffb31f / #fff06a.

## Formen/SVG
Inhalt ohne svg-Hülle als ENEMY_SVG-Einträge (`cerberus` mit Varianten 3/2/1, `talos` mit Varianten Rüstung/Ferse) und zwei Overlays. Nur path/circle/ellipse, keine Verläufe, kein transform; bewegte Teile als `<g data-part>`: kopfL, kopfM, kopfR, schwanz, tempo, pfotenglut (Zerberus); beinL, beinR, stopfen, kamm, augen, armL, armR, herz, lichtstrom, tempo (Talos); strahl, teil1..teil5 (Bruch). Alle Werte (Gang, Pivots, Dauern): bosse-akt3-motion.json. Generator: designer-bosse/quelle/gen.mjs. parseFigure: keine Verluste, kein NaN.

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| Zerberus 3 Köpfe | Start | Gang 0,9 s, ruhig |
| Zerberus 2 | 1. Kopf verloren | Puff auf Kopf links (17,55) 0,6 s, Bildwechsel bei 0,15 s; Gang 0,6 s, Striche, größere Schwanzflamme |
| Zerberus 1 | 2. Kopf verloren | Puff auf (98,46); ein großer Kopf, Gang 0,36 s, Pfotenglut, 5 Striche |
| Talos Rüstung | Start | Klingenkamm, Dornenschultern, Glut im Helmschlitz, Stopfen pulst (rechte Ferse) |
| Talos Bruch | halbes Leben | talosBruch 0,8 s über der Figur, Rütteln 3 px, Bildwechsel bei 0,1 s |
| Talos Ferse offen | nach Bruch | derselbe Riese (gleiche Formen): Platten abgesprengt, Glutkern und Risse, Vorneigung 0,27 px je px Höhe, Lichtstrom, Gang 0,55 s |
| verlangsamt/eingefroren | Frost | ICE_SHELL wie Oger-König (Logik zur Immunität entscheidet der Mensch) |
| beschädigt | - | vorhandene Boss-Leiste; Zerberus: Vorschlag 3 Segmente (= Köpfe) |
| reduced motion | - | Bilder stehen, Wechsel ohne Wolke und Flugteile |
Unterscheidbarkeit: Zerberus breit und geduckt, drei Hundeköpfe mit aufgerissenen Mäulern und Stachelhalsbändern (Hydra: drei lange Schlangenhälse, türkis); Talos größter, Klingenkamm und Dornenschultern (Golem: niedrig, grau; Zyklop: blau, Keule).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/figures.js` | 5 Figuren, 2 Overlays; kein bossScale |
| `src/render-enemies.js` | Variantenwahl nach Köpfen/Rüstung, Teil-Animationen, Overlays, Boss-Merkmal über isBoss |
| `src/config.js` | Gegnertypen/Werte (Logik, entscheidet der Mensch), ENEMY_STYLE |
| `src/game.js` | Leben/Kopf-Phasen, Halbzeit-Ereignis, Akt-III-Wellen ersetzen boss und necro (Logik, Mensch) |
| Alva-Texte, Gegnerbuch | Erklärung beider Bosse |

## Tests
- tests/render.test.js: je Variante nichtleere Figur (auch eingefroren); Variantenwahl nach Kopfzahl und Rüstung.
- tests/game.test.js (mit Logik): Tempo nach Kopfverlust und nach Halbzeit.
- Bestehende Optik-Zähltests unverändert erwartet.

## Messbare Abnahme
- 844x390: Zerberus >= 70 px breit, Talos >= 70 px hoch; drei Köpfe einzeln zählbar (Screenshot).
- Zustandswechsel im Bild sichtbar ohne Lebensbalken (Umriss unterscheidet sich).
- Außerhalb Akt III keine Änderung; `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.
