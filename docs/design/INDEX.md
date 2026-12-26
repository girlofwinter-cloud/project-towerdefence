# Design-Index (Einstieg für designer und Orchestrator)

Zweck: wiederverwenden statt neu zeichnen, ohne Flächen ganz zu lesen. **Erst diese Datei lesen, dann nur die genannten Einzeldateien.** Bericht und Bauvorlage nennen je Teil "ID aus dem Index oder neu". Neues Teil: zuerst hier eintragen (und bei Props in `src/props.js`).
Stand 06.12.2026. Pflege: wer ein Teil, ein Element oder einen Export anlegt, ergänzt die Zeile im selben PR. Große Dateien nie ganz lesen: `grep`, `head`, einzelne Datei.
Die Vorschaubilder unter `export/*/vorschau*` wurden am 22.12.2026 entfernt (bei Bedarf aus der Git-Geschichte holen).

## 0. Geschmack und Entscheidungsrahmen
`docs/design/GESCHMACK.md`: wie entschieden wird (Maßstab, harte Regeln, was der designer allein darf). Davor lesen, wenn eine Karte entworfen wird; selbstständiger Ablauf: Skill `/entwurf`.

## 1. Props (Bäume, Fels, Laterne, Eis ...): `src/props.js`
Tabelle mit Maßen, Fußpunkt, Varianten und Tokens: `docs/design/system/props/README.md` (17 Teile, je eine `.svg` im selben Ordner, Tag-/Nacht-Farbsatz über Token `prop.<teil>.tag|nacht`, Szenen-Export `propsSceneSvg`).
IDs: tanne, tanne@schnee, laubbaum, kahlbaum, kahlbaum@augen, fels, fels@schnee, palme, busch, farn, laterne, zaun, kristall, wellenkringel, bruecke, schneeinsel, eisscholle, eisschiff, eisloch, orca.
Nicht in Props (Bewegungsschichten, Canvas): Nebel, Rauch, Glut, Schneefall, Polarlicht.
Noch eingebrannt (nicht wiederverwendbar): `src/scenes/pirates-scene.js`, `pirates-nightmare-scene.js`, `coast-scene.js`; Albtraum-Kopien in `src/nm-maps/*.js` (Inventur: `docs/design/prop-inventur.md`). Die Küstenwacht (`src/painted-coast.js`) nutzt `props.js` bisher nicht.
`src/painted-manta-bucht.js` (Manta Bay): Küstenkontur, Ufer- und Meeresleben (Leuchtturm, Delfin, Schildkröte, Möwe, Steg, Boote, Zeppelin, Zelte, Trucks), Bewegungswerte `MANTA_MOTION`; Zeichnen der Bewegung `src/painted-manta-motion.js`.
Weltkarte-Ort Manta Bay (Inselbild Tag und Nacht): `docs/design/export/weltkarte/orte/manta.svg`, `manta-nacht.svg`.
Manta Bay Albtraum "Nachtrennen an der Bucht" (B-326) und Fahrerlager links oben (Normal): `docs/design/export/manta-albtraum/`, Bauvorlage `elemente/Karte-Manta-Bay-Albtraum.md`, Fläche https://claude.ai/artifact/U3tYdT6Y5Yc11Jm9tAYqBc. Wiederverwendbar: Scheinwerfer-Leute (`quelle/nacht.mjs`, `scheinwerferEbene`/`hellTeile`), Feuerwerk/Blitz (`manta-albtraum-figures/`).

## 1b. Werkzeuge ohne designer
`tools/farbvorschau.mjs` färbt eine Normal-Szene (SVG) nach Presets um und rendert sie als Stimmungsvorschau (Beispiel `docs/design/farbvorschau-kuestenwache.json`); `tools/kontaktbogen.mjs` Außenrand-Bogen einer Karte.

## 1d. Designer-Paket (Vorbereitung vor jedem designer-Auftrag): `docs/design/designer-paket.md`
Pflichtinhalt und Abnahmeliste, damit der designer in einer Runde fertig liefert. Orchestrator stellt es vor jedem Auftrag zusammen.

## 1c. Skin-Sätze für Gegner (Themen wie Weihnachten; Baukasten B-300 steht)
Wiederkehrendes Muster, Mensch 07.12.: Karte mit Thema plus Gegner-Skins (gleiche Figur, nur Aufsatz) gibt es künftig öfter. Skin-Satz = Datendatei plus eine SVG-Sammlung; Anker je Gegnertyp stehen einmal zentral. Neues Thema: erst hier und in der Skin-Datei nachsehen, vorhandene Aufsätze (Mütze, Schal, Geweih ...) und Anker wiederverwenden, nur Neues zeichnen. Brief: `docs/design/briefs/weihnachtsdorf.md`. 
- Pfade: Logik `src/skins.js` (`setEnemySkin(id|null)`, `getEnemySkin()`, `skinSvg`, `skinKey`), Sätze `src/skins/<id>.js` (Format `{ id, name, parts: { <gegnertyp>: [{ svg, anchor, dx, dy, scale }] } }`, SVG um den Anker (0,0)), Liste in `src/skins/index.js`. Einhängen in `enemyFigure` (figures.js); `behind` (hinter dem Körper) gibt es noch nicht.
- Anker-Tabelle: `ENEMY_ANCHORS` in `src/config.js` (head, neck, back, hand je Gegnertyp, `gruntIced` für den eingefrorenen Goblin, `typ@variante` für abweichende Zusatzbilder wie `beetle@0`). Test-Ansicht: `http://localhost:8080/?test&skin=<id>` (nicht über test.html, das verliert den Parameter).
- Satzliste: `test` (Platzhalter: Goblin-Mütze, Flitzer-Schal, Troll-Geweih). Weihnachten (`weihnacht`) folgt vom designer.

## 2. Küstenwacht-Export (fertige Einzelteile): `docs/design/export/kuestenwacht/`
- `kuestenwacht-scene.svg` (statische Szene), `kuestenlinie.json`, `positions.json`, `animationen.json`, `figuren-liste.json`, `gegnerboote-positionen.json`, `wellenanzeige.json`, `mauer-bauteile-quelle.mjs`.
- `figures/*.svg` (74 Teile, je eigener Ursprung): Boote (boot-h/v, boot-gross-h/v, fregatte), boje, delfin, fass, fischer, fahne-1..6, flamme-*, flash, fontaene u. a. Liste per `ls`.
- Für neue Hafen-, Wasser- und Burgkarten zuerst hier suchen.

## 2b. Küstenwacht-Albtraum (Sturm-Nacht): `docs/design/export/kuestenwacht-albtraum/`
Szene-SVG, `positions.json`, `animationen.json`, `figures/` (nur geänderte/neue). Neue Teile: `gischt`, `blitz`, `regen`, `schein`, Wolkenbank (in Szene), Hindernisse `hindernis-treibwrack`, `hindernis-treibgut-fass`, `hindernis-kutter-gekentert` (in Szene), Verlauf `coast-sea-storm`. Bauvorlage `elemente/Karte-Kuestenwacht-Albtraum.md`. Design-Artefakt (beide Varianten + Normal als Referenz): https://claude.ai/artifact/5h4tFvMUuTtHzXz3uxYWbQ.

