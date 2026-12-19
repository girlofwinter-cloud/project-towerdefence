# Backlog

Neu angelegt am 19.12.2026 (Mensch: der alte war oft veraltet). Der alte Stand liegt unverändert in `docs/archiv/BACKLOG-alt-2026-12-19.md`; daraus nur übernehmen, was nach Prüfung gegen Code und Ledger noch stimmt.

Status: `offen` (Mensch hat freigegeben) → `fertig` / `blockiert`. Die Pipeline nimmt Einträge von oben nach unten.
Ideen mit Status `vorschlag` stehen in `docs/IDEEN.md`. Zum Freigeben den Eintrag hierher verschieben und `offen` setzen.
Der Mensch gibt frei. Ausnahme (Mensch 19.12.): Der Nachtlauf gibt bei leerem Vorrat bis zu 2 Einträge je Nacht selbst frei, nur durch das mechanische Tor in `.claude/skills/nachtlauf/SKILL.md` (2d); solche Einträge tragen `Freigabe: automatisch`. Wird ein Eintrag gebaut, danach nach `docs/archiv/BACKLOG-fertig.md` verschieben. Einträge, die länger als zwei Wochen `offen` stehen, prüft die Pflege-Schicht des Nachtlaufs gegen Code und Ledger.

## Format
```

### B-<nr>: <Titel>
- Status: offen
- Aufwand: S | M | L
- Nacht: ja   (optional: darf der Nachtlauf allein bauen; nur ohne Spiel-Logik, Balancing, Mechanik, Design)
- Bearbeiter: codex | claude   (optional; ohne Angabe: codex)
- Idee: ...
- Akzeptanzkriterien:
  - ...
```

Erledigte Einträge (`fertig`) liegen in `docs/archiv/BACKLOG-fertig.md`.

---


### B-341: Karte Jahrmarkt "Das Fest der letzten Lichter": grauer Weg (manuell, Mensch 19.12.)
- Status: blockiert
- Nacht: nein
- Grund: Der Mensch übernimmt den Jahrmarkt selbst.
- Aufwand: M
- Idee: Teil A nach Brief `docs/design/briefs/jahrmarkt.md`: Weg als Schleife um die Mitte (Riesenrad), im Raster, Hindernisse für Zelte/Karussell, mindestens ca. 150 Bauplätze, grauer Weg ohne Optik. Checkliste `.claude/skills/pipeline/neue-karte.md`. Danach Freigabe durch den Menschen, dann designer (nicht Teil dieses Eintrags). Kein Balancing, kein e2e.
- Akzeptanzkriterien:
  - Karte in `config.js` (`MAPS`), Weg zusammenhängend, Start und Ziel am Rand, Weg nur waagerecht/senkrecht, nie ein Symbol.
  - Bauplätze = 280 minus Weg- und Hinderniskacheln, nicht unter ca. 150 (Test).
  - `npm test` grün; nur Testserver, nie selbst mergen.

### B-366: Tageskarte: Abzeichen mit echter Belohnung und Feinschliff (Mensch 19.12.)
- Status: offen
- Aufwand: M
- Nacht: nein
- Bearbeiter: claude (designer, dann developer)
- Freigabe: Mensch 19.12. (Abzeichen sollen "cool" sein, auch ohne Spielvorteil); die Wahl der Belohnungen unten trifft der Mensch vor dem Bau
- Idee: Die vier Serien-Abzeichen (3, 7, 14, 30 Tage) werden gemalte Sammelstücke mit Kosmetik-Belohnung im "Aussehen"-Menü, nach dem Muster der Albtraum-Abzeichen (B-184/B-185: Medaille in Bronze, Silber, Gold, Belohnung Nacht-Look und goldene Türme). Keinerlei Spielvorteil.
- Vorschlag Motiv (Lindenreich, schlicht): eine Laterne, die mit jeder Stufe mehr Licht bekommt: 3 Tage Funke (Bronze), 7 Tage Flamme (Silber), 14 Tage Leuchtfeuer (Gold), 30 Tage Mondlicht-Laterne (Mondsilber mit leichtem Glimmen). Medaillenrahmen und Band aus `src/badge-art.js` wiederverwenden (Index-ID statt neu prüfen), nur die Mitte neu.
- Vorschlag Belohnungen (nur Optik, Mensch wählt):
  - 3 Tage: Alva begrüßt dich mit einer Tageszeile (Text, `alva-talk.js`).
  - 7 Tage: Glühwürmchen schweben um die Türme und über der Weltkarte (vorhandene Partikel-Effekte, abschaltbar, "Weniger Bewegung" beachten).
  - 14 Tage: Zierwimpel an den Türmen in wählbarer Farbe (Aussehen-Menü).
  - 30 Tage: Mondlicht-Stimmung auf der Weltkarte (Laternen leuchten) und das Abzeichen glimmt neben dem Titel.
