---
name: grillme
description: Löchert den Menschen mit gezielten Fragen zu einer neuen, größeren Design-Idee (neue Karte, neuer Modus, neue Mechanik, großer Optik-Umbau), bis klar ist, was eigentlich designt wird, und hält das Ergebnis als Design-Brief fest. Setzt NICHTS um. Nutzen bei "ich hab eine Idee", "neue Karte", "neuer Modus", "grill mich" oder /grillme, und immer bevor eine größere Design-Idee an designer oder Pipeline geht.
---

Ziel: geteiltes Verständnis, bevor irgendwer zeichnet oder baut. Kein Code, kein Prototyp, kein designer-Aufruf in diesem Skill.

## Wann
- Pflicht vor größeren Design-Änderungen: neue Karte, neuer Modus, neue Mechanik/Gegner-/Turm-Art, großer Layout- oder Optik-Umbau.
- Nicht nötig bei kleinen Fixes, Feinschliff oder fertig formulierten Backlog-Einträgen.
- Nennt der Mensch eine Idee dieser Größe ohne `/grillme`, schlage den Skill vor, statt loszubauen.

## Ablauf
1. **Kontext kurz holen** (tokenschonend): `grep "^### "` in `docs/BACKLOG.md`, `docs/IDEEN.md`, `docs/archiv/BACKLOG-fertig.md` nach Verwandtem; bei Karten `docs/design/karten-referenz/` und die Karten in `src/config.js` per `grep`. Fragen, die sich so beantworten lassen, nicht stellen. **Albtraum gibt es nicht mehr als Modus:** Akt II ersetzt ihn (`docs/design/briefs/weltkarte-kampagne.md`, Abschnitt "Entfällt"). Nie nach Albtraum-Versionen einer Karte oder eines Akts fragen; vor den Fragen den Abschnitt "Entfällt" des Kampagnenbriefs lesen.
2. **Fragen, eine nach der anderen.** Mit `AskUserQuestion`, je Aufruf 1 bis 2 Fragen, mit 2 bis 4 konkreten Optionen und deiner Empfehlung als erste Option ("(Empfohlen)"). Nach jeder Antwort entscheiden, was als Nächstes am unklarsten ist; Folgefragen bauen auf den Antworten auf. Hake nach, wenn eine Antwort vage ist oder einer früheren widerspricht.
3. **Was geklärt sein muss** (nur das Passende, Reihenfolge nach Unklarheit):
   - **Kern:** Was ist die Idee in einem Satz? Welches Spielgefühl / welche Stimmung soll entstehen? Warum jetzt, was fehlt bisher?
   - **Spieler-Erlebnis:** Was macht der Spieler anders als auf bestehenden Karten/Modi? Was ist die eine neue Entscheidung oder Herausforderung?
   - **Abgrenzung:** Was gehört ausdrücklich NICHT dazu? Was bleibt wie es ist (Spielfeld 20x14, freies Raster, Handy quer, keine Vignette …)?
   - **Karte:** Thema, Weg(e) und Länge, Hindernisse (wenige), besondere Effekte, welche vorhandenen Effekte wiederverwendet werden, Schwierigkeit im Vergleich zu den anderen Karten?
   - **Modus/Mechanik:** Regeln, Zusammenspiel mit Türmen und Gegnern, Balancing-Ziel, wie wird es gemessen?
   - **Richtung (Pflicht bei Karte und Optik, vor allem anderen Optischen; Lehre Weihnachtsdorf 08.12.: 4 Runden, weil die Richtung erst nach den Entwürfen klar wurde):**
     - **Stimmungsbild aus Vorhandenem:** "Welches vorhandene Bild trifft die Stimmung?" Optionen aus bestehenden Karten (auch den Akt-II-Nachtkarten) und `docs/design/karten-referenz/` (z. B. "Nacht wie Geisterflotte, Stil wie Pirateninseln"). Kein neues Zeichnen dafür.
     - **Eckdaten fest:** Tageszeit und Licht, Mut (Standard mutig: große Elemente und Hindernisse im Feld erlaubt; nur nachfragen, ob der Mensch es ausnahmsweise ruhig will; Richtwert ca. 150 Bauplätze), Wegform (immer als Bild zeigen), Farbrichtung fest oder frei.
     - **Richtung:** So genau wie möglich festhalten; sie gilt für Variante 1. Zum Schluss fragen: "Willst du zusätzlich Variante 2 (zweiter designer, komplett frei und mutig)?" (GESCHMACK §6).
   - **Theme/Story (Pflicht bei Karte):** Welche Welt und welche Geschichte erzählt die Karte (z. B. Fest mitten im Angriff)? Was darf der designer dazudesignen? Maßstab: `docs/design/GESCHMACK.md` §10.
   - **Optik:** Referenzen (Karten-Referenz, Stil 1, Design-System "Gemalt und warm"), Desktop und Handy, was soll man auf den ersten Blick sehen?
   - **Erfolg:** Woran erkennen wir, dass es gelungen ist? Was ist die kleinste Version, die man ausprobieren kann?
   - **Weg danach:** Zielbild/Fläche zuerst (`/design`), nur Testserver, oder direkt Backlog?
