# HUD-Pfadwahl (B-362): Pfadknöpfe A/B im Turm-Ring auf Stufe 2
Fläche: https://claude.ai/artifact/PgC5G8DRN2dd6ZYHPG9hqt (Boards Main, Quer, Leiste, Symbole). Backlog: B-362. Stand: agent/stufe3-pfadwahl@e14505a. Index-ID: neu (baut auf Ring `C4`, `#upgrade`, `#upgrade-b`).

## Maße
- Desktop (1280x800, Kachel 40): Knöpfe `size-ring-btn` 60 px, Kreisradius 68 px (`ring-radius`), A bei -125°, B bei -55° (heute schon so), Ziel 0°, Verkaufen 180°, Schließen 90°.
- Pro Pfadknopf: Symbol 38 px (viewBox 40, Datei je Pfad `svg/symbol-<turm>-<a|b>.svg`), Pfadchip 22 px Durchmesser links oben außen (-6/-6) mit Buchstabe A/B, Preis OBEN über dem Knopf (top -20 px, 14 px, `cap`), nicht mehr darunter (kollidiert dort mit dem Turm).
- Plakette `.ring-info` 240 px breit (Desktop), Kopf "<Turm> · Stufe 2" 19 px, darunter je Pfad eine Zeile: Chip 22 px, Kurzname 17 px (display), Wirkungszeile 13 px (`branches.b.short`/`master.short` ohne Namenspräfix). Hover/Fokus auf Knopf: Zeile bekommt `outline 3px #ffe266` und Hintergrund `rgba(255,226,102,.16)`, Knopf bekommt `shadow-ring-focus`.
- Handy quer 844x390: Ring bleibt Ring (Knöpfe 48 px, Radius 62, Symbol 30 px, Chip 18 px). Plakette rechts 164 px breit (statt 130), ohne Turmnamen und ohne Wertezeile solange `branching`; Zeilen Name 14 px, Wirkung 12 px, bis 2 Zeilen. Plakette darf bis `calc(var(--vh) - 112px - 100px)` hoch werden (heute 164 px Abzug), Unterkante muss über dem Wellenknopf liegen.
- Handy hoch (<760 px, Leiste unten): Kopfzeile Turmname + Werte + Schließen 44; darunter zwei gleich breite Pfadkarten (flex 1, Höhe 84 px, Radius 16): Symbol 36 + Chip 20, Name 15 px, Wirkung 12 px (2 Zeilen), Preis 13 px; darunter Zeile "Ziel" und "Verkaufen" je Höhe 52. Der heutige Knopfstil mit abgeschnittenem Namen (`.cap-name`, ellipsis) entfällt für `branching`.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Knopf A | `gold-btn-a` → `gold-btn-b` | #ffd45a → #e08a1c |
| Knopf B | wie A (Gold), Unterscheidung über Chip und Symbol | |
| Chip A | `gold` | #f2c14e |
| Chip B | neu: `branch-arrow` #8bd22f, `branch-cannon` #ff6a4a, `branch-frost` #4fb6ff, `branch-sniper` #38d5d0, `branch-lightning` #ff5fd0 | Pfadfarbe B je Turm (gleiche Farbe am Fußring des Turms) |
| Plakette | `wood-a` → `wood-b` | #a4672f → #7a4520 |
| Text Zeile | neu: `ring-line` #f0dcb0 | 13/12 px auf Plakette, Kontrast 5,6:1 |
| Hover | `shadow-ring-focus` | 0 0 0 4px #ffe266 |
- neu: `branch-<turm>` (5 Farben) und `ring-line`, Zweck siehe oben.

## Formen/SVG
10 Symbole: `docs/design/export/pfad-b362/svg/symbol-*.svg` (nach Übernahme; Quelle im Scratchpad `s3/svg/`), Raster 40, Linie ink 6,5 + cream 3 (Muster `RING_SVG`), Flächen ink 2,5. Keine Pfadlisten hier kopiert. In `main.js` ersetzt `RING_SVG.upgrade` in `#upgrade`/`#upgrade-b` durch `PATH_SVG[typ][a|b]`.

## Zustände
- normal; Hover/Fokus (Knopf + Plakettenzeile leuchten); zu teuer: beide Knöpfe `grayscale(.85) brightness(.85)`, Preis `#ff9e8f` durchgestrichen, Plakette bleibt voll lesbar; Tastatur: Tab-Reihenfolge A, B, Ziel, Verkaufen, Schließen; Handy: Tippen löst direkt aus (Wahl endgültig) - OFFENE FRAGE an den Menschen: zweiter Tipp als Bestätigung (Eingabe-Logik, nicht vom designer entschieden).
- Info nie nur über Farbe: Chip trägt Buchstabe, Symbol ist je Pfad verschieden. reduced motion: Knopf-Animation `ring-in` aus (besteht).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `index.html` | `#upgrade-b` bleibt; Plakette: zwei Zeilen-Container `#ti-paths` in `.ring-info` |
| `style.css` | `.rbtn .chip`, `.rbtn .cap` für `branching` oben, `.ring-info .path-row(.hl)`, Handy-Leiste Pfadkarten |
| `src/main.js` | Symbole/Chip in `#upgrade`/`#upgrade-b`, Plakettenzeilen, Hover-Kopplung Knopf-Zeile |
| `src/config.js` | nur Farben `branch-*` (MASTER_FX/Theme), keine Spielzahlen |
IDs bleiben: `upgrade`, `upgrade-b`, `target-mode`, `sell`, `ti-close`, `tower-info`, Klasse `branching`.

## Tests
- Bestehend: e2e zu Turm-Ring (Upgrade-Klick) unverändert grün. Neu (e2e): auf Stufe 2 beide Knöpfe sichtbar, Klick `#upgrade-b` setzt Pfad B; Plakette enthält beide Kurznamen.
- Neu (`tests/screens`/`render`, Optik): Chip-Buchstabe und Pfadfarbe je Turmtyp vorhanden.

## Messbare Abnahme
- 1280x800: `#upgrade` und `#upgrade-b` je 60x60 px, Mittelpunkte 78 ± 2 px auseinander; kein Preis überlappt den Turm (Rechteck gegen Kachel der Turmmitte).
- 844x390: Knöpfe 48 px, Plakette ≤ 164 px breit, vollständig sichtbar, Unterkante über Wellenknopf.
- 390x844: Pfadkarten je ≥ 44 px hoch, Text ohne Abschneiden (kein ellipsis).
- Screenshot `#game` bei 1280x800, 844x390, 390x844 neben den Boards Main, Quer, Leiste.
