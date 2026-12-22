# Gegner-Totengraeber-Schaufelschild (Ergänzung zu Gegner-Totengraeber): Schaufel als Schild vor dem Körper, solange `walkGuard` gilt
Fläche: https://claude.ai/artifact/J2CGdWrxcrLJRWkjYaf46z. Backlog: Totengräber stärker (Logik PR #430, `ENEMY_TYPES.digger.walkGuard = 0.4`). Stand: agent/totengraeber-staerker@17b18fc. Index-ID: Gegner-Totengraeber (Erweiterung); neue Zeile `Gegner-Totengraeber-Schaufelschild` vorgeschlagen.

## Maße
- Figur-Box bleibt 52 × 58 Entwurfs-px, Fußpunkt (26, 55), kein neues Maß. Neue Gruppe `guard` liegt innerhalb der Box: Blatt x 11–41, y 19–48, Griff x 26 bis y 56 (ragt 1 px über den Fuß, gewollt: steht am Boden).
- Handy quer (Kachel ≈ 19): Figur ≈ 17 × 19 px, Blatt ≈ 8,5 × 9 px, Mitte der Figur. Desktop 1280 (Kachel 40): Blatt ≈ 18 × 20 px.
- Silhouette: Schild = breite graue Mitte vor Brust und Kinn (Mund verdeckt, Augen frei), zwei Hände am Rand. Graben = dünner Stiel rechts, Blatt unten am Boden. Nach dem Graben = Laufhaltung (Stiel rechts, Blatt unten).
- Abgrenzung Schildträger (Goblin, Helm, rundes braunes Holzschild seitlich unten): hier spitzes graues Stahlblatt (Spatenform) mittig, Hutkrempe, keine Rundung, kein Braun als Fläche.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink`, `stroke-figure` | #2b1a10, 3 |
| Blatt | `enemy-digger-blade` | #9a9a90 |
| Glanzkante | `level-1` | #d7dde0 |
| Mittelgrat | neu `enemy-digger-blade-shade` | #7f7f76 |
| Erdkante (Blatt schmutzig) | `grave-soil-light` | #8a7050 |
| Griff | `wood-fig-b` | #8a5326 |
| Hände | `enemy-digger-skin` | #a3ad8f |
| Funke Strahlen / Stern | `gold-light` / `cream` | #ffe27a / #fff3d2 |
- neu: `enemy-digger-blade-shade` = #7f7f76, Mittelgrat des Schaufelblatts (Schild-Haltung).

## Formen/SVG
Quelle (eine Quelle): `docs/design/export/totengraeber/schaufelschild/` (aus Scratchpad `vorlagen/totengraeber-schild/`):
- `digger-guard-parts.svg`: ganze Figur, Gruppen `shovel` (unverändert) und `guard` (neu, zuletzt). Box 52 × 58. Die `guard`-Gruppe 1:1 an das Ende von `ENEMY_SVG.digger.svg` (nach `shovel`) kopieren.
- `digger-guard-pose.svg`: Körper + Schild, Referenzbild der Laufhaltung.
- `digger-guard-spark.svg`: Funke, Gruppe `spark`, Anker (22, 27) in Figur-Koordinaten.
- `digger-guard-motion.json`: alle Animationswerte (Zeiten, Winkel, Alpha, Rückruck). Werte nach `ENEMY_STYLE.digger.guard` übernehmen, keine Zahlen im Code verstreuen.
Alle drei Dateien laufen durch `parseFigure` (geprüft: parts main 13 / shovel 6 / guard 9 Elemente, pose 13 / 9, spark 3; kein NaN/undefined). Nur `fill`, `stroke`, `path`, `circle`, keine Verläufe, kein `transform` in der Figur.
Zeichen-Reihenfolge: Körper (Sprite), dann live entweder `guard` oder `shovel`, Funke zuletzt. `guard` nie im Sprite (wie `shovel`, sonst wäre der Wechsel nicht möglich).

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| Laufen mit Schild | `ENEMY_TYPES[type].walkGuard` gesetzt, `!e.dug && e.digT == null` | nur `guard`, Alpha 1; wippt nur mit dem Figur-Bob, keine eigene Schwingung; `shovel` nicht gezeichnet |
| Senken | erster Frame mit `e.digT != null` | 0,2 s, Fortschritt `t = min(1, e.digT / 0.2)`: `guard` Alpha 1 → 0 (bis t 0,7), dreht 0 → 40° um (26, 55), sinkt 4 px; `shovel` Alpha 0 → 1 ab t 0,3, Winkel −20 → 0°; danach normaler Stich |
| Graben | `e.digT != null` | wie Bauvorlage Gegner-Totengraeber (nur `shovel`, Grab-Uhr); verwundbar, kein Schild |
| Nach dem Graben | `e.dug` | Laufhaltung mit `shovel` (Winkel 0 ± walkSwing), `guard` nie wieder |
| Treffer auf Schild | Treffer, bei dem `walkGuard` den Schaden senkt | Funke (`spark`) 0,14 s an (22, 27): Skala 0,6 → 1,15, Alpha 1 → 0; Schild ruckt 1,5 Entwurfs-px gegen die Blickrichtung zurück (0,08 s); höchstens 1 Funke je Gegner je 0,2 s; keine Schadenszahl; Partikel nicht kleiner als 7 px lang auf dem Bildschirm |
| eingefroren | Frost | Standard-Eisfassung (`ICED`), Schild bleibt in seiner Haltung, kein Senken, kein Funke |
| Tod | hp 0 | Standard-Tod; Hut fällt wie in der Bauvorlage; `guard` folgt dem Ausblenden der Figur |
| Albtraum | Albtraum-Modus | keine eigene Figur-Variante; `guard` nutzt nur Hex-Werte, die auch Körper/Schaufel haben, `nmColor` färbt automatisch (`#8a7050` und `#7f7f76` dürfen nicht in `NM_KEEP` stehen); Funke bleibt `gold-light` |
| Handy | Kachel ≈ 19 | Blatt ≥ 8 px breit; Funke Strahlen ≥ 2 px stark; sonst keine Änderung |
| reduced motion | Einstellung | Schild steht fest ohne Bob-Zusatz, Wechsel zu Graben ohne Überblendung (sofort `shovel`, Winkel `reducedAngle`), Funke statisch 0,1 s ohne Rückruck |
Barrierefreiheit: Schild gegen Graben allein über Form (breite Mitte gegen dünner Stiel rechts), nicht über Farbe; zusätzlich Grab-Uhr ab Graben.
Hinweis Spiel-Logik: Für den Funken braucht die Darstellung ein Signal "Treffer wurde durch den Schild gesenkt" (z. B. `e.guardHitAt = time`, gesetzt in der Schadensstelle `src/game.js` Z. 1691). Das berührt Logik: Entscheidung Mensch/Orchestrator; ohne Signal entfällt nur der Funke, Schild und Senken laufen allein aus `digT`/`dug`.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/figures.js` | `guard`-Gruppe an `ENEMY_SVG.digger`; `enemyFigure`: `f.guard = Elemente der Gruppe 'guard'`, aus `f.still` und `f.nm.still` ausnehmen (wie `shovel`) |
| `src/config.js` | `ENEMY_STYLE.digger.guard` aus `digger-guard-motion.json` (lowerTime 0.2, lowerRot 40, lowerDy 4, sparkLife 0.14, sparkAnchor [22,27], recoil 1.5, recoilTime 0.08, sparkCooldown 0.2); Kommentar über dem Block ergänzen |
| `src/render-digger.js` | `guardState(e, time, reduced)` (liefert Alpha/Drehung/Verschiebung für guard und shovel), `drawGuard(ctx, f, st)`, `drawGuardSpark(ctx, e, time, reduced)` |
| `src/render-enemies.js` | Zeile 258f.: `if (f.guard) drawGuard(...)`, `shovel` nur wenn `guardState` ihn zeigt; Funke nach der Figur |
| `docs/design/system/TOKENS.md` | Token `enemy-digger-blade-shade` |
| `docs/design/INDEX.md` | Zeile `Gegner-Totengraeber-Schaufelschild` |
| `docs/design/export/totengraeber/schaufelschild/` | die vier Dateien oben |
| `src/game.js` | nur falls Mensch den Funken freigibt: Zeitstempel (Logik-Entscheidung) |

## Tests
- `tests/fx.test.js` (Optik): `ENEMY_SVG.digger` enthält `data-part="guard"` und `data-part="shovel"`; `enemyFigure('digger').guard` nicht leer und nicht in `f.still`.
- `tests/render.test.js`: `guardState` für `digT` null → guard Alpha 1, shovel 0; `digT` 0,1 → beide dazwischen; `digT` ≥ 0,2 → guard 0, shovel 1; `dug` → guard 0; reduced: ohne Zwischenwerte; eingefroren: keine Änderung der Zustände. Kein Gegner ohne `walkGuard` bekommt einen Schild (z. B. Goblin).
- Optik-Zähltests (Zeichenaufrufe) dürfen angepasst werden, im PR nennen.

## Messbare Abnahme
- Rendering Totengräber Laufen und Graben bei 17 px Breite in Graustufen, Hintergrund #6b8f4a: Anteil der Figurpixel mit Graustufen-Unterschied > 40: Schild gegen Graben ≥ 0,20 (Entwurf: 0,27 bei 17 px, 0,33 bei 36 px; zum Vergleich Laufen gegen Graben 0,14 / 0,16). Silhouetten-Schwerpunkt x: Schild ≈ 0,47, Graben ≈ 0,51 (Breite 0 bis 1).
- Screenshot `graveyard` Welle 7 bei 1280x800 und 844x390: Totengräber läuft sichtbar mit Schild; am Hügel senkt er ihn in unter 0,25 s; im Graben kein Schild; nach dem Graben nie wieder.
- Totengräber, Goblin und Schildträger nebeneinander in Graustufen unterscheidbar (Hutkrempe + graue Mitte).
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
