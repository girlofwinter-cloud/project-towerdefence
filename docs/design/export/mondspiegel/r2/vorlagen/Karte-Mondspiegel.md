# Karte-Mondspiegel (Akt III, Ort Orakel), Runde 2
Fläche: https://claude.ai/artifact/C4QeaoHUme32JEGmw2yJJp . Stand: Entwurf, 25.12. Runde 1 ersetzt. Vorbild: Weltkarte `assets/welten/alte-welt/orte/orakel.svg`.
Export: `mondspiegel-scene.svg` (statisch, nur path/ellipse), `figures/*.svg`, `mondspiegel-motion.json` (alle Zeiten, Deckkraft, Größen), `mondspiegel-positions.json`, `hindernisse.json`, Generator `quelle/`.

## Maße (Rahmen-px, Kachel 40, Feld ab 50,50; Szene viewBox -340 -10 1580 680; Sichtfenster 660 hoch, mittig um x=450)
- Weg: `weg.json` unverändert (58 Kacheln), Erdweg in fünf Lagen (`quelle/weg.mjs`, Breite 2x17,5 + 3,6).
- Halbrund: Mitte (450,522), 8 Reihen, rx = 126+67k, ry = 92+46k. Sternbild: 5 Sterne (positions.json), Mond (318,34).
- Zuschauer: Fußpunkt Unterkante Mitte 2x2 = (90,490) (170,170) (450,250) (730,170) (810,490), Skala 1,08, Höhe bis 134 px (Reihe darüber gesperrt). Tippziel 92x122.
- Mondspiegel/Strahlursprung (450,462), Strahlziel = Zuschauer-Fußpunkt y-66, Bild im Spiegel (450,458) r 46.
- Bauplätze: 143 frei (79 gesperrt, 62 frei direkt am Weg). Liste je Bau in `hindernisse.json`. Turm-Probe: `turm-probe.png`.

## Tokens
| Token (neu) | Wert |
|---|---|
| map-mondspiegel-sky-1/2/3 | #111f34, #17293f, #22405a |
| map-mondspiegel-sea | #1f4b59 |
| map-mondspiegel-terrace-1..8 | #bea173 bis #9c8361 (quelle/teil1.mjs) |
| map-mondspiegel-bench-face/-lip/-shade | #d0ac75, #f1dcae, #3c4258 |
| map-mondspiegel-path | #3b2620, #52362a, #6b4533, #80583f, Saum #f3ead0 |
| map-mondspiegel-stone-l/m/s | #f0e5c8, #d3bf9a, #a8957c |
| map-mondspiegel-peak/-light/-shade | #a59c90, #cfc3a8, #70717a |
| spring-turquoise (Weltkarte) | #64dcd0 |
| moon-beam / moon-beam-outer | #dcfff4, #8fe6d6 |
Kontur ink #2b1a10. Runen: Glyphen aus Karawanenrast.

## Zeichenreihenfolge
Szene; `welle-0..7`; Zuschauer; Strahl; `sternhell`, `aufgang`; Gegner und Türme (nach y); Effekte; `bild-n` und Ladering (über Türmen).

## Zustände (Werte in motion.json)
| Zustand | Sichtbar |
|---|---|
| bereit | Strahl steht; Zielzuschauer Kopf oben, türkis; die vier anderen mit `ring` (pulsiert); Stern hell |
| schwenkt 1,2 s | easeInOutCubic, Breite x0,5, Deckkraft x0,7, Zuschauer wach ab -0,3 s vor Ankunft, Wirkung ab 75 % |
| Ankunft | `welle-k` Sinus, Versatz 0,11 s je Reihe von innen nach außen; `aufgang` 1,6 s; Stern flammt 1,4 s |
| wirkt/Nachklang | `bild-n` 0,7 s ein, 4,5 s gesamt, 1,2 s aus |
| lädt 6 s | Ladering r 33 um den Spiegel, keine Ringe |
| reduced motion | Strahl springt, Welle/Glitzerbahnen/Schnuppe aus, Rest steht |
Strahl: 6 Lagen Faktor/Deckkraft in motion.json, Spitze rund, Endfleck 7 Ellipsen, 40 Staubpunkte; keine Randlinien, kein Filter.
Effekte: Sterne, Glitzerbahnen Stern zu Zuschauer, Funkeln in Gruppen, Mondschein, Nebel (8), Flammen, Dreifußdampf, Quellringe, Motten, Zeltrauch, Sternschnuppe, Nabelstein-Ringe.

## Betroffene Dateien
`src/config.js` (Karte, obstacles aus hindernisse.json, `MIRROR_BEAM`: Tempo x0,7, Schaden x1,3, Laden 6 s = PLATZHALTER), `src/game.js` (Strahlziel 0..4, Ladezeit, Kegeltest wie `drin()` in `quelle/flaeche.mjs`), `src/main.js` (Klick 2x2 plus Reihe darüber), `src/painted-mondspiegel.js`, `src/render*.js`, `src/screens.js`.

## Tests
`tests/game.test.js`: Weg nicht auf obstacles; 143 Bauplätze; Wechsel nur bei voller Ladung; Gegner im Kegel verlangsamt, außerhalb nicht; jede Richtung trifft Weg. `tests/render.test.js`: Szene parst vollständig; `-wach` nur am Ziel.

## Messbare Abnahme
`#game` 1280x800 und 844x390 gegen `vorschau-1280.png` / `vorschau-844.png`; Ortsvergleich `vergleich-ort.png`; Turm auf jeder Nachbarkachel: kein Zuschauer vollständig verdeckt; Strahl unter Türmen und Gegnern; Zeichenzeit je Bild unter 5 ms (gemessen headless 1-2 ms); `npm test` grün.
