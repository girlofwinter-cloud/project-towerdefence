# Karte-Windkreis (Akt III, Runenhain): Morgen, an dem der Wind mit einem Steinkreis spielt
Fläche: https://claude.ai/artifact/4aCBLXmroE2MHjKspN2C8r. Backlog: B-offen. Stand: Entwurf 24.12., Variante 1, Runde 1.

## Maße
- Rahmen-px: Kachel 40, Feld ab (50,50). Szene `windkreis-scene.svg`, viewBox -340 -10 1580 680 (6051 Formen, parseFigure verlustfrei).
- Weg unverändert aus `docs/design/export/windkreis/weg.json` (Wind A = waypoints, Wind B = extraPaths[0]). Ziel [8,7], Herztor im Windstein links.
- Windstein: Kacheln [9..10, 6..8], Steinfuß y 388, Spitze y 236, Windrad um (450,208). Tippfläche x 402..506, y 230..408 (104 x 178).
- Gesperrte Kacheln: `hindernisse.json` (65; freie Bauplätze 132). Begründung unter 150: sechs Windsteine 2x2, Krater, Orgel; gleichauf mit Pirateninseln (121) und Küstenwache (130).
- Die sechs namenlosen Blöcke aus weg.json entfallen (ersetzt durch die Windsteine).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
- neu: `map-windkreis-1..3` = #579479, #6fab88, #82bd94 (Wiese)
- neu: `map-windkreis-path-groove/-edge/-earth/-mid` = #2b1a10, #a98a58, #d5b97f, #efdcab
- neu: `map-windkreis-stone-d/-m/-l` = #3d555c, #567378, #739b95 (Petrolstein); `-rune` = #fff6a1, `-gold` = #f2c14e, `-wind` = #84ead5, `-wimpel` = #e0684a
- Tupfen: #fff3d2, #f7d95c, #c9b6f0. Kontrast Weg-Mitte #efdcab gegen Wiese #6fab88 rund 2,0:1.

## Formen/SVG
- Statisch: `windkreis-scene.svg`. Animiert: `figures/*.svg` (eigener Ursprung), Positionen `windkreis-positions.json`, Werte `windkreis-motion.json`.
- `halb-*`/`strom-*` sind Vollbild-Figuren (Ursprung 0,0). `strom-*`: stroke-dasharray, Animation über lineDashOffset.
- `pfeil` an `pfeile.a|b` [x, y, Winkel]; `weiche` an (190,350) und (590,350): 0 Grad = nach oben. Wind A: Gabel 1 oben, Gabel 2 unten; B umgekehrt.
- `wimpel` (6 x) gedreht um Kreiswinkel +90 (A) bzw. -90 (B). `windrad` dreht A im, B gegen den Uhrzeigersinn.
- Herkunft: Mal-Helfer aus strasse-der-riesen/v2 (kopiert, angepasst); Runenstein-Form nach Miniatur `runenhain.svg`; Türme/Gegner aus dem Spiel; sonst neu (Index: neu).
- Zeichenreihenfolge: Szene, ruhende Hälfte, aktive Hälfte, Strom, Pfeile, Weichen, Wimpel/Schwebendes/Windrad/Ladung, Stimmung (Blätter, Schnörkel, Nebel), Anemor, DANN Gegner und Türme. Nichts liegt über Gegnern oder Türmen.

## Zustände (Bild: mechanik.png)
- bereit: 5 Ladungsrunen an, Goldring `bereit` pulsiert am Sockel, Windstein antippbar.
- wirkt/dreht (1,6 s): Windstoß-Striche um beide Ringe in neuer Richtung, Weichenpfeile drehen 180 Grad (0,55 s), Wimpel drehen (0,8 s), Windrad schnell, Runenblitze nacheinander.
- lädt: Ladungsrunen füllen von unten (0..4 von 5), kein Ring. Dauer 12 s ist Platzhalter.
- Ansage (Anemor dreht selbst, 3 s): Wolkengesicht bläst die Backen auf, Atemstrahl, blinkende weiße Geisterpfeile auf der kommenden Hälfte.
- Ruhende Hälfte: kühler Schleier (#4f7480, 26 %) nur auf dem Belag, Blättchen liegen still; Weg bleibt klar Weg. Unterschied nicht nur Farbe: Pfeile, Säume, Strom.
- Gegner: Route wird an Gabel 1 (x 190) festgelegt; wer vorbei ist, läuft zu Ende (Logik, entscheidet der Mensch).
- reduced motion: alles steht; Pfeile, Weichen, Wimpel zeigen die Richtung; Blätter, Nebel, Schnörkel aus.
- Handy 844x390: ganze Karte, Tippfläche Windstein ca. 59 x 100 CSS-px.

## Stimmungseffekte
Windfäden, kreisende Blätter (in Windrichtung), Windschnörkel, Nebelfetzen, schwebende Wiese mit pendelndem Goblin, fliegendes Wolkenschaf, Schwebebrocken, Windorgel (Hauch und Noten), Funken an den Steinen, Quellwellen, atmender Anemor.
Erzählendes: Wolkenschaf-Pferch mit Ausreißer, ausgerissene Wiese mit Haus, Seilgoblin, Wetttisch (beide Würfel zeigen Sechs) mit Flügelsandalen-Spur, Lager der Wettenden.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | Karte: Weg, extraPaths, obstacles aus `hindernisse.json` (Logik, Mensch) |
| `src/painted-windkreis.js`, `src/render-painted.js` | Szene einbinden, Figuren und Bewegung |
| `src/game.js` | Windwechsel, Ladung, Routenwahl (neue Mechanik, Mensch) |
| `src/main.js` | Antippen des Windsteins |

## Tests
- `tests/render.test.js`: Szene parst; Pfeile liegen auf Wegkacheln der jeweiligen Hälfte und zeigen in Laufrichtung.
- `tests/game.test.js`: kein Hindernis auf Wegkachel; Gegner behält nach Gabel 1 seine Route.
- Kartenkarte im Startbildschirm, Musik, Welt-Zuordnung: offen (Vorschaubild = Ausschnitt um den Windstein, Welt Runenhain).
- Albtraum-Delta: entfällt: Albtraum ist durch Akt II/III ersetzt, Auftrag ohne Albtraum.

## Messbare Abnahme
- Screenshot `#game` bei 1280x800 entspricht `vorschau-1280.png`; bei 844x390 sind aktive und ruhende Hälfte unterscheidbar.
- 132 freie Bauplätze; `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler.
- Nach Antippen: beide Weichen zeigen binnen 0,6 s andersherum, Gegner nach Gabel 1 ändern den Weg nicht.
