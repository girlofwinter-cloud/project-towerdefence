# Gegner-Schatten-Fussvolk (G8-1): Schatten-Fußvolk `shade`, Grundgegner Akt III mit Werten wie Goblin, ohne Fähigkeit
Fläche: https://claude.ai/artifact/TRvWUUMbdCjA3e6FeQYBc1#artboard-Fussvolk (Entwurf Akt III, privat). Backlog: B-385. Stand: main@72fc366. Index-ID: neu.
SVG-Quelle (einzige Quelle, Entwurfs-px, `parseFigure`-tauglich): `docs/design/export/gegner-akt3/shade.svg`; Animationswerte: `docs/design/export/gegner-akt3/gegner-akt3-motion.json` (Abschnitt `shade`). Der developer übernimmt den SVG-Inhalt 1:1 nach `ENEMY_SVG`, keine Pfade nachzeichnen.
Runde 2 (Mensch: nicht nur dunkel): Mischung hell und dunkel. Dunkel (Nacht): Fußvolk, Läufer, Harpyie, Nyktar. Hell: Steinsoldat (Mondsilber, türkis) und Runengeist (Türkis, Sternengold). Gemeinsames Gefolge-Merkmal bleiben Sternfunken und leuchtende Augen.

## Maße
- SVG-Box 46 × 50 Entwurfs-px = 0,8 × 0,9 Kachel (TILE/57), wie Goblin, kein `big`. Fußpunkt (23, 47) = Bodenschatten.
- Desktop (Kachel 40) ≈ 32 × 35 px, Handy quer (Kachel 19) ≈ 15 × 17 px; Hörnchen und Augen bleiben je ≥ 3 px.
- Silhouette: rundes Laken mit zwei gebogenen Mondhörnchen, gezackter Saum, zwei Stummelarme, vier Sternfunken.

