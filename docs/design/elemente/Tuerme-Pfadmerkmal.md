# Tuerme-Pfadmerkmal (B-362): Pfad A/B am Stufe-3-Turm, je Pfad Aufsatz, Dauer-, Aufstiegs- und Treffer-Effekt
Fläche: https://claude.ai/artifact/PgC5G8DRN2dd6ZYHPG9hqt (Boards T-Pfeil, T-Kanone, T-Frost, T-Sniper, T-Blitz). Backlog: B-362. Index-ID: neu; wiederverwendet: `drawTowerBadge`, `drawAscend`/`drawAscendRing`, `burn`, `iceFloor`, `mark`, `storm`, `net` aus `src/render-master.js`, Figuren-Idle `S.idle`.

## Maße
Spiel-px, Kachel 40, Turmbild 88 x 128 (Fußpunkt y 107,4, Turmmitte x 44; Quelle `towerFootY`). Alle Teile liegen im Koordinatensystem 88 x 128 um die Turmmitte und skalieren nicht mit der Stufe.
- Fußring (dauerhaft, beide Pfade): Ellipse rx 24,8 ry 8,2 (= 0,62 Kachel, Flachheit 0,33 wie `ascend.ringFlat`) am Fußpunkt, unter der Figur gezeichnet. Linie ink 6 + Farbe 3. A: `gold` #f2c14e, B: Pfadfarbe.
- Pfadchip: Kreis r 7,5, Linie 2,5 ink, Buchstabe A/B (10,5 px fett), Mitte = Stufenmarke + (8,8) * `towerScaleOf(typ,3)`; Stufenmarke "3" bleibt wie heute (`S.badge`).
- Aufsatz B je Turm (nur Pfad B, statisch, Datei `svg/aufsatz-<turm>-b.svg`): Pfeil Giftflasche am Holzarm (Mitte 75/34, 20 x 28), Kanone Eisenkragen auf dem Schlot (27..61 x 20..28) + zwei Stützkeile am Sockel (12..30 / 58..76 x 90..107), Frost Kristallherz (Mitte 44/70, 30 x 23) + 3 kreisende Splitter, Sniper drei Ringe auf der Antenne (y 25/18/11, rx 8/6,6/5,2), Blitz zwei Seitenarme mit Kugeln r 5,5 (x 15/73, y 45..47).
- Pfad A: kein neuer Aufsatz (heutige Figur), nur Fußring und Chip.

