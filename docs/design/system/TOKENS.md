# Tokens: Gemalt und warm

Erzeugt aus `tokens.json` mit `node scripts/design-tokens.mjs`. Nicht von Hand ändern.

## Farben (686)

| Token | Wert | Verwendung |
|---|---|---|
| `enemy-book-backdrop` | `#1b1410a6` | Abdunklung hinter dem Gegnerbuch. |
| `enemy-book-shadow` | `#16090188` | Schatten der Buchkanten. |
| `enemy-book-check` | `#a53220` | Plakette mit Häkchen auf dem ausgewählten Porträt. |
| `enemy-book-inset` | `#5a3a2222` | Innenschatten der unbekannten Felder. |
| `enemy-book-portrait-shadow` | `#5a3a2233` | Schatten hinter dem großen Gegnerporträt. |
| `enemy-book-foot-shadow` | `#7a452022` | Bodenschatten unter dem großen Gegnerporträt. |
| `enemy-book-paper-shade` | `color-mix(in srgb, var(--paper-fold) 40%, transparent)` | Lasur der Felder mit Schattenriss und des großen Porträts. |
| `ink` | `#2b1a10` | Kontur überall: Ränder von Knöpfen, Plaketten, Figuren, Textumriss. Grund der Preisschilder und Tasten-Badges. style.css --ink, FIGURE_STYLE.outline. |
| `cream` | `#fff3d2` | Helle Schrift und Zahlen auf Holz und auf ink (15:1 auf ink). Icons auf Holzknöpfen. Kern der Falkenauge-Schuss-Spur und Einschlag-Blitz. style.css --cream. |
| `muted` | `#e8d3a8` | Nebentext auf Holz (Turm-Panel p). style.css --muted. |
| `hl` | `#ffe266` | Auswahl und Fokus: Fokusrahmen 3 px, Ring um gewählten Turm, zielende Fähigkeit, Pause aktiv. style.css --hl. |
| `bad` | `#ff6b5a` | Warnung im Text: wenig Leben (pulsiert). Nur auf ink oder Holz dunkel. style.css --bad. |
| `frame-bg` | `#1d3a1f` | Seitenhintergrund hinter der Bühne (body). Nur Fläche, kein Text darauf außer cream. |
| `overlay-bg` | `rgba(16,28,14,0.7)` | Abdunklung hinter Spielende-Overlay (#overlay). |
| `overlay-bg-mobile` | `rgba(16,28,14,0.78)` | Abdunklung hinter dem Spielende auf dem Handy. |
| `start-bg` | `rgba(16,28,14,0.45)` | Abdunklung hinter dem Startbildschirm (#start-screen). |
| `side-shade` | `rgba(16,28,14,0.35)` | Handy hochkant: Schatten der seitlichen Ränder (#app::before/::after). |
| `ring-yard` | `rgba(43,26,16,0.38)` | Dunkler Hof hinter dem Ringmenü (radial bis 45 %, aus bei 70 %). |
| `wood-a` | `#a4672f` | Holzleiste oben (Verlauf .plq, Pause-Banner, Overlay-Plakette). style.css --wood-a. |
| `wood-b` | `#7a4520` | Holzleiste unten, Ende aller Holzverläufe. style.css --wood-b. |
| `wood-btn` | `#b97a3e` | Textknopf aus Holz oben (.wbtn), Verlauf nach wood-b. |
| `btn-a` | `#d79a52` | Runder Holzknopf, Licht (radial bei 35 % 30 %). style.css --btn-a. |
| `btn-b` | `#8a5224` | Runder Holzknopf, Schatten. style.css --btn-b. |
| `wood-fig-a` | `#c88a4c` | Holz an Türmen und Brücke hell (Verlauf s1-wood, PAINTED_PALETTE.bridge[0]). |
| `wood-fig-b` | `#8a5326` | Holz an Türmen und Brücke dunkel, Rundschild des Schildträgers. |
| `wood-fig-c` | `#a9703d` | Zinnen und Brüstung an Pfeil- und Scharfschützenturm, Fahnenmast innen. |
| `gold` | `#f2c14e` | Gold: Münze, Stufe 2, Badges auf Knöpfen (.rb-badge, .ab-badge), Lebensbalken mittel. style.css --gold. |
| `gold-dark` | `#b9851d` | Innenring der Münze im HUD. |
| `gold-light` | `#ffe27a` | Preis auf ink (13:1), +Gold-Text beim Münzflug, Verbessern-Knopf im Ringmenü (Licht, nach gold-btn-b). SHOP_CARD.cost. |
| `gold-btn-a` | `#ffd45a` | Goldknopf oben (Wellenknopf, .wbtn-gold); Fortschritt der laufenden Welle. |
| `gold-btn-b` | `#e08a1c` | Goldknopf unten. |
| `wave-progress` | `{gold-btn-a} = #ffd45a` | Fortschrittsleiste im laufenden Wellenknopf (4 px, --wave-fill 0..1). |
| `sell-a` | `#e88a6a` | Verkaufen-Knopf im Ringmenü, Licht (.rbtn-red). |
| `sell-b` | `#a8412c` | Verkaufen-Knopf im Ringmenü, Schatten. |
| `price-poor` | `#ff9e8f` | Preis, wenn das Gold nicht reicht (auf ink 8:1), immer zusammen mit Durchstreichen. SHOP_CARD.costPoor. |
| `card-bg` | `#4e321d` | Turmknopf Fläche (SHOP_CARD.bg, bis zum Ringmenü). |
| `card-bg-active` | `#62402a` | Turmknopf gewählt, dazu Ring hl. |
| `card-icon-bg` | `#5fae48` | Fläche hinter dem Mini-Turm im Turmknopf. |
| `card-key-bg` | `#2e1d10` | Tasten-Badge am Turmknopf: Fläche. |
| `card-key-text` | `#fff4dc` | Tasten-Badge am Turmknopf: Schrift. |
| `flag-red` | `#c4452f` | Wellenfahne, Burgdach, Kanonier-Mütze. |
| `ribbon-win` | `{flag-red} = #c4452f` | Band der Spielende-Plakette: gewonnen. |
| `ribbon-loss` | `{stone-line} = #6b5a48` | Band der Spielende-Plakette: verloren. |
| `star-empty` | `#5a3a22` | Nicht erreichter Stern (Kartenkarte, Spielende). |
| `map-locked` | `#c9b89a` | Name einer gesperrten Kartenkarte. |
| `lock-shackle` | `#d9dde2` | Bügel des Schlosses auf gesperrten Karten, Klinge im Reparatur-Icon. |
| `heart` | `#e0393e` | Herz im HUD (Leben). |
| `message-bad` | `#b8432f` | Meldung Warnung (#message), Schrift cream. |
| `message-info` | `#4f8a34` | Meldung Info (#message.info), Schrift cream. |
| `hp-good` | `#74d048` | Lebensbalken voll (FIGURE_STYLE.hp.good). |
| `hp-mid` | `{gold} = #f2c14e` | Lebensbalken mittel. |
| `hp-low` | `#e5481f` | Lebensbalken niedrig. |
| `level-1` | `#d7dde0` | Stufenmarke Stufe 1 (FIGURE_STYLE.badge.colors[0]). |
| `level-2` | `{gold} = #f2c14e` | Stufenmarke Stufe 2, Goldband am Turm ab Stufe 2. |
| `level-3` | `#ff8a3d` | Stufenmarke Stufe 3. |
| `marble-a` | `#fbf7ef` | Adlerhorst (Pfeil Stufe 3): Marmor hell (B-173). |
| `marble-b` | `#e2d9c8` | Adlerhorst: Marmor mittel. |
| `marble-c` | `#b8ab95` | Adlerhorst: Marmor dunkel. |
| `ice-deep` | `#1f5d96` | Eiszitadelle (Frost Stufe 3): dunkelstes Eis, Tor (B-173). |
| `brick-a` | `#c0563c` | Falkenauge (Scharfschütze Stufe 3): Ziegel hell (B-174). |
| `brick-b` | `#8a3424` | Falkenauge: Ziegel dunkel. |
| `brick-line` | `#5a2016` | Falkenauge: Fugen. |
| `darkwood-a` | `#6b4a2e` | Falkenauge: dunkles Holz hell (Galerie, Kappe). |
| `darkwood-b` | `#3a2414` | Falkenauge: dunkles Holz dunkel, Tür. |
| `mark` | `#ff4f6e` | Markierung des Falkenauges, Linse (nur mit ink-Umriss auf dem Feld). |
| `laser` | `#ff2a3a` | Falkenauge: roter Laser (Zielstrahl gestrichelt über ink-Umriss; Schuss-Spur) (B-259). |
| `laser-core` | `#ffd6dc` | Falkenauge: heller Kern des Zielstrahls, Geschoss-Kugel. |
| `laser-glow` | `rgba(255,42,58,0.4)` | Falkenauge: Schein um Schuss-Spur und Einschlag-Blitz (entfällt bei reduzierter Bewegung). |
| `iron-a` | `#5d5470` | Sturmspule (Blitz Stufe 3): Eisen hell (B-174). |
| `iron-b` | `#3a3346` | Sturmspule: Eisen dunkel, Füße. |
| `copper-a` | `#e8a070` | Sturmspule: Kupfer Licht. |
| `cloud` | `#4a4458` | Gewitterwolke der Sturmspule (Figur und Einschlag). |
| `bolt` | `#fff6a8` | Blitz, Bodenlicht und Druckring des Gewitters. |
| `electric` | `#8fb8ff` | Funken und Schein der Sturmspule. |
| `soot` | `rgba(43,26,16,0.45)` | Ruß: Brandfläche der Mörserfestung, Rußfleck des Gewitters (B-173/B-174). |
| `ab-meteor-a` | `#ffb04a` | Meteor-Knopf Licht. |
| `ab-meteor-b` | `#c4381f` | Meteor-Knopf Schatten. |
| `ab-freeze-a` | `#8fd8f2` | Kälte-Knopf Licht. |
| `ab-freeze-b` | `#2e6fb0` | Kälte-Knopf Schatten. |
| `ab-repair-a` | `#a8e070` | Reparatur-Knopf Licht. |
| `ab-repair-b` | `#3a8a3c` | Reparatur-Knopf Schatten. |
| `cooldown` | `rgba(20,30,50,0.72)` | Abklingkuchen über Fähigkeiten (conic-gradient). |
| `stone-a` | `#e3d2b0` | Turmsockel und Burg hell (s1-stone, PAINTED_PALETTE.stone[0]). |
| `stone-b` | `#b9a283` | Turmsockel Mitte. |
| `stone-c` | `#8a7560` | Turmsockel dunkel. |
| `stone-line` | `#6b5a48` | Fugen im Stein. |
| `castle-gate` | `#33211a` | Tor und Fenster der Burg (Rand und Start-Titel). |
| `castle-flag` | `#3a7bd5` | Fahne auf dem Burgturm. |
| `castle-icon-a` | `#cfc8bb` | Burg im Start-Titel hell (Turm). |
| `castle-icon-b` | `#b9b2a6` | Burg im Start-Titel dunkel (Mauer). |
| `skin` | `#f2c9a0` | Gesichter der Turmbesatzung. |
| `path-groove` | `#3a6a2c` | Weg: Grasschatten außen (86 Entwurfs-px). PAINTED_PALETTE.path[0]. |
| `path-outline` | `{ink} = #2b1a10` | Weg: Kontur (72). |
| `path-edge` | `#8f5f34` | Weg: Braunrand (64), dunkle Punkte. |
| `path-earth` | `#d5a566` | Weg: Erdfläche (54). |
| `path-mid` | `#e8c185` | Weg: helle Mitte (30). Auch Pfeilschaft. |
| `path-dot` | `#fff2c8` | Weg: helle Punkte. |
| `water-a` | `#6fcbe0` | Wasser oben (Verlauf p-wat). |
| `water-b` | `#2e86a8` | Wasser unten. |
| `water-sand` | `#e8d18a` | Sandufer an Fluss und See. |
| `water-glint` | `#e8fbff` | Strichel und Glanz auf dem Wasser. |
| `ice-a` | `#e8fbff` | Eis hell (s1-ice, Frostturm). |
| `ice-b` | `#8fd8f2` | Eis Mitte. |
| `ice-c` | `#3b8fcb` | Eis dunkel. |
| `lava` | `#ff7a1f` | Lava Fläche und Glühen (LAVA_STYLE.lava). |
| `lava-core` | `#ffc23a` | Lava Kern (Glut). |
| `lava-hot` | `#ffe58a` | Lava heißester Kern. |
| `lava-crust` | `#2a1a17` | Lava Kruste (Kontur). |
| `lava-plate` | `#4a2a22` | Krustenplatten auf der Lava. |
| `map-meadow-1` | `#9bd25a` | Karte Wiese: Bodenverlauf Stufe 1 von 3 (PAINTED_PALETTE.ground bzw. MAPS.meadow.theme.painted.ground). |
| `map-meadow-2` | `#6aa83f` | Karte Wiese: Bodenverlauf Stufe 2 von 3 (PAINTED_PALETTE.ground bzw. MAPS.meadow.theme.painted.ground). |
| `map-meadow-3` | `#3f7a35` | Karte Wiese: Bodenverlauf Stufe 3 von 3 (PAINTED_PALETTE.ground bzw. MAPS.meadow.theme.painted.ground). |
| `map-ice-1` | `#eef6fb` | Karte Eiswelt: Bodenverlauf Stufe 1 von 3 (PAINTED_PALETTE.ground bzw. MAPS.ice.theme.painted.ground). |
| `map-ice-2` | `#cfe1ee` | Karte Eiswelt: Bodenverlauf Stufe 2 von 3 (PAINTED_PALETTE.ground bzw. MAPS.ice.theme.painted.ground). |
| `map-ice-3` | `#a9c6dc` | Karte Eiswelt: Bodenverlauf Stufe 3 von 3 (PAINTED_PALETTE.ground bzw. MAPS.ice.theme.painted.ground). |
| `map-fork-1` | `#d9a94e` | Karte Zangenangriff (Herbst): Bodenverlauf Stufe 1 von 3 (PAINTED_PALETTE.ground bzw. MAPS.fork.theme.painted.ground). |
| `map-fork-2` | `#c08a3c` | Karte Zangenangriff (Herbst): Bodenverlauf Stufe 2 von 3 (PAINTED_PALETTE.ground bzw. MAPS.fork.theme.painted.ground). |
| `map-fork-3` | `#8a5a2b` | Karte Zangenangriff (Herbst): Bodenverlauf Stufe 3 von 3 (PAINTED_PALETTE.ground bzw. MAPS.fork.theme.painted.ground). |
| `map-twin-1` | `#a6cf5a` | Karte Zwei Fronten: Bodenverlauf Stufe 1 von 3 (PAINTED_PALETTE.ground bzw. MAPS.twin.theme.painted.ground). |
| `map-twin-2` | `#78a043` | Karte Zwei Fronten: Bodenverlauf Stufe 2 von 3 (PAINTED_PALETTE.ground bzw. MAPS.twin.theme.painted.ground). |
| `map-twin-3` | `#4a6e2c` | Karte Zwei Fronten: Bodenverlauf Stufe 3 von 3 (PAINTED_PALETTE.ground bzw. MAPS.twin.theme.painted.ground). |
| `map-volcano-1` | `#6b5a55` | Karte Vulkan: Bodenverlauf Stufe 1 von 3 (PAINTED_PALETTE.ground bzw. MAPS.volcano.theme.painted.ground). |
| `map-volcano-2` | `#4a3a38` | Karte Vulkan: Bodenverlauf Stufe 2 von 3 (PAINTED_PALETTE.ground bzw. MAPS.volcano.theme.painted.ground). |
| `map-volcano-3` | `#2d1f20` | Karte Vulkan: Bodenverlauf Stufe 3 von 3 (PAINTED_PALETTE.ground bzw. MAPS.volcano.theme.painted.ground). |
| `map-ice-path-groove` | `#8fb0c8` | Karte Eiswelt: Weg groove (theme.painted.path). |
| `map-ice-path-edge` | `#4f6682` | Karte Eiswelt: Weg edge (theme.painted.path). |
| `map-ice-path-earth` | `#9db3c9` | Karte Eiswelt: Weg earth (theme.painted.path). |
| `map-ice-path-mid` | `#b4c7d9` | Karte Eiswelt: Weg mid (theme.painted.path). |
| `map-fork-path-groove` | `#666529` | Karte Zangenangriff: Weg groove (theme.painted.path). |
| `map-fork-path-edge` | `#7d5632` | Karte Zangenangriff: Weg edge (theme.painted.path). |
| `map-fork-path-earth` | `#d6ab70` | Karte Zangenangriff: Weg earth (theme.painted.path). |
| `map-fork-path-mid` | `#e8c88e` | Karte Zangenangriff: Weg mid (theme.painted.path). |
| `map-twin-path-groove` | `#4a6e2c` | Karte Zwei Fronten: Weg groove (theme.painted.path). |
| `map-twin-path-edge` | `#86603a` | Karte Zwei Fronten: Weg edge (theme.painted.path). |
| `map-twin-path-earth` | `#dcc08a` | Karte Zwei Fronten: Weg earth (theme.painted.path). |
| `map-twin-path-mid` | `#e8d2a0` | Karte Zwei Fronten: Weg mid (theme.painted.path). |
| `map-volcano-path-groove` | `#211718` | Karte Vulkan: Weg groove (theme.painted.path). |
| `map-volcano-path-edge` | `#4a3836` | Karte Vulkan: Weg edge (theme.painted.path). |
| `map-volcano-path-earth` | `#8b7468` | Karte Vulkan: Weg earth (theme.painted.path). |
| `map-volcano-path-mid` | `#9c857a` | Karte Vulkan: Weg mid (theme.painted.path). |
| `map-graveyard-1` | `#6a7a5c` | Karte Nachtfriedhof B (B-246): Bodenverlauf Stufe 1 von 3 (heller, Kontrast zum Moorweg; MAPS.graveyard.theme.painted.ground). |
| `map-graveyard-2` | `#56664e` | Karte Nachtfriedhof B (B-246): Bodenverlauf Stufe 2 von 3, Rückfall-Boden (theme.ground.base). |
| `map-graveyard-3` | `#46564a` | Karte Nachtfriedhof B (B-246): Bodenverlauf Stufe 3 von 3. |
| `map-graveyard-mud-root` | `#1c2420` | Karte Nachtfriedhof B (B-246): Wurzel außen auf dem Moorweg (ersetzt path-groove; auch Fuge des Rückfall-Wegs). |
| `map-graveyard-mud-edge` | `#4a3a28` | Karte Nachtfriedhof B (B-246): Moorweg Rand (ersetzt path-edge; auch Rand des Rückfall-Wegs). |
| `map-graveyard-path-earth` | `#b0a07e` | Karte Nachtfriedhof B (B-246): nur noch Rückfall-Weg (Canvas bis das Bild gerastert ist). |
| `map-graveyard-path-mid` | `#c8b890` | Karte Nachtfriedhof B (B-246): nur noch Rückfall-Weg Mitte. |
| `map-graveyard-dot-1` | `#8aa68a` | Karte Nachtfriedhof B (B-246): nur noch Rückfall-Canvas (Grasfransen, Deko). |
| `map-graveyard-dot-3` | `#e6d27a` | Karte Nachtfriedhof (B-212): Boden-Tupfen Pilz. |
| `map-graveyard-pine-1` | `#1a2a24` | Karte Nachtfriedhof (B-212): Tanne Stufe 1 von 4. |
| `map-graveyard-pine-2` | `#22362c` | Karte Nachtfriedhof (B-212): Tanne Stufe 2 von 4. |
| `map-graveyard-pine-3` | `#2e4636` | Karte Nachtfriedhof (B-212): Tanne Stufe 3 von 4. |
| `map-graveyard-pine-4` | `#5a6a52` | Karte Nachtfriedhof (B-212): Tanne Stufe 4 von 4. |
| `map-graveyard-yard` | `#3a4a3a` | Karte Nachtfriedhof B (B-246): Friedhof-Boden (Friedhof- und Nebenweg-Kacheln, painted.yard.ground). |
| `map-graveyard-door` | `#1a1412` | Karte Nachtfriedhof (B-212): Gruft-Tür im Ruhezustand (dunkel). |
| `map-graveyard-lantern` | `#ffd27a` | Karte Nachtfriedhof (B-212): Laternenlicht, Aufleuchten beim Skelett-Trupp. |
| `map-graveyard-light` | `#c8d6ff` | Karte Nachtfriedhof (B-212): kühles Mondlicht (light.tint). |
| `nm-graveyard-1` | `#463a50` | Karte Nachtfriedhof B (B-246): Albtraum: Bodenverlauf Stufe 1 von 3. |
| `nm-graveyard-2` | `#3a3046` | Karte Nachtfriedhof B (B-246): Albtraum: Bodenverlauf Stufe 2 von 3 (Gruft dunkel). |
| `nm-graveyard-3` | `#2a2232` | Karte Nachtfriedhof B (B-246): Albtraum: Bodenverlauf Stufe 3 von 3, Dach, Tupfen 2. |
| `nm-graveyard-mud-root` | `#120c16` | Karte Nachtfriedhof B (B-246): Albtraum: Wurzel außen, Zaun (ersetzt path-groove). |
| `nm-graveyard-mud-edge` | `#4a3036` | Karte Nachtfriedhof B (B-246): Albtraum: Moorweg Rand, Wurzel innen (ersetzt path-edge). |
| `nm-graveyard-yard` | `#241c2a` | Karte Nachtfriedhof im Albtraum (B-216): Friedhof-Boden. |
| `nm-graveyard-fence-tip` | `#5a2030` | Karte Nachtfriedhof B (B-246): Albtraum: rostrote Zaunspitzen, Torbogen, Moos (ersetzt yard-edge). |
| `nm-graveyard-pool` | `#2a0f14` | Karte Nachtfriedhof B (B-246): Albtraum: Blutpfütze auf dem Moorweg, Gruft-Tür. |
| `map-graveyard-mud-core` | `#3a2a1c` | Karte Nachtfriedhof B (B-246): Moorweg Fläche. |
| `map-graveyard-mud-wet` | `#2b1a10` | Karte Nachtfriedhof B (B-246): nasse Spurrinnen auf dem Moorweg (Deckkraft 0,55). |
| `map-graveyard-mud-clod` | `#6a5038` | Karte Nachtfriedhof B (B-246): Erdklumpen-Striche auf dem Moorweg. |
| `map-graveyard-mud-root-light` | `#5e4a34` | Karte Nachtfriedhof B (B-246): Wurzel innen. |
| `map-graveyard-mud-puddle` | `#2a3448` | Karte Nachtfriedhof B (B-246): Pfütze auf dem Moorweg (Glanz map-graveyard-light). |
| `map-graveyard-tuft-2` | `#3e5440` | Karte Nachtfriedhof B (B-246): Grasfransen am Moorweg und Boden-Tupfen 2. |
| `map-graveyard-aisle` | `#5e7458` | Karte Nachtfriedhof B (B-246): Moos-Allee auf den Nebenwegen. |
| `map-graveyard-aisle-tuft` | `#9ab896` | Karte Nachtfriedhof B (B-246): helle Halme auf der Allee, helle Grasfransen am Moorweg. |
| `map-graveyard-fence` | `#1a1412` | Karte Nachtfriedhof B (B-246): Eisenzaun, Pfosten, Torbogen-Kontur. |
| `map-graveyard-fence-tip` | `#5a5f78` | Karte Nachtfriedhof B (B-246): Zaunspitzen, Pfosten-Glanz, Torbogen. |
| `map-graveyard-cross` | `#8a6a48` | Karte Nachtfriedhof B (B-246): Holzkreuz. |
| `map-graveyard-cross-dark` | `#4a3a28` | Karte Nachtfriedhof B (B-246): Holzmaserung, Erdhügel unter Grabsteinen. |
| `map-graveyard-roof` | `#3e3a58` | Karte Nachtfriedhof B (B-246): Dach von Gruft und Kapelle. |
| `map-graveyard-moss` | `#5a7a5a` | Karte Nachtfriedhof B (B-246): Moos an Gruft, Kapelle, Fels. |
| `map-graveyard-moss-stone` | `#5a7a6a` | Karte Nachtfriedhof B (B-246): Moos am Grabstein. |
| `map-graveyard-stone-light` | `#e8ecf8` | Karte Nachtfriedhof B (B-246): Glanzstrich auf Stein (Deckkraft 0,45-0,5). |
| `map-graveyard-hollow` | `#0c0814` | Karte Nachtfriedhof B (B-246): Astloch im kahlen Baum. |
| `map-graveyard-bark-light` | `#8a8ab0` | Karte Nachtfriedhof B (B-246): Glanz am Stamm des kahlen Baums (Deckkraft 0,5). |
| `map-mine-1` | `#d68e5e` | Karte Bergwerk (B-282): Boden hell (Fleck), Bodenverlauf Stufe 1 (theme.painted.ground). |
| `map-mine-2` | `#c47a52` | Karte Bergwerk (B-282): Boden Grund, Bodenverlauf Stufe 2, Rückfall-Boden. |
| `map-mine-3` | `#a8583c` | Karte Bergwerk (B-282): Boden dunkel (Fleck), Bodenverlauf Stufe 3. |
| `map-mine-blot-a` | `#b0623f` | Karte Bergwerk (B-282): weicher Bodenfleck. |
| `map-mine-blot-b` | `#cf9a68` | Karte Bergwerk (B-282): weicher Bodenfleck. |
| `map-mine-blot-c` | `#dba070` | Karte Bergwerk (B-282): weicher Bodenfleck. |
| `map-mine-path-groove` | `#7a3a26` | Karte Bergwerk (B-282): Gleisweg Schatten außen (Deckkraft 0,55); auch Risse im Boden. |
| `map-mine-path-earth` | `#6a5a56` | Karte Bergwerk (B-282): Gleisbett (Kontrast zu map-mine-2 1,95:1). |
| `map-mine-path-mid` | `#74645e` | Karte Bergwerk (B-282): Mitte des Gleisbetts (Deckkraft 0,8; Entwurf #7c6c66 hatte 1,49:1). |
| `map-mine-gravel-a` | `#3a2e2c` | Karte Bergwerk (B-282): Schotter dunkel. |
| `map-mine-gravel-b` | `#8c7c74` | Karte Bergwerk (B-282): Schotter hell; Leiste der Lore. |
| `map-mine-gravel-c` | `#5a4a46` | Karte Bergwerk (B-282): Schotter mittel. |
| `map-mine-rail` | `#3a3436` | Karte Bergwerk (B-282): Schienen, Räder, Seilbahn-Rollen, Amboss. |
| `map-mine-rail-shine` | `#c9c3bd` | Karte Bergwerk (B-282): Glanz auf den Schienen (Deckkraft 0,8). |
| `wood-dark` | `#6e4528` | Karte Bergwerk (B-282): Holz dunkel (Schwellen, Stiele, Türen). |
| `wood-mid` | `#8a5a30` | Karte Bergwerk (B-282): Holz mittel (Pfosten, Leitern, Masten, Kübel). |
| `wood-light` | `#a0683c` | Karte Bergwerk (B-282): Holz hell (Schwellen oben, Balken, Balkone, Erzrutsche). |
| `map-mine-rock-light` | `#e8a878` | Karte Bergwerk (B-282): Fels hell (Lichtkante Berg, Canyonwand, Geröll). |
| `map-mine-rock` | `#b86a48` | Karte Bergwerk (B-282): Fels (Berg, Canyonwand, Felswand oben, Tore). |
| `map-mine-rock-dark` | `#844032` | Karte Bergwerk (B-282): Fels dunkel (Schattenflanke, Erzhaufen). |
| `map-mine-peak` | `#f0c090` | Karte Bergwerk (B-282): Gipfelkappe. |
| `map-mine-carved-a` | `#e0b08a` | Karte Bergwerk (B-282): gemeißelter Stein hell (Tore, Festungen, Häuser, Wächter). |
| `map-mine-carved-b` | `#c08060` | Karte Bergwerk (B-282): gemeißelter Stein mittel. |
| `map-mine-carved-c` | `#8a5040` | Karte Bergwerk (B-282): gemeißelter Stein dunkel (Fugen, Kamin). |
| `map-mine-crystal` | `#5fd0c0` | Karte Bergwerk (B-282): Kristalle, Erz in Loren und Haufen (ohne Glow). |
| `map-mine-crystal-shine` | `#e0fff8` | Karte Bergwerk (B-282): Glanz der Kristalle. |
| `map-mine-rune` | `#c9a24a` | Karte Bergwerk (B-282): Runen, Helmbänder. |
| `map-mine-vein` | `#d8a860` | Karte Bergwerk (B-282): Erzadern am Berg (gedämpft, kein Glow). |
| `map-mine-eye` | `#ffb347` | Karte Bergwerk (B-282): Augen der Stollentore (ruhig), Fenster, Glut-Verlauf. |
| `map-mine-flag` | `#2f6f8a` | Karte Bergwerk (B-282): Banner der Festungen und des Gipfels; Kittel eines Zwergs. |
| `map-mine-roof-a` | `#3f5a6a` | Karte Bergwerk (B-282): Schieferdach. |
| `map-mine-roof-a-line` | `#5f7a8a` | Karte Bergwerk (B-282): Linien auf dem Schieferdach. |
| `map-mine-roof-b` | `#6a3a2a` | Karte Bergwerk (B-282): Ziegeldach. |
| `map-mine-roof-b-line` | `#8a5a40` | Karte Bergwerk (B-282): Linien auf dem Ziegeldach. |
| `map-mine-strata` | `#ffd8a8` | Karte Bergwerk (B-282): helle Gesteinsschicht-Linien im Boden (Deckkraft 0,35). |
| `map-mine-sun` | `#ffcf7a` | Karte Bergwerk (B-282): Licht-Farbstich oben links (Deckkraft 0,16). |
| `map-mine-dusk` | `#5a2a4a` | Karte Bergwerk (B-282): Licht-Farbstich unten rechts (Deckkraft 0,10). |
| `map-mine-tuft` | `#7a8a3a` | Karte Bergwerk (B-282): Grasbüschel. |
| `map-mine-moss` | `#a26a3a` | Karte Bergwerk (B-282): Moosflecken im Boden. |
| `map-mine-pebble-a` | `#e0a878` | Karte Bergwerk (B-282): Kiesel hell (Tupfen). |
| `map-mine-pebble-b` | `#8a4a32` | Karte Bergwerk (B-282): Kiesel dunkel (Tupfen). |
| `map-mine-pebble-c` | `#c8865a` | Karte Bergwerk (B-282): Kiesel mittel (Tupfen). |
| `map-mine-smoke` | `#e8d8c8` | Karte Bergwerk (B-282): Rauch über Schornsteinen und Festungen. |
| `map-mine-smoke-edge` | `#a08070` | Karte Bergwerk (B-282): Rand der Rauchwolken. |
| `map-mine-gong` | `#d9903a` | Karte Bergwerk (B-282): Bronzegong der Wellenanzeige im oberen Rand. |
| `map-mine-ember` | `#ff9a3c` | Karte Bergwerk (B-282): Glut in den Essen der Schmieden. |
| `map-mine-dwarf-skin` | `#f0b98a` | Karte Bergwerk (B-282): Zwerge, Haut. |
| `map-mine-dwarf-cheek` | `#e08a6a` | Karte Bergwerk (B-282): Zwerge, Wange. |
| `map-mine-dwarf-boot` | `#4a3a2c` | Karte Bergwerk (B-282): Zwerge, Stiefel; Laternendach. |
| `map-mine-dwarf-belt` | `#5a3a22` | Karte Bergwerk (B-282): Zwerge, Gürtel. |
| `map-mine-dwarf-helm` | `#9a979e` | Karte Bergwerk (B-282): Zwerge, Helm, Spitzhacke, Hammerkopf. |
| `map-mine-dwarf-axe` | `#b9bcc4` | Karte Bergwerk (B-282): Zwerge, Axtblatt. |
| `map-mine-dwarf-smock-b` | `#5a3a6a` | Karte Bergwerk (B-282): Zwerge, Kittel (Hauer). |
| `map-mine-dwarf-smock-c` | `#2f5a3a` | Karte Bergwerk (B-282): Zwerge, Kittel (Wache). |
| `map-mine-dwarf-smock-d` | `#8a6a2a` | Karte Bergwerk (B-282): Zwerge, Kittel (Lorenschieber). |
| `map-mine-dwarf-smock-e` | `#8a3a2e` | Karte Bergwerk (B-282): Zwerge, Kittel (Hornbläser). |
| `map-mine-dwarf-beard-a` | `#f0e0d0` | Karte Bergwerk (B-282): Zwerge, Bart weiß. |
| `map-mine-dwarf-beard-b` | `#c46a2a` | Karte Bergwerk (B-282): Zwerge, Bart rot. |
| `map-mine-dwarf-beard-c` | `#8a5a30` | Karte Bergwerk (B-282): Zwerge, Bart braun (Wert wie wood-mid). |
| `map-mine-dwarf-beard-d` | `#f0e0b0` | Karte Bergwerk (B-282): Zwerge, Bart blond. |
| `map-mine-dwarf-beard-e` | `#f0d090` | Karte Bergwerk (B-282): Zwerge, Bart gold. |
| `race-line` | `#f6f1e4` | Karte Grand-Prix-Ring (B-267): Randlinie des Asphaltwegs, Markierungen, Curb-Weiß, Karo hell. |
| `race-asphalt` | `#5a5e68` | Karte Grand-Prix-Ring (B-267): Asphaltfläche (Weg earth), Schiefer; so dunkel wie der Test Kontur gegen Weg erlaubt (Helligkeit gegen ink Abstand 0,255). |
| `race-asphalt-light` | `#6c707a` | Karte Grand-Prix-Ring (B-267): Fahrbahnmitte (Deckkraft 0,3). |
| `race-mow-light` | `rgba(255,243,210,0.07)` | Karte Grand-Prix-Ring: Mähmuster, helle Kachel-Schachfelder (cream, Deckkraft 0,07) über Feld und Rand (Palette mow). |
| `race-mow-dark` | `rgba(43,26,16,0.05)` | Karte Grand-Prix-Ring: Mähmuster, dunkle Kachel-Schachfelder (ink, Deckkraft 0,05). |
| `race-rubber` | `rgba(24,22,26,0.32)` | Karte Grand-Prix-Ring (B-267): Bremsspuren vor den Kurven. |
| `race-karo-dark` | `#1e1c20` | Karte Grand-Prix-Ring (B-267): Karo dunkel (Start-/Ziellinie, Muster p-karo). |
| `race-tire` | `#2a2626` | Karte Grand-Prix-Ring (B-267): Reifen des Reifenstapels. |
| `race-tire-hi` | `#5a5454` | Karte Grand-Prix-Ring (B-267): Reifen oben (Lauffläche des obersten Reifens). |
| `race-concrete` | `#ddd5c4` | Karte Grand-Prix-Ring (B-268): Beton der Garagen und der Rennleitung. |
| `race-steel` | `#9aa3ad` | Karte Grand-Prix-Ring (B-268): Stahl: Leitplanken, Masten, Pfosten. |
| `race-steel-light` | `#c9d0d8` | Karte Grand-Prix-Ring: Lichtkante am Fahnenmast der Rennleitung. |
| `race-glass-light` | `#cdeefa` | Karte Grand-Prix-Ring: Glasverlauf oben (Kanzel, Fenster; unten sky-a). |
| `race-concrete-light` | `#f3ecdc` | Karte Grand-Prix-Ring: Lichtkante Beton der Rennleitung. |
| `race-concrete-dark` | `#b0a58e` | Karte Grand-Prix-Ring: Schattenkante, Fugen und Flecken im Beton der Rennleitung. |
| `race-orange-light` | `#ffb070` | Karte Grand-Prix-Ring: Lichtkante der orangen Streifen (level-3) an der Rennleitung. |
| `race-orange-dark` | `#c8622a` | Karte Grand-Prix-Ring: Schattenkante der orangen Streifen (level-3) an der Rennleitung. |
| `race-red-light` | `#e2785c` | Karte Grand-Prix-Ring: Lichtkante Dach (flag-red) und Türkante der Rennleitung. |
| `race-stand` | `#4a4a52` | Karte Grand-Prix-Ring (B-268): Tribünen-Grund. |
| `race-stand-line` | `#6a6a74` | Karte Grand-Prix-Ring (B-268): Sitzreihen der Tribünen. |
| `race-pit-dark` | `#2e2b2b` | Karte Grand-Prix-Ring (B-268): Garagentor innen (offen). |
| `race-pad` | `#6a6c72` | Karte Grand-Prix-Ring (B-268): Hubschrauber-Landeplatz. |
| `race-lamp-off` | `#5a2a26` | Karte Grand-Prix-Ring (B-268): Startampel, Lampe aus. |
| `race-lamp-red` | `#ff4a3a` | Karte Grand-Prix-Ring (B-268): Startampel, Lampe an (Bewegung, B-269). |
| `race-team-violet` | `#a98ae0` | Karte Grand-Prix-Ring (B-268): Teamfarbe violett (Garage 5), Publikum-Hemd. |
| `race-ad-green` | `#2e7a3a` | Karte Grand-Prix-Ring (B-268): Werbebande GOBLIN-GRIP REIFEN, Fankurven-Banner. |
| `race-ad-violet` | `#6a4a9a` | Karte Grand-Prix-Ring (B-268): Werbebande KOBOLD-KOLBEN. |
| `race-skin-1` | `#f0c9a0` | Karte Grand-Prix-Ring (B-268): Publikum Kopf hell. |
| `race-skin-2` | `#d9a477` | Karte Grand-Prix-Ring (B-268): Publikum Kopf mittel. |
| `race-skin-3` | `#a86f48` | Karte Grand-Prix-Ring (B-268): Publikum Kopf dunkel. |
| `race-skin-4` | `#7fbf6a` | Karte Grand-Prix-Ring (B-268): Publikum Kopf Goblin. |
| `race-gravel` | `#dcc9a0` | Karte Grand-Prix-Ring (B-270): Kiesbett der Auslaufzonen (Fläche, Ebene Deckkraft 0,85). |
| `race-gravel-dot` | `#a48d68` | Karte Grand-Prix-Ring (B-270): Kieskörner dunkel (Kornmuster 9 px). |
| `race-gravel-light` | `#f3e8cc` | Karte Grand-Prix-Ring (B-270): Kieskörner hell (Kornmuster 9 px). |
| `race-night-shade` | `#0c1330` | Karte Grand-Prix-Ring Albtraum (B-278): Dunkelheit über dem gemalten Bild (Deckkraft 0,55, Löcher an den Lichtinseln). |
| `race-night-lamp` | `#fffbe0` | Karte Grand-Prix-Ring Albtraum (B-278): Flutlicht-Lampen und Lampenkern. |
| `race-night-lamp-glow` | `#fff1c0` | Karte Grand-Prix-Ring Albtraum (B-278): Lichtkegel, Lichtinsel-Tönung, Lampenschein. |
| `race-night-bank` | `#2e2c38` | Karte Grand-Prix-Ring Albtraum (B-278): Gehäuse der Lampenbänke der Flutlichtmasten. |
| `race-night-tuft` | `#8fb59a` | Karte Grand-Prix-Ring Albtraum (B-278): Grasbüschel nachts (Deckkraft 0,7). |
| `race-night-bulb` | `#fff6c8` | Karte Grand-Prix-Ring Albtraum (B-278): Birnen der Lichterkette am Zielbogen. |
| `race-night-stand` | `#2a2840` | Karte Grand-Prix-Ring Albtraum (B-279): Tribünen-Grund nachts. |
| `race-night-stand-line` | `#3a3858` | Karte Grand-Prix-Ring Albtraum (B-279): Sitzreihen der Tribünen nachts. |
| `race-night-roof` | `#1c1b2a` | Karte Grand-Prix-Ring Albtraum (B-279): Tribünendach nachts. |
| `race-night-led` | `#14122a` | Karte Grand-Prix-Ring Albtraum (B-279): LED-Banden und Rahmen der Videowand. |
| `race-night-screen` | `#241a44` | Karte Grand-Prix-Ring Albtraum (B-279): Bild der Videowand. |
| `race-night-crowd-shade` | `#120f24` | Karte Grand-Prix-Ring Albtraum (B-279): Schattenschleier über dem Publikum (Deckkraft 0,12 links, 0,2 oben). |
| `race-night-figure` | `#3a3044` | Karte Grand-Prix-Ring Albtraum (B-279): Köpfe in der Rennleitung. |
| `race-night-pad-light` | `#c8ffb0` | Karte Grand-Prix-Ring Albtraum (B-279): Randlichter des Landeplatzes. |
| `race-night-lamp-hi` | `#ffd0c8` | Karte Grand-Prix-Ring Albtraum (B-279): Glanzpunkt der Ampel-Lampen. |
| `race-night-haze` | `#d8e0e8` | Karte Grand-Prix-Ring Albtraum (B-280): Dunstbänke im Flutlicht (Bewegung fog, Deckkraft 0,10 bis 0,16). |
| `race-night-halo` | `rgba(255,243,210,0.55)` | Karte Grand-Prix-Ring Albtraum (B-280): Randschein um Türme und Gegner (cream, Deckkraft 0,55), vorberechnet je Sprite. |
| `nm-graveyard-mud-core` | `#1a0e14` | Karte Nachtfriedhof B (B-246): Albtraum: Moorweg Fläche (Entwurf #2a1a20, dunkler gesetzt: Kontrast zu nm-graveyard-2 1,51:1). |
| `nm-graveyard-mud-wet` | `#0c060a` | Karte Nachtfriedhof B (B-246): Albtraum: nasse Spurrinnen. |
| `nm-graveyard-mud-clod` | `#5a3a40` | Karte Nachtfriedhof B (B-246): Albtraum: Erdklumpen-Striche. |
| `nm-graveyard-puddle-glint` | `#ff6a5a` | Karte Nachtfriedhof B (B-246): Albtraum: roter Glanz der Blutpfütze. |
| `nm-graveyard-aisle` | `#3e3446` | Karte Nachtfriedhof B (B-246): Albtraum: Moos-Allee. |
| `nm-graveyard-fence` | `#120c16` | Karte Nachtfriedhof B (B-246): Albtraum: Eisenzaun. |
| `nm-graveyard-cross` | `#5a4048` | Karte Nachtfriedhof B (B-246): Albtraum: Holzkreuz. |
| `nm-graveyard-cross-dark` | `#2a1a20` | Karte Nachtfriedhof B (B-246): Albtraum: Holzmaserung, Erdhügel. |
| `nm-graveyard-grave-a` | `#9a8a9a` | Karte Nachtfriedhof B (B-246): Albtraum: Grabstein hell. |
| `nm-graveyard-grave-b` | `#4a3e56` | Karte Nachtfriedhof B (B-246): Albtraum: Grabstein dunkel, Rinde hell, Tanne Stufe 4. |
| `nm-graveyard-crypt-a` | `#7a6e86` | Karte Nachtfriedhof B (B-246): Albtraum: Gruft und Kapelle hell (dunkel = nm-graveyard-2). |
| `nm-eye-red` | `#ff3a3a` | Karte Nachtfriedhof im Albtraum (B-216): rote Augen im Randwald. |
| `figure-shadow` | `rgba(20,30,40,0.4)` | Bodenschatten unter Figuren (Gegner, Türme). |
| `enemy-bat-wing` | `#4a3560` | Fledermaus: Flügel (B-167). |
| `enemy-bat-body` | `#6b4a80` | Fledermaus: Körper und Ohren. |
| `enemy-bat-vein` | `#8a6aa8` | Fledermaus: Flügeladern. |
| `enemy-wisp-body` | `#c9fff0` | Irrlicht: Körper (B-168). |
| `enemy-wisp-core` | `#ffffff` | Irrlicht: heller Kern, Funken. |
| `enemy-wisp-glow` | `#9effd9` | Irrlicht: flackernder Lichthof. |
| `enemy-wail-body` | `#d6def5` | Klagegeist: Laken (B-214), α 0,9. |
| `enemy-wail-shade` | `#8f9cc8` | Klagegeist: Schatten im Laken, Haarsträhnen; Überzug gelähmter Turm α 0,35. |
| `enemy-wail-void` | `#1c2030` | Klagegeist: Augen und Mund. |
| `enemy-wail-glow` | `#b8c8ff` | Klagegeist: Lichthof, Lähm-Ring, Plakette-Zeichen. |
| `enemy-beetle-shell` | `#b0703a` | Panzerkäfer: Schale (B-169). |
| `enemy-beetle-ridge` | `#7a4a24` | Panzerkäfer: Rillen der Schale, Splitter dunkel. |
| `enemy-beetle-shine` | `#e8b27a` | Panzerkäfer: Glanz, Splitter hell. |
| `enemy-beetle-head` | `#3a2a3a` | Panzerkäfer: Kopf. |
| `enemy-beetle-soft` | `#e9a98c` | Panzerkäfer: weicher Leib ohne Schale. |
| `enemy-beetle-soft-line` | `#b8705a` | Panzerkäfer: Linien am weichen Leib. |
| `enemy-digger-coat` | `#7d6c58` | Totengräber: Mantel (B-213). |
| `enemy-digger-coat-dark` | `#2e2420` | Totengräber: Stiefel, Flicken, Hutband-Grund. |
| `enemy-digger-hat` | `#4e4038` | Totengräber: Hut mit Krempe. |
| `enemy-digger-skin` | `#a3ad8f` | Totengräber: Gesicht und Hand. |
| `enemy-digger-blade` | `#9a9a90` | Totengräber: Schaufelblatt. |
| `grave-soil` | `#5a4630` | Grabhügel des Totengräbers (B-213): Erde dunkel. |
| `grave-soil-light` | `#8a7050` | Grabhügel: Erde hell, Aushub, Erdklumpen. |
| `steam` | `#f4f1ea` | Dampfwölkchen, wenn Kälte den Glutling trifft (B-170). |
| `necro-cloak` | `#2a1c40` | Umhang der Nekromantin (ENEMY_SVG.necro). |
| `necro-robe` | `#5b3d8a` | Robe und Ärmel der Nekromantin. |
| `necro-robe-dark` | `#3d2a5c` | Kapuze, Kragen und Gürtel der Nekromantin. |
| `necro-face` | `#1a1226` | Gesicht unter der Kapuze der Nekromantin. |
| `necro-skin` | `#a8c8a0` | Hände der Nekromantin. |
| `necro-glow` | `#7dff9a` | Leuchten der Nekromantin in Phase 1: Stabkugel, Augen, Boden-Aura, Beschwörungs-Fleck (ENEMY_STYLE.necro.glow). |
| `necro-glow-2` | `#ff5fd0` | Leuchten in Phase 2 der Nekromantin, Druckwelle, Schrift „Zweite Phase!“, Füllung und Phase-Text der Boss-Leiste in Phase II (style.css --necro-glow-2). |
| `boss-shield` | `#bff6ff` | Schild-Kugel beim Phasenwechsel, Streifen der Boss-Leiste bei Schild, Elite-Schildbogen und -zeichen (style.css --boss-shield). |
| `boss-bar` | `#d0384a` | Füllung der Boss-Leiste (Verlauf #f0606e → #d0384a → #8a1f30), style.css --boss-bar. |
| `elite-ring` | `rgba(242,193,78,0.9)` | Gestrichelter Fußring der Elite-Gegner (ENEMY_STYLE.elite.ring). |
| `badge-bronze-a` | `#f0b47a` | Albtraum-Abzeichen Bronze: Licht des Medaillen-Verlaufs (radial 35 % / 30 %). Bauvorlage Albtraum-Abzeichen. |
| `badge-bronze-b` | `#8a4f24` | Albtraum-Abzeichen Bronze: Schatten des Medaillen-Verlaufs. |
| `badge-silver-a` | `#ffffff` | Albtraum-Abzeichen Silber: Licht des Medaillen-Verlaufs. Gold nutzt gold-light → gold-btn-b. |
| `badge-silver-b` | `#8f9aa6` | Albtraum-Abzeichen Silber: Schatten des Medaillen-Verlaufs. |
| `ogre-eye` | `#ffc22a` | Glut-Augen des Oger-Kopfs auf dem Albtraum-Abzeichen (Schein darunter: lava, α 0,4). |
| `night-a` | `#2a1f44` | Albtraum-Nachthimmel hell: Hintergrund Kartenauswahl im Albtraum, Siegbildschirm, Belohnungs-Zeile, Aussehen-Menü (radial nach night-b). |
| `night-b` | `#0e0b1a` | Albtraum-Nachthimmel dunkel: Ende der Nachtverläufe. |
| `night-card-a` | `#4a3550` | Kartenkarte im Albtraum-Modus oben (Holz bei Nacht), Verlauf nach night-card-b. |
| `night-card-b` | `#2a1d30` | Kartenkarte im Albtraum-Modus unten. |
| `nm-btn-a` | `#6a4f78` | Licht des runden Knopfs im Albtraum (Blätter-Pfeil der Kartenreihe, B-245), radial bei 35 % 30 % nach night-card-b. style.css --nm-btn-a. |
| `nightmare-btn-a` | `#5b3f7a` | Albtraum-Knopf und aktiver Umschalter Albtraum oben (Verlauf nach nightmare-btn-b). Text cream. |
| `nightmare-btn-b` | `#2a1d40` | Albtraum-Knopf unten. |
| `night-tint` | `rgba(20,12,40,0.62)` | Nacht-Tönung nur über dem Spielfeld (multiply), Albtraum und Nacht-Look. Nie über Rand oder HUD. |
| `night-ember` | `#ff5a2a` | Rötliches Nachtlicht von unten über dem Spielfeld (α 0,35) und Glühen des aktiven Albtraum-Umschalters (α 0,6). |
| `night-vignette` | `rgba(8,4,16,0.85)` | VERALTET: Vignette entfällt mit B-194 (Regel: kein dunkler Rand). Nicht mehr verwenden. |
| `nm-shade-a` | `#2a3448` | Albtraum-Körperschatten Gegner Stil A (Wald) (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-shade-b` | `#30201c` | Gegner-Körperschatten Stil B (Verbrannte Erde) (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-shade-c` | `#252d4c` | Gegner-Körperschatten Stil C (Düstere Magie) (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-eye-moss` | `#d8ff5a` | Glühende Gegner-Augen Stil A (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-eye-ember` | `#ffb02a` | Glühende Gegner-Augen Stil B (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-eye-rune` | `#e6b8ff` | Glühende Gegner-Augen Stil C (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-rim-a` | `#e8f4ff` | Randlicht Gegner Stil A (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-rim-b` | `#ffd0a0` | Randlicht Gegner Stil B (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-rim-c` | `#c8d8ff` | Randlicht Gegner Stil C (Albtraum-Design Runde 2, B-190–B-193). |
| `bone` | `#e8dcc0` | Knochen/Skelett-Teile (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-wood-moss-a` | `#5e4e66` | HUD-Holz Wiese (Moos) oben (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-wood-moss-b` | `#30263a` | HUD-Holz Wiese unten (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-wood-ice-a` | `#4a5c8a` | HUD-Holz Eiswelt oben (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-wood-ice-b` | `#1c2648` | HUD-Holz Eiswelt unten (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-wood-rust-a` | `#7a4a22` | HUD-Holz Zangenangriff (Rost) oben (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-wood-rust-b` | `#3a1e0c` | HUD-Holz Zangenangriff unten (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-wood-iron-a` | `#4c3e6e` | HUD-Holz Zwei Fronten (Eisen) oben (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-wood-iron-b` | `#1e1836` | HUD-Holz Zwei Fronten unten (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-wood-ember-a` | `#6a3620` | HUD-Holz Vulkan (Glut) oben (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-wood-ember-b` | `#2a140a` | HUD-Holz Vulkan unten (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-moss` | `#8aa890` | Moos-Bart am HUD-Holz Stil A (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-moss-dark` | `#6a8a6a` | Moos Schatten (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-icicle` | `#dff4ff` | Eiszapfen am HUD Eiswelt (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-snow` | `#f2f8ff` | Schneehaube am HUD Eiswelt (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-char-edge` | `#1a0c06` | Brandkante am HUD Stil B (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-rust` | `#a0582e` | Rost-Akzent HUD Zangenangriff (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-iron` | `#8a92a8` | Eisenbänder HUD Stil C (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-iron-hi` | `#c8d0e0` | Eisen Glanzlicht (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-rune` | `#c58aff` | Leuchtende Runen Stil C (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-soulflame` | `#9fe8ff` | Seelenflamme/Irrlicht Stil C (Albtraum-Design Runde 2, B-190–B-193). |
| `sky-a` | `#8fd0e8` | Himmel Kartenvorschau normal oben (Albtraum-Design Runde 2, B-190–B-193). |
| `sky-b` | `#d8f0e8` | Himmel Kartenvorschau normal unten (Albtraum-Design Runde 2, B-190–B-193). |
| `night-a-2` | `#3a2a5c` | Zwischenton Nachthimmel Albtraum-Menüs (Albtraum-Design Runde 2, B-190–B-193). |
| `endless-sky-a` | `#3f2f6b` | Himmel oben (Endlos-Hintergrund Kartenauswahl (Abenddämmerung, V1)). |
| `endless-sky-b` | `#7e4486` | Himmel 34 % (Endlos-Hintergrund Kartenauswahl (Abenddämmerung, V1)). |
| `endless-sky-c` | `#d9707e` | Himmel 62 % (Endlos-Hintergrund Kartenauswahl (Abenddämmerung, V1)). |
| `endless-sky-d` | `#f6a65e` | Himmel 82 %, Lichtkante an Baumkronen (Endlos-Hintergrund Kartenauswahl (Abenddämmerung, V1)). |
| `endless-hill-haze` | `#e49a80` | Hinterste Hügelkette im Dunst (Endlos-Hintergrund Kartenauswahl, Weg über Hügelketten (Fassung A)). |
| `endless-hill-far` | `#c9707a` | Hügel fern (Endlos-Hintergrund Kartenauswahl (Abenddämmerung, V1)). |
| `endless-hill-mid` | `#8a4f6e` | Hügel mitte (Endlos-Hintergrund Kartenauswahl (Abenddämmerung, V1)). |
| `endless-hill-near` | `#4e3656` | Hügel nah, Grund der Fußzeile (muted 7:1) (Endlos-Hintergrund Kartenauswahl (Abenddämmerung, V1)). |
| `endless-path-far` | `#f3d6a0` | Fernstes Wegstück an der Horizontkuppe (Endlos-Hintergrund Kartenauswahl, Weg über Hügelketten (Fassung A)). |
| `endless-leaf-a` | `#7a6a3a` | Baumkrone groß (Endlos-Hintergrund Kartenauswahl (Abenddämmerung, V1)). |
| `endless-leaf-b` | `#4e4a2c` | Busch (Endlos-Hintergrund Kartenauswahl (Abenddämmerung, V1)). |
| `flag-red-dark` | `#8f2e20` | Fahne Schatten (Albtraum-Design Runde 2, B-190–B-193). |
| `bad-soft` | `#ff9a8a` | Weiche Warnung: Gold verpasst auf dunklem Holz (Albtraum-Design Runde 2, B-190–B-193). |
| `badge-silver-hi` | `#e6ecf2` | Glanzlicht Silber-Medaille (Albtraum-Design Runde 2, B-190–B-193). |
| `nm-warm-light` | `#ffe2a0` | 42 → 0) unter jedem Turm im Albtraum: „deine Türme sind die Lichter“. (Karte-Albtraum-Grundlage, B-194–B-199). |
| `lamp-glow` | `{nm-warm-light} = #ffe2a0` | Warmes Lampenlicht im Normal-Regal: Lampenglas, Lampenschein, Lichtstrahl, Lichtfleck, Staub (Start-Regal-Normal-Deko, B-285). Alias, damit Normal-Code kein nm-Token nutzt. |
| `nm-ice-1` | `#6a74aa` | Boden Dämmerblau (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-ice-2` | `#454e86` | Boden Dämmerblau (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-ice-3` | `#323a6e` | Boden Dämmerblau (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-ice-path-groove` | `#1c2244` | heller Eisweg (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-ice-path-edge` | `#3a4a7a` | heller Eisweg (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-ice-path-earth` | `#a8c2e2` | heller Eisweg (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-ice-path-mid` | `#d6e6f6` | heller Eisweg (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-ice-path-dot` | `#ffffff` | heller Eisweg (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-ice-shadow` | `#1c2050` | - neu: `nm-ice-shadow` = #1c2050, `nm-snow-ice` = #eef4ff, `nm-splinter` = #bff0ff, `nm-frost-light` = #bff0ff (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-snow-ice` | `#eef4ff` | - neu: `nm-ice-shadow` = #1c2050, `nm-snow-ice` = #eef4ff, `nm-splinter` = #bff0ff, `nm-frost-light` = #bff0ff (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-splinter` | `#bff0ff` | - neu: `nm-ice-shadow` = #1c2050, `nm-snow-ice` = #eef4ff, `nm-splinter` = #bff0ff, `nm-frost-light` = #bff0ff (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-frost-light` | `#bff0ff` | - neu: `nm-ice-shadow` = #1c2050, `nm-snow-ice` = #eef4ff, `nm-splinter` = #bff0ff, `nm-frost-light` = #bff0ff (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-fir-a` | `#1e2e4a` | - neu: `nm-fir-a` = #1e2e4a, `nm-fir-b` = #3a5a78, `nm-icicle-map` = #bfe8ff, `nm-grave-ice-a` = #b8c4dc, `nm-grave-ice-b` = #6a7494, `nm-ice-rock` = #6a7aa0, `nm-ice-rock-light` = #b8c8e6 (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-fir-b` | `#3a5a78` | - neu: `nm-fir-a` = #1e2e4a, `nm-fir-b` = #3a5a78, `nm-icicle-map` = #bfe8ff, `nm-grave-ice-a` = #b8c4dc, `nm-grave-ice-b` = #6a7494, `nm-ice-rock` = #6a7aa0, `nm-ice-rock-light` = #b8c8e6 (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-icicle-map` | `#bfe8ff` | - neu: `nm-fir-a` = #1e2e4a, `nm-fir-b` = #3a5a78, `nm-icicle-map` = #bfe8ff, `nm-grave-ice-a` = #b8c4dc, `nm-grave-ice-b` = #6a7494, `nm-ice-rock` = #6a7aa0, `nm-ice-rock-light` = #b8c8e6 (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-grave-ice-a` | `#b8c4dc` | - neu: `nm-fir-a` = #1e2e4a, `nm-fir-b` = #3a5a78, `nm-icicle-map` = #bfe8ff, `nm-grave-ice-a` = #b8c4dc, `nm-grave-ice-b` = #6a7494, `nm-ice-rock` = #6a7aa0, `nm-ice-rock-light` = #b8c8e6 (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-grave-ice-b` | `#6a7494` | - neu: `nm-fir-a` = #1e2e4a, `nm-fir-b` = #3a5a78, `nm-icicle-map` = #bfe8ff, `nm-grave-ice-a` = #b8c4dc, `nm-grave-ice-b` = #6a7494, `nm-ice-rock` = #6a7aa0, `nm-ice-rock-light` = #b8c8e6 (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-ice-rock` | `#6a7aa0` | - neu: `nm-fir-a` = #1e2e4a, `nm-fir-b` = #3a5a78, `nm-icicle-map` = #bfe8ff, `nm-grave-ice-a` = #b8c4dc, `nm-grave-ice-b` = #6a7494, `nm-ice-rock` = #6a7aa0, `nm-ice-rock-light` = #b8c8e6 (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-ice-rock-light` | `#b8c8e6` | - neu: `nm-fir-a` = #1e2e4a, `nm-fir-b` = #3a5a78, `nm-icicle-map` = #bfe8ff, `nm-grave-ice-a` = #b8c4dc, `nm-grave-ice-b` = #6a7494, `nm-ice-rock` = #6a7aa0, `nm-ice-rock-light` = #b8c8e6 (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-froz-a` | `#d8f0ff` | - neu: `nm-froz-a` = #d8f0ff, `nm-froz-b` = #9cc8ea, `nm-froz-c` = #6a98c8, `nm-froz-block` = #cfeaf8, `nm-ice-water` = #1e3a6a (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-froz-b` | `#9cc8ea` | - neu: `nm-froz-a` = #d8f0ff, `nm-froz-b` = #9cc8ea, `nm-froz-c` = #6a98c8, `nm-froz-block` = #cfeaf8, `nm-ice-water` = #1e3a6a (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-froz-c` | `#6a98c8` | - neu: `nm-froz-a` = #d8f0ff, `nm-froz-b` = #9cc8ea, `nm-froz-c` = #6a98c8, `nm-froz-block` = #cfeaf8, `nm-ice-water` = #1e3a6a (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-froz-block` | `#cfeaf8` | - neu: `nm-froz-a` = #d8f0ff, `nm-froz-b` = #9cc8ea, `nm-froz-c` = #6a98c8, `nm-froz-block` = #cfeaf8, `nm-ice-water` = #1e3a6a (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-ice-water` | `#1e3a6a` | - neu: `nm-froz-a` = #d8f0ff, `nm-froz-b` = #9cc8ea, `nm-froz-c` = #6a98c8, `nm-froz-block` = #cfeaf8, `nm-ice-water` = #1e3a6a (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-frost-rune` | `#7fe0ff` | - neu: `nm-frost-rune` = #7fe0ff, `nm-eye-frost` = #9fe8ff, `nm-rim-ice` = #e6f6ff, `nm-rune-deep` = #8a4aff (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-eye-frost` | `#9fe8ff` | - neu: `nm-frost-rune` = #7fe0ff, `nm-eye-frost` = #9fe8ff, `nm-rim-ice` = #e6f6ff, `nm-rune-deep` = #8a4aff (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-rim-ice` | `#e6f6ff` | - neu: `nm-frost-rune` = #7fe0ff, `nm-eye-frost` = #9fe8ff, `nm-rim-ice` = #e6f6ff, `nm-rune-deep` = #8a4aff (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-rune-deep` | `#8a4aff` | - neu: `nm-frost-rune` = #7fe0ff, `nm-eye-frost` = #9fe8ff, `nm-rim-ice` = #e6f6ff, `nm-rune-deep` = #8a4aff (Karte-Eiswelt-Albtraum, B-194–B-199). |
| `nm-volcano-1` | `#4a302c` | - neu: `nm-volcano-1` = #4a302c, `nm-volcano-2` = #33201e, `nm-volcano-3` = #2a1818, Kruste (deutlich dunkler als `map-volcano-*`) (Karte-Vulkan-Albtraum, B-194–B-199). |
| `nm-volcano-2` | `#33201e` | - neu: `nm-volcano-1` = #4a302c, `nm-volcano-2` = #33201e, `nm-volcano-3` = #2a1818, Kruste (deutlich dunkler als `map-volcano-*`) (Karte-Vulkan-Albtraum, B-194–B-199). |
| `nm-volcano-3` | `#2a1818` | - neu: `nm-volcano-1` = #4a302c, `nm-volcano-2` = #33201e, `nm-volcano-3` = #2a1818, Kruste (deutlich dunkler als `map-volcano-*`) (Karte-Vulkan-Albtraum, B-194–B-199). |
| `nm-volcano-path-groove` | `#1c100e` | - neu: `nm-volcano-path-groove` = #1c100e, `-edge` = #3a2420, `-earth` = #a8846a, `-mid` = #c4a086 (B-203 wärmer), `-dot` = #ffd8b0 (Karte-Vulkan-Albtraum, B-194–B-199). |
| `nm-volcano-path-edge` | `#3a2420` | - neu: `nm-volcano-path-groove` = #1c100e, `-edge` = #3a2420, `-earth` = #a8846a, `-mid` = #c4a086 (B-203 wärmer), `-dot` = #ffd8b0 (Karte-Vulkan-Albtraum, B-194–B-199). |
| `nm-volcano-path-earth` | `#a8846a` | - neu: `nm-volcano-path-groove` = #1c100e, `-edge` = #3a2420, `-earth` = #a8846a, `-mid` = #c4a086 (B-203 wärmer), `-dot` = #ffd8b0 (Karte-Vulkan-Albtraum, B-194–B-199). |
| `nm-volcano-path-mid` | `#c4a086` | - neu: `nm-volcano-path-groove` = #1c100e, `-edge` = #3a2420, `-earth` = #a8846a, `-mid` = #c4a086 (B-203 wärmer), `-dot` = #ffd8b0 (Karte-Vulkan-Albtraum, B-194–B-199). |
| `nm-volcano-path-dot` | `#ffd8b0` | - neu: `nm-volcano-path-groove` = #1c100e, `-edge` = #3a2420, `-earth` = #a8846a, `-mid` = #c4a086 (B-203 wärmer), `-dot` = #ffd8b0 (Karte-Vulkan-Albtraum, B-194–B-199). |
| `nm-lava-glow` | `#ff5a1a` | weiches Glühen um Rand-Lava und Risse (Karte-Vulkan-Albtraum, B-194–B-199). |
| `nm-ash` | `#8a7c78` | - neu: `nm-ash` = #8a7c78, `nm-volcano-rock` = #5a4a48, `nm-volcano-rock-light` = #8a7a76 (Karte-Vulkan-Albtraum, B-194–B-199). |
| `nm-volcano-rock` | `#5a4a48` | - neu: `nm-ash` = #8a7c78, `nm-volcano-rock` = #5a4a48, `nm-volcano-rock-light` = #8a7a76 (Karte-Vulkan-Albtraum, B-194–B-199). |
| `nm-volcano-rock-light` | `#8a7a76` | - neu: `nm-ash` = #8a7c78, `nm-volcano-rock` = #5a4a48, `nm-volcano-rock-light` = #8a7a76 (Karte-Vulkan-Albtraum, B-194–B-199). |
| `nm-meadow-1` | `#6e927c` | Boden (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-meadow-2` | `#476a5e` | Boden (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-meadow-3` | `#34504e` | Boden (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-meadow-path-groove` | `#1f302c` | - neu: `nm-meadow-path-groove` = #1f302c, `-edge` = #5a4e4a, `-earth` = #b0a284, `-mid` = #d0c39e, `-dot` = #eef6e0 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-meadow-path-edge` | `#5a4e4a` | - neu: `nm-meadow-path-groove` = #1f302c, `-edge` = #5a4e4a, `-earth` = #b0a284, `-mid` = #d0c39e, `-dot` = #eef6e0 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-meadow-path-earth` | `#b0a284` | - neu: `nm-meadow-path-groove` = #1f302c, `-edge` = #5a4e4a, `-earth` = #b0a284, `-mid` = #d0c39e, `-dot` = #eef6e0 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-meadow-path-mid` | `#d0c39e` | - neu: `nm-meadow-path-groove` = #1f302c, `-edge` = #5a4e4a, `-earth` = #b0a284, `-mid` = #d0c39e, `-dot` = #eef6e0 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-meadow-path-dot` | `#eef6e0` | - neu: `nm-meadow-path-groove` = #1f302c, `-edge` = #5a4e4a, `-earth` = #b0a284, `-mid` = #d0c39e, `-dot` = #eef6e0 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-moon` | `#d8f0ff` | Licht (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-glow-moss` | `#7dffb0` | Licht (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-moss-deep` | `#2e4a44` | - neu: `nm-moss-deep` = #2e4a44, `nm-moss-light` = #7f9e8a, `nm-moss-strand` = #8aa890, `nm-bark` = #4e4060, `nm-bark-a` = #6a5a80, `nm-bark-b` = #2e2538, `nm-bark-light` = #8a7aa0 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-moss-light` | `#7f9e8a` | - neu: `nm-moss-deep` = #2e4a44, `nm-moss-light` = #7f9e8a, `nm-moss-strand` = #8aa890, `nm-bark` = #4e4060, `nm-bark-a` = #6a5a80, `nm-bark-b` = #2e2538, `nm-bark-light` = #8a7aa0 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-moss-strand` | `#8aa890` | - neu: `nm-moss-deep` = #2e4a44, `nm-moss-light` = #7f9e8a, `nm-moss-strand` = #8aa890, `nm-bark` = #4e4060, `nm-bark-a` = #6a5a80, `nm-bark-b` = #2e2538, `nm-bark-light` = #8a7aa0 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-bark` | `#4e4060` | - neu: `nm-moss-deep` = #2e4a44, `nm-moss-light` = #7f9e8a, `nm-moss-strand` = #8aa890, `nm-bark` = #4e4060, `nm-bark-a` = #6a5a80, `nm-bark-b` = #2e2538, `nm-bark-light` = #8a7aa0 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-bark-a` | `#6a5a80` | - neu: `nm-moss-deep` = #2e4a44, `nm-moss-light` = #7f9e8a, `nm-moss-strand` = #8aa890, `nm-bark` = #4e4060, `nm-bark-a` = #6a5a80, `nm-bark-b` = #2e2538, `nm-bark-light` = #8a7aa0 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-bark-b` | `#2e2538` | - neu: `nm-moss-deep` = #2e4a44, `nm-moss-light` = #7f9e8a, `nm-moss-strand` = #8aa890, `nm-bark` = #4e4060, `nm-bark-a` = #6a5a80, `nm-bark-b` = #2e2538, `nm-bark-light` = #8a7aa0 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-bark-light` | `#8a7aa0` | - neu: `nm-moss-deep` = #2e4a44, `nm-moss-light` = #7f9e8a, `nm-moss-strand` = #8aa890, `nm-bark` = #4e4060, `nm-bark-a` = #6a5a80, `nm-bark-b` = #2e2538, `nm-bark-light` = #8a7aa0 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-bush` | `#1e1a2c` | - neu: `nm-bush` = #1e1a2c, `nm-bush-light` = #3c3254, `nm-shroom` = #9effd9, `nm-eye-moss` = #d8ff5a, `nm-meadow-rock` = #7a7488, `nm-meadow-rock-light` = #a8a2b8 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-bush-light` | `#3c3254` | - neu: `nm-bush` = #1e1a2c, `nm-bush-light` = #3c3254, `nm-shroom` = #9effd9, `nm-eye-moss` = #d8ff5a, `nm-meadow-rock` = #7a7488, `nm-meadow-rock-light` = #a8a2b8 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-shroom` | `#9effd9` | - neu: `nm-bush` = #1e1a2c, `nm-bush-light` = #3c3254, `nm-shroom` = #9effd9, `nm-eye-moss` = #d8ff5a, `nm-meadow-rock` = #7a7488, `nm-meadow-rock-light` = #a8a2b8 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-meadow-rock` | `#7a7488` | - neu: `nm-bush` = #1e1a2c, `nm-bush-light` = #3c3254, `nm-shroom` = #9effd9, `nm-eye-moss` = #d8ff5a, `nm-meadow-rock` = #7a7488, `nm-meadow-rock-light` = #a8a2b8 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-meadow-rock-light` | `#a8a2b8` | - neu: `nm-bush` = #1e1a2c, `nm-bush-light` = #3c3254, `nm-shroom` = #9effd9, `nm-eye-moss` = #d8ff5a, `nm-meadow-rock` = #7a7488, `nm-meadow-rock-light` = #a8a2b8 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-water-a` | `#5fd6b8` | - neu: `nm-water-a` = #5fd6b8, `nm-water-b` = #183e50, `nm-bank` = #7e8478, `nm-glint` = #d8fff0, `nm-fog` = #c8d4f0, `nm-meadow-bridge` = #7a6a72 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-water-b` | `#183e50` | - neu: `nm-water-a` = #5fd6b8, `nm-water-b` = #183e50, `nm-bank` = #7e8478, `nm-glint` = #d8fff0, `nm-fog` = #c8d4f0, `nm-meadow-bridge` = #7a6a72 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-bank` | `#7e8478` | - neu: `nm-water-a` = #5fd6b8, `nm-water-b` = #183e50, `nm-bank` = #7e8478, `nm-glint` = #d8fff0, `nm-fog` = #c8d4f0, `nm-meadow-bridge` = #7a6a72 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-glint` | `#d8fff0` | - neu: `nm-water-a` = #5fd6b8, `nm-water-b` = #183e50, `nm-bank` = #7e8478, `nm-glint` = #d8fff0, `nm-fog` = #c8d4f0, `nm-meadow-bridge` = #7a6a72 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-fog` | `#c8d4f0` | - neu: `nm-water-a` = #5fd6b8, `nm-water-b` = #183e50, `nm-bank` = #7e8478, `nm-glint` = #d8fff0, `nm-fog` = #c8d4f0, `nm-meadow-bridge` = #7a6a72 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-meadow-bridge` | `#7a6a72` | - neu: `nm-water-a` = #5fd6b8, `nm-water-b` = #183e50, `nm-bank` = #7e8478, `nm-glint` = #d8fff0, `nm-fog` = #c8d4f0, `nm-meadow-bridge` = #7a6a72 (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-rim` | `#e8f4ff` | - neu: `nm-rim` = #e8f4ff, `nm-wood-moss-a` = #5e4e66, `nm-wood-moss-b` = #30263a (Karte-Wiese-Albtraum, B-194–B-199). |
| `nm-fork-1` | `#997949` | Boden verbrannte Steppe, B-201 ca. 15 % dunkler für Weg-Kontrast (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-fork-2` | `#725231` | Boden verbrannte Steppe, B-201 ca. 15 % dunkler für Weg-Kontrast (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-fork-3` | `#573c29` | Boden verbrannte Steppe, B-201 ca. 15 % dunkler für Weg-Kontrast (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-fork-path-groove` | `#3a2414` | - neu: `nm-fork-path-groove` = #3a2414, `-edge` = #5a3a26, `-earth` = #c9a682, `-mid` = #e0c49e, `-dot` = #fff0d0 (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-fork-path-edge` | `#5a3a26` | - neu: `nm-fork-path-groove` = #3a2414, `-edge` = #5a3a26, `-earth` = #c9a682, `-mid` = #e0c49e, `-dot` = #fff0d0 (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-fork-path-earth` | `#c9a682` | - neu: `nm-fork-path-groove` = #3a2414, `-edge` = #5a3a26, `-earth` = #c9a682, `-mid` = #e0c49e, `-dot` = #fff0d0 (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-fork-path-mid` | `#e0c49e` | - neu: `nm-fork-path-groove` = #3a2414, `-edge` = #5a3a26, `-earth` = #c9a682, `-mid` = #e0c49e, `-dot` = #fff0d0 (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-fork-path-dot` | `#fff0d0` | - neu: `nm-fork-path-groove` = #3a2414, `-edge` = #5a3a26, `-earth` = #c9a682, `-mid` = #e0c49e, `-dot` = #fff0d0 (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-steppe-sun` | `#ffd890` | - neu: `nm-steppe-sun` = #ffd890, `nm-dry-grass` = #4a2e18, `nm-dry-grass-light` = #d8b070 (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-dry-grass` | `#4a2e18` | - neu: `nm-steppe-sun` = #ffd890, `nm-dry-grass` = #4a2e18, `nm-dry-grass-light` = #d8b070 (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-dry-grass-light` | `#d8b070` | - neu: `nm-steppe-sun` = #ffd890, `nm-dry-grass` = #4a2e18, `nm-dry-grass-light` = #d8b070 (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-char-a` | `#4a3430` | - neu: `nm-char-a` = #4a3430, `nm-char-b` = #1a1210, `nm-hay` = #6a4a26, `nm-hay-light` = #a07a40, `nm-ash-steppe` = #6a5040, `nm-ash-steppe-light` = #a08870, `nm-fork-rock` = #6a5446, `nm-fork-rock-light` = #9a826e (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-char-b` | `#1a1210` | - neu: `nm-char-a` = #4a3430, `nm-char-b` = #1a1210, `nm-hay` = #6a4a26, `nm-hay-light` = #a07a40, `nm-ash-steppe` = #6a5040, `nm-ash-steppe-light` = #a08870, `nm-fork-rock` = #6a5446, `nm-fork-rock-light` = #9a826e (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-hay` | `#6a4a26` | - neu: `nm-char-a` = #4a3430, `nm-char-b` = #1a1210, `nm-hay` = #6a4a26, `nm-hay-light` = #a07a40, `nm-ash-steppe` = #6a5040, `nm-ash-steppe-light` = #a08870, `nm-fork-rock` = #6a5446, `nm-fork-rock-light` = #9a826e (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-hay-light` | `#a07a40` | - neu: `nm-char-a` = #4a3430, `nm-char-b` = #1a1210, `nm-hay` = #6a4a26, `nm-hay-light` = #a07a40, `nm-ash-steppe` = #6a5040, `nm-ash-steppe-light` = #a08870, `nm-fork-rock` = #6a5446, `nm-fork-rock-light` = #9a826e (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-ash-steppe` | `#6a5040` | - neu: `nm-char-a` = #4a3430, `nm-char-b` = #1a1210, `nm-hay` = #6a4a26, `nm-hay-light` = #a07a40, `nm-ash-steppe` = #6a5040, `nm-ash-steppe-light` = #a08870, `nm-fork-rock` = #6a5446, `nm-fork-rock-light` = #9a826e (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-ash-steppe-light` | `#a08870` | - neu: `nm-char-a` = #4a3430, `nm-char-b` = #1a1210, `nm-hay` = #6a4a26, `nm-hay-light` = #a07a40, `nm-ash-steppe` = #6a5040, `nm-ash-steppe-light` = #a08870, `nm-fork-rock` = #6a5446, `nm-fork-rock-light` = #9a826e (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-fork-rock` | `#6a5446` | - neu: `nm-char-a` = #4a3430, `nm-char-b` = #1a1210, `nm-hay` = #6a4a26, `nm-hay-light` = #a07a40, `nm-ash-steppe` = #6a5040, `nm-ash-steppe-light` = #a08870, `nm-fork-rock` = #6a5446, `nm-fork-rock-light` = #9a826e (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-fork-rock-light` | `#9a826e` | - neu: `nm-char-a` = #4a3430, `nm-char-b` = #1a1210, `nm-hay` = #6a4a26, `nm-hay-light` = #a07a40, `nm-ash-steppe` = #6a5040, `nm-ash-steppe-light` = #a08870, `nm-fork-rock` = #6a5446, `nm-fork-rock-light` = #9a826e (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-rim-ember` | `#ffd0a0` | - neu: `nm-rim-ember` = #ffd0a0, `nm-eye-ember` = #ffb02a (auch Vulkan) (Karte-Zangenangriff-Albtraum, B-194–B-199). |
| `nm-twin-1` | `#5c7370` | Friedhofsgras, B-202 ca. 10 % dunkler (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-twin-2` | `#435a5e` | Friedhofsgras, B-202 ca. 10 % dunkler (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-twin-3` | `#344358` | Friedhofsgras, B-202 ca. 10 % dunkler (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-twin-path-groove` | `#161a32` | - neu: `nm-twin-path-groove` = #161a32, `-edge` = #3c3a5a, `-earth` = #c4b8d8, `-mid` = #ddd2ea (B-202 heller, cremig-lila), `-dot` = #f0f0ff (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-twin-path-edge` | `#3c3a5a` | - neu: `nm-twin-path-groove` = #161a32, `-edge` = #3c3a5a, `-earth` = #c4b8d8, `-mid` = #ddd2ea (B-202 heller, cremig-lila), `-dot` = #f0f0ff (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-twin-path-earth` | `#c4b8d8` | - neu: `nm-twin-path-groove` = #161a32, `-edge` = #3c3a5a, `-earth` = #c4b8d8, `-mid` = #ddd2ea (B-202 heller, cremig-lila), `-dot` = #f0f0ff (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-twin-path-mid` | `#ddd2ea` | - neu: `nm-twin-path-groove` = #161a32, `-edge` = #3c3a5a, `-earth` = #c4b8d8, `-mid` = #ddd2ea (B-202 heller, cremig-lila), `-dot` = #f0f0ff (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-twin-path-dot` | `#f0f0ff` | - neu: `nm-twin-path-groove` = #161a32, `-edge` = #3c3a5a, `-earth` = #c4b8d8, `-mid` = #ddd2ea (B-202 heller, cremig-lila), `-dot` = #f0f0ff (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-crypt-grass` | `#2e4448` | - neu: `nm-crypt-grass` = #2e4448, `nm-crypt-grass-light` = #8aa6a0 (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-crypt-grass-light` | `#8aa6a0` | - neu: `nm-crypt-grass` = #2e4448, `nm-crypt-grass-light` = #8aa6a0 (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-bark-grey-a` | `#5e5e7c` | - neu: `nm-bark-grey-a` = #5e5e7c, `nm-bark-grey-b` = #2a2a40, `nm-grave-a` = #aab0c8, `nm-grave-b` = #5a5f78, `nm-crypt-a` = #8a8ea8, `nm-crypt-b` = #4a4c66, `nm-iron-dark` = #4a4660, `nm-twin-rock` = #6a7090 (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-bark-grey-b` | `#2a2a40` | - neu: `nm-bark-grey-a` = #5e5e7c, `nm-bark-grey-b` = #2a2a40, `nm-grave-a` = #aab0c8, `nm-grave-b` = #5a5f78, `nm-crypt-a` = #8a8ea8, `nm-crypt-b` = #4a4c66, `nm-iron-dark` = #4a4660, `nm-twin-rock` = #6a7090 (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-grave-a` | `#aab0c8` | - neu: `nm-bark-grey-a` = #5e5e7c, `nm-bark-grey-b` = #2a2a40, `nm-grave-a` = #aab0c8, `nm-grave-b` = #5a5f78, `nm-crypt-a` = #8a8ea8, `nm-crypt-b` = #4a4c66, `nm-iron-dark` = #4a4660, `nm-twin-rock` = #6a7090 (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-grave-b` | `#5a5f78` | - neu: `nm-bark-grey-a` = #5e5e7c, `nm-bark-grey-b` = #2a2a40, `nm-grave-a` = #aab0c8, `nm-grave-b` = #5a5f78, `nm-crypt-a` = #8a8ea8, `nm-crypt-b` = #4a4c66, `nm-iron-dark` = #4a4660, `nm-twin-rock` = #6a7090 (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-crypt-a` | `#8a8ea8` | - neu: `nm-bark-grey-a` = #5e5e7c, `nm-bark-grey-b` = #2a2a40, `nm-grave-a` = #aab0c8, `nm-grave-b` = #5a5f78, `nm-crypt-a` = #8a8ea8, `nm-crypt-b` = #4a4c66, `nm-iron-dark` = #4a4660, `nm-twin-rock` = #6a7090 (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-crypt-b` | `#4a4c66` | - neu: `nm-bark-grey-a` = #5e5e7c, `nm-bark-grey-b` = #2a2a40, `nm-grave-a` = #aab0c8, `nm-grave-b` = #5a5f78, `nm-crypt-a` = #8a8ea8, `nm-crypt-b` = #4a4c66, `nm-iron-dark` = #4a4660, `nm-twin-rock` = #6a7090 (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-iron-dark` | `#4a4660` | - neu: `nm-bark-grey-a` = #5e5e7c, `nm-bark-grey-b` = #2a2a40, `nm-grave-a` = #aab0c8, `nm-grave-b` = #5a5f78, `nm-crypt-a` = #8a8ea8, `nm-crypt-b` = #4a4c66, `nm-iron-dark` = #4a4660, `nm-twin-rock` = #6a7090 (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-twin-rock` | `#6a7090` | - neu: `nm-bark-grey-a` = #5e5e7c, `nm-bark-grey-b` = #2a2a40, `nm-grave-a` = #aab0c8, `nm-grave-b` = #5a5f78, `nm-crypt-a` = #8a8ea8, `nm-crypt-b` = #4a4c66, `nm-iron-dark` = #4a4660, `nm-twin-rock` = #6a7090 (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-rune-violet` | `#c58aff` | - neu: `nm-rune-violet` = #c58aff, `nm-rune-core` = #f0dcff, `nm-soulflame` = #9fe8ff, `nm-soulflame-core` = #e6f6ff, `nm-eye-rune` = #e6b8ff, `nm-rim-crypt` = #c8d8ff (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-rune-core` | `#f0dcff` | - neu: `nm-rune-violet` = #c58aff, `nm-rune-core` = #f0dcff, `nm-soulflame` = #9fe8ff, `nm-soulflame-core` = #e6f6ff, `nm-eye-rune` = #e6b8ff, `nm-rim-crypt` = #c8d8ff (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-soulflame-core` | `#e6f6ff` | - neu: `nm-rune-violet` = #c58aff, `nm-rune-core` = #f0dcff, `nm-soulflame` = #9fe8ff, `nm-soulflame-core` = #e6f6ff, `nm-eye-rune` = #e6b8ff, `nm-rim-crypt` = #c8d8ff (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `nm-rim-crypt` | `#c8d8ff` | - neu: `nm-rune-violet` = #c58aff, `nm-rune-core` = #f0dcff, `nm-soulflame` = #9fe8ff, `nm-soulflame-core` = #e6f6ff, `nm-eye-rune` = #e6b8ff, `nm-rim-crypt` = #c8d8ff (Karte-ZweiFronten-Albtraum, B-194–B-199). |
| `poison` | `#a6e22e` | Gift: Pfeilspitzen, Giftfläschchen, Dosen-Ring, Tropfen (Pfeilturm Giftpfeile, B-257). Auf hellem Boden immer mit ink-Umriss. |
| `poison-dark` | `#4e7d12` | Gift: Schatten und Kontrastlinie (B-257). |
| `poison-light` | `#c8f27a` | Gift-Text auf ink, z. B. Turm-Info (Kontrast 13,1:1, B-257). |
| `heal` | `#78f0aa` | Heilung: Schamanen-Aura und Plus der Heilsperre (B-257). |
| `net-rope` | `{path-mid} = #e8c185` | Fangnetz: Seil (Königsjäger, B-257). |
| `net-weight` | `{stone-c} = #8a7560` | Fangnetz: Gewichte am Netzrand (B-257). |
| `ward-ring` | `rgba(190,235,255,0.9)` | Magier-Schildblase: Ring (Schutzbruch, B-258). |
| `ward-fill` | `rgba(120,200,255,0.28)` | Magier-Schildblase: Fläche (B-258). |
| `shell-plate` | `#9aa6b2` | Käferschale: Platte, splittert beim Schutzbruch (B-258). |
| `paper-a` | `#f6e7c3` | Kartenblatt (B-253): Buchseite hell (Verlauf 0 %). |
| `paper-b` | `#efdcae` | Kartenblatt (B-253): Buchseite dunkler (Verlauf 46/54 %). |
| `paper-fold` | `#c9a86c` | Kartenblatt (B-253): Falz in der Buchmitte (50 %) und Seitenstapel. |
| `paper-text` | `#5a3a22` | Kartenblatt (B-253): Fließtext auf Papier (7,5:1 auf paper-b). |
| `paper-shade` | `rgba(43,26,16,.08)` | Kartenblatt (B-253): Kasten „Als Nächstes“, Chips und Endlos-Leiste auf Papier. |
| `nm-paper-a` | `#3b2f4a` | Kartenblatt (B-253) im Albtraum: Buchseite hell. |
| `nm-paper-b` | `#33283f` | Kartenblatt (B-253) im Albtraum: Buchseite dunkler. |
| `nm-paper-fold` | `#1a1420` | Kartenblatt (B-253) im Albtraum: Falz. |
| `nm-paper-shade` | `rgba(255,243,210,.08)` | Kartenblatt (B-253) im Albtraum: Kasten „Als Nächstes“. |
| `ok-green` | `{map-meadow-3} = #3f7a35` | Kartenblatt (B-253): Haken „Ziel erreicht“ (3,8:1, Grafik); Albtraum gold-light. |
| `book-1-a` | `#5f9a3c` | Bücher-Regal (B-284): Leder Kapitel 1 „Aufbruch“ hell (Verlauf 160°); Farbband der Lesezeichen von Kapitel 1. |
| `book-1-b` | `#2f5a26` | Bücher-Regal (B-284): Leder Kapitel 1 dunkel. |
| `book-2-a` | `#5a4a7a` | Bücher-Regal (B-284): Leder Kapitel 2 „Umzingelt“ hell; Farbband Kapitel 2. |
| `book-2-b` | `#2e2446` | Bücher-Regal (B-284): Leder Kapitel 2 dunkel. |
| `book-3-a` | `{flag-red} = #c4452f` | Bücher-Regal (B-284): Leder Kapitel 3 „Wundersam“ hell; Farbband Kapitel 3. |
| `book-3-b` | `#7a2a1c` | Bücher-Regal (B-284): Leder Kapitel 3 dunkel. |
| `shelf-bracket` | `{stone-line} = #6b5a48` | Bücher-Regal (B-284): Eisenkonsole unter dem Brett. |
| `nm-badge-empty-a` | `{nm-bark} = #4e4060` | Albtraum-Regal (B-284): leerer Abzeichen-Platz innen. |
| `nm-badge-empty-b` | `{nm-bark-b} = #2e2538` | Albtraum-Regal (B-284): leerer Abzeichen-Platz außen; Schrift „Kapitel N“/Summe auf Pergament (7:1). |
| `nm-wax-a` | `#e8dcc0` | Albtraum-Regal (B-284): Kerzenwachs Licht (Verlauf links → rechts). |
| `nm-wax-b` | `#b8a88a` | Albtraum-Regal (B-284): Kerzenwachs Schatten. |
| `nm-parchment-a` | `#cdb98c` | Albtraum-Buch offen (B-284): vergilbte Seite hell; Text ink ca. 8:1. |
| `nm-parchment-b` | `#bca679` | Albtraum-Buch offen (B-284): vergilbte Seite dunkler (92 % bzw. 8 %). |
| `nm-parchment-edge` | `#8a7550` | Albtraum-Buch offen (B-284): Falz und Punktlinie auf Pergament. |
| `nm-shade` | `rgba(14,11,26,.38)` | Albtraum-Regal (B-284): Nachtschleier über Leder (Buchdeckel und Einband), night-b α 0,38. |
| `nm-mine-1` | `#44485e` | Boden (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-2` | `#3a3e54` | Boden (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-3` | `#30344a` | Boden (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-blot-a` | `#363a50` | Bodenfleck (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-blot-b` | `#4a4c64` | Bodenfleck (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-blot-c` | `#50526a` | Bodenfleck (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-path-groove` | `#1e1824` | Weg-Rille und Risse (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-path-edge` | `#262030` | Wegkante (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-path-earth` | `#665a74` | Gleisbett, wie nm-mine-carved-b, damit die Gegner-Kontur sich abhebt (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-path-mid` | `#665a74` | Wegmitte, wie nm-mine-carved-b, damit die Gegner-Kontur sich abhebt (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-eye-core` | `#bffff0` | Heller Kern der Stollen-Augen (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-gravel-a` | `#221c24` | Schotter (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-gravel-b` | `#5e5866` | Schotter (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-gravel-c` | `#3a3440` | Schotter (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-rail` | `#2a2a30` | Schiene (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-rail-shine` | `#9aa4b0` | Schienenglanz (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-rock-light` | `#8a7c98` | Fels hell (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-rock` | `#5e4e6e` | Fels (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-rock-dark` | `#3a2c48` | Fels dunkel (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-peak` | `#b4acc8` | Mondlicht auf Gipfeln (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-carved-a` | `#8a8094` | behauener Stein (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-carved-b` | `#665a74` | behauener Stein (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-carved-c` | `#463a54` | behauener Stein (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-crystal` | `#6ff0d8` | Kristall (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-crystal-shine` | `#f0fffc` | Kristall-Glanz (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-crystal-glow` | `#5ff0d0` | Kristall-Glow (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-vein` | `#ffc860` | Erzader (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-vein-glow` | `#ff9a3a` | Erzader-Glow (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-vein-dot` | `#ffe8a0` | Erzader-Funke (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-lamp` | `#9af07a` | Grubenlaterne Glow (grünlich) (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-lamp-body` | `#8ad890` | Laternenkörper (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-lamp-core` | `#b8f0a0` | Laternenkern (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-window` | `#26202e` | dunkle Fenster, ruhige Tor-Augen (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-rune` | `#7a8a6a` | Runen (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-flag` | `#34405a` | Fahne (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-wood-a` | `#3a2c2e` | Holz (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-wood-b` | `#4a3a36` | Holz (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-wood-c` | `#5a4842` | Holz (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-roof-a` | `#2a3440` | Dach (Linie #3a4654) (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-roof-b` | `#3a2630` | Dach (Linie #4a3438) (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-strata` | `#8a84a0` | Gesteinsschichten (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-moon` | `#8ab0d0` | Mond (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-dusk` | `#1a1430` | Dämmerhimmel (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-tuft` | `#4a5a4a` | Grasbüschel (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-moss` | `#4a4a3a` | Moos (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-pebble-a` | `#7a7088` | Kiesel (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-pebble-b` | `#3a3040` | Kiesel (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-pebble-c` | `#5a5068` | Kiesel (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-gold` | `#a89050` | Gong (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-gong` | `#7a6a48` | Gong dunkel (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-ember` | `#ff7a3a` | Glut-Glow (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-web` | `#d8dce8` | Spinnweben (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-bone` | `#d6ccb8` | Knochen und Schädel (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-dust` | `#c8c0d8` | Staubwolke der Tor-Warnung (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-metal` | `#8a90a0` | Werkzeugkopf (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-ghost` | `#eefaff` | Geister-Zwerge (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-ghost-shade` | `#b8def0` | Geister-Zwerge Schatten (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-ghost-line` | `#5f93b0` | Geister-Zwerge Kontur (Karte-Bergwerk-Albtraum, B-287). |
| `nm-mine-ghost-halo` | `#cfefff` | Geister-Zwerge Hof (Karte-Bergwerk-Albtraum, B-287). |
| `map-pirate-sea-1` | `#6fdbe0` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Meer oben (Verlauf pirate-sea, src/svg-figure.js). |
| `map-pirate-sea-2` | `#2aa5b8` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Meer unten (Verlauf pirate-sea). |
| `map-pirate-shallow` | `#a8ece6` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Flachwasser-Saum um die Inseln. |
| `map-pirate-whirl` | `#1d7f9a` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Strudel-Körper. |
| `map-pirate-sand-light` | `#f3e3a6` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): helle Flecken auf dem Strand. |
| `map-pirate-plank-light` | `#e7b77a` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): helle Planken der Seilbrücken. |
| `pirate-shark` | `#7d93a8` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Hai. |
| `pirate-monster` | `#5fb06a` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Seeungeheuer im Rand. |
| `pirate-parchment` | `#f0dcae` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Kompass/Pergament im Rand. |
| `pirate-rock` | `#9aa3a8` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Fels hell. |
| `pirate-rock-dark` | `#6f787e` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Fels dunkel. |
| `pirate-crab` | `#e0603a` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Krebs. |
| `pirate-shell` | `#f7c9c0` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Muscheln. |
| `pirate-star` | `#ff9a5a` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Seestern. |
| `pirate-bottle` | `#9fd8c4` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Flaschenpost. |
| `pirate-flower` | `#ffd36a` | Karte Pirateninseln (B-289, Szene src/scenes/pirates-scene.js): Blüten auf den Inseln. |
| `map-pirate-ghost-sea-1` | `#1b1544` | Karte Pirateninseln Akt II "Die Nacht der Entführung" (B-333, Szene src/scenes/pirates-nightmare-scene.js): Meer oben (Verlauf pirate-ghost-sea, src/svg-figure.js). |
| `map-pirate-ghost-sea-2` | `#0e1236` | Karte Pirateninseln Akt II "Die Nacht der Entführung" (B-333, Szene src/scenes/pirates-nightmare-scene.js): Meer Mitte. |
| `map-pirate-ghost-sea-3` | `#060a22` | Karte Pirateninseln Akt II "Die Nacht der Entführung" (B-333, Szene src/scenes/pirates-nightmare-scene.js): Meer unten. |
| `map-pirate-ghost-foam` | `#cbd2ff` | Karte Pirateninseln Akt II "Die Nacht der Entführung" (B-333, Szene src/scenes/pirates-nightmare-scene.js): Brandung. |
| `map-pirate-ghost-shallow` | `#2c3270` | Karte Pirateninseln Akt II "Die Nacht der Entführung" (B-333, Szene src/scenes/pirates-nightmare-scene.js): Flachwasser. |
| `map-pirate-ghost-rim` | `#3a4256` | Karte Pirateninseln Akt II "Die Nacht der Entführung" (B-333, Szene src/scenes/pirates-nightmare-scene.js): Inselrand. |
| `map-pirate-ghost-land` | `#1e2a34` | Karte Pirateninseln Akt II "Die Nacht der Entführung" (B-333, Szene src/scenes/pirates-nightmare-scene.js): Land. |
| `map-pirate-ghost-mott` | `#2a3846` | Karte Pirateninseln Akt II "Die Nacht der Entführung" (B-333, Szene src/scenes/pirates-nightmare-scene.js): helle Landflecken. |
| `map-pirate-ghost-mott-dark` | `#17222c` | Karte Pirateninseln Akt II "Die Nacht der Entführung" (B-333, Szene src/scenes/pirates-nightmare-scene.js): dunkle Landflecken. |
| `map-pirate-ghost-path` | `#6d6654` | Karte Pirateninseln Akt II "Die Nacht der Entführung" (B-333, Szene src/scenes/pirates-nightmare-scene.js): Wegband. |
| `map-pirate-ghost-path-light` | `#827c66` | Karte Pirateninseln Akt II "Die Nacht der Entführung" (B-333, Szene src/scenes/pirates-nightmare-scene.js): helle Wegsteine. |
| `map-pirate-ghost-path-edge` | `#3a3428` | Karte Pirateninseln Akt II "Die Nacht der Entführung" (B-333, Szene src/scenes/pirates-nightmare-scene.js): Wegrand. |
| `pirate-nm-monster` | `#86bfd0` | Karte Pirateninseln im Albtraum (B-291, Szene src/scenes/pirates-nightmare-scene.js): Seeungeheuer im Eis. |
| `pirate-orca` | `#1f2630` | Karte Pirateninseln im Albtraum (B-291, Szene src/scenes/pirates-nightmare-scene.js): Orca (statt Hai) und Papageitaucher. |
| `pirate-walrus` | `#a07a62` | Karte Pirateninseln im Albtraum (B-291, Szene src/scenes/pirates-nightmare-scene.js): Walross. |
| `pirate-walrus-light` | `#c49a7c` | Karte Pirateninseln im Albtraum (B-291, Szene src/scenes/pirates-nightmare-scene.js): Walross hell. |
| `pirate-walrus-dark` | `#7a5a46` | Karte Pirateninseln im Albtraum (B-291, Szene src/scenes/pirates-nightmare-scene.js): Walross dunkel. |
| `pirate-seal` | `#8f9fae` | Karte Pirateninseln im Albtraum (B-291, Szene src/scenes/pirates-nightmare-scene.js): Robbe. |
| `pirate-seal-dark` | `#7a8a99` | Karte Pirateninseln im Albtraum (B-291, Szene src/scenes/pirates-nightmare-scene.js): Robbe dunkel. |
| `map-dusk-sea-1` | `#f9a64e` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Meer oben (Verlauf coast-sea, src/svg-figure.js) |
| `map-dusk-sea-2` | `#e0683e` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Meer Mitte (Verlauf coast-sea, bei 55 %) |
| `map-dusk-sea-3` | `#b3353c` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Meer unten (Verlauf coast-sea) |
| `map-dusk-sun` | `#ffe08a` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Sonnenschein (Deckkraft 0.5) |
| `map-dusk-sun-core` | `#fff0c8` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Sonnenkern, Lichtflecken, Schaum, Glanz |
| `map-dusk-streak` | `#ffe9a8` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Sonnenspur (4-px-Streifen) |
| `map-dusk-deep` | `#c24a5a` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Tiefenflecken im Meer (Deckkraft 0.28) |
| `map-dusk-mark` | `#8e2530` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Wellenstriche (Deckkraft 0.45) |
| `map-dusk-shallow` | `#ffcf86` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Flachwasser und Wasserring |
| `map-dusk-sand` | `#e9b067` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Strand |
| `map-dusk-sand-light` | `#f6cd8a` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Sandflecken |
| `map-dusk-grass` | `#7f9a3a` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Gras |
| `map-dusk-grass-light` | `#adbd52` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Gras-Flecken (Deckkraft 0.45) |
| `map-dusk-tuft` | `#4b5c24` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Grashalme |
| `coast-stone-a` | `#f3dcc0` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Sandstein Lichtseite (Burg, Mauer, Türme) |
| `coast-stone-b` | `#d9b99a` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Sandstein Mitte |
| `coast-stone-c` | `#a78a86` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Sandstein Schattenseite |
| `coast-stone-line` | `#7a5f66` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Sandstein Fugen |
| `coast-plaster` | `#f6e3c0` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Putz der Häuser |
| `coast-terra` | `#b8623a` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Terrakotta-Dach |
| `coast-slate` | `#6a5a78` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): violettes Dach |
| `coast-flame` | `#ffb347` | Karte Küstenwacht (B-298, Szene src/scenes/coast-scene.js, Abendrot): Fackel und Feuerschale |
| `badge-moon-a` | `#f4f8ff` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Mondsilber Licht. |
| `badge-moon-b` | `#7f93b8` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Mondsilber Schatten. |
| `badge-moon-night-a` | `#2f3d63` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Innenscheibe Mondlicht hell. |
| `badge-moon-night-b` | `#141c33` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Innenscheibe Mondlicht dunkel. |
| `badge-night-a` | `#4a2e1c` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Innenscheibe Nacht. |
| `badge-flame-1` | `#ffb347` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Flamme Funke. |
| `badge-flame-2` | `#ff9a2a` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Flamme Flamme. |
| `badge-flame-3` | `#ffd45a` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Flamme Leuchtfeuer. |
| `badge-flame-4` | `#cfe6ff` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Flamme Mondlicht (kalt). |
| `badge-flame-core-1` | `#fff3c0` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Flammenkern Stufe 1. |
| `badge-flame-core-2` | `#ffe27a` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Flammenkern Stufe 2. |
| `badge-flame-core-3` | `#fff6a8` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Flammenkern Stufe 3. |
| `badge-flame-core-4` | `#ffffff` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Flammenkern Stufe 4. |
| `badge-locked-metal` | `#6f6050` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Gesperrte Silhouette, Metall. |
| `seal-wax-a` | `#e8644a` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Tagessiegel Wachs hell. |
| `seal-wax-b` | `#8a2a1a` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Tagessiegel Wachs dunkel. |
| `quest-progress` | `#8a2a1a` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Quest-Fortschritt. |
| `pennant-blue` | `#3f7fbf` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Zierwimpel blau. |
| `pennant-gold` | `#e0a31c` | Tageskarte-Abzeichen (B-366), Bauvorlage elemente/Tageskarte-Abzeichen.md: Zierwimpel gold. |

## Schrift

- `font-display`: 'Lilita One', 'Trebuchet MS', sans-serif
- `font-body`: 'Trebuchet MS', 'Segoe UI', system-ui, sans-serif
- Datei: Lilita One 400 (`assets/fonts/LilitaOne-Regular.ttf` im Spiel)

| Stil | Familie | Größe | Zeilenhöhe | Beispiel | Verwendung |
|---|---|---|---|---|---|
| `start-title` | display | 50px | 1 | Project TowerDefence | Titel des Startbildschirms, Umriss 3 px plus 0 5px 0 ink; Handy 32 px. |
| `overlay-title` | display | 56px | 1 | Sieg! | Spielende-Titel, Farbe gold, text-shadow 0 4px 0 ink. |
| `ribbon` | display | 44px | 1 | Gewonnen! | Text im Band der Spielende-Plakette (SVG text), cream mit Umriss 3 px; Handy 50. |
| `banner` | display | 34px | 1.1 | Pause | Pause-Banner auf Holz. |
| `num` | display | 28px | 30px | 1.240 | HUD-Zahlen (.num), cream mit 2-px-Umriss ink. |
| `round-glyph` | display | 26px | 1 | ? | Zeichen im runden Knopf (.rb-q). |
| `cooldown` | display | 24px | 1 | 12 | Sekunden im Fähigkeitsknopf (.ab-num). |
| `map-name` | display | 24px | 1.1 | Eiswelt | Name auf der Kartenkarte, cream mit Umriss. |
| `wave-button` | display | 22px | 1 | Welle 8 starten | Wellenknopf, ink auf Gold. |
| `num-compact` | display | 22px | 24px | 140 | HUD-Zahlen in der Plakette oben links im Handy-Querformat (B-137), Symbole 22 px, / 20 in 15 px. |
| `num-small` | display | 20px | 22px | / 20 | Kleine Zahl in der HUD-Leiste, +Gold beim Münzflug, Turmname im Panel. |
| `ring-title` | display | 19px | 1.1 | Kanone | Turmname in der Info-Plakette am Ringmenü. |
| `message` | display | 18px | 1.3 | Nicht genug Gold | Meldung (#message). |
| `button-text` | display | 17px | 1 | Verbessern | Holz-Textknopf (.wbtn). |
| `label` | display | 15px | 20px | Meteor | Beschriftung unter Fähigkeiten (.cap), Preisschild, Wellenvorschau, Kartenwahl. |
| `badge` | display | 14px | 17px | ×2 | Abzeichen am Knopf (.rb-badge), Stufenmarke (Canvas), Tasten-Badge. |
| `hint` | body | 16px | 1.3 | Klicke eine Karte zum Starten | Hinweis unter den Kartenkarten, cream mit 0 2px 0 ink. |
| `body` | body | 15px | 1.35 | Leertaste startet die nächste Welle. | Hilfe-Plakette, Fließtext. |
| `body-small` | body | 14px | 1.3 | Schaden 12 · Reichweite 3,0 | Werte im Turm-Panel, Farbe muted. |
| `ring-text` | body | 13px | 1.3 | Schaden 30 · Reichweite 3,0 | Werte in der Info-Plakette am Ringmenü, muted. |
| `kbd` | body | 12px | 1.4 | P | Tastenkürzel (kbd) auf rgba(0,0,0,.35). |

## Abstände

CSS-px bei 1280x800. Feldmaße in Spiel-px stehen in size.

| Token | Wert | Verwendung |
|---|---|---|
| `space-hairline` | `2px` | Innenabstand von Badges, Versatz Fokusrahmen 3 px. |
| `space-item` | `6px` | Icon zu Zahl in der HUD-Leiste, Knöpfe im Turm-Panel. |
| `space-buttons` | `8px` | Abstand der runden Knöpfe oben rechts, Innenrand links der Holzleiste. |
| `space-plaque-y` | `10px` | Innenabstand oben in Plaketten (Hilfe, Fähigkeiten-Leiste). |
| `space-hud` | `12px` | Abstand der Felder in der HUD-Leiste und im Wellenband. |
| `space-plaque-x` | `18px` | Innenrand rechts der Holzleiste; Abstand der Fähigkeitsknöpfe. |
| `space-wave-x` | `22px` | Innenrand links/rechts im Wellenknopf; Abstand Turmknöpfe. |
| `space-section` | `24px` | Abstand zwischen Zellen und Abschnitten der Styleguide-Seite (B-164). |
| `space-tile` | `16px` | Lücke der Reiter (18 / Handy 6). |
| `band-min` | `58px` | Mindesthöhe der Bänder über und unter dem Feld (HUD, Wellenknopf). |
| `side-min` | `100px` | Mindestbreite der Seitenzonen (Fähigkeiten links, Türme rechts). |

## Rundungen

| Token | Wert | Verwendung |
|---|---|---|
| `radius-kbd` | `4px` | Tastenkürzel kbd. |
| `radius-tag` | `9px` | Preisschild, Beschriftung .cap, Tasten-Badge am Turmknopf. |
| `radius-thumb` | `10px` | Vorschaubild auf der Kartenkarte. |
| `radius-badge` | `11px` | Abzeichen 22 px hoch (.rb-badge, Tasten-Badge der Fähigkeit), Stufenmarke r = 11. |
| `radius-select` | `12px` | Auswahlfeld Karte. |
| `radius-ab-badge` | `13px` | Ladungs-Badge der Fähigkeit (26 px). |
| `radius-plaque` | `14px` | Holzleiste und Plaketten. |
| `radius-pill-s` | `17px` | Wellenvorschau (34 px hoch). |
| `radius-banner` | `18px` | Pause-Banner, Kartenkarte. |
| `radius-card` | `22px` | Spielende-Plakette, Start-Titel, Fähigkeiten-Leiste auf dem Handy. |
| `radius-pill-m` | `20px` | Holz-Textknopf (40 px hoch). |
| `radius-pill-l` | `23px` | Wellenknopf (46 px hoch). |
| `radius-round` | `50%` | Runde Knöpfe, Fähigkeiten, Turmknöpfe. |

## Schatten

Immer harter Schatten nach unten (0 Unschärfe) plus Lichtkante innen oben: gemalt, nicht weich.

| Token | Wert | Verwendung |
|---|---|---|
| `shadow-plaque` | `inset 0 2px 0 rgba(255,220,160,0.55), inset 0 -3px 0 rgba(0,0,0,0.25), 0 4px 0 rgba(30,15,5,0.45)` | Holzleiste .plq. |
| `shadow-banner` | `inset 0 2px 0 rgba(255,220,160,0.55), 0 6px 0 rgba(30,15,5,0.45)` | Pause-Banner, Overlay-Plakette. |
| `shadow-round` | `inset 0 2px 0 rgba(255,235,190,0.6), 0 3px 0 rgba(30,15,5,0.5)` | Runder Knopf .rb, Holz-Textknopf (Lichtkante .5). |
| `shadow-round-pressed` | `inset 0 2px 0 rgba(255,235,190,0.6), 0 1px 0 rgba(30,15,5,0.5)` | Runder Knopf gedrückt (dazu translateY 2px). |
| `shadow-ability` | `inset 0 3px 0 rgba(255,255,255,0.35), 0 4px 0 rgba(30,15,5,0.55)` | Fähigkeitsknopf .ab, Turmknopf (Lichtkante .3). |
| `shadow-ability-aiming` | `0 0 0 4px #ffe266, 0 0 18px 6px rgba(255,226,102,0.7), 0 4px 0 rgba(30,15,5,0.55)` | Fähigkeit zielt (.aiming), Turmknopf gewählt (16px 4px .6). |
| `shadow-gold` | `inset 0 2px 0 rgba(255,255,255,0.6), 0 4px 0 rgba(30,15,5,0.5)` | Wellenknopf. |
| `shadow-gold-pressed` | `inset 0 2px 0 rgba(255,255,255,0.6), 0 2px 0 rgba(30,15,5,0.5)` | Wellenknopf gedrückt. |
| `shadow-gold-ready` | `inset 0 2px 0 rgba(255,255,255,0.6), 0 4px 0 rgba(30,15,5,0.5), 0 0 0 6px rgba(255,212,90,0.45)` | Wellenknopf bereit, Spitze der Puls-Animation (1,6 s). |
| `shadow-disabled` | `inset 0 2px 0 rgba(255,235,190,0.4), 0 4px 0 rgba(30,15,5,0.45)` | Wellenknopf gesperrt bzw. Welle läuft (Holz, C-Abnahme 4). |
| `shadow-paused` | `0 0 0 3px #ffe266, inset 0 2px 0 rgba(255,235,190,0.6), 0 3px 0 rgba(30,15,5,0.5)` | Pause-Knopf, solange pausiert. |
| `shadow-selected` | `0 0 0 4px #ffe266, 0 0 16px 4px rgba(255,226,102,0.6), 0 4px 0 rgba(30,15,5,0.55)` | Turmknopf im Bau-Ring bei Hover/Fokus, Turmknopf gewählt. |
| `shadow-ring-focus` | `0 0 0 4px #ffe266, 0 4px 0 rgba(30,15,5,0.55)` | Aktionsknopf im Turm-Ring (Verbessern, Ziel, Verkaufen) bei Hover/Fokus. |
| `shadow-card-current` | `0 0 0 4px #ffe266, 0 10px 0 rgba(30,15,5,0.45)` | Kartenkarte gewählt oder fokussiert (dazu 6 px nach oben). |

## Konturen

Konturstärken in ink. UI in CSS-px; Figuren in Entwurfs-px (Kachel = 57) und mit TILE/57 skaliert.

| Token | Wert | Verwendung |
|---|---|---|
| `stroke-ui` | `3px` | Rand von Holzleiste, rundem Knopf, Wellenknopf, Plakette, Fokusrahmen. |
| `stroke-ui-bold` | `4px` | Rand von Fähigkeitsknopf und Turmknopf (größere Knöpfe). |
| `stroke-badge` | `2.5px` | Rand von Abzeichen und Stufenmarke. |
| `stroke-select` | `2px` | Auswahlfeld, Trennstrich-Details. |
| `stroke-figure` | `3px` | Figuren-Umriss (Entwurfs-px): Sockel, Dach, Rohr. |
| `stroke-figure-fine` | `2.5px` | Figuren-Details: Kopf, Mütze, Fahne. |
| `stroke-figure-line` | `2px` | Fugen im Stein (stone-line), Innenlinien. |
| `stroke-scene` | `4px` | Burg, Fahnentuch, Brücke, Seeufer. |
| `text-outline` | `2px` | Umriss heller Schrift: text-shadow -2px 0, 2px 0, 0 -2px, 0 2px in ink, dazu 0 3px 0 ink bei .num. |

## Größen

Knopf- und Feldgrößen. Tippziel nie unter 44 px.

| Token | Wert | Verwendung |
|---|---|---|
| `enemy-book-width` | `min(97vw, 176vh, 1700px)` | Breite der Buchdoppelseite. |
| `enemy-book-tip-size` | `max(13px, 1.55cqw)` | Schriftgröße für Alvas Rat. |
| `enemy-book-tip-line` | `1.22` | Zeilenhöhe für Alvas Rat. |
| `size-touch-min` | `44px` | Mindestgröße jedes Tippziels (e2e buttons). |
| `size-wbtn-h` | `40px` | Holz-Textknopf Höhe (min-height). |
| `size-wave-h` | `46px` | Wellenknopf Höhe. |
| `size-wave-min-w` | `168px` | Wellenknopf Mindestbreite. |
| `size-wave-h-mobile` | `52px` | Wellenknopf Handy hochkant (volle Breite). |
| `size-wave-h-compact` | `56px` | Wellenknopf Handy quer bis B-137 (zweizeilig, 18 px Schrift); seit B-137 rund, siehe size-wave-round. |
| `size-wave-round` | `104px` | Runder Wellenknopf unten rechts im Handy-Querformat (B-137), Schrift 18 px zweizeilig, Fortschritt 18 px vom Rand; schmaler, wenn die Seite neben dem Feld knapp ist. |
| `size-round` | `48px` | Runder Knopf (Hilfe, Ton, Tempo, Pause). |
| `size-hud-h` | `56px` | Holzleiste Höhe. |
| `size-side-col-mobile` | `104px` | Handy quer: Breite der Bedienspalte je Seite neben dem Feld (Knöpfe 48 + 8 + 48, HUD höchstens so breit); --col in style.css. |
| `size-ability-mobile` | `56px` | Fähigkeitsknopf auf dem Handy. |
| `size-tower` | `60px` | Turmknopf (Übergang bis Ringmenü). |
| `size-ability` | `64px` | Fähigkeitsknopf. |
| `size-badge` | `22px` | Abzeichen und Stufenmarke (Durchmesser). |
| `size-ab-badge` | `26px` | Ladungs-Badge der Fähigkeit. |
| `size-ring-btn` | `60px` | Knopf im Ringmenü (Turm im Bau-Ring, Aktion im Turm-Ring); Handy 48 (size-round). |
| `size-ring-close` | `44px` | Schließen-Knopf im Turm-Ring (ink, ×). |
| `ring-radius` | `68px` | Mindestradius des Ringmenüs (RING_MENU.minRadius; sonst 1,55 Kacheln, kompakt 62). |
| `branch-arrow` | `#8bd22f` | Pfad B des Pfeilturms (Giftmeister): Chip, Fußring, Aufstiegs-Säule. B-362. |
| `branch-cannon` | `#ff6a4a` | Pfad B der Kanone (Belagerungskanone). |
| `branch-frost` | `#4fb6ff` | Pfad B des Frostturms (Gletscherherz). |
| `branch-sniper` | `#38d5d0` | Pfad B des Scharfschützen (Durchschlag). |
| `branch-lightning` | `#ff5fd0` | Pfad B des Blitzturms (Kettenblitz). |
| `ring-line` | `#f0dcb0` | Zeilentext der Pfadwahl-Plakette (13/12 px auf wood-a/b, Kontrast 5,6:1). |
| `size-map-card` | `208px x 300px` | Kartenkarte der Kartenreihe (B-245) Desktop 208 x 300, Breite min(208, (100vw - 240) / 5), Höhe (Breite - 12) * 240 / 344 + 163; Handy quer 136 x 176 (Breite min(136, (100vw - Safe-Area - 144) / 5, (100vh - 301) * 344 / 240 + 8), Höhe (Breite - 8) * 240 / 344 + 87). |
| `size-map-thumb` | `196px x 136px` | Vorschaubild der Kartenkarte (Seitenverhältnis 344:240, cover), Desktop 196 x 136, Handy quer 128 x 88. |
| `size-book` | `820px x 570px` | Kartenblatt (B-253): aufgeschlagenes Buch Desktop 820 x 570; Handy quer 844: 700 x 310, 667: 523 x 295. |
| `size-map-tab` | `356px x 80px` | Kartenblatt (B-253): Reiter rechts neben dem Buch Desktop 356 x 80; Handy quer 116 x 46 (667: 116 x 44). |
| `size-tabs-bar` | `356px x 44px` | Blätterleiste oben/unten ab 7 Karten (B-266), radius-pill-l, wie runder Knopf, Schrift 18 px; Handy quer 116 x 44, radius-plaque, Schrift 15 px. |
| `size-tabs-window` | `5 Reiter` | Fenster zwischen den Blätterleisten (B-266), Einrast-Scrollen; Desktop 5 Reiter (80, Lücke 18; bei 520–799 px Höhe 76, Lücke 16), Handy quer 4 Reiter (46/44, Lücke 6); Polster links 28/16 px für den gewählten Reiter. |
| `size-tabs-new` | `13px` | Marke „neu“ an der unteren Blätterleiste (B-266): gold, Kontur 2 ink, Radius 9, Schrift 13 px. |
| `size-play-h` | `74px` | Kartenblatt (B-253): Höhe des Goldknopfs im Buch Desktop 74; Handy quer 52. |
| `size-book-preview` | `356px x 240px` | Kartenblatt (B-253): Kartenvorschau auf der linken Buchseite Desktop 356 x 240; Handy quer 844: 322 x 150, 667: 196 x 118. |
| `size-end-card` | `520px` | Spielende-Plakette Breite (höchstens 100vw − 56). |
| `size-tile` | `40px` | Kachel in Spiel-px (TILE). Feld 20 x 14 Kacheln = 800 x 560. |
| `size-tile-design` | `57px` | Kachel im Entwurf (FIGURE_STYLE.unit). Formen skalieren mit TILE/57. |
| `size-frame` | `50px` | Rand um das Feld in Spiel-px (FRAME_MARGIN), Canvas 900 x 660. |

## Props (Prop-Bibliothek, B-294)

Farbsätze der Prop-Bibliothek (src/props.js, PROP_PALETTES in src/config.js). Wert: <Palettenschlüssel>=<Farben>; ... in Reihenfolge, "-" = keine. Tag = Wiese, Nacht = Nachtfriedhof (Brücke: Moos der Albtraum-Wiese), Eis-Teile haben nur eine Palette.

| Token | Wert | Verwendung |
|---|---|---|
| `prop.tanne.tag` | `pine=#2f7a3d #3d9447 #59b254 #a6dc6a; trunk=#6b4524 #7a4d27; snowCap=#ffffff` | Farbsatz Tag für tanne (props/tanne.svg). |
| `prop.tanne.nacht` | `pine=#1a2a24 #22362c #2e4636 #5a6a52; trunk=#2a2a40 #5e5e7c; snowCap=#ffffff` | Farbsatz Nacht für tanne (props/tanne.svg). |
| `prop.laubbaum.tag` | `round=#3a8c3c #52a849 #b6e276; trunk=#6b4524 #7a4d27; fruit=#d6483a` | Farbsatz Tag für laubbaum (props/laubbaum.svg). |
| `prop.laubbaum.nacht` | `round=#2a2a40 #5e5e7c #5a6a52; trunk=#2a2a40 #5e5e7c; fruit=-` | Farbsatz Nacht für laubbaum (props/laubbaum.svg). |
| `prop.kahlbaum.tag` | `trunk=#6b4524 #7a4d27; pine=#2f7a3d #3d9447 #59b254 #a6dc6a; eye=#ffe266` | Farbsatz Tag für kahlbaum (props/kahlbaum.svg). |
| `prop.kahlbaum.nacht` | `trunk=#2a2a40 #5e5e7c; pine=#1a2a24 #22362c #2e4636 #5a6a52; eye=#ffe266` | Farbsatz Nacht für kahlbaum (props/kahlbaum.svg). |
| `prop.fels.tag` | `rock=#a9a08d #d6cdb8; snowCap=#ffffff` | Farbsatz Tag für fels (props/fels.svg). |
| `prop.fels.nacht` | `rock=#6a7090 #b8c8e6; snowCap=#ffffff` | Farbsatz Nacht für fels (props/fels.svg). |
| `prop.palme.tag` | `pine=#2f7a3d #3d9447 #59b254 #a6dc6a; trunk=#6b4524 #7a4d27` | Farbsatz Tag für palme (props/palme.svg). |
| `prop.palme.nacht` | `pine=#1a2a24 #22362c #2e4636 #5a6a52; trunk=#2a2a40 #5e5e7c` | Farbsatz Nacht für palme (props/palme.svg). |
| `prop.busch.tag` | `round=#3a8c3c #52a849 #b6e276; pine=#2f7a3d #3d9447 #59b254 #a6dc6a` | Farbsatz Tag für busch (props/busch.svg). |
| `prop.busch.nacht` | `round=#2a2a40 #5e5e7c #5a6a52; pine=#1a2a24 #22362c #2e4636 #5a6a52` | Farbsatz Nacht für busch (props/busch.svg). |
| `prop.laterne.tag` | `trunk=#6b4524 #7a4d27; lampLight=#ffe27a; lampGlow=-` | Farbsatz Tag für laterne (props/laterne.svg). |
| `prop.laterne.nacht` | `trunk=#2a2a40 #5e5e7c; lampLight=#ffe27a; lampGlow=rgba(255,226,122,0.35)` | Farbsatz Nacht für laterne (props/laterne.svg). |
| `prop.zaun.tag` | `trunk=#6b4524 #7a4d27` | Farbsatz Tag für zaun (props/zaun.svg). |
| `prop.zaun.nacht` | `trunk=#2a2a40 #5e5e7c` | Farbsatz Nacht für zaun (props/zaun.svg). |
| `prop.kristall.tag` | `crystal=#ffffff #bff0ff #7fe0ff` | Farbsatz Tag für kristall (props/kristall.svg). |
| `prop.kristall.nacht` | `crystal=#ffffff #bff0ff #7fe0ff` | Farbsatz Nacht für kristall (props/kristall.svg). |
| `prop.wellenkringel.tag` | `curl=#e8fbff` | Farbsatz Tag für wellenkringel (props/wellenkringel.svg). |
| `prop.wellenkringel.nacht` | `curl=#ffffff` | Farbsatz Nacht für wellenkringel (props/wellenkringel.svg). |
| `prop.bruecke.tag` | `bridge=#c88a4c #8a5326 #3b2210 #6d3f1b; bridgeMoss=-` | Farbsatz Tag für bruecke (props/bruecke.svg). |
| `prop.bruecke.nacht` | `bridge=#c88a4c #8a5326 #3b2210 #6d3f1b; bridgeMoss=#8aa890` | Farbsatz Nacht für bruecke (props/bruecke.svg). |
| `prop.schneeinsel.tag` | `ice=#8cc0da #eef8fd #a9d2e6 #ffffff; pebble=#8aa6bd` | Farbsatz Tag für schneeinsel (props/schneeinsel.svg). |
| `prop.schneeinsel.nacht` | `ice=#8cc0da #eef8fd #a9d2e6 #ffffff; pebble=#8aa6bd` | Farbsatz Nacht für schneeinsel (props/schneeinsel.svg). |
| `prop.eisscholle.tag` | `ice=#8cc0da #eef8fd #a9d2e6 #ffffff` | Farbsatz Tag für eisscholle (props/eisscholle.svg). |
| `prop.eisscholle.nacht` | `ice=#8cc0da #eef8fd #a9d2e6 #ffffff` | Farbsatz Nacht für eisscholle (props/eisscholle.svg). |
| `prop.eisschiff.tag` | `ice=#8cc0da #eef8fd #a9d2e6 #ffffff; bridge=#c88a4c #8a5326 #3b2210 #6d3f1b` | Farbsatz Tag für eisschiff (props/eisschiff.svg). |
| `prop.eisschiff.nacht` | `ice=#8cc0da #eef8fd #a9d2e6 #ffffff; bridge=#c88a4c #8a5326 #3b2210 #6d3f1b` | Farbsatz Nacht für eisschiff (props/eisschiff.svg). |
| `prop.eisloch.tag` | `ice=#8cc0da #eef8fd #a9d2e6 #ffffff; deep=#1c4a6e` | Farbsatz Tag für eisloch (props/eisloch.svg). |
| `prop.eisloch.nacht` | `ice=#8cc0da #eef8fd #a9d2e6 #ffffff; deep=#1c4a6e` | Farbsatz Nacht für eisloch (props/eisloch.svg). |
| `prop.orca.tag` | `orca=#1f2630 #f5f8fc; ice=#8cc0da #eef8fd #a9d2e6 #ffffff` | Farbsatz Tag für orca (props/orca.svg). |
| `prop.orca.nacht` | `orca=#1f2630 #f5f8fc; ice=#8cc0da #eef8fd #a9d2e6 #ffffff` | Farbsatz Nacht für orca (props/orca.svg). |
