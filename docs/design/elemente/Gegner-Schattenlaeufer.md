# Gegner-Schattenlaeufer (G8-2): Schattenläufer `strider`, schneller Läufer, nur in Lichtkreisen von Laternen sichtbar und angreifbar
Fläche: https://claude.ai/artifact/TRvWUUMbdCjA3e6FeQYBc1#artboard-Schattenlaeufer (Entwurf Akt III, privat). Backlog: B-385. Stand: main@72fc366. Index-ID: neu.
SVG-Quelle (einzige Quelle, Entwurfs-px, `parseFigure`-tauglich): `docs/design/export/gegner-akt3/strider.svg und striderHidden.svg`; Animationswerte: `docs/design/export/gegner-akt3/gegner-akt3-motion.json` (Abschnitt `strider`). Der developer übernimmt den SVG-Inhalt 1:1 nach `ENEMY_SVG`, keine Pfade nachzeichnen.
Runde 2 (Mensch: nicht nur dunkel): Mischung hell und dunkel. Dunkel (Nacht): Fußvolk, Läufer, Harpyie, Nyktar. Hell: Steinsoldat (Mondsilber, türkis) und Runengeist (Türkis, Sternengold). Gemeinsames Gefolge-Merkmal bleiben Sternfunken und leuchtende Augen.

## Maße
- SVG-Box 62 × 44 Entwurfs-px = 1,09 × 0,77 Kachel, kein `big`; Fußpunkt (31, 41). Blickt nach rechts (Laufrichtung des Weges wird wie bei den anderen Figuren gespiegelt).
- Desktop ≈ 44 × 31 px, Handy ≈ 21 × 15 px; Augen je ≥ 3 px, Schal und Beine bleiben erkennbar.
- Lichtkreis (Laterne, Karte Karawanenrast): Mittelpunkt = Fußpunkt der Laterne, Radius 2 Kacheln (80 Spiel-px Desktop; Platzhalter, Spieltest), nicht abgeflacht. Darstellung `lantern` in `gegner-akt3-motion.json`: Flächen `rgba(255,226,150,.10)` und innen (0,62 r) `.12`, Rand gestrichelt 7/6, Strich 2, `rgba(255,236,180,.7)`. Kein Flächenlicht über den Weg hinaus, keine Farbverläufe.
- Zielring (nur im Licht): Kreis r 13 Spiel-px um die Figurmitte, gestrichelt 4/3, Strich 1,5, `cream`.

