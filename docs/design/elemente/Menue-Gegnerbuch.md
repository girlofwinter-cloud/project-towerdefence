# Menue-Gegnerbuch (B-336) – Alvas Feldbuch
Fläche [Einzelansicht](https://towerdefence-design-studio.reflectivespark4.chatgpt.site/gegnerbuch/#buch) · Stand 391eac8 · Runde 1, Variante 1.

## Maße
- Mittelpunkt des Dialogs = Viewport-Mitte. Breite W = min(97vw,176vh,1700px), Höhe 670W/1200. 1280×800 → 1242×693, 1366×768 → 1326×740, 844×390 → 686×383, 667×375 → 647×361. 390×844 → bestehender Drehhinweis im Spiel, Prototyp nur quer.
- Linke Seite x 6,5–45 %, y 7,6–86 %. Neun Felder in drei Spalten, Lücken 1,5 % W und 1 % W. Rechte Seite x 55–93,5 %, y 9–85 %. Fußpunkt des Porträts mittig bei 46 % der rechten Seitenhöhe, mobil 41 %. Mobil bis 520 px Höhe oder 900 px Breite.
- Schließen rechts 0,8 %, oben 1,5 %. Rundknöpfe max(44 px,4,7 % W). Buchknopf in der ursprünglichen Vorschau unten mittig. Für den Einbau wünscht der Mensch ein dezentes Buchsymbol mit zugänglichem Namen und einer Tippfläche von mindestens 44 × 44 px im unteren rechten Bereich der Weltkarte. Orte und Bedienelemente bleiben frei.

## Tokens
| Teil | Token | Wert |
|---|---|---|
| Kontur | ink, stroke-ui | #2b1a10, 3 px |
| Buch | book-3-a, book-3-b | #c4452f, #7a2a1c |
| Papier | paper-a, paper-b, paper-fold, paper-text | #f6e7c3, #efdcae, #c9a86c, #5a3a22 |
| Knöpfe | wood-btn, wood-b, cream | #b97a3e, #7a4520, #fff3d2 |
| Auswahl | gold-light, book-3-a | #ffe27a, #c4452f |
| Überschriften | display | Lilita One, 3,65 % W |
- Die Buchbreite und Schrift-Skalierung entsprechen den Maßen oben. Der Fokusrahmen verwendet die vorhandene Fokusdarstellung der Weltkarte.

## Formen/SVG
- Neu: assets/buch.svg (1200×670, volle Dialogfläche), Doppelseite mit Fadenheftung, Eckbeschlägen und Lesezeichen. Porträtfelder und Auswahl mit Häkchen in v1/index.html. Motion entfällt, rein statisch.
- Start-Weltkarte, Startbildschirm-Kartenblatt (Papier), UI-Sprachbox und 2m (Alva), Plaque und RoundButton. Originale im Spiel verwenden. Spielporträts drawEnemyIcon bei 5/6 der quadratischen Bildgröße, Rand 1/12 je Seite.

## Zustände
- Öffnen aus Akt I und II. Typen in ENEMY_TYPES-Reihenfolge, Seitenzahl aufrunden nach je neun Typen. Beispielstand 8/15. Schattenriss hat neutralen zugänglichen Namen, keine Schwäche, kein Rat. Auswahl über Klick, Tab und Enter, Pfeile ±1/±3, Bildlauf-Tasten zum Seitenwechsel, Escape oder × zurück zum Auslöser.
- Im Spiel erster Kontakt oder Migration der Alva-Begegnungen gemäß Brief. Demo zeigt statischen Beispielstand. Kein Zugriff auf Profile.

## Betroffene Dateien
- index.html, style.css, src/screens.js, src/texts.js, src/progress.js, src/main.js. ENEMY_TYPES und drawEnemyIcon unverändert verwenden.

## Tests
- Im Spiel Fortschritt, Migration und neue Typen mit Unit-Tests, beide Akte und lange Texte mit Browser-Test. Bildnachweise im Scratchpad unter shots/.

## Messbare Abnahme
- Bei 667×375, 844×390, 1280×800, 1920×1080 und 2560×1440 alle 15 Plätze erreichbar, keine Überdeckung von Schwäche und Rat, keine Scrollleiste, Blättern am Rand deaktiviert, Schließen stellt Fokus wieder her.
