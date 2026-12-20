# Gegner-Runengeist (G8-4): Runengeist `rune`, schwebender Runenkristall, springt beim Treffer ca. 2 Felder den Weg vor, danach Abklingzeit
Fläche: https://claude.ai/artifact/TRvWUUMbdCjA3e6FeQYBc1#artboard-Runengeist (Entwurf Akt III, privat). Backlog: B-385. Stand: main@72fc366. Index-ID: neu.
SVG-Quelle (einzige Quelle, Entwurfs-px, `parseFigure`-tauglich): `docs/design/export/gegner-akt3/rune.svg und runeCool.svg`; Animationswerte: `docs/design/export/gegner-akt3/gegner-akt3-motion.json` (Abschnitt `rune`). Der developer übernimmt den SVG-Inhalt 1:1 nach `ENEMY_SVG`, keine Pfade nachzeichnen.
Runde 2 (Mensch: nicht nur dunkel): Mischung hell und dunkel. Dunkel (Nacht): Fußvolk, Läufer, Harpyie, Nyktar. Hell: Steinsoldat (Mondsilber, türkis) und Runengeist (Türkis, Sternengold). Gemeinsames Gefolge-Merkmal bleiben Sternfunken und leuchtende Augen.

## Maße
- SVG-Box 48 × 64 Entwurfs-px = 0,84 × 1,12 Kachel, schwebt wie Irrlicht (`floats`), kein `big`; Fußpunkt (24, 61) als kleiner Schatten, Körper endet bei y 55, `lift` 3 ± 3 px (1,4 Hz).
- Desktop ≈ 34 × 45 px, Handy ≈ 16 × 21 px; Runensteine bleiben je ≥ 3 px.
- Silhouette: spitze Raute mit drei kreisenden Rautensteinen; Rune (Goldzeichen) auf der unteren Körperhälfte.
- Sprung: 2 Kacheln den Weg entlang (Platzhalter, Spieltest), Pfadlänge, nicht Luftlinie; Ring r 0,3–0,6 Kachel (Spiel-px 12–24) am Start und Ziel.

