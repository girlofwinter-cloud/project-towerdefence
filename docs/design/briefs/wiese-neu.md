# Brief: Wiese neu malen mit Theme (erste Karte)
Stand: 2026-12-11 · Status: vorschlag

## Kern
Die Wiese (`meadow`) wird komplett neu gemalt, Qualität wie Küstenwache, Pirateninseln und Zangenangriff-Erntefest. · Stimmung: frisch, freundlich, einladend · Warum: Sie ist die allererste Karte, die ein Spieler sieht (Startkarte, Kapitel 1 "Aufbruch"), und damit der erste Eindruck vom ganzen Spiel. Bisher ist sie nur Weg mit Fluss, ohne Welt und Geschichte.

## Richtung
Stimmungsbild: die heutige Wiese, nur besser (`docs/design/karten-referenz/wiese.jpg`: Fluss, See, Brücken, frisches Grün) · Tageszeit/Licht: heller Frühlingsmorgen, klares Licht, leichter Tau; kein Flächenlicht · Mut: mutig (GESCHMACK §2/§6), große Elemente und neue Hindernisse im Feld erlaubt, Richtwert ca. 150 Bauplätze · Weg: unverändert (`meadow` in `src/config.js`, Wegpunkte, Fluss, See, Brücken) · Farben: frei, Ausgang Frühlingsgrün der heutigen Wiese · Versionen: 1 (V1 nach Brief, schon mutig und kreativ)

## Theme/Story (Pflicht)
Der designer erfindet die Geschichte selbst. Pflicht: eine Welt mit vorstellbarer Geschichte, passend zu Kapitel 1 "Aufbruch" und zum Frühlingsmorgen, nicht nur Weg mit Anfang und Ende. Er darf erzählende Elemente frei dazudesignen (Figuren, Bauten, Tiere, Spuren). Maßstab: GESCHMACK §10.

## Spieler-Erlebnis
- Ein Neuling versteht auf den ersten Blick: woher die Monster kommen (Eingang), was er schützt (Ziel am Wegende), wo er bauen kann.
- Spielablauf wie bisher; neu ist die erzählte Welt.

## Umfang
- Dazu: neues Normal-Aussehen als SVG-Szene mit Bewegung (wie Küstenwache/Erntefest), Außenrand für breite Fenster im Entwurf, neue Hindernisse im Feld (Lage und Anzahl in der Bauvorlage).
- Nicht dazu: Albtraum-Gegenstück (eigener Auftrag nach dem Einbau), neue Türme oder Gegner, Wegänderung, Verlegen von Fluss/See/Brücken.
- Bleibt: Spielfeld 20x14, freies Raster, Handy quer mit ganzer Karte, keine Vignette, Optik "Gemalt und warm", Szene als SVG vom designer.

## Details
- Erster Blick: Eingang und Ziel deutlich, Weg sehr gut lesbar, freie Baufläche ruhig. Dekor dicht am Rand und im Außenrand, im Feld dosiert.
- Weg-Kontrast, Lesbarkeit der Bauplätze und Gegner auf Desktop und Handy haben Vorrang vor Dekor.
- Neue Hindernisse ändern die Logik: developer setzt sie, Sims nur Leitplanke, Welle 20 ohne Lebensverlust muss mit optimalem Spiel gehen; Wiese bleibt die leichte Einstiegskarte. Mensch entscheidet nach Spieltest.
- Vorhandene Effekte wiederverwenden (Wasserglanz, Pollen, Bewegungsschicht), Neues begründen.

## Erfolg
- Neuling sieht sofort Weg, Eingang und Ziel; Qualität hält mit Küstenwache und Erntefest mit.
- Vor PR selbst geprüft bei 1280, 1920, 2560 und 844 Breite, keine Nachbesserungsrunden.
- Kleinste Version: Normal-Szene mit unveränderter Logik.

## Offene Fragen
- Story (designer entscheidet).
- Albtraum: eigener Auftrag später.

## Nächster Schritt
`/design` mit diesem Brief, eine fertige Variante in Claude Design; danach Logik-Freigabe der Hindernisse durch den Menschen, dann Einbau.
