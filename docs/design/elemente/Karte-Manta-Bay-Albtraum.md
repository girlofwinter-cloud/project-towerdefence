# Karte-Manta-Bay-Albtraum: "Nachtrennen an der Bucht" plus Fahrerlager links oben (Normal und Albtraum)
Fläche: https://claude.ai/artifact/U3tYdT6Y5Yc11Jm9tAYqBc (Board Albtraum, Umschalter Normal/Turm-Probe). Backlog: B-326. Stand: main@e811db6.
Exporte (liegen neben dieser Datei): `manta-albtraum-scene.svg`, `manta-albtraum-motion.json`, `manta-albtraum-figures/` (blitz, funkel, feuerwerk-gold/-pink/-tuerkis), `manta-normal-links-oben.svg`, `manta-normal-neu.svg`, `quelle/` (`links-oben.mjs`, `nacht.mjs` reine Funktionen, übernehmbar; `bauen.mjs` zeigt die Einfügestellen).

## Maße
- Feld 20x14, Entwurfs-px (Kachel 57, Feld ab 0,0; Spiel-px = x*40/57). Weg, Hindernisse, Kiesbett wie Normal; Ausnahme: 8 vorgeschlagene Hindernisse (unten). Export mit ext {l:220,t:90,r:220,b:90}. Ansichten 1280x800, 1920x1080, 2560x1440, 844x390 (Ausschnitt Höhe 798, mittig).
- **Fahrerlager (beide Modi)**, Werte in `LAGER` (links-oben.mjs):
  - hoch: Zelt gold (114,172) r4 k1.55; Zelt blau (194,170) r-5 k1.28; Transporter (116,98) r-4; Wimpelketten; 2 Fahnen.
  - flach: Vorführ-Rund (126,292) Radius 58 mit Wagen (rot -24), Läufer x110..142 y228..240, Festboden x46..246 y110..232, Werkzeugmatte (288,188) 72x52, 4 Decken, 8 Gäste, 5 Crew, 3 Reifenstapel.
  - Herkunft: tent/truck aus 25c9f00, car/crew/fan/towel/flag/bunting aus painted-manta*.js, Matte/Läufer/Rund neu.
- **Vorschlag neue Hindernisse** (`MAPS.manta.obstacles`, 61 → 69; Bauplätze 149 → 141): [1,1],[2,1] (Transporter); [1,2],[2,2],[3,2],[1,3],[2,3],[3,3] (Zelte). Grundreichweite bis zum Weg: nur Scharfschütze; Kanone Stufe 3 (4,1) reicht von [3,2]/[3,3] knapp. Ohne Zustimmung des Menschen bleiben es Bauplätze (Türme stehen dann auf den Zelten).
- Alle übrigen Teile links oben (Zeilen 4-6, x>=4) sind flach, Bauplätze.
- **Lagekorrektur Schildkröte (beide Modi):** `painted-manta.js` `anim('drift', -96, 142, ...)`/`bay.turtle(-96, 142, 30, 0.85)` → (-124, 56). Sie kommt aus der Bewegungsschicht.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Boden | neu: `manta-night-ground` | #0f2140 (Wiese #1d4558/#163650/#102842) |
| Wasser | neu: `manta-night-water` | #0b2a4a (#0c3a62/#081d38) |
| Asphalt | neu: `manta-night-asphalt` | #424970 (heller als Brief #2a2f45, damit Weg sichtbar) |
| Gold | neu: `manta-night-gold` | #ffbd36 |
| Türkis | neu: `manta-night-teal` | #4de6cb (Meeresleuchten #35f0d8) |
| Pink | neu: `manta-night-pink` | #ff4fa3 |
| Licht | neu: `manta-night-light` | #fff8dc |
| Kontur | neu: `manta-night-ink` | #0a1226 |
Farbumsetzung: `nachtFarben(svg)` in nacht.mjs (Tabelle `FIX` plus HSL-Regeln; `<text>` und `<mask>` bleiben unverändert). Gemessen (Hex): Asphalt #424970 gegen Wiese #163650 etwa 1,4:1; die Weglesbarkeit tragen die Neonkanten (#4de6cb gegen #163650 etwa 8:1).

