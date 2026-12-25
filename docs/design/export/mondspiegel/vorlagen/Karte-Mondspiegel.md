# Karte-Mondspiegel (Akt III, Ort Orakel): Riesentheater in klarer Nacht, ein Mondstrahl zum Schwenken
Fläche: https://claude.ai/artifact/PhJRHe6WFgxRjwFYifM76U . Backlog: offen (Vorschlag). Stand: Entwurf Variante 1, Runde 1, 24.12.

Export (alle Pfade im Entwurfsordner `designs/mondspiegel/`): `mondspiegel-scene.svg`, `mondspiegel-motion.json` (alle Bewegungswerte), `mondspiegel-positions.json`, `figures/*.svg`, `hindernisse.json`, Generator `quelle/`.

## Maße
- Rahmen-px, Kachel 40, Feld ab (50,50), Szene viewBox `-340 -10 1580 680`. Sichtfenster 660 hoch, mittig um x=450 (1280x800, 844x390).
- Weg: `weg.json` unverändert (58 Kacheln), Ziel Quelle. Sieht aus dem Bild nach links hinaus.
- Zuschauer: Fußpunkt Unterkante Mitte 2x2: (90,490) (170,170) (450,250) (730,170) (810,490). Höhe bis 122 px, deshalb die Kachelreihe darüber mit gesperrt.
- Spiegel = Strahlursprung (450,462), Strahlziel je Zuschauer Fußpunkt-y minus 62. Theatermond Aufhängung (642,264).
- Hindernisse (`hindernisse.json`, 88 Kacheln, 134 Bauplätze; Richtwert 150, Freigabe für rund 130 laut Nachtrag): Quelle (9..10,9..12); Zuschauer (0..1,8..10) (2..3,0..2) (9..10,2..4) (16..17,0..2) (18..19,8..10); Parodos-Tor (0..1,3..5); Mauer (0..2,7); Eingangsmaske (3..4,5..6); Säulen (2..3,3); Masken (7..8,3..4) (11..12,3..4); Göttermaschine (14..16,5..7); Ölbaum (0..2,11..13)+(3,11..13); Sandale (18..19,12..13); Ölbecken (7,12) (12,12).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| neu: `map-mondspiegel-1..3` | Sitzreihen | #655989, #7d6a8d, #3a3763 |
| neu: `map-mondspiegel-riser` / `-lip` | Setzstufe / Lichtkante | #352d5c / #d6bcb0 |
| neu: `map-mondspiegel-path-groove/-edge/-earth/-mid` | Weg | #a58a78 / #c4ab8c / #dbc6a4 / #efdfbf |
| neu: `map-mondspiegel-sky-1/2` | Himmel | #17183b / #222454 |
| neu: `moon-beam`, `moon-silver` | Strahl, Silberrand Gegner | #dfe8ff, #eef3ff |
| neu: `marble-night`, `-light`, `-shade` | Figuren/Bauten | #d8c9c4, #f7ecdd, #9a88a6 |
| Kontur | `ink` | #2b1a10 |
- Bäume: Zypresse #1f3b4a/#33586a, Ölbaum #2c4650/#4a6a66/#8aa596. Fels #55507a/#7b74a0. Licht: nur aus Spiegel, Feuerschalen, Öllämpchen. Kein Wasser außer Quelle. Keine Vignette.

## Formen/SVG
- Statisch: `mondspiegel-scene.svg` (nur path/ellipse, mit `parseFigure` 2520/2520 gelesen) als gemalter Hintergrund (wie `src/painted-<karte>.js`).
- Beweglich, Ursprung = Fußpunkt bzw. Mitte: `zuschauer-1..5(-wach)`, `bild-1..5`, `theatermond` (Ursprung = Aufhängung, pendelt ±5 Grad), `flamme` (Positionen + Faktor in positions.json), `stern`, `glanz`, `kringel`, `motte`, `nebel`, `rauch`, `schnuppe`, `lid` (Eule, y-19), `zzz` (Katze).
- Zeichenreihenfolge: Hintergrund, Zuschauer, Strahl, Schattenbild, Gegner/Türme (nach y), Theatermond, Flammen und Kleineffekte.
- Strahl (nur gefüllte Flächen, kein Filter): Trapez ab 20 px vom Spiegel, halbe Breite 10 -> 46, Ende als Q-Kurve 34 px über das Ziel; drei Lagen Faktor/Deckkraft 1/0.17, 0.66/0.15, 0.28/0.24; zwei Randlinien 1.8 px Deckkraft 0.55; Endfleck Ellipse 52x30 Deckkraft 0.2; 34 Staubpunkte r 0.9..2.6, 26 px/s; Atmen 4 s. Referenz-Code: `beam()` in `quelle/render.mjs`.
- Props: keine aus der Bibliothek (Zypresse, Ölbaum, Feuerschale neu, Vorschlag).

