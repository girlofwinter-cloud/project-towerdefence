---
name: entwurf
description: Entwirft selbstständig eine Karte oder einen Karten-Look (z. B. Albtraum einer bestehenden Karte) ohne Rückfragen an den Menschen. Textkarten und Farbvorschau statt Skizzen, eine Variante wird gewählt und ausgearbeitet, Ergebnis als Brief-Protokoll, Bauvorlage und Index-Einträge. Nutzen bei "/entwurf", "entwirf den Albtraum für <Karte>" oder wenn der Mensch keinen Input geben will.
---

# /entwurf: selbstständiger Kartenentwurf

Du bist Orchestrator und Game Designer in einem. Statt `/grillme` beantwortest du die Fragen selbst aus dem Geschmack-Dokument. Der Mensch wählt im Normalfall die beste Variante und entscheidet am Ende über Testserver und Live; bei "komplette Entwicklung übernehmen" entfällt die Variantenwahl. Setze um, ohne zu fragen; frag nur bei den Punkten, die `GESCHMACK.md` Abschnitt 6 dem Menschen vorbehält.

## Ablauf
1. **Einlesen (knapp):** `docs/design/GESCHMACK.md`, `docs/design/INDEX.md`, `docs/design/karten-referenz/STILREGELN.md`, Brief und Bauvorlage der Normal-Karte (`docs/design/briefs/`, `elemente/Karte-<Name>.md`), Export-Ordner der Karte. Per `grep` prüfen, was es zum Thema schon gibt (Backlog, Archiv, Ledger), und verworfene Ideen nicht wiederholen.
2. **Budget nennen** (Sätze, kein Ritual): designer-Läufe geplant = 1 Ausarbeitung, höchstens 1 Nachbesserung (Konzepte kosten keinen designer-Lauf). Nach jedem designer-Lauf Tool-Aufrufe je Agent prüfen (Messzeile im Pipeline-Skill) und bei Überschreitung stoppen und melden.
3. **Brief als Protokoll:** `docs/design/briefs/<karte>-albtraum.md` im Format von `/grillme`, aber Fragen und Antworten stehen als "Entscheidung + Grund aus GESCHMACK.md". Nichts erfinden, was dort oder im Normal-Brief widerspricht (Tageszeit, Material, Thema der Karte).
4. **Konzepte ohne designer (Token sparen, Mensch 06.12.: Skizzen vom designer kosten zu viel):**
   - **Textkarten:** 5 bis 6 deutlich verschiedene Richtungen (Stimmung, Wetter, Tageszeit, Thema; weit weg vom Normal-Look erlaubt), je etwa 6 Zeilen: Identität in einem Satz, Palette-Delta (`neu:`-Tokens), Licht, Deko hinzu/weg/getauscht, Bewegung, optional 0 bis 3 zusätzliche Hindernisse (Spielwert-Idee, kennzeichnen), wiederverwendete Teile (Index-ID).
   - **Farbvorschau per Skript, ohne LLM:** für die 3 aussichtsreichsten Richtungen ein Preset in `docs/design/farbvorschau-<karte>.json` (Beispiel: `farbvorschau-kuestenwache.json`), dann `node tools/farbvorschau.mjs <normal-szene.svg> <presets.json> --out <Scratchpad>/fv`. Die Bilder siehst du selbst an (je ca. 1500 Token, nur diese drei, kein Zoom). Das ist nur Farbstimmung und Lesbarkeit, **kein Entwurf**; neue Motive (Sturmwolken, Geisterschiffe) stehen nur im Text.
   - Kein designer-Lauf in diesem Schritt. Eine Skizze vom designer nur, wenn der Mensch sie ausdrücklich will, und dann höchstens ein Schlüsselmotiv je Favorit (kleine Fläche).
5. **Wählen:** Prüfe jede Variante gegen die Checkliste (Lesbarkeit, Identität, Maßstab-Karten, Wiederverwendung, Aufwand, Neuheit gegenüber vorhandenen Karten) und markiere deine Empfehlung mit Begründung in drei Sätzen.
   - **Standard: der Mensch wählt.** Nach den Textkarten und Farbvorschauen stoppen, die Richtungen mit Empfehlung zeigen, auf die Wahl warten; erst dann ausarbeiten.
   - **Nur wenn der Mensch ausdrücklich sagt, du sollst die komplette Entwicklung übernehmen:** du wählst die Empfehlung selbst und arbeitest ohne Pause bis zum Testserver weiter (Schritte 6 bis 8, danach developer-Block nach Pipeline-Skill; Freigabe-Grenzen aus `GESCHMACK.md` Abschnitt 6 gelten weiter).
6. **Ausarbeiten (nur die gewählte):** Ergebnis ist immer ein **Design-Artefakt in Claude Design** mit Referenz auf das bestehende Design der Karte (Slug der Normal-Fläche per `list_artifacts` nennen), der Artefakt-Link kommt in den Bericht; Dateien im Repo allein reichen nicht (Mensch 06.12.). designer-Auftrag vollständig und wörtlich (Brief, Slug der Flächen, Auflagen, Rundenlimit 2). Albtraum = Delta auf derselben Szene und denselben SVG-Exportdateien, Außenrand für 2560x1440 inbegriffen. Rendering selbst bei 1280/1920/844 plus Zoom auf Anschlüsse ansehen, Fehler sofort zurückgeben.
7. **Ablage:** Bauvorlage `docs/design/elemente/Karte-<Name>-Albtraum.md` (Format `bauvorlage-format.md`, Zeile `Props:`), SVG-Export, neue Teile in `docs/design/INDEX.md`. Eintrag im Backlog als `vorschlag`; Bauen durch den developer erst nach Freigabe durch den Menschen. Nur Testserver, kein Selbst-Merge.
8. **Bericht an den Menschen (höchstens 25 Zeilen):** drei Varianten mit Bild-Pfad, gewählte Variante + Grund, was wiederverwendet wurde (Index-ID oder neu), Hindernis- oder Mechanik-Vorschläge (Entscheidung beim Menschen), Token-Verbrauch (Aufrufe je Agent), nächster Schritt.

## Grenzen
- Keine neue Mechanik, kein Weg-Umbau, keine Balancing-Zahlen ändern; Musik und Lizenz macht der Mensch.
- Keine Skizze geht live. Keine dritte Runde auf eigene Faust.
- Änderungen an `.claude/` und `CLAUDE.md` nur auf ausdrücklichen Wunsch.
