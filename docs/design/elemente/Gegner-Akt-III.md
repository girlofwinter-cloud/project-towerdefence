# Gegner-Akt-III: vierzehn Figuren, davon zwei Endbosse, für "Die Prüfung der Götter" (B-396, ersetzt die Schattengefolge-Figuren aus B-385)
Fläche: https://claude.ai/artifact/XhdcuGgxLajYRR9fKsjGar. Brief: docs/design/briefs/akt-3-pruefung.md. Stand: agent/karawanenrast-ohne-laternen@9ffb4b1. Status: Entwurf, noch nicht freigegeben. Export-Ziel: docs/design/export/gegner-akt3-pruefung/.

## Maße
Entwurfs-px (Kachel 57, k = TILE/57 wie alle Gegner, ohne bossScale). Fußpunkt = (w/2, h) der logischen Box (`data-w`/`data-h`), liegt FIGURE_STYLE.enemyFoot unter der Wegmitte. Die viewBox hat 16 px Rand links/rechts, 24 oben, 4 unten (nur Anzeige; parseFigure ignoriert sie, die Koordinaten beginnen bei 0,0 der Box).
| Figur | SVG | Box (w x h) | Radius (Vorschlag) | Zustände / Zusatzbilder |
|---|---|---|---|---|
| Zyklop (Endboss) | zyklop.svg | 138x146 | 20 | zyklopStaub.svg (gleiche Box) |
| Medusa (Endboss) | medusa.svg | 110x122 | 19 | medusaWirkt.svg, strahl.svg 100x20, versteinert.svg am Turm |
| Hoplit (statt grunt) | hoplit.svg | 56x61 | 11 | - |
| Satyr | satyr.svg | 60x69 | 11 | - |
| Zentaur (statt runner) | zentaur.svg | 76x64 | 9 | - |
| Golem (statt tank) | golem.svg | 92x89 | 14 | - |
| Minotaurus | minotaurus.svg | 84x80 | 13 | minotaurusSturm.svg |
| Hydra | hydra.svg | 108x95 | 15 | hydraHeilt.svg |
| Harpyie | harpyie.svg | 110x78 | 10 | harpyieHoch.svg, harpyieSchatten.svg |
| Amazone (statt shielded) | amazone.svg | 60x69 | 13 | Schutz gebrochen: Figur unverändert, vorhandener Schutzbruch-Effekt |
| Heilpriesterin (statt healer) | heilpriesterin.svg | 58x65 | 11 | vorhandene Heil-Aura |
| Orakel-Priester (statt mage) | orakelpriester.svg | 58x69 | 11 | vorhandene Schutzblase auf Gegnern |
| Zerberus (normal) | zerberus3.svg | 87x74 | 14 | zerberus2/1.svg, zerberusPuff.svg |
| Talos (normal) | talos.svg | 82x99 | 15 | talosFerse.svg, talosBruch.svg |
Genaue Boxen: gegner-akt3-motion.json `box`. Endbosse: KEIN zusätzliches bossScale, die SVG sind Endmaße (Zyklop sichtbar ca. 137 Entwurfs-px = 2,4 Kacheln breit, mit Rissen; Medusa mit Steinen 139 = 2,4). Zum Vergleich Oger-König 125x135. Endbosse brauchen `boss: true` (Boss-Leiste).
Blickrichtung rechts (Satyr, Zentaur, Sturm), Spiegeln wie gehabt (facingFlip). Aus Sicht der Figur: Hoplit hält den Speer links, den Schild rechts; Zyklop die Keule links.
Gemessen bei 844x390 (Karawanenrast): 1 Welt-px = 0,696 CSS-px, also 1 Entwurfs-px = 0,49 CSS-px (Satyr etwa 30x34, Zyklop 67x74, Medusa 68x70).

Akt III übernimmt Panzerkäfer, Fledermaus, Glutling und Irrlicht unverändert. Keine Goblins, keine Skelette.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10, 2,5 bis 3,8 px |
| Bodenschatten | figure-shadow | rgba(20,30,40,.4 bis .45) |
| Gold/Rune | gold-btn-a (nah) | #f2c14e / #ffc93c |
Körperfarben stehen nur in den SVGs; neu: keine Tokens nötig (wie vorhandene Gegner in figures.js).

## Formen/SVG
Inhalt der SVG-Dateien (ohne svg-Hülle) als `ENEMY_SVG`-Eintrag bzw. Zusatzbild in `BAT_FRAMES`-Art übernehmen. Nur path/circle/ellipse, keine Verläufe, kein transform. Bewegte Teile als `<g data-part>`: Zyklop risse, augeglut; Medusa aura, steine, schlange1..7, zunge1..7; Zerberus kopfL/M/R, schwanz, tempo, pfotenglut; Talos beinL/R, stopfen, busch, augen, armL/R, herz, lichtstrom, schopf. Geprüft mit parseFigure: keine Verluste, kein NaN. Generator: designer-gegner/quelle/gen.mjs.
Werte: gegner-akt3-motion.json (gang, harpyie, sturm, heilen, versteinern, endbosse, zerberus, talos, box, radius).