## Zustände
| Zustand | Auslöser | Sichtbar |
|---|---|---|
| bereit | Ladung voll | Strahl steht; angestrahlter Zuschauer Kopf oben, Augen leuchten; die vier anderen Kopf gesenkt mit gestricheltem Ring (46x15, läuft um, 1.8 s) |
| schwenkt | Antippen eines anderen Zuschauers | 1.2 s easeInOutCubic (Winkel und Länge), Breite x0.55, keine Wirkung, alle Köpfe gesenkt |
| wirkt | ab 0.9 s / 1.2 s | Zuschauer wach; Gegner im Kegel: Silberring 16x6, 30 % Aufhellung; Ladering am Spiegel r 39 |
| Nachklang | 0.6 s ein, 4.5 s gesamt, 1.2 s aus | Schattenbild bei 56 % der Strahllänge, Deckkraft 0.7, Skala 1.3 |
| lädt | 6 s | keine Ringe an den Zuschauern, Tippen ohne Wirkung |
| Handy | 844x390 | ganze Karte, Tippziel Zuschauer 90x118 Szenen-px (etwa 53x70 CSS) |
| reduced motion | System | Strahl springt ohne Schwenk, Effekte stehen, keine Schnuppe/Staub |

Schattenbilder je Zuschauer: 1 Sechs am Tisch, 2 Ein Tor, das zugeht, 3 Der sechste Stuhl bleibt leer, 4 Die Schale zerbricht, 5 Eine Faust klopft von drinnen. Nie nur Farbe: Ring, Haltung, Augen.
Effekte (Pflicht, Werte in motion.json): Feuerschalen, Sterne, Sternschnuppe, Mondstaub, Quellkringel, Spiegelglanz, Motten, Nebel, Zeltrauch, Eulenzwinkern, Öllämpchen, pendelnder Mond mit schlafender Katze.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | Karte `mondspiegel` (Weg, obstacles, Palette); Strahlwerte `MIRROR_BEAM` (Tempo x0.7, Schaden x1.3, Laden 6 s: PLATZHALTER, entscheidet der Mensch) |
| `src/game.js` | Logik: Strahlziel 0..4, Antippen, Ladezeit, Kegeltest (`imStrahl` in `quelle/probe.mjs`) |
| `src/main.js` | Klick auf 2x2 (+ Reihe darüber) eines Zuschauers |
| `src/painted-mondspiegel.js`, `src/render*.js` | Hintergrund, Figuren, Strahl, Effekte |
| `src/screens.js`, `src/audio.js` | Karteneintrag, Musik offen |

## Tests
- `tests/game.test.js`: Weg liegt nicht auf obstacles; 134 Bauplätze; Strahlwechsel nur bei voller Ladung; Gegner im Kegel verlangsamt, außerhalb nicht; Kegel trifft in jeder der 5 Richtungen mindestens eine Wegkachel.
- `tests/render.test.js`: Szene parst vollständig; je Zustand richtige Figur (`-wach` nur am Ziel nach dem Schwenk).
- Bestehende Tests bleiben unverändert.

## Messbare Abnahme
- Screenshot `#game` 1280x800 und 844x390 gegen `vorschau-1280.png` / `vorschau-844.png`.
- Turm auf jeder Nachbarkachel der Bauten: keine Figur vollständig verdeckt (Vergleich `turm-probe.png`).
- Strahl liegt unter Türmen und Gegnern; Konsole ohne Fehler; `npm test` grün.
