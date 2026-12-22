# Karte-Karawanenrast (Akt III, Karte 1): Wüste im Glutabend, gemalte Szene-SVG mit Steinhand, Oase, Lager, Felsbogen, Obelisk und sechs Laternen-Lichtkreisen

> **Nachtrag 22.12. (Mensch):** Die Laternen sind wieder raus (Pfosten, Lampen, Lichtkreise, gesperrte Kacheln). Was unten dazu steht, gilt nicht mehr.
Fläche: https://claude.ai/artifact/49VaEe5jZ6ovaiLAW22F8b (Boards Main, Probe, A1920, A2560, Handy844, Szene). Backlog: B-386 (Karte), Brief `briefs/akt-3.md`. Variante 1, nur normal (`noNightmare`, `noEndless`). Stand: Entwurf Runde 2 (Glutabend, mehr Hindernisse), wartet auf Freigabe des Menschen.

## Maße
- **Koordinaten Rahmen-px** (Canvas 900x660, Feld ab (50,50), Kachel 40): Kachel (c,r) = x 50+40c, y 50+40r. Szene `viewBox="-340 -10 1580 680"` wie Küstenwache/Wiese. Sichtbar: 1280x800 x -78…978; 1920x1080 und 2560x1440 x -137…1037 (Höhe 0…660 immer ganz); Handy 844x390 wie 1280 (Seitenstreifen -264…1164 skaliert).
- **Weg** (fest, `DRAFT_MAPS.caravan`): Wegpunkte [-1,12] [3,12] [3,2] [7,2] [7,9] [12,9] [12,4] [17,4] [17,14]; Band 35 px breit (innen 29), Ecken Radius 34, Einlauf links bis x -345, Auslauf unten bis y 725 (laufen aus dem Bild, keine Endkappe). Ränder wellig (±2 px), Mittel unregelmäßig, keine Mittellinie.
- **Hindernisse** (Mensch 20.12.: zusätzliche Hindernisse frei; Optik vor Kachelform). Bisherige 22 plus **30 neue = 52** (`export/caravan-r2.json`):
  | Bau | Kacheln | Zeichnung (Rahmen-px) |
  |---|---|---|
  | Steinhand (alt 9 + neu 3: (13,6) (16,6) (16,7), neu Fingerspitzen (14,5) (15,5)) | (13,6) (13,7) (13,8) (14,5)–(14,8) (15,5)–(15,8) (16,6) (16,7) (16,8) | Finger x 572–700, Spitzen y 248–308, Handfläche bis y 434, Daumen bis (736,345), Sandwehe bis y 446 |
  | Steinhand-Unterarm mit Goldreifen (neu) | (14,9) (15,9) (14,10) (15,10) (15,11) | x 608–708, y 428–540, im Sand versunken |
  | Lager (Großzelt 82x56, Fuß (90,322)) | (0,5) (1,5) (0,6) (1,6) | Großzelt auf den Kacheln; Zelt, Kamele, Ballen, Amphoren, Feuer im linken Rand (x < 50) |
  | Oase | (9,11) (10,11) (11,11) (9,12) (10,12) | Ufer x 396–542, y 484–580; Palmen (Figuren) |
  | Felsbogen (neu gezeichnet: Steinbrücke aus Schichtgestein) | (5,4) (5,5) | x 222–316, y 188–307 |
  | Obelisk, schief | (19,8) (19,9) | Fuß (834,452), Spitze (836,330) |
  | **Riesenkrug**, umgestürzt (neu) | (5,7) (6,7) (5,8) (6,8) | x 244–336, y 330–418; bleibt links von Wegspalte 7 |
  | **Krebspanzer** (neu) | (18,1) (19,1) (18,2) (19,2) | x 772–852, y 90–172 |
  | **Gestürzte Riesensäule** (neu) | (18,12) (19,12) (18,13) (19,13) | x 770–862, y 540–596 |
  | **Händlerzelt** blau/creme mit Waren (neu) | (9,1) (10,1) (9,2) (10,2) | x 416–500, y 90–170 |
  | **Riesentreppe** (neu) | (0,9) (1,9) (0,10) (1,10) | x 52–140, y 410–490 |
  **Neue Hindernis-Kacheln insgesamt (30):** (13,6) (16,6) (16,7) (14,5) (15,5) (14,9) (15,9) (14,10) (15,10) (15,11) (5,7) (6,7) (5,8) (6,8) (18,1) (19,1) (18,2) (19,2) (18,12) (19,12) (18,13) (19,13) (9,1) (10,1) (9,2) (10,2) (0,9) (1,9) (0,10) (1,10). Keine liegt auf Weg- oder Laternenkacheln (per Skript geprüft).
