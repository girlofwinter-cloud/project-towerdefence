# Grafikauftrag Akt II (für Codex)

Projekt: /Users/yuki/project-towerdefence (Browser-Tower-Defense, Stil "gemalt und warm"). Story zum Verstehen der Figuren: `docs/design/briefs/akt-2-story.md`. Akt II ist düster und dramatisch, bleibt aber familienfreundlich: unheimlich, nicht verstörend.

## Vorlagen (nur lesen, nie ändern oder überschreiben)
In `assets/sprecher/`: `nekromantin-hoeflich.svg`, `nekromantin-bedrohlich.svg`, `karawanenfuehrerin-froh.svg`, `glimmer-schlaefrig.svg`, `oger-gemuetlich.svg`. In `assets/alva/`: die drei Ausdrücke von Alva. Malweise, Kontur und Verläufe von dort übernehmen.

## Auftrag
Halbfiguren für die Sprachbox der Story-Tafeln, in dieser Reihenfolge.

| Datei | Was | Beschreibung |
|---|---|---|
| `nachtkastellanin.svg` | Endboss | Wahre Gestalt der Nekromantin, sofort als dieselbe Frau erkennbar (Gesicht, Haare, Violett, grünes Leuchten). Mächtiger und größer wirkend, in alter, zerschlissener Rüstung einer Burghüterin. Krone mit einem warm leuchtenden Siegelsplitter. Stab mit einem kleinen Käfig aus Licht, darin ein warmer Schein (Alvas Licht, keine gemalte Person). Bedrohlich und zugleich einsam. |
| `alva-laterne.svg` | steht für Alva, solange sie weg ist | Nur die Laterne, keine Person, keine Hand. Warmes, kleines, etwas schwaches Licht, Messing und Glas, Farben passend zu Alva. Wirkt verlassen. |
| `karawanenfuehrerin-ernst.svg` | Verrat, Reue, am Tor | Dieselbe Figur wie `-froh`, ernst und schuldbewusst: Blick gesenkt oder ausweichend, Mund schmal. Haltung darf leicht folgen. |
| `glimmer-verflucht.svg` | Drohung an der Küstenwache | Derselbe Drache wie `-schlaefrig`, hellwach und verflucht: Augen leuchtend grün wie bei der Nekromantin, Maul leicht offen mit Glut, Rauch. Leidend und gefährlich, nicht grausam. |

Nur wenn die vier fertig und gut sind:

| Datei | Beschreibung |
|---|---|
| `oger-traurig.svg` | Oger-König wie `-gemuetlich`, niedergeschlagen, Krone leicht schief |
| `glimmer-wach.svg` | Drache wach, freundlich und erleichtert, warme Augen |

## Auflagen
- Reines SVG aus Code, `viewBox="0 0 660 760"`. Sichtbar sind nur die oberen 88 % (bis y = 669), Wichtiges liegt darüber.
- Keine eingebetteten Pixelbilder, keine Fremd-Assets, keine Skripte, keine externen Verweise, keine Animation.
- Zweitausdrücke deckungsgleich zur Vorlage (gleiche Position und Größe), damit beim Wechsel nichts springt.
- Arme unter Umhang oder Rüstung, Hände ruhig und geschlossen, anatomisch richtig. Keine gespreizten Finger.
- Ausdruck auch ohne Farbe erkennbar (Augen, Brauen, Mund, Haltung).
- Auf Höhe 211 px noch gut lesbar (Handy).
- Gemalte Formen, keine Lineal-Geometrie.

## Abgabe
Nach `farbvorschau/akt2-grafik/abgabe/`: die SVG-Dateien und `uebersicht.png` (neue Figuren neben ihren Vorlagen). Sonst nichts ändern, nichts veröffentlichen, kein Commit. Bericht höchstens 8 Zeilen, ehrlich.

## Später, nicht Teil dieses Auftrags
Spielfigur der Nachtkastellanin auf der Vulkankarte (Bewegung und Kampfphasen): macht Claude (designer), nicht Codex (Mensch 14.12.). Grundlage ist die abgenommene Halbfigur `nachtkastellanin.svg`.
