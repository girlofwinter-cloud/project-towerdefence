# Design-Werkzeugkasten

## SVG als PNG speichern

Im Projektordner mit vorhandenem Playwright und Chromium ausführen. Nur vertraute,
eigenständige SVGs verwenden. Chromium lädt die Szene direkt in eine HTML-Seite.

Die vollständige Eiswelt mit den in der SVG angegebenen Maßen exportieren (1580 × 680 Pixel).

```sh
node tools/design-kit/snap.mjs docs/design/export/eiswelt/eiswelt-scene.svg /tmp/eiswelt.png
```

Für einen Ausschnitt nach dem Zielpfad x, y, Breite und Höhe in SVG-Koordinaten
angeben. Der optionale Faktor (Standard 1) skaliert beide Pixelmaße.
Dieses Beispiel ergibt 800 × 400 Pixel.

```sh
node tools/design-kit/snap.mjs docs/design/export/eiswelt/eiswelt-scene.svg /tmp/hafen.png -20 0 400 200 2
```