- **Rand (nur Optik, keine Logik)**: links im Rand zwei Riesenfinger (Mitte x -30 und -82, Fuß y 400, Höhe 188 und 148; bei 1280 sichtbar ab x -78) mit Schatten auf das Lager; Sonne unten links (Mitte (-45,648), Kern r 38/54, Halo r 110/165/230); Dünenkämme auf allen Seiten; Kakteen (-200,190) (96,645) (560,662) (958,60) (1006,250) (1040,262), Felsen, Amphoren (888,330), Riesenkrebs-Skelett (925,520), kleine Karawane auf dem Kamm (x 380–500, y 28), Sterne oben rechts (x 905–1110, y 8–66) auf einem violetten Farbhauch.
- **Bauplätze**: 280 − 49 Wegkacheln − 52 Hindernisse = **179** (173, wenn Laternenkacheln nicht bebaubar sind: Spielentscheidung).
- **Turm-Probe** (`render/probe-tuerme.png`, `probe-tuerme-gegner.png`; echte Türme aus `src/render-towers.js`, Stufe 1–3 gemischt): Worst Case, 83 Türme auf allen freien Kacheln in der 8er-Nachbarschaft aller großen Bauten (auch Reihe darunter), 179 Bauplätze bleiben, 96 davon liegen nicht unmittelbar an einem Bau. Überdeckung (Alpha im Rechteck): Steinhand mit Fingern 22 %, Großzelt 38 %, Krug 46 %, Treppe 44 %, Obelisk 52 %, Händlerzelt 56 %, Krebspanzer 59 %, Oase 64 %, Felsbogen 75 %, Säule 0 %. Kein Bau verschwindet, jeder bleibt an Form oder Spitze erkennbar; die Hand ist durch die neuen Fingerkacheln (14,5) (15,5) deutlich lesbar.
- Handy 844x390: gleiche Szene skaliert 0,59; Laternen und Hand bleiben erkennbar (`render/szene-844.png`).

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | `ink` | #2b1a10 (2–3,4 px) |
| Sand (Glut) | neu `karawane-sand` / `-light` / `-dark` / `-ll` | #e8954d, #f5b565, #c9733a, #ffd593 |
| Sonne, Kern, Streifen | `map-dusk-sun`, `map-dusk-sun-core`, `map-dusk-streak` | #ffe08a, #fff0c8, #ffe9a8 |
| Stein | `antik-sand`, `antik-ton`, `coast-stone-c`, `coast-stone-line`, `coast-stone-a` | #f6e8cd, #c7ad88, #a78a86, #7a5f66, #f3dcc0 |
| Zeltstreifen | `coast-stone-a` und `tent-red` | #f3dcc0, #c0503c |
- neu: `dune-shadow` = #7a4472 (Violett, Schatten bis 1,5-fach länger) (Dünen- und Bauschatten, Deckkraft 0,14–0,32, Richtung rechts oben)
- neu: Sonne unten links `#ff7a2e` Halo (0,12/0,18/0,26), `#ffb347` Scheibe, `#ffe9a0` Kern; Glutflächen `#ff6a2a`/`#ff7a30` (0,10–0,16); Abendhimmel `karawane-haze` = #8a4a96 (0,2–0,3 oben und rechts, kein Abdunkeln)
- neu: `oasis-water` = #35b8b0, `oasis-water-light` = #8fe6d6, `oasis-water-deep` = #1f8d94
- neu: `tent-red` = #c0503c, `tent-red-light` = #d9755a (ausgeblichenes Zeltrot)
- neu: `karawane-path-groove` = #46261a, `-edge` = #64361f, `-earth` = #80452a, `-mid` = #985734, `-light` = #b57648 (Kiesel)
- neu: `karawane-fels` = #d98a58, `-light` = #f2b887, `-dark` = #9c5a62 (roter Sandstein Felsbogen)
- neu: `karawane-palm` = #5d8a3a, `-dark` = #3f6a30, `-light` = #8fb04a; `karawane-kaktus` = #6f9a4a, `-light` = #9fc06a; `karawane-fell` = #c98f55, `-dark` = #9a6a3e, `-light` = #e3b87c; `karawane-haze` = #b86a8c (violetter Hauch oben rechts, Deckkraft 0,12–0,14, kein Abdunkeln)
- neu: `lantern-fill-1/2` = rgba(255,236,150,.20) / rgba(255,240,170,.17), `lantern-ring` = rgba(255,250,222,.95), `lantern-rim` = rgba(120,52,70,.35)
- **Kontrast gemessen** (WCAG): Weg-Mitte zu Boden 2,36:1, Weg-Erde zu Boden 3,15:1, Weg-Mitte zu Sandlicht 3,12:1 (Soll ≥ 1,5). Auf Weg-Mitte: Läufer hellblau 3,61:1, Fußvolk violett 1,66:1, Golem/Harpyie dunkelblau 2,0:1, Nyktar 2,79:1, dazu `ink`-Kontur (`render/probe-gegner.png`).

