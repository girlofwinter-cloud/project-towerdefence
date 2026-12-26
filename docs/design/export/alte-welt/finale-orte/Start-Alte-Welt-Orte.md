# Start-Alte-Welt-Orte (B-399): Inselorte "Orogas klopft" und "Der sechste Stuhl"
Fläche: https://claude.ai/artifact/AwYtEZhUtHy1scPH9wVme7#Start-Alte-Welt-Orte. Backlog: B-399. Stand: Worktree wt-main.

## Maße
Koordinaten: Szene-px der Insel (viewBox 0 -100 2400 1200), Anker = Fußpunkt (0,0) der Ort-SVG (viewBox -210 -410 420 476).
| id | Name | x | y | at (Schild) | ring | flag | Plakettenbreite | clouds |
|---|---|---|---|---|---|---|---|---|
| orogas | Orogas klopft | 1392 | 318 | [0,-212] | [0,-92] | [-134,-16] | 196 | [0,1] |
| sechsterstuhl | Der sechste Stuhl | 712 | 300 | [0,-214] | [0,-90] | [-152,-6] | 232 | [] |
Handy (compact): Breite mal 1,39 wie bestehend.

## Tokens
entfällt: feste Farben der Inselsprache (Tinte #2b1a10, wie orte/*.svg).

## Formen/SVG
assets/welten/alte-welt/orte/orogas.svg, orte/sechsterstuhl.svg (neu, parseFigure ok). Bewegung über vorhandene data-fx: strahlen, glitzern, laterne (orogas); puls, glitzern, laterne (sechsterstuhl). insel-motion.json animationen unverändert.
insel-motion.json: in "orte" nach goetterberg anhängen (Reihenfolge orogas, sechsterstuhl; Route-Reihenfolge); in "ebenen" 'orogas' direkt vor 'dreitore', 'sechsterstuhl' direkt vor 'karawanenrast'. "route" unverändert (keine Wegstriche zu diesen Orten).

## Zustände
spielbar: Art + Fahne (flag), Schild/Ring vom Orts-Knopf. gesperrt: graue Plakette an (x, y) = Anker (bestehendes plaque()-Verhalten, Art bleibt sichtbar; Orogas rechts von Wolken 0,1 angeschnitten, solange Orakel gesperrt). reduced motion: Painter hält an.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| src/config.js | OLD_WORLD_ISLAND.maps: orogas:'orogas', sechsterstuhl:'sechster-stuhl'; plaque.widths orogas 196, sechsterstuhl 232; playable laut Tabelle |
| assets/welten/alte-welt/insel-motion.json | orte, ebenen wie oben |

## Tests
Bestehende Tests zur Alten Welt (Anzahl Orte/Route) prüfen; neu: tests/render.test.js Orte haben Datei, Anker und playable-Eintrag.

## Messbare Abnahme
- Beide Orte bei 1280x800 und 844x390 sichtbar, Konsole ohne Fehler.
- Plakette überdeckt weder Götterberg-Flügel (x <= 1258) noch Orakel (x >= 1515).
- npm test grün.

> Überholt (26.12.): Lage der drei Götterberg-Orte, Weg und Wolken stehen aktuell in `insel-motion.json` und `OLD_WORLD_ISLAND`.
