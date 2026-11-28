# Karte-Nachtfriedhof-B (Variante B "Gräberallee, Moorpfad"): Neugestaltung von `graveyard` normal und Albtraum, nur Zeichnen
Fläche: Entwurf `canvas-friedhof-neu/project/VarianteB.dc.html` und `VarianteBAlbtraum.dc.html` (Nachtfriedhof – Neuentwurf), keine eigene Bibliotheksfläche. Backlog: B-??? (vergibt Orchestrator). Stand: main@f164735.
Ersetzt die Optik aus `docs/design/elemente/Karte-Nachtfriedhof.md` (B-212) und `Karte-Nachtfriedhof-Albtraum.md` (B-216). Spiel-Logik bleibt unverändert.

## Maße
Einheiten: k = Kachel. Entwurf hatte 48 px je Kachel; Spiel TILE = 40 Spiel-px; gemalter Hintergrund rechnet in Entwurfs-Einheiten `U = PAINTED_STYLE.unit = 57` (Umrechnung: `wert_U = k * 57`, Entwurf-px-Längen `* 57/48 = 1,1875`). Alle Lagen unten in k, Feld ab (0,0).

**Fest (nicht ändern):** `MAPS.graveyard.waypoints`, `graveyards` (tiles, waypoints), `obstacles` [[6,7],[13,11],[18,4]], `graveMounds` [[6,1,'up'],[3,7,'left'],[13,8,'up']], `flagTiles` [[0,2]], Bauplatzzahl. Grabhügel zeichnet weiter `src/render-digger.js` (moundPlace Z.146-151, SIDE_ROT left = -90: Hügel bei (3,7) zeigt nach links, Fuß x = 3,5 - 0,32 = 3,18 k, y = 7,5 k). Stimmt mit dem Entwurf überein, keine Änderung.

**Flächen (aus den Daten abgeleitet, nicht hart kodieren):**
- Friedhof-Fläche F = Friedhofkacheln ∪ Nebenweg-Kacheln ohne Hauptweg-Kacheln. F1 = (12..14, 2..4) ∪ (10,3),(11,3); F2 = (0..2, 12..13) ∪ (3..6,13),(6,12).
- Umriss F1 (k): (10,3)(12,3)(12,2)(15,2)(15,5)(12,5)(12,4)(10,4). Umriss F2: (0,12)(3,12)(3,13)(6,13)(6,12)(7,12)(7,14)(0,14).
- Zaun: auf jeder Umrisskante, deren Nachbar bebaubar ist, um d = 0,15 k nach innen versetzt (Gehrung). Keine Zaunkante am Feldrand (F2 links, unten: Friedhof läuft in den Rand) und an Torkanten (Nachbar = Hauptweg).
  - F1 Zaunzug: (10,1 3,15)(12,15 3,15)(12,15 2,15)(14,85 2,15)(14,85 4,85)(12,15 4,85)(12,15 3,85)(10,1 3,85). Tor: x = 10,1, y 3,15..3,85.
  - F2 Zaunzug A: (0 12,15)(2,85 12,15)(2,85 13,15)(6,15 13,15)(6,15 12,1). Zug B: (6,85 12,1)(6,85 14). Tor: y = 12,1, x 6,15..6,85.
- Moos-Allee (statt Nebenweg-Strich): F1 Linie (9,8 3,5)→(12,6 3,5); F2 Linie (2,7 13,5)→(6,5 13,5)→(6,5 11,8). Breite 0,625 k.
- Laternen (Fuß, Höhe 0,42 k, ganz auf F): F1 (10,2 3,48) und (10,2 3,98); F2 (6,2 12,55) und (6,8 12,55) gespiegelt (Lampe zeigt zur Tormitte).
- Gruft F1: Fuß (14,1 3,75), Höhe 1,35 k, Breite 1,26 k. F2 ohne Gruft (wie Entwurf).
- Gräber (Fuß; h = Kopfstein 0,55 k, Steinkreuz 0,5 k, Holzkreuz 0,42 k, kleines Holzkreuz 0,36 k):
  - F1 Reihe A y 2,85: Kopfstein 12,55; Steinkreuz 13,15. Reihe B y 3,85: Kopfstein 13,15. Reihe C y 4,75: Kopfstein 12,5; Steinkreuz 13,1; Kopfstein 13,7; Steinkreuz 14,3.
  - F1 Allee: Holzkreuze y 3,97 bei x 10,55 / 11,05 / 11,55; kleine Holzkreuze y 3,52 bei x 10,8 / 11,3.
  - F2 Reihe A y 12,85: Steinkreuz 0,4; Kopfstein 1,0; Steinkreuz 1,6; Kopfstein 2,25. Reihe B y 13,85: Kopfstein 0,5; Steinkreuz 1,1. Allee: Holzkreuze y 13,95 bei x 3,4 / 4,0 / 4,6 / 5,2.
  - Neigung je Figur -4..+4 Grad (fest aus rng der Karte).