## Zustände
- normal: Gang (bob/sway je Figur, motion `gang`); Hydra atmet statt zu gehen.
- eingefroren: ICE_SHELL-Überzug wie alle Typen. Achtung: enemyFigure nutzt für `grunt` den Goblin-Eisentwurf ICED; der Hoplit braucht den Überzug.
- beschädigt: vorhandener Lebensbalken über der Box (Hörner/Kamm ragen bis 13 bzw. 19 px darüber: boxOf nutzen, nicht h).
- Minotaurus Sturm (ab erstem Treffer): Bildwechsel, Anlauf 0,25 s, bob 3 px / 0,3 s.
- Hydra heilt: hydraHeilt.svg, Puls 1 auf 1,06 in 0,9 s.
- Harpyie: Flügelbilder alle 0,15 s wechseln, Flughöhe 24 px, Schweben 4 px / 1,6 Hz; Schatten bleibt am Boden. Im Fangnetz am Boden wie Fledermaus.
- Medusa wirkt: medusaWirkt.svg 0,7 s. Turm: Filter grayscale(1) brightness(.92) contrast(.85), darüber versteinert.svg, Anker Turmfuß = SVG-Punkt (42,110), Einblenden 0,15 s. Auge auf Stein = Zeichen nicht nur über Farbe.
- Frost auf Golem/Zyklop/übrige: unverändert. reduced motion: Bilder stehen, Zustände wechseln ohne Übergang.

- Amazone, Schutz gebrochen: wie beim Schildträger (docs/design/elemente/Effekte-Schutzbruch.md, `MASTER_FX.shieldBreak`): Ring, Schild-mit-Riss-Zeichen, Riss-Marke über dem Lebensbalken 3 s. Kein eigenes Bild.
- Heilpriesterin: `drawHealAura` unverändert (healRadius 1,5 Kacheln). Orakel-Priester: `drawWardBubble` unverändert (Radius + 4).

## Endboss-Effekte (nur Optik, billig: flache Formen, kein Verlauf, kein Flächenlicht)
- Zyklop: `risse` unbewegt unter der Figur (wippen nicht), Glut-Deckkraft pulst; `augeglut` pulst um den Augenpunkt; zyklopStaub.svg je Schritt einmal (0,5 s, größer und ausblenden).
- Medusa: jede `schlange<i>` samt `zunge<i>` dreht +-8 Grad um ihre Wurzel, Zungen blinken; `steine` schweben 4 px; Strichmuster von `aura` läuft 16 px/s.
- Blickstrahl: nur beim Versteinern, strahl.svg von der Augenmitte zum Turm strecken (Höhe 20 px), flackert; liegt über Gegnern und Turm.
- Eingefroren/reduced motion: Effekte stehen, Staub aus.
- Zerberus/Talos: Formen aus der ersten Boss-Fassung, mit 0,66 verkleinert (Kontur x0,81), jetzt normale Gegner: normaler Lebensbalken, kein bossScale, kein boss-Merkmal.
- Talos ist ein Riese (Mensch 23.12.): auf dem Spielfeld 1,5-fach gezeichnet (`FIGURE_STYLE.drawScale.talos`), nur Optik; Trefferradius, Werte und Symbole (Gegnerbuch) unverändert.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/figures.js` | neue Figuren und Zusatzbilder; Eis-Sonderfall grunt beachten |
| `src/render-enemies.js` | Harpyie-Schatten/Flügel, Sturm, Heilen (Bildwahl in variantOf) |
| `src/render.js` / render-fx.js | versteinerter Turm |
| `src/config.js` | ENEMY_STYLE-Werte; Akt-III-Karten bekommen ein Darstellungs-Feld: grunt->hoplit, runner->centaur, tank->golem, shielded->amazone, healer->heilpriesterin, mage->orakelpriester (ENEMY_TYPES-Werte unverändert) |
Spiel-Logik (Sturm, Heilung, Fliegen, Versteinern, Werte, neue Typen): eigener Eintrag, entscheidet der Mensch.

## Tests
- tests/render.test.js: jede neue Figur liefert enemyFigure mit nichtleeren Elementen (auch eingefroren); Akt-III-Karte zeichnet grunt als hoplit, andere Karten weiter als Goblin.
- Bestehende Optik-Zähltests unverändert erwartet.

## Messbare Abnahme
- 844x390, Welle mit allen vierzehn: Boxbreite je Figur >= 25 CSS-px, Endbosse >= 60 CSS-px breit und höher als jeder andere Gegner, keine zwei Figuren mit gleichem Umriss (Silhouettenvergleich im PR).
- Außerhalb Akt III keine Änderung am Bild.
- `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.

## Offen (entscheidet der Mensch)
- Laut Koordination entschieden: Medusa in der letzten Welle; bitte vor dem Einbau bestätigen.
- Logik: Medusa als Boss mit Versteinern, Werte beider Bosse, Zerberus- und Talos-Zustände als normale Gegner.
