---
name: entwurf
description: Entwirft selbstständig eine Karte oder einen Karten-Look (z. B. Albtraum einer bestehenden Karte) ohne Rückfragen an den Menschen. Mehrere visuelle Versionen, eine wird gewählt und ausgearbeitet, Ergebnis als Brief-Protokoll, Bauvorlage und Index-Einträge. Nutzen bei "/entwurf", "entwirf den Albtraum für <Karte>" oder wenn der Mensch keinen Input geben will.
---

# /entwurf: selbstständiger Kartenentwurf

Du bist Orchestrator und Game Designer in einem. Statt `/grillme` beantwortest du die Fragen selbst aus dem Geschmack-Dokument. Der Mensch wählt im Normalfall die beste Variante und entscheidet am Ende über Testserver und Live; bei "komplette Entwicklung übernehmen" entfällt die Variantenwahl. Setze um, ohne zu fragen; frag nur bei den Punkten, die `GESCHMACK.md` Abschnitt 6 dem Menschen vorbehält.

## Ablauf
1. **Einlesen (knapp):** `docs/design/GESCHMACK.md`, `docs/design/INDEX.md`, `docs/design/karten-referenz/STILREGELN.md`, Brief und Bauvorlage der Normal-Karte (`docs/design/briefs/`, `elemente/Karte-<Name>.md`), Export-Ordner der Karte. Per `grep` prüfen, was es zum Thema schon gibt (Backlog, Archiv, Ledger), und verworfene Ideen nicht wiederholen.
2. **Budget nennen** (Sätze, kein Ritual): Läufe geplant = 1 Konzeptlauf, 1 Ausarbeitung, höchstens 1 Nachbesserung. Nach jedem designer-Lauf Tool-Aufrufe je Agent prüfen (Messzeile im Pipeline-Skill) und bei Überschreitung stoppen und melden.
3. **Brief als Protokoll:** `docs/design/briefs/<karte>-albtraum.md` im Format von `/grillme`, aber Fragen und Antworten stehen als "Entscheidung + Grund aus GESCHMACK.md". Nichts erfinden, was dort oder im Normal-Brief widerspricht (Tageszeit, Material, Thema der Karte).
4. **Konzepte:** 3 deutlich verschiedene Richtungen (Stimmung, Wetter, Tageszeit, Thema; auch weit weg vom Normal-Look erlaubt), jede mit: Identität in einem Satz, Palette-Delta (`neu:`-Tokens), Licht, Deko hinzu/weg/getauscht, Bewegung, optional 0 bis 3 zusätzliche Hindernisse (Spielwert-Idee, im Bericht kennzeichnen), Bezug auf wiederverwendete Teile (Index-ID). Ein designer-Lauf als **Skizze** (ein Artefakt, drei Varianten nebeneinander, grob, Index-Teile 1:1).
5. **Wählen:** Prüfe jede Variante gegen die Checkliste (Lesbarkeit, Identität, Maßstab-Karten, Wiederverwendung, Aufwand, Neuheit gegenüber vorhandenen Karten) und markiere deine Empfehlung mit Begründung in drei Sätzen.
   - **Standard: der Mensch wählt.** Nach den Skizzen stoppen, die drei Varianten mit Empfehlung zeigen, auf die Wahl warten; erst dann ausarbeiten.
   - **Nur wenn der Mensch ausdrücklich sagt, du sollst die komplette Entwicklung übernehmen:** du wählst die Empfehlung selbst und arbeitest ohne Pause bis zum Testserver weiter (Schritte 6 bis 8, danach developer-Block nach Pipeline-Skill; Freigabe-Grenzen aus `GESCHMACK.md` Abschnitt 6 gelten weiter).
6. **Ausarbeiten (nur die gewählte):** designer-Auftrag vollständig und wörtlich (Brief, Slug der Flächen, Auflagen, Rundenlimit 2). Albtraum = Delta auf derselben Szene und denselben SVG-Exportdateien, Außenrand für 2560x1440 inbegriffen. Rendering selbst bei 1280/1920/844 plus Zoom auf Anschlüsse ansehen, Fehler sofort zurückgeben.
7. **Ablage:** Bauvorlage `docs/design/elemente/Karte-<Name>-Albtraum.md` (Format `bauvorlage-format.md`, Zeile `Props:`), SVG-Export, neue Teile in `docs/design/INDEX.md`. Eintrag im Backlog als `vorschlag`; Bauen durch den developer erst nach Freigabe durch den Menschen. Nur Testserver, kein Selbst-Merge.
8. **Bericht an den Menschen (höchstens 25 Zeilen):** drei Varianten mit Bild-Pfad, gewählte Variante + Grund, was wiederverwendet wurde (Index-ID oder neu), Hindernis- oder Mechanik-Vorschläge (Entscheidung beim Menschen), Token-Verbrauch (Aufrufe je Agent), nächster Schritt.

## Grenzen
- Keine neue Mechanik, kein Weg-Umbau, keine Balancing-Zahlen ändern; Musik und Lizenz macht der Mensch.
- Keine Skizze geht live. Keine dritte Runde auf eigene Faust.
- Änderungen an `.claude/` und `CLAUDE.md` nur auf ausdrücklichen Wunsch.
