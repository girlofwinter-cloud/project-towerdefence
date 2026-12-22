# Start-Weltkarten-Rahmen: Rahmen der "Karte der Welten" ohne Verzerrung
Fläche: https://claude.ai/artifact/79yuoHi9LTLH85W68RuJLd (Board Rahmen). Backlog: neu (Fix). Stand: main@e9f9b76. Index: Start-Weltebenen (2l-2), Teil vorhanden.

## Ursache
`src/worlds.css` Z. 36-41: `border-image: var(--atlas-frame-art) 31 stretch` auf `rahmen-akt3.svg` / `rahmen-insel.svg` (260 x 200). Schnitt 31 teilt die Eckstücke (Medaillon bis 42), die 198 bzw. 138 px Mitte wird auf Fensterbreite gezogen (2560: Faktor 12,6).

## Maße
- Neue 9-Teile-Grafik 152 x 152: Ecke 56, Kachel 40. Bandstärke T = 22 (akt3), 26 (insel) Einheiten.
- Sichtbare Bandstärke = `--atlas-frame` (16 / 20 / 26 px wie bisher), Layout unverändert.
- Medaillon akt3 bei Rahmen 20: Durchmesser 36 px, ragt 18 px über das Band in die Karte.
- Kompakt (Handy): 4 px `#e7d2a0` plus 1,5 px `ink` innen, wie `style.css` Z. 1672 (Insel), keine Grafik.

## Tokens
entfällt: Farben stehen in den vorhandenen Kacheln.

## Formen/SVG
`atlas-rahmen-akt3.svg`, `atlas-rahmen-insel.svg` liegen in `assets/welten/weltebenen/figures/`. Aus den vorhandenen ecke/kante-h/kante-v-Kacheln zusammengesetzt. Name bewusst nicht `rahmen-insel*` (tests/insel-optik.test.js liest diese Dateien).
```css
#worlds-view { --atlas-frame-art: url('../assets/welten/weltebenen/figures/atlas-rahmen-insel.svg'); --atlas-frame-unit: 26; }
#worlds-view[data-discovered="true"] { --atlas-frame-art: url('../assets/welten/weltebenen/figures/atlas-rahmen-akt3.svg'); --atlas-frame-unit: 22; }
.worlds-frame::after { border: var(--atlas-frame) solid transparent; border-image-source: var(--atlas-frame-art); border-image-slice: 56;
  border-image-width: calc(var(--atlas-frame) * 56 / var(--atlas-frame-unit)); border-image-repeat: round; }
#worlds-view[data-compact="true"] .worlds-frame::after { border: var(--atlas-frame) solid #e7d2a0; border-image: none; box-shadow: inset 0 0 0 1.5px var(--ink); }
```

## Zustände
unentdeckt (insel, Schriftrolle), entdeckt (akt3, Medaillons), Nacht (unverändert), Handy.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/worlds.css` | Block oben ersetzt Z. 6, 21, 33-41 (Rahmenregeln) |
| `assets/welten/weltebenen/figures/` | zwei neue SVGs |

## Tests
Bestehende unverändert. Neu optional e2e: `border-image-slice` = 56.

## Messbare Abnahme
- Screenshot 1280x800, 1920x1080, 2560x1200: vier runde Eck-Medaillons (Breite = Höhe), blaue Punkte rund, Abstand gleichmäßig.
- 844x390: heller 4-px-Rand ohne Grafikreste.