## Formen/SVG
Dateien (alle Rahmen-px, mit `parseFigure` geprüft, kein `NaN`/`undefined`, kein `<g>`/`url()`/`transform`/`<use>` in der Szene, 809 Elemente): Ordner `export/` im Scratchpad, Ziel `docs/design/export/karawanenrast/`.
| Datei | Inhalt |
|---|---|
| `karawanenrast-scene.svg` | gesamte Statik: Sand, Sonne, Dünen, Rippelmuster, Weg (4 Schichten), Belag, Hindernisse, Riesenfinger, Lager, Feuerplatz, Oase, Felsbogen, Steinhand, Obelisk, Laternenpfosten, Kakteen, Felsen, Skelett, Gräser. Erstes Element = Boden-`rect` (flache Farbe, keine Verläufe) |
| `karawanenrast-lichtkreise.svg` | 6 Lichtkreise (2 Kreise gefüllt, 2 gestrichelte Ringe je Laterne), eigene Ebene über Boden, unter den Figuren; Mitte = Kachelmitte, Radius 80 px (2 Kacheln), innen 49,6 px. Werte in `lichtkreis-werte.json` und `karawanenrast-motion.json` (`lichtkreise`) |
| `figures/*.svg` (11 Dateien), `karawanenrast-positions.json` | bewegte Teile mit Ursprung = Fuß (Lampe: Aufhängung): `palme-a/b/c`, `kamel-ruht`, `kamel-steht` (Teile `kopf`, `schwanz` als `data-part`), `feuer-flamme`, `laterne-lampe`, `wimpel`, `wasserglanz`, `stern`, `dunst-flimmern`; Positionen und Klassen in der JSON (Kamele `flip` = an Fuß gespiegelt) |
| `karawanenrast-motion.json` | alle Animationswerte (Winkel, Perioden, Pivots, Sandtreiben, Lichtkreise, Sonne) |
- **Malreihenfolge**: Szene → Lichtkreise → Figuren (Reihenfolge `positions.json`: Feuer, Wasserglanz, Palmen, Kamele, Laternen, Wimpel, Sterne) → Sandtreiben/Dunst (Canvas) → Türme und Gegner. Die Figuren werden nicht in die Szene gebacken.
- **Props**: `laterne` (Index 2c, Idee Pfosten+Lampe: hier Karawanen-Ampel an Stange, eigener Pfosten, Lampe als Figur), `lagerfeuer` (Weihnachtsdorf-Rezept 2d, Steinring, Sitzstämme, Pool-Glühen), `nebel-band` als Dunst (`dunst-flimmern`, warm), Fußspuren (Hufe/Stiefel, paarweise im Weg). Palme: eigene, schlankere Dattelpalme (Prop `palme` bleibt Piratenpalme).
- **Neu gezeichnet** (Vorschlag als Props, siehe Bericht): `dattelpalme`, `kamel-ruht`, `kamel-steht`, `grosszelt`, `kleineszelt`, `ballen`, `amphore`, `kaktus`, `fels` (Wüstenfarbe), `riesenfinger`, `steinhand` mit Unterarm, `felsbogen`, `obelisk`, `riesenkrug`, `krebspanzer`, `riesensaeule`, `riesentreppe`, `haendlerzelt`, `riesenkrebs-skelett`. Generator `export/quelle/` (`objekte.mjs`, `scene.mjs`, `weg.mjs`).
- **Laternen** (Pflicht, Spielmechanik): Kacheln (4,10) (6,4) (8,7) (11,8) (13,3) (18,10); Pfosten Fuß = Kachelmitte + (0,12), Höhe 53, Lampe als Figur bei (x+12, y−36). Lichtkreis (Glutabend, zwei flache Stufen), gestrichelter Rand mit dunklem Begleitring (damit auf Sand lesbar), keine Animation.

