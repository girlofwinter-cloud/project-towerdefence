# Karte echo (Orakel, Quellenvolk)
Nur Optik; Weg, Hindernis-Kacheln, Mechanik, Zustaende wie export/echo/r2. Muster: drei-tore-r4.
Dateien: echo-scene.svg, echo-motion.json, echo-positions.json (Feld leben), figures/, quelle/.
Akteure: 63, davon 20 mit hide (ziehen sich waehrend der Welle zurueck, 1,2 s Ueberblenden; pose(a,t,welle)).
Format und Zeichnen wie drei-tore (figureSet; sx = s*sx, sy = s*sy, rot in Radiant). pose(): quelle/volk/gemein.mjs (identisch zu drei-tore-r4/quelle/leben.mjs).
Dateien im Spiel: src/scenes/echo-scene.js, src/painted-echo.js. Tests: Figuren ohne Verlust, pose() endlich.
Abnahme: vorschau-1280/844.png, gegner-probe.png (volles Feld).
