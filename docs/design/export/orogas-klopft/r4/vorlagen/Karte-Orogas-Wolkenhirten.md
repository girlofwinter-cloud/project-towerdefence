# Karte-Orogas-Wolkenhirten: die Wolkenhirten beleben die Karte
Fläche: https://claude.ai/artifact/3Mwkbt1PbdE796irSe41CU. Backlog: offen. Stand: Export docs/design/export/orogas-klopft/r3 plus dieser Ordner.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), viewBox -340 -10 1580 680. Menschen 22 px (Gegner 40-60), Ziegen 25 px, Zelte 34-48 px breit.
- 76 Akteure (10 mit hide), 32 Figuren figures/volk-*.svg um (0,0). Liste in Malreihenfolge: orogas-klopft-positions.json.
- Weg, Hindernis-Kacheln, Mechanik und freie Bauplätze unverändert (hindernisse.json = bisherige Datei). Akteure stehen nur auf Hindernissen oder neben dem Feld (geprüft).

## Tokens
entfällt: Farben stecken in den SVGs (Flieder #7a3fb0, Gold #eca81c, Weiß #fff7ec, Akzent #e8455c und #2790d4, Kontur ink #2b1a10).

## Formen/SVG
- orogas-klopft-scene.svg ersetzt die bisherige Szene (Zelte, Seile, Brücken, Schollen sind angehängt). Horizont beruhigt (#9a9cb6, #aea6c2, #c6b5cc, #d2c5d2). Die Szene wird als src/scenes/orogas-scene.js eingebunden.
- figures/volk-*.svg in die FIGURES der Szene aufnehmen; eigene figureSet-Instanz (step .5, max 4).
- Neu gemeinsam für alle drei Karten: src/painted-volk.js mit pose(a, t, knockAge) und drawVolk(ctx, set, liste, { t, reduced, wave, knockAge, shown }), 1:1 aus quelle/akteure.mjs. set.draw(ctx, q.fig, q.x, q.y, { sx: q.s*q.sx, sy: q.s*q.sy, rot: q.rot*PI/180, alpha: q.al }).
- src/painted-orogas.js: in drawOrogasMotion (beide Durchgänge) nach den Teilen das Volk malen; knockAge = orogasView(state).age. Unter Türmen und Gegnern.

## Zustände
- Zwischen den Wellen: alle sichtbar. Welle läuft (state.waveActive): Akteure mit hide blenden in 0,8 s aus, 1 s nach Wellenende in 1,2 s ein.
- Klopfen (orogasView(state).age < 1,1 s): Wache tauscht auf schreck-Figur, hüpft 6 px, "ausruf" erscheint. Wache hat hide: false.
- reduced motion: pose(a, 0), Rückzug ohne Blende, kein Hüpfen.
- Handy (compact): jede zweite Fahne/Laterne/Rauch auslassen.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| src/scenes/orogas-scene.js | neue Szene, Figuren, Akteurliste |
| src/painted-volk.js | neu (gemeinsam) |
| src/painted-orogas.js | Aufruf drawVolk |

## Tests
- npm test unverändert; neu tests/render.test.js: drawVolk zeichnet bei waveActive keine hide-Akteure.

## Messbare Abnahme
- Screenshot 1280x800 entspricht vorschau-1280.png (bis auf Bewegung), 844x390 vorschau-844.png.
- Während einer Welle ist kein Bewohner sichtbar außer der Wache; Konsole ohne Fehler.
