# Geschmack und Entscheidungsrahmen (Entwurf, vom Menschen zu korrigieren)

Zweck: Damit der designer und der Orchestrator eine Karte (z. B. Albtraum der Küstenwache) entwerfen können, ohne vorher zu fragen. Abgeleitet aus bisherigen Entscheidungen des Menschen (Memory, Briefs, Ledger), nicht erfunden. **Stand 06.12.2026, Status: Entwurf, offene Fragen unten.**
Nicht doppelt: Maße, Wege, Rand und Boden stehen in `docs/design/karten-referenz/STILREGELN.md`, Farben und Formen in `docs/STIL.md` und `docs/design/system/`. Diese Datei sagt nur, **wie entschieden wird**.

## 1. Maßstab (so soll es aussehen)
- Gemalt und warm: flache Farben, ein Licht- und ein Schattenton, dicke dunkle Kontur (`ink`), weiche Bodenschatten. Nie Lineal-Formen (Rechtecke, "nur Grundformen"), sondern Kurven, leicht schiefe Kanten.
- Bestes Beispiel: **Grand-Prix-Albtraum** ("wirklich toll", PR #216); dazu Wiese, Wiese-Albtraum, Nachtfriedhof B (Bilder in `karten-referenz/`).
- **Eine Identität je Karte in einem Satz**, die sich in Boden, Belag des Wegs, Rand-Thema, Deko und Bewegung wiederholt, bei gleicher Machart wie alle anderen Karten.
- Mutig statt langweilig ("lieber zu viel als langweilig"), aber nur innerhalb von Lesbarkeit und Spiel-Logik.

## 2. Harte Regeln (nie brechen)
- Feld 20x14 bleibt. Hindernisse und große Elemente (Gebäude, Bäume, Berge) im Feld sind erlaubt (Mensch 11.12.2026), Richtwert mindestens ca. 150 Bauplätze; Welle 20 ohne Lebensverlust muss möglich bleiben. Neue `obstacles` im Bericht ausweisen.
- Kein Abdunkeln am Rand, keine Vignette; Flüsse und Wege laufen aus dem Bild; Übergang mit Bäumen/Deko.
- Türme, Gegner, Lebensbalken, Reichweiten, Bauvorschau bleiben immer hell und lesbar (auch im Albtraum, auch zwischen Effekten).
- Kein Flächenlicht über Bedien-Inhalt; Stimmung nur aus sichtbaren Lichtquellen (Lampe, Kerze, Laterne, Glut). Partikel groß genug, sonst sieht man sie nicht.
- Bauten und Deko als gemalte SVG-Form in der Bauvorlage, nie als Maßtabelle.
- Außenrand gehört in den Entwurf des designers (2560x1440 mitentwerfen), nicht dem developer überlassen; sparsam, ruhig, keine Häufung.
- Stimmigkeit vor Wunsch-Wortlaut: Material, Kontur und Licht müssen zur schon vorhandenen Szene passen (Beispiel: Backstein gegen helle Sandstein-Burg war falsch).
- Tageszeit/Stimmung aus dem Brief wörtlich übernehmen (Küstenwache: Abendrot, nicht "Tag").
- Skizzen nie live; ins Spiel nur fertige Designs. Neue Karten nie grob skizzieren (Nachtfriedhof gefiel nicht), Der designer liefert keine Skizzen, nur fertige Designs (Mensch 07.12.). Wie viele Versionen: §6. **Entwürfe für den Menschen immer als Design-Artefakt (Claude Design) mit Referenz auf das bestehende Design der Karte**, nicht nur als Dateien im Repo; Bauvorlage und Export bleiben die Quelle der Wahrheit.

## 3. Wiederverwenden vor Neuzeichnen
Reihenfolge: `docs/design/INDEX.md` → Props (`src/props.js`) → Export der Vorgängerkarte → vorhandene Effekte (`drawNightmareMotion`/`NM_MOTION`, fx-system-Partikel, Rauch/Glut vom Vulkan, Wasser/Brücken der Pirateninseln) → erst dann neu. Neues begründen. Albtraum = **Delta auf derselben Szene und denselben SVG-Exportdateien** (Palette, Licht, Deko hinzu/weg/getauscht, Bewegung), keine zweite Szene.

## 4. Albtraum-Leitlinien (Mensch 06.12.)
- Albtraum ist **nur die schwierigere Spielversion**, kein Grusel-Zwang. Er kann düster sein, muss aber nicht; auch eine spannende Variante der normalen Welt ist richtig. Name ggf. später ändern, jetzt bleibt er.
- Der Look darf sich vom Normal-Look **stark entfernen** (anderes Thema, andere Tageszeit, anderes Wetter).
- **Schwerer darf auch durch zusätzliche Hindernisse im Feld** kommen (Wracks, Felsen); Wirkung messen. Spiel-Logik-Änderung daran (`obstacles`) im Bericht ausweisen.
- Neue Albtraum-Karten zeigen **mehrere Richtungen**: Textkarten (5 bis 6) plus Farbvorschau per Skript für die aussichtsreichsten 3 (`tools/farbvorschau.mjs`) engen ein; danach liefert der designer fertige Versionen nach §6 (keine Skizzen).
- **Themenkarten (neu, Mensch 07.12., zuerst Weihnachtsdorf):** Textkarten und Farbvorschau engen die Richtung vorher ein (billig, Orchestrator, mit dem Paket `docs/design/designer-paket.md`); dann liefert der designer fertige Versionen nach §6 (keine Skizzen) in Claude Design. Der Mensch wählt, nur die gewählte geht weiter, die andere bleibt Entwurf im Archiv.
- Ideen für Küstenwache-Albtraum: Sturm und Nacht (neu, Wunsch), Nebel, Geisterflotte, Stadt im Brand mit Feuerruinen. Brennender Hafen allein gab es schon.
- Gleiches Spiel, andere Bedrohung: keine neue Mechanik, keine Änderung am Weg (Albtraum-Zahlen kommen aus `NIGHTMARE`).
- Schrift im Bild (Schilder, Schiffsnamen) ist erlaubt, wenn sie passt; keine Marken oder Namen realer Firmen.
- Eigene Musik je Albtraum ist gewünscht (Download und Lizenz macht der Mensch).

## 5. Spielwert (Leitplanken, nicht Aufgabe des Designers)
- Zielbild "recht schwer, aber gut"; Albtraum deutlich schwerer als Normal; Welle 20 ohne Lebensverlust bleibt mit optimalem Spiel möglich.
- Balancing führt der Mensch (Spieltest auf dem Testserver); Sims nur Leitplanke, knapp halten. Hindernisse: erlaubt (§2), Wirkung messen.

## 6. Entscheidungsrahmen
**Darf der designer/Orchestrator allein:** Palette, Licht, Deko, Effekte, Bewegung, Rand, Konzepte vorschlagen (Textkarten und Farbvorschau, mit Empfehlung), Bauvorlage, Index-Vorschläge. Die Richtung wählt der Mensch (§8).
**Entscheidet der Mensch:** neue Mechanik oder Änderung an Weg/Spiel-Logik/Balancing-Zahlen, Live-Schaltung (neue Modi/große Features nur Testserver), Musik und Lizenz, Änderungen an `.claude/`, ein ganz neuer Stil, den es in den Referenzen nicht gibt.
**Token-Budget (Mensch 06.12., Richtwert 13.12.):** Animationen gehören zur Abnahme. Für Kartenentwürfe nennt der Orchestrator vor dem Start den Richtwert aus dem [Designer-Paket](designer-paket.md#tokenvorgabe-für-kartenentwürfe), prüft den Arbeitsstand und meldet absehbaren Mehraufwand vor einer größeren Überarbeitung. Die Messwerte stammen aus den Codex-Sitzungsprotokollen.
**Versionen und Runden (einzige Quelle, alle anderen Dateien verweisen hierher):** Richtung vor dem ersten Strich klären (`/grillme`, Abschnitt "Richtung"). Standard ist **eine** fertige Variante, nie Skizzen: **Variante 1** hält die Eckdaten aus Brief bzw. `/grillme` ein (Thema, Weg, Tageszeit, Albtraum-Delta) und ist darin schon **mutig und kreativ** (Mensch 11.12.2026: die freie Variante war oft die bessere), keine brave Umsetzung; Hindernisse und große Elemente im Feld ausdrücklich erlaubt. Vor jedem designer-Auftrag fragt der Orchestrator den Menschen (Mensch 11.12.2026): "Willst du zusätzlich Variante 2?" **Variante 2** kommt nur auf Ja, von einem **zweiten, eigenen designer-Aufruf**, komplett frei, kreativ und mutig (darf Brief-Richtung, Stimmung, Palette und Aufbau bewusst verlassen; fest bleiben nur Weg/Raster, Spiel-Logik und Lesbarkeit). Der zweite designer bekommt Brief und Grundlagen, aber nicht Variante 1. Weitere Varianten nur auf Wunsch. Höchstens 2 Runden; vor einer dritten stellt der Orchestrator fest, was im Brief gefehlt hat, und fragt den Menschen gezielt danach, statt "komplett neu" weiterzugeben; jedes Rendering bei 1280/1920/844 selbst ansehen, plus Zoom auf Tore, Ecken, Anschlüsse; Fehler vor der Abgabe beheben, nie als "offen" melden.

## 7. Maßstab-Karten (Mensch 06.12.)
Am besten gefallen: **Pirateninseln** (kreativ umgesetzt), **Küstenwache**, **Nachtfriedhof** (neue Mechanik: Gegner kommen aus dem Boden), dazu Grand-Prix-Albtraum. Kreative, eigenständige Ideen pro Karte sind erwünscht; neue Mechanik-Ideen als Vorschlag melden (entscheidet der Mensch).

## 8. Wahl der Variante (Mensch 06.12.)
Im Normalfall wählt der **Mensch** die beste Richtung; der Orchestrator gibt nur eine begründete Empfehlung. Nur auf ausdrückliche Anweisung "komplette Entwicklung übernehmen" wählt der Orchestrator selbst und arbeitet bis zum Testserver durch.

## 9. Für alle neuen Karten (Lehren Weihnachtsdorf, Mensch 08.12.)
- **Natürliche Pfade** haben ausgetretene Beläge, weiche und leicht wellige Ränder und eine wechselnde Breite. Unregelmäßige Bodenflecken, Kies und Fußspuren geben Struktur. Gerade Linien auf der Oberfläche, ob durchgezogen oder gestrichelt, entfallen. Vorbild ist `karten-referenz/wiese.jpg`.
- **Festland reicht über die Spielfläche hinaus.** Gelände und Wege setzen sich über den Rand fort. Eine umlaufende Inselkulisse gehört zu Karten mit ausdrücklichem Inselthema.
- **Nacht heißt Nacht:** dunkler Grund, warme Lichtinseln aus sichtbaren Quellen; Türme und Gegner bleiben lesbar. Vorbild Stimmung: Albtraum B Geisterflotte.
- **Themenkarten mit Mut:** große Elemente auch im Feld erlaubt (lockert Abschnitt 2), Richtwert mindestens ca. 150 Bauplätze; verdeckte Kacheln werden Hindernisse (Mensch entscheidet, Welle 20 perfekt bleibt möglich).
- **Zwei Versionen = zwei verschiedene Welten**, nicht dasselbe Feld mit anderem Rand; nur wenn die Richtung offen ist.
- **Wegvorschläge immer als Bild** vorlegen; Wegformen, die an Symbole erinnern (Kreuz mit Haken), vermeiden.

## 10. Qualitäts-Rezept (Zangenangriff-Erntefest, Mensch 11.12.: "genau so wie ich es mir vorgestellt habe")
Maßstab-Bilder: `karten-referenz/zangenangriff-a.png` (zurückhaltend) und `zangenangriff-b.png` (mutig). Was es gebracht hat, bei jeder neuen Karte wiederholen:
- **Theme/Story ist Pflicht im Brief:** eine Welt mit Geschichte (Fest mitten im Angriff), nicht nur Weg mit Anfang und Ende; der designer darf Erzählendes dazudesignen und listet es mit Namen.
- **Mut auf demselben festen Weg** (Anzahl und Art der Varianten: §6): Variante 1 darf frei im Feld werden (neue Hindernis-Kacheln, Mensch entscheidet die Logik nach dem Spieltest); Variante 2 nur auf Nachfrage.
- **Auftrag vollständig:** Brief, Weg als Kachelbild (`node tools/raster-weg.mjs <ziel.png> 60 <kartenId>`), Palette, Wiederverwendungsliste, Maßstab-Karten nach Namen (Küstenwache, Weihnachtsdorf), Abnahme bei 1280/1920/2560/844, eine Runde.
- **Bei Variante 2: zwei designer parallel** (je eine Variante) in einem gemeinsamen Claude-Design-Artefakt: Artefakt vorher vom Orchestrator anlegen, jeder fasst nur seine Dateien an, `canvas.json` vor jeder Änderung neu lesen.
- **Bekannte Schwächen vorab nennen lassen** (hier: HUD verdeckt bei 1280 Randteile, Spuren sehen nach Händen aus); der Orchestrator sieht die Szene selbst an.

## 11. Aktuelle Bildreferenzen für Karten und Weltkarte (20.12.2026)

Für neue Entwürfe geben die jüngeren Szenen den visuellen Maßstab vor. Die älteren Referenzen in §1 und §7 dokumentieren frühere Entscheidungen.

| Aufgabe | Bildquelle | Was sich übertragen lässt |
|---|---|---|
| Bewohntes Land | [Zangenangriff Erntefest B](karten-referenz/zangenangriff-b.png), [Eishafen Frostmark](export/eiswelt/eiswelt-scene.svg) | Bühne, Marktstände und Felder erzählen vom Fest. Beim Eishafen bilden Häuser, Anleger und Eisfelsen eine andere, ebenso erkennbare Ortschaft. Gebäude und Bäume stehen in Gruppen. Zwischen ihnen bleiben ruhige Bauflächen. |
| Starke Landschaft | [Glutfels](export/vulkan/vulkan-scene.svg) | Ein klarer Schwerpunkt: Drachenmaul und Hort am Berg. Lava und Glut lenken den Blick, gedeckte Brauntöne halten den Baugrund ruhig. |
| Nacht und Bewegung | [Manta Bay Albtraum](export/manta-albtraum/ansicht-1280x800.png), [Küstenwache Geisterflotte](export/kuestenwacht-geisterflotte/kuestenwacht-geisterflotte-scene.svg) | Manta Bay bezieht Farbe und Bewegung aus Tribünen, Scheinwerfern und Streckenrand. Die Geisterflotte setzt auf dunkles Küstengrün, warme Fenster und einzelne fahle Lichter. Tageszeit und Lichtquellen dürfen den Charakter stark verändern. |
| Inselansicht und Karte der Welten | [Insel V3b](elemente/Start-Weltkarte.md), [aktuelle Weltebenen](elemente/Start-Weltebenen.md) | Auf der Insel führen heller Sandweg und Brücken zwischen wenigen klaren Ortsminiaturen. Wolkenbank und Schloss kennzeichnen gesperrte Orte, der Goldring zeigt das nächste Ziel. Im Atlas bleibt das Lindenreich als verkleinerte Insel wiedererkennbar. Ruhiges Meer und Nebel geben den Silhouetten Platz. Holzleiste, Pergament, Lilita One und Goldakzente verbinden beide Ansichten. |

- **Zeichenweise:** dunkelbraune `ink`-Konturen, flächige Materialfarben mit klaren Licht- und Schattenseiten und weiche Bodenschatten. Gelände und Ufer in großen, leicht unregelmäßigen Flächen aufbauen. Details um Orte und am Rand bündeln. Farbe, Licht und Bewegung folgen der Geschichte des Ortes.
- **Beim Herauszoomen:** pro Ort ein erkennbares Motiv übernehmen, etwa Leuchtturm, Vulkan oder Mühle. Küstenform, benachbarte Biome und vertraute Materialien halten Insel und Atlas zusammen. Den tatsächlichen Spielstand auf Desktop und Handy als Referenz für Marker, Schilder und Leiste ansehen.
- **Im Auftrag und bei der Abnahme:** passende aktuelle Bilder neben den Entwurf legen. Pro Referenz benennen, welche Form, welches Material oder welche Staffelung übernommen wird. Vorhandene Orts-SVGs, Props und UI-Bauteile über den [Design-Index](INDEX.md) finden. Bei einem Stilbruch konkret festhalten, welches Bilddetail abweicht und welche Vorlage die Korrektur vorgibt.
