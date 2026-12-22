# Brief: Aufbruch in die Alte Welt (Übergang Akt II zu Akt III)
Stand: 22.12.2026 · Status: vorschlag (B-395)

## Kern
Nach der langen Nacht von Akt II findet Alva im Riss des Siegels eine uralte Seekarte und bricht mit dir per Schiff in die Alte Welt auf. · Stimmung: warmer Morgen, Aufbruchslust, Staunen bei der Ankunft · Warum: Nach dem Sieg am Vulkan führt bisher nichts zur neuen Insel.

## Ablauf
| Schritt | Was man sieht | Alva sagt (Entwurf) |
|---|---|---|
| 1. Bild: Seekarte im Riss | Siegel im Vulkan, erstes Morgenlicht, Alva zieht die Karte heraus | Da steckt etwas im Riss! Eine Seekarte, uralt, mit einer Insel, die keiner kennt. Und hör mal: Das Klopfen kommt von dort. |
| 2. Bild: Abschied am Hafen | Schiff im Goldlicht, Freunde am Steg, Glimmer in der Luft, Alva streckt dir die Hand hin | Alle sind gekommen, um uns zu winken. Deine Fahne hängt schon am Mast. Kommst du? Ohne dich fahre ich nicht. |
| 3. Karte der Welten | Knopf "Segel setzen", das Schiff fährt auf einer gepunkteten Route vom Vulkan zur Karawanenrast, der Nebel öffnet sich | – |
| 4. Bild: Ankunft | Blick vom Bug, die Alte Welt ragt riesig aus dem Nebel | Schau nur, wie groß das alles ist! Wer hat hier gewohnt? Komm, da vorn brennen Laternen. |
| 5. Insel Alte Welt | Karawanenrast als nächstes Ziel markiert | – |

## Spieler-Erlebnis
- Der Spieler ist nie im Bild, alles ist aus seinen Augen gesehen. Seine Fahne vom Fest weht am Mast.
- An Bord sind nur Alva und der Spieler. Die Freunde bleiben am Steg, Glimmer fliegt ein Stück mit.
- Kommt einmal nach den Tafeln am Vulkan (Akt II). Wer Akt II schon fertig hat, sieht sie beim nächsten Öffnen der Karte.
- Jederzeit überspringbar, später über einen Knopf auf der Karte der Welten wieder ansehbar.

## Umfang
- Dazu: drei Bilder, ein Schiff für die Karte, Fahrt mit Nebelöffnung, Texte oben.
- Textanpassung: Auf der Karawanenrast wird "Hinter dem Berg" zu "Hinter dem Meer". Dort ist auch noch von Plünderern die Rede, die in Akt III entfallen sind.
- Nicht dazu: neue Karte, neue Mechanik, Hermions Auftritt, Sprachaufnahmen.
- Bleibt: Glimmers Tafel und das Fest am Vulkan gehen der Geschichte voraus.

## Bilder
- Codex mit ImageGen, eine Variante, die drei Bilder sind abgenommen (Mensch 22.12.). In Bild 3 gilt die neu gezeichnete Alva, Fassung A mit kräftigerem rechtem Arm (Mensch 22.12.). Einbau in `src/voyage.js`, Spielbilder in `assets/aufbruch/`. Auftrag und Abgabe: `docs/design/export/aufbruch/`.
- Alva trägt beim Fund das Lindenpfad-Outfit, ab dem Hafen das Olivenhain-Outfit.
- Desktop (16:9) und Handy quer (844x390) aus demselben Bild; unten Platz für die Sprachbox.

## Schiffsroute (Mensch 22.12.)
- Vom Vulkan zur Nordküste, nördlich um die "?"-Insel, an der Westküste der Alten Welt bei der Steinhand an Land, von dort zur Karawanenrast. Immer im Wasser.
- Die ganze Route ist vorab als helle Punktlinie zu sehen, der gefahrene Teil wird golden. Nach der Ankunft geht der Nebel auf, und die Karawanenrast wird markiert.
- Pfad in Koordinaten von `welt2-entdeckt.svg` (x = 360 + px * 17/18, y = 100 + py * 17/18), px/py: `M625 108 C720 40 1010 20 1052 170 S1035 390 1060 478`; Landstücke `M556 176 Q560 140 598 122` und `M1078 484 Q1130 512 1180 494`. Fahrt etwa 6,5 s, bei reduzierter Bewegung gleich das Ende.

## Erfolg
- Nach dem Vulkan landet man ohne Suchen auf der Karawanenrast und versteht, warum man dort ist.
- Kleinste Version: Schiffsfahrt mit Nebel und das Hafenbild.

## Offene Fragen
- Texte freigeben oder ändern.
- Zeigt die Sprachbox über den Bildern Alvas Porträt, obwohl sie schon im Bild ist?

## Nächster Schritt
Auf dem Testserver ansehen (Testseite, Knopf "Aufbruch (Akt 3)"). Live entscheidet der Mensch.