- Feinschliff der Karte (aus dem Screenshot-Befund): Pillen werden die Abzeichen selbst (gesperrt als Silhouette, nächstes hervorgehoben, Beschriftung "Tage"); Quest-Kreise mit Häkchen beim Erfüllen deutlich; das Tagessiegel als gemaltes Siegel statt Zahl.
- Hinweise: Optik und Zielbild zuerst über `/design` (Brief nicht nötig, Eckdaten stehen hier); Freischaltung aus `progress.daily.badges` (steht schon), Auswahl im "Aussehen"-Menü wie `cosmetics.js` (fehlender Eintrag = an). Nie Gold, Sterne, Schaden oder Kosten.
- Akzeptanzkriterien:
  - Abzeichen offen, gesperrt und je Stufe gezeichnet (Größen wie die Albtraum-Abzeichen), Desktop und 667x375 lesbar.
  - Jede Belohnung ist im "Aussehen"-Menü an- und abschaltbar, Standard an; Test Freischaltung nach Serie.
  - Alte Spielstände und `?tageskarte` unverändert; keine Test abgeschwächt, `npm test` und e2e grün.

### B-365: Spielstände laden immer zuverlässig (Rest der Steam-Vorbereitung, Mensch 19.12.)
- Status: offen
- Aufwand: S
- Nacht: ja
- Bearbeiter: codex
- Freigabe: Mensch 19.12. (Steam entfällt; diese Anforderung bleibt)
- Idee: Laden darf nie scheitern und nie Fortschritt verlieren. Alle Speicherstellen (`td-progress-v1` Fortschritt und Kosmetik, `td-endless-v1`, Ton und Einstellungen) lesen auch beschädigte, abgeschnittene, alte oder zukünftige Daten ohne Absturz und behalten, was gültig ist. Nur Prüfung und Tests, neues Format oder Export nur, wenn eine Lücke es erzwingt (dann melden, nicht still einbauen).
- Akzeptanzkriterien:
  - Tests für: leerer Speicher, kaputtes JSON, falscher Typ, fehlende Felder (altes Format), unbekannte Felder, Speicher wirft (privater Modus). Gültige Teile bleiben erhalten.
  - Ergebnis in `docs/SPIELSTAND.md` (kurz): Schlüssel, was jeweils passiert, gefundene Lücken. Keine echten Speicherstände ändern, keine Tests abgeschwächt.

### B-338a: Englisch, Teil 1: Text-Schicht und Sprachschalter (Nachtlauf, Mensch 19.12.)
- Status: zurückgestellt (Mensch 19.12.: Englisch erstmal nicht nötig)
- Nacht: nein
- Bearbeiter: codex
- Aufwand: M
- Idee: Erster Schnitt von B-338 (Steam-Grundlage 1). Neue `src/texts.js` mit `de`/`en` und `t('key')` (Rückfall auf Deutsch), Sprache in `progress` gespeichert, Standard nach `navigator.language`, Schalter im Menü. Übersetzt wird nur Schicht 1: HUD, Turm-Panel, Ringmenü (`TARGET_MODE_NAMES`, Turmnamen aus `TOWER_TYPES`), Pausen- und Hauptmenü. Alva-Sätze, Story-Tafeln, Gegner-Erklärungen, Karten-Texte folgen als B-338b ff. (nicht Teil dieses Eintrags). Keine Spiel-Logik, kein Balancing; nur Text-Aufrufe ersetzen.
- Akzeptanzkriterien:
  - `de` und `en` haben dieselben Schlüssel (Test in `tests/`); fehlt ein Schlüssel, Rückfall auf Deutsch.
  - Sprachschalter gespeichert, Wechsel ohne Neuladen; alte Spielstände laden.
  - Deutsche Texte unverändert (bestehende Tests grün, nichts abgeschwächt).
  - Neue Texte nur in `texts.js`; Kommentare bleiben Deutsch, Bezeichner Englisch.
  - `npm test` grün; e2e nur wenn UI-Layout berührt, englische Texte auf 667x375 nicht abgeschnitten.
  - Nie selbst mergen, wenn Einstellungen oder Menü-Layout sich sichtbar ändern (PR zeigen).

### B-338b: Englisch, Teil 2: Einstieg und Erzählerin Alva (Nachtlauf, nach B-338a)
- Status: zurückgestellt (Mensch 19.12.: Englisch erstmal nicht nötig)
- Nacht: nein
- Bearbeiter: codex
- Aufwand: M
- Idee: Texte aus `src/alva-talk.js`, `src/story-talk.js`, `src/tutorial.js`, `src/tutorial-view.js` (Einstieg, Erststart-Hinweise, Gegner-Erklärungen) nach `texts.js` (`de`/`en`). Englischer Ton: warm, kurz, Alva bleibt die Erzählerin; Ihr/Euch wird "you". Keine Logik ändern.
- Akzeptanzkriterien:
  - Schlüsselgleichheit `de`/`en` (Test), Rückfall Deutsch; deutsche Texte unverändert.
  - Bestehende Einstieg- und Tutorial-Tests grün, unverändert.
  - Englische Sprechblasen auf 667x375 nicht abgeschnitten (e2e nur bei Layoutänderung).

