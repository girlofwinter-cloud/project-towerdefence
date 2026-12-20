# Brief: Weltebenen (Weltkarte, Insel, Regionen)
Stand: 20.12.2026 · Status: vorschlag

## Kern
Die Welt wird dreistufig statt einer einzigen Karte: Welten-Ebene (gemalte Weltkarte im Meer), Insel mit Regionen, Regionsansicht mit Fokus auf das nächste Ziel. · Stimmung: wie Weltkarte-Kampagne (gemalt, warm, Pergament) · Warum: Akt 1 ist auf dem Desktop mit allen Orten unübersichtlich, Akt 3 spielt nicht mehr auf der Insel, die Welt soll weiter wachsen.

## Richtung
Stimmungsbild: bestehende Weltkarte (`weltkarte-kampagne.md`, Variante 3) · Mut: Standard · Farben: Stil "Gemalt und warm", Akt 3 darf eigene Optik haben (siehe `akt-3.md`) · Versionen: 1 (nach Brief); Bilder und Wege erst im /design.

## Theme/Story
Die Insel ist nur ein Teil der Welt; was dahinter liegt, liegt im Nebel und wird mit Akt 3 entdeckt. Designer darf Meer, Schiffe/Routen, Nebelränder und Landmassen dazudesignen.

## Spieler-Erlebnis
- Immer klar, wo es weitergeht: aktueller Ort hervorgehoben, Knopf "Weiterspielen" (1 Klick zum nächsten Ziel, in jeder Welt).
- Erledigtes tritt zurück (ruhig, kleine Fahne), Specials stören den Hauptweg nicht.
- Entdeckungsgefühl: Landmassen und Regionen tauchen aus dem Nebel auf.

## Umfang
- Dazu:
  1. Welten-Ebene: gemalte Weltkarte mit Landmassen; Fortschritt je Welt; Nebel für Unbekanntes; Specials (Event-Dorf, Grand Prix) als kleine Inseln im Meer statt auf den Regionskarten.
  2. Insel: Akt 1 und Akt 2 sind eine Insel mit Umschalter Tag/Fluch; Insel in Regionen geteilt (Gebirge, Küste, Wald, Mitte), Tipp auf Region öffnet sie.
  3. Regionsansicht: Fokus auf aktuellem Ort, erledigte Orte gedämpft, Sterne lesbar.
  4. Akt 3 als eigene Welt mit eigener Regionsansicht (Inhalt siehe `akt-3.md`).
- Nicht dazu: freies Scrollen/Zoomen (jede Ansicht ganz sichtbar), Änderungen an Spielkarten oder Balancing, Meta-Upgrades.
- Bleibt: Sterne und Medaillen, Kartenblatt mit "Spielen", Code-Schalter und Testseite öffnen alles, Handy quer, keine Vignette, alte Spielstände laden (gewonnene Orte bleiben offen).
- Beschlossen (Mensch 20.12.): Feste **Leiste unten** wie bei Kingdom Rush mit Specials, Aussehen und Erfolgen (plus Zurück/Menü); Event-Dorf und Grand Prix bleiben zusätzlich als kleine Inseln im Meer der Welten-Ebene. Die Karte selbst bleibt reine Fläche.
- Beschlossen (Mensch 20.12.), Fokus durch Farbe statt durch UI: Jeder Ort hat drei Zustände. **Unerreicht:** sepia/entsättigt im Nebel, kleiner Marker. **Nächstes Ziel:** volle Farbe, Glühen/Pulsieren, einziger großer Hinweis (Sprechblase), zugleich Ziel des Weiterspielen-Knopfs. **Geschafft:** ruhig, kleine Fahne mit Sternen. Gilt auf der Welten-Ebene für Landmassen, auf Insel und Region für Orte.
- Beschlossen (Mensch 20.12.): Orte sind kleine Marker/Fähnchen statt gleich lauter Plaketten.
- Beschlossen (Mensch 20.12.): Regionsnamen (Gebirge, Küste, Wald, Meer) als gemalte Schrift direkt im Land, keine Beschriftungskästen; kontrastreicher als im Vorbild (Handy quer lesbar).
- Beschlossen (Mensch 20.12.): Fortschrittsschild am Rand (Sterne x/y) je Welt; auf der Welten-Ebene ein Siegel je Welt.
- Beschlossen (Mensch 20.12.): Pergament-Rahmen als Objekt um die Karte, je Welt anders (z. B. Akt 3 anderes Material).
- Ersetzt: Regel "höchstens 2 Klicks" aus `weltkarte-kampagne.md` durch den Weiterspielen-Knopf (1 Klick), Browsen bis 3 Klicks.

## Details
- Pain (Mensch 20.12., Desktop): zu viele Orte gleichzeitig, kein Fokus auf nächstes Ziel, Akt 1/2 und Bonus-Orte vermischt.
- Umschalter Tag/Fluch folgt standardmäßig dem Fortschritt; Fortschritt beider Akte erscheint auf der Welten-Ebene als ein Siegel.
- Umfang bewusst alles zusammen (Mensch 20.12.): nur Testserver, Mensch entscheidet Live.
- Baut auf B-311 auf (`src/world-view.js`, `src/screens.js`).

## Erfolg
- Alle Ebenen auf einem Bildschirm ohne Scrollen: 1280x800, 1920, 844x390, 667x375.
- Mit allem freigeschaltet erkennt man in unter 3 Sekunden das nächste Ziel.
- Weiterspielen führt in jeder Welt mit 1 Klick zum nächsten ungespielten Ort.
- Alte Spielstände laden; Test.
- Drei Ortszustände (unerreicht, nächstes Ziel, geschafft) sind auf einen Blick unterscheidbar, auch auf dem Handy.
- Untere Leiste ist in allen Ebenen gleich, Specials/Aussehen/Erfolge liegen nicht mehr im Land.
- Kleinste Version: laut Mensch alles zusammen (siehe Details).

## Offene Fragen
- Reisemittel/Animation zwischen Welten (Schiff, Luftschiff) bewusst offen.
- Wie viele Regionen genau und wo Akt-1-Orte hingehören (Designer legt fest).
- Reihenfolge zu `akt-3.md`: Akt 3 braucht Welten-Ebene, nicht umgekehrt.

## Nächster Schritt
Später auf Zuruf: `/design` mit diesem Brief (Zielbild Welten-Ebene, Insel mit Regionen, Regionsansicht; Desktop und Handy), dann Backlog-Freigabe.

## Inspiration (Mensch 20.12.): Kingdom-Rush-Weltkarte
Nur Niveau- und Prinzip-Referenz, kein Nachbau (Marke, eigene Formen). Was daraus übernommen werden kann:
- Orte sind kleine Fähnchen/Marker auf ruhiger Landschaft, keine großen Plaketten; nur der nächste Ort trägt einen großen "Hier geht's los"-Hinweis (Sprechblase, Glühen) → passt zu Fokus + Weiterspielen.
- Regionsnamen als geschwungene Schrift direkt ins Land gemalt (Gebirge, Wald, Meer) → Orientierung ohne Beschriftungskästen; passt zu den Regionen der Insel.
- Gesamtfortschritt als ein Zähler (Sterne x/y) in einem Schild am Rand.
- Kartenfläche bleibt ruhig und tonig, Menü-Knöpfe sitzen in einer Leiste am unteren Rand (Specials, Aussehen, Erfolge dort statt im Land).
- Hinweis zur Lage: Dort liegt alles auf einer Seite; bei uns lösen Welten-Ebene und Regionen, was dort nur Weltgröße begrenzt.
