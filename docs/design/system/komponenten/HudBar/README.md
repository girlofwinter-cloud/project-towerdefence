# Holzleiste

Die Holzleiste zeigt Gold, Welle und Leben über dem Feld, als Holzplakette mit großen Zahlen in Lilita One.

**Wann:** genau einmal, oben links über dem Feld (`#hud-bar`). Andere Plaketten nutzen dieselbe Fläche `.plq` (siehe Plakette).

**Aufbau:** `.hud.plq` mit drei `.hud-item` (Icon 36–40 px + `.num`), dazwischen `.sep` (3 × 36 px, ink mit 50 %).
- Höhe `size-hud-h` (56 px), Innenrand links `space-buttons`, rechts `space-plaque-x`, Abstand `space-hud`.
- Fläche: Verlauf `wood-a` → `wood-b`, Rand `stroke-ui` in `ink`, Ecken `radius-plaque`, Schatten `shadow-plaque`.
- Zahl `.num`: Lilita 28/30, `cream`, Umriss `text-outline` in `ink` plus 0 3px 0. Welle als `8<small> / 20</small>`.
- Handy quer (B-137): senkrechte Plakette oben links (mind. 92 × 124, ohne `.sep`), Zahl `num-compact` (22/24), Icons 22 px, Abstand zum Rand `max(8px, env(safe-area-inset-*))`.

**Zustände:** normal · Gold mit Tausenderpunkt (`toLocaleString('de-DE')`) · wenig Leben (`.low`, Zahl `bad`, Puls 1 s; ohne Puls bei reduced motion) · `.dim` (Deckkraft .35, wenn die Maus darunter steht; `pointer-events: none`).

**Kontrast:** cream auf wood-b 7,0:1, mit Umriss lesbar auf jedem Boden.

## Schmale Desktopfenster

Gilt ab 760 px Breite (bei mindestens 520 px Höhe oder im Hochformat). Reicht der Platz oben nicht, rücken erst die runden Knöpfe nach rechts, dann die Leiste nach links (Home-Knopf behält `TOP_BAR.menuRoom` = 60 px, Fensterrand mindestens 4 px, Abstand Leiste–Knöpfe 8 px). Passt es dann noch nicht, folgt die nächste Stufe (`fitTopBar` in `main.js`):

1. Kartenwahl voll, mit Beschriftung „Karte“; nur, wenn nichts verrücken muss.
2. `.map-pick.compact`: Beschriftung unsichtbar (bleibt für Screenreader), Liste höchstens 138 px, ohne Innenabstand zur Liste.
3. dazu `.hud.tight`.
4. `.map-pick.nofit`: ohne Kartenwahl (Karten über Home), Leiste normal.
5. ohne Kartenwahl und `.hud.tight`.

**`.hud.tight`:** Abstand 6 px (statt `space-hud`), Innenrand 6 px links und 10 px rechts, Zahl 22 px, Icons 30 px, Mindestbreite Gold 52 px und Welle 54 px. Die Höhe bleibt `size-hud-h`.

**Gold-Bedingung (Albtraum) in der engen Leiste:** nur das Zeichen ✓/✗, ohne Text. Der Text steht im Tooltip (das Zeichen nimmt dafür den Zeiger an) und kommt einmal als Meldung.

Bauvorlage: `docs/design/elemente/HUD-Leiste.md`. Icons: Gruppe Icons (`hud-gold`, `hud-welle`, `hud-leben`).
