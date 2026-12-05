# Karte-Bergwerk-Albtraum (B-287): Albtraum-Look der Zwergenmine, Variante A "Mondnacht, Kristallschein" – verlassene Mine bei Nacht, Licht nur von Kristallen, Erzadern und grünlichen Grubenlaternen, Geister-Zwerge, Augen tief in den Stollen
Fläche: https://claude.ai/artifact/VqZn7kT4pfFTkE1mmTScE4#artboard-Karte-Bergwerk-Albtraum (Tweaks: Dunkelheit „1 Dämmerung“, Geister „mittel“, Augen „an“). Brief: `docs/design/briefs/bergwerk-albtraum.md`. Backlog: B-287. Stand: main@475354c.

Entscheidung Mensch (05.12.): Variante A, Dunkelheit Stufe 1 = **keine Abdunkel-Fläche**, die Nacht steckt ganz in der Palette.
Koordinaten wie `docs/design/elemente/Karte-Bergwerk.md`: **Rahmen-px** (Bild 900×660, Feld 50..850 × 50..610, Kachel 40, Kachelmitte (c,r) = (70+40c, 70+40r)). Werte < 0 oder > 900 liegen im verbreiterten Rand (`ext`, breite Fenster) und sind bei schmalem Fenster abgeschnitten wie der übrige Außenrand. Weg, Tunnel, Berg, Tore, Siedlung, Festungen, Gong: **unverändert** (gleiche Formen aus `src/painted-mine.js`), nur Farben aus der Palette.

## Maße

