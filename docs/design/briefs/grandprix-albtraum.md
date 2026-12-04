# Brief: Grand-Prix-Ring im Albtraum (Neon-Nachtrennen)
Stand: 2026-12-04 · Status: vorschlag · Eintrag: B-276

## Kern
Der Grand-Prix-Ring bekommt einen Albtraum als Neon-Nachtrennen unter Flutlicht. · Stimmung: spektakulär, nicht gruselig · Warum: Der Ring ist die einzige Karte ohne Albtraum (`noNightmare`, Entscheidung 30.11., wird hiermit aufgehoben).

## Spieler-Erlebnis
- Gleiches Spiel wie auf dem Ring, mit den normalen Albtraum-Regeln (NIGHTMARE). Neu ist nur die Nacht-Optik.

## Umfang
- Dazu: `noNightmare` entfällt; Nacht-Optik; neue Nacht-Tribüne; Flutlicht-Lichtinseln; Curbs, Markierungen und Reifenstapel in Nachtfassung; Kiesbetten nachts sichtbar (nicht bebaubar, Korrektur des Menschen 04.12.).
- Nicht dazu: eigener Weg, eigene Karten-Regel, Grusel-Elemente, Tag-Tribüne und Posten, Tribünen-Reaktionen (B-275), vorhandene Ring-Animationen (B-269).
- Bleibt: Ring-Weg, Spielfeld 20x14, freies Raster, Handy quer, keine Vignette.

## Details
- Blickfang: Flutlichtmasten mit Lichtkegeln und eine eigene, beleuchtete Nacht-Tribüne mit Publikum.
- Lichtinseln: Zwischen den Kegeln wird nur der Boden dunkel. Türme, Gegner, Lebensbalken, Reichweiten und Bauvorschau sind überall voll hell. Keine Spielwirkung.
- Albtraum-Zeichen: kaum welche; Albtraum zeigen HUD und Schwierigkeit.
- Maßstab: `docs/design/karten-referenz/` (Niveau Runde 2). Vorhandene Licht- und Glüh-Effekte anderer Karten wiederverwenden, Neues begründen.

## Erfolg
- Albtraum auf dem Ring wählbar; perfektes Spiel bis Welle 20 ohne Lebensverlust möglich; nicht leichter als Normal auf dem Ring; Kanonen-Mix mitgemessen (tests/balance/albtraum.test.js).
- Alle Einheiten auf Desktop (1280x800) und Handy (844x390) auch in dunklen Zonen gut lesbar.
- Kleinste Version: Albtraum auf dem Ring freigeschaltet, einfache Nacht-Färbung plus Flutlicht-Kegel.

## Offene Fragen
- Albtraum-HUD auf dieser Karte (Holz je Kartenstil, B-193).
- Eigene kleine Animationen (z. B. flackernde Lichter)?

## Nächster Schritt
`/design`: Zielbild „Karte-Grand-Prix-Albtraum“ in Claude Design (Reihe Runde 2), höchstens zwei Runden. Balancing parallel. Danach Backlog; Karte nur auf Testserver, Live entscheidet der Mensch.

## Entwürfe (Runde 1, 04.12.)
Fläche „Albtraum-Modus – Design“, Reihe Runde 2: `Karte-GrandPrixRing-Albtraum` (A, Neon-Nachtrennen nach Brief) und `Karte-GrandPrixRing-Albtraum-B` (B, düster und frei, auf Wunsch des Menschen). Beide auf dem echten Weg aus `MAPS.race` (die Tag-Fläche zeigt einen veralteten Weg).
