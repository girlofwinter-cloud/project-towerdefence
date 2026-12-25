# Karte-Singende-Steine (Akt III, Runenhain): Blütenhain mit sieben singenden Steinen
Fläche: https://claude.ai/artifact/JqA88ZfiYkZKBnkMfGd6Sa. Backlog: offen. Stand: Entwurf 24.12., Runde 1.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50); Szene viewBox -340 -10 1580 680. Weg: weg.json unverändert (Ziel [17,0]).
- Steine: Fußmitte (x+20, y+76) der oberen Kachel, Höhen 76-118 px; Lage in singende-steine-positions.json > steine.
- Gesperrte Kacheln (Spalte,Zeile), 78 Stück, 144 freie Bauplätze (hindernisse.json):

| Gruppe | Kacheln |
|---|---|
| Urbaum (Wurzelriese) | (0,0) (1,0) (2,0) (3,0) (4,0) (0,1) (1,1) (2,1) (3,1) (4,1) |
| Bluetenstrauch am Eingang | (5,0) (5,1) |
| Wurzelknoten | (0,3) (1,3) (0,4) |
| Bluetenfelsen am Eingang | (4,3) (5,3) |
| Anemors Riesenleier | (10,0) (11,0) (12,0) (13,0) (10,1) (11,1) (12,1) (13,1) (10,2) (11,2) (12,2) (13,2) |
| Torsteine am Ausgang | (16,0) (16,1) (18,0) (18,1) |
| Trommelpilze | (0,8) (1,8) (0,9) (1,9) |
| Klopfbrunnen | (5,9) (6,9) (5,10) (6,10) |
| Die Uralte Schildkroete | (10,11) (11,11) (12,11) (10,12) (11,12) (12,12) (10,13) (11,13) (12,13) (13,12) (13,13) |
| Ur-Saenger (gefallener Riesenstein) | (18,9) (19,9) (18,10) (19,10) (18,11) (19,11) (18,12) (19,12) |
| Liederteich | (0,12) (1,12) (0,13) (1,13) |
| Sieben singende Steine | (3,3) (3,4) (8,1) (8,2) (4,8) (4,9) (7,7) (7,8) (11,6) (11,7) (15,6) (15,7) (15,11) (15,12) |

## Tokens
neu: map-song-1..3 = #8fbe52 / #a2cc5c / #82b24a (Boden); map-song-path-groove/-edge/-earth/-mid = #2b1a10 / #c58c52 / #dbac6c / #e8c184; dotKind Blüten #fff6ee #ffd9e2 #ffc2d4, Mitte #f2b632; Stein-Gold #f2c14e (prop gold), Rune matt #b9d4c4, Rune hell #fffbc8; Kreis #fff2a0 (singt), #ffd84a/#7a5418 (fest); Kontur ink #2b1a10 (stroke 3.2 Steine, 4.5 Großbauten, 3.6 Weg).

## Formen/SVG
- singende-steine-scene.svg (alles Statische, parseFigure 8210 Elemente = alle), ohne Filter/use/Verlauf.
- figures/*.svg (Ursprung = Ankerpunkt): stein-1..7-singt|-glimm, fest-band, fest-siegel, kreis, kreis-fest, klangring, turm-schein, note-a..c, lied-funke, pilz-gross|mittel|klein, brunnen-deckel, klopf, klopf-welle, saite-schwing, vogel-*, kroete-augen, seufzer, blumen-a..c, band-*, klangspiel, falter-*, blueten-blatt, blatt-weiss, lichtfleck, wasserring. Positionen: singende-steine-positions.json. Pilze, Deckel, Vögel, Blumen sind nur Figuren (nicht in der Szene).
- Alle Werte: singende-steine-motion.json. Generator: quelle/gen.mjs.
- Zeichenreihenfolge: Szene, kreis/kreis-fest, klangring, turm-schein, stein-Zustände, Lebendiges, Gegner, Türme, Noten + fest-siegel + Fall/Falter (über Türmen, klein, nicht deckend).
- Props: neu (Vorschlag): riesenleier, trommelpilz, schildkroete-hain, klopfbrunnen.

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| still | Grundzustand | Gesicht schläft, Rune matt |
| als Nächstes | nächster Stein der Wanderung | Rune glimmt (2,4 s), Funke am Kopf |
| singt | Stein ist einer der drei | Mund offen, helle Rune, Goldsaum, Punktkreis r 104, 2 Ringe, 3 Noten |
| festgehalten | Antippen (erneut: lösen) | zusätzlich rotes Band, Siegel mit Schloss, durchgezogener Goldring mit Rauten (Form, nicht nur Farbe) |
| Lied wandert | Wellenende | 9 Funken im Bogen (1,4 s) vom alten zum neuen Stein |
| Turm im Kreis | Abstand Mitte <= 104 px | turm-schein unter dem Turm |
| Klopfen | alle 8 Schläge (6,7 s) | Deckel springt, Lichtwelle am Brunnen, Kiesel an allen Steinfüßen, Vögel hüpfen |
| reduced motion | Systemeinstellung | alles steht; Kreise, Siegel, helle Runen bleiben |
Tippziel: je Stein 76 x (Höhe+16) Rahmen-px (>= 44 px bei 844x390).
Regel-Annahme (Mensch entscheidet, Spiel-Logik): aktiv = fester Stein + die nächsten ab Index k bis 3; nach jeder Welle k+1; nur ein Stein fest; Kreisradius 2,6 Kacheln = 104 px um die Mitte der zwei Steinkacheln.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | MAPS-Eintrag (Weg, 78 obstacles), Kreisradius/Anzahl/Bonus als Zahlen |
| `src/game.js` | Lied-Zustand, Antippen, Verstärkung (Logik, Mensch) |
| `src/painted-songstones.js` (neu), `src/render-painted.js` | Szene + Figuren + Animation |
| `src/main.js` | Klick auf Steinkacheln |
e2e-IDs unverändert.

## Tests
- Neu in tests/game.test.js: drei aktiv; wandert je Welle um 1; fester Stein bleibt, erneutes Antippen löst. tests/render.test.js: Szene parst ohne Verlust, jeder Zustand zeichnet.
- Bestehende Tests unverändert.

## Messbare Abnahme
- Kein obstacle auf einer Wegkachel; genau 144 bebaubare Kacheln.
- Screenshot #game 1280x800 entspricht vorschau-1280.png; 844x390: sieben Steine einzeln erkennbar.
- Antippen Stein: Zustand fest in < 100 ms sichtbar; nach Welle wandern die anderen zwei.
- `npm test` grün, Konsole ohne Fehler.