4. **Abbruchkriterium:** Hör auf, wenn du die Idee so zusammenfassen kannst, dass designer oder developer sie ohne Rückfrage beginnen könnten, oder wenn der Mensch "reicht" sagt. Meist 5 bis 12 Fragen; nicht künstlich verlängern.
5. **Zusammenfassung bestätigen lassen:** Zeig den Brief (Format unten) knapp im Chat und frag einmal, ob er stimmt. Korrekturen einarbeiten.
6. **Festhalten** auf Branch `agent/brief-<kurzname>` (nie auf `main`):
   - Brief als `docs/design/briefs/<kurzname>.md`.
   - Eintrag an `docs/IDEEN.md` anhängen (`cat >>`, Format wie `docs/BACKLOG.md`, Status `vorschlag`, nächste freie B-Nummer per `grep -ho "B-[0-9]*" docs/BACKLOG.md docs/IDEEN.md docs/archiv/BACKLOG-fertig.md | sort -t- -k2 -n | tail -1`), Idee = Kern-Satz + Verweis auf den Brief, Akzeptanzkriterien aus "Erfolg".
   - Ledger-Eintrag (Rolle `orchestrator`, `cat >>`), PR. Nur Doku, darf bei grüner CI gemergt werden.
7. **Nächsten Schritt nennen**, nicht ausführen: z. B. "`/design` mit diesem Brief" oder "Freigabe ins Backlog". Erst auf Zuruf des Menschen geht es weiter; designer- und developer-Aufträge verweisen dann auf den Brief.

## Brief-Format
```
# Brief: <Titel>
Stand: <Datum> · Status: vorschlag

## Kern
<ein Satz> · Stimmung: <…> · Warum: <…>

## Richtung (nur Karte/Optik)
Stimmungsbild: <vorhandenes Bild/Karte> · Tageszeit/Licht: <…> · Mut: <…> · Weg: <Bild-Pfad> · Farben: <fest/frei> · Versionen: <1 (nach Brief) / 2 (dazu V2 frei von zweitem designer)>

## Theme/Story (Pflicht bei Karte)
<Welt mit Geschichte, nicht nur Weg mit Anfang und Ende; was der designer dazudesignen darf>

## Spieler-Erlebnis
- <neue Entscheidung/Herausforderung>

## Umfang
- Dazu: <…>
- Nicht dazu: <…>
- Bleibt: <…>

## Details
<Karte/Modus/Optik, nur Geklärtes, Stichpunkte>

## Erfolg
- <prüfbares Kriterium>
- Kleinste Version: <…>

## Offene Fragen
- <was bewusst offen blieb>

## Nächster Schritt
<z. B. /design Zielbild, dann Weg in grau (Ablauf "Neue Karte")>
```