## 2c. Küstenwacht-Albtraum (Geisterflotte): `docs/design/export/kuestenwacht-geisterflotte/`
Szene-SVG, `positions.json`, `animationen.json`, 24 Figuren (Delta zu `kuestenwacht/`). Neu: Geisterfregatte, Geisterwrack, Geistersegler, Fledermaus, Irrlicht, grüner Funke, Nebelfetzen, 4 Hindernisse (`hindernis-geisterwrack`, `-grabstein`, `-anker`, `-irrlichtfels`), Verlauf `coast-sea-ghost`. Bauvorlage `elemente/Karte-Kuestenwacht-Geisterflotte.md`. Design-Artefakt (beide Varianten + Normal als Referenz): https://claude.ai/artifact/5h4tFvMUuTtHzXz3uxYWbQ.

## 2d. Weihnachtsdorf V4 "Tannennacht im Lichterschein" (B-303b): `docs/design/export/weihnachtsdorf/`
Bauvorlage `vorlagen/Karten-Weihnachtsdorf-Tannennacht.md`, Szene-SVG `weihnachtsdorf-4-scene.svg` (im Spiel `src/scenes/xmas-scene.js`, Bewegung `src/painted-weihnacht.js`, Werte `XMAS_MOTION`), Quelle `quelle-4/`, Vorschauen `vorschau-4/`. Neue Teile: `lagerfeuer` (big.mjs), `pool`/`halo` (gestapelte Glow-Ellipsen, lib.mjs), `grade` (Nachtfärbung, scene.mjs), `shifted` (lib.mjs, aus V3), Schneehauben am `riesenBaum` (big.mjs, V3 und V4), `schlitten` und `lolli` (big.mjs); übernommen: Index 2c `nebel-band`. Wiederverwendbar im Spiel: Fenster-Flackern, blinkende Ketten, Laternenhöfe, Sternringe, Funken, Eisfunkeln, Schneetreiben in drei Tiefen (`drawXmasMotion`). Achtung: der Export enthielt 56 Nebel-Ellipsen mit `cx="NaN"` (Aufruffehler `nebel(S, x, y)` statt `nebel(x, y)`); der Einbau entfernt sie und zeichnet den Nebel im Code.

## 2e. Zangenangriff Erntefest (Normal-B und Albtraum "Fest verwüstet"): `docs/design/export/zangenangriff/`
Normal-B: `zangenangriff-b-scene.svg`, `-b-motion.json`, `-b-figures/`, Generator `zangenangriff-b-quelle/`; Bauvorlage `elemente/Karte-Zangenangriff-Erntefest.md`. Albtraum (Mondnacht mit Kürbislaternen, Delta auf Normal-B): `zangenangriff-b-albtraum-scene.svg`, `-motion.json`, `-figures/`, Generator `zangenangriff-b-albtraum-quelle/` (`grade.mjs` = Tag-zu-Nacht-Mapping mit Schutzliste für Licht, `nacht.mjs` = neue Teile), Vorschauen `vorschau-b-albtraum/`. Bauvorlage `elemente/Karte-Zangenangriff-Erntefest-Albtraum.md`, Brief `briefs/zangenangriff-erntefest-albtraum.md`, Farbvorschau `farbvorschau-zangenangriff-b.json`. Fläche (A, B, B-Albtraum): https://claude.ai/artifact/5ejrn5ycaMo7JC2gEpwRCs. Neue Teile Albtraum (wiederverwendbar für Nachtkarten): Kürbislaterne mit 4 Gesichtern, Lagerfeuer-Rest, Strichschrift-Schild, `kraehe`, `fahne-zerfetzt`, `lampion-nacht`, `rauch-faden-nacht`, `muehlenfluegel-nacht`, umgeworfene Tafel/Bank/Festtisch, liegende Instrumente.

## 2f. Wiese neu V1 "Aufbruch in Lindenbach" (B-308): `docs/design/export/wiese/`
Szene `wiese-v1-scene.svg`, `wiese-v1-motion.json`, `wiese-v1-figures/` (12 animierte Teile), Generator `wiese-v1-quelle/`; Bauvorlage `elemente/Karte-Wiese-Neu.md`; Fläche https://claude.ai/artifact/8KK54G2m4TJ84E4NYb815h. 17 Hindernis-Kacheln (Mühle, Linde, Koppel, Torturm ...), 211 Bauplätze. Wiederverwendbar: Wassermühle, Planwagen, Ochse, Koboldstein, Schafkoppel, Bienenstand, Holzbrücke. Einbau und Logik-Freigabe offen.

## 2g. Wiese Albtraum neu "Der Fluch von Lindenbach": `docs/design/export/wiese-albtraum/`
Delta auf Wiese neu (2f): `wiese-albtraum-scene.svg`, `-motion.json`, `-figures/` (15 Teile), Generator `wiese-albtraum-quelle/` (`nacht.mjs` = Formen des alten Wiese-Albtraums 1:1 aus `nm-maps/meadow.js`, `grade.mjs` = Nachtton, `objekte.mjs`/`rand.mjs` = verfluchte Fassung der Wiese-neu-Bauten); Bauvorlage `elemente/Karte-Wiese-Albtraum-Neu.md` (ersetzt `Karte-Wiese-Albtraum.md` beim Einbau), Brief `briefs/wiese-albtraum-neu.md`; Fläche (Board "Albtraum", Schalter Referenz Normal): https://claude.ai/artifact/8KK54G2m4TJ84E4NYb815h. Neue Teile: `muehlrad-kaputt`, `schaukel-alt`, `fahne-zerfetzt`, `biene-geist`, `blatt-geist`, `augenpaar` (Klasse `blink`), `gluehwuermchen`, `pilzschein`; wiederverwendbar: Spukbaum-Rand (`nm()`/`spukBaum()` mit "lite"), `laterneGeist`, `fensterLicht`, `insel` (kleiner Lichthof), `netz`, `moosFaden`. 17 Hindernis-Kacheln wie Normal, 211 Bauplätze. Einbau offen.

## 2h. Eiswelt neu V1 "Eishafen Frostmark" (B-309): `docs/design/export/eiswelt/`
Szene `eiswelt-scene.svg`, `eiswelt-motion.json`, `eiswelt-figures/` (6 animierte Teile), Generator `eiswelt-quelle/`; Bauvorlage `elemente/Karte-Eiswelt-Neu.md`; Brief `briefs/eiswelt-neu.md`; Fläche https://claude.ai/artifact/2bbaxss4U98PBuFCGfh3eZ. 38 Hindernis-Kacheln (Alter Berg, Kristallgrotte, Frostbrecher-Schiff, Hafenbucht, Frostfeuer ...), 197 Bauplätze. Neue Teile: `haus`, `schlitten`, `hund`, `robbe`, `eisblock`, `eisglitzer`, `fahne-frost`, Klassen `flacker`/`tauchen`; wiederverwendbar: Küstenwald-Rand, Dorf Frostmark, Eisklippen. Einbau und Logik-Freigabe offen.

## 2i. Eiswelt Albtraum neu "Die Ewige Nacht von Frostmark": `docs/design/export/eiswelt-albtraum/`
Delta auf 2h: `eiswelt-albtraum-scene.svg`, `-motion.json`, `-figures/` (11 Teile); Bauvorlage `elemente/Karte-Eiswelt-Albtraum-Neu.md`; Fläche (Board "Albtraum", Schalter Referenz Normal) wie 2h. Neue Teile: `statue` (Eingefrorene), Frostportal, `eisgeist`, `fledermaus-eis`, `frostfunke`, `nebel-band-eis`, `augenpaar-eis`, `flamme-kalt`; Nachtgrade `grade.mjs`. Einbau offen.

