# Brief: Weihnachtsdorf + Skin-Sätze (Gegner-Skins)
Stand: 2026-12-07 · Status: Brief, noch nichts gebaut

## Kern
Zwei Dinge in einem Auftrag: (1) Karte „Weihnachtsdorf“, ein verschneites Dorf bei Nacht mit warmem Fensterlicht. (2) Ein wiederverwendbarer **Skin-Baukasten**: Gegner behalten ihre Figur und bekommen nur Aufsätze (Mütze, Geweih, Schal). Weihnachten ist der erste **Skin-Satz**; spätere Themen (Ostern, Halloween ...) sind nur neue Daten.
Stimmung: warm, schön, gemütlich. Gegner wollen den Weihnachtsbaum auf dem Marktplatz „klauen“.

## Langfristiges Ziel (Mensch 07.12.)
Karten mit Thema und Gegner-Skins sollen künftig **öfter** entstehen (Ostern, Halloween, Sommer ...). Darum wird der Baukasten so gebaut, dass wir darauf zurückgreifen und Teile **wiederverwenden**: Skin-Aufsätze, Anker, Schalter, Zeitfenster-Logik, Sound-Schalter und Karten-Bausteine (Index). Pflicht daraus: jedes neue Teil wird im selben PR in `docs/design/INDEX.md` (Abschnitt 1c) eingetragen; Folgethemen beginnen mit dem Blick in den Index und dem Satz „aus dem Index oder neu“.

## Spieler-Erlebnis
- Schalter „Skins“ im Menü: Weihnachts-Skins (und Weihnachtssound) auf **allen** Karten ein oder aus.
- Skin-Sätze können **zeitlich begrenzt** freigeschaltet werden (Zeitfenster, z. B. Dezember bis 6. Januar); außerhalb ist der Schalter verborgen.
- Karte Weihnachtsdorf ist dauerhaft spielbar, Skins dort standardmäßig an.

## Umfang
- Dazu: neue Karte (Normal, mittelschwer); Skin-Baukasten (Daten je Satz, Anker je Gegnertyp); Skin-Satz „weihnacht“; Schalter im Menü; Zeitfenster; Sound-Satz.
- Nicht dazu: Albtraum (Mensch 07.12.: braucht keinen); neue Türme, Gegner oder Mechaniken; Änderung von Leben, Tempo, Belohnung (Skins sind balancing-neutral).
- Bleibt: Spielfeld 20x14, freies Raster, Handy quer, keine Vignette, Logik ohne DOM (Skins nur in Render/Config).

## Details
- **Karte:** Pfad zwischen Häusern zum Weihnachtsbaum auf dem Marktplatz. Deko: Lichterketten, beleuchtete Fenster, Tannen mit Kugeln, Laternen mit Kranz, Zuckerstangen-Zaun, Schneemänner, Geschenkestapel. Hindernisse (Geschenke, Schneemänner, Lebkuchenhaus) nur mit Abgleich gegen Normal-Bauvorlage und `config.js`.
- **Licht:** Stimmung von Fenstern und Laternen, kein Flächenlicht über Inhalt; Lichter blinken sparsam; Schneefall leicht; reduced motion stoppt Animationen.
- **Bausteine wiederverwenden:** Eis-Gruppe (`tanne@schnee`, `fels@schnee`, `schneeinsel`, Schneefall, Laterne, Zaun) aus `docs/design/INDEX.md`. Neu zu zeichnen: Häuser, Lichterketten, Geschenke, Schneemann, Weihnachtsbaum; Neues begründen.
- **Skins (Vorschlag, gleiche Figur, nur Aufsatz):** Goblin Zipfelmütze; Flitzer Schal; Panzer-Troll Rentiergeweih mit roter Nase; Schildträger Schild als Lebkuchen; Schamane Mistelzweig; Magier Sternenhut; Oger-König Weihnachtsmann-Mantel und Bart; Skelett und Fledermaus Mütze bzw. Lichterkette. Gegner der anderen Karten ohne Eintrag bleiben unverändert.
- **Baukasten (Technik):** Skin-Satz als Datei mit Daten `{ gegnertyp: [{ svg, anker, skala }] }`; Anker (Kopf, Hals, Rücken, Hand) je Gegnertyp einmal zentral; Einhängen an `enemyFigure` (figures.js), ähnlich wie `nm` im Albtraum; Skin-SVG vom designer als eine Sammlung, developer bindet nur ein.
- **Zeitfenster:** in `config.js`; Datum injizierbar für Tests; der geheime Code (`secret.js`) öffnet Skin-Sätze unabhängig vom Datum.
- **Sound:** Satz mit Glöckchen und ruhiger Musik, folgt dem Skin-Schalter und den vorhandenen Reglern Musik/Effekte. CC0-Aufnahmen und Lizenz-Check macht der Mensch.
- **Schwierigkeit:** mittel; Ein perfektes Spiel bis Welle 20 ohne Lebensverlust muss möglich sein. Der Spieltest des Menschen ist der Maßstab, Sims nur Leitplanke.

- **Varianten (Mensch 07.12.):** Keine Skizzen, nur **fertige Designs**, und **mehr als eine Version** in Claude Design (Standard zwei). Der Mensch wählt eine, nur diese geht weiter. Gilt auch für künftige Themenkarten.

- **Designer-Vorbereitung (Mensch 07.12.):** Der designer ist am teuersten, darum alles vorher: Paket nach `docs/design/designer-paket.md` (B-302b), höchstens eine Korrekturrunde.

## Erfolg
- Karte wirkt auf den ersten Blick warm und weihnachtlich bei 1280/1920/2560/844; Türme, Gegner und Reichweiten bleiben klar lesbar.
- Skins sind auf jeder Karte an- und abschaltbar, ohne Wirkung auf Spielwerte (Test: gleiche Werte mit und ohne Skin).
- Ein neuer Skin-Satz braucht nur eine Datendatei plus SVG, keine Änderung an `render.js`.

## Offene Fragen
- Zeitfenster: Standard „an“ im Zeitraum oder nur anbieten? (Vorschlag: anbieten, beim ersten Mal an.)
- Genaue Skin-Liste und Anker (Vorschlag des designers, Abgleich mit Figuren).
- Sound-Quellen (Mensch).
