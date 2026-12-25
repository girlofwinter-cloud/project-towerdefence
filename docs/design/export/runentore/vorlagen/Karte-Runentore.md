# Karte-Runentore: Akt III, Runenhain Karte B. Drei schwebende Terrassen des zerrissenen Hainbaums, vier Runentore.
Fläche: https://claude.ai/artifact/VZSrCgLm36oALfybYQPZzb. Backlog: neu. Stand: Entwurf 24.12. (Runde 1, Variante 1), Weg aus docs/design/export/runentore/weg.json.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50); Szene viewBox -340 -10 1580 680. Skalierung wie Akt III: Höhe 660 füllt das Fenster, Mitte x=450 (1280x800: sichtbar x -78..978; 844x390: -264..1164).
- Wege: waypoints = Terrasse 1, extraPaths[0] = 2, [1] = 3; keine Verbindung dazwischen (Sprung). Gemalte Ecken mit Radius 27, Animationspfade in positions.json `wege` (3 Pfade).
- Tore (Wegkachel, Ringmitte = Kachelmitte y-20, Ring 58x90): A-Eingang [5,2], A-Ausgang [8,3], B-Eingang [12,11] (antippbar), B-Ausgang [15,2].
- Hindernisse: hindernisse.json (86 Kacheln inkl. Spalten 6 und 14). Freie Bauplätze 132 (Richtwert 150: bewusst darunter, wegen Stamm 3x3, Krone 3x3, Wurzel 4x2; Küstenwache 130).

| Gruppe | Kacheln |
|---|---|
| Wurzelklaue (Eingang) | [0..2, 8..9] |
| Große Wurzel (Eingang) | [0..3, 11..12] |
| Hainstein-Kreis | [2..3, 3..4] |
| Priesterbogen | [9..10, 0..1] |
| Hohler Stamm | [9..11, 8..10] ohne [11,10] |
| Gefallene Krone | [16..18, 7..9] |
| Über den Toren | [5,1] [8,2] [12,10] [15,1] |
| Runenstufe unter dem Tipp-Tor | [12,12] |
| Abbruchkanten | [0..5,13] [7,13] [13,13] [19,0..3] [15,13] [19,13] |

## Tokens
Konturen `ink` (#2b1a10), 2.4 bis 3.2 px. Alle übrigen Farben stehen in quelle/gen.mjs (`C`).
- neu: `map-runentore-sky-1..7` = #8f7fc0 #a98fc8 #c99ac6 #e9a9bb #f6c0ae #ffd8b0 #ffe9c4
- neu: `map-runentore-1..3` (Terrasse 1) = #7fa873 #9dc084 #659367; Terrasse 2 = #9c9ab0 #b0b3c4 #86829e; Terrasse 3 = #a3ad82 #c4bf90 #8b9a78
- neu: `map-runentore-path-edge/-earth/-mid` = #c99b7c #e8c6a2 #f6deba (Weg gegen Boden: hell auf mittel, in gegner-probe.png geprüft)
- neu: `map-runentore-cliff` = #9a7590 #b98ea0 #70547a #4f3a60
- neu: `rune-gate-a` = #3fd68a/#c6ffd9/#14654a, `rune-gate-b` = #38c6e8/#d6f8ff/#15587e, `rune-gate-um` = #ff6fae/#ffd9ea/#8c2a66

## Formen/SVG
- `runentore-scene.svg`: Teile `data-part` himmel, riese, riese-wolken, welt (in dieser Reihenfolge). `riese` wird zum Atmen skaliert; `wolke`-Figuren ziehen zwischen riese-wolken und welt.
- `figures/*.svg` (Ursprung 0,0 = Anker), Lage in `runentore-positions.json`, Werte in `runentore-motion.json`. parseFigure: 2930 Elemente ohne Verlust.
- Zeichenreihenfolge: himmel, riese, riese-wolken, wolken, welt, wirbel/brocken/runen/glanz/vögel/zzz, Funkenspuren und Saftfäden, Tor-B-Zustand, Gegner, blätter, Türme und UI wie bisher. (Im Spiel Türme und Gegner immer über allen Effekten.)

## Zustände (Tor [12,11]; Tippfläche Rahmen-px 516,438, 80x114; min. 44 px auch bei 844x390)
| Zustand | Auslöser | Sichtbar | Figuren |
|---|---|---|---|
| lädt | Start/nach Ehrenrunde, 18 s (Platzhalter) | blauer Wirbel, Steinchen füllen sich 0..8 | wirbel-b, zeichen-b, ladung-0..8 |
| geladen | Ladung voll | goldener Ring pulsiert, Sternchen | + tor-geladen, ladung-8 |
| umgestellt | Antippen | rosa, dreht rückwärts, Schild zeigt Sonne (Ziel [8,3]), Funkenspur nach [8,3] | wirbel-b-um, tor-um-rand, zeichen-b-um, funke-um |
| Ehrenrunde läuft | erste Figur der Gruppe im Tor | zusätzlich Lorbeerkranz, Ladung 0, Saftfäden schneller und größer | kranz, saft |
- Sprung: Figur schrumpft auf .15 und blendet aus (0.35 s), 6 Funken in Torfarbe; drüben umgekehrt (0.45 s). Toren zugeordnet: Sonne/grün = A, Berg/blau = B.
- reduced motion: alles steht; Wehblätter, zzz aus; Torzustand bleibt durch Farbe, Zeichen, Ring, Steinchen, Kranz lesbar.
- Effekte: Orogas atmet (5.2 s, Ruck beim Klopfen) mit zzz, ziehende Wolken, schwebende Brocken, pulsierende Runen und Stammglut, Saftfäden Wurzel-Stamm-Krone, Funkenspuren Tor zu Tor, Wasserfälle, Blütenblätter, Vögel, Torwirbel.
- Erzählendes: Hainbaum in drei Stücken (Wurzel, hohler Priesterstamm mit Tür, gefallene Krone mit Nest und Wachvogel), goldene Wurzeladern, Wolkenangler auf [7,13].

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | MAPS-Eintrag: Wege, Hindernisse (hindernisse.json), Tor-Paare, Ladezeit (Zahlen: Mensch) |
| `src/game.js`, `src/path.js` | Sprung zwischen Wegstücken, Umstellen für die nächste Gruppe (neue Spiel-Logik: Mensch entscheidet) |
| `src/painted-runentore.js` + `src/render-painted.js` | Szene-Teile und Figuren zeichnen, Animation nach motion.json; welt als Offscreen-Canvas cachen |
| `src/main.js` | Tippfläche Tor |

## Tests
- `tests/game.test.js`: Gegner springt von Ende Terrasse 1 auf Start 2; umgestelltes Tor schickt genau eine Gruppe nach [8,3]; danach wieder [15,2]; Antippen beim Laden wirkungslos.
- `tests/render.test.js`: kein NaN, alle 4 Zustände zeichnen.

## Messbare Abnahme
- Hindernisse im Spiel = hindernisse.json, Bauplätze = 132, keine Hinderniskachel auf dem Weg.
- Screenshot `#game` bei 1280x800, 1920x1080, 844x390 entspricht vorschau-*.png (Kantenglättung ausgenommen).
- Tippfläche Tor ≥ 44x44 CSS-px bei 844x390.
- Alle vier Zustände wie mechanik.png; `npm test` grün, Konsole ohne Fehler.

## Albtraum-Delta
entfällt: kein Albtraum-Modus mehr.
## Kartenkarte/Musik
Vorschaubild aus vorschau-1280.png, Name "Die Runentore", Welt Akt III.