## Tokens
Pfadfarben siehe `HUD-Pfadwahl` (`branch-arrow` #8bd22f, `branch-cannon` #ff6a4a, `branch-frost` #4fb6ff, `branch-sniper` #38d5d0, `branch-lightning` #ff5fd0); A `gold` #f2c14e. Aufsatz-Füllungen: Holz #a4672f, Stahl #6b717f/#a7adb9, Eis #bfeaf8, Kugel #ffb3ec, Glas #e4f6d8; Kontur überall `ink` #2b1a10, `stroke-linejoin round`.

## Formen/SVG
Alle Zahlen und Zeiten in `svg/pfad-motion.json`; Formen in `svg/aufsatz-*.svg` (statisch plus Animationsteile, die der developer in Canvas animiert: Werte stehen in der JSON; Keyframes als Referenz in `svg/keyframes.css`). Je Pfad vier Bausteine:

| Pfad | Aufsatz | Dauer-Effekt | Aufstiegs-Effekt (statt gemeinsamem Gold) | Schuss/Treffer |
|---|---|---|---|---|
| Pfeil A Königsjäger | Figur | Fahne weht (idle) | goldene Säule + fallendes Fangnetz | 3 Pfeile fächern, Netz am Flieger |
| Pfeil B Giftmeister | Giftflasche | Blasen steigen, Tropfen fällt | grüne Säule, Tropfen, Pfütze | grüner Pfeil, Giftwolke, bis 5 Dosenpunkte |
| Kanone A Mörserfestung | Figur | Rauch (idle) | goldene Säule + Flammen | Bogenschuss, Boden brennt |
| Kanone B Belagerungskanone | Eisenkragen + Keile | Kragen glüht, Dampf | rote Säule, Eisensplitter, Staubring | dicke Kugel, Stoßring, Ziel fliegt zurück, Pfeile |
| Frost A Eiszitadelle | Figur | Eisglühen (idle) | goldene Säule + wachsende Eisfläche | Eisfläche bremst |
| Frost B Gletscherherz | Kristallherz + Splitter | Herzschlag, kreisende Splitter | blaue Säule, Kristalle aus dem Boden | jeder 3. Treffer: Eiskäfig, 3 Rauten zählen |
| Sniper A Falkenauge | Figur | Linse pulsiert (idle) | goldene Säule + Funkelsterne | rotes Fadenkreuz, +25 % |
| Sniper B Durchschlag | 3 Ringe | Ringe wandern aufwärts | schmale cyanfarbene Säule + Strahl quer | Strahl durch 3 Gegner, Ring je Treffer |
| Blitz A Sturmspule | Figur | Wolke/Ringe (idle) | goldene Säule + Wolke, Einschlag | Kette + Gewitterfläche |
| Blitz B Kettenblitz | zwei Seitenarme | weiße Bögen zwischen Kugeln | magenta Säule, Blitzkette um den Turm | Zickzackkette auf 9 Ziele, Stern je Knoten |

Einbau: Aufstiegs-Effekt = `drawAscend` mit Farbparametern (`colors[0]`, `ringColor`) und Teilchenform je Pfad, Text = Pfadname + "!" (statt `A.text`); Pfad steht im Effekt (`e.branch`) aus `upgradeTower`. Schuss/Treffer B: nur Pfad B zeichnet die genannten Spuren (Giftwolke, Stoßring, Käfig, Strahl, Kette); A nutzt vorhandene Effekte unverändert. Teilchen zählen gegen `MASTER_FX.maxParticles`.

## Zustände
Pfad A, Pfad B (gewählt, endgültig), Aufstieg (1,8 s), Stufe 2 (kein Merkmal), eingefroren/betäubt (Aufsatz bleibt, Dauer-Effekt pausiert), Albtraum gleich, reduced motion: Säule und Teilchen entfallen, Fußring/Chip/Aufsatz bleiben, Dauer-Effekte statisch (Endbild).
Lesbarkeit: Pfad nie nur über Farbe: Chip-Buchstabe, Aufsatz-Form und Symbol. Handy: Chip bleibt ≥ 15 px Durchmesser bei Feldskalierung 0,7.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/render-towers.js` | `drawTowerBadge`: Chip A/B und Fußring (Aufruf nur Stufe 3); `drawTowerFigure` unverändert |
| `src/render-master.js` | Aufsatz B + Dauer-Effekt B (neue Funktion `drawBranchOver`), Aufstiegs-Farben/Teilchen je `e.branch`, Treffer-Spuren B |
| `src/config.js` | `MASTER_FX.branch` (Farben, Zeiten aus `pfad-motion.json`), keine Spielzahlen |
| `src/game.js` | nur `ascend`-Effekt um `branch` ergänzen (Logik-Spur, Mensch entscheidet) |
IDs/Klassen unverändert.

## Tests
- Bestehend: `tests/fx.test.js`, `tests/render.test.js` (Zähltests Teilchen/Formen) dürfen laut Regel 2 angepasst werden.
- Neu (`tests/render.test.js`): Pfad B zeichnet Aufsatz und Fußring, Pfad A nur Fußring und Chip A; Stufe 2 nichts; Teilchen ≤ `maxParticles` mit 20 Türmen B.

## Messbare Abnahme
- Auf 1280x800 erkennt man jeden der zehn Stufe-3-Türme ohne Lesen von Text: Screenshot der Türme A/B nebeneinander (Boards T-*).
- Aufsatz B überragt die Figurbox um höchstens 0,2 Kachel (Sniper-Ringe y ≥ 0).
- Bildrate mit 20 Stufe-3-Türmen und voller Welle unverändert stabil (Handy-Profil).
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