### B-338c: Englisch, Teil 3: Karten, Gegner und Menüs (Nachtlauf, nach B-338b)
- Status: zurückgestellt (Mensch 19.12.: Englisch erstmal nicht nötig)
- Nacht: nein
- Bearbeiter: codex
- Aufwand: M
- Idee: Kartennamen, Gegner- und Turm-Beschreibungen, Fähigkeiten (`ABILITIES`), Wellen-Hinweise (`TIP`), Siegel-/Niederlage-Texte, Kartenbuch und Startbildschirm in `src/screens.js` nach `texts.js`. Namen aus `config.js` über Schlüssel statt fester Strings; Werte und Balancing bleiben unberührt.
- Akzeptanzkriterien:
  - Schlüsselgleichheit `de`/`en`; Wächter-Test: keine neuen deutschen Literale in `screens.js` und `config.js`-Namen.
  - `npm test` grün, keine Tests abgeschwächt; Kartenbuch bei 667x375 nicht abgeschnitten.

### B-338d: Englisch, Teil 4: Story-Tafeln Akt I und II, Weltkarte (Nachtlauf, nach B-338c)
- Status: zurückgestellt (Mensch 19.12.: Englisch erstmal nicht nötig)
- Nacht: nein
- Bearbeiter: codex
- Aufwand: M
- Idee: `src/world-story.js` (`WORLD_STORY`, `WORLD_STORY_ACT2`, `WORLD_TURN`, Aktentitel, `SPEAKERS`) und Weltkarten-Beschriftungen nach `texts.js`. Ton und Figuren wie im deutschen Text (Briefe `docs/design/briefs/akt-2-story.md`, `story-stimmen.md`); Eigennamen (Lindenbach, Frostmark, Alva) bleiben.
- Akzeptanzkriterien:
  - Schlüsselgleichheit `de`/`en`; jede Tafel nur einmal automatisch, wie bisher; deutsche Texte unverändert.
  - Längste englische Tafel bei 667x375 lesbar (e2e).
  - Danach B-338 in IDEEN auf `fertig` (Rest: Audio-Sprecher/Store-Texte offen, nicht Teil dieser Einträge).

### B-362: Stufe 3 mit Pfadwahl (konkretisiert B-039)
- Status: offen
- Aufwand: L
- Nacht: ja
- Bearbeiter: codex
- Freigabe: Mensch 19.12. (Ausnahme: `Nacht: ja` trotz Spiel-Logik/Mechanik, ohne vorheriges `/design`; der Mensch hat die Regel für diesen Eintrag ausdrücklich aufgehoben)
- Idee: Beim Aufrüsten auf Stufe 3 wählt der Spieler zwischen heutiger Fähigkeit (Pfad A, `master`) und einem neuen Pfad B, endgültig, für alle fünf Türme. Pfad-Paare, Umfang und Grenzen im Brief `docs/design/briefs/stufe3-verzweigung.md`. Auswahl als zwei Knöpfe im Turm-Menü, Pfad am Turm sichtbar, gleiche Kosten, alle Modi gleich.
- Hinweise für den Bau: Wegen der Größe in Teilen bauen (zuerst Grundgerüst `branches`, Auswahl-Logik und -UI mit einem Turm, dann die übrigen vier; jeder Teil ein eigener PR). Optik des Pfad-Merkmals schlicht aus vorhandenen Aufstiegs-Effekten ableiten, keine neuen Zeichnungen. Werte von Pfad B vorsichtig unter oder gleich Pfad A, Balancing entscheidet der Spieltest des Menschen. Nie selbst mergen: PR bleibt für den Menschen (Spiel-Logik).
- Akzeptanzkriterien:
  - Pfadwahl je Turm in Node getestet (ändert Werte, endgültig, Verkaufswert); alte Spielstände laden.
  - Zwei Knöpfe im Turm-Menü, Pfad am Turm sichtbar, Desktop und Handy lesbar (Screenshot, e2e nur wenn der Browser geht).
  - Keine Tests abgeschwächt, `npm test` grün.

### B-336: Gegner-Buch (Bestiarium) im Menü (aus IDEEN, Mensch 19.12.)
- Status: PR #411 offen, wartet auf den Menschen (19.12.: bereits gebaut)
- Aufwand: M
- Nacht: nein
- Bearbeiter: codex
- Freigabe: Mensch 19.12.
- Idee: Ein Buchrücken im Menü zeigt jeden schon getroffenen Gegner als gemaltes Kärtchen mit Namen, Schwäche und Tipp; nicht gesehene als Schattenriss. Nachschlagen plus Sammelspaß, ohne Schwierigkeitsänderung. Vorbild: Bestiary in `towerdefence-two` (`game/ui/bestiary.gd`).
- Hinweise für den Bau: `progress.seenEnemies` gibt es schon (B-329b), also kein neues Feld. Gegnerzeichnung aus vorhandenen Skins/`render-enemies.js` wiederverwenden. Texte aus den Erklärungen von Alva (`alva-talk.js`).
- Akzeptanzkriterien:
  - Liste aus `ENEMY_TYPES` und Texten, neue Gegner erscheinen ohne weiteren Code; Test.
  - Desktop und 667x375 ohne Scrollen und Abschneiden (e2e).
  - Alte Spielstände bleiben gültig (fehlendes Feld = leer).