## Tokens
Konturen: `ink` (#2b1a10), `stroke-figure` (2,5; Körper 3); Bodenschatten `figure-shadow`.
| Teil | Token | Wert |
|---|---|---|
| Körper | neu `enemy-rune-body` | #4fd6cf |
| Lichtseite/Steine | neu `enemy-rune-light` | #b8fff4 |
| Schattenseite | neu `enemy-rune-deep` | #1f8f9a |
| Rune, Ring | neu `enemy-rune-gold` | #ffd86b |
| Augen | `enemy-night-eye` / weiß | #ffffff |
- neu: `enemy-rune-body` #4fd6cf, `enemy-rune-light` #b8fff4, `enemy-rune-deep` #1f8f9a, `enemy-rune-gold` #ffd86b; B-385.
- Kontrast (gemessen, WCAG): Kontur `ink` gegen Nachtweg #5b5384 2,4:1, gegen hellen Boden #d9c79c 10:1. Körperfläche gegen Nachtweg: 3,9:1 gegen Nachtweg (Türkis), auf hellem Boden trägt die Kontur. Augen/Sternfunken sind der hellste Punkt der Figur (Augen gegen Körper-Dunkel 4,5:1); Lesbarkeit trägt Kontur + Augen, nicht die Körperfarbe. Karten für Akt III: Weg gegen Boden wie üblich mindestens 1,5:1.
- Unterscheidbarkeit: spitze Raute mit Steinen; Irrlicht ist ein runder Tropfen mit Schweif, Klagegeist ein Laken, Glutling eine Flamme. Einzige eckig-kristalline Figur.

## Formen/SVG
Datei `docs/design/export/gegner-akt3/rune.svg und runeCool.svg` (Koordinaten = Entwurfs-px der Box oben, Fußpunkt unten mittig, viewBox 0 0 w h). Einbindung wie die übrigen Gegner:
~~~js
// src/figures.js, ENEMY_SVG
  rune: { w: 48, h: 64, svg: `…rune.svg…` },
  // Abklingzeit: variantDef('rune', 1) = { w: 48, h: 64, svg: `…runeCool.svg…` }
~~~
Props: keine. Wiederverwendet: Schweben/Wippen und Bodenschatten wie `wisp`; Schock-Ring wie `wailPulse` (Ring-Effekt).

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| Bereit | Abklingzeit um | `rune`: drei Steine kreisen (4 s je Umlauf), Rune golden, Schweben 3 px, 1,4 Hz |
| Treffer | Schaden | Blitz 0,08 s |
| Anlauf | Treffer, Sprung frei | goldener Ring am Fuß 0,12 s (r 0,2 → 0,6 Kachel), Figur schmaler (scaleX 0,7) |
| Sprung | direkt danach | scaleX 0,5, verwischt, 0,18 s; Position springt 2 Kacheln den Weg vor (Logik); kurze gestrichelte Spur Gold α 0,5 |
| Landung | Ziel | zweiter Ring am Ziel 0,15 s, Figur scale 1,15 → 1 |
| Abklingzeit | Sprung vorbei, 3 s (Platzhalter) | `runeCool`: Steine nur gestrichelt α 0,6, Kristall entsättigt (#8fb0b4/#c4dadc/#5f7f84), Rune dunkel (#5a6a70), Augen gedimmt (#7f9aa0), Balken über dem Kopf schrumpft; kein Sprung bei Treffer |
| Bereit wieder | Zeit um | Steine blenden ein 0,2 s, Rune leuchtet |
| Tod | hp 0 | Raute zerfällt in 3 Steine, die 10 px aufsteigen und ausblenden 0,5 s |
| eingefroren | Frost | Standard-Eisfassung, kein Sprung |
| reduced motion | Einstellung | kein Kreisen, kein Schweben; Ringe als ein stehender Ring 0,3 s |
Barrierefreiheit: Sprungbereitschaft nur über Form lesbar (drei Steine vs gestrichelt, Balken), nicht nur Farbe.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/figures.js` | `ENEMY_SVG.rune` und Zusatzbild `runeCool` (Variante 1); `NM_EYES` nicht nötig (Augen schon leuchtend), `nmSvg`: Albtraum entfällt (Akt III hat keinen Albtraum-Modus) |
| `src/config.js` | `ENEMY_TYPES.rune` (Name, Werte, Radius 10 (wie Irrlicht); Zahlen legt der Mensch im Spieltest fest), `ENEMY_STYLE.rune` mit den Animationswerten aus `docs/design/export/gegner-akt3/gegner-akt3-motion.json` Abschnitt `rune` |
| `src/render-enemies.js` | `rune` zu `floats`; Steine kreisen; Variante je `e.runeCd > 0`; Ringe; Balken |
| `src/enemy-fx.js` / `src/render-fx.js` | Effekt `runeJump {x0,y0,x1,y1}` (2 Ringe + Spur), Tod-Steine |
| `docs/design/system/TOKENS.md` | neue Tokens oben |
| `src/texts*.js` (Alva-Erklärung) | getrennter Eintrag B-385, nicht Teil dieser Vorlage |
IDs und Klassen: keine neuen DOM-Elemente (Canvas); bestehende e2e-Tests bleiben unberührt.

## Tests
- `tests/fx.test.js` „Stil 1 Gegner: Größe …“: `ALL_ENEMIES` um `rune` ergänzen; bleibt grün (Optik-Zähltest, Anpassung erlaubt, im PR benennen).
- Neu `tests/fx.test.js`: `rune` zählt zu den Schwebern; mit `runeCd > 0` wird die Cool-Variante gezeichnet; Effekt `runeJump` erzeugt 2 Ringe; reduced motion: 1 Ring.
- Spiel-Logik und Werte (Sprungweite, Abklingzeit, Auslöser (jeder Treffer?)) sind Sache des Menschen/Spieltests; kein Balancing-Test.

## Messbare Abnahme
- Sprung im Screenshot-Paar (vor/nach) : Figur steht danach 2 Kacheln weiter auf dem Weg (Messung im Spiel, Weglängen).
- Cool-Zustand von Bereit-Zustand im Graustufenbild klar unterscheidbar (Steine, Balken).
- Figur Desktop 34 × 45 ± 2 px.
- `npm test` grün, Konsole ohne Fehler; Entwurf und Spiel stimmen bei 1280x800 und 844x390 überein (Screenshot-Vergleich im PR).
