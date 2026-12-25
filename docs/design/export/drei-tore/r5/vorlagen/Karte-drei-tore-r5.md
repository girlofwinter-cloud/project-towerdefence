# Drei Tore, Runde 5: Leben aus dem Gelände (Index: drei-tore/r5)
Nur Optik. Weg, Hindernisse, Mechanik, Köpfe und Effekt-Figuren unverändert (141 freie Plätze).
Dateien (Ordner export/drei-tore/r5): drei-tore-scene.svg, drei-tore-positions.json (Feld leben), drei-tore-motion.json, figures/.
Einbau: src/scenes/drei-tore-scene.js neu erzeugen (SCENE, FIGURES, POSITIONS). Die eckigen Runen aus dem aktuellen src sind in die neue Szene eingemischt; beim Einbau nur ansehen.
src/painted-drei-tore.js: keine Änderung. Rahmen-px, Feld ab 50,50, Kachel 40.
| Teil | Ort (Rahmen-px) | Herkunft |
|---|---|---|
| Quellfels mit Nische, Steinrinne (Breite 10), Waschtrog, 2 Trittplatten | (-14,362) bis Bildunterkante, x -20..14 | neu (kit.quellfels, rinne, trog) |
| Quaderhaus auf Steinterrasse | (-47,450), (918,418), Töpferhaus (278,513) auf Kacheln 5..6/10..11, breit (-296,468), (1196,468) | neu (kit.steinhaus, podest) |
| Opfermarkt-Terrasse: Stand, Ofen, Krüge | x 862..974, y 515..605 | stand/ofen aus Quellenvolk |
| Sitzmatten auf den Seitenrängen, 4 je Seite | x -112..-96 und 996..1014 | Matte neu |
| Plattengang mit zwei Pilgerzügen | y 646 | neu (kit.gang) |
Entfallen: Bach links, Rinne rechts, beide Becken, Stege, Seerosen, Fisch, alle Wiesenflecken, ein Teil der verstreuten Figuren.
Zustände wie bisher (Rückzug während der Welle über hide).
Tests: npm test. Abnahme: vorschau-1280/844.png, vergleich.png, turm-probe.png, gegner-probe.png.
