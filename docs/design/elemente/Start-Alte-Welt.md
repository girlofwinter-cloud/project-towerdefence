# Start-Alte-Welt (Akt III) · Der sechste Platz
Export `docs/design/export/alte-welt/` (Spiel-Dateien jetzt `assets/welten/alte-welt/`) · Vorschau `vorschau.html` · Fläche https://claude.ai/artifact/VWDCkvH76PQbtCAzLW1bFR · Codex (gpt-6.3-astra) V3 Runde 7, abgenommen 20.12.2026 · Brief `briefs/akt-3.md`
## Maße
- Weltkoordinaten 0 −100 2400 1200. Safe-Zone 400…2000 × 0…1000. Kein Spielraster.
- Gerätezeilen in `insel-motion.json` in der Reihenfolge Breite, Höhe, Rahmen r, Leiste b, Lücke g in CSS-px. Bei 1366×768 wie 1280×800. Hochformat liegt außerhalb des Auftrags.
- Rw = W − 2r, Rh = H − 2r − b − g. s = max(min(Rw/1600, Rh/1000), Rw/2400, Rh/1200). (1200,500) auf (W/2,(H−b−g)/2).
- Anker = lokaler Ursprung (0,0) der Ortsdateien. Positionen und Reihenfolge in `orte` der JSON. Mindestabstand 323,19. Plaketten mittig bei y = 0, Höhe 38, Breiten 188/221/238/148/111/161, bei Breite < 1000 px Höhe 54 und Breite × 1,39. Fahnenfuß 9 links der linken Kante, y = 5. Für Spielknöpfe mindestens 44×44 CSS-px.
## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | ink | #2b1a10, ca. 2–3,5 Einheiten |
| Licht | cream, gold | #fff3d2, #f2c14e |
| Leiste | wood-b | #7a4520 |
| Stein neu | antik-sand, antik-ton | #f6e8cd, #c7ad88 |
| Wasser neu | antik-lagune, antik-tiefe | #59c9bf, #3ba9a6 |
| Einlagen neu | antik-lapis, antik-glanz | #50777a, #fff6a1 |
## Formen/SVG
- Statisch `insel-scene.svg` mit platzierten Ortsgruppen. Für Bewegung stattdessen `insel-grund.svg` plus sechs lokale `orte/<id>.svg` aus der JSON verwenden. SVG-Ursprung bei negativem viewBox-Offset berücksichtigen. Weg und Bergmassiv bereits im Grund enthalten. Malreihenfolge aus `ebenen` lesen. Nur die Reiserichtung folgt `orte`.
- Danach optional `insel-nebel.svg`, Fahnen, Plaketten, Rahmen und Leiste. `insel-anfang.svg` und `insel-entdeckt.svg` zeigen die montierte Karte mit Desktopbeschriftung. Texte als UI zeichnen. Rahmen aus 2l-2 in 22 Einheiten breiten Streifen und 56er Ecken, Handy 4 px ink.
- `baukasten.svg` Gruppen teil-1 bis teil-7. Fußpunkte (169,452), (486,452), (861,452), (1187,452), (230,1055), (586,1055), (1050,1055). Pfeilturm 0,36 × 68×90, Teile 0,97 × Ortsgrundform.
## Zustände
- Anfang zeigt nur den ersten Ort offen, alle anderen mit marker-unerreicht und Wolken. Entdeckt zeigt alle offen, erster Ort mit marker-ziel, übrige mit marker-sammeln. Keine Aussage über errungene Sterne.
- `insel-motion.json` enthält 27 CSS-Animationen. Jede id entspricht data-fx, data-i wählt den Zeitversatz aus delays. ms gibt die Dauer eines Zyklus an. Die Keyframes gelten nur bei prefers-reduced-motion: no-preference. Bei direktem Dateiöffnen verwendet index.html die beim Generieren eingebettete JSON-Kopie. Nach Änderungen mit `node quelle/art.mjs` neu erzeugen (Pfade im Skript zeigen auf den Entwurfsordner, vor dem Lauf anpassen).
## Betroffene Dateien
- Beim Einbau WORLD_ROUTE bzw. WORLDS_ATLAS in src/config.js, src/render-world.js für Bildcache und Bewegungen, src/screens.js und style.css für Ortsknöpfe. Keine Änderung am Spiel in diesem Auftrag.
## Tests
- SVG mit parseFigure und XML-Parser lesen. Kontrollieren, dass die Ortsdateien einmal erscheinen und keine NaN-Werte enthalten.
- Browserprüfung nachholen. Mit Tab und Enter alle drei Ansichten wählen, Systembewegung deaktivieren, 844×390 und Desktop prüfen.
## Messbare Abnahme
- 6 Ortsanker, 5 durchgängige Verbindungen, Abstände ≥230, keine Überschneidung der Plaketten, 7 Bauformen. In allen vier Auflösungen liegt die Karte über der Leiste. Am Anfang ist das Gesicht des Wächters verdeckt, Schale und Schulterabzeichen deuten ihn an (zwei versetzte Wolken, Mensch 20.12.); Karawanenrast und Götterberg bleiben frei. Wolken des Anfangs: dichte Decke wie Runde 3, nicht die kleinen Lindenreich-Bänke (Mensch 20.12.).


