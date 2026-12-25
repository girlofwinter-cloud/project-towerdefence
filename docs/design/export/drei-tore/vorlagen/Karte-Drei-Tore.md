# Karte-Drei-Tore (Akt III, Orakel): Ein schlafender Riesenhund unter dem Orakel, seine drei Köpfe sind die Tore
Fläche: https://claude.ai/artifact/RvyNgt6MeoL6uk3RrzGTZZ . Backlog: B-<neu>. Stand: Entwurf V1, Runde 1. Export: docs/design/export/drei-tore/.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), Szene viewBox -340 -10 1580 680. Weg unverändert aus weg.json (waypoints + extraPaths), Ziel Quelle [11..12,9..10].
- 68 Wegkacheln, 80 gesperrt, 132 freie Bauplätze (hindernisse.json). Unter Richtwert 150: Pranken, Rücken, Schwanz sind die Kartenidee.
- Koordinaten aller Figuren in drei-tore-positions.json. Kopf links (50,150), oben (470,122), rechts (850,150) mit ctx.scale(-1,1). Rücken (570,190), Schwanz (312,492).

## Tokens
- neu: map-three-1/2/3 = #c4704a / #d58a58 / #ae5a42 (Boden); map-three-path = #f1dcab, -hi #fbedc6, -edge #d8b780, -stone #8d5f4a; map-three-rim = #8a3550 / #672443 / #a84a5c
- neu: map-three-stone = #b09aa6 / #d9c7c4 / #f0e2d6 / #7d6480 / #58435f (Hund); map-three-spring = #2fc3bb / #8ff0dc / #dcfff4 / #14707c
- Weg Mitte #f1dcab gegen Boden #c4704a: Verhältnis ca. 2,6:1. Kontur ink #2b1a10.

## Formen/SVG
- drei-tore-scene.svg (nur <path>, parseFigure ohne Verlust, 2386 Elemente): Boden, Ketten, Weg, Pranken, Bauten, Quelle, Rand.
- figures/*.svg, je viewBox -160 -160 320 320, Ursprung = Ankerpunkt. Je Kopf in dieser Reihenfolge: -hinten, -unter, -ober, -auge bzw. -auge-zu (-unter/-ober verschiebbar).
- ruecken, schwanz (beweglich), siegel, siegel-leer, siegel-ring, rauch, rauch-tuerkis, welle, flamme, glut, staub, traum, runenschein, rabe-flug, blatt, bild-* (nur Ersatz, siehe Zustände).
- Zeichenreihenfolge: Szene, stiller Weg, Kettenlicht, Rücken, Schwanz, Prophezeiung, Köpfe, Quelle-Effekte, Gegner, Türme, Siegel, Vögel/Blätter.
- Animationswerte vollständig in drei-tore-motion.json. Herkunft: alles neu; Mal-Helfer (smooth, blob, Säule, Weg-Band) nach versunkene-hallen/v2/quelle/gen.mjs angepasst.

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| bereit | Welle noch nicht genutzt | Maul offen, Augen glühen, Siegel pulsiert mit Ring |
| Prophezeiung | vor jeder Welle, 5 s (auch antippbar) | Rauch über der Quelle, Gegnerbilder, Lichtfäden zu offenen Toren |
| schließt | Antippen Kopf oder Siegel, 0,45 s | -ober +16 (oben +12), -unter -18 (oben -13), Kette leuchtet, Staub 0,8 s |
| wirkt | bis Wellenende | Augen zu, Weg-Ast abgedunkelt (positions.aeste, #3b2446 alpha 0,5, Breite 40), Kette leuchtet, andere Siegel "leer" |
| Nachklang | Wellenende, 0,7 s | Maul öffnet, Staub, Schwanz wedelt |
| lädt | 1,2 s danach | Siegel leer mit füllendem Ring |
| reduced motion | Systemeinstellung | alles steht (t=0), Zustandswechsel ohne Übergang |
- Gegnerbilder in der Prophezeiung: im Spiel die echten Figuren der kommenden Welle (alpha 0,75) in die Rauchwolken zeichnen; bild-*.svg sind nur Platzhalter der Vorschau.
- Nur Zeichnen: Gegner auf Ast oben erst ab y >= 108 einblenden (12 px), links ab x >= 40, rechts bis x <= 860, damit sie aus dem Maul kommen. Logik und Spawn unverändert.
- Gesperrtes Tor ist auch ohne Farbe erkennbar (Maul zu, Lider, Kreuz im Siegel). Tippziel je Tor >= 44 px (Kopf und Siegel).
- Mechanik selbst (ein Tor je Welle, was mit dessen Gegnern geschieht) ist Spiel-Logik: entscheidet der Mensch.

## Hindernisse (obstacles)
| Teil | Kacheln |
|---|---|
| Zerberuskopf links (schlaefrig) | [0,0] [1,0] [0,1] [1,1] [0,3] [1,3] [0,4] [1,4] |
| Zerberuskopf oben (wachsam) | [9,0] [11,0] [11,1] [9,2] [10,2] [10,3] |
| Zerberuskopf rechts (muerrisch) | [18,0] [19,0] [18,1] [19,1] [18,3] [19,3] [18,4] [19,4] |
| Pranke links | [0,6] [1,6] [0,7] [1,7] |
| Pranke rechts | [18,6] [19,6] [18,7] [19,7] |
| Ruecken des Hundes | [11,2] [12,2] [13,2] [14,2] [11,3] [12,3] [13,3] [14,3] [12,4] [13,4] |
| Schwanz des Hundes | [6,10] [7,10] [8,10] [9,10] [6,11] [7,11] [8,11] [9,11] |
| Zypresse und Opferschale am linken Tor | [2,0] [3,0] [2,3] [2,4] |
| Runentafel links | [4,2] [4,3] |
| Opfersaeulen am rechten Tor | [17,0] [17,1] [17,3] [17,4] |
| Runentafel rechts | [15,3] [15,4] |
| Saeule und Tafeln am oberen Tor | [6,1] [6,2] [7,0] [8,0] |
| Schrein des fuenften Zuschauers | [12,0] [13,0] [12,1] [13,1] |
| Quelle (Ziel) | [11,9] [12,9] [11,10] [12,10] |
| Zuschauerrang unten links | [0,10] [1,10] [0,11] [1,11] |
| Zuschauerrang unten rechts | [18,10] [19,10] [18,11] [19,11] |

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| src/config.js | Karte mit Weg und obstacles; Mechanik-Zahlen (Platzhalter) |
| src/scenes/drei-tore-scene.js, src/painted-drei-tore.js | neu, Muster painted-hallen.js |
| src/render.js, src/main.js | Zeichnen einhängen, Antippen Kopf/Siegel |
| src/game.js | nur nach Freigabe der Mechanik |

## Tests
- tests/render.test.js: jedes Figuren-SVG wird ohne Verlust geparst; Köpfe zeichnen je Zustand ohne Fehler; bei reduced motion keine Zeitabhängigkeit.
- tests/game.test.js: obstacles ∩ Wegkacheln leer, freie Bauplätze = 132.

## Messbare Abnahme
- Screenshot #game bei 1280x800 und 844x390 entspricht vorschau-1280.png / vorschau-844.png.
- Bei beiden Größen liegen Augen und Maul aller drei Köpfe im sichtbaren Bereich; oberer Kopf: Augen y ca. 56, Maul y 104..160 (Rahmen-px, Feld ab 50).
- Alle 6 Zustände aus mechanik.png auf dem Testserver erreichbar; Siegel werden nicht von Türmen verdeckt.
- npm test grün, Konsole ohne Fehler.