## Formen/SVG
Szene = Normal-Szene (painted-manta) + Delta. Reihenfolge wie `bauen.mjs`:
1. Fahrerlager (`lagerSvg()`) vor dem Boxengassen-Pfad `M-3000 514H336...` (auch Normal; im Spiel in `painted-manta.js` direkt vor `const tarmac`, `bay.tent` nach `painted-manta-bucht.js` zurückholen). `manta-normal-links-oben.svg` ist die Einzelansicht mit eigenen Defs.
2. `nachtFarben()` über das ganze SVG; Rechteck `url(#p-sun)` entfällt.
3. `wasserEbene(COAST, Küstenpunkte)` vor `url(#mb-meadow)`; `bodenEbene()` vor dem Fahrerlager; `teppichEbene()` nach `M-3000 543H352`.
4. Vor dem `p-grain`-Rechteck, in dieser Reihenfolge: nachtgefärbte Gäste (`hellTeile(...).gaeste`), `GALA.map(galaYacht)`, `scheinwerferEbene({hell})`, dann `bodenEbene()` + `lichtEbene(wege, MANTA_TRACK.radius)` (Lichter bleiben über dem Schatten).
5. `mitBootslicht(svg)`: hängt Lichter in 20 Boots-Gruppen (auch auf die Bewegungs-Bildchen anwenden).
6. `<g id="nacht-fx">` ist nur das Standbild des Bewegten: im Spiel weglassen und aus `figures/` zeichnen.
Keine neuen Abhängigkeiten. Schatten/Kegel nutzen SVG-Masken; die neuen Lichtebenen nutzen keine Filter (Halo = Kreise wie Weihnachtsdorf `halo`). Index: painted-manta-bucht (wiederverwendet), Neon-Linie nach `neonLine` Grand-Prix (ohne Blur), Lichterkette/Halo nach Weihnachtsdorf; Kegel nach Grand-Prix `raceCone`/`raceNightOverSvg`; neu: Neon-Manta-Kanten, roter Teppich, Spiegelungen, Feuerwerk, Kamerablitz, Fahrerlager-Komposition.

## Scheinwerfer ("Leute nur im Kegel hell", Vorbild raceNightOverSvg)
- Werte: `KEGEL`, `SCHATTEN` (nacht.mjs, auch in der motion.json). Schatten #030716: überall 0,26, zusätzlich 0,4 auf den Leute-Zonen (`leuteZonen`: 3 Tribünen, Boxengasse, Fahrerlager, Strandbar, Podest); Loch 0,96.
- `hellTeile(normalSvg, lagerSvg())`: Tribünen, Fahrerlager, Teppich, Podest, Schirme, 15 Gäste in Tagfarben, sichtbar nur durch die Lichtflecken (Maske `nk-h`).
- 7 Kegel (Quelle → Ziel, halbe Breite): Tribüne A (158,372)→(284,398) 60; B (716,188)→(632,294) 60; C (814,534)→(688,576) 60; Strandbar (604,700)→(724,750) 60; Podest (990,612)→(904,668) 40; bewegt: Fahrerlager (36,92)→(152,270) 62, ±15°, 9 s; Yacht (34,738)→(196,536) 48, ±17°, 11 s. θ(t) = −sweep·cos(2πt/dur); reduced motion: 0°.
- Canvas: Schatten auf eigenem Canvas füllen, Flecken mit `destination-out` ausstanzen; Hell-Bild auf zweitem Canvas mit denselben Flecken `destination-in`; Reihenfolge: Grund + Bildchen → Schatten → Hell → Strahlen/Lampen → Lichter-Bild → Figuren → Spielobjekte.
- Kein Schatten und kein Strahl über Türmen, Gegnern, Balken, Reichweiten (alles danach gezeichnet). Strahl-Deckkraft 0,5 an der Lampe bis 0,07 am Ziel, Fleck 0,07.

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
| `src/painted-manta.js`, `-bucht.js` | Fahrerlager (tent zurück), Schildkröte verschoben |
| `src/painted-manta-nacht.js` (neu) | Inhalt aus nacht.mjs (Import `LAGER` anpassen) |
| `src/render-painted.js` | Manta-Zweig: bei look nightmare Delta anwenden; `split.top`, Sprites, defs ebenfalls färben |
| `src/painted-manta-motion.js` | Nachtfarbe Brandung, Figuren Feuerwerk/Blitz/Funkeln zeichnen (höchstens 124 drawImage je Frame) |
| `src/config.js` | `noNightmare` bei MAPS.manta entfernen; neue Tokens; nur nach Freigabe: 8 Hindernisse |

## Tests
- `tests/game.test.js:896` erwartet `manta.obstacles.length === 61`: bei Freigabe der Hindernisse 69. Test zu Spiel-Logik: entscheidet der Mensch. Ohne Freigabe unverändert.
- Weitere Tests zu `noNightmare` vor dem Einbau per grep prüfen (nicht geprüft).
- Neu in `tests/render.test.js`: Nacht-SVG ohne `url(#p-sun)`, enthält `neon-manta`, kein `NaN`; `mitBootslicht` findet 20 Gruppen.

## Messbare Abnahme
- Albtraum auf Manta Bay wählbar; `#game` bei 1280x800 und 844x390 entspricht `ansicht-*.png`/`kontaktbogen.png` (ohne Türme).
- `nachtFarben` lässt START, ZIEL, MANTA BAY hell (Sichtprobe).
- Fahrerlager in Normal sichtbar; Türme auf [1,4],[2,5],[4,3] baubar.
- `npm test` grün (außer der genehmigten Änderung an Zeile 896), Konsole ohne Fehler.
