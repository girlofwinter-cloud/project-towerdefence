# Karte-Pirateninseln-Akt2 (A2-Piraten): Albtraum-Fassung "Die Nacht der Entführung", ersetzt "Eisige Nordsee"
Fläche: https://claude.ai/artifact/EYNBSEuCrJ76Evu68u6ZvX (Main 1280x800, Handy 844x390, Referenz). Backlog: B-333. Stand: agent/design-piraten-akt2@545eae7. Brief: `docs/design/briefs/piraten-akt2.md`.

## Maße
- Szene `viewBox="-190 -10 1280 680"` in Rahmen-px (Feld ab 50,50, Kachel 40), wie die Geisterflotte. Weg, Inseln, Brücken, Spielfeld unverändert.
- Nachtfähre (Flaggschiff): Figur-Ursprung = Wasserlinie Mitte (452,244), Zeichnung x -122..+140, y -200..+13; liegt nur über Wasser (Spalten 7-13, Zeilen 0-5).
- Alvas Lichtkäfig und Schein: Ursprung (454,170). Mond (424,108) r 62 (statisch in der Szene).
- Knochenhai: Anker (381.2,526), Skala 1.4 (wie Hai). Seelenstrudel: Anker (590,271.6). Fahne: Fuß (70,128), Zahl bei (15,-25), 16px. Werte: `piraten-akt2-motion.json`.
- Neue Hindernisse (Kacheln [Spalte,Zeile], Figur-Ursprung = Kachelmitte, Skala 1.15):
  | Kachel | Figur |
  |---|---|
  | (5,8) | hindernis-geisterwrack |
  | (11,12) | hindernis-grabstein |
  | (15,4) | hindernis-irrlichtfels |
  | (15,12) | hindernis-anker |
  Keine liegt auf dem Weg. Bauplätze 121 -> 117 (Insel minus Weg, Hindernisse, Fahne). Schwierigkeit entscheidet der Spieltest.
- Handy 844x390: kein Sonderlayout, gleiche Szene.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Meer (Verlauf oben->unten, Stops 0/0.55/1) | neu: `map-pirate-ghost-sea-1/2/3` | #1b1544, #0e1236, #060a22 |
| Brandung / Flachwasser | neu: `map-pirate-ghost-foam` / `-shallow` | #cbd2ff / #2c3270 |
| Inselrand / Land / Flecken | neu: `map-pirate-ghost-rim` / `-land` / `-mott` | #3a4256 / #1e2a34 / #2a3846, #17222c |
| Wegband (Küstenwache-Aufbau) | neu: `map-pirate-ghost-path` / `-light` / `-edge` | #6d6654 / #827c66 / #3a3428 |
| Warmes Licht (nur Alva) | `gold`, `gold-light` | #f2c14e, #ffe27a |
| Geisterlicht | `map-ghost-glow` | #7dffc0 / #9ff5d0 |
| Kontur | `ink` #2b1a10; Geisterfiguren `map-ghost-ink` #10243a |

## Formen/SVG
- `export/piraten-akt2/piraten-akt2-scene.svg`: ganze statische Szene (Meer als erstes Element, `url(#pirate-ghost-sea)`; Mond, Küsten, Weg, Stege, Geisterfassung Piratenschiff, tote Palmen/Felsen auf den 5 alten Hindernissen, Rand, Friedhof, "Der leere Haken", Alvas Haarblume, Kielspur). `parseFigure` geprüft: 1206 Elemente, keine NaN, keine filter/use/class.
- `export/piraten-akt2/figures/` (23): `nachtfaehre`, `alva-kaefig`, `alva-schein`, `alva-funke`, `alva-glanz`, `schaedel`, `knochenhai` (Gruppe `spout` = Geisterhauch), `knochenhai-biss`, `seelenstrudel` (Gruppen `eye0`/`eye1`), `kringel`, `fahne-nacht` (Gruppen `pole`/`cloth`); 1:1 aus `kuestenwacht-geisterflotte/figures/`: `irrlicht`, `funke-geist`, `nebel-band`, `fledermaus`, `geistersegler`, `geisterwrack`, `g-ring`, `g-glitzer`, `hindernis-*`.
- `positions.json` (56 Einträge, Format wie Geisterflotte, plus `skala`, `phase_s`, bei Hindernissen `kachel`). `hindernis-*` stehen darin als `static`; die 4 Kacheln zusätzlich in `nightmareObstacles`.
- `quelle/gen.mjs` erzeugt alles neu (Pfad `./out`, Scratch).

