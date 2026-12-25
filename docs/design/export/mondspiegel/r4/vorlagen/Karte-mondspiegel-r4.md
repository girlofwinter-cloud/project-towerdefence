# Mondspiegel, Runde 4: das Volk ist das Publikum (Index: mondspiegel/r4)
Nur Optik. Weg, Hindernisse (hindernisse.json wie r3, 143 freie Plätze), Mechanik, Figuren der Zuschauer unverändert.
Dateien (Ordner export/mondspiegel/r4): mondspiegel-scene.svg, mondspiegel-positions.json (Feld leben, 50 Akteure, 39 mit hide), mondspiegel-motion.json, figures/.
Einbau: src/scenes/mondspiegel-scene.js neu erzeugen: MONDSPIEGEL_SCENE = scene.svg (Runen aus src bereits eingemischt), MONDSPIEGEL_POSITIONS = positions.json,
MONDSPIEGEL_FIGURES = figures/*.svg (alte n-hirte, n-weberin, n-ziege*, n-tuch-*, n-fackel-*, wasserstrich, wasserfunkel, seerosenring entfallen).
src/painted-mondspiegel.js: keine Änderung (actors.js, marked(), Fade 1,2 s, pose-Arten vorhanden). Lage in Rahmen-px, Feld ab 50,50, Kachel 40.
| Teil | Ort (Rahmen-px) | Herkunft |
|---|---|---|
| Publikum auf den Sitzreihen, Matten 19x8 | je 8 links/rechts auf bogen(5..7) | Quellenvolk (Akteure), Matte neu (kit.matte) |
| Theatersegel zwischen 2 Masten (h 76) mit 3 Laternen | x -66..26 und 874..966, y 432..436 | neu (kit.mast, kit.segeltuch) |
| Ausschank links, Maskenstand rechts auf Terrasse | (-22,588), (924,588) | stand aus Quellenvolk; Terrasse, Masken neu |
| Schauspielerhaus auf Terrasse (nur breit) | (-206,476), (1106,476) | neu (kit.podest, kit.steinhaus) |
| Plattengang mit Laternenzug | y 636 | neu (kit.gang) |
Entfallen: beide Flüsse mit Becken und Stegen, alle Wiesenflecken, Volk an den Statuensockeln, Häuser auf Grün.
Zustände: während einer Welle ziehen sich hide-Akteure zurück (wie bisher). Reduzierte Bewegung: alles steht.
Tests: npm test (Figuren ohne Verlust, pose() endlich). Abnahme: vorschau-1280/844.png, vergleich.png, turm-probe.png.
