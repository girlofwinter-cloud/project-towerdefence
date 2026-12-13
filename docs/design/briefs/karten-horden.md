# Brief: Eigene Horde je Karte
Stand: 2026-12-13 · Status: vorschlag

## Kern
Jede Karte bekommt einen deutlichen Gegner-Schwerpunkt und eigene Höhepunkte. · Stimmung: jede Welt greift anders an · Warum: derselbe Turm-Aufbau gewinnt überall, der Ablauf ist auswendig bekannt, lange Wellen ähneln sich.

## Spieler-Erlebnis
- Je Karte eine andere Turm-Mischung nötig; der gewohnte Aufbau verliert dort Leben.
- Angekündigte Sonderwellen, auf die man sich vorbereitet.

## Umfang
- Dazu: je Karte eigener Schwerpunkt, 3 bis 4 feste Sonderwellen (in der Wellen-Vorschau angekündigt), weniger Goblin-Füllwellen.
- Dazu: Oger-König und Nekromantin bleiben, Reihenfolge, Anzahl und Begleittrupp passen zur Karte.
- Dazu: Albtraum hat denselben Charakter, mit den heutigen Albtraum-Aufschlägen.
- Nicht dazu: neue Gegner, neue Zeichnungen, eigene Kartenbosse, zufällige Wellen, Endlos.
- Bleibt: 20 Wellen, Wege, Bauplätze, Türme.

## Details
- Pilotkarten zuerst: Eiswelt und Vulkan. Die übrigen Karten bleiben bis nach dem Spieltest unverändert.
- Erster Vorschlag, ungetestet:
  - Eiswelt "Panzerkolonne": viele Schildträger, Trolle, Panzerkäfer. Gefragt: Blitz (bricht Schutz), Scharfschütze. Schwach: Pfeil und Kanone allein. Achtung: die Eiswelt schließt Panzerkäfer heute aus (`newEnemyScale.beetle: 0`).
  - Vulkan "Glutsturm": viele Glutlinge und Flitzer. Gefragt: Flächen- und Kettenschaden, Lava. Schwach: Frost (Glutlinge sind immun).
- Vorhanden und nutzbar: Wellen-Themen aus dem Endlos-Modus (`ENDLESS.themes`, `applyTheme`), `newEnemyScale` je Karte.
- Alle Zahlen in `src/config.js`. Keine Balancing-Tests; Logik bekommt Unit-Tests.

## Erfolg
- Der gewohnte Aufbau verliert auf den Pilotkarten Leben; mit angepasstem Aufbau ist Welle 20 schaffbar.
- Eiswelt und Vulkan spielen sich klar verschieden (Spieltest des Menschen).
- Kleinste Version: die zwei Pilotkarten auf dem Testserver.

## Offene Fragen
- Genaue Wellenlisten und Zahlen.
- Darstellung der Sonderwellen-Ankündigung.
- Profile der übrigen Karten.

## Nächster Schritt
Freigabe ins Backlog, dann developer. Spieltest auf dem Testserver, nicht selbst mergen und nicht live ohne Freigabe.
