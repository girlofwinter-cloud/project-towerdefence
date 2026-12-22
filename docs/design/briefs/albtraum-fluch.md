# Brief: Albtraum mit Fluch je Karte
Stand: 22.12.2026 · Status: Wiese live, übrige Flüche im Test · Backlog: B-394

## Kern
Eine schon gewonnene Karte noch einmal spielen, mit stärkeren Gegnern und einem Fluch, also einer Regel, die eine neue Strategie verlangt. · Stimmung: bekannte Karte, plötzlich bedrohlich · Warum: Sterne motivieren nicht (fast jeder Sieg gelingt ohne Lebensverlust), Akt II spricht noch vom "Albtraum", obwohl er seit 22.12. so schwer ist wie Akt I.

## Spieler-Erlebnis
- Akt I und II: Geschichte und nächste Karte ziehen, Gewinnen reicht.
- Albtraum: freiwillige Kür. Der Fluch ändert, wo und womit man baut; nur mehr Gegner-Leben wäre Wiederholung.

## Umfang
- Dazu: Haken statt Sternen, Albtraum-Knopf, Fluch, Medaille und Goldmedaille.
- Nicht dazu: goldene Türme und andere neue Belohnungen (später), Weihnachtsdorf, Akt III.
- Bleibt: Story und Optik von Akt I und II, Spielfeld 20x14, freies Raster.

## Details
- **Akt I und II:** Ein Sieg gibt einen Haken am Ort. Sterne sowie Bronze, Silber und Gold entfallen, auch in Texten und Zählern.
- **Freischalten:** Der Knopf "Albtraum" erscheint auf der Ortstafel nach dem ersten Sieg auf der Karte, auch schon in Akt I. Die Tafel nennt den Fluch vor dem Start.
- **Aussehen:** wie der Akt, aus dem gestartet wird (Tag oder Nacht), dazu der sichtbare Fluch. So verrät Akt I die Nachtkarten nicht.
- **Medaillen (Mensch 22.12. nach dem ersten Test, die Stufen motivieren):** Bronze = Albtraum gewonnen, Silber = ohne Lebensverlust, Gold = zusätzlich ohne Fähigkeiten. Eine gemeinsame Wertung je Karte, egal aus welchem Akt.
- **Namen:** "Fluch" bewusst passend zur Nekromantin; "Medaille" statt "Siegel" (Verwechslung mit dem Glutsiegel der Story).
- **Testkarte:** Wiese mit Nebel, Türme haben weniger Reichweite. Nebel-Optik wiederverwenden (Index 2c `nebel-band`, `nebel-band-duenn`).
- **Startwerte (ungemessen, Maßstab ist der Spieltest des Menschen):** Reichweite 20 % kleiner, Gegner 20 % mehr Leben, 10 Leben. Alle Zahlen in `src/config.js`.
- **Alte Spielstände:** Siege bleiben, altes Gold wird zur Goldmedaille, schon freigeschaltete Optik (Nacht-Look, goldene Türme) bleibt.
- **Code-Hinweis:** Akt II heißt intern weiter `nightmare`; der neue Albtraum braucht einen eigenen, davon getrennten Schalter.

## Erfolg
- Nirgends steht bei Akt II noch "Albtraum" als Bedingung; beide Akte zeigen denselben Haken.
- Alte Spielstände laden ohne Verlust von Siegen und Gold (Test).
- Der Mensch baut auf der Wiese im Albtraum anders als sonst und will es noch einmal versuchen.
- Kleinste Version: Wiese mit Nebel auf dem Testserver.

## Flüche (Mensch 22.12., gebaut auf `agent/albtraum-flueche`, Spieltest offen)
Wenige Flüche, die sich wiederholen. Gewünscht waren 3-4, gewählt wurden alle vier neuen; mit Nebel sind es fünf, jeder auf zwei Karten. Jeder hat 10 Leben. Zahlen ungemessen, sie stehen in `CURSES` (`src/config.js`).

| Fluch | Regel | Strategie | Karten | Gegner-Leben |
|---|---|---|---|---|
| Nebel | Reichweite -20 % | Platz am Weg | Wiese, Küstenwache | +20 % |
| Wiedergänger | Gegner (keine Bosse) stehen einmal mit 25 % Leben wieder auf, Gold erst dann | zweite Linie | Nachtfriedhof, Pirateninseln | +0 % |
| Frost | alle 8 s friert ein Turm 4 s ein, reihum | Reserve | Eiswelt, Zwergenmine | +20 % |
| Gluthitze | Türme mit Nachbarturm (8 Felder) schießen langsamer | verteilen | Vulkan, Manta Bay | +20 % |
| Wenige Hände | höchstens 14 Türme | aufrüsten | Zangenangriff, Grand-Prix-Ring | +10 % |

- Wiedergänger war mit 40 % vorgeschlagen; auf 25 % gesenkt, weil er dem Menschen sehr schwer vorkam.
- Im Spiel nennt ein grünes Schild den Fluch. Das Ziel "Gold: alle Leben ..." steht im Albtraum nicht mehr im Spielbild (Mensch 22.12.: der Fluch ist das Schwierige); verpasste Medaillen werden weiter gemeldet.

## Offene Fragen
- Belohnung für Goldmedaillen und Zukunft der goldenen Türme. Bis dahin gibt es keinen neuen Weg, Nacht-Look und goldene Türme freizuschalten.
- Erklärt Alva den Fluch in Akt I, bevor er in der Geschichte erwacht?

## Nächster Schritt
Freigabe ins Backlog in zwei Schritten: 1. Haken statt Sterne und Abzeichen, 2. Wiese mit Nebel (nur Testserver, Mensch entscheidet). Die übrigen Karten nur, wenn der Test Spaß macht.