## 2j. Vulkan neu V1 "Der Drachenhort von Glutfels" (Normal, Glutabend): `docs/design/export/vulkan/`
Szene `vulkan-scene.svg`, `vulkan-motion.json`, `vulkan-figures/` (9 animierte Teile), Generator `vulkan-quelle/`, Vorschauen `vulkan-vorschau/`; Bauvorlage `elemente/Karte-Vulkan-Neu.md`; Fläche https://claude.ai/artifact/XYfiBhvRN18gHe6QBL1FUo. 54 Hindernis-Kacheln (Glutberg, Drachenrippen, Hort, Drachennest, Ruinen, Glutsee als Hindernis-See ohne Spiel-Lava ...), 160 Bauplätze, Lava/Brücke/Weg unverändert. Neue Teile: lebendiger Drache "Glimmer" (`drache-koerper/-kopf/-schwanz/-fluegel`, `feuer-stoss`, `rauch-puff`, Klassen `atmen`/`kopf`/`schwanz`/`fluegel`/`feuerstoss`/`puff`), `glut-funke`, `gold-glanz`, Drachenmaul-Tor, Hort, Drachennest, Rippen, Basaltsäulen, Obsidianspitzen, Ruinen; Bausteine `blob`, `rpoly`, `brocken`, `muenzen`, `kiste`, `gem`. Regel: keine Häuser, nur Ruinen (Mensch 11.12.). Einbau und Logik-Freigabe offen; Albtraum folgt.


## 2k. Vulkan Albtraum neu "Der Drache ist erwacht": `docs/design/export/vulkan-albtraum/`
Delta auf 2j (Verbrannte Erde und Asche, Drache aufgerichtet +35 %, Riesenfeuer): `vulkan-albtraum-scene.svg`, `-bruecke.svg` (eigene Ebene über der Fließanimation), `-motion.json`, `-figures/` (18 Teile), Generator `vulkan-albtraum-quelle/` (`albtraum.mjs` Nachtgrade + Delta-Marken M0/M1/M2, `motion.mjs`), Vorschauen `vulkan-vorschau/`; Bauvorlage `elemente/Karte-Vulkan-Albtraum-Neu.md`; Fläche: Board "Albtraum" in https://claude.ai/artifact/XYfiBhvRN18gHe6QBL1FUo (Schalter Referenz Normal). Hindernisse (54) und Bauplätze (160) wie Normal. Neue Teile: `drache-albtraum-*` (Körper, Kopf, 2 Flügel, Schwanz), `feuer-stoss` (3 Zungen), `feuerball`, `funkenflug`, `glutwolke`, `maul-flamme`, `asche-band`, `augenpaar-glut`, `asche-flocke` (Ascheregen), `flamme-glut` (große Ruinenflammen), Aschehaufen, Stümpfe, Risse (`crack`), Schädel, Knochen, Ritter-Gerippe, Fluchgold-Glut; Nachtgrade `nacht()` (Glutnacht). Einbau offen.

## 2l-3. Insel "Die Alte Welt" (Akt III, abgenommen 20.12.): Entwurf `docs/design/export/alte-welt/`, Spiel-Dateien (Grund, Nebel, Bewegung, Orte) `assets/welten/alte-welt/`

