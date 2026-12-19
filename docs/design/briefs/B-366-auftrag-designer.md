# Auftrag B-366: Tageskarte, Serien-Abzeichen und Belohnungen (Variante 1, ein Zielbild nah am Spiel)

Repo: /Users/yuki/project-towerdefence (Branch agent/sammel, lokal; Code NICHT ändern). Scratchpad: /private/tmp/claude-501/s/969387907458/scratchpad/b366 (Screenshots, Skripte, canvas/). Eintrag: `grep -n -A30 "### B-366" docs/BACKLOG.md`.
Einstieg: docs/design/INDEX.md ("Index-ID oder neu" je Teil melden), docs/design/designer-paket.md, docs/design/GESCHMACK.md, docs/design/system/ (Tokens nur per grep in TOKENS.md), .claude/skills/design/bauvorlage-format.md und prototyp-format.md.

## Ist-Stand
Tageskarte "Heute" (src/daily-card.js, Block `#daily-card` am Ende von style.css), gebaut in B-363/B-364. Screenshots: docs/design/briefs/B-366-ist/daily-1280-1.png (Desktop) und daily-667-1.png (im selben Ordner) (Handy 667x375). Inhalt heute: Titel, "Tagesserie: N Tage · nächstes Abzeichen bei 3", vier Pillen 3/7/14/30, drei Quests mit leeren Kreisen, "Tagessiegel: N", Knöpfe Abholen und Schließen. Logik: src/daily.js, Konstanten MILESTONES = [3, 7, 14, 30] in src/config.js, `progress.daily.badges` hält die erreichten Stufen.

## Was zu entwerfen ist (Wortlaut des Menschen: "auch wenn es keine spielerischen Vorteile bringt, sollte das Abzeichen schon cool sein")
1. **Vier Serien-Abzeichen**, gemalt, Motiv Laterne mit wachsendem Licht (Vorschlag, darin darfst du mutig und kreativ sein, das Thema bleibt Lindenreich, warm und gemalt): 3 Tage Funke (Bronze), 7 Tage Flamme (Silber), 14 Tage Leuchtfeuer (Gold), 30 Tage Mondlicht-Laterne (Mondsilber, leichtes Glimmen). Medaillenrahmen/Band der Albtraum-Abzeichen wiederverwenden (src/badge-art.js, Bauvorlage docs/design/elemente/Albtraum-Abzeichen.md, Größen 200/120/64/44), nur die Mitte neu. Zustände: gesperrt (Silhouette), nächstes (hervorgehoben), erreicht. Größen mindestens 120 (Karte/Detail) und 44 (Pille).
2. **Tageskarte neu gefasst:** Die Pillen werden die Abzeichen selbst mit Beschriftung "Tage"; Quest-Zeilen mit deutlichem Häkchen bei Erfüllung; das Tagessiegel als gemaltes Siegel statt Zahl; "Abholen" bleibt der klare Hauptknopf. Lesbar bei 1280x720 und 667x375 ohne Scrollen (max-height-Regel existiert). Knöpfe >= 44 px.
3. **Vier Belohnungen, nur Optik, im "Aussehen"-Menü an-/abschaltbar** (alle vom Menschen gewählt): 3 Tage Alva begrüßt mit einer Tageszeile (zeige Beispieltext in Alvas Stimme, Ihr/Euch-Anrede wie bisher); 7 Tage Glühwürmchen um die Türme und über der Weltkarte (vorhandene Partikel-/Effekt-Bausteine wiederverwenden, "Weniger Bewegung" beachten, dosiert, siehe Memory Licht-Effekte: kein Flächenlicht über Inhalt); 14 Tage Zierwimpel an den Türmen in wählbarer Farbe; 30 Tage Mondlicht-Stimmung auf der Weltkarte (Laternen leuchten) und das Abzeichen glimmt. Zeige für jede Belohnung ein kleines Vorher/Nachher-Bild und wie der Eintrag im Aussehen-Menü aussieht (bestehendes Muster: src/cosmetics.js, Nacht-Look/Goldene Türme).

## Auflagen
- Keinerlei Spielvorteil, keine neuen Mechaniken. Alles Kosmetik.
- Farben und Maße als Tokens; fehlt eins, melde es (nicht erfinden).
- Gemalt, nicht Lineal: Abzeichen und Siegel als gemalte SVG-Formen in der Bauvorlage, szenen-/svg-figure-tauglich exportieren, damit der developer nur noch einbindet.
- Eine Variante, schon mutig. Maximal 1 Nachbesserung. Zielbild darf Skizzen-Niveau haben, die Abzeichen selbst aber nicht (sie sind das Sammelstück).
- Ergebnis immer als Design-Artefakt (klickbarer Prototyp) veröffentlichen und den Link melden; dazu Bauvorlage `docs/design/elemente/Tageskarte-Abzeichen.md` im Bauvorlage-Format und Vorschlag für Index-Einträge (Index-ID oder neu je Teil). Vorschläge für Zeilen in docs/design/INDEX.md nennst du nur, die Datei änderst du nicht.
- Bericht max. 60 Zeilen: Link, Dateien, Index-ID oder neu je Teil, offene Fragen.