- Hindernisse: (18,4) Kapellenruine (Fuß wie Fels: cy+16 U, Höhe 1,05 k, Breite 0,85 k, Maßstab 0,7); (6,7) kahler Baum `gnarl` (Fuß wie Baum: cy+26 U, Maßstab 0,4, Höhe 1,2 k); (13,11) Fels wie heute.
- Rand: Randbäume Stamm UND Krone ganz im Rand (Entscheidung: Überhang ins Feld 0 statt 0,3 k, beide Looks), Anteil besetzter Plätze 0,55 (heute 0,85), 35 % Tannen, 65 % `gnarl`. Keine Klippen-Änderung, Burg und Fahne wie heute.
- Nebel: Friedhofsnebel geclippt auf F: F1 (13,3 4,9 rx 2,1 k), (11,0 3,75 rx 1,45 k); F2 (2,5 13,8 rx 2,3 k), (5,8 13,8 rx 1,45 k); ry = 0,32·rx, Blur σ 9 U, Deckkraft 0,18 (Albtraum 0,13). Nebelband im Rand: oben Mitte (6,25 k, -0,62 k) rx 7,9 k ry 0,54 k; rechts (20,62 k, 9,6 k) rx 0,6 k ry 4,2 k; Deckkraft 0,16 (Albtraum 0,12), darf als Bodenlicht höchstens 0,3 k ins Feld.
- Handy 844x390 (≈19 px je Kachel): Zaunlatten 0,25 k ≈ 4,7 px, Laternen ≈ 8 px; keine eigene Handy-Fassung (Bild wird gerastert, gleicher Inhalt).

## Tokens
Bestehende Werte (TOKENS.md) und Änderungen. Neue Einträge für `docs/design/system/tokens.json` im vorhandenen Format `{ "name", "value", "usage" }`, usage-Präfix "Karte Nachtfriedhof B (B-???): …".

| Teil | Token | Wert |
|---|---|---|
| Boden normal 1..3 | `map-graveyard-1..3` | ändern: #6a7a5c, #56664e, #46564a (heller, Kontrast) |
| Boden-Flecken / Licht | painted.mottle / lit | [0,14 0,18 0,14] Deckkraft 0,6 / [0,8 0,86 1] Deckkraft 0,18 |
| Mondlicht, Nebel, Pfützen-Glanz | `map-graveyard-light` | #c8d6ff |
| Kontur aller Figuren | `ink` | #2b1a10 |
| Friedhof-Boden | `map-graveyard-yard` | ändern: #3a4a3a |
| Gruft-Tür | `map-graveyard-door` | #1a1412 |
| Laterne, Kapellenfenster | `map-graveyard-lantern` | #ffd27a |
| Grabstein hell/dunkel | `nm-grave-a` / `nm-grave-b` | #aab0c8 / #5a5f78 |
| Gruft hell/dunkel | `nm-crypt-a` / `nm-crypt-b` | #8a8ea8 / #4a4c66 |
| Randbaum Rinde dunkel/hell | `nm-bark-grey-b` / `nm-bark-grey-a` | #2a2a40 / #5e5e7c |
| Tanne | `map-graveyard-pine-1..4` | bleiben |
| Tupfen 1, 3 | `map-graveyard-pine-3`, `map-graveyard-dot-3` | #2e4636, #e6d27a |
| Albtraum Boden 1..3 | `nm-graveyard-1..3` | ändern: #463a50, #3a3046, #2a2232 |
| Albtraum Friedhof-Boden | `nm-graveyard-yard` | #241c2a (bleibt) |
| Albtraum Blutpfütze | `nm-graveyard-pool` | #2a0f14 |
| Albtraum Gruft-Glut, Kapellenfenster | `nm-eye-red` | #ff3a3a |
| Albtraum Laternen | `nm-eye-ember` | #ffb02a |
| Albtraum Nebel | `nm-eye-rune` | #e6b8ff |
| Albtraum Funken (Tupfen 3) | `nm-rune-violet` | #c58aff |
| Albtraum Mondlicht | `nm-rune-deep` | #8a4aff |
| Albtraum Rinde dunkel/hell | `nm-graveyard-3`-Wert #1a1420 (alt) / `nm-graveyard-grave-b` (neu) | #1a1420 / #4a3e56 |