## Tokens
Konturen: `ink` (#2b1a10), `stroke-figure` (2,5; Körper 3); Bodenschatten `figure-shadow`.
| Teil | Token | Wert |
|---|---|---|
| Körper | neu `enemy-strider-body` | #5aa0f0 |
| Schal/Licht | neu `enemy-strider-light` | #a8d4ff |
| Schatten/Beine hinten | neu `enemy-strider-deep` | #2f5f9e |
| Augen | neu `enemy-strider-eye` | #8ff0ff |
| Funken | `enemy-night-star` | #fff3b8 |
| Lichtkreis | neu `lantern-light` | rgba(255,226,150,.10) / .12 |
| Lichtkreis-Rand | neu `lantern-ring` | rgba(255,236,180,.7) |
| Zielring | `cream` | #fff3d2 |
- neu: `enemy-strider-body` #5aa0f0, `enemy-strider-light` #a8d4ff, `enemy-strider-deep` #2f5f9e, `enemy-strider-eye` #8ff0ff (kühles Cyan, hebt ihn vom warmen Gelb der anderen ab), `lantern-light` rgba(255,226,150,.10), `lantern-ring` rgba(255,236,180,.7); B-385.
- Kontrast (gemessen, WCAG): Kontur `ink` gegen Nachtweg #5b5384 2,4:1, gegen hellen Boden #d9c79c 10:1. Körperfläche gegen Nachtweg: 2,6:1 gegen Nachtweg, 1,6:1 gegen hellen Boden (Ziel erfüllt); Augen 8,7:1. Augen/Sternfunken sind der hellste Punkt der Figur (Augen gegen Körper-Dunkel 8,7:1); Lesbarkeit trägt Kontur + Augen, nicht die Körperfarbe. Karten für Akt III: Weg gegen Boden wie üblich mindestens 1,5:1.
- Unterscheidbarkeit: einzige Figur breiter als hoch am Boden (1,4 : 1), mit langem Schal und gespreizten Beinen; Flitzer ist eine Goblin-Form, Fledermaus hat Flügel.

## Formen/SVG
Datei `docs/design/export/gegner-akt3/strider.svg und striderHidden.svg` (Koordinaten = Entwurfs-px der Box oben, Fußpunkt unten mittig, viewBox 0 0 w h). Einbindung wie die übrigen Gegner:
~~~js
// src/figures.js, ENEMY_SVG
  strider: { w: 62, h: 44, svg: `…strider.svg…` },
  // Zusatzbild für „außerhalb des Lichts“ (nicht in ENEMY_SVG, damit ENEMY_KINDS echte Typen bleibt):
  // const STRIDER_HIDDEN = { w: 62, h: 44, svg: `…striderHidden.svg…` };  // variantDef('strider', 1)
~~~
Props: keine. Wiederverwendet: Bodenschatten wie Goblin; Laterne aus der Prop-Bibliothek `laterne@nacht` (Lichthof dort bleibt als Lampenglanz, der Lichtkreis kommt zusätzlich und entsteht in der Karten-Szene).

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| Im Licht | Mitte liegt im Radius einer Laterne (Logik: `e.lit`) | volle Figur, Zielring, Lauf-Wippen 1,5 px, 0,3 s; angreifbar |
| Außerhalb | `e.lit === false` | `striderHidden`: Funkenspur und zwei Augen-Glimmer α 0,7, Bodenring gestrichelt α 0,5; nicht anwählbar, keine Treffer; Funken driften 1,8 s |
| Wechsel | Ein-/Austritt | Überblenden 0,25 s |
| Treffer | Schaden (nur im Licht) | Standard-Treffer-Blitz |
| Tod | hp 0 | Sternfunken-Burst wie Fußvolk |
| eingefroren | Frost | Standard-Eisfassung; im Dunkeln bleibt er dunkel, Eis sichtbar? Entscheidung Mensch (Vorschlag: Eis nur im Licht) |
| Handy | Kachel ≈ 19 | Lichtkreis-Rand Strich min. 2 px, Zielring r ≥ 7 px |
| reduced motion | Einstellung | kein Wippen, Funken statisch |
Barrierefreiheit: „Sichtbar/angreifbar“ erkennt man an Form (volle Figur + gestrichelter Zielring) statt nur Helligkeit; Funkenspur bleibt immer sichtbar, damit er nicht „verschwindet“.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/figures.js` | `ENEMY_SVG.strider` und Zusatzbild `striderHidden`; `NM_EYES` nicht nötig (Augen schon leuchtend), `nmSvg`: Albtraum entfällt (Akt III hat keinen Albtraum-Modus) |
| `src/config.js` | `ENEMY_TYPES.strider` (Name, Werte, Radius 9 (Platzhalter, wie Flitzer); Zahlen legt der Mensch im Spieltest fest), `ENEMY_STYLE.strider` mit den Animationswerten aus `docs/design/export/gegner-akt3/gegner-akt3-motion.json` Abschnitt `strider` |
| `src/render-enemies.js` | Wippen im Licht; Wahl zwischen `strider` und `striderHidden` je `e.lit`; Zielring; Überblenden 0,25 s |
| `src/enemy-fx.js` / `src/render-fx.js` | Lichtkreise der Laternen zeichnet die Karten-Szene (`Karte-Karawanenrast`), nicht der Gegner |
| `docs/design/system/TOKENS.md` | neue Tokens oben |
| `src/texts*.js` (Alva-Erklärung) | getrennter Eintrag B-385, nicht Teil dieser Vorlage |
IDs und Klassen: keine neuen DOM-Elemente (Canvas); bestehende e2e-Tests bleiben unberührt.

## Tests
- `tests/fx.test.js` „Stil 1 Gegner: Größe …“: `ALL_ENEMIES` um `strider` ergänzen; bleibt grün (Optik-Zähltest, Anpassung erlaubt, im PR benennen).
- Neu `tests/fx.test.js`: Zeichnet `strider` mit `lit=false` die Hidden-Variante (Funken, kein Körper) und mit `lit=true` die volle Figur mit Zielring; Überblenden dauert 0,25 s.
- Neu `tests/render.test.js`: Laterne-Lichtkreis zeichnet 2 Flächenkreise + 1 gestrichelten Ring, keinen Verlauf.
- Spiel-Logik und Werte (Lichtradius, Tempo, „nur im Licht“-Regel) sind Sache des Menschen/Spieltests; kein Balancing-Test.

## Messbare Abnahme
- Im Screenshot `Karawanenrast` bei 1280x800 und 844x390: Läufer im Kreis voll, außerhalb nur Funken (Zoom-Ausschnitt), Ring sichtbar, Weg und Türme nicht abgedunkelt.
- Lichtkreis-Fläche deckt die Kachelreihe nicht ab: höchstens α 0,12 je Stufe.
- Läufer auf dem Nachtweg erkennbar an Kontur und Augen (Zoom).
- `npm test` grün, Konsole ohne Fehler; Entwurf und Spiel stimmen bei 1280x800 und 844x390 überein (Screenshot-Vergleich im PR).