## 2l-4. Karte Karawanenrast (Akt III, Karte 1, abgenommen 20.12., Einbau B-387): `docs/design/export/karawanenrast/`
Glutabend-Wüste mit Steinhand samt Unterarm, Riesenfingern am Lager, Oase, Felsbogen, Riesenkrug, Krebspanzer, Riesensäule, Händlerzelt, Riesentreppe; Laternen am 22.12. wieder entfernt (Mensch).svg`). Neue Props: dattelpalme, kamel, zelt, riesenkrug, riesensaeule, riesentreppe, steinhand, riesenfinger, felsbogen. Bauvorlage `elemente/Karte-Karawanenrast.md`; Fläche https://claude.ai/artifact/49VaEe5jZ6ovaiLAW22F8b.
Codex-Fassung "Der sechste Platz": helle Antike im Riesenmaß (Hand mit Sonnenkern, Wächter, Lagune der Hallen, Runenhain, Orakel, Götterberg mit Tafel und leerem sechsten Stuhl, Orogas als schlafendes Profil). `insel-grund.svg` + `orte/<id>.svg` (6) + `insel-nebel.svg`, montiert `insel-scene.svg`, Zustände `insel-anfang.svg`/`insel-entdeckt.svg`, 27 Animationen in `insel-motion.json`, `baukasten.svg` (7 Bauformen, Stil der sechs Karten), Generator `quelle/art.mjs`, Vorschau `vorschau.html`. Bauvorlage `elemente/Start-Alte-Welt.md`; Fläche https://claude.ai/artifact/VWDCkvH76PQbtCAzLW1bFR; Vergleich der Varianten https://claude.ai/artifact/MLEyZTm7DPRdpMDijDCDAM. Brief `briefs/akt-3.md`.

## 2l-5. Karte Straße der Riesen (Akt III, Karte 2): `docs/design/export/strasse-der-riesen/v1/`
Gewählt am 23.12. (Übergang von Wüste zu Grün), live seit 23.12. (PR #545) mit zwei riesigen Füßen (`quelle/koloss.mjs`, `details.mjs`), passend zur Insel-Miniatur. Bauvorlage `export/strasse-der-riesen/v1/vorlagen/Karte-Strasse-der-Riesen-v1.md` ; Fläche https://claude.ai/artifact/Me1wHKh4f9ukvhsto4FwfN.

## 2l-7. Karte Versunkene Hallen (Akt III, Karte 3): `docs/design/export/versunkene-hallen/v2/`
Gewählt am 23.12. ("Die Mondwache", Nacht statt hellem Tag, Runde 2), Einbau offen (nur Testserver). Bauvorlage `vorlagen/Karte-Versunkene-Hallen-V2.md`, Fläche https://claude.ai/artifact/SycXKpCLUQiycnGTcwB59C. V1 (heller Tag, `../v1/`) nicht gewählt; von dort stammen Hände und Guss.

## 2l-8. Neun Kartenentwürfe für Runenhain, Orakel, Götterberg (Akt III, B-399, 24.12., Auswahl offen)
Je Karte Variante 1, Runde 1, in `docs/design/export/<ordner>/` (Szene, motion, positions, figures, quelle, `hindernisse.json`, Bauvorlage in `vorlagen/`, Proben, `mechanik.png`). Übersicht `docs/design/export/akt-3-neun-karten.jpg`, Brief `briefs/akt-3-sechs-karten.md`. Skripte in `quelle/` enthalten absolute Pfade der Entwurfssitzung.

| Ordner | Karte | Ort | Fläche | Neue Teile | Bauplätze |
|---|---|---|---|---|---:|
| `windkreis` | Der Windkreis | Runenhain | https://claude.ai/artifact/4aCBLXmroE2MHjKspN2C8r | schwebende Wiese über Krater, sechs Windsteine, Windorgel, Anemor als Wolke | 132 |
| `windkreis/r3` | Der Windkreis, Runde 3 | Runenhain | https://claude.ai/artifact/PXCjdt5Le5Uze91uknPRRk | nach Weltkarte und [Handschrift](AKT-3-HANDSCHRIFT.md), blaue Stunde: schwebende Runensteine, leuchtende Scheibe, Windschleier (`quelle/schleier.mjs`), Nebelschwaden, Glitzergruppen, Anemor als Windgestalt; abgenommen 25.12., Einbau auf Branch agent/windkreis (Runde 2 heller: https://claude.ai/artifact/9C1d4LBxdqCmj62c8PwWiX) | 131 |
| `runentore` | Die Runentore | Runenhain | https://claude.ai/artifact/VZSrCgLm36oALfybYQPZzb | drei schwebende Terrassen, zerrissener Hainbaum, Runentore, Orogas-Berg | 132 |
| `runentore/r2` | Die Runentore, Runde 2 | Runenhain | https://claude.ai/artifact/Vu6aQWHM5cmp667FHFSTSM | nach Weltkarte und [Handschrift](AKT-3-HANDSCHRIFT.md): Terrasse mit Felswand, Abgrundriss mit Nebel, Runentor-Paar, Bergriese | 143 |
| `runentore/r3` | Die Runentore, mehr Leben (Steinlauscher) | Runenhain | https://claude.ai/artifact/Rss5zfJZSSXXKmB6rw5siv | Steinlauscher-Volk mit Akteuren (gemeinsames Modul `steinlauscher/`), Wasserfälle in den Rissen, Hütten an Rändern und Inseln; eingebaut, Abnahme offen | 143 |
| `singende-steine` | Die singenden Steine | Runenhain | https://claude.ai/artifact/JqA88ZfiYkZKBnkMfGd6Sa | sieben Steingesichter, Riesenleier, Schildkröte mit Hain, Klopfbrunnen | 144 |
| `singende-steine/r2` | Die singenden Steine, Runde 2 | Runenhain | https://claude.ai/artifact/6pVk5qpmVvez7nZV9Cw79u | Mutterstein auf Klangscheibe, sieben Schwebesteine, Klangrillen, Riesenhand | 142 |
| `singende-steine/r3` | Die singenden Steine, mehr Leben (Steinlauscher) | Runenhain | https://claude.ai/artifact/SYhTiRK6ZgmadC6p5ncmns | Steinlauscher-Volk mit Akteuren (gemeinsames Modul `steinlauscher/`), Goldener Abend, Bäche, Dorf und Pferch; eingebaut, Abnahme offen | 142 |
| `mondspiegel` | Der Mondspiegel | Orakel | https://claude.ai/artifact/PhJRHe6WFgxRjwFYifM76U | Mondstrahl, fünf Zuschauer, Theaterkran mit Blechmond, Masken | 134 |
| `mondspiegel/r2` | Der Mondspiegel, Runde 2 | Orakel | https://claude.ai/artifact/C4QeaoHUme32JEGmw2yJJp | nach Weltkarte und [Handschrift](AKT-3-HANDSCHRIFT.md): Sitzreihen-Halbrund, Steinzuschauer, Mondspiegel mit Story-Bildern, Dreifuß, Nabelstein, Felsnadeln | 143 |
| `drei-tore` | Drei Tore, eine Prophezeiung | Orakel | https://claude.ai/artifact/RvyNgt6MeoL6uk3RrzGTZZ | Riesen-Zerberus als Tore, Ketten, Rauch-Prophezeiung | 132 |
| `drei-tore/r2` | Drei Tore, Runde 2 | Orakel | https://claude.ai/artifact/6otfoBqBAdkgUBzLMKWxXs | nach Weltkarte und [Handschrift](AKT-3-HANDSCHRIFT.md): Zerberusköpfe im Fels (Maul offen/zu), Steinzuschauer, Dreifuß, Schatzhaus, Rauch-Prophezeiung | 141 |
| `drei-tore/r3` | Drei Tore, mehr Leben (Muster, Abnahme offen) | Orakel | https://claude.ai/artifact/ARRPxbCMLjBDcXjHENDRGA | Quellenvolk mit Akteur-System (`quelle/leben.mjs`), Meer, Bach, Häuser, Stände, Zuschauergalerie, bewachsene Sitzstufen | 141 |
| `echo` | Das Echo | Orakel | https://claude.ai/artifact/EWvKUjHWMDd3GV2bMEqaHd | gespiegeltes Theater heil/verfallen, Klangstein, Echo-Turm | 140 |
| `echo/r2` | Das Echo, Runde 2 | Orakel | https://claude.ai/artifact/EZUYkccwvkhavhgHSTHjFZ | gespiegeltes Halbrund heil/verfallen, Klangstein, Riesenvase, Echo-Turm | 140 |
| `pruefung-der-fuenf` | Die Prüfung der Fünf | Götterberg | https://claude.ai/artifact/B9pyeZxtLtP72hcBTdkVcz | fünf Götterkolosse in drei Zuständen, Himmelsrisse, Lichtrinnen | 135 |
| `pruefung-der-fuenf/r2` | Die Prüfung der Fünf, Runde 2 | Götterberg | https://claude.ai/artifact/EsJSsXzcbPGhUUWMq2PhAe | nach Weltkarte und [Handschrift](AKT-3-HANDSCHRIFT.md): fünf Götterstatuen in drei Zuständen, Riesentafel, Lichtbahn, Tempel von vorn | 145 |
| `pruefung-der-fuenf/r3` | Die Prüfung der Fünf, Runde 3 | Götterberg | https://claude.ai/artifact/8Qa3q6Jhan1ujGRySya3QV | Farben aus Runde 1: Cremeboden, fünf farbige Götterreiche (Mensch: Runde 1 "fast besser", Entscheidung offen) | 145 |
| `pruefung-der-fuenf/r4` | Die Prüfung der Fünf, Runde 4 | Götterberg | https://claude.ai/artifact/JD4uBuRnvf5ExrH3RBKhhR | alte Karte (Runde 1) mit neuem Tempel und fünf Siegeln, ohne Himmelslöcher und Bodenlinien (Wunsch Mensch 25.12.) | 144 |
| `orogas-klopft` | Orogas klopft | Götterberg | https://claude.ai/artifact/CGccBvbjRhczYJ3k7P5ZsG | Tor mit fünf Riegeln in sechs Zuständen, Pflasterwellen, Riesentee | 130 |
| `orogas-klopft/r3` | Orogas klopft, Runde 3 | Götterberg | https://claude.ai/artifact/XbPaaYBpTS8d1r8xabmzUE | nach Weltkarte und [Handschrift](AKT-3-HANDSCHRIFT.md): Lichttor mit Petrolkuppel und Goldflügeln, Fliederfels, Wolken mit Goldsaum, Bodenlichtfächer, Geländestufen, Orogas-Torfigur; wartet auf Abnahme | 145 |
| `sechster-stuhl` | Der sechste Stuhl | Götterberg | https://claude.ai/artifact/CEraA8FTvvJc9mL7fuBmj9 | Göttertafel, sechs Stühle, Kerzenberg, Sternbilder, Feuerschalen | 133 |
| `sechster-stuhl/r2` | Der sechste Stuhl, Runde 2 | Götterberg | https://claude.ai/artifact/U33f4LS8zqHqzSFGSZFzHi | nach Weltkarte: Riesentafel auf Sternenspiegel, sechs Götterstühle, Tempel, Feuerschalen, Orogas beim Sieg | 142 |
| `drei-tore/r4` | Drei Tore, Runde 4 (ruhiger, Quellenvolk; eingebaut) | Orakel | https://claude.ai/artifact/ARRPxbCMLjBDcXjHENDRGA | dunstiger Horizont, Akteure mit Rückzug, `export/quellenvolk` (Baukasten) | 141 |
| `mondspiegel/r3` | Der Mondspiegel, Runde 3 (Quellenvolk bei Fackeln; eingebaut) | Orakel | https://claude.ai/artifact/9Ds1usgHRjg7T6CQxS1PLw | 86 Akteure, Häuser am Rand, Nachtfarben | 143 |
| `mondspiegel/r4` | Der Mondspiegel, Runde 4 (Volk als Publikum, ohne Flüsse; eingebaut) | Orakel | https://claude.ai/artifact/9Ds1usgHRjg7T6CQxS1PLw | Sitzreihen-Publikum, Theatersegel, Steinterrassen, Maskenstand; `quelle/kit.mjs` | 143 |
| `drei-tore/r5` | Drei Tore, Runde 5 (Leben aus dem Gelände; eingebaut) | Orakel | https://claude.ai/artifact/ARRPxbCMLjBDcXjHENDRGA | Quellfels mit Steinrinne, Quaderhäuser auf Terrassen, Opfermarkt; `quelle/kit.mjs` | 141 |
| `echo/r3` | Das Echo, Runde 3 (Quellenvolk; eingebaut) | Orakel | https://claude.ai/artifact/4kiQWh5iJKB9a7Xi7FNt63 | 63 Akteure, Häuser, Ziegen, Wasser | 140 |
- Wolkenhirten (Volk des Götterbergs, 25.12.): Prüfung der Fünf `export/pruefung-der-fuenf/r5/` (Farben und Aufbau wie r4, nur Bewohner), Fläche https://claude.ai/artifact/DH3Vu7Kp3bMT5pPSYCKEjy
- Wolkenhirten: Der sechste Stuhl `export/sechster-stuhl/r3/` (Horizont ruhiger), Fläche https://claude.ai/artifact/YbEWC7JDgUFbDzNGNUKwTe
- Wolkenhirten: Orogas klopft `export/orogas-klopft/r4/` (Horizont ruhiger, Wache erschrickt beim Klopfen), Fläche https://claude.ai/artifact/3Mwkbt1PbdE796irSe41CU. Figuren und Werkzeug: `export/wolkenhirten/`, Code `src/wolkenhirten.js`

## 2l-6. Entwurf "Nach Brontars Gewitter" (aufgehoben für die nächste Karte): `docs/design/export/strasse-der-riesen/v2/`
Mensch 23.12.: Design für die nächste Akt-III-Karte behalten. Olivenwiese im Abendgold, helles Riesenpflaster, Kopf-Herberge, Statuenfüße, Schild-Becken, Blitz, Helm, Hand; Teile in `v2/quelle/`, Anordnung passt nur zum Weg der Straße der Riesen. Fläche https://claude.ai/artifact/U1gjHPsk6PqwPNpbjgZ2xk.

## 2l-2. Weltebenen (Insel + Welten-Ebene, abgenommen 20.12., nur Testserver): `assets/welten/weltebenen/`
Insel = Variante 1 (Marker, Schild, Siegel, Rahmen, Leiste neu; Szene aus 2l), Welten-Ebene = Kunst aus Variante 2 (`welt2-nebel.svg`, `welt2-entdeckt.svg`, `welt2-nebelrand.svg`, `welt2-motion.json`, `insel-motion.json`, `figures/`). Bauvorlage `elemente/Start-Weltebenen.md`; Fläche https://claude.ai/artifact/LXQPGT39Yx5STVgCxDYpba (Variante 2 pur: https://claude.ai/artifact/45oc582TPRmbchjicbaCCd). Brief `briefs/weltebenen.md`.

## 2l. Weltkarte "Das Lindenreich" V3b (B-311, Startbildschirm statt Regal, erweiterbar): `docs/design/export/weltkarte/`
Szene `weltkarte-scene.svg` (ohne Miniaturen; 3 Abzweigungen, 4 Inselplätze), Ortsminiaturen `orte/<id>.svg` + `orte/<id>-nacht.svg` (meadow, ice, volcano, graveyard, fork, mine, coast, pirates, race = Grand-Prix-Insel, xmas, frei-insel), Delta `weltkarte-akt2-delta.svg`, Wolkenbänke `nebel-`/`fluch-<anker>.svg` (bei `frei-ost|sued|west` nur dünner Dunst, dazu "?"-Schild `orte/frei-insel.svg`), Dunst `dunst-insel(-nacht).svg`, `feuer-stoss.svg`, `weltkarte-motion.json`, `data.json`, `figures/` (siegesfahne, wagen, leuchtfeuer, drache, rauch), Generator `weltkarte-quelle/`, Zeichenflächen `flaeche/`; Bauvorlage `elemente/Start-Weltkarte.md`; Fläche https://claude.ai/artifact/BcMUdU6WWFHdhrKGBWgWhN (Reihe V3 abgenommen 12.12., Reihe V3b = Erweiterbarkeit, wartet auf Abnahme). Neuer Ort: Abschnitt "Erweiterbarkeit" der Bauvorlage.

## 2m. Erzählerin Alva (B-329, Halbfigur für Gespräche): `docs/design/export/erzaehlerin/`
- Akt I und II: Lindenpfad-Outfit mit Haarspange, drei Ausdrücke in `assets/alva/alva-lindenpfad-*.webp` (Quellen: `akt-1-entwurf/`). Die alten Vektorporträts (`alva-freundlich|besorgt|jubelnd.svg`) liegen nur noch als Entwurf im Ordner.
- Akt III: Olivenhain-Outfit mit sechs Ausdrücken in `assets/alva/alva-olivenhain-*.webp`. Einsatz auf den Tafeln im [Story-Brief](briefs/akt-3-story.md#alvas-porträts-im-olivenhain-outfit).
- Sprachbox und geführter Einstieg: `docs/design/export/einstieg/`, Bauvorlage `elemente/Overlay-Einstieg-Sprachbox.md`, Fläche https://claude.ai/artifact/6Frkt6HCvBEGFn8wqBEzc4. Teile `UI-Sprachbox` (Box, Namensschild, Überspringen), `UI-Zeigepfeil-Zielring`, `UI-Sperroptik`.
- Alva auf dem Endbildschirm (Sieg/Niederlage, Normal und Albtraum): `export/einstieg/ende.css`, `ende-texte.json`, Bauvorlage `elemente/Overlay-Ende-Alva.md`, Fläche https://claude.ai/artifact/1GLmUAJ8er4594yiwDiQq9.

## 3. Karten-Referenz (Maßstab): `docs/design/karten-referenz/`
`STILREGELN.md` + `wiese.jpg`, `wiese-albtraum.jpg`, `nachtfriedhof.jpg`, `grandprix-albtraum.jpg`. Original-HTMLs in Claude Design nie ganz lesen.

## 4. Design-System: `docs/design/system/`
- Regeln: `README.md`. Tokens: `TOKENS.md` (95 KB, nur `grep`), `tokens.css`, `tokens.json`.
- Bauteile (`komponenten/<Name>/README.md`): AbilityButton, EndCard, HudBar, LevelBadge, MapCard, Plaque, PriceTag, RingMenu, RoundButton, WaveButton.
- Icons (`icons/`): faehigkeit-kaelte, faehigkeit-meteor, faehigkeit-reparatur, hud-gold u. a.

## 5. Briefs: `docs/design/briefs/`
Je Karte ein Brief (inkl. Albtraum): bergwerk, bergwerk-albtraum, grandprix-albtraum, kuestenwacht, zangenangriff-erntefest, zangenangriff-erntefest-albtraum, piraten, piraten-albtraum, wiese-neu, wiese-albtraum-neu, eiswelt-neu; `buecher-uebersicht.md`.

## 6. Bauvorlagen (Elemente): `docs/design/elemente/<ID>.md`

- [Menue-Gegnerbuch](elemente/Menue-Gegnerbuch.md) (B-336): Alvas Pergament-Doppelseite mit Gegnerporträts, Schattenrissen, Seitenwahl und Kontertipps. [Privater Entwurf](https://towerdefence-design-studio.reflectivespark4.chatgpt.site/gegnerbuch/#buch).
Format: `.claude/skills/design/bauvorlage-format.md`. Eine Zeile je Datei (Überschrift gekürzt); ähnliche Karte = Ausgangspunkt für das Delta.

| ID | Inhalt |
|---|---|
| Tageskarte-Abzeichen | (B-366): Laternen-Abzeichen Funke/Flamme/Leuchtfeuer/Mondlicht (erreicht/nächstes/gesperrt, 120/44), Wachssiegel, Tageskarte neu, vier Kosmetik-Belohnungen; export/tageskarte-abzeichen/, Fläche 79yuoHi9LTLH85W68RuJLd |
| Albtraum-Abzeichen | (Runde 2): Medaille mit Oger-Kopf in Bronze, Silber, Gold, dazu offen und gesperrt, in den Größen 200, 120, 64, 44, 40, 3 |
| Albtraum-Gold-Anzeige | (Runde 2): HUD-Chip mit der Gold-Bedingung der Karte, erfüllt oder verpasst, mit Aufblitzen, Meldung und Handy-Zeichen |
| Albtraum-Kartenauswahl | (Runde 2): Startbildschirm mit Umschalter Normal/Albtraum, Kartenkarten mit Vorschau im Kartenstil, Abzeichen-Slots,  |
| Albtraum-Sieg | (Runde 2): Sieg- und Niederlagebildschirm im Albtraum mit einfliegender Medaille, Bedingungsliste, Werten, Belohnung bzw. näch |
| Albtraum-Stimmung | (B-184, auch Nacht-Look B-185): Nacht-Tönung, rötliches Licht, Vignette und Glut am Weg, nur auf dem Spielfeld |
| C | Block C: Inhaltsverzeichnis (Vollbild C1, HUD C2, Fähigkeiten/Wellenstart C3, Fahne G5-Rest) |
| D | Block D: Inhaltsverzeichnis (Ringmenü C4, Startbildschirm und Plaketten C5) |
| E | Block E: Inhaltsverzeichnis (Handy C6) |
| Effekte-Aufstieg | (B-174): Lichtsäule beim Aufwerten auf Stufe 3 (alle Türme) |
| Effekte-Brandflaeche | (B-176): Optik der Brandfläche (Kanone Stufe 3): 2 s brennender Boden |
| Effekte-Eisboden | (B-176): Optik des Eisbodens (Frost Stufe 3): Eisfläche, die am Boden verlangsamt |
| Effekte-Falkenauge-Laser | (B-259): roter Laser des Falkenauges (Scharfschütze Stufe 3): Zielstrahl und Schuss, Breite „mittel“ |
| Effekte-Gewitter | (B-175, angepasst B-258): Optik des Gewitter-Einschlags (Blitz Stufe 3) mit Ankündigung, Umkreis und Schutzbruch |
| Effekte-Gift | (B-257): Giftpfeil mit Spur, Giftzeichen am Gegner (1–3 Dosen), Heilsperre |
| Effekte-Markierung | (B-176): Optik der Markierung (Scharfschütze Stufe 3): Zielstrahl, Leuchtspur, Fadenkreuz am Ziel |
| Effekte-Mehrfachschuss | (B-175, angepasst B-257): Salve des Königsjägers (Pfeil Stufe 3): bis zu drei Giftpfeile gleichzeitig |
| Effekte-Netz | (B-257): Fangnetz des Königsjägers: Netzbündel im Flug, Gefangene am Boden (Flieger, Irrlicht, Glutling), Boss reißt das Netz |
| Effekte-Schutzbruch | (B-258): Kettenblitz bricht Schutz: Magier-Blase, Käferschale, Elite-Schild; gemeinsames Zeichen „Schutz gebrochen“ |
| Gegner-Albtraum | (Runde 2): Albtraum-Look für alle 13 Gegnertypen und Elite, eine Regel, Farben je Kartenstil A/B/C |
| Gegner-Elite | (G7-Erweiterung): Elite-Abzeichen und Fußring für Elite-Gegner mit Eigenschaft schnell, Schild oder Selbstheilung |
| Gegner-Fledermaus | (G7-Erweiterung): fliegender Gegner `bat`, Radius 9, von Kanone und Frost nicht getroffen. |
| Gegner-Glutling | (G7-Erweiterung): Feuergeist `ember`, Radius 10, Frost wirkt nicht (Dampf statt Eis). |
| Gegner-Irrlicht | (G7-Erweiterung): schwebendes Licht `wisp`, Radius 10, weicht langsamen Geschossen aus („Verfehlt“). |
| Gegner-Klagegeist | (G7-Erweiterung): schwebender Klagegeist `wail`, Radius 10, lähmt alle 6 s Türme im Radius 1,5 für 1,5 s |
| Gegner-Schatten-Fussvolk | (B-385): Akt-III-Gegner, Nyktars Gefolge; Entwurf https://claude.ai/artifact/TRvWUUMbdCjA3e6FeQYBc1, SVG in `docs/design/export/gegner-akt3/` |
| Gegner-Schattenlaeufer | (B-385): Akt-III-Gegner, Nyktars Gefolge; Entwurf https://claude.ai/artifact/TRvWUUMbdCjA3e6FeQYBc1, SVG in `docs/design/export/gegner-akt3/` |
| Gegner-Steinsoldat | (B-385): Akt-III-Gegner, Nyktars Gefolge; Entwurf https://claude.ai/artifact/TRvWUUMbdCjA3e6FeQYBc1, SVG in `docs/design/export/gegner-akt3/` |
| Gegner-Runengeist | (B-385): Akt-III-Gegner, Nyktars Gefolge; Entwurf https://claude.ai/artifact/TRvWUUMbdCjA3e6FeQYBc1, SVG in `docs/design/export/gegner-akt3/` |
| Gegner-Nachtharpyie | (B-385): Akt-III-Gegner, Nyktars Gefolge; Entwurf https://claude.ai/artifact/TRvWUUMbdCjA3e6FeQYBc1, SVG in `docs/design/export/gegner-akt3/` |
| Gegner-Akt-III | (B-396): Hoplit, Satyr, Zentaur, Golem, Minotaurus, Hydra, Harpyie, Talos, Zerberus; Endbosse Zyklop und Medusa; dazu Amazone, Heilpriesterin, Orakel-Priester (freigegeben 23.12.). freigegeben 23.12., alle 14 im Spiel (Satyr, Heilpriesterin, Orakel-Priester, Hydra, Harpyie, Talos, Zerberus noch auf keiner Karte); Fläche https://claude.ai/artifact/XhdcuGgxLajYRR9fKsjGar, SVG `docs/design/export/gegner-akt3-pruefung/`, [Vorlage](elemente/Gegner-Akt-III.md) |
| Gegner-Nyktar | (B-385): Akt-III-Gegner, Nyktars Gefolge; Entwurf https://claude.ai/artifact/TRvWUUMbdCjA3e6FeQYBc1, SVG in `docs/design/export/gegner-akt3/` |
| Gegner-Nekromantin | (G7-Erweiterung): Nekromantin als echter Endboss: neue große Figur mit Umhang, Leuchtstab, Boden-Aura und Phase 2 |
| Gegner-Panzerkaefer | (G7-Erweiterung): Käfer `beetle`, Radius 12, Schale mit 5 Schichten, die sichtbar zerbricht. |
| Gegner-Totengraeber | (G7-Erweiterung): Totengräber `digger`, Radius 13, hält 2 s an einem Grabhügel am Weg und gräbt 3 Skelette aus |
| Grabstelle-Mine/Eis/Vulkan/Piraten/Erntefest | (B-367, nur Entwurf, noch nicht im Spiel): je Karte gemalte Grabstelle für den Totengräber, Zustände `closed`/`digging`/`open`, Normal und Albtraum; `docs/design/export/totengraeber/`, Bauvorlage `elemente/Karte-Totengraeber-Grabstellen.md` |
| HUD-Albtraum-Holz | (Runde 2): Holz der HUD-Plaketten je Karte im Albtraum (und Nacht-Look) mit Rand-Deko, dazu Albtraum-Plakette und Boss-Lei |
| HUD-Bossleiste | (C-Erweiterung): Lebensleiste für Bosse oben im freien Stück der Kopfleiste |
| HUD-Faehigkeiten | (C3): Meteor, Kälte, Reparatur |
| HUD-Knoepfe | (C2): Hilfe, Ton, Tempo, Pause |
| HUD-Leiste | (C2): Gold / Welle / Leben |
| HUD-Turmwahl-Uebergang | (nur bis Block D) |
| HUD-Wellenknopf | (C3): Wellenstart, Vorschau, Kartenwahl im unteren Band |
| Handy-Hoch | (B-137): nur Drehhinweis |
| Handy-Quer | (B-137): Querformat ist das Handy-Layout |
| Karte-Albtraum-Grundlage | (B-194): Albtraum-Look je Karte als eigene gemalte Palette und Rand-Deko statt Filter, ohne Vignette |
| Karte-Bergwerk-Albtraum | (B-287): Albtraum-Look der Zwergenmine, Variante A "Mondnacht, Kristallschein" – verlassene Mine bei Nacht, Licht nu |
| Karte-Bergwerk | (B-282): gemalter Look der Karte Bergwerk, Variante 2 "Canyon (vorher)" mit Berg, Zwergengesicht-Toren und Zwergensiedlung im |
| Karte-Eiswelt-Albtraum | (B-196): Eiswelt im Albtraum: Düstere Magie kalt (Stil C) in Dämmerblau/Violett mit gefrorenem See, offenem Wasser mi |
| Karte-GrandPrixRing-Albtraum | (B-277 bis B-280): Grand-Prix-Ring im Albtraum als Neon-Nachtrennen unter Flutlicht, Variante A plus freundlich |
| Karte-Kuestenwacht-Albtraum | Sturm-Nacht: Delta auf der Küstenwache (Meer indigo, Wolkenbank, Regen, Blitze, 3 Hindernisse) |
| Karte-Kuestenwacht-Geisterflotte | Geisterflotte: Mondnacht, Geisterschiffe, Irrlichter, Nebel, warme Stadt, 4 Hindernisse |
| Karte-Kuestenwacht | (B-298 Teil B): gemalter Look der Küstenwache, Burg-Festung im Abendrot, als fertige Szene-SVG |
| Karte-Nachtfriedhof-Albtraum | (B-216): Albtraum-Optik für `graveyard`, glühende Gruft-Tore, rote Augen im Wald, Glutrisse, violetter Nebel |
| Karte-Nachtfriedhof-B | (Variante B "Gräberallee, Moorpfad"): Neugestaltung von `graveyard` normal und Albtraum, nur Zeichnen |
| Karte-Nachtfriedhof | (B-212): neue Karte `graveyard`, dunkles Moor bei Nacht mit zwei Friedhöfen, aus denen Skelett-Trupps kommen |
| Karte-Pirateninseln-Albtraum | ABGELÖST durch B-333 (Karte-Pirateninseln-Akt2). (B-291): Pirateninseln im Albtraum, Variante B „Eisige Nordsee“, als fertige Szene-SVG plus bewegte Figuren |
| Karte-Pirateninseln | (B-289): gemalter Look der Karte Pirateninseln, Stil A "Comic, verspielt", als fertige Szene-SVG |
| Karte-Rennstrecke-Rennleitung | Karte-Rennstrecke-Rennleitung: Rennleitung im rechten Rand des Grand-Prix-Rings neu gezeichnet; Leitplanken rechts und unten entfallen |
| Karte-Rennstrecke | Karte-Rennstrecke: neue Karte `race`, Grand-Prix-Ring: Asphaltstrecke mit Curbs, Startaufstellung und Zielbogen auf dem Wiesenboden, Tribüne |
| Karte-Vulkan-Albtraum | (B-199): Vulkan im Albtraum: Verbrannte Erde mit viel Lava (Stil B): schwarzrote Kruste, Lavaseen, Lavafall und Lavast |
| Karte-Wellenfahne | (Rest von G5): Wellenzahl auf der Fahne, Fahne klickbar |
| Karte-Eiswelt-Neu | Eiswelt als kalter Tag im "Eishafen Frostmark": 38 Hindernis-Kacheln, Eisstraße, Frostmark-Tor, 197 Bauplätze |
| Karte-Vulkan-Neu | Vulkan als "Drachenhort von Glutfels" im Glutabend: lebendiger Drache mit Feuer/Rauch-Takt, 54 Hindernis-Kacheln (nur Ruinen, keine Häuser, Glutsee rechts unten im Feld), Lava gemalt, 160 Bauplätze |
| Karte-Vulkan-Albtraum-Neu | Vulkan Albtraum "Der Drache ist erwacht": Delta auf 2j (Glutnacht-Grade, größerer Drache mit Glutaugen, Fluchgold, Gerippe, Schädel, Augenpaare, Aschenregen, brennende Ruinen, sparsame Risse), Bauplätze 160 wie Normal | 2k | `elemente/Karte-Vulkan-Albtraum-Neu.md` |
| Karte-Eiswelt-Albtraum-Neu | Eiswelt im Albtraum "Die Ewige Nacht von Frostmark": Delta auf Eiswelt neu, Eingefrorene, Frostportal, Geisterfeuer |
| Karte-Wiese-Albtraum-Neu | Wiese im Albtraum "Der Fluch von Lindenbach": Mondnacht im Nebelmoor, Delta auf Wiese neu, 17 Hindernis-Kacheln verfallen/verflucht, Spukbaum-Rand, Leuchtfeuer am Lindentor, 211 Bauplätze |
| Karte-Wiese-Albtraum | (B-195, wird durch Karte-Wiese-Albtraum-Neu ersetzt): Wiese im Albtraum: Verfluchter Wald (Stil A) mit verdrehten Spukbäumen, Augenbüschen, Leuchtpilzen, Mondlicht  |
| Karte-Zangenangriff-Erntefest | Zangenangriff als Herbstdorf im Erntefest, zwei Varianten (A zurückhaltend, B mutig) |
| Karte-Zangenangriff-Erntefest-Albtraum | Albtraum "Fest verwüstet" zu Variante B, Mondnacht mit Kürbislaternen (Delta auf Normal-B) |
| Karte-Zangenangriff-Albtraum | (B-197): Zangenangriff im Albtraum: verbrannte Steppe (Stil B) mit dürrem Gras, verkohlten Bäumen, glimmenden H |
| Karte-ZweiFronten-Albtraum | (B-198): Zwei Fronten im Albtraum: Düstere Magie auf Friedhofsgras (Stil C) mit zwei Gruften als Gegner-Eingängen |
| Karte-Weihnachtsdorf-Tannennacht | (B-303b): Weihnachtsdorf V4 Nacht-Look mit Lichterschein, Szene-SVG plus Bewegung (Fenster, Ketten, Nebel, Schnee), Bauvorlage unter `export/weihnachtsdorf/vorlagen/` |
| Karten-Eiswelt-See | Karte-Eiswelt-See (Nachfolger B-262): Gefrorener See in einer Lichtung und offenes Wasser rechts unten, Normal und Albtraum |
| Kosmetik-Aussehen | (Runde 2): Menü „Aussehen“ mit Schaltern für Nacht-Look je Karte und goldene Türme, Vorschau rechts und Freischalt-Hinweis |
| Layout-Vollbild | (C1) |
| Menue-Ring-Bauen | (C4): Turm auf freier Kachel bauen |
| Menue-Ring-Turm | (C4): Verbessern, Verkaufen, Zielwahl |
| HUD-Pfadwahl | (B-362): Pfadwahl auf Stufe 2: Knöpfe A/B mit Pfadsymbol und Chip, Plakette mit Kurznamen, Handy-Pfadkarten; Symbole `export/pfadwahl/symbol-*.svg` |
| Overlay-Ende-Alva | (B-329): Alva mit Sprachbox neben der Ergebniskarte bei Sieg und Niederlage, Desktop und Handy quer |
| Overlay-Spielende | (C5): Gewonnen / Verloren als Plakette, Pause-Banner |
| README | Bauvorlagen Stil 1 |
| Seite-Styleguide | (B-164): Testseite mit allen Bauteilen des Spiels auf einen Blick |
| Start-Buecherregal | (B-284): Regal mit drei Kapitelbüchern, die Karten stecken als Lesezeichen im Fächer, vor dem Kartenblatt (B-253) |
| Start-Weltkarte | (B-311): Weltkarte „Das Lindenreich“ als Startbildschirm, Ort für Ort, Wolkenbänke, Grand-Prix-Insel als Special, freie Gebiete, Akt 2 mit Drache; ersetzt Start-Buecherregal |
| Start-EndlosHintergrund | (B-264): eigener Hintergrund der Kartenauswahl im Modus Endlos (Abenddämmerung zum Horizont) |
| Start-Kartenwahl | (C5): Startbildschirm mit Kartenkarten |
| Start-Regal-Normal-Deko | (B-285): warmes Gegenstück zur Albtraum-Stimmung im Normal-Regal: Kleinkram in den Buchlücken, Messing und Goldprägu |
| Startbildschirm-Kartenauswahl-6 | Start-Kartenwahl-6 (C5b): Kartentisch mit Kacheln in zwei Reihen und Detailtafel, für 6 bis 8 Karten (Normal und Albtraum) |
| Startbildschirm-Kartenblatt | (C5d): Kartenwahl als aufgeschlagenes Buch mit Kartenreitern; Reiter wählt, „Spielen“ im Buch startet |
| Startbildschirm-Kartenreihe | (C5c): eine Reihe mit 5 großen Kartenkarten je Seite, Blätter-Pfeile und Seitenpunkte; ein Klick startet |
| Tuerme-Pfadmerkmal | (B-362): Stufe 3 je Pfad erkennbar: Fußring und Chip A/B, Aufsatz B je Turm (`export/pfadwahl/aufsatz-*.svg`, `marker-*`), Aufstiegs-Effekt je Pfad (`pfad-motion.json`) |
| Tuerme-Blitz | (B-172): Stufe 3 „Sturmspule“ als eigene Figur des Turms Blitz |
| Tuerme-Frost | (B-172): Stufe 3 „Eiszitadelle“ als eigene Figur des Turms Frost |
| Tuerme-Kanone | (B-172): Stufe 3 „Mörserfestung“ als eigene Figur des Turms Kanone |
| Tuerme-Koenigsjaeger | (B-257): Pfeilturm als „Jäger“: Stufe 1–2 mit Giftköcher, Höchststufe „Königsjäger“ (neue Figur statt Adlerhorst, Mehrf |
| Tuerme-Pfeil | (B-172): Stufe 3 „Adlerhorst“ als eigene Figur des Turms Pfeil |
| Tuerme-Scharfschuetze | (B-172): Stufe 3 „Falkenauge“ als eigene Figur des Turms Scharfschütze |
## 2n. Sprecher der Story-Tafeln: `docs/design/export/sprecher/`
- Halbfiguren, Arme unter Rüstung bzw. Umhang, geschlossene ruhige Hände, viewBox wie Alva, je zwei Ausdrücke (`oger-gemuetlich|boese`, `nekromantin-hoeflich|bedrohlich`), Formen 1:1 aus den Gegnerfiguren; Generator `quelle/`.
- Bauvorlage `elemente/Overlay-Story-Sprecher.md`, Brief `briefs/story-stimmen.md`, Fläche https://claude.ai/artifact/QppomRJs5rwr5tcmgBR2VM. Sprachbox = `UI-Sprachbox` (unverändert). Eingebaut.
- Dazu von Codex, je ein Ausdruck: `glimmer-schlaefrig`, `bauer-froh`, `zwergenmeister-herzlich` (ohne Generator, die SVG ist die Quelle).
- Die neu gezeichnete Karawanenführerin hat drei Ausdrücke in `assets/sprecher/karawanenfuehrerin-*.webp`. Akt I zeigt sie froh. In Akt II zeigt sie Reue nach dem Erntefest und vor der Wiese; auf den übrigen Tafeln ist sie ernst.

## 2o. App-Icon "Alva's Light" (Wachturm mit Alvas Laterne): `docs/design/export/logo/`
- `logo-laterne.svg` (180/192/512) und `logo-laterne-klein.svg` (favicon, 32: nur Laterne, dunkel auf Gold, Mensch 22.12.). Fläche https://claude.ai/artifact/3PAXtwmKfzjrUxtQ4nhtzY, Bauvorlage `elemente/UI-App-Icon.md`. Eingebaut (Mensch 22.12.).
- Turm auf Rot, Lindenblatt-Wappen und Wächterlinde sind abgelöst.

## 2p. Pirateninseln Akt II "Die Nacht der Entführung" (B-333, abgenommen 14.12.): `docs/design/export/piraten-akt2/`
- Wiederverwendbar: nachtfaehre, alva-kaefig, knochenhai, seelenstrudel, leerer Haken, Grabstein, Küsten-/Wegband-/Steg-Generator (`quelle/gen.mjs`).
- Bauvorlage `elemente/Karte-Pirateninseln-Akt2.md`; Fläche https://claude.ai/artifact/EYNBSEuCrJ76Evu68u6ZvX

## 2q. Titelbild Hochformat "Die Wacht am Morgen" (V1, 22.12.): `docs/design/export/titel/`
- Bauvorlage `elemente/Titelbild-Hochformat.md`, Fläche https://claude.ai/artifact/8aJX6fcJ8VrSssbp3ti2Fq.

## Akt-III-Sprecherporträts (abgenommen 23.12.): `docs/design/export/sprecher/akt-3-entwurf/`
Hermion (im Spiel, `assets/sprecher/hermion-froh.webp`), Brontar, Pyrrheus, Chionea, Anemor, Selandra, Orogas (noch nicht im Spiel).

- `2l-3 orte/orogas`, `2l-3 orte/sechsterstuhl`: Finale-Orte auf der Insel (Lichttor mit Riegeln, Göttertafel), Bauvorlage docs/design/export/alte-welt/finale-orte/.
