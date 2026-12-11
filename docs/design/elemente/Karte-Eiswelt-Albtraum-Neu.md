# Karte-Eiswelt-Albtraum-Neu: Eiswelt im Albtraum "Die Ewige Nacht von Frostmark", Variante 1
Brief: `briefs/eiswelt-neu.md` (B-309). Fläche: https://claude.ai/artifact/2bbaxss4U98PBuFCGfh3eZ (Board "Albtraum", Schalter Referenz Normal). Delta auf `Karte-Eiswelt-Neu.md`: gleiche Szene (Weg, Hindernis-Kacheln, Rahmen-px, viewBox "-340 -10 1580 680"), anderer Look. Albtraum ist nur die schwerere Version, Logik und Zahlen entscheidet der Mensch. Stand: Branch agent/design-eiswelt-neu, Runde 1. Ersetzt beim Einbau die Albtraum-Optik der Eiswelt.

## Story (Theme)
Die Polarnacht ist über Frostmark gefallen und hat die Bewohner eingefroren: **Eingefrorene** (Eisblock-Statuen mit Gestalt) stehen im Dorf und an der Eisstraße. Am Eingang öffnet sich das **Frostportal** (Eisdornen, Runenring), aus dem die Gegner kommen. Das Frostfeuer brennt als blaues Geisterfeuer, im Alten Berg glimmen Eisaugen, nur 3 bis 4 Fenster sind noch warm.

## Maße und Zustände
- Rahmen, Kachelgröße 40, Feldursprung (50,50), Sichtfenster, Hindernis-Kacheln (38) und Bauplätze (197) **wie Normal**; Liste in `Karte-Eiswelt-Neu.md`. Optional (Mensch): zusätzliche Hindernisse, die Eingefrorenen auf dem Feld sind reine Optik und stehen nur auf Nicht-Bauplätzen oder am Rand.
- Szene `export/eiswelt-albtraum/eiswelt-albtraum-scene.svg` (4211 Elemente, parseFigure-tauglich), Bewegung `eiswelt-albtraum-motion.json` (145 Positionen, 11 Figuren), Figuren in `eiswelt-albtraum-figures/`. Generator: derselbe wie Normal (`export/eiswelt/eiswelt-quelle/`, `nm.mjs`, `grade.mjs`, Aufruf `build(true)`), keine zweite Quelle.
- Delta-Teile im Feld (Kacheln/Rahmen-px): Frostportal (-112,470) am Eingang, Eisdornen um den Eingang, leuchtende Risse und Runenringe im Boden (nur flach, keine Türme verdeckt), Eingefrorene (Dorf, Eisstraße), Eisaugen im Alten Berg, Eisloch-Prop (nur Albtraum), Frostfeuer blau, Dorfhäuser mit 3 bis 4 warmen Fenstern. Weg fällt weg: nichts; Deko weg: warme Laternen (nur drei Geisterlaternen bleiben).

## Tokens
Nachtgrade `NIGHT` (`grade.mjs`), vollständige Werte dort. Boden s0..s4 `#9fb2e0 #7384ba #59689f #414f86 #2f3b6c`, Weg `#a4cdea` (hell `#d8eefb`, Rand `#4d72a4`, Streifen `#304c80`), Meereis `#6b86c0`, Wasser `#16294f`, Tanne `#1f3350`, Schatten rgba(14,20,60,.34). Nicht umgefärbt (Licht): Kontur `ink`, Licht `#ffd166`, Geisterfeuer `#6ee0ff`/`#9fe8ff`, Runen `#8a4aff`, Funken `#bff0ff`. Kein Abdunkeln des Rands, keine Vignette; die Nacht ist Farbton, nicht Schwarz.
- Kontrast gemessen (WCAG): Weg #a4cdea zu Boden s1 #7384ba 2,18:1, zu s2 3,20:1, zu Meereis 2,16:1; nur zu s0 (reine Lichtflecken) 1,26:1.

## Bewegung (`eiswelt-albtraum-motion.json`)
Klassen `wave` (fahne-frost), `rise` (rauch-faden-nacht), `drift`/`drift2` (nebel-band-eis, nur Außenrand), `gull`, `flacker` (flamme-kalt), `tauchen` (orca), `blink` (augenpaar-eis), `bob`/`atem` (frostfunke, eisgeist, eisglitzer), Fledermäuse `fledermaus-eis`. Schneesturm: Schichten (2 px 48, 3,5 px 36, 6,5 px 12 Flocken, Tempo 16/26/40, Deckkraft 0,7/0,6/0,4), Farbe `#eef6f2`, Anzahl x1,4; wiederverwendet `XMAS_MOTION.snow`. Fensterlichter 5, Laternen-Höfe 3 (Radius 5 bis 9), Flackern aus `XMAS_MOTION.window/lamp`. Bei `hideReduced` (reduzierte Bewegung) entfallen Schnee, Fledermäuse, Nebel.
Neu gegenüber Normal: `flamme-kalt`, `augenpaar-eis`, `eisgeist`, `fledermaus-eis`, `frostfunke`, `nebel-band-eis`, `rauch-faden-nacht` (aus Wiese-Albtraum übernommen).

## Betroffene Dateien, Tests
Wie Normal: `src/config.js` (`MAPS.ice`, Albtraum-Karte in `src/nm-maps/ice.js`, Szene eintragen), `src/painted-pirates.js` oder eigene `src/painted-ice.js` (Szene als Konstante, 4211 Elemente), `src/render-nightmare.js` (Bewegung, Schneesturm), Tests: Zähltests `render` anpassen (Optik), Bauplätze 197 prüfen, parseFigure-Test der Szene.

## Messbare Abnahme
- `parseFigure` liest alle 4211 Elemente, kein `NaN`/`undefined`.
- Bei 1280, 1920, 2560, 844 ist kein Rand abgedunkelt, Weg gegen Boden >= 1,5:1 (außer s0-Lichtflecken), Türme, Gegner, Balken auf allen Wegnachbarn lesbar.
- Hindernis-Kacheln und Bauplätze identisch zu Normal (197), kein Delta-Teil überdeckt einen Bauplatz mit mehr als flacher Bodenmalerei.
- Warme Lichtquellen sind kleine Stimmungslichter (Radius <= 9), kein Flächenlicht.
