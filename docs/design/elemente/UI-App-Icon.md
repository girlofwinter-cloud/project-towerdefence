# UI-App-Icon (Logo): Tab-, apple-touch- und Manifest-Icon "Das Lindenreich"
Fläche: https://claude.ai/artifact/NZQoWdrgLtQAhirkjjDJpU . Backlog: neu. Stand: main@9b5205a. Variante: A "Wächterlinde" (Mensch, 13.12.). Eingebaut.

## Maße
| Ziel | Quelle | Größe |
|---|---|---|
| assets/icons/icon-512.png (any maskable) | docs/design/export/logo/logo-<v>.svg | 512, randfüllend |
| assets/icons/icon-192.png | docs/design/export/logo/logo-<v>.svg | 192 |
| assets/icons/icon-180.png (apple-touch) | docs/design/export/logo/logo-<v>.svg | 180, ohne Transparenz, ohne eigene Rundung |
| assets/icons/favicon.svg (neu) | docs/design/export/logo/logo-<v>-klein.svg | viewBox 64, Rundung rx 13 |
| assets/icons/icon-32.png (neu, Rückfall) | docs/design/export/logo/logo-<v>-klein.svg | 32 |
<v> = a-waechterlinde, b-laternenlinde, c-blattwappen. Motiv liegt im Kreis r = 0,4 x Kantenlänge.

## Tokens
Kontur `ink` (#2b1a10); Turm Stein nach `stone-a..c`, Holz `wood-fig-a/b`; Gold `gold`; Laub A/C `prop.laubbaum` (#3a8c3c, #52a849). Die SVGs sind fertig, keine Token im Spielcode nötig.

## Formen/SVG
Eigenständige SVG-Dateien (nicht für src/svg-figure.js: enthalten clipPath, g, transform). Nur als Quelle für PNG und als favicon.svg. Generator: gen.mjs. Herkunft: Turm = neu (Galerie nach Tuerme-Pfeil, Spitzdach nach Lindentor Wiese), Linde = neu (Büschelaufbau nach Lindenmutter, Wiese V1).

## Zustände
entfällt: statisches Bild. Tab hell und dunkel auf der Fläche gezeigt.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| assets/icons/ | drei PNG ersetzen, favicon.svg und icon-32.png neu |
| index.html (Zeile 9) | `<link rel="icon" type="image/svg+xml" href="assets/icons/favicon.svg">` und `<link rel="icon" sizes="32x32" href="assets/icons/icon-32.png">` statt icon-192 |
| manifest.webmanifest | unverändert (Pfade bleiben); background_color/theme_color bleiben #1d3a1f |

## Tests
Bestehende Tests zum Icon nicht geprüft; vor dem Einbau `grep -rn "icons/icon" tests`. Neue Tests: entfällt (reine Bilddateien).

## Messbare Abnahme
- icon-512/192/180.png haben genau diese Kantenlänge, keine transparenten Pixel.
- Kreismaske r = 204,8 um (256,256) schneidet bei icon-512 weder Turm, Fahne noch Krone/Blatt an (Sichtvergleich).
- Tab zeigt bei 16 px die Kleinform; Konsole ohne 404.
- `npm test` grün.
