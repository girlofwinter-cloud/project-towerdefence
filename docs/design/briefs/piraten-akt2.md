# Brief: Pirateninseln in Akt II "Alva wird geholt"
Stand: 14.12.2026 · Status: vorschlag · Eintrag: B-333 · vom Menschen bestätigt

## Kern
Die Akt-II-Fassung (Albtraum) der Pirateninseln ersetzt die "Eisige Nordsee": Nacht und Geister, als die dramatische Wendung der Story. · Stimmung: düster, bedrohlich · Warum: Die verschneite Karte wirkt freundlich, laut [akt-2-story.md](akt-2-story.md) holt die Nekromantin hier Alva.

## Richtung
Stimmungsbild: Küstenwache Albtraum "Geisterflotte" (`docs/design/export/kuestenwacht-geisterflotte/`) · Tageszeit/Licht: Nacht, kalt; einziger warmer Punkt ist Alvas Licht · Mut: mutig · Weg: Verlauf wie `MAPS.pirates`, Aussehen wie die Küstenwache · Farben: im Geisterflotten-Stil, aber mit eigenem Moment · Versionen: 1

## Theme/Story
Das Geisterschiff der Nekromantin trägt Alvas Licht von den Pirateninseln fort. Gleiche Welt wie die Geisterflotte (die direkt danach kommt), aber nicht verwechselbar. Der designer darf Erzählendes dazuerfinden.

## Spieler-Erlebnis
- Gleicher Weg, weniger Bauplätze auf den Inseln; die Wendung ist beim Kartenstart zu sehen.

## Umfang
- Dazu: neue Szene und Figuren für Akt II; 3 bis 4 neue Hindernisse auf den Inseln, nur Akt II (`nightmareObstacles`).
- Nicht dazu: neuer Weg, Boote oder Wasserregel, neue Mechanik, Änderungen an Akt I.
- Bleibt: Inseln, Brücken, Wegverlauf, Spielfeld 20x14, Wirkung von Hai und Strudel (neues Aussehen als Geisterwesen erlaubt), Handy quer, keine Vignette.

## Details
- Außenrand für breite Fenster gehört in den Entwurf; statische Optik als SVG-Szene, Bewegtes als Figuren.
- **Wiederverwenden, was geht** (Mensch 14.12.): zuerst Teile der Geisterflotte (Index 2c in `docs/design/INDEX.md`), der heutigen Pirateninseln-Szenen (Inseln, Brücken, Schiff, Palmen, Hai, Strudel), `src/props.js` und vorhandene Effekte. Neu gezeichnet wird nur, was es nicht gibt; der designer nennt je Teil "Index-ID oder neu".
- Türme, Gegner, Lebensbalken, Reichweiten und Bauvorschau bleiben gut lesbar.

## Erfolg
- Die Wendung ist auf den ersten Blick spürbar (Geisterschiff mit Alvas Licht).
- Weg und Bauplätze sind bei 1280, 1920, 2560 und 844x390 lesbar.
- Die Karte ist nicht mit der Küstenwache zu verwechseln.
- Schwierigkeit entscheidet der Spieltest des Menschen.
- Kleinste Version: statische Szene auf dem Testserver.

## Offene Fragen
- Lage der 3 bis 4 Hindernisse (Vorschlag des designers).

## Nächster Schritt
`/design` mit diesem Brief.
