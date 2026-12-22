# Gegner-Steinsoldat (G8-3): Steinsoldat `golem`, bei Treffer kurz zu Stein, bleibt stehen, nimmt kaum Schaden
Fläche: https://claude.ai/artifact/TRvWUUMbdCjA3e6FeQYBc1#artboard-Steinsoldat (Entwurf Akt III, privat). Backlog: B-385. Stand: main@72fc366. Index-ID: neu.
SVG-Quelle (einzige Quelle, Entwurfs-px, `parseFigure`-tauglich): `docs/design/export/gegner-akt3/golem.svg und golemStone.svg`; Animationswerte: `docs/design/export/gegner-akt3/gegner-akt3-motion.json` (Abschnitt `golem`). Der developer übernimmt den SVG-Inhalt 1:1 nach `ENEMY_SVG`, keine Pfade nachzeichnen.
Runde 2 (Mensch: nicht nur dunkel): Mischung hell und dunkel. Dunkel (Nacht): Fußvolk, Läufer, Harpyie, Nyktar. Hell: Steinsoldat (Mondsilber, türkis) und Runengeist (Türkis, Sternengold). Gemeinsames Gefolge-Merkmal bleiben Sternfunken und leuchtende Augen.

## Maße
- SVG-Box 60 × 62 Entwurfs-px = 1,05 × 1,09 Kachel, kein `big`; Fußpunkt (26, 59). Der Hammerkopf ragt rechts 8 px aus dem Körperumriss (gehört zur Box).
- Desktop ≈ 42 × 44 px, Handy ≈ 20 × 21 px.
- Silhouette: quadratischer Rumpf, zwei runde Schulterblöcke, Helm mit Kamm, Hammer auf der rechten Seite.
- Restzeit-Balken im Stein-Zustand: 28 × 3 Spiel-px, Mitte 6 px über dem Helm, Grund `ink`, Füllung `enemy-night-eye`.

