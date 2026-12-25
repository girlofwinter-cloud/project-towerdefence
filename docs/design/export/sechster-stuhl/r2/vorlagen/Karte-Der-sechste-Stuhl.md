# Karte-Der-sechste-Stuhl (Akt III, Runde 2): Festabend an der Riesentafel des Götterbergs
Fläche: https://claude.ai/artifact/U33f4LS8zqHqzSFGSZFzHi. Backlog: offen (Sammelnummer B-399). Stand: Entwurf, nicht im Repo.
Ersetzt inhaltlich `export/sechster-stuhl/vorlagen/`. Index: Szene neu; Wolke, Funke, Säule, Flügel, Zypresse wie `export/orogas-klopft/r3/quelle/teile.mjs`; Olivenbaum, Zelt, Krug, Leiter, Reisende wie Straße der Riesen (`export/strasse-der-riesen/v1/quelle/objekte.mjs`); Türme aus `src/render-towers.js`.

## Maße
- Frame 900x660, Kachel 40, Feld ab (50,50). Szene-viewBox `-340 -10 1580 680`.
- Weg unverändert aus `export/sechster-stuhl/weg.json` (44 Kacheln, Ziel [5,7], Teppichläufer bei (266..296, 338..362)).
- Tafel [6..13, 6..8] = x 290..610, y 290..410. Sternenspiegel Ellipse Mitte (450,350), rx 228, ry 130 (Boden, bebaubar außerhalb der Tafel).
- Stühle (Kachel, Gott, Turm): [7,5] Anemor/arrow, [10,5] Pyrrheus/cannon, [13,5] Chionea/frost, [7,9] Selandra/sniper, [10,9] Brontar/lightning, [13,9] leer/jeder. Sitzfläche liegt in der Kachel; Lehne oben ragt bis y-46, Lehne unten bis y+50 (sechster: y+66).
- Hindernisse: 94 Kacheln (`hindernisse.json`), 142 frei (davon 6 Stühle), 53 frei direkt am Weg.
- Bei 844x390 sichtbar x -265..1165; bei 2560x1440 x -136..1036.

## Tokens
| Teil | Wert |
|---|---|
| neu `map-sixth-rock-1..3` | #977fb6 / #a991c6 / #62528e |
| neu `map-sixth-mirror-1..3` | #57558a / #4a4c80 / #6a6a98 |
| neu `map-sixth-sky` | #323f6e, #565a90, #b57697, #ffb06e, #ffd596 |
| `ink` | #2b1a10 |
| Creme, Gold, Petrol | #f6e8cd, #f2c14e, #50777a |
| Gottfarben (wie Orogas klopft) | Anemor #7fd6ae, Pyrrheus #ff8a48, Chionea #bfeaff, Selandra #c9a8f0, Brontar #ffd23f |
| Erdweg (5 Lagen) | #4a2a2a, #68402f, #83543f, #99694f, Kiesel #c09178 |

## Formen/SVG
- `sechster-stuhl-scene.svg` (364 KB, 2617 Elemente, `parseFigure` ohne Verlust): alles Statische. Einmal in einen Offscreen-Canvas zeichnen.
- `figures/*.svg` (eigener Ursprung): flamme, funke, stern, glitzer, dampf, nebel, wolke, sternschnuppe, frei-zeiger, ring-<gott>, fx-<gott>, matt, bahn-<gott> (absolute Rahmen-px), sternbild, glanz, orogas, tafel-vorn.
- Lage: `sechster-stuhl-positions.json`; Takt: `sechster-stuhl-motion.json`. Generator: `quelle/scene.mjs`, `fig.mjs`, `teile2.mjs`.
- Zeichenreihenfolge: Szene, Sternenbahn, (Sieg: glanz, orogas, tafel-vorn), ring, Deko, bahn/sternbild, Gegner, Türme, fx/matt/zeiger.

Sternrune am sechsten Stuhl: Pfad aus `orogas-klopft/r3/figures/klopfstern.svg` (Skala 0,52). Runen an Krater, Sockel, Tafelkante: zwei eckige Spiralrunen aus `assets/welten/alte-welt/orte/runenhain.svg` (`quelle/runen.mjs`).

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| frei | Stuhl ohne Turm | farbiges Kissen, Raute hüpft |
| passend | Turm des Gottes auf seinem Stuhl (sechster: jeder) | Bodenring, fx-<gott>, bahn-<gott> zum sechsten Stuhl |
| falsch | anderer Turm | grauer Schleier und Kreuzmarke, keine Wirkung |
| alle fünf passend | | Stuhl-Sternbild bei (450,250), nur Optik |
| Sieg | letzte Welle geschafft | Turm vom sechsten Stuhl weg, glanz (522,300) 1,2 s; orogas (Gesichtsmitte 522,160, Skala 1,3) sinkt in 2 s an die Tafel; darüber `tafel-vorn` (obere Stühle, Tafel, zwei Hände), Beine verdeckt; kein Sternbild |
| reduced motion | Systemeinstellung | alles steht; Funke, Dampf, Sternschnuppe aus |
Nie nur Farbe: jeder Stuhl hat eigene Lehnenform und Zeichen, falsch hat das Kreuz.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | Karte in `MAPS` (Weg, 94 `obstacles`, Stühle mit Turmtyp); Reichweitenfaktor entscheidet der Mensch (Spiel-Logik) |
| `src/game.js` | Stuhlbonus, Sieg-Ereignis (Spiel-Logik, Mensch) |
| `src/painted-sechster-stuhl.js`, `src/render-painted.js` | Szene, Figuren, Bewegung, Zustände |
| `src/render.js` | Stuhlwirkung nach den Türmen |

## Tests
- `tests/game.test.js` neu: 142 freie Bauplätze; 6 Stühle bebaubar; kein Hindernis auf dem Weg; Bonus nur passend, sechster immer.
- `tests/render.test.js` neu: Szene und alle Figuren parsen; fx und bahn nur bei passendem Turm.
- Bestehende Tests unverändert.

## Messbare Abnahme
- `#game` bei 1280x800 und 844x390 wie `vorschau-1280.png` / `vorschau-844.png` (abweichend nur Animation).
- Auf allen 6 Stuhlkacheln baubar, auf keiner Kachel aus `hindernisse.json`.
- Zustände wie `mechanik.png`.
- Bildzeit (Kopflos-Messung 2560x1440): Szene einmalig 17 ms, gecacht 6 ms Kopie, Bewegung 0,4 ms.
- `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.
