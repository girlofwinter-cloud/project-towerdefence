# UI-App-Icon (Logo): Tab-, apple-touch- und Manifest-Icon "Alva's Light"
Fläche: https://claude.ai/artifact/3PAXtwmKfzjrUxtQ4nhtzY . Backlog: neu. Stand: main@b7e527f. Ersetzt "weißer Turm auf Rot" (Tab) und "Lindenblatt-Wappen" (Handy). Wartet auf Abnahme.
Motiv: Wachturm mit Zinnenkrone, darauf Alvas Messing-Laterne (Bügel, breites Hutdach), Lichtkegel vor Nachtblau, zwei Augenpaare im Dunkeln, Weg zur Tür.

## Maße
| Ziel | Quelle | Größe |
|---|---|---|
| assets/icons/icon-512.png (any maskable) | logo-laterne.svg | 512, randfüllend |
| assets/icons/icon-192.png | logo-laterne.svg | 192 |
| assets/icons/icon-180.png (apple-touch) | logo-laterne.svg | 180, deckend, ohne eigene Rundung |
| assets/icons/favicon.svg | logo-laterne-klein.svg | viewBox 32, rx 7 |
| assets/icons/icon-32.png | logo-laterne-klein.svg | 32 |
Turm und Laterne liegen im Kreis r = 204,8 um (256,256); Boden, Weg, Sterne, Strahlen dürfen beschnitten werden.
Kleinform: 32er-Raster, gerade Koordinaten = ganze Pixel bei 16 px.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 |
| Glanzlinien, Sterne | `cream` | #fff3d2 |
| Kerzenlicht, Fenster | `gold-btn-a` | #ffd45a |
| Holz Konsolen | `wood-fig-b` angelehnt | #7a4520 |
- neu (nur in den Bilddateien, nicht im Spielcode nötig): `icon-night` = #1c2250 (Grund Kleinform, Vorschlag theme_color), Messing #ffe6a6/#e0a857/#b0713f/#74432f (angelehnt an assets/sprecher/alva-laterne.svg)

## Formen/SVG
Fertige Quellen (nach docs/design/export/logo/ kopieren): 
- /private/tmp/claude-501/s/881367364380/scratchpad/icon/out/logo-laterne.svg
- /private/tmp/claude-501/s/881367364380/scratchpad/icon/out/logo-laterne-klein.svg
- Generator: /private/tmp/claude-501/s/881367364380/scratchpad/icon/out/gen.mjs
Fertig gerendert (Chromium, 1:1 nach assets/icons/ kopierbar): icon-512.png, icon-192.png, icon-180.png, icon-32.png im selben out/-Ordner.
Nicht für src/svg-figure.js (nur Bildquelle).

## Zustände
entfällt: statisches Bild. Tab hell und dunkel auf der Fläche.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| assets/icons/ | favicon.svg, icon-32/180/192/512.png ersetzen |
| index.html | Icon-Links unverändert (gleiche Dateinamen) |
| manifest.webmanifest | Pfade unverändert; optional background_color/theme_color #1c2250 (auch meta theme-color) |
Umbenennung (eigener Eintrag, nicht Teil des Icons): index.html Zeilen 6, 16, 219, 294; manifest name "Alva's Light", short_name "Alva's Light"; weitere Fundstellen per grep "Lindenreich" in src/ (Insel-Name bleibt "Das Lindenreich").

## Tests
- Icon allein: kein bestehender Test prüft die Bilddateien.
- Umbenennung bricht tests/e2e/smoke.test.mjs:34, vollbild.test.mjs:76-78, handy.test.mjs:214 (erwarten "Das Lindenreich"); absichtliche Textänderung, Mensch entscheidet laut Regel 2.

## Messbare Abnahme
- icon-512/192/180/32.png haben genau diese Kantenlänge; 512/192/180 ohne transparente Pixel.
- Kreismaske r = 204,8 um (256,256) schneidet bei 512 weder Laternenbügel, Dach noch Zinnen an.
- Tab zeigt die Kleinform (Laterne gelb, Zinnen, Tür), Konsole ohne 404.
- `npm test` grün.
