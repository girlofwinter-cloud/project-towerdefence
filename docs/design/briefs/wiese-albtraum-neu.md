# Brief (Protokoll): Wiese-Albtraum neu "Der Fluch von Lindenbach" (Delta auf Wiese neu V1)
Stand: 2026-12-11 · Status: fertig entworfen, Einbau offen · Auftrag des Orchestrators (Albtraum analog zur neu gemalten Wiese), Richtung aus GESCHMACK §4 selbst entschieden · Branch `agent/brief-wiese-albtraum-neu`

## Entscheidungen (Entscheidung + Grund)
- **Nur schwerere Spielversion, Look frei, aber dieselbe Szene** (GESCHMACK 3 und 4): gleicher Weg, gleiche 17 Hindernis-Kacheln, gleiche 211 Bauplätze wie `Karte-Wiese-Neu.md`; jedes Hindernis und jedes Gebäude der Wiese neu steht an derselben Stelle in verfluchter Fassung. Keine neuen Hindernisse (Logik bleibt Sache des Menschen).
- **Story:** Mondnacht im Nebelmoor. Die Karawane ist nie aufgebrochen, Lindenbach liegt verlassen. Mühle verfällt (Rad dreht fast still), Lindenmutter ist zum Spukbaum geworden, Koppel leer, Bienen sind Geister, Findling und Koboldsteine glimmen. Am Lindentor brennt als einziges grünes Leuchtfeuer das letzte Licht: Ziel sofort erkennbar.
- **Alter Albtraum wiederverwendet** (Index 3, `nm-maps/meadow.js`): Spukbaum (`twistedTree`, `twistedTreeEyes`), Augenbusch, Leuchtpilz, Farn, Fels 1:1 aus den Formen; Palette Lila/Nachtblau, Giftgrün #d8ff5a, Pilz #9effd9, Rinde #4e4060/#2e2538; Augen blinken 5,5 s, Glühwürmchen 4,5 s, Pilzschein pulsiert, Seeaugen.
- **Effekte anderer Albträume wiederverwendet:** Nebelbänder (Index 2c `nebel-band`, `-duenn`), Irrlicht, Fledermaus (2c), Krähe, Rauch-Faden Nacht (2e), Glitzer (2). Klassen `drift2`, `bob`, `atem` (2c), `ember` (Küstenwache). Neu nur: `muehlrad-kaputt`, `schaukel-alt`, `fahne-zerfetzt`, `biene-geist`, `blatt-geist`, `augenpaar` (Klasse `blink`), `gluehwuermchen`, `pilzschein`; Begründung: jedes Teil ersetzt eine Normal-Figur in verfluchter Fassung.
- **Licht dosiert** (GESCHMACK 2/9): nur sichtbare Quellen (Fenster, Leuchtfeuer, Laternen, Brunnen, Koboldzeichen, Pilze), kleine Höfe; keine Vignette, kein Flächenlicht, Nebel nur dünner Hauch im Rand und über Wasser, nie über Weg, Bauplätzen, Hindernissen (Nachbesserung nach Ansicht der Fläche: Fläche-Fehler war, dass `atem` die Deckkraft auf bis zu 1,0 hob; jetzt in der Farbe eingebacken, max. 0,03 je Schicht). Rand wird nicht dunkler: Rand-Helligkeit 0,81 des Feldwerts (Normal 0,79), gemessen mit Skript, dafür hellerer Moosgrund zwischen den Spukbäumen.
- **Lesbarkeit:** Weg `#d0c39e`/`#c9bc98` zu Boden `#4d7468` = 2,99:1 bzw. 2,77:1 (Pflicht ab 1,5:1), `ink`-Kontur beidseitig; Türme, Gegner, Balken hell auf teal Grund (Prüfbilder 1280/1920/2560/844 mit Türmen auf allen Wegnachbarn).
- **Zwei Runden-Grenze:** Runde 1, eine Nachbesserung (Messung Rand, Halo-Stärke) im selben Durchgang; keine weitere.

## Umfang
Szene `export/wiese-albtraum/wiese-albtraum-scene.svg`, `-motion.json`, `-figures/` (15 Teile, davon 7 übernommen), Generator `wiese-albtraum-quelle/`, Bauvorlage `elemente/Karte-Wiese-Albtraum-Neu.md`, Fläche (Board "Albtraum" in der Wiese-neu-Fläche) https://claude.ai/artifact/8KK54G2m4TJ84E4NYb815h#artboard-Albtraum. Ersetzt `Karte-Wiese-Albtraum.md` (B-195) beim Einbau.

## Offene Fragen
- Einbau durch developer (Szene als `src/scenes/meadow-nightmare-scene.js`, Bewegung wie `painted-fork.js`); `nm-maps/meadow.js` bleibt Rückfall-Palette.
- Balancing des Albtraums gleich wie bisher (nur Optik), Mensch entscheidet nach Spieltest.