## Zustände
- Normal (einziger Look). Laternenkreise immer sichtbar (Läufer nur dort sichtbar: Spiel-Logik, nicht Optik).
- Animationen (Werte in `karawanenrast-motion.json`): `wedel` Palmen ±1,6° 4,2 s; `flackern` Feuer Maßstab (1,1)↔(0,9; 1,14) 0,5 s; `laterne` Lampen ±3° 3,4 s, Versatz 0,37 s; `wimpel` 1,3 s; `kamel` Kopf kauen 1,1 s, Schwanz 2,4 s; `glanz` Wasser 3 s; `funkeln` Sterne 2,4 s; `dunst` 8 s; `sandtreiben` zwei Tiefen (14 hinten, 8 vorn), Richtung −36°.
- reduced motion: alle Figuren in Grundstellung, Sandtreiben und Dunst aus.
- Handy: gleiche Ebenen; Sandtreiben auf Handy weglassen (Performance).
- Albtraum und Endlos entfallen (Modus abgeschafft).

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/scenes/caravan-scene.js` (neu) | Datenmodul wie `volcano-scene.js`: `CARAVAN_SCENE`, `CARAVAN_LIGHT`, `CARAVAN_FIGURES`, `CARAVAN_POSITIONS`; Generator nach Muster `tools/gen-vulkan-scene.mjs` |
| `src/painted-caravan.js` (neu) | Zeichnen: Szene einmal je Größe rastern (`drawElements`), Lichtkreise als Ebene, Figuren je Frame mit Klassen-Animation, Sandtreiben (Canvas) |
| `src/render-painted.js` | Karte `caravan` anmelden (wie Küstenwache) |
| `src/config.js` | Hindernisse um die 30 neuen Kacheln erweitern, `caravan` aus `DRAFT_MAPS` in `MAPS` (Entscheidung Mensch nach Spieltest), Palette/Tokens `PROP_PALETTES`/Karten-Palette |
| `docs/design/system/TOKENS.md`, `props/README.md`, `src/props.js` | neue Tokens und Props nach Freigabe |
IDs und Klassen, die bleiben müssen: Kartenkennung `caravan`, `lanterns`, `lanternRadius` unverändert.

## Tests
- `tests/render.test.js`: Szene parst (`parseFigure`, ≥ 800 Elemente, kein `NaN`), 6 Lichtkreise liegen auf den Laternenkacheln mit Radius 80, Figuren-Positionen liegen im Rahmen -340…1240 x -10…670.
- `tests/decor.test.js` (neu oder ergänzen): kein Hindernis-Kachel-Mittelpunkt liegt auf dem Weg; Oase, Hand, Lager, Bogen, Obelisk decken ihre Kacheln.
- Keine Spiel-Logik- oder Balancing-Tests betroffen. Optik-Zähltests dürfen angepasst werden (Regel 2), sonst grün.

## Messbare Abnahme
- Screenshot `#game` bei 1280x800, 1920x1080, 2560x1440, 844x390 weicht von `render/szene-*.png` höchstens in Kantenglättung und Animation ab.
- Weg-Mitte zu Boden ≥ 1,5:1 (gemessen 1,79:1), Gegner Akt III auf dem Weg lesbar (`render/probe-gegner.png`).
- 6 Lichtkreise mit Radius 80 px (± 1) um die Mittelpunkte (230,470) (310,230) (390,350) (510,390) (590,190) (790,490); Ring gestrichelt 7/6, Breite 2,2 px.
- Kein Abdunkeln am Rand (Mittelwert Helligkeit der äußeren 40 px ≥ Feld-Mittelwert −5 %); keine Vignette.
- Hand, Lager, Oase, Bogen, Obelisk liegen in den genannten Kacheln (Toleranz höchstens 28 px über die Kachel hinaus, nach oben).
- `npm test` grün, `npm run test:e2e` grün, Konsole ohne Fehler.