- neu: `map-graveyard-mud-edge` = #4a3a28, Moorweg Rand (ersetzt map-graveyard-path-edge)
- neu: `map-graveyard-mud-core` = #3a2a1c, Moorweg Fläche
- neu: `map-graveyard-mud-wet` = #2b1a10, nasse Spurrinnen (Deckkraft 0,55)
- neu: `map-graveyard-mud-clod` = #6a5038, Erdklumpen-Striche
- neu: `map-graveyard-mud-root` = #1c2420, Wurzel außen (ersetzt map-graveyard-path-groove)
- neu: `map-graveyard-mud-root-light` = #5e4a34, Wurzel innen
- neu: `map-graveyard-mud-puddle` = #2a3448, Pfütze
- neu: `map-graveyard-tuft-2` = #3e5440, Grasfransen und Tupfen 2
- neu: `map-graveyard-aisle` = #5e7458, Moos-Allee
- neu: `map-graveyard-aisle-tuft` = #9ab896, helle Halme auf der Allee
- neu: `map-graveyard-fence` = #1a1412, Eisenzaun, Pfosten, Torbogen-Kontur
- neu: `map-graveyard-fence-tip` = #5a5f78, Zaunspitzen, Pfosten-Glanz, Torbogen
- neu: `map-graveyard-cross` = #8a6a48, Holzkreuz; `map-graveyard-cross-dark` = #4a3a28, Holzmaserung
- neu: `map-graveyard-roof` = #3e3a58, Dach Gruft und Kapelle
- neu: `map-graveyard-moss` = #5a7a5a, Moos an Gruft, Kapelle, Fels; `map-graveyard-moss-stone` = #5a7a6a, Moos am Grabstein
- neu: `map-graveyard-stone-light` = #e8ecf8, Glanzstrich auf Stein (Deckkraft 0,45-0,5)
- neu: `map-graveyard-hollow` = #0c0814, Astloch im kahlen Baum
- neu: `map-graveyard-bark-light` = #8a8ab0, Glanz am Stamm (Deckkraft 0,5)
- neu: `nm-graveyard-mud-edge` = #4a3036 (ersetzt nm-graveyard-path-edge); `nm-graveyard-mud-core` = #1a0e14 (Entwurf #2a1a20, dunkler gesetzt: Kontrast zu nm-graveyard-2 1,51:1 statt 1,33:1); `nm-graveyard-mud-wet` = #0c060a; `nm-graveyard-mud-clod` = #5a3a40; `nm-graveyard-mud-root` = #120c16 (ersetzt nm-graveyard-path-groove); `nm-graveyard-mud-root-light` = #4a3036; `nm-graveyard-puddle-glint` = #ff6a5a (roter Glanz der Blutpfütze)
- neu: `nm-graveyard-aisle` = #3e3446; `nm-graveyard-fence` = #120c16; `nm-graveyard-fence-tip` = #5a2030 (rostrote Spitzen, ersetzt nm-graveyard-yard-edge); `nm-graveyard-cross` = #5a4048; `nm-graveyard-cross-dark` = #2a1a20
- neu: `nm-graveyard-grave-a` = #9a8a9a; `nm-graveyard-grave-b` = #4a3e56 (auch Rinde hell); `nm-graveyard-crypt-a` = #7a6e86 (crypt-b = nm-graveyard-2); Dach = `nm-graveyard-3`
- entfällt (nicht mehr gezeichnet): `map-graveyard-path-earth`, `-path-mid`, `-path-dot`, `-yard-edge`, `-dot-1`, `nm-graveyard-path-earth`, `-path-mid`, `-path-dot` (Rückfall-Canvas, siehe Zustände: dort Werte durch mud-* ersetzen).

Palette-Schlüssel (`MAPS.graveyard.theme.painted`, flacher Merge in `paletteFor`; Albtraum überschreibt `mud`, `yard`, `figs` als ganze Objekte):
```js
pathKind: 'mud', maxOverhang: 0, treeChance: 0.55, pineShare: 0.35, leafy: 'gnarl',
ground: ['#6a7a5c', '#56664e', '#46564a'], mottle: [0.14, 0.18, 0.14], mottleOpacity: 0.6, lit: [0.8, 0.86, 1], litOpacity: 0.18,
sun: ['#c8d6ff', '#c8d4f0'], dotKind: 'tuft', dots: ['#3e5440', '#2e4636', '#e6d27a'], dotChance: 0.22,
trunk: ['#2a2a40', '#5e5e7c'],
mud: { edge: '#4a3a28', core: '#3a2a1c', wet: '#2b1a10', clod: '#6a5038', root: ['#1c2420', '#5e4a34'], puddle: ['#2a3448', '#c8d6ff'], tuft: ['#3e5440', '#2e4636'] },
yard: { ground: '#3a4a3a', aisle: '#5e7458', aisleTuft: '#9ab896', aisleFlower: '#e6d27a', fence: ['#1a1412', '#5a5f78'], grave: ['#aab0c8', '#5a5f78'],
        crypt: ['#8a8ea8', '#4a4c66'], roof: '#3e3a58', door: '#1a1412', doorGlow: null, lantern: '#ffd27a', cross: ['#8a6a48', '#4a3a28'],
        moss: '#5a7a5a', mossStone: '#5a7a6a', stoneLight: '#e8ecf8', fog: '#c8d6ff', fogAlpha: 0.18 },
obstacleShapes: { '18,4': ['chapel', 0.7], '6,7': ['gnarl', 0.4] },
```
Albtraum (`src/nm-maps/graveyard.js` painted):
```js
ground: ['#463a50', '#3a3046', '#2a2232'], mottle: [0.16, 0.12, 0.2], lit: [0.7, 0.55, 0.9], litOpacity: 0.14, sun: ['#8a4aff', '#c58aff'],
dotKind: 'tuft', dots: ['#1a1420', '#2a2232', '#c58aff'], dotChance: 0.15, pineShare: 0.35, leafy: 'gnarl',
trunk: ['#1a1420', '#4a3e56'], pine: ['#120c16', '#2a2232', '#2a2232', '#4a3e56'],
mud: { edge: '#4a3036', core: '#1a0e14', wet: '#0c060a', clod: '#5a3a40', root: ['#120c16', '#4a3036'], puddle: ['#2a0f14', '#ff6a5a'], tuft: ['#2a2232', '#1a1420'] },
yard: { ground: '#241c2a', aisle: '#3e3446', aisleTuft: '#8a6aa8', aisleFlower: '#c58aff', fence: ['#120c16', '#5a2030'], grave: ['#9a8a9a', '#4a3e56'],
        crypt: ['#7a6e86', '#3a3046'], roof: '#2a2232', door: '#2a0f14', doorGlow: '#ff3a3a', lantern: '#ffb02a', cross: ['#5a4048', '#2a1a20'],
        moss: '#5a2030', mossStone: '#5a2030', stoneLight: '#e8ecf8', fog: '#e6b8ff', fogAlpha: 0.13 },
```