## Atlas-Miniatur (21.12., Index neu: `Welt-AlteWelt-Miniatur`)
Dateien `assets/welten/weltebenen/`: `welt2-entdeckt.svg`, `welt2-nebel.svg`, `welt2-nebelrand.svg`, `welt2-motion.json` (alte Fassungen als `*.alt.*`). Alles übrige der Szene (Meer, Lindenreich, Specials, Ids, viewBox 0 -100 2400 1200) unverändert.
- Quelle: Codex-Insel `alte-welt/insel-anfang.svg`/`insel-entdeckt.svg` (Meer, Wellen, Inselchen, Boote, Fahnen und Plaketten entfernt), eingebettet als `akt3-art > akt3-land` mit `translate(1220.1 241.5) scale(0.45)`, Wolken `akt3-wolken` (22 Bänke je 0,74 verkleinert), `akt3-lettering` leer. Strichstärken <= 6 mit 1,7 multipliziert (Anschluss an die Atlas-Inseln). Keine data-fx, statisch.
- Zustand entdeckt: Insel mit Hand, Götterberg-Tempel frei, Wolken über Orakel/Runenhain/Hallen/Statue (Gesicht verdeckt). Nebel: zusätzlich zweite Wolkendecke (an der Küste beschnitten `akt3-insel`, Ausnahme-Ellipse um Karawanenrast `akt3-frei`), darüber Nebelrand.
- Lage verschoben: Insel-Mitte (1770,480), Ausdehnung x 1370..2170, y 284..676 (vorher Mitte 1620). Nebelrand-Bänke fog-0..10 um +150 in x, fog-5/6 weg von der Hand gesetzt.
- Anker WORLDS_ATLAS (Alte Welt): `at [2130,715]` (Siegel), `compactAt [2210,525]`, `portraitAt [1880,735]`, `titleAt [1770,195]`. Vorher 2000/700, 2080/520, 1750/735, 1670/210.
- `welt2-motion.json` `akt3`: seal [2130,715], camera [1770,480,1.55], labels (UI-Text, Lilita, 41 Einheiten, Winkel 0): Karawanenrast 1500,652; Götterberg 1620,466; Orakel 1975,424; Runenhain 2040,596; Versunkene Hallen 1860,668.
- Abnahme: parseFigure ok, kein NaN; Screens (Zwischenstand = Nebel, Akt 3 entdeckt) bei 1280/1920/2560/844: Insel ganz im Bild, Siegel und "Entdeckt"/"Im Nebel" rechts frei, Hand im Nebel-Zustand sichtbar. Größe: entdeckt 829 KB, nebel 1010 KB (Wolken doppelt).