## Tokens
Konturen: `ink` (#2b1a10), `stroke-figure` (2,5; Körper 3); Bodenschatten `figure-shadow`.
| Teil | Token | Wert |
|---|---|---|
| Körper | neu `enemy-golem-stone` | #c3cfe6 |
| Schulter/Helm | neu `enemy-golem-stone-light` | #e8eefb |
| Fugen | neu `enemy-golem-stone-deep` | #8591b5 |
| Glühen (Risse, Augen) | neu `enemy-golem-glow` | #4fe3d3 |
| Versteinert Körper | neu `enemy-golem-rock` | #9a98a4 |
| Versteinert Licht | neu `enemy-golem-rock-light` | #b9b6c0 |
| Versteinert Fugen | neu `enemy-golem-rock-deep` | #6a6874 |
- neu: `enemy-golem-stone` #c3cfe6, `enemy-golem-stone-light` #e8eefb, `enemy-golem-stone-deep` #8591b5, `enemy-golem-glow` #4fe3d3 (türkis), `enemy-golem-rock` #9a98a4, `enemy-golem-rock-light` #b9b6c0, `enemy-golem-rock-deep` #6a6874; B-385.
- Kontrast (gemessen, WCAG): Kontur `ink` gegen Nachtweg #5b5384 2,4:1, gegen hellen Boden #d9c79c 10:1. Körperfläche gegen Nachtweg: 4,4:1 normal (Mondsilber, auf hellem Boden trägt die Kontur 10:1), 2,5:1 versteinert; Augen türkis auf dunklem Visier. Augen/Sternfunken sind der hellste Punkt der Figur (Augen gegen Körper-Dunkel 9,5:1); Lesbarkeit trägt Kontur + Augen, nicht die Körperfarbe. Karten für Akt III: Weg gegen Boden wie üblich mindestens 1,5:1.
- Unterscheidbarkeit: einziger Gegner mit quadratischem Rumpf, Schulterblöcken und Hammer; Schildträger ist ein runder Goblin, Troll rund und braun, Totengräber mit Hut.

## Formen/SVG
Datei `docs/design/export/gegner-akt3/golem.svg und golemStone.svg` (Koordinaten = Entwurfs-px der Box oben, Fußpunkt unten mittig, viewBox 0 0 w h). Einbindung wie die übrigen Gegner:
~~~js
// src/figures.js, ENEMY_SVG
  golem: { w: 60, h: 62, svg: `…golem.svg…` },
  // Zusatzbild Stein-Zustand: variantDef('golem', 1) = { w: 60, h: 62, svg: `…golemStone.svg…` }
~~~
Props: keine. Wiederverwendet: Bodenschatten, Treffer-Blitz, Staub-Puff als Partikel der Kanonen-Einschläge.

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| Normal | – | helles Mondsilber, Augenspalt und Risse glühen türkis `enemy-golem-glow` |
| Treffer | Schaden | weißer Blitz 0,08 s (Standard) |
| Versteinert | Logik `e.stoneT > 0` nach Treffer | Überblenden 0,15 s auf `golemStone`: deutlich dunkler, matter Graustein, Augen geschlossen (Linie), Geröll am Fuß, Kontur 4 statt 3, Risse ohne Glühen; Staub-Puff (4 Partikel) bei Ein- und Austritt; Restzeit-Balken schrumpft; steht still (kein Gehen) |
| Auftauen | Zeit um | Überblenden 0,2 s, Staub-Puff, Glühen kehrt zurück |
| Schwacher Treffer im Stein | Treffer während `stoneT` | kleiner „Funke“ am Stein, Figur bleibt unverändert (Hinweis auf kaum Schaden; Zahl Platzhalter) |
| eingefroren | Frost | Standard-Eisfassung; während Stein: Frost wirkt wie normal laut Logik |
| Handy | Kachel ≈ 19 | Balken ≥ 2 px hoch, Geröll darf entfallen, Augenlinie bleibt |
| reduced motion | Einstellung | kein Staub-Puff; Wechsel ohne Überblenden |
Barrierefreiheit: Stein-Zustand erkennbar an Form (Geröll, geschlossene Augenlinie, Balken) und Helligkeit, nicht nur Farbe.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/figures.js` | `ENEMY_SVG.golem` und Zusatzbild `golemStone` (Variante 1); `NM_EYES` nicht nötig (Augen schon leuchtend), `nmSvg`: Albtraum entfällt (Akt III hat keinen Albtraum-Modus) |
| `src/config.js` | `ENEMY_TYPES.golem` (Name, Werte, Radius 13 (Platzhalter, wie Schildträger); Zahlen legt der Mensch im Spieltest fest), `ENEMY_STYLE.golem` mit den Animationswerten aus `docs/design/export/gegner-akt3/gegner-akt3-motion.json` Abschnitt `golem` |
| `src/render-enemies.js` | Wahl der Variante je `e.stoneT`, Überblenden, Staub-Puff, Restzeit-Balken; im Stein kein Gehen |
| `src/enemy-fx.js` / `src/render-fx.js` | Effekt `stoneDust` (4 Staubpartikel Ein/Aus), Funke bei schwachem Treffer |
| `docs/design/system/TOKENS.md` | neue Tokens oben |
| `src/texts*.js` (Alva-Erklärung) | getrennter Eintrag B-385, nicht Teil dieser Vorlage |
IDs und Klassen: keine neuen DOM-Elemente (Canvas); bestehende e2e-Tests bleiben unberührt.

## Tests
- `tests/fx.test.js` „Stil 1 Gegner: Größe …“: `ALL_ENEMIES` um `golem` ergänzen; bleibt grün (Optik-Zähltest, Anpassung erlaubt, im PR benennen).
- Neu `tests/fx.test.js`: `golem` mit `stoneT > 0` zeichnet die Stein-Variante (enthält `#9a98a4`), ohne nicht; Restzeit-Balken proportional zu `stoneT/stoneMax`; Staub-Effekt erzeugt 4 Partikel.
- Spiel-Logik und Werte (Steindauer, Schadensanteil im Stein, Leben) sind Sache des Menschen/Spieltests; kein Balancing-Test.

## Messbare Abnahme
- Normal- und Stein-Bild im Screenshot bei 1280x800 klar unterscheidbar (Zoom), auch in Graustufen (Augenlinie, Geröll, Balken).
- Hammerkopf liegt innerhalb der Box 60 × 62.
- Figur steht im Stein-Zustand: Position ändert sich über 1 s nicht.
- `npm test` grün, Konsole ohne Fehler; Entwurf und Spiel stimmen bei 1280x800 und 844x390 überein (Screenshot-Vergleich im PR).