## Formen/SVG
Neues Modul `src/painted-graveyard.js` (reine Funktionen, kein DOM; Formen in Entwurfs-Einheiten wie render-painted.js). Figuren im Friedhof: Ursprung = Fußpunkt (0,0), Inhalt nach oben; Platzierung `translate(x·U y·U) rotate(neigung) scale(s)`, s = Zielhöhe·U / Formhöhe. `c` = Palette, `Y` = c.yard, `OL` = ink.

**Moorweg** (statt der Schichten Z.551-566 in buildPaintedSvg, wenn `c.pathKind === 'mud'`), d = nur Hauptweg (`paths.slice(0, entranceCount)`, `reach()` wie heute), `stroke-linejoin="round"`, Gruppe `<g class="path">`:
```
<g filter="url(#p-wob)">
  <path d stroke="rgba(6,4,14,.3)" stroke-width="69" transform="translate(0,4.75)"/>
  <path d stroke="#2b1a10" stroke-width="64"/>            <!-- ink -->
  <path d stroke="${M.edge}" stroke-width="59.4"/>
  <path d stroke="${M.core}" stroke-width="47.5"/>
  <path d stroke="${M.wet}" stroke-width="16.6" opacity=".55" transform="translate(-8.3,0)"/>
  <path d stroke="${M.wet}" stroke-width="16.6" opacity=".55" transform="translate(8.3,0)"/>
</g>
<path d stroke="${M.clod}" stroke-width="3.1" stroke-dasharray="3.6 20.2" stroke-linecap="round" opacity=".8" transform="translate(0,-10.7)"/>
<path d stroke="${M.clod}" stroke-width="2.6" stroke-dasharray="2.4 27.3" stroke-linecap="round" opacity=".7" transform="translate(3.6,10.7)"/>
```
Danach je Wegkachel (Spalten 0..19) aus `rng(mapId)`, Lagen in `scene.mud` (Test):
- 9 Pfützen: Mitte (c + 0,29 + rnd·0,42, r + 0,29 + rnd·0,42) k; `<ellipse rx="10.7..17.8" ry="5.9..8.3" fill="${M.puddle[0]}" stroke="${OL}" stroke-width="1.9"/>` + Glanz `M x-5.9 y-1.8 q4.75 -2.4 10.7 -1.2` stroke M.puddle[1] w 2.4 opacity .75 round.
- 26 Wurzeln vom Wegrand (±0,5 k quer zur Laufrichtung) nach innen: `M x y q a b c d` mit a 4,75..11,9, b ∓9,5, c 2,4..14,3, d ∓(14,3..21,4) (waagrechter Weg; senkrecht x/y getauscht); zwei Striche: M.root[0] w 5.9, darüber M.root[1] w 2.6, round.
- 170 Grasfransen an Wegkanten, deren Nachbar weder Hauptweg noch Nebenweg ist: Fuß 0,52 k von der Kachelmitte zur Kante, längs ±0,46 k, +4,75 nach unten; `M x y q-2.4 -7.1 -7.1 -9.5 M x y q0 -8.3 1.2 -13 M x y q2.4 -7.1 7.1 -9.5` stroke M.tuft[0|1] w 2.4 opacity .85 round.
- Sperrzone: kein Pfützen-, Wurzel- oder Fransenpunkt näher als 0,55 k am Fuß eines Grabhügels (moundPlace). Wegenden: nichts in Spalte < 0 oder > 19.