## Tokens
Konturen: `ink` (#2b1a10), `stroke-figure` (2,5; Körper 3); Bodenschatten `figure-shadow`.
| Teil | Token | Wert |
|---|---|---|
| Körper | neu `enemy-shade-body` | #8b7cf0 |
| Licht/Hörnchen | neu `enemy-shade-light` | #bdb2ff |
| Gesicht/Füße | neu `enemy-shade-deep` | #241f5c |
| Augen | neu `enemy-night-eye` | #ffe9a0 |
| Sternfunken | neu `enemy-night-star` | #fff3b8 |
- neu: `enemy-shade-body` #8b7cf0, `enemy-shade-light` #bdb2ff, `enemy-shade-deep` #241f5c, `enemy-night-eye` #ffe9a0 (Augen aller Nacht-Gegner, warm), `enemy-night-star` #fff3b8 (Sternfunke); Akt-III-Gegner, B-385.
- Kontrast (gemessen, WCAG): Kontur `ink` gegen Nachtweg #5b5384 2,4:1, gegen hellen Boden #d9c79c 10:1. Körperfläche gegen Nachtweg: 2,1:1 gegen Nachtweg, 2,0:1 gegen hellen Boden (Ziel ≥ 1,5:1 erfüllt). Augen/Sternfunken sind der hellste Punkt der Figur (Augen gegen Körper-Dunkel 12,2:1); Lesbarkeit trägt Kontur + Augen, nicht die Körperfarbe. Karten für Akt III: Weg gegen Boden wie üblich mindestens 1,5:1.
- Unterscheidbarkeit: rund mit Hörnchen und Saum, violett mit hellem Randlicht; Goblin hat spitze Ohren, grün, Stab; Klagegeist weiß mit erhobenen Armen; Irrlicht Tropfen. In Schwarzweiß klar getrennt (Silhouette in der Fläche).

## Formen/SVG
Datei `docs/design/export/gegner-akt3/shade.svg` (Koordinaten = Entwurfs-px der Box oben, Fußpunkt unten mittig, viewBox 0 0 w h). Einbindung wie die übrigen Gegner:
~~~js
// src/figures.js, ENEMY_SVG
  shade: { w: 46, h: 50, svg: `…Inhalt shade.svg…` },
~~~
Props: keine. Wiederverwendet: Bodenschatten-Ellipse wie Goblin; Sternfunken-Pfad (4-Zack) als Hilfsfunktion `star(x,y,r)` in figures.js (neu, auch für die anderen Nacht-Gegner).

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| Gehen | normal | Wippen ±2 px, 0,7 s, Neigung ±2°; Sternfunken blinken α 1 → 0,55, 1,6 s |
| Treffer | Schaden | Standard-Treffer-Blitz, α 0,6 für 0,1 s |
| Tod | hp 0 | 5 Sternfunken steigen 14 px, 0,5 s, α → 0; kein Blut, keine Knochen |
| eingefroren | Frost | Standard-Eisfassung (`ICED`/`ICE_SHELL`), nichts Eigenes |
| beschädigt | Lebensbalken | Standard-Balken über dem Kopf |
| Elite / Boss | Elite-Welle | Standard-Elite-Abzeichen; Boss-Variante entfällt |
| Handy | Kachel ≈ 19 | Sternfunken weglassbar, Hörnchen bleiben |
| reduced motion | Einstellung | kein Wippen, keine Funken-Pulse |
Barrierefreiheit: Form (Hörnchen, Saum) statt nur Farbe; Augen ≥ 12:1 gegen Gesicht.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/figures.js` | `ENEMY_SVG.shade`; `NM_EYES` nicht nötig (Augen schon leuchtend), `nmSvg`: Albtraum entfällt (Akt III hat keinen Albtraum-Modus) |
| `src/config.js` | `ENEMY_TYPES.shade` (Name, Werte, Radius 11 (wie Goblin); Zahlen legt der Mensch im Spieltest fest), `ENEMY_STYLE.shade` mit den Animationswerten aus `docs/design/export/gegner-akt3/gegner-akt3-motion.json` Abschnitt `shade` |
| `src/render-enemies.js` | `shade` geht wie `grunt` (Geh-Wippen); Sternfunken-Blinken optional |
| `src/enemy-fx.js` / `src/render-fx.js` | Effekt `shadeFade`: 5 Sternfunken beim Tod (Wiederverwendung der Funken-Partikel) |
| `docs/design/system/TOKENS.md` | neue Tokens oben |
| `src/texts*.js` (Alva-Erklärung) | getrennter Eintrag B-385, nicht Teil dieser Vorlage |
IDs und Klassen: keine neuen DOM-Elemente (Canvas); bestehende e2e-Tests bleiben unberührt.

## Tests
- `tests/fx.test.js` „Stil 1 Gegner: Größe …“: `ALL_ENEMIES` um `shade` ergänzen; bleibt grün (Optik-Zähltest, Anpassung erlaubt, im PR benennen).
- Neu `tests/fx.test.js`: `ENEMY_SVG.shade` vorhanden, enthält `#8b7cf0` und `#ffe9a0`, keine NaN/undefined; Tod-Effekt erzeugt 5 Funken.
- Spiel-Logik und Werte (Leben, Tempo, Belohnung) sind Sache des Menschen/Spieltests; kein Balancing-Test.

## Messbare Abnahme
- Figur misst 46 × 50 Entwurfs-px (`ENEMY_SVG.shade.w/h`), Desktop 32 × 35 ± 2 px im Screenshot.
- In Graustufen unterscheidbar von Goblin, Klagegeist, Irrlicht (Screenshot einer Welle).
- Augen auf Nachtweg und hellem Boden sichtbar (Zoom-Ausschnitt).
- `npm test` grün, Konsole ohne Fehler; Entwurf und Spiel stimmen bei 1280x800 und 844x390 überein (Screenshot-Vergleich im PR).
