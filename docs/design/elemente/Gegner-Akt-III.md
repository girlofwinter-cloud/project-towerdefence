# Gegner-Akt-III: neun Figuren für "Die Prüfung der Götter" (B-396, ersetzt die Schattengefolge-Figuren aus B-385)
Fläche: https://claude.ai/artifact/XhdcuGgxLajYRR9fKsjGar. Brief: docs/design/briefs/akt-3-pruefung.md. Stand: agent/karawanenrast-ohne-laternen@9ffb4b1. Status: Entwurf, noch nicht freigegeben. Export-Ziel: docs/design/export/gegner-akt3-pruefung/.

## Maße
Entwurfs-px (Kachel 57, k = TILE/57 wie alle Gegner, ohne bossScale). Fußpunkt = (w/2, h) der logischen Box (`data-w`/`data-h`), liegt FIGURE_STYLE.enemyFoot unter der Wegmitte. Die viewBox hat 16 px Rand links/rechts, 24 oben, 4 unten (nur Anzeige; parseFigure ignoriert sie, die Koordinaten beginnen bei 0,0 der Box).
| Figur | SVG | w x h | Radius (Vorschlag) | Zustände / Zusatzbilder |
|---|---|---|---|---|
| Hoplit (statt grunt) | hoplit.svg | 56x61 | 11 | - |
| Satyr | satyr.svg | 60x69 | 11 | - |
| Zentaur (statt runner) | zentaur.svg | 76x64 | 9 | - |
| Golem (statt tank) | golem.svg | 92x89 | 14 | - |
| Minotaurus | minotaurus.svg | 84x80 | 13 | minotaurusSturm.svg 108x80 |
| Zyklop | zyklop.svg | 106x112 | 16 | - |
| Hydra | hydra.svg | 108x95 | 15 | hydraHeilt.svg |
| Harpyie | harpyie.svg | 110x78 | 10 | harpyieHoch.svg, harpyieSchatten.svg (Boden, eigene Ebene) |
| Medusa | medusa.svg | 76x84 | 11 | medusaWirkt.svg; versteinert.svg 84x116 am Turm |
Blickrichtung rechts (Satyr, Zentaur, Sturm), Spiegeln wie gehabt (facingFlip). Aus Sicht der Figur: Hoplit hält den Speer links, den Schild rechts; Zyklop die Keule links.
Gemessen bei 844x390 (Karawanenrast): 1 Welt-px = 0,696 CSS-px, also 1 Entwurfs-px = 0,49 CSS-px (Hoplit etwa 27x30, Zyklop 52x55).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10, 2,5 bis 3,8 px |
| Bodenschatten | figure-shadow | rgba(20,30,40,.4 bis .45) |
| Gold/Rune | gold-btn-a (nah) | #f2c14e / #ffc93c |
Körperfarben stehen nur in den SVGs; neu: keine Tokens nötig (wie vorhandene Gegner in figures.js).

## Formen/SVG
Inhalt der SVG-Dateien (ohne svg-Hülle) als `ENEMY_SVG`-Eintrag bzw. Zusatzbild in `BAT_FRAMES`-Art übernehmen. Nur path/circle/ellipse, keine Verläufe, kein transform. Geprüft mit parseFigure: keine Verluste, kein NaN. Generator: designer-gegner/quelle/gen.mjs.
Werte: gegner-akt3-motion.json (gang, harpyie, sturm, heilen, versteinern, box, radius).

## Zustände
- normal: Gang (bob/sway je Figur, motion `gang`); Hydra atmet statt zu gehen.
- eingefroren: ICE_SHELL-Überzug wie alle Typen. Achtung: enemyFigure nutzt für `grunt` den Goblin-Eisentwurf ICED; der Hoplit braucht den Überzug.
- beschädigt: vorhandener Lebensbalken über der Box (Hörner/Kamm ragen bis 13 bzw. 19 px darüber: boxOf nutzen, nicht h).
- Minotaurus Sturm (ab erstem Treffer): Bildwechsel, Anlauf 0,25 s, bob 3 px / 0,3 s.
- Hydra heilt: hydraHeilt.svg, Puls 1 auf 1,06 in 0,9 s.
- Harpyie: Flügelbilder alle 0,15 s wechseln, Flughöhe 24 px, Schweben 4 px / 1,6 Hz; Schatten bleibt am Boden. Im Fangnetz am Boden wie Fledermaus.
- Medusa wirkt: medusaWirkt.svg 0,7 s. Turm: Filter grayscale(1) brightness(.92) contrast(.85), darüber versteinert.svg, Anker Turmfuß = SVG-Punkt (42,110), Einblenden 0,15 s. Auge auf Stein = Zeichen nicht nur über Farbe.
- Frost auf Golem/Zyklop/übrige: unverändert. reduced motion: Bilder stehen, Zustände wechseln ohne Übergang.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/figures.js` | neue Figuren und Zusatzbilder; Eis-Sonderfall grunt beachten |
| `src/render-enemies.js` | Harpyie-Schatten/Flügel, Sturm, Heilen (Bildwahl in variantOf) |
| `src/render.js` / render-fx.js | versteinerter Turm |
| `src/config.js` | ENEMY_STYLE-Werte; Akt-III-Karten bekommen ein Darstellungs-Feld: grunt->hoplit, runner->centaur, tank->golem (ENEMY_TYPES-Werte unverändert) |
Spiel-Logik (Sturm, Heilung, Fliegen, Versteinern, Werte, neue Typen): eigener Eintrag, entscheidet der Mensch.

## Tests
- tests/render.test.js: jede neue Figur liefert enemyFigure mit nichtleeren Elementen (auch eingefroren); Akt-III-Karte zeichnet grunt als hoplit, andere Karten weiter als Goblin.
- Bestehende Optik-Zähltests unverändert erwartet.

## Messbare Abnahme
- 844x390, Welle mit allen neun: Boxbreite je Figur >= 25 CSS-px, keine zwei Figuren mit gleichem Umriss (Silhouettenvergleich im PR).
- Außerhalb Akt III keine Änderung am Bild.
- `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.
