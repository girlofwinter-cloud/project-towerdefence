# Karte mondspiegel (Orakel, Quellenvolk)
Nur Optik; Weg, Hindernis-Kacheln, Mechanik, Zustaende wie export/mondspiegel/r2. Muster: drei-tore-r4.
Dateien: mondspiegel-scene.svg, mondspiegel-motion.json, mondspiegel-positions.json (Feld leben), figures/, quelle/.
Akteure: 86, davon 29 mit hide (ziehen sich waehrend der Welle zurueck, 1,2 s Ueberblenden; pose(a,t,welle)).
Format und Zeichnen wie drei-tore (figureSet; sx = s*sx, sy = s*sy, rot in Radiant). pose(): quelle/volk/gemein.mjs (identisch zu drei-tore-r4/quelle/leben.mjs).
Dateien im Spiel: src/scenes/mondspiegel-scene.js, src/painted-mondspiegel.js. Tests: Figuren ohne Verlust, pose() endlich.
Abnahme: vorschau-1280/844.png, gegner-probe.png (volles Feld).
