# Brief: Story mit mehreren Stimmen
Stand: 13.12.2026 · Status: Verteilung vom Menschen bestätigt (13.12.), Texte und Zeichnungen offen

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
| Wiese | vorher | Alva | Das ist Lindenbach, unser Zuhause, und heute kommt die erste Karawane des Jahres. Aber aus dem Nebelmoor marschieren Kobolde an. Halte das Tor, damit ihnen nichts passiert! |
| Wiese | nachher | Karawanenführerin | Danke, meine Wagen sind sicher! Die Kobolde trugen Fahnen mit roten Krähen, die Horde hat also einen Anführer. Ihre Spur führt hinauf ins Eis. |
| Eiswelt | vorher | Oger-König | Hallo, kleines Tor! König hat Hunger und will den Fisch von den Fischern. König holt nur bisschen, vielleicht alles. |
| Eiswelt | nachher | Alva | Die Fischer sind gerettet! Ein Kobold verrät: Die Nekromantin führt die Horde. Sie will am Vulkan das Glutsiegel stehlen, das die Toten schlafen lässt. |
| Vulkan | vorher | Glimmer | Mmh … ich bin Glimmer, und ich bin sehr müde. Unter meinem Gold liegt das Glutsiegel. Halte die Plünderer davon fern, ja? |
| Vulkan | nachher | Glimmer | Mmh … während ihr gekämpft habt, hat jemand das Glutsiegel gestohlen! Sprengt man es, wachen die Toten auf. Die Diebe sind in den dunklen Wald gelaufen. |
| Nachtfriedhof | vorher | Nekromantin | Ein Gast, wie schön. Ich habe jetzt das Glutsiegel, und meine toten Freunde üben schon das Aufstehen. Bleib doch für immer bei ihnen. |
| Nachtfriedhof | nachher | Alva | Geschafft, aber die Nekromantin ist mit dem Siegel entkommen! Sie zieht mit der Horde nach Süden. Dort feiert gerade ein Dorf Erntefest. |
| Erntefest | vorher | Alva | Das Dorf feiert die Ernte, und die Horde will sich hier Vorräte holen. Sie kommt von zwei Seiten, oben schnell, unten schwer. Rette das Fest! |
| Erntefest | nachher | Bauer | Das Fest geht weiter, danke! Ich habe die Kerle belauscht: Sie wollen zur Zwergenmine und Sprengpulver stehlen. |
| Zwergenmine | vorher | Zwergenmeister | Willkommen im Berg! Die Horde will unser Sprengpulver, denn damit kann man sogar ein Glutsiegel sprengen. Halt mit uns die Tore! |
| Zwergenmine | nachher | Oger-König | Du hast Könige Leute gehauen. König hat trotzdem Pulverkarren geklaut, ätsch. König bringt Pulver zur bösen Frau am Meer! |
| Küstenwache | vorher | Alva | Die Horde will mit Siegel und Pulver auf ihre Schiffe. Die Burg der Küstenwache versperrt ihr den Weg zum Meer. Halte die Festung! |
| Küstenwache | nachher | Nekromantin | Deine Mauern stehen noch, wie nett. Aber mein Schiff ist längst vorbei, mit Siegel und Pulver. Komm zu den Pirateninseln, ich warte. |
| Pirateninseln | vorher | Nekromantin | Danke, dass du mir bis hierher gefolgt bist. Ich brauche nur noch ein wenig Zeit, um das Siegel zu sprengen. Meine Horde wird dich beschäftigen. |
| Pirateninseln | nachher | Alva | Du hast ihre Wachen besiegt, ich bin so stolz auf dich! Jetzt schnell zum Siegel. Warte … was war das für ein Knall? |
| Wende "Der Fluch erwacht" | | Nekromantin | Zu spät, das Glutsiegel ist zerbrochen. Glimmer gehört jetzt mir, und die Toten wachen auf. An jedem Ort, den du befreit hast, beginnt meine Nacht. |