## Zustände
- Nur Albtraum-Look; Akt I unverändert.
- Klassen wie `coastPose` (bob, drift, drift2, ember, gull, glitzer, ring, curl, static). Neu `licht`: Deckkraft 0.62..1, Periode 2.4 s, dazu y wie bob (gleiche Phase für nachtfaehre, alva-schein, alva-kaefig, Phase 0). `nebel-band` atmet wie in der Küstenwache.
- Knochenhai: Verhalten wie Hai/Orca (Wippen, Biss, Maul `knochenhai-biss`, Hauch `spout` mit `PIRATE_MOTION.nm.spout`). Strudel: Augen drehen, 6 s. Fahne: Tuch weht (`PIRATE_MOTION.nm.flag`), Standard-Fahne nicht zeichnen.
- reduced motion: alles in Anfangslage, `ember` unsichtbar, `licht` 0.85.
- Entfällt: Schnee, Polarlicht, eigenes Meer (`SEAS`), Nordsee-Orca, Eisloch, Flocken, `onSnow`/`snowRange` (kein Schnee mehr: dunkle Reichweiten-Stile aus, warme Lichter wie bei Küstenwache).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/pirates-nightmare-scene.js` | neu aus dem Export (Szene, Figuren, Positionen; Format wie `coast-ghost-scene.js`) |
| `src/painted-pirates.js` | `pirates-nm` ohne `SEAS`; `drawSceneOn` zeichnet für `pirates-nm` weiter keine Standard-Fahne; `drawPirateMotion` (nightmare) zeichnet die Positionen über `coastPose` + `licht`; Polarlicht/Schnee-Code entfernen |
| `src/svg-figure.js` | `GRADIENTS['pirate-ghost-sea']` |
| `src/config.js` | `MAPS.pirates.nightmareObstacles = [[5,8],[11,12],[15,4],[15,12]]` (Spiel-Logik: Mensch); `PIRATE_MOTION.nm` (aurora, sky, snow, edgeFade weg; `flag.number [15,-25,16]`); Name/Untertitel "Die Nacht der Entführung" nur nach Entscheidung des Menschen |
| `src/nm-maps/pirates.js` | `painted.ground` = #263341, #1e2a34, #17222c |
| `src/render.js` | `onSnow`/`snowRange` entfernen oder leer |

## Tests
- `tests/painted.test.js`: B-291 (a), (b), (c), Bewegung und Nordsee-Fahne sind reine Optik-Zähltests und werden durch Akt-II-Gegenstücke ersetzt (Regel 2, im PR nennen): `parseFigure` Szene + 23 Figuren ohne NaN; jede Position verweist auf eine Figur und liegt in der viewBox; Figuren über Wasser (Nachtfähre, Hai, Strudel) nicht auf Inselkacheln des Felds; reduced motion t=0 und t=3 gleich.
- `tests/render.test.js` / `tests/xmas.test.js`: auf `onSnow` prüfen; falls dort für Pirateninseln Albtraum erwartet, Erwartung an "kein Schnee" anpassen (Eingabe/Logik unberührt).
- `tests/game.test.js`: die 4 `nightmareObstacles` liegen auf Inselkacheln, nicht auf Weg/Brücke/Fahne; im Normalmodus bebaubar.

## Messbare Abnahme
- Screenshot `#game` bei 1280x800, 1920x1080, 2560x1440, 844x390 im Akt II: Alva-Käfig sichtbar und einziger warmer Punkt über dem Meer; Weg und Türme klar; kein Schnee; kein Abdunkeln am Rand.
- Nur die 4 genannten neuen Kacheln gesperrt (`canBuild` false nur im Albtraum).
- Käfig bei 844x390 mindestens 14 x 18 px.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