**Friedhof-Fläche** (ersetzt yardSvg Z.601-616, vor dem Weg gemalt): `<g class="yard">` Polygon F1/F2 (Umriss oben) fill Y.ground; darüber `<rect … filter="url(#p-mot)" opacity=".35" clip-path="url(#p-gy-clip)"/>` (clipPath = beide Polygone).
**Moos-Allee** `<g class="aisle" filter="url(#p-wob)">`: Linien oben, stroke Y.aisle w 35.6, linecap/linejoin round. Danach 40 Halme (Form Grasfranse, Y.aisleTuft) und 10 Punkte r 2.85 fill Y.aisleFlower stroke ink 1.2 zufällig auf Nebenweg-Kacheln (x c+0,12..0,88, y r+0,3..0,92).
**Zaun** `<g class="fence">` je Zaunzug (Punkte p):
```
<path d="M p…" fill="none" stroke="rgba(6,4,14,.35)" stroke-width="7" transform="translate(0,4.75)"/>
<path d="M p…" fill="none" stroke="${Y.fence[0]}" stroke-width="14.25" stroke-dasharray="2.85 6.65" stroke-linejoin="miter"/>   <!-- Latten -->
<path …  stroke="${Y.fence[0]}" stroke-width="3.1"/> zweimal, quer zur Kante um ±3.6 versetzt                                  <!-- Holme -->
<path …  stroke="${Y.fence[1]}" stroke-width="1.2" stroke-dasharray="1.66 7.84"/> quer um -7.7 versetzt                        <!-- Spitzen -->
je Eckpunkt: <circle r="6.5" fill="${Y.fence[0]}" stroke="${OL}" stroke-width="1.9"/><circle cx="-1.4" cy="-1.8" r="1.9" fill="${Y.fence[1]}"/>
```
**Torbogen** `<g class="gate">` von Pfosten A nach B, Kontrollpunkt Tormitte + 0,46 k Richtung Hauptweg: `<path d="M A Q K B" stroke="${OL}" stroke-width="7.1" fill="none"/><path … stroke="${Y.fence[1]}" stroke-width="2.4"/>`.
**Laterne** `<g class="lantern">`, Form-Höhe 36, s = 0,42·57/36 = 0,665 (F2 rechts zusätzlich scale(-1,1)):
```
<circle cx="0" cy="-34" r="30" fill="url(#p-gy-lamp)"/>  <!-- Lichthof: radial Y.lantern .55 → .18 (50 %) → 0 -->
<ellipse rx="8" ry="2.5" fill="rgba(6,4,14,.4)"/>
<path d="M-2 0 V-30 H2 V0 Z" fill="#2a2a40" stroke="${OL}" stroke-width="2"/>
<path d="M0 -30 Q8 -32 8 -26" fill="none" stroke="${OL}" stroke-width="2.4"/>
<path d="M4 -26 H12 L11 -16 H5 Z" fill="${Y.lantern}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>
<path d="M4 -26 L8 -30 L12 -26" fill="#2a2a40" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>
```
**Kopfstein** (Formhöhe 78, s = 0,55·57/78 = 0,40):
```
<ellipse rx="15" ry="3.5" fill="rgba(6,4,14,.4)"/><g transform="translate(-30,-78)">
<path d="M0 78 Q30 66 60 78 Z" fill="${Y.cross[1]}" stroke="${OL}" stroke-width="2.5"/>
<path d="M12 76 V34 Q12 10 30 10 Q48 10 48 34 V76 Z" fill="url(#p-gy-grave)" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M18 70 V36 Q18 20 28 16" stroke="${Y.stoneLight}" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>
<path d="M22 40 H38 M22 48 H36" stroke="${OL}" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>
<path d="M12 74 Q18 68 24 74 M38 74 Q44 70 48 74" stroke="${Y.mossStone}" stroke-width="3" fill="none" stroke-linecap="round"/></g>
```
**Steinkreuz** (Formhöhe 60, s = 0,475): `<ellipse rx="13" ry="3" fill="rgba(6,4,14,.4)"/><g transform="translate(-20,-60)"><path d="M16 58 V26 H6 V16 H16 V4 H24 V16 H34 V26 H24 V58 Z" fill="url(#p-gy-grave)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M19 52 V20 M9 20 H16" stroke="${Y.stoneLight}" stroke-width="2.2" opacity=".5"/><path d="M4 60 Q20 52 36 60 Z" fill="${Y.cross[1]}" stroke="${OL}" stroke-width="2.2"/></g>`
**Holzkreuz** (Formhöhe 40, s = 0,6; klein 0,51): `<ellipse rx="9" ry="2.5" fill="rgba(6,4,14,.4)"/><g transform="translate(-12,-40)"><path d="M10 40 V4 H14 V40 Z M2 13 H22 V18 H2 Z" fill="${Y.cross[0]}" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/><path d="M11.5 36 V8" stroke="${Y.cross[1]}" stroke-width="1.4"/></g>`
**Gruft** (Formhöhe 128, s = 1,35·57/128 = 0,60), `<g class="crypt">`:
```
<ellipse rx="56" ry="7" fill="rgba(6,4,14,.45)"/><g transform="translate(-60,-128)">
<path d="M10 128 V54 H110 V128 Z" fill="url(#p-gy-crypt)" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
<path d="M10 74 H110 M10 96 H40 M80 96 H110 M10 112 H34 M86 112 H110" stroke="${Y.crypt[1]}" stroke-width="2"/>
<path d="M2 58 L60 14 L118 58 Z" fill="${Y.roof}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
<path d="M14 52 L60 20" stroke="${Y.crypt[0]}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
<path d="M54 40 H66 M60 32 V48" stroke="${Y.grave[0]}" stroke-width="3.5" stroke-linecap="round"/>
<path d="M42 128 V92 a18 20 0 0 1 36 0 V128 Z" fill="${Y.door}" stroke="${OL}" stroke-width="3"/>
[nur Albtraum: <path d="M46 128 V94 a14 16 0 0 1 28 0 V128 Z" fill="${Y.doorGlow}" opacity=".5"/><ellipse cx="60" cy="128" rx="34" ry="8" fill="url(#p-gy-red)"/>]
<path d="M18 128 V60 M102 128 V60" stroke="${OL}" stroke-width="7"/><path d="M18 128 V60 M102 128 V60" stroke="${Y.crypt[0]}" stroke-width="3"/>
<path d="M14 126 Q24 116 32 126 M90 126 Q98 118 108 126" stroke="${Y.moss}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
```
**Kapellenruine** CHAPEL `{ w: 68, h: 86 }` (Fuß (34,84), für figure()/place(), Art 'chapel' in `scene.rocks`):
```
<ellipse cx="34" cy="84" rx="30" ry="6" fill="rgba(6,4,14,.45)"/>
<path d="M6 84 V36 L34 10 L62 36 V84 Z" fill="url(#p-gy-crypt)" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M6 36 L34 10 L50 24 L44 30 L40 26 L34 34 Z" fill="${Y.roof}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M62 36 L56 32 L58 44 L52 48 L62 60" fill="${c.ground[2]}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M24 84 V58 a10 12 0 0 1 20 0 V84 Z" fill="${Y.door}" stroke="${OL}" stroke-width="3"/>
<circle cx="34" cy="40" r="6" fill="${Y.doorGlow ?? Y.lantern}" stroke="${OL}" stroke-width="2.4"/><path d="M34 34 V46 M28 40 H40" stroke="${OL}" stroke-width="1.6"/>
<path d="M10 80 Q16 72 22 80 M48 80 Q54 74 60 80" stroke="${Y.moss}" stroke-width="4" fill="none" stroke-linecap="round"/>
```
**Kahler Baum** GNARL `{ w: 72, h: 107 }` (Fuß bei x 36, y 105.6), in TREE_SHAPES als 'gnarl'; Albtraum zusätzlich `eyeGnarl = { ...GNARL, eyes: [[35.4, 82.2]] }` (Augen zeichnet die Bewegungsschicht blink, nicht das SVG). Inhalt `<g transform="scale(.6)">…</g>`:
```
<ellipse cx="60" cy="176" rx="46" ry="8" fill="rgba(6,4,14,.4)"/>
ÄSTE = ['M56 112 C44 98 30 94 20 78 C14 68 18 58 10 50','M58 98 C60 78 52 64 58 46 C62 34 54 24 60 12','M64 106 C78 94 92 92 100 76 C106 64 116 62 114 50',
        'M20 78 C12 80 6 74 8 68','M100 76 C110 80 116 74 112 68','M58 46 C48 42 44 34 46 28','M60 64 C70 58 74 50 80 48']
je Ast: <path d stroke="${OL}" stroke-width="12" fill="none" stroke-linecap="round"/><path d stroke="${c.trunk[1]}" stroke-width="6.5" …/>
Wurzeln: d="M44 174 C34 168 26 172 18 176 M76 174 C86 168 94 172 102 176" stroke ink 9, darüber c.trunk[1] 4.5, round
Stamm: <path d="M42 176 C50 160 52 140 50 122 C48 108 50 98 58 92 C66 98 70 108 68 122 C66 140 70 160 80 176 Z" fill="url(#p-gy-bark)" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>
Glanz: <path d="M54 168 C56 150 55 132 56 116" stroke="#8a8ab0" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>
Astloch: <ellipse cx="59" cy="138" rx="6" ry="8" fill="#0c0814" stroke="${OL}" stroke-width="2.5"/> (eyeGnarl: rx 8.5 ry 11.5)
```
**Defs** (über `defs(c, box, extra)`, nur wenn `c.pathKind === 'mud'`): `p-gy-grave` (linear x Y.grave[0]→[1]), `p-gy-crypt` (Y.crypt[0]→[1]), `p-gy-bark` (c.trunk[1]→c.trunk[0]), `p-gy-lamp` (radial, Y.lantern .55/.18/0), `p-gy-red` (radial #ff3a3a .55→0), `p-gy-blur` (feGaussianBlur σ 9), `p-gy-clip` (beide Polygone).
**Nebel**: `<ellipse … fill="${Y.fog}" opacity="${Y.fogAlpha}" filter="url(#p-gy-blur)" clip-path="url(#p-gy-clip)"/>` (Friedhof), Nebelband ohne Clip.
**Reihenfolge**: Boden → Friedhof-Fläche → Allee → Moorweg → Pfützen/Wurzeln/Fransen → Zaun → Torbogen → Nebel → Tupfen → p-sun/Korn → nach Fußpunkt sortiert: Gräber, Gruft, Laternen, Hindernisse, Randbäume → Burg, Fahne. Keine Vignette (normal: `vignette-field`/`vignette-frame` für graveyard weglassen; Albtraum wie heute ohne).

## Zustände
- **Normal**: alles statisch im gerasterten Bild (keine Bewegung, kein Puls).
- **Albtraum** (`look 'nightmare'`): Palette oben; Gruft-Tür glüht, Kapellenfenster #ff3a3a, Laternen #ffb02a, Blutpfützen mit rotem Glanz, rostrote Zaunspitzen, violette Funken nur als Tupfen-Farbe 3 (dotChance 0,15). Entfällt gegenüber heute: Glutrisse (CRACKS), Gruften im Randwald, frame.small, Klippen bleiben aus (`noCliffs`). `frame.big: ['gnarl', 'gnarl', 'pine', 'eyeGnarl']`. Bewegung (Summe Desktop 10, Handy 8): `pulse` [1,1] #ff3a3a at DOORS = [[14,1·40, 3,55·40]] = [[564, 142]]; `pulse` [4,2] #ffb02a at LANTERNS (Lampenmitte = Fuß + (0,09 k, -0,25 k): (10,29 3,23)(10,29 3,73)(6,29 12,3)(6,71 12,3) k, mal 40 in Spiel-px); `blink` [3,3] #ff3a3a (nur Augen aus eyeGnarl im Rand); `fog` [2,2] #e6b8ff alpha [0,1 0,16].
- **Skelett-Trupp** (graveyardGlow, render-fx.js Z.336-357, fx-system.js Z.288-296): unverändert; Schein und Rechteck liegen auf der Friedhoffläche. Nett, nicht Pflicht: Rand statt strokeRect am Zaunzug.
- **reduced motion**: Albtraum-Bewegung wie heute (render-nightmare.js steht still); normal ohnehin statisch.
- **Rückfall bis das Bild gerastert ist** (render.js Z.281-293, drawPathStyled Z.364-366): `theme.path` auf `{ main: '#3a2a1c', edge: '#4a3a28', outline: '#2b1a10', mid: '#3a2a1c', fringe: '#3e5440', fringeAccent: '#e6d27a', groove: '#1c2420' }`, `theme.ground.base` '#56664e' (kurz sichtbar, kein Sprung von hell auf dunkel).
- **Handy** 844x390 / 390x844: gleiches Bild, kleiner gerastert.
- Barrierefreiheit: Friedhof nicht nur über Farbe erkennbar (Zaun, Kreuze, Gruft); bebaubar = Boden ohne Figuren.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` Z.457-519 (`MAPS.graveyard`; theme Z.471-517, painted Z.503-513, path Z.514) | nur `theme`: painted wie oben, `yard` neu, `path`/`ground.base` Rückfall-Farben; Daten oben unverändert. Kommentar Z.455-456 aktualisieren. |
| `src/painted-graveyard.js` (neu) | Formen GNARL, CHAPEL, Kopfstein, Kreuze, Gruft, Laterne, Zaun, Tor; `graveyardScene(map, rnd)` (Flächen, Zaunzüge, Figuren mit box, mud-Lagen), `graveyardSvg(scene, c)` |
| `src/render-painted.js` buildPaintedScene Z.159-341 | Z.165-166: bei `pal.pathKind === 'mud'` nur Hauptwege in `scene.paths`; Z.222-231 `scene.yards` aus graveyardScene; Z.273-301: `pal.treeChance`, `pal.maxOverhang` statt P.*; Z.304-318: `pal.obstacleShapes` vor obstacleKind; Z.49-56: 'gnarl' in TREE_SHAPES |
| `src/render-painted.js` buildPaintedSvg Z.489-600, yardSvg Z.601-616 | Z.549-566: mud-Zweig statt Wegschichten, yardSvg ersetzt; Vignette für graveyard aus; defs extra |
| `src/nm-maps/graveyard.js` Z.1-68 | painted Z.38-51 neu, CRACKS/svgOver Z.17-35 entfernen, DOORS Z.27 neu (eine Gruft), shapes eyeGnarl, frame Z.52-58, obstacle Z.59 (`chapel`/`gnarl`), motion Z.63-67 |
| `src/render-digger.js`, `src/game.js`, `src/path.js` | keine Änderung |
| `docs/design/system/tokens.json`, `TOKENS.md` | Tokens oben (Orchestrator) |
IDs/Klassen, die bleiben: `class="path"` (eine Gruppe), `class="yard"`, `class="crypt"`, `class="castle"`, `class="flag"`, `#ground`; e2e-IDs unberührt.

## Tests
Bleiben unverändert grün (prüfen): `tests/painted.test.js` Z.41 "kein Baum, Fels … auf bebaubarer Kachel" (Kapelle in rocks, gnarl in trees; ≥ 31 Randbäume bei treeChance 0,55, sonst Wert erhöhen), Z.69 Burg/Fahne, Z.154 Tupfen, Z.275 Bauplatzzahl, Z.436/452 Albtraum; `tests/render.test.js` Z.2695 Grabhügel; `tests/decor.test.js` Z.614; Endlos-/Spiel-Tests (keine Datenänderung).
Optik-Tests, die sich ändern dürfen (Regel 2, im PR nennen):
- `tests/painted.test.js` Z.295 "mehrere Wege als ein Weg": sucht `stroke-width="86"`; Moorweg hat 69/64 → für graveyard die äußerste Schicht des Moorwegs prüfen, Teilstücke = scene.paths.length (= 1).
- `tests/painted.test.js` Z.524 B-212: 4 Grabsteine je Fläche, 2 Gruften, gestrichelter Rand `#2c3a30 … 18 15` → ersetzen durch die Zählungen unten.
- `tests/render.test.js` Z.2623 B-216: `ground[1] === '#2a2232'` → '#3a3046'; CRACKS 6-8 → entfällt; blink `count[0] === 5` → 3; `frame.big.includes('eyeTree')` → 'eyeGnarl'. DOORS-Prüfung (nicht bebaubar) bleibt.
Neue Tests (`tests/painted.test.js`, Block "Nachtfriedhof B", beide Looks):
- Jede Friedhof-Figur (Grab, Kreuz, Gruft, Laterne ohne Lichthof, Zaunpfosten, Zaunzug ±7,1 U) ragt höchstens 0,5 Spiel-px in eine bebaubare Kachel (`toGame(box)`, `depth()`, `buildableOf`).
- Randbäume graveyard: kein `sc.trees`-Eintrag mit Fuß im Rand schneidet das Feld (depth 0 für alle Feldkacheln).
- `scene.mud`: 9 Pfützen, 26 Wurzeln, alle Punkte auf Hauptweg-Kacheln, keiner < 0,55 k von `moundPlace` der 3 Grabhügel.
- SVG graveyard: 1 × `class="path"` mit 1 Teilstück, 2 × `class="yard"`, 1 × `class="aisle"`, 3 Zaunzüge `class="fence"`, 2 × `class="gate"`, 4 × `class="lantern"`, 1 × `class="crypt"`, Hindernis (18,4) Art 'chapel', (6,7) 'gnarl'; kein `vignette-field`; deterministisch (zweimal gleich); kein `NaN`.
- Kontrast (contrastRatio aus hud.js): mud.core zu ground[1] ≥ 1,5 (normal 2,23, Albtraum 1,51); aisle zu yard.ground ≥ 1,5 (1,85); Albtraum motion-Summe Desktop ≤ 10, Handy ≤ 8, alle pulse-Punkte auf nicht bebaubaren Kacheln.
- Meadow und andere Karten: SVG byte-gleich zu vorher (kein `pathKind`-Einfluss).

## Messbare Abnahme
- Kontrast Wegmitte zu Boden-Stufe 2 ≥ 1,5:1 normal (#3a2a1c/#56664e = 2,23) und Albtraum (#1a0e14/#3a3046 = 1,51), Test oben.
- Keine Friedhof-Figur und kein Randbaum über einer bebaubaren Kachel (Tests oben); Hindernis-Figuren höchstens `maxOverhang` 12 Spiel-px (bestehender Test).
- Kein `stroke-dasharray="18 15"` und keine Nebenweg-Wegschicht mehr im graveyard-SVG.
- Gegner lesbar auf dem Moorweg: Screenshot `#game` 1280x800, Welle mit Totengräber, Nekromantin, Boss auf dem Weg. Risiko: Mantel Totengräber #4a3c34 vs mud-core #3a2a1c Helligkeitsabstand nur 0,07 (brightness, B-072-Maßstab Konturen 0,25). Ist der Totengräber im Screenshot schlecht zu sehen: mud-core auf #241810 (Abstand 0,14, Kontrast zum Boden 2,81) und Mensch fragen.
- Screenshots `#game` 1280x800 und 844x390, normal und Albtraum (4 Bilder) im PR neben `VarianteB.png`/`VarianteBAlbtraum.png` aus dem Entwurf; Abweichungen nur bei den Korrekturen unten.
- Leistung: Hintergrund bleibt einmal je Karte und Maßstab gerastert (render.js paintedCache Z.91ff, rasterizePainted Z.697ff), pro Frame nur drawImage; buildPaintedSvg graveyard in Node < 30 ms; SVG normal ≤ 160 KB (heute 63 KB), Albtraum ≤ 280 KB (heute 260 KB); Albtraum-Bewegung ≤ 10/8 Teile.
- `npm test` und `npm run test:e2e` grün, Konsole ohne Fehler; Kartenvorschau im Kartentisch zeigt das neue Bild (thumbFor, screens.js Z.201, automatisch).

## Korrekturen gegenüber dem Entwurf (bewusst)
- Randbäume des Entwurfs bei (19,2), (0,6), (19,7) lagen im Feld: im Spiel nur im Rand, Überhang 0.
- Grabreihen ragten in Zeile 1 bzw. 11, Allee-Kreuze in (10,4),(11,4),(3..5,12), Laternen in (10,4),(5,12),(7,12): Lagen und Größen oben so gesetzt, dass alles auf F bleibt.
- Albtraum-Augen bei (1,4),(18,6),(11,13) im Feld: entfallen, nur 3 Augenpaare in Randbäumen.
- Kapelle 1,4 k breit → 0,85 k auf (18,4); Nebel auf F geclippt; Albtraum-Wegkern dunkler (Kontrast).
