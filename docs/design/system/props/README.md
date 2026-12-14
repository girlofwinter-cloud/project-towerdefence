# Prop-Bibliothek (B-294)

Wiederkehrende Formen der Karten als benannte Teile. Quelle im Spiel: `src/props.js` (reine SVG-Strings, in Node testbar). Die `.svg`-Dateien hier sind der Tag-Farbsatz jedes Teils und werden mit `node scripts/design-props.mjs` aus `src/props.js` erzeugt (danach `node scripts/design-tokens.mjs`). Ein Test (`tests/props.test.js`) vergleicht Dateien, Tokens und Code.

## Regeln
- **Abgleich:** Prop-SVG und `src/props.js` (bzw. `PROP_PALETTES` in `src/config.js`) immer im selben PR ändern, nie nur eine Seite.
- **Maße:** Entwurfs-px (Kachel = 57). `viewBox` der Datei = Sichtfeld, `data-foot` = Fußpunkt (dort steht das Teil auf dem Boden; bei Teilen mit negativem Ursprung der Mittelpunkt/Anker).
- **Varianten:** `<teil>@schnee` (Schneekappen), `<teil>@augen` (Augen im kahlen Baum). Tag/Nacht ist keine Variante, sondern der Farbsatz (`tag`, `nacht`).
- **Farben:** nur über die Token `prop.<teil>.tag` und `prop.<teil>.nacht` (Palettenschlüssel in Reihenfolge, siehe `TOKENS.md`). Kontur immer `ink` (#2b1a10). Tag = Wiese, Nacht = Nachtfriedhof; die Eis-Teile gibt es nur in einer Palette.
- **Szenen-Export:** `propsSceneSvg(items, viewBox, { mode })` setzt Teile mit Fußpunkt auf (x, y) und expandiert sie zu einzelnen `path`/`ellipse`/`circle`/`rect`-Elementen (kein `<use>`, kein `<g>`, kein `transform`), damit `src/svg-figure.js` sie liest.
- **Bauvorlage:** verweist mit der Zeile `Props: tanne@schnee x12, palme x6, ...` auf die Teile (Format siehe `.claude/skills/design/bauvorlage-format.md`). Neue Teile erst hier und in `src/props.js` anlegen, dann verweisen.
- Nebel, Rauch, Glut, Schneefall und Polarlicht sind Bewegungsschichten (Canvas), keine Props.

## Teile
| Name | Sichtfeld (x y b h) | Fußpunkt | Varianten | Token (Palettenschlüssel) | Herkunft |
|---|---|---|---|---|---|
| `tanne` | 0 0 60 96 | 36 92 | `@schnee` | `pine`, `trunk`, `snowCap` | PINE (Wiese, Eiswelt, fork, twin, Friedhof) |
| `laubbaum` | 0 0 72 90 | 42 86 | - | `round`, `trunk`, `fruit` | ROUND (Wiese, fork, twin) |
| `kahlbaum` | 0 0 72 90 | 42 86 | `@augen` | `trunk`, `pine`, `eye` | BARE (Vulkan); Augen neu |
| `fels` | 0 0 36 26 | 20 23 | `@schnee` | `rock`, `snowCap` | ROCK (alle Karten) |
| `palme` | 0 0 72 100 | 30 92 | - | `pine`, `trunk` | neu (Pirateninseln, Strandkarten) |
| `busch` | 0 0 56 38 | 28 33 | - | `round`, `pine` | neu (Normal-Look, aus dem Albtraum-Busch abgeleitet) |
| `farn` | 0 0 44 40 | 22 36 | - | Token von `busch` | neu |
| `laterne` | 0 0 40 84 | 20 78 | - | `trunk`, `lampLight`, `lampGlow` | neu; Nacht mit Lichthof, Tag ohne |
| `zaun` | 0 0 57 40 | 28 36 | - | `trunk` | neu, ein Segment = eine Kachel |
| `kristall` | 0 0 44 60 | 22 56 | - | `crystal` | neu (Eiswelt, Mine) |
| `wellenkringel` | -14 -7 28 14 | 0 0 (Mitte) | - | `curl` | PIRATES_CURL |
| `bruecke` | -52 -40 104 80 | 0 0 (Mitte) | - | `bridge`, `bridgeMoss` | Wiese (Brücke des Builders); Planken flach statt Verlauf `p-wood` |
| `schneeinsel` | 0 0 120 76 | 60 60 | - | `ice`, `pebble` | neu, Eis-Gruppe (Insel mit Kiesel-Ring) |
| `eisscholle` | 0 0 70 44 | 35 34 | - | `ice` | Eis-Gruppe, Muster der Eisplatten aus der Pirateninseln-Albtraum-Szene |
| `eisschiff` | 0 0 120 100 | 60 88 | - | `ice`, `bridge` | neu, Eis-Gruppe (festgefroren) |
| `eisloch` | -28 -22 56 44 | 0 0 (Mitte) | - | `ice`, `deep` | früheres PIRATES_NM_WHIRL (B-291, durch B-333 abgelöst) |
| `orca` | -30 -30 60 50 | 0 0 (Anker) | - | `orca`, `ice` | früheres PIRATES_NM_ORCA (B-291, durch B-333 abgelöst) |

Die Pirateninseln-Szenen (`src/scenes/pirates*.js`) bleiben unverändert eingebrannt; Palme, Kringel und Eis-Teile sind zusätzliche Symbole für neue Karten.
Nutzen für die Eiswelt: `tanne@schnee`, `fels@schnee` und `kristall` sind dieselben Zeichnungen wie dort (PINE/ROCK mit Schnee), nur Palette; `schneeinsel`, `eisscholle`, `eisschiff`, `eisloch`, `orca` sind für künftige Eis-Karten.