### Grundbild
- Alle Formen der Normal-Szene mit der Albtraum-Palette (Abschnitt Tokens), gezeichnet von `mineGroundSvg`, `railPathSvg`, `mineOverSvg`, `mineDefs` usw. – kein neuer Code für die Formen.
- Licht-Farbstich (`sun`/`dusk` der Palette): oben links `nm-mine-moon` (#8ab0d0) Deckkraft 0.16 → Mitte 0 → unten rechts `nm-mine-dusk` (#1a1430) Deckkraft 0.10 (gleiche Deckkräfte wie normal). Keine Vignette, keine Abdunkel-Fläche.
- Fenster der Häuser, Festungen und Felswohnungen dunkel (Palette `eye` = `nm-mine-window` #26202e). Rauch der Schornsteine/Festungen entfällt (verlassen).
- Seilbahn steht still: Kübel an ihren Normal-Lagen x 150/330/560/740 am Seil (`ROPE.hang`), Kübel 3 (x 560) um 14° gekippt.

### Licht (sparsam, nur Rand und Bergkacheln, nichts auf Bauplätzen)
Glow = Kreis mit radialem Verlauf (Stopps 0: Deckkraft 0.75, 0.45: 0.28, 1: 0) in der Glow-Farbe, Deckkraft pulsiert lo↔hi (Art `pulse` aus `render-nightmare.js`).
| Lichtinsel | Lage (Rahmen-px) | r | Farbe | lo↔hi, Periode |
|---|---|---|---|---|
| Kristall Berg (vorhanden, `MOUNT_CRYSTALS`) | (600,404) s0.8 · (330,540) s0.8 · (430,520) s0.7 | 34·s, Mitte (x, y−8·s) | `nm-mine-crystal-glow` #5ff0d0 | 0.45↔0.85, 3.6 s für alle Kristalle, Phase je Gruppe zufällig (B-287b, statt 3.6/4.6/5.6 s) |
| Kristallgruppe rechts (vorhanden) | (884,120) s1.1 | 37 | dto. | dto. |
| Kristallgruppen neu im Rand (`crystal(x,y,s,C)` wiederverwenden) | (−48,150) s1.0 · (−36,350) s0.9 · (944,300) s1.0 · (950,540) s0.9 · (470,652) s0.7 · (−56,560) s0.8 | 34·s | dto. | dto. |
| Erzadern (Gipfel 0,2,4,6,10,11,14,15; Startpunkte x0,y0 unten) | Pfad `M x0 y0 l-5 8 l4 5 l-6 9 l3 6` | – | Kern `nm-mine-vein` #ffc860 2 px (Palette `vein`), Schein `nm-mine-vein-glow` #ff9a3a 5 px, Blur 2.2 | Schein 0.35↔0.85, 4.0 s für alle Adern, Phase je Ader zufällig (B-287b, statt 4.0/4.7/5.4 s) |
| Grubenlaternen grün (vorhandene `lantern(x,y,C)`, Körper = Palette `goldA`) | Eingang (9,7): (403,340) · Ausgang (16,7): (729,352) (B-287b: statt 731, sonst Mitte auf der bebaubaren Kachel (17,7)) · Ausgang (4,10): (251,472) · Bergtor (468,34, vorhanden) | 22, Mitte (x, y−4) | `nm-mine-lamp` #9af07a | 0.45↔0.8, 2.6 s, versetzt 0.6 s |
| Letzte Glut Schmiede links | (36,430) | 16 | `nm-mine-ember` #ff7a3a | 0.3↔0.7, 3 s |
| Augen Steinwächter (vorhanden `FIG.eyes`) | (11.6,100) · (32.4,100) | 8, Kern r 2 #bffff0 | `nm-mine-crystal-glow` | 0.2↔0.9, 1.8 s |

Erzadern-Startpunkte (x0,y0) je Gipfel-Index (Formel der Bauvorlage Karte-Bergwerk): 0 (549.2,263.4) · 2 (646,277) · 4 (603,326.2) · 6 (571,366.4) · 10 (351,413.4) · 11 (433.4,410.4) · 14 (341.3,474) · 15 (411,481.4); Punkt r 1.8 `nm-mine-vein-dot` #ffe8a0 bei (x0−4, y0+19).
Laternen hängen an einem Strich `ink` 2 px von (x, y−13) bis (x, y−24). Feld-Kristalle (`FIELD_CRYSTALS_MAX` 3) bekommen die Albtraum-Farbe, **keinen** Glow.

### Grusel und Verfall (nur Rand: x < 50, x > 850, y < 50, y > 610)
- **Spinnweben** `web(x,y,r,a0,a1)` (Formel unten), Strich `nm-mine-web` #d8dce8 0.9 px, Deckkraft 0.55 (Felswohnungen 0.5):
  - Bildecken (bei `ext` an der echten Bildkante): oben links (Ecke, r 70, 0…π/2) · oben rechts (r 70, π/2…π) · unten links (r 60, −π/2…0) · unten rechts (r 60, π…1.5π).
  - Bergtor-Portal: (411,4) r16 0…π/2 · (449,4) r16 π/2…π. Seilbahnmasten: (60,612) r16 0…π/2 · (840,612) r16 π/2…π.
  - Felswohnungen links (r 11, 0…π/2): (10,80) (18,144) (10,208) (18,288) (10,360); rechts (r 11, π/2…π): (890,72) (882,138) (890,216) (882,288) (890,348).
- **Knochen** `bone(x,y,Winkel rad,Länge)` Farbe `nm-mine-bone` #d6ccb8: (−20,628,0.4,16) (−52,640,−0.9,13) (912,590,2.6,16) (955,606,0.3,12) (442,652,0.2,12) (−60,300,1.2,14) (950,380,−0.7,14).
- **Schädel** `skull(x,y)` gleiche Farbe: (−40,612) (936,628) (428,640).
- **Umgekippte Loren** `cartTipped(x,y,Grad)` (Formen von `oreCart` ohne Erz, Palette `gravel`/`rail`): (104,650,−100°) (818,652,95°) (−40,498,170°); verschüttete Kristalle `crystal(x,y,0.35,C)` bei (118,640) (132,646) (95,656), ohne Glow.
- **Werkzeug**: Spitzhacke `pickaxe` (226,656,−15°) (−30,410,60°); Hammer `hammer` (905,470,30°); erloschene Laterne liegend: `lantern`-Form ohne Glow, Körper #3a3440, bei (−26,470) um 80° gedreht.

### Geister-Zwerge (vorhandene Figuren, gleiche Lagen und Bewegungen)
- `mineFigures(C_GHOST)` mit der Geister-Palette (Tokens) statt Umfärben von Strings: Schmied (14,452), Hauer (885,196), Wache (878,430), Hornbläser (498,44), Lore mit Schieber (540,650, Schieber-Versatz −24/+8). Maßstab `DWARF_SCALE` 1.35.
- Deckkraft je Figur 0.54 (= Tweak „mittel“: Gruppe 0.75 × Figur 0.72); Lore + Schieber 0.50 (0.75 × 0.66). Als Konstante `ghostAlpha` in `config.js` (NM_MOTION oder Kartendatei).
- Hof hinter jeder Figur: Ellipse Mitte (0,−14) im Figur-Maßstab, rx 13 ry 18, Verlauf wie Glow in `nm-mine-ghost-halo` #cfefff, Deckkraft 0.5 (Sprite einmal vorrendern).
- Bewegung wie normal (`bob` 2 px, Werkzeug schwingt −35°…25°; Lore `slide` −60…+120 px) aber langsamer: Wippen 3.6–4.8 s, Schwung 2.4–3.3 s, Lore 7 s je Richtung (14 s hin und zurück).

### Stollen-Augen (etwas haust im Berg)
- Je Tor ein Augenpaar tief im Mund, Art `blink` (render-nightmare.js, `NM_MOTION.blink`), Farbe `nm-eye-moss` (#d8ff5a), Ellipse rx 1.9 ry 1.3 (Desktop).
  - Eingang (9,7) Profil, Anker (430,350): Augen (415,364) und (421,364).
  - Ausgang (16,7), Anker (710,350): (707,363) und (713,363). Ausgang (4,10), Anker (230,470): (227,483) und (233,483).
- Glow r 10 `nm-eye-moss` um die Paarmitte, 0.5↔0.9, 3.2 s, Tore versetzt 0.7 s.
- Blinzeln: geschlossen bei 86–94 % der Periode; Periode 5.0 / 6.3 / 7.6 s je Tor.
- **Handy (compact)**: Augen und Glow × 1.5 (rx 2.85 ry 1.95, Glow r 15), Lage unverändert.

### Warnung am Tor (Hinweis vor dem Auftauchen)
- Logik und Werte von B-283 unverändert (`tunnelExitWarnings`, `TUNNEL.warnTime` 0.6 s, `TUNNEL_STYLE`: Tor-Augen 8×5 `gold-light` mit Glow r 18, 6 Staubwolken, Helmlampe).
- Im Albtraum: Staubfarbe `nm-mine-dust` #c8c0d8 mit `ink`-Kontur 1.2 px (statt `stone-b`), Kontrast zu `nm-mine-2` 6,3:1. Die grüne Grubenlaterne am warnenden Ausgang (729,352 bzw. 251,472) wechselt auf `gold-light` #ffe27a, Glow r 30, Flackern 0.3 s (0.2↔1). Die ruhigen Tor-Augen sind im Albtraum dunkel (Palette `eye`), darum hebt sich die Warnung stärker ab als normal.

### Außenrand (breite Fenster, `ext` l/r)
Grundlage ist der vorhandene Außenrand der Normal-Fassung: `terracesSvg(ext, C)` / `rimTerraces(ext)` in `painted-mine.js` (Felsterrassen ab `TERRACES.first` 44 px außerhalb der Bildkante, je `TERRACES.width` 160 px, höchstens `max` 3 je Seite, Deko-Raster `decoStep` 110 px mit Felswohnung, Stolleneingang, Laterne, Felsband). **Formen, Kanten und Deko-Auswahl bleiben**, der Albtraum ändert nur Farben und legt Zusätze darauf. Koordinaten: `a` = Abstand nach außen ab Bildkante (links x = −a, rechts x = 900 + a), `y` in Rahmen-px.
- **Farben automatisch über die Palette:** Terrassenfläche `rock` (#5e4e6e), Lichtkante `rock-light` (#8a7c98), Fußschatten `rock-dark` (#3a2c48) Deckkraft 0.45; Felswohnungen mit dunklen Fenstern (`eye` #26202e); Stolleneingänge `carved`/`wood`; Laternen grün (`goldA` #8ad890). Zwischen Canyonwand (bis x 0 bzw. 900) und erster Terrasse (a < 44) ruhige Fels-Fläche wie normal. Kein Abdunkeln, kein Verlauf zum Bildrand; die Terrassen sind der Übergang.
- **Laternen der Terrassen** (Deko `lamp`): zusätzlich Glow `nm-mine-lamp` #9af07a r 22 um (x, y−4), `pulse` 0.45↔0.8, 2.6 s, Phase aus `hash3(k, j, 50)`.
- **Stolleneingänge der Terrassen** (Deko `adit`, Fuß bei x, y): Augenpaar tief in der Öffnung bei (x−3, y−6) und (x+3, y−6), Art `blink` wie die Stollen-Augen der Tore (`nm-eye-moss`, rx 1.9 ry 1.3, Glow r 10, Periode 5.0 + 1.3·(j mod 3) s; Handy × 1.5).
- **Zusätze je Terrasse k und Rasterzeile j** (gleiches Raster wie die Normal-Deko: y = j·110 + hash3(k,j,·)·60; nur dort, wo die Normal-Deko in dieser Zeile **nichts** gesetzt hat, sonst Zeile überspringen). Zufall `q = hash3(k, j, 40 + sd)` (sd 0 links, 1 rechts), Lage `a = base + jag + 24 + hash3(k, j, 41 + sd)·(width − jag − 48)` mit `base = 44 + 160·k`, `jag` 20:
  | q | Zusatz | Werte |
  |---|---|---|
  | < 0.18 | Kristallgruppe mit Glow | `crystal(x, y, s)`, s = 0.8 + 0.3·hash3(k,j,42); Glow `nm-mine-crystal-glow` r 34·s um (x, y−8·s), 0.45↔0.85, 3.6–5.6 s |
  | 0.18–0.32 | Spinnwebe an der Terrassenkante | Ecke am Kantenpunkt `edge` der Zeile, r 14 + 8·hash3(k,j,43), Fächer nach außen und unten (links a0 = π/2, a1 = π; rechts a0 = 0, a1 = π/2), `nm-mine-web` Deckkraft 0.5 |
  | 0.32–0.42 | Knochen + Schädel | `skull(x, y)` und `bone(x+12, y+6, 0.3, 14)` |
  | 0.42–0.48 | Umgekippte Lore | `cartTipped(x, y, 95)` links bzw. `−100` rechts |
  | ≥ 0.48 | nichts (Rand bleibt ruhig) | – |
- **Geister-Zwerge im Außenrand** (fest, nur gezeichnet, wenn `ext` der Seite ≥ a + 40; Geister-Palette, Deckkraft 0.54, Hof, Bewegung wie die Siedlungs-Geister; Terrassen-Deko im Umkreis 30 px um den Fußpunkt entfällt):
  - links: Hauer mit Hacke (`tool: 'pick'`, `dir: 1`, `lampHelm: true`) bei a 90, y 260 (B-287c, Mensch 05.12.: statt a 124, y 280, damit bei 1920x1080 mit Seitenzone ca. 137 links 2 Geister sichtbar sind; ≥ 40 px Abstand zu den festen Randteilen und zum Schmied) · Wache mit Axt (`tool: 'axe'`, `horns: true`) bei a 140, y 560
  - rechts: Schmied mit Hammer (`tool: 'hammer'`, `dir: -1`) bei a 124, y 240 · Schieber ohne Lore (`tool: 'push'`, `dir: -1`) bei a 130, y 520
  - Kittel/Bart-Index für die Form egal (alles Geisterfarbe).
- **Feste Teile am inneren Außenrand** (a 0–78, aus der Zeichenfläche, sichtbar ab `ext` ≥ 78): Kristalle (−48,150) (−36,350) (−56,560) (944,300) (950,540) mit Glow; Knochen (−52,640) (−60,300) (950,380), Schädel (−40,612); Lore (−40,498,170°); Spitzhacke (−30,410,60°); liegende Laterne (−26,470). Diese Teile gelten für die erste Zone vor den Terrassen; die Terrassen-Regel oben füllt alles weiter außen.
- **Ecken-Spinnweben** sitzen an den echten Bildecken (bei `ext` an (−ext.l, −ext.t), (900+ext.r, −ext.t), (−ext.l, 660+ext.b), (900+ext.r, 660+ext.b)), r 70 oben / 60 unten.
- **Wege und Gleise:** Weg B2 (links, Zeile 12) und A2 (rechts, Zeile 11) enden wie normal an den Festungen; das Gleis unten `M90 654 H810` bleibt. Keine neuen Wege im Außenrand.
- **Anschnitt-Regel (B-287b/c, Mensch 05.12.):** jeder Zusatz im Außenrand (Terrassen-Zusätze, feste Teile der Zone a 0–78, Glows, Stollen-Augen, im Albtraum auch die Terrassen-Deko) erscheint nur, wenn die Seitenzone bis a + 24 px reicht (Geister a + 40), nie angeschnitten am Bildrand (`NM_MOTION.rim.fit`).
- **Ecken frei (B-287b/c):** im Bereich 120 px um die echten Bildecken keine Terrassen-Zusätze, dort nur die Ecken-Spinnweben (`NM_MOTION.rim.corner`).
- **Handy (B-287b):** die Glows der Terrassen (Laternen, Kristalle) pulsieren nur am Desktop; auf dem Handy kein Glow-Puls, die Laternen behalten nur ihr festes Licht der Form (`m-glow`).
- **Dichte-Grenze:** je Terrasse höchstens 3 Glows (Kristall + Laterne zusammen); überzählige Zusätze dieser Terrasse entfallen in Rasterreihenfolge.
- **Oben/unten (`ext.t`/`ext.b`):** keine Zusätze außer den Terrassen der Seiten (laufen schon über `y0`/`y1` hinaus) und den Ecken-Spinnweben.

### Handy quer (844x390)
- Gleiches Bild skaliert; nur die Stollen-Augen × 1.5. Glows behalten Rahmen-px-Radius. Motion-Zähler `count: [desktop, handy]` siehe Formen.

## Tokens
Palette für `src/nm-maps/mine.js` → `painted` (flache Überschreibung, gleiche Schlüssel wie `MAPS.mine.theme.painted`; **`mine` ist verschachtelt und wird beim Mischen ganz ersetzt, darum vollständig mit `dwarf`**):
```js
painted: {
  ground: ['#44485e', '#3a3e54', '#30344a'],            // nm-mine-1..3
  sun: ['#8ab0d0', '#1a1430'],                          // nm-mine-moon, nm-mine-dusk
  path: ['#1e1824', '#2b1a10', '#262030', '#665a74', '#665a74'], // groove, ink, edge, Gleisbett + Mitte = nm-mine-carved-b
  pathDots: ['#5e5866', '#221c24'],
  dots: ['#7a7088', '#3a3040', '#5a5068'],              // nm-mine-pebble-a/b/c
  rock: ['#5e4e6e', '#8a7c98'],
  cliff: ['#8a7c98', '#5e4e6e', '#8a7c98', '#3a2c48', '#3a2c48'],
  stone: ['#8a8094', '#665a74', '#463a54'],
  mine: {
    ink: '#2b1a10', cream: '#fff3d2', gold: '#a89050', goldLight: '#b8f0a0', goldA: '#8ad890', goldB: '#5a3a30', horn: '#e3d2b0',
    base: '#3a3e54', blot: ['#44485e', '#363a50', '#4a4c64', '#30344a', '#50526a'], strata: '#8a84a0',
    pebble: ['#7a7088', '#3a3040', '#5a5068'], crack: '#1e1824', tuft: '#4a5a4a', moss: '#4a4a3a',
    crystal: ['#6ff0d8', '#f0fffc'],
    gravel: ['#221c24', '#5e5866', '#3a3440'], rail: '#2a2a30', railShine: '#9aa4b0', wood: ['#3a2c2e', '#4a3a36', '#5a4842'],
    rock: ['#8a7c98', '#5e4e6e', '#3a2c48'], peak: '#b4acc8', carved: ['#8a8094', '#665a74', '#463a54'],
    rune: '#7a8a6a', vein: '#ffc860', eye: '#26202e', flag: '#34405a',
    roof: ['#2a3440', '#3a4654'], roof2: ['#3a2630', '#4a3438'], sun: '#8ab0d0', dusk: '#1a1430',
    smoke: ['#a0a8b8', '#5a5a6a'], gong: '#7a6a48', ember: '#6a3a3a',
    dwarf: { /* wie normal (MAPS.mine.theme.painted.mine.dwarf), Geister nutzen C_GHOST */ },
  },
},
```
Hinweis: Gleisbett/Mitte waren zuerst dunkel (`nm-mine-path-earth` #1a1720 / `nm-mine-path-mid` #24202c); Entscheidung Mensch 05.12. (B-287a): beide = `nm-mine-carved-b` #665a74, weil die dunkle Gegner-Kontur (`ink`, Helligkeitsabstand ≥ 0,25 zu jeder Wegfarbe, tests/fx.test.js) sich sonst nicht vom Weg abhebt. Kontrast zu `nm-mine-2` 1,64:1 (≥ 1,5). Gong-Zahl bleibt `cream` mit `ink`-Umriss (9,5:1 auf `nm-mine-2`).

Geister-Palette `C_GHOST` (für `mineFigures`, `dwarfFigure`, `oreCart`): `ink` → `nm-mine-ghost-line` #5f93b0; helle Teile (Haut, Helm, Axt, Bärte, Horn, Gürtelschnalle `gold`, `rune`, `goldLight`, `crystal`, `railShine`) → `nm-mine-ghost` #eefaff; dunkle Teile (Wange, Stiefel, Gürtel, alle 5 Kittel, `wood`, `gravel`, `rail`) → `nm-mine-ghost-shade` #b8def0. Regel: Luminanz (0.3R+0.59G+0.11B)/255 > 0.45 → hell.

| Teil | Token | Wert |
|---|---|---|
| Kontur überall | `ink` | #2b1a10 |
| Gong-Zahl | `cream` | #fff3d2 |
| Warn-Augen, Warn-Laterne | `gold-light` | #ffe27a |
| Stollen-Augen | `nm-eye-moss` (vorhanden) | #d8ff5a |
- neu: `nm-mine-1` = #44485e, `nm-mine-2` = #3a3e54, `nm-mine-3` = #30344a, Boden (Fleckfarben zusätzlich #363a50, #4a4c64, #50526a als `nm-mine-blot-a/b/c`)
- neu: `nm-mine-path-groove` = #1e1824 (auch Risse), `nm-mine-path-edge` = #262030, `nm-mine-path-earth` = #1a1720, `nm-mine-path-mid` = #24202c
- neu: `nm-mine-gravel-a/b/c` = #221c24 / #5e5866 / #3a3440; `nm-mine-rail` = #2a2a30, `nm-mine-rail-shine` = #9aa4b0
- neu: `nm-mine-rock-light` = #8a7c98, `nm-mine-rock` = #5e4e6e, `nm-mine-rock-dark` = #3a2c48, `nm-mine-peak` = #b4acc8 (Mondlicht auf Gipfeln)
- neu: `nm-mine-carved-a/b/c` = #8a8094 / #665a74 / #463a54
- neu: `nm-mine-crystal` = #6ff0d8, `nm-mine-crystal-shine` = #f0fffc, `nm-mine-crystal-glow` = #5ff0d0
- neu: `nm-mine-vein` = #ffc860, `nm-mine-vein-glow` = #ff9a3a, `nm-mine-vein-dot` = #ffe8a0
- neu: `nm-mine-lamp` = #9af07a (Glow), `nm-mine-lamp-body` = #8ad890 (= `goldA`), `nm-mine-lamp-core` = #b8f0a0 (= `goldLight`)
- neu: `nm-mine-window` = #26202e (Fenster, ruhige Tor-Augen), `nm-mine-rune` = #7a8a6a, `nm-mine-flag` = #34405a
- neu: `nm-mine-wood-a/b/c` = #3a2c2e / #4a3a36 / #5a4842; Dächer `nm-mine-roof-a` = #2a3440 (Linie #3a4654), `nm-mine-roof-b` = #3a2630 (Linie #4a3438)
- neu: `nm-mine-strata` = #8a84a0, `nm-mine-moon` = #8ab0d0, `nm-mine-dusk` = #1a1430, `nm-mine-tuft` = #4a5a4a, `nm-mine-moss` = #4a4a3a, Kiesel `nm-mine-pebble-a/b/c` = #7a7088 / #3a3040 / #5a5068
- neu: `nm-mine-gong` = #7a6a48 (Gong #a89050 = `nm-mine-gold`), `nm-mine-ember` = #ff7a3a (Glut-Glow; Palette `ember` #6a3a3a = kalte Esse)
- neu: `nm-mine-web` = #d8dce8, `nm-mine-bone` = #d6ccb8, `nm-mine-dust` = #c8c0d8
- neu: `nm-mine-ghost` = #eefaff, `nm-mine-ghost-shade` = #b8def0, `nm-mine-ghost-line` = #5f93b0, `nm-mine-ghost-halo` = #cfefff

## Formen/SVG
Alle in Rahmen-px, Kontur `ink` #2b1a10. Als `svgDeco`/`svgOver` der Kartendatei `src/nm-maps/mine.js` (gleiches Muster wie `nm-maps/graveyard.js`), in `frameGroup(...)` aus `painted-mine.js` gesetzt. Vorhandenes wiederverwenden: `crystal`, `lantern`, `oreCart`, `dwarfFigure`/`mineFigures` (painted-mine.js; ggf. `crystal`/`lantern` exportieren). Neu nur diese Helfer (aus dem Generator der Zeichenfläche übernommen):
```js
function web(x, y, r, a0, a1, col='#d8dce8', op=0.55) {
  const n=6, ang=[...Array(n)].map((_,i)=>a0+(a1-a0)*i/(n-1));
  const pt=(a,rr)=>[x+Math.cos(a)*rr, y+Math.sin(a)*rr];
  let d=ang.map(a=>{const [px,py]=pt(a,r);return `M${f(x)} ${f(y)} L${f(px)} ${f(py)}`;}).join(' ');
  for (const k of [0.3,0.55,0.8,1]) { const rr=r*k; d+=' M'+ang.map((a,i)=>{const [px,py]=pt(a,rr); if(!i) return `${f(px)} ${f(py)}`; const am=(ang[i-1]+a)/2; const [qx,qy]=pt(am,rr*0.82); return `Q${f(qx)} ${f(qy)} ${f(px)} ${f(py)}`;}).join(' '); }
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="0.9" stroke-linecap="round" opacity="${op}"/>`;
}
function bone(x, y, ang, len=16, col='#d6ccb8') {
  const dx=Math.cos(ang)*len/2, dy=Math.sin(ang)*len/2, nx=-Math.sin(ang)*2.2, ny=Math.cos(ang)*2.2;
  const knob=(px,py)=>`<circle cx="${f(px+nx)}" cy="${f(py+ny)}" r="2.6" fill="${col}" stroke="${INK}" stroke-width="1.2"/><circle cx="${f(px-nx)}" cy="${f(py-ny)}" r="2.6" fill="${col}" stroke="${INK}" stroke-width="1.2"/>`;
  return `<g><line x1="${f(x-dx)}" y1="${f(y-dy)}" x2="${f(x+dx)}" y2="${f(y+dy)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${knob(x-dx,y-dy)}${knob(x+dx,y+dy)}<line x1="${f(x-dx)}" y1="${f(y-dy)}" x2="${f(x+dx)}" y2="${f(y+dy)}" stroke="${col}" stroke-width="2.8" stroke-linecap="round"/></g>`;
}
function skull(x, y, col='#d6ccb8') {
  return `<g><ellipse cx="${x+1}" cy="${y+7}" rx="8" ry="2.2" fill="${INK}" opacity="0.3"/><path d="M${x-6} ${y+2} Q${x-7} ${y-8} ${x} ${y-8} Q${x+7} ${y-8} ${x+6} ${y+2} L${x+4} ${y+6} H${x-4} Z" fill="${col}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><circle cx="${x-2.5}" cy="${y-1.5}" r="1.8" fill="${INK}"/><circle cx="${x+2.5}" cy="${y-1.5}" r="1.8" fill="${INK}"/><path d="M${x-2} ${y+4} v2 M${x} ${y+4} v2 M${x+2} ${y+4} v2" stroke="${INK}" stroke-width="0.8"/></g>`;
}
function cartTipped(x, y, rot, C) { // umgekippte Lore, Erz verschüttet
  const [g0,g1,g2]=C.gravel;
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse cx="0" cy="6" rx="16" ry="3" fill="${INK}" opacity="0.25"/><rect x="-13" y="-10" width="26" height="13" rx="2" fill="${g2}" stroke="${INK}" stroke-width="2"/><path d="M-13 -4 H13" stroke="${g1}" stroke-width="1.5"/><circle cx="-7" cy="4" r="3.6" fill="${C.rail}" stroke="${INK}" stroke-width="1.5"/><circle cx="7" cy="4" r="3.6" fill="${C.rail}" stroke="${INK}" stroke-width="1.5"/></g>`;
}
function pickaxe(x, y, ang, C) {
  return `<g transform="translate(${x} ${y}) rotate(${ang})"><line x1="-10" y1="0" x2="10" y2="0" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/><line x1="-10" y1="0" x2="10" y2="0" stroke="${C.wood}" stroke-width="2.4" stroke-linecap="round"/><path d="M6 -8 Q11 -1 8 8" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M6 -8 Q11 -1 8 8" fill="none" stroke="${C.metal}" stroke-width="2" stroke-linecap="round"/></g>`;
}
function hammer(x, y, ang, C) {
  return `<g transform="translate(${x} ${y}) rotate(${ang})"><line x1="-9" y1="0" x2="7" y2="0" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/><line x1="-9" y1="0" x2="7" y2="0" stroke="${C.wood}" stroke-width="2.4" stroke-linecap="round"/><rect x="6" y="-5" width="6" height="10" rx="1" fill="${C.metal}" stroke="${INK}" stroke-width="1.4"/></g>`;
}
// Glow-Verlauf (radial), id je Farbe; Erzadern-Schein: <filter><feGaussianBlur stdDeviation="2.2"/></filter>
const glowDefs = (id, col) => `<radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="0.75"/><stop offset="0.45" stop-color="${col}" stop-opacity="0.28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`;
```
Hilfswerte für die Helfer: `C.wood` = `nm-mine-wood-c` (#5a4842), `C.metal` = `nm-mine-metal` (#8a90a0, neu, Werkzeugkopf), `C.gravel`/`C.rail` aus der Palette. `f = n => Math.round(n*10)/10`.

Bewegung (`motion` in `src/nm-maps/mine.js`, Arten aus `render-nightmare.js`, Lagen in Spiel-px = Rahmen-px − 50; Zähler [Desktop, Handy]):
```js
motion: [
  { kind: 'blink', count: [3, 3], color: '#d8ff5a', glow: 10, at: STOLLEN_AUGEN, compactScale: 1.5 },            // nm-eye-moss, Perioden 5.0/6.3/7.6 s
  { kind: 'pulse', count: [10, 6], color: '#5ff0d0', base: 0.45, r: 34, period: 3.6, at: KRISTALL_GLOWS },         // nm-mine-crystal-glow (r × s)
  { kind: 'pulse', count: [8, 4], color: '#ff9a3a', base: 0.35, r: 12, period: 4.0, at: ADER_MITTEN },             // nm-mine-vein-glow, (x0-2, y0+14)
  { kind: 'pulse', count: [4, 4], color: '#9af07a', base: 0.45, r: 22, period: 2.6, at: LATERNEN },                // nm-mine-lamp
  { kind: 'pulse', count: [1, 1], color: '#ff7a3a', base: 0.3, r: 16, period: 3.0, at: [[-14, 380]] },             // nm-mine-ember
  { kind: 'pulse', count: [2, 2], color: '#5ff0d0', base: 0.2, r: 8, period: 1.8, at: STATUE_EYES },              // Augen Steinwächter
  { kind: 'bob', shape: 'figure', ghost: true, count: [4, 4], amp: 2, period: 4.0, swing: { range: [-35, 25], period: 2.8 }, at: DWARVES },
  { kind: 'slide', ghost: true, count: [1, 1], range: [-60, 120], period: 14, at: CART },
]
```
`ghost: true` = Figur mit `C_GHOST`, Deckkraft `ghostAlpha` (0.54, Lore 0.50) und Hof-Sprite. Neue Option, sonst nichts Neues in `render-nightmare.js`; falls `blink` keinen `compactScale` kennt, als Option ergänzen (Werte in `NM_MOTION.blink`).

## Zustände
- **Ruhig**: Tor-Augen dunkel (`nm-mine-window`), grüne Laternen pulsieren, Stollen-Augen blinzeln, Geister arbeiten.
- **Warnung** (Ausgang (16,7) oder (4,10), ab 0,6 s vor Austritt): Tor-Augen `gold-light` 8×5 + Glow r 18 flackern 0.6 s (B-283), Staub `nm-mine-dust`, Laterne dieses Tors `gold-light` r 30 flackert 0.3 s. Information nicht nur über Farbe: Augen größer, Staub und Flackern.
- **Eingang (9,7)**: Schub alle 6 s wie B-283 (`TUNNEL_STYLE.entry`), Laterne bleibt grün.
- **Gong**: wie normal (Zahl `cream`, Klick startet die Welle).
- **Handy (compact)**: Stollen-Augen × 1.5; Zähler laut `motion`.
- **reduced motion**: alles stehend, Glows mit hi-Deckkraft fest, Stollen-Augen offen (kein Blinzeln), Geister ohne Wippen und Schwung, Lore an ihrer Grundlage, Warn-Augen und Warn-Laterne dauerhaft hell (wie normal).
- **Normal-Look**: unverändert.
- Türme, Gegner, Lebensbalken, Reichweiten, Bauvorschau: voll hell, keine Abdunkelung darüber.

## Betroffene Dateien
| Datei | Änderung |
|---|---|
| `src/config.js` | `MAPS.mine`: `noNightmare` entfernen; `ghostAlpha`/Geister-Werte und ggf. `NM_MOTION.blink.compactScale`; Warnstaub-Farbe Albtraum in `TUNNEL_STYLE` |
| `src/nm-maps/mine.js` | `painted` (Palette oben), `svgDeco`/`svgOver` (Licht-Deko, Spinnweben, Knochen, Loren, Werkzeug, Adern-Schein), `motion` (Albtraum) neben dem bestehenden `day` |
| `src/painted-mine.js` | höchstens `crystal`/`lantern` exportieren, Seilbahn im Albtraum still (Kübel 3 gekippt), Rauch nur `day` |
| `src/render-nightmare.js` | Option `ghost` für `bob`/`slide` (Palette `C_GHOST`, Deckkraft, Hof), `blink` mit `compactScale` |
| `src/render.js` | Warn-Staubfarbe und Warn-Laterne je Look |
| `docs/design/system/TOKENS.md` | `nm-mine-*` (Orchestrator vorher) |
Keine IDs/Klassen in `index.html`/`style.css` betroffen.

## Tests
- Bleiben grün, unverändert: `tests/painted.test.js` (keine Vignette je Karte, deterministisch, SVG startet/endet), `tests/game-tunnel.test.js`, `tests/nm-maps-k3.test.js` (Bergwerk-Normal, Bewegung `day`).
- Albtraum-Freischaltung: Tests, die `noNightmare` beim Bergwerk erwarten (falls vorhanden), sind Logik → **Mensch entscheidet** (Freischaltung ist seine Entscheidung im Brief).
- Neu `tests/nm-maps-k3.test.js`: (a) `paletteFor('mine','nightmare').mine` hat alle Schlüssel der Normal-Palette inkl. `dwarf`; (b) kein Glow-/Deko-Mittelpunkt aus `svgDeco`/`motion` liegt auf einer bebaubaren Feldkachel (nur Rand oder Bergkacheln); (c) Stollen-Augen liegen in der Mund-Öffnung ihres Tors (±10 px um die Tor-Mitte, am Eingangstor (Profil, Mund nach Westen) ±15 px, weil die Augen dort 12 px links der Mitte liegen; unterhalb y+7); (d) compact: Augen-Radius = 1,5 × Desktop; (e) reduced motion: Augen offen, keine Bewegung.
- Neu `tests/nm-maps-k3.test.js` (Außenrand): (f) bei `ext` {l:600,r:600} liegt jeder Zusatz außerhalb des Canvas (x < −44 oder x > 944 bzw. in der Zone a 0–78 laut Liste), höchstens 3 Glows je Terrasse, gleiche Ausgabe bei gleichem `ext` (deterministisch); (g) ohne `ext` keine Außenrand-Zusätze.
- `tests/render.test.js`: Warnung im Albtraum zeichnet Staub in `nm-mine-dust` und die Warn-Laterne nur am warnenden Ausgang.
- Balancing/perfektes Spiel: Bergwerk-Albtraum mit `NIGHTMARE`-Regeln (Brief „Erfolg“), entscheidet der Mensch; nicht Teil dieser Optik-Vorlage.

## Messbare Abnahme
- Screenshot `#game` 1280x800 und 844x390 im Albtraum: Weg, drei Tore (mit grüner Laterne) und beide Festungen auf einen Blick erkennbar; Vergleich mit der Zeichenfläche bei Dunkelheit „1 Dämmerung“.
- Kontrast (WCAG-Formel): Gleisbett/Mitte `nm-mine-carved-b` zu `nm-mine-2` 1,64:1 (≥ 1,5), Helligkeitsabstand zur Gegner-Kontur `ink` 0,257 (≥ 0,25), `ink` zu `nm-mine-1` 1,86:1 mit Gleis-Schwellen und Schienen `nm-mine-rail-shine` darüber, `nm-mine-dust` zu `nm-mine-2` 6,3:1, Gong-Zahl `cream` 9,5:1.
- Kein Glow und keine Deko-Mitte über einer bebaubaren Kachel (Unit-Test b); kein Abdunkeln am Rand (Eckpixel nicht dunkler als `nm-mine-3` außer Konturen; `checkNoVignette` grün).
- Außenrand: Screenshot bei 1920x1080 (breites Fenster) im Albtraum: Terrassen in Nachtfarben mit Kristall-, Laternen- und Augen-Lichtern, Spinnweben, Knochen, mindestens 2 Geister-Zwerge je Seite sichtbar; kein Helligkeitsabfall zum Bildrand (mittlere Helligkeit des äußersten 40-px-Streifens ≥ 90 % des Streifens an der Canyonwand).
- Warnung: am richtigen Ausgang ab 0,6 s vor dem Austritt sichtbar (Augen gelb, Staub, gelbe Laterne), sonst nicht.
- Frame-Zeit mit Albtraum-Bewegung nicht merklich höher als Nachtfriedhof-Albtraum (Glows als vorgerenderte Sprites).
- `npm test`, `npm run test:e2e` grün, Konsole ohne Fehler.

## Selbstprüfung gegen Referenz (Runde 2)
Kontur auf allen Kanten: ja (Formen unverändert). Wege laufen aus dem Bild: ja. Kein dunkler Rand, keine Abdunkel-Fläche: ja. Großes nur im Rand bzw. auf Bergkacheln: ja. Licht als kleine Inseln (Kristall, Ader, Laterne), nichts auf Bauplätzen: ja. Effekte wiederverwendet: pulse (Glut, Laterne), blink (Augen), bob/slide (Zwerge, Lore), crystal/lantern/oreCart/mineFigures: ja. Kontrast Einheiten: ja (Screenshot der Zeichenfläche).

## Backlog-Aufteilung
### B-287a: Bergwerk-Albtraum: Nachtpalette und Tokens
- Status: offen
- Aufwand: S
- Idee: Das Bergwerk wird im Albtraum wählbar (`noNightmare` entfällt) und bekommt die Nachtpalette aus `docs/design/elemente/Karte-Bergwerk-Albtraum.md` (kalte Mondnacht, violetter Fels, dunkle Fenster, grünliche Laternen über `goldA`/`goldLight`). Keine Abdunkel-Fläche, Formen unverändert. Zielbild: Claude Design https://claude.ai/artifact/VqZn7kT4pfFTkE1mmTScE4#artboard-Karte-Bergwerk-Albtraum.
- Akzeptanzkriterien:
  - Palette in `src/nm-maps/mine.js` → `painted`, vollständig inkl. `mine.dwarf`; Tokens `nm-mine-*` im Design-System.
  - Kontraste laut Abnahme (Weg-Mitte ≥ 1,5:1 zu `nm-mine-2`), `checkNoVignette` grün.
  - Unit-Test (a) der Bauvorlage; Screenshots 1280x800 und 844x390 im PR; nur Testserver, Live entscheidet der Mensch.
### B-287b: Bergwerk-Albtraum: Licht und Grusel im Rand
- Status: offen
- Aufwand: M
- Idee: Lichtinseln aus Kristallen, Erzadern und grünen Grubenlaternen an den drei Toren, letzte Glut in der Schmiede; im Rand Spinnweben, Knochen, umgekippte Loren und liegendes Werkzeug, Seilbahn still. Werte und Lagen aus der Bauvorlage, Abschnitte „Licht“ und „Grusel und Verfall“.
- Akzeptanzkriterien:
  - Außenrand für breite Fenster nach Abschnitt „Außenrand“ (Terrassen-Zusätze, feste Teile, Ecken-Spinnweben), Unit-Tests (f), (g), Screenshot 1920x1080.
  - Alle Lagen wie in der Bauvorlage; kein Glow und keine Deko-Mitte auf bebaubaren Kacheln (Unit-Test b).
  - Warnung am Ausgang: Staub `nm-mine-dust`, Laterne wechselt auf `gold-light` (render-Test).
  - reduced motion: alles stehend; Frame-Zeit nicht merklich höher als Nachtfriedhof-Albtraum; Vergleichsbilder im PR.
### B-287c: Bergwerk-Albtraum: Geister-Zwerge und Stollen-Augen
- Status: offen
- Aufwand: M
- Idee: Die fünf Zwerge der Siedlung arbeiten als blasse, durchscheinende Geister weiter (gleiche Figuren mit Geister-Palette, Deckkraft 0,54, langsamer), und tief in jedem Stollenmund blinzeln gelbgrüne Augen (`blink`, Handy × 1,5). Werte aus der Bauvorlage, Abschnitte „Geister-Zwerge“ und „Stollen-Augen“.
- Akzeptanzkriterien:
  - Auch die vier Geister-Zwerge und die Terrassen-Stollenaugen im Außenrand (Abschnitt „Außenrand“).
  - Geister über Option `ghost` in `render-nightmare.js`, keine neuen Figurenformen.
  - Unit-Tests (c), (d), (e) der Bauvorlage; Augen tauchen nur im Albtraum auf.
  - Screenshots 1280x800 und 844x390 mit sichtbaren Geistern und Augen im PR; Mensch prüft auf dem Testserver.
