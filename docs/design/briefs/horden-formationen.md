# Brief: Horden mit Formation und Konter
Stand: 2026-12-22 · Status: vorschlag · baut auf `karten-horden.md` (B-316 bis B-319) auf

## Kern
Gegner kommen in Formationen und kontern je Karte den gewohnten Aufbau. · Stimmung: jede Karte verlangt einen eigenen Plan · Warum: zu einfach und zu gleich; derselbe Aufbau (viele Kanonen, Frost Pflicht auf jeder Karte) gewinnt überall, die Wellen laufen Typ nach Typ.

## Spieler-Erlebnis
- Pro Karte eine andere Turm-Mischung; Kanonen plus Frost reicht nicht mehr überall.
- Wer wie immer spielt, verliert um Welle 10 bis 14. Angepasst ist Welle 20 knapp schaffbar.

## Umfang
- Dazu: Formationen (gemischte Stoßtrupps wie Schilde vorn und Heiler dahinter, dichte Schwärme, Pausen, Nachhut) ab Welle 4.
- Dazu: härtere Konter je Karte, auch neue Resistenzen für vorhandene Gegner (z. B. kältefeste Trupps).
- Dazu: Frost ist nicht mehr auf jeder Karte Pflicht.
- Nicht dazu: neue Gegnerarten, neue Türme, Änderungen an Turmwerten, wechselnde Eingänge, neue Wege, Gegner, die auf den Spieler reagieren.
- Bleibt: Wellen 1 bis 3 klassisch, 20 Wellen, Wege, Bauplätze.

## Details
- Pilot: Eiswelt und Vulkan, nur Testserver, nicht selbst mergen.
- Alle Zahlen in `src/config.js`. Keine Balancing-Tests; Logik bekommt Unit-Tests.

## Annahmen (vom Menschen noch nicht ausdrücklich bestätigt)
- Die Wiese bleibt klassisch ohne Formationen (wie 13.12.).
- Neue Resistenzen sind sichtbar: kleines Zeichen am Gegner und Tipp in der Wellen-Vorschau.

## Erfolg
- Auf beiden Pilotkarten verliert der Kanonen-Frost-Aufbau, ein angepasster gewinnt knapp (Spieltest des Menschen).
- Eiswelt und Vulkan verlangen verschiedene Aufbauten.
- Kleinste Version: die zwei Pilotkarten auf dem Testserver.

## Offene Fragen
- Genaue Formationen, Resistenzen und Zahlen.
- Ob die Sonderwellen-Plätze (`HORDE.slots`) bleiben.

## Nächster Schritt
Freigabe ins Backlog, dann developer.
