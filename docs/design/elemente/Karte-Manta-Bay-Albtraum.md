# Karte-Manta-Bay-Albtraum: "Nachtrennen an der Bucht" plus Fahrerlager links oben (Normal und Albtraum)
Fläche: https://claude.ai/artifact/U3tYdT6Y5Yc11Jm9tAYqBc (Board Albtraum, Umschalter Normal/Turm-Probe). Backlog: B-326. Stand: main@e811db6.
Exporte (liegen neben dieser Datei): `manta-albtraum-scene.svg`, `manta-albtraum-motion.json`, `manta-albtraum-figures/` (blitz, funkel, feuerwerk-gold/-pink/-tuerkis), `manta-normal-links-oben.svg`, `manta-normal-neu.svg`, `quelle/` (`links-oben.mjs`, `nacht.mjs` reine Funktionen, übernehmbar; `bauen.mjs` zeigt die Einfügestellen).

## Maße
- Feld 20x14, Entwurfs-px (Kachel 57, Feld ab 0,0; Spiel-px = x*40/57). Weg, Hindernisse, Kiesbett wie Normal; Ausnahme: 8 vorgeschlagene Hindernisse (unten). Export mit ext {l:220,t:90,r:220,b:90}. Ansichten 1280x800, 1920x1080, 2560x1440, 844x390 (Ausschnitt Höhe 798, mittig).
- **Fahrerlager (beide Modi)**, Werte in `LAGER` (links-oben.mjs):
  - hoch: Zelt gold (114,172) r4 k1.55; Zelt blau (194,170) r-5 k1.28; Transporter (116,98) r-4; Wimpelketten; 2 Fahnen.
  - flach: Vorführ-Rund (126,292) Radius 58 mit Wagen (rot -24), Läufer x110..142 y228..240, Festboden x46..246 y110..232, Werkzeugmatte (288,188) 72x52, 4 Decken, 8 Gäste, 5 Crew, 3 Reifenstapel.
  - Herkunft: tent/truck aus 25c9f00, car/crew/fan/towel/flag/bunting aus painted-manta*.js, Matte/Läufer/Rund neu.
