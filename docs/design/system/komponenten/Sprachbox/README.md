# Sprachbox (Alva) und Führungs-Marken

Wann: geführter Einstieg (B-329a) und Alvas Erklärungen neuer Gegner (B-329b). Bauvorlage mit allen Maßen:
`docs/design/elemente/Overlay-Einstieg-Sprachbox.md`, CSS: Block B-329a in `style.css`.

| Teil | Maße (Desktop mal `--a`, Handy quer fest) | Tokens |
|---|---|---|
| Sprachbox (`.alva`, `fuehrung` 500x100, `gespraech` 1120 breit) | Rand 3 px, Ecken 18 / 14, Figur dahinter | `paper-a` → `paper-b`, `ink`, Innenring `gold`, Schatten hart 0 6px |
| Namensschild (`.alva-name`) | Höhe 38 / 32, -2 Grad | `wood-a` → `wood-b`, `cream` mit `text-outline`, Lilita |
| Zielring (`.tut-ring`) | 4 px, innen und außen 3 px `ink`, Welle 1,4 s | `hl` |
| Zeigepfeil (`.tut-arrow`) | 52x62 / 40x48, Spitze 6 px über dem Ziel | `zeigepfeil.svg` (`gold`, `ink`) |
| Sperr-Optik (`.tut-locked`) | grayscale .85, brightness .82, ohne Puls und Schatten | keine |

Knöpfe: "Weiter" ist `.wbtn .wbtn-gold`, "Überspringen" eine `ink`-Pille (44 px hoch). Ziele mindestens 44 px.
Reduzierte Bewegung: nur Ein-/Ausblenden, Pfeil steht, keine Welle.
