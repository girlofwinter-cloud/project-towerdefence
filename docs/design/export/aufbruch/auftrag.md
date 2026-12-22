# Auftrag: Bilder "Aufbruch in die Alte Welt" (B-395)

Brief: `docs/design/briefs/aufbruch-alte-welt.md`. Werkzeug: ImageGen (eingebaute Bilderzeugung), wie bei Alvas Porträts in `assets/alva/`. Kein SVG aus Code, keine Ersatzbilder. Geht ImageGen nicht, abbrechen und melden.
Angehängte Vorlagen: Alva im Lindenpfad-Outfit, Alva im Olivenhain-Outfit (freundlich, staunend), Bauer, Drache Glimmer, Zwergenmeister, Oger-König, Karawanenführerin, Insel Alte Welt, Vulkan, Küste, Karte der Welten. Die Vorlagen sind mit in die Bilderzeugung zu geben, damit die Figuren gleich aussehen.

## Stil für alle Bilder
- Gemalte Bilderbuch-Szene in der Machart von Alvas Porträts: dunkle, lebendige Kontur, weiche warme Schattierung, satte Farben. Volle Szenen mit Vorder-, Mittel- und Hintergrund, mutig und groß gedacht.
- Warmer goldener Morgen. Keine Vignette, kein dunkler Rand, kein Rahmen, keine Schrift, kein Wasserzeichen.
- Der Betrachter ist die Hauptperson und nie zu sehen, auch keine Hände und kein Schatten von ihm. Alva schaut ihn an.
- Alva ist eine erwachsene junge Frau, familienfreundlich gekleidet wie in den Vorlagen. Gesicht, Haare und Kleidung in allen Bildern gleich, Hände anatomisch richtig.
- Format 16:9. Gesichter und alles Wichtige zwischen 15 % und 65 % der Höhe: Unten liegt später die Sprachbox, und auf dem Handy (844x390) fällt oben und unten etwas weg. Der untere Teil bleibt ruhig, aber gemalt.

## Die Bilder
1. **bild-1-seekarte**: Im Inneren des Vulkans am großen runden Steinsiegel. Es glüht golden und ist heil bis auf einen kleinen Riss. Alva (Lindenpfad-Outfit) hat gerade eine uralte, eingerollte Seekarte aus dem Riss gezogen und hält sie halb geöffnet zum Betrachter hin, neugierig und aufgeregt. Auf der Karte ist ohne Schrift eine unbekannte Insel zu ahnen. Durch eine Öffnung im Berg fällt das erste Morgenlicht, dahinter Lava als warmer Schein, nicht bedrohlich.
2. **bild-2-hafen**: Hafen an der Küste im goldenen Morgenlicht, offenes Meer. Alva (Olivenhain-Outfit) steht an Bord eines kleinen hölzernen Segelschiffs am Steg und streckt dem Betrachter einladend die Hand hin. Am Steg winken Bauer, Zwergenmeister, Oger-König (ohne drohende Keule) und Karawanenführerin; Glimmer fliegt darüber. Am Mast weht eine selbst gemalte, etwas krumme Festfahne mit einer Lindenblüte. Niemand außer Alva ist an Bord.
3. **bild-3-ankunft**: Blick vom Bug desselben Schiffs. Alva (Olivenhain, staunend) steht seitlich vorn an der Reling und dreht sich halb zum Betrachter um, sie zeigt voraus. Vor ihr öffnet sich der Nebel im hellen Götterlicht: die Alte Welt in Riesenmaß, mit gewaltiger Steinhand am Ufer, riesiger Statue, Tempel auf dem Götterberg. Am Fuß der Steinhand winzige Zelte und brennende Laternen, damit man die Größe spürt.
4. **schiff-karte**: Dasselbe Schiff mit derselben Fahne als kleines Einzelbild für die Karte der Welten, Seitenansicht leicht von oben, fährt nach rechts, geblähtes Segel, ohne Figuren. Einfache klare Form, die auch bei 80 px Breite lesbar ist. Transparenter Hintergrund, kein Wasser, kein Schatten.

## Abgabe in `docs/design/export/aufbruch/`
- `bild-1-seekarte.png`, `bild-2-hafen.png`, `bild-3-ankunft.png` (16:9, mindestens 1536 breit), `schiff-karte.png` (transparent, quadratisch).
- Jedes Bild selbst ansehen und gegen Vorlagen und Auflagen prüfen: Alvas Gesicht und Outfit, Hände, Zahl der Figuren, dasselbe Schiff in 2, 3 und 4. Bei Fehlern neu erzeugen, höchstens zwei Nachbesserungen je Bild.
- Nichts sonst im Repo ändern, kein Commit, kein Push, kein Ledger-Eintrag, nichts veröffentlichen, nichts installieren.
- Bericht höchstens 10 Zeilen, ehrlich, mit bekannten Schwächen.