- **Hindernisse (entschieden und in `config.js`):** [1,1],[2,1],[1,2],[2,2],[3,2],[1,3],[2,3],[3,3]. Fahrerlager und Schildkröte sind in `src/painted-manta-lager.js`/`painted-manta.js` eingebaut; Schritt 1 unter Formen/SVG entfällt.
- Alle übrigen Teile links oben (Zeilen 4-6, x>=4) sind flach, Bauplätze.
- Schildkröte: in `src` bereits bei (-124,56).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Boden | neu: `manta-night-ground` | #0f2140 (Wiese #1d4558/#163650/#102842) |
| Wasser | neu: `manta-night-water` | #0b2a4a (#0c3a62/#081d38) |
| Asphalt | neu: `manta-night-asphalt` | #2f3557 (heller als Brief #2a2f45, damit Weg sichtbar) |
| Gold | neu: `manta-night-gold` | #ffbd36 |
| Türkis | neu: `manta-night-teal` | #4de6cb (Meeresleuchten #35f0d8) |
| Pink | neu: `manta-night-pink` | #ff4fa3 |
| Licht | neu: `manta-night-light` | #fff8dc |
| Kontur | neu: `manta-night-ink` | #0a1226 |
| Schatten | neu: `manta-night-shade` | #02040f (0,56; Leute-Zonen +0,18) |
| Flutlicht | neu: `manta-night-flood` | #fff1c4 (Strahl), #fff3d2 (Waschlicht 0,015) |
Farbumsetzung: `nachtFarben(svg)` in nacht.mjs (Tabelle `FIX` plus HSL-Regeln; `<text>` und `<mask>` bleiben unverändert). Die Fahrbahn zeigt im Korridor die Tagfarbe (#5a5e68/#6c707a, aufgehellt); der Boden daneben liegt nach dem Schatten bei etwa #0c1a28. `manta-night-asphalt` wirkt nur noch als Untergrund.

## Formen/SVG
Szene = Normal-Szene (painted-manta) + Delta. Reihenfolge wie `bauen.mjs`:
1. Fahrerlager (`lagerSvg()`) vor dem Boxengassen-Pfad `M-3000 514H336...` (auch Normal; im Spiel in `painted-manta.js` direkt vor `const tarmac`, `bay.tent` nach `painted-manta-bucht.js` zurückholen). `manta-normal-links-oben.svg` ist die Einzelansicht mit eigenen Defs.
2. `nachtFarben()` über das ganze SVG; Rechteck `url(#p-sun)` entfällt.
3. `wasserEbene(COAST, Küstenpunkte)` vor `url(#mb-meadow)`; `bodenEbene()` vor dem Fahrerlager; `teppichEbene()` nach `M-3000 543H352`.
4. Vor dem `p-grain`-Rechteck, in dieser Reihenfolge: nachtgefärbte Gäste (`hellTeile(...).gaeste`), `GALA.map(galaYacht)`, `scheinwerferEbene({hell})`, dann `bodenEbene()` + `lichtEbene(wege, MANTA_TRACK.radius)` (Lichter bleiben über dem Schatten).
5. `mitBootslicht(svg)`: hängt Lichter in 20 Boots-Gruppen (auch auf die Bewegungs-Bildchen anwenden).
6. `<g id="nacht-fx">` ist nur das Standbild des Bewegten: im Spiel weglassen und aus `figures/` zeichnen.
Keine neuen Abhängigkeiten. Schatten/Kegel nutzen SVG-Masken; die neuen Lichtebenen nutzen keine Filter (Halo = Kreise wie Weihnachtsdorf `halo`). Index: painted-manta-bucht (wiederverwendet), Neon-Linie nach `neonLine` Grand-Prix (ohne Blur), Lichterkette/Halo nach Weihnachtsdorf; Kegel nach Grand-Prix `raceCone`/`raceNightOverSvg`; neu: Neon-Manta-Kanten, roter Teppich, Spiegelungen, Feuerwerk, Kamerablitz, Fahrerlager-Komposition.

## Scheinwerfer (Stadion-Flutlicht an der Strecke, Korrektur des Menschen; ersetzt "keine Masten" im Brief)
- Ziel: Fahrbahn, Curbs und Boxengasse durchgehend hell; abseits der Kegel deutlich dunkler; Tribünen und Leute nur im Kegel hell. Werte: `KEGEL`, `STRECKE`, `SCHATTEN` (nacht.mjs, auch in motion.json).
- Schatten #02040f: überall 0,56, zusätzlich 0,18 auf den Leute-Zonen; Loch 0,96.
- Strecke (`STRECKE`): Korridor entlang der Mittellinie (Eckradius 28) Breite 90 zu 0,5 offen, Saum 126 zu 0,18 (Hell-Bild 0,36 / 0,1); dazu das Rechteck der Boxengasse. Im Korridor liegt das Tagbild (Fahrbahn, Curbs, zwei Wagen, Boxengasse; ohne `p-wob` und Asphaltkörnung) plus Waschlicht #fff3d2 0,015 (Breite 74), Boxengasse 0,02.
- 6 Masten (Quelle → Ziel, halbe Breite): (316,44)→(478,112) 82; (462,624)→(318,492) 78; (716,92)→(560,140) 74; (870,312)→(770,446) 84; (1098,584)→(942,452) 84; (1104,196)→(996,96) 76. Mast = kurzer Gitterfuß plus Lampenbank mit 3 Lampen, zum Ziel gedreht. Strahl 0,34 an der Lampe bis 0,07 am Ziel. Masten sind Deko, keine Hindernisse; Türme werden darüber gezeichnet. Kegel ohne Lichtkreis und ohne Ring am Ziel (Mensch 13.12.); die weichen Flecken bleiben nur in den Masken.
- 7 Leute-Kegel wie zuvor: Tribüne A (158,372)→(284,398) 60; B (716,188)→(632,294) 60; C (814,534)→(688,576) 60; Strandbar (604,700)→(724,750) 60; Podest (990,612)→(904,668) 40; bewegt: Fahrerlager (36,92)→(152,270) 62, ±15°, 9 s; Yacht (34,738)→(196,536) 48, ±17°, 11 s. θ(t) = −sweep·cos(2πt/dur); reduced motion 0°.
- `hellTeile(normalSvg, lagerSvg())`: Boxengasse, Fahrbahn, Fahrerlager, Tribünen, Podest, Schirme, Teppich, Gäste in Tagfarben, sichtbar nur durch Korridor und Lichtflecken (Maske `nk-h`). Ellipse an der Bucht (228,724) öffnet den Schatten am Manta zu 0,6.
- Canvas: Schatten auf eigenem Canvas, Korridor und Flecken mit `destination-out`; Hell-Bild auf zweitem Canvas mit derselben Maske `destination-in`. Reihenfolge: Grund + Bildchen → Schatten → Hell → Waschlicht → Strahlen/Masten → Lichter-Bild → Figuren → Spielobjekte. Korridor und Masten sind fest (einmal rastern), nur 2 Kegel je Frame.

## Zustände
- normal (Albtraum): Werte aus `manta-albtraum-motion.json`. MANTA_MOTION unverändert; `drawSurf` Farbe #fffef1 → #8ff7ea; `drawMantaMotion` sonst gleich.
- Feuerwerk: 10 Positionen (`feuerwerk`, über Wasser), Periode 4,2 s, scale 0,15→1,08, alpha 0→1→0,85→0 (keys 0/0,12/0,45/0,7).
- Kamerablitz: 47 Positionen (`blitze`), Periode 2,6 s, sichtbar 0,09 s. Funkeln: 67 Positionen (`funkel`), 3 s, alpha 0,2→1→0,2.
- reduced motion: Blitze aus, Feuerwerk steht (scale 0,8, alpha 0,7), Funkeln alpha 0,6, Boote/Haine in Ruhelage.
- Türme, Gegner, Lebensbalken, Reichweite, Bauvorschau: unverändert über der Szene, keine Vignette, kein Flächenlicht.
- Hover/gesperrt/Stufen: entfällt (Kartenhintergrund). Handy quer: gleicher Ausschnitt, `ext` seitlich.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/painted-manta-nacht.js` (neu) | Inhalt aus nacht.mjs (Import `LAGER` anpassen) |
| `src/render-painted.js` | Manta-Zweig: bei look nightmare Delta anwenden; `split.top`, Sprites, defs ebenfalls färben |
| `src/painted-manta-motion.js` | Nachtfarbe Brandung, Figuren Feuerwerk/Blitz/Funkeln zeichnen (höchstens 124 drawImage je Frame) |
| `src/config.js` | `noNightmare` bei MAPS.manta entfernen; neue Tokens |

## Tests
- Hindernis-Test: mit dem Fahrerlager erledigt, hier keine Änderung an Logik-Tests.
- Weitere Tests zu `noNightmare` vor dem Einbau per grep prüfen (nicht geprüft).
- Neu in `tests/render.test.js`: Nacht-SVG ohne `url(#p-sun)`, enthält `neon-manta`, kein `NaN`; `mitBootslicht` findet 20 Gruppen.

## Messbare Abnahme
- Albtraum auf Manta Bay wählbar; `#game` bei 1280x800 und 844x390 entspricht `ansicht-*.png`/`kontaktbogen.png` (ohne Türme).
- `nachtFarben` lässt START, ZIEL, MANTA BAY hell (Sichtprobe).
- Fahrerlager in Normal sichtbar; Türme auf [1,4],[2,5],[4,3] baubar.
- `npm test` grün, Konsole ohne Fehler.
