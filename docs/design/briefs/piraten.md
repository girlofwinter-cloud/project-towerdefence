# Brief: Pirateninseln (Schatzkarte)
Stand: 2026-12-05 · Status: vorschlag

## Kern
Eine Piratenkarte im Look einer Schatzkarte. Gebaut wird nur auf 3 bis 4 Inseln, und die Gegner ziehen vom Piratenschiff über Inseln und Brücken zum Schatz-X. · Stimmung: Abenteuer, Karibik, Schatzsuche · Warum: Es gibt noch keine Karte, auf der der Bauplatz die eigentliche Herausforderung ist. Wasser und Brücken gibt es schon (Wiese, Vulkan), dort aber nur als Beiwerk.

## Spieler-Erlebnis
- Neue Entscheidung: Der Platz ist knapp. Welche Insel bekommt welche Türme, und wo nutzt man Hai und Strudel aus?
- Kleine Helfer im Wasser: Der Hai beißt an einer Brücke, der Strudel bremst an einer anderen. Beide verändern die Platzwahl, ersetzen aber keinen Turm.

## Umfang
- Dazu: neue Karte; Bauen nur auf Inseln (Wasser ist nicht bebaubar); Weg über Inseln (Sandpfad) und Brücken; Hai und Strudel als feste, automatische Karten-Effekte; Start am Piratenschiff, Ausgang an der Schatztruhe beim X.
- Nicht dazu: Albtraum-Variante (eigener Brief später); Fähigkeiten, die der Spieler selbst auslöst; neue Türme oder Gegner; Bauen auf Brücken.
- Bleibt: Spielfeld 20x14, freies Raster auf den Inseln (keine festen Bauplätze), Handy quer mit ganzer Karte, keine Vignette.

## Details
- Bauplatz: Die Inseln sind zusammen etwa 35 bis 45 % des Felds, in 3 bis 4 Inseln. Die Kacheln folgen der gemalten Küstenlinie (Optik vor Kachelform).
- Wege: Die Zahl schlägt der designer vor (Richtwert: ein Weg, 3 Inseln, 2 bis 3 Brücken; oder zwei Schiffe, deren Wege sich auf der Schatzinsel treffen).
- Hai: Er liegt im Wasser an einer Brücke und frisst ab und zu (zufällig, Ø 20 s) einen Gegner auf der Brücke komplett, egal welchen (auch Boss, Panzer, Schild). Gold wie bei einem Abschuss, auch im Albtraum (Mensch 05.12.). Die Zahlen stehen in `config.js`.
- Strudel: Er liegt neben einer Brücke und bremst Gegner dort kurz. Er ist klein und würzig, kein Frostturm-Ersatz.
- Damit die Karte durch Hai und Strudel nicht leichter wird, wird sie an anderer Stelle etwas härter (Wellen oder Weglänge).
- Schwierigkeit: mittel-schwer, Platz in der Kartenreihenfolge nach dem Vulkan. Ein perfektes Spiel bis Welle 20 ohne Lebensverlust muss möglich sein (Sims nur als Leitplanke, der Spieltest des Menschen ist der Maßstab).
- Effekte wiederverwenden: Wasser und Brücken von der Wiese bzw. vom Vulkan; neue Effekte (Haiflosse, Strudel) begründen.
- Optik, zwei Zielbild-Varianten:
  - **A (Stil "Gemalt und warm", Comic):** Die Karte soll Spaß machen und verspielt sein, im Comic-Stil (frech, rund, übertriebene Formen, z. B. grinsender Hai, Strudel mit Kringeln), aber im warmen Stil des Spiels (Mensch, 05.12.). Meer, Sand und Palmen gemalt wie die anderen Karten. Dazu Schatzkarten-Details: Kompassrose, rote gestrichelte Spur zum X, Pergament-Ton und Seeungeheuer-Zeichnung im Außenrand.
  - **B (freie Version, Wunsch des Menschen):** Die ganze Karte sieht aus wie eine Pergament-Schatzkarte, auf vergilbtem Papier mit Tinte gezeichnet. Gegner und Türme müssen sich trotzdem klar abheben.
  - Bei beiden: keine Vignette; der Außenrand für breite Fenster gehört in den Entwurf; Niveau der Runde-2-Flächen (Karten-Referenz).

## Erfolg
- Der Mensch erkennt die Karte auf den ersten Blick als Piraten-Schatzkarte, auf 1280x800 und auf 844x390.
- Die Platzwahl auf den Inseln fühlt sich im Spieltest als echte Entscheidung an.
- Hai und Strudel sind sichtbar und spürbar, aber klein.
- Ein perfektes Spiel bis Welle 20 ist möglich; die Karte ist nicht leichter als der Vulkan.
- Kleinste Version: Karte mit Inseln, Brücken und Weg; Hai und Strudel zuerst nur als Optik, die Wirkung kommt als eigener Eintrag danach.

## Offene Fragen
- Optik A oder B (Entscheidung nach den beiden Zielbildern).
- Zahl der Wege und Inseln (Vorschlag des designers).
- Albtraum-Variante (z. B. Sturm-Nacht): eigener Brief.

## Nächster Schritt
Ablauf „Neue Karte“ (`.claude/skills/design/SKILL.md` 7a): Zuerst baut der developer Inseln, Brücken und Weg grau im echten 20x14-Raster (Bauen nur auf Inseln, ~35–45 %; Weg lang genug, dass die Karte nicht leichter als der Vulkan wird), nur Testserver; der Mensch spielt und gibt frei. Danach `/design` auf Raster-Screenshots (1280x800, 844x390), Stil A (Comic) als Grundlage.
Hinweis: Die Stil-Konzepte A/B (https://claude.ai/artifact/JRRgTSYmiD38h5U3i884Tq) entstanden versehentlich vor dem Weg; sie gelten nur als Stimmungsbild, ihr Insel- und Weg-Vorschlag ist unverbindlich.
