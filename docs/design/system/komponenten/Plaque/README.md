# Plakette

Die Plakette ist die Holzfläche für alles, was über dem Spiel schwebt: Hilfe, Pause, Wellenvorschau, Turm-Panel, Spielende.

**Wann:** jede schwebende Fläche mit Text. Holzleiste und Wellenvorschau sind Plaketten mit festen Maßen; Meldungen (`#message`) sind die farbige Variante.

**Maße:** `.plq`: Verlauf `wood-a` → `wood-b`, Rand `stroke-ui` `ink`, Ecken `radius-plaque` (groß: `radius-banner`), Schatten `shadow-plaque` (groß: `shadow-banner`). Titel in Lilita (`banner` 34, `num-small` 20) mit `text-shadow 0 2-3px 0 ink`; Fließtext in `body` 15/1.35 `cream`, Nebentext `muted`.

**Varianten:** Pause-Banner · Hilfe (300–360 px breit) · Turm-Panel · Overlay (Titel `overlay-title` 56 in `gold`) · Meldung (`message-bad` bzw. `message-info`, Ecken 16, Lilita 18 `cream`).

**Kontrast:** cream auf wood-b 7,0:1; muted auf wood-b 5,3:1; cream auf message-bad 4,9:1; cream auf message-info 3,8:1 (unter 4,5: Lücke aus dem Code übernommen, Vorschlag B-163).

Bauvorlagen: `Overlay-Spielende.md`, `HUD-Knoepfe.md` (Hilfe).

## Drehhinweis auf Touchgeräten (B-137)

Im Hochformat sperrt der Titelbildschirm die Spielbedienung. Die Hinweisplakette sitzt unten und verwendet die Holzfläche `.plq`. Das Drehsymbol ist 26 px groß und steht mit 12 px Abstand neben dem Text. Die Zeile „Bitte Handy drehen“ verwendet Lilita One in 23 px, der Zusatz Trebuchet MS in 15 px. Innenabstand 12 px oben/unten, 16 px seitlich. Die Plakette verschwindet nach dem Drehen.

## Wellen-Plakette und Ankündigungs-Banner (B-317)
**Wellen-Plakette** (`#wave-preview`, jede Vorschau): Pergament `paper-a` → `paper-b`, Rand `stroke-ui` `ink`, Ecken 14, Höhe 46, Schrift Lilita 15 `ink`. Oben die Überschrift, darunter Gegner-Zeichen 22 px mit Anzahl (größte Gruppen zuerst, Rest „+N“ in `paper-text`). Volltext in `title`/`aria-label`.
**Ankündigung** (`.heavy`): zusätzlich Innenring 2 px `gold`, Gegner-Zeichen 32 px links, Nachschub als Pille (`gold`, Ecken 9). Handy quer: dreizeilig ohne Gegnerzeile, Zeichen 16 px (bis 700 px Breite keines).
**Boss-Wellen:** dieselbe Ankündigung mit Boss-Zeichen und Anzahl (Plakette 18 px neben der Überschrift, Banner 28 px, Handy 14 px). Das Finale (`.finale`) hat den Verlauf `paper-a` → `gold`, die Pille dann `paper-a`.
**Banner** (`#wave-banner`): Karte 150–220 px breit nur im Seitenrand neben dem Spielfeld, Pergament wie oben mit Goldring, Ecken 14, Zeichen 56 px; ohne Platz leuchtet stattdessen die Plakette.
