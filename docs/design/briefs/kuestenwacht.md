# Brief: Küstenwache (Hafenstadt, Angriff übers Meer)
Stand: 2026-12-06 · Status: vorschlag

## Kern
Eine mittelalterliche Hafenstadt wird vom Meer aus angegriffen. Die Gegner fahren sichtbar auf Booten heran, im Wasser trifft sie nur Fernkampf, an der Küste und an Land baut man die übrige Verteidigung. · Stimmung: gemalt, warm, Tag · Warum: Es gibt noch keine Karte, auf der eine Wasserphase eine eigene Entscheidung erzwingt (Wasser ist bisher Beiwerk oder Insel-Trennung).

## Spieler-Erlebnis
- Neue Entscheidung: Im Wasserabschnitt erreicht nur die Kanone (Reichweite 3,4; Mensch 06.12., ersetzt den Scharfschützen) die Boote, Fähigkeiten nicht. Pfeil, Scharfschütze, Blitz und Frost nicht. Scharfschützen müssen früh und gut an der Küste stehen.
- Zwei Anlegestellen: Die Verteidigung muss sich auf zwei Landungen und zwei Stadttore verteilen.

## Umfang
- Dazu: neue Karte „Küstenwache"; Wasser nicht bebaubar; zwei Wasserwege mit je einer Anlegestelle; nach der Landung zwei getrennte Landwege zu zwei Stadttoren; normale Gegner auf gemalten Booten; Wasserphase, in der nur Ziele ab Reichweite 5 (Scharfschütze) treffen. Meteor und Kälteschock treffen keine Boote (Mensch 06.12.).
- Nicht dazu: neue Türme, neue Gegnerarten, Albtraum-Variante (eigener Brief später), Endlos.
- Bleibt: Spielfeld 20x14, freies Raster (keine festen Bauplätze), Handy quer mit ganzer Karte, keine Vignette, Optik "Gemalt und warm".

## Details
- Aufbau: Wasser oben und links, etwa 40 % des Felds. Die Stadt liegt rechts: im Feld (Spalten 16 bis 19, volle Höhe, nicht bebaubar) nur die Vorstadt, die echte Stadt liegt dahinter im Außenrand rechts und wird erst von den Monstern invadiert, wenn sie das Spielfeld verlassen (Mensch 06.12.). Zwei Stege, zwei Landwege, zwei Tore (wie Zwei Fronten, nur mit Wasserphase davor).
- Verteilung: Die Gegner jeder Welle kommen zeitversetzt auf beiden Stegen an, mit Zufall, damit es spannend bleibt und man nicht weiß, was wo kommt (Mensch 06.12.). Muss mit festem Seed testbar und für perfektes Spiel schaffbar bleiben.
- Mechanik (vorläufig, developer klärt): Gegner-Zustand "auf Wasser"; Türme mit Reichweite unter dem Schwellwert (Richtwert 5, Zahl in `config.js`) wählen solche Ziele nicht. Meteor und Kälteschock wirken nicht auf Boote im Wasser (Mensch 06.12.). Schwellwert und Verteilung auf die Stege in `config.js`.
- Schwierigkeit: mittel-schwer, in der Kartenreihenfolge nach den Pirateninseln. Welle 20 ohne Lebensverlust muss mit optimalem Spiel möglich sein. Sims (stärkste Strategie, goldSearch) nur als Leitplanke, der Spieltest des Menschen ist der Maßstab.
- Stadt (Mensch 06.12., wichtig): Die Vorstadt (Streifen im Feld) und die echte Stadt im Außenrand rechts bilden zusammen das Schaufenster; der designer zeichnet die echte Stadt in den Rand, die Tore führen hinaus zu ihr. Man muss viel von der Stadt sehen, sie ist das Schaufenster der Karte und muss schön sein (Häuser, Gassen, Burg, Tore, Marktplatz, Leben wie Rauch, Fahnen, Menschen). Die Stadt bekommt im Layout genug Fläche (nicht nur ein Streifen am Rand), auch auf dem Handy erkennbar, ohne bebaubare Fläche oder Wege zu verdecken. Niveau der Runde-2-Karten-Referenz.
- Optik: Gemalt und warm, Tag. Blaues Meer mit Wellen, gemalte Boote mit Wippen, Hafenmauer, Steinhäuser, Burg mit Fachwerk. Vorhandene Wasser-Effekte von Wiese und Pirateninseln wiederverwenden, Neues begründen. Szene als SVG vom designer. Außenrand für breite Fenster gehört in den Entwurf, vor dem PR bei 1280/1920/2560/844 prüfen.
- Ablauf "Neue Karte": erst grauer Weg vom developer im Raster, dann Freigabe, dann designer, keine Stil-Konzepte vorab.

## Erfolg
- Im Wasserabschnitt trifft nur die Kanone die Boote (mit 20 % mehr Schaden, Mensch 06.12.) (Test belegt das), an Land gelten alle Türme normal.
- Beide Landungen und beide Tore funktionieren, perfektes Spiel bis Welle 20 ist möglich.
- Die Stadt ist deutlich sichtbar und schön (Urteil des Menschen).
- Desktop (1280x800) und Handy (844x390) gut lesbar, bebaubare Küste sofort erkennbar.
- Kleinste Version: grauer Weg mit zwei Wasserwegen, Landung und zwei Toren, Wasserphase mit Schwellwert-Regel.

## Offene Fragen
- Genauer Schwellwert der Reichweite und ob Hindernisse an der Küste nötig sind.

## Nächster Schritt
Freigabe ins Backlog, dann Ablauf "Neue Karte": developer baut den grauen Weg (nur Testserver), dann Freigabe, dann `/design` mit diesem Brief.

## Entwurfs-Vorgaben (grillme 06.12., vor den zwei Entwürfen)
- Zwei Entwürfe, sichtbar verschieden: A Burg-Festung am Meer (hohe Steintürme, Mauer), B Fachwerk-Marktstadt (Gassen, Marktplatz, Hafenkran).
- Leben: ruhig, Rauchfäden, wehende Fahnen, wenige Menschen, Möwen. Keine Alarmstimmung.
- Schmale Fenster (1280, Handy 844): Stadt als Silhouette, die an die Vorstadt anschließt; breite Fenster zeigen das volle Panorama.
- Tore: offene Straßen ohne Stadtmauer-Zwang; die zwei Landwege münden sichtbar in zwei Straßen, Torbögen nur als Markierung (A darf Burgmauer als Kulisse zeigen).
- Stimmung (Mensch, 06.12.): Abendrot wie die Pirateninseln-Seeschlacht statt Tag; Entwurf folgt dieser Vorlage 1:1, nur Variante A (Burg-Festung) wird ausgearbeitet.
