# Brief: Verzweigte Upgrades auf Stufe 3
Stand: 19.12.2026 · Status: freigegeben (B-362 im Backlog, Nachtlauf-Ausnahme)

## Kern
Beim Aufrüsten auf Stufe 3 wählt der Spieler zwischen zwei Pfaden, die Wahl ist endgültig. Pfad A ist die heutige feste Stufe-3-Fähigkeit (`master`), Pfad B ist neu. Gegensatz: Einzelziel gegen Fläche (Scharfschütze: Fokus gegen Linie).
Stimmung: Taktik und Entscheidung, nicht mehr Schwierigkeit · Warum: B-175/B-176/B-257/B-258 haben feste Fähigkeiten gebracht, B-039 war damals ausdrücklich als spätere Erweiterung zurückgestellt; es fehlt die echte Wahl pro Turm.

## Spieler-Erlebnis
- Beim Aufrüsten auf Stufe 3 erscheinen zwei Knöpfe im Turm-Menü (Kurzname, Symbol, eine Zeile Wirkung). Der Spieler wählt nach Karte und Wellen.
- Wer umdenken will, verkauft den Turm.

## Pfade (Entwurf, Namen und Werte nicht final)
| Turm | Pfad A (heute) | Pfad B (neu) |
|---|---|---|
| Pfeil | Königsjäger: bis zu 3 Ziele, Fangnetz | Giftmeister: Einzelziel, bis 5 Giftdosen, mehr Gift-Schaden, kein Mehrfachschuss |
| Kanone | Mörserfestung: brennender Boden | Belagerungskanone: Einzelziel, mehr Schaden pro Treffer, stärkerer Rückstoß, kleinerer Splash |
| Frost | Eiszitadelle: Eisfläche | Gletscherherz: Einzelziel, friert öfter und länger ein (Boss bleibt immun) |
| Scharfschütze | Falkenauge: Markieren | Durchschlag: Schuss durchbohrt bis zu 3 Gegner in einer Linie |
| Blitz | Sturmspule: Gewitter, Überladung | Kettenblitz: Kette springt weiter und auf mehr Ziele, kein Gewitter |

## Umfang
- Dazu: alle fünf Türme; Wahl als zwei Knöpfe im Turm-Menü (Desktop und Handy quer); gewählter Pfad am Turm sichtbar (Farbe, Aufsatz oder Aufstiegs-Effekt); gleiche Kosten für beide Pfade (wie heute Stufe 3); gilt in allen Modi gleich, auch Albtraum.
- Nicht dazu: Umentscheiden gegen Gold, Wahl auf Stufe 2, unterschiedliche Kosten je Pfad, neue Turmtypen.
- Bleibt: `MAX_LEVEL` 3, "Stufe 3 nicht übermächtig", Handy quer ohne Scrollen und Zoom, Spielfeld 20x14.

## Details
- Balancing-Ziel: beide Pfade etwa so stark wie die heutige Stufe 3, nur anders. Werte legt der Spieltest des Menschen fest (keine Balancing-Tests).
- Logik: neues `branches` je Turmtyp in `src/config.js`, Auswahl und Wirkung in `src/game.js`; Pfad A nutzt den bestehenden `master`-Block.
- Verkaufswert berücksichtigt die Kosten wie bisher.

## Erfolg
- Jede der zehn Fähigkeiten ist in Node getestet (Pfadwahl ändert Werte, ist endgültig, Verkaufswert stimmt); alte Spielstände laden.
- Turm-Info und Pfad-Merkmal am Turm sind auf Desktop und Handy lesbar.
- Kleinste Version: Grundgerüst (Logik, Auswahl-UI) mit einem Turm, danach die vier anderen.

## Offene Fragen
- Genaue Werte und Namen von Pfad B.
- Behandlung laufender oder gespeicherter Türme ohne Pfad.
- Optik des Pfad-Merkmals.

## Nächster Schritt
`/design` für Auswahl-Knöpfe und Pfad-Merkmal am Turm; danach in Teilen bauen, nur Testserver, Merge nach dem Spieltest des Menschen.
