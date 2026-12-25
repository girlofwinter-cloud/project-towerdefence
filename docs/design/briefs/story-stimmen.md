# Brief: Story mit mehreren Stimmen
Stand: 13.12.2026 · Status: Verteilung vom Menschen bestätigt (13.12.), Texte und Zeichnungen offen · Texte seit 25.12. ersetzt durch [story-verstaendlich.md](story-verstaendlich.md)

## Kern
Nicht nur Alva erzählt die Story-Tafeln: Bewohner der Orte, Oger-König und Nekromantin wechseln sich mit ihr ab. · Warum: Immer nur Alva wird mit der Zeit nervig; die Gegner bauen Bedrohung auf.

## Regeln
- Je Tafel spricht genau eine Stimme.
- Oger-König und Nekromantin kommen nur an ausgewählten Orten, nicht auf jeder Karte.
- Alva steht für Freude: Man soll sich freuen, wenn sie kommt, vor allem wenn man etwas geschafft hat.
- Der Ton der Gegner ist anfangs eher nett und wird immer bedrohlicher.
- Kein Kapitän als Sprecher (Mensch 13.12.).

## Verteilung
| Ort | Vor dem Start | Nach dem Sieg |
|---|---|---|
| Wiese | Alva | Karawanenführerin |
| Eiswelt | Oger-König (noch nett) | Alva |
| Vulkan | Glimmer, der Drache | Glimmer |
| Nachtfriedhof | Nekromantin | Alva |
| Erntefest | Alva | Bauer |
| Zwergenmine | Zwergenmeister | Oger-König (nicht mehr nett) |
| Küstenwache | Alva | Nekromantin |
| Pirateninseln | Nekromantin | Alva, danach die Wende durch die Nekromantin |

## Unverändert
Alva führt ein, erklärt neue Gegner und Bosse und erscheint auf der Ergebniskarte (Sieg und Niederlage).

## Tonproben (keine fertigen Texte)
- Oger-König, anfangs: "Schönes Dorf! König kommt zum Essen." Später: "König jetzt nicht mehr nett."
- Nekromantin: "Du störst meine Freunde beim Aufstehen." Zum Ende: "Danke, dass du mir bis hierher gefolgt bist."

## Offene Fragen
- Die Wende durch die Nekromantin ersetzt in `src/world-story.js` den Kapitän, der das Glutsiegel zerschlägt. Vorschlag aus dem Gespräch, beim Freigeben der Texte bestätigen.
- Die Tafeln von Weihnachtsdorf, Manta-Bucht und Grand-Prix bleiben vorerst, wie sie sind (nicht besprochen).
- Porträts: Vorschlag ist, Bewohner anfangs nur mit Name und Symbol zu zeigen; Oger-König und Nekromantin brauchen vermutlich je ein größeres Porträt.
- Was "Alva aus" für die anderen Stimmen bedeutet.

## Nächster Schritt
Orchestrator schreibt die Texte (je Tafel höchstens 3 Sätze, später auch Englisch), Mensch gibt sie frei; danach designer für die Sprecher-Darstellung.

## Texte (Mensch-Freigabe 13.12.)
Ersetzen beim Einbau die Texte in `src/world-story.js`. Die Nekromantin zerbricht das Glutsiegel (damit bestätigt).

| Ort | Wann | Sprecher | Text |
|---|---|---|---|
| Wiese | vorher | Alva | Frühling in Lindenbach, und am Lindentor wartet die erste Karawane des Jahres. Hörst du die Trommeln im Nebelmoor? Kobolde kommen, also halte das Tor, bis die Wagen rollen! |
| Wiese | nachher | Karawanenführerin | Die Wagen rollen, dank dir! Aber die Kerle trugen eine rote Krähe auf schwarzem Tuch, die habe ich noch nie gesehen. Ihre Spur führt hinauf ins Eis. |
| Eiswelt | vorher | Oger-König | Hallo, kleiner Mensch! König hat gehört, hier gibt Fisch. König holt nur bisschen, vielleicht alles. |
| Eiswelt | nachher | Alva | Frostmark ist gerettet, und die Fischer teilen ihren Fang mit dir! Ein gefangener Kobold hat geplaudert: Die Horde zieht zum Glutfels. Dort schläft der alte Drache Glimmer auf seinem Gold. |
| Vulkan | vorher | Glimmer | Mmh … wer trappelt da über meinen Ascheweg? Plünderer, und ich bin doch so müde. Halte sie von meinem Gold fern, ja? |
| Vulkan | nachher | Glimmer | Mmh … mein Gold ist noch da. Aber wo ist der Stein, der darunter lag? Wer das Glutsiegel in den dunklen Wald trägt, weckt, was besser schläft. |
| Nachtfriedhof | vorher | Nekromantin | Ein Gast, wie schön. Meine Freunde stehen gerade erst auf, sei also leise. Oder bleib für immer bei ihnen. |
| Nachtfriedhof | nachher | Alva | Die Sonne geht auf, und die Skelette zerfallen zu Staub. Du hast die ganze Nacht durchgehalten! Die Horde zieht nach Süden, wo gerade Erntefest gefeiert wird. |
| Erntefest | vorher | Alva | Kürbisse, Laternen, Musik: Das Dorf feiert die Ernte. Doch die Horde kommt von zwei Seiten, oben schnell, unten schwer. Rette das Fest! |
| Erntefest | nachher | Bauer | Es wird weitergetanzt, und der größte Kürbis gehört dir! Die anderen sind Richtung Berge gelaufen. Zur Zwergenmine, wenn du mich fragst. |
| Zwergenmine | vorher | Zwergenmeister | Willkommen im Berg, hier gibt es Erz und hartes Brot! Die Halunken wollen unser Sprengpulver. Halt mit uns die Tore! |
| Zwergenmine | nachher | Oger-König | Du hast Könige Leute gehauen. König hat trotzdem Pulverkarren, ätsch. König jetzt nicht mehr nett. |
| Küstenwache | vorher | Alva | Die Burg der Küstenwache ist das letzte Bollwerk vor dem Meer. Die Horde will mit Siegel und Pulver auf ihre Schiffe. Halte die Festung! |
| Küstenwache | nachher | Nekromantin | Du hast deine Mauern behalten, ich behalte das Siegel. Meine Segel fahren zu den Pirateninseln. Komm nur, ich warte. |
| Pirateninseln | vorher | Nekromantin | Danke, dass du mir bis hierher gefolgt bist. So viele Siege, so viel Mut. Es wäre schade, wenn er umsonst war. |
| Pirateninseln | nachher | Alva | Du hast es geschafft, die Horde ist geschlagen! Das Lindenreich ist frei, und ich war noch nie so stolz auf dich. |
| Wende "Der Fluch erwacht" | | Nekromantin | Freut euch ruhig. Das Siegel ist zerbrochen, und Glimmer öffnet die Augen. An jedem Ort, den du befreit hast, beginnt jetzt meine Nacht. |
