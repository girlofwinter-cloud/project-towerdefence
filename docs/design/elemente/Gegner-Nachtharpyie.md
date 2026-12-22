# Gegner-Nachtharpyie (G8-5): Nachtharpyie `harpy`, Flieger über dem Weg, trägt einen kleinen Gegner, der bei ihrem Tod abfällt und weiterläuft
Fläche: https://claude.ai/artifact/TRvWUUMbdCjA3e6FeQYBc1#artboard-Nachtharpyie (Entwurf Akt III, privat). Backlog: B-385. Stand: main@72fc366. Index-ID: neu.
SVG-Quelle (einzige Quelle, Entwurfs-px, `parseFigure`-tauglich): `docs/design/export/gegner-akt3/harpy.svg und harpyUp.svg (Flügelschlag)`; Animationswerte: `docs/design/export/gegner-akt3/gegner-akt3-motion.json` (Abschnitt `harpy`). Der developer übernimmt den SVG-Inhalt 1:1 nach `ENEMY_SVG`, keine Pfade nachzeichnen.
Runde 2 (Mensch: nicht nur dunkel): Mischung hell und dunkel. Dunkel (Nacht): Fußvolk, Läufer, Harpyie, Nyktar. Hell: Steinsoldat (Mondsilber, türkis) und Runengeist (Türkis, Sternengold). Gemeinsames Gefolge-Merkmal bleiben Sternfunken und leuchtende Augen.

## Maße
- SVG-Box 76 × 56 Entwurfs-px = 1,33 × 0,98 Kachel, kein `big`; Körper-Mitte (38, 22), Krallen unten bei y 53. Flieger: Körper 17 px über dem Boden, eigener Bodenschatten wie `bat` (Schatten zeichnet render-enemies.js, nicht die SVG).
- Desktop ≈ 53 × 39 px, Handy ≈ 25 × 19 px.
- Last: bestehende Figur des getragenen Typs (hier `shade`), Maßstab 0,6, Oberkante an den Krallen (Anker (38, 50) der Harpyie), pendelt ±6° um den Aufhängepunkt, 0,9 s. Kein eigenes SVG.
- Flügelschlag: 2 Bilder `harpy` (Flügel unten) / `harpyUp` (oben), 0,28 s.

## Tokens
Konturen: `ink` (#2b1a10), `stroke-figure` (2,5; Körper 3); Bodenschatten `figure-shadow`.
| Teil | Token | Wert |
|---|---|---|
| Körper/Flügel | neu `enemy-harpy-body` | #27357a |
| Federn/Fänge | neu `enemy-harpy-light` | #5b4bb0 |
| Brust/Silber | neu `enemy-harpy-silver` | #c9cff0 |
| Augen | neu `enemy-harpy-eye` | #ffb8ee |
| Schnabel | `enemy-moon` (neu) | #f2d27a |
- neu: `enemy-harpy-body` #27357a, `enemy-harpy-light` #5b4bb0, `enemy-harpy-silver` #c9cff0, `enemy-harpy-eye` #ffb8ee (Rosa, hebt sie vom Gelb ab), `enemy-moon` #f2d27a (auch Nyktar-Krone); B-385.
- Kontrast (gemessen, WCAG): Kontur `ink` gegen Nachtweg #5b5384 2,4:1, gegen hellen Boden #d9c79c 10:1. Körperfläche gegen Nachtweg: 1,6:1 (Kontur trägt); Augen 7,1:1 gegen Körper; Brust-Silber hebt sich ab. Augen/Sternfunken sind der hellste Punkt der Figur (Augen gegen Körper-Dunkel 7,1:1); Lesbarkeit trägt Kontur + Augen, nicht die Körperfarbe. Karten für Akt III: Weg gegen Boden wie üblich mindestens 1,5:1.
- Unterscheidbarkeit: gefiederter Vogelleib mit zwei Flügelfächern, Federschopf und Krallen mit Last; Fledermaus hat Hautflügel, ist kleiner und violett mit hellem Randlicht-bräunlich ohne Last.

## Formen/SVG
Datei `docs/design/export/gegner-akt3/harpy.svg und harpyUp.svg (Flügelschlag)` (Koordinaten = Entwurfs-px der Box oben, Fußpunkt unten mittig, viewBox 0 0 w h). Einbindung wie die übrigen Gegner:
~~~js
// src/figures.js, ENEMY_SVG
  harpy: { w: 76, h: 56, svg: `…harpy.svg…` },
  // Flügel oben: BAT_FRAMES-Muster, variantDef('harpy', 1) = { w: 76, h: 56, svg: `…harpyUp.svg…` }
~~~
Props: keine. Wiederverwendet: Fledermaus-Mechanik (`flying`, Flügelschlag-Bildwechsel, Bodenschatten); Last = vorhandene Gegnerfigur.

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| Flug | normal | 2-Bild-Flügelschlag 0,28 s, Körper-Wippen 4 px; Last pendelt ±6°, 0,9 s |
| Treffer | Schaden | Blitz α 0,6, 0,1 s |
| Tod | hp 0 | Harpyie kippt 40°, blendet 0,4 s aus; Last fällt 0,5 s im Bogen (18 px seitlich) zum Boden, Stauchen 0,12 s (1,2 × 0,8), dann Standard-Gehen auf dem Weg an dieser Stelle |
| Ohne Last | Last bereits abgefallen | Harpyie fliegt weiter ohne Last (gleiche Figur) |
| eingefroren | Frost | Flieger: Standard-Verhalten der Fledermaus (Eisfassung) |
| Handy | Kachel ≈ 19 | Last Maßstab 0,6 bleibt ≥ 10 px, Flügel-Silber-Kanten Strich ≥ 1 px |
| reduced motion | Einstellung | kein Flügelschlag (Bild `harpy`), keine Pendelbewegung; Last fällt ohne Bogen |
Barrierefreiheit: Last erkennbar an Form (kleine Figur unter den Krallen), nicht nur Farbe; Fallpfad folgt dem Todesort.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/figures.js` | `ENEMY_SVG.harpy` und Zusatzbild `harpyUp` (Variante 1); `NM_EYES` nicht nötig (Augen schon leuchtend), `nmSvg`: Albtraum entfällt (Akt III hat keinen Albtraum-Modus) |
| `src/config.js` | `ENEMY_TYPES.harpy` (Name, Werte, Radius 9 (Platzhalter, wie Fledermaus); Zahlen legt der Mensch im Spieltest fest), `ENEMY_STYLE.harpy` mit den Animationswerten aus `docs/design/export/gegner-akt3/gegner-akt3-motion.json` Abschnitt `harpy` |
| `src/render-enemies.js` | `harpy` wie `bat` (Flieger, Flügelbilder, Bodenschatten); Last an Anker; Pendeln |
| `src/enemy-fx.js` / `src/render-fx.js` | Effekt `loadDrop {x,y,type}`: Fallbogen 0,5 s + Stauchen; Logik setzt den Gegner am Todesort ein |
| `docs/design/system/TOKENS.md` | neue Tokens oben |
| `src/texts*.js` (Alva-Erklärung) | getrennter Eintrag B-385, nicht Teil dieser Vorlage |
IDs und Klassen: keine neuen DOM-Elemente (Canvas); bestehende e2e-Tests bleiben unberührt.

## Tests
- `tests/fx.test.js` „Stil 1 Gegner: Größe …“: `ALL_ENEMIES` um `harpy` ergänzen; bleibt grün (Optik-Zähltest, Anpassung erlaubt, im PR benennen).
- Neu `tests/fx.test.js`: `harpy` zählt zu den Fliegern (wie `bat`), Last wird mit Maßstab 0,6 an Anker gezeichnet; `loadDrop` erzeugt ein Fall-Objekt mit Dauer 0,5 s; reduced motion: kein Bogen.
- Neu `tests/game.test.js` (nur Eintrag, Logik beim Menschen): Last wird bei Harpyie-Tod am Todesort erzeugt.
- Spiel-Logik und Werte (Last-Typ, Leben, ob Flieger-Türme nötig sind) sind Sache des Menschen/Spieltests; kein Balancing-Test.

## Messbare Abnahme
- Screenshot im Flug (Last sichtbar) und 0,6 s nach Tod (Last läuft am Boden), beide bei 1280x800 und 844x390.
- Harpyie und Fledermaus in Graustufen unterscheidbar (Silhouette: Flügelfächer + Last vs Hautflügel).
- Flügelbreite Desktop 53 ± 2 px.
- `npm test` grün, Konsole ohne Fehler; Entwurf und Spiel stimmen bei 1280x800 und 844x390 überein (Screenshot-Vergleich im PR).
