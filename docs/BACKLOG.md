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

## Steam – zuerst eine offline spielbare Windows-Demo

B-344 bis B-351 sind unabhängige Doku-Aufträge für den Nachtlauf. B-352 bis B-361 sind gesperrte Etappen. Vor dem Öffnen Voraussetzungen prüfen und größere Etappen in einzelne Änderungen aufteilen. Optionale Funktionen sind keine Release-Bedingung.

### B-344: Steam – Desktop und Offline-Betrieb prüfen
- Status: offen
- Aufwand: M
- Nacht: ja
- Bearbeiter: codex
- Idee: In docs/STEAM-AUDIT.md Startpfad, Netzwerkzugriffe, Assets, Vollbild und Testwerkzeuge mit Codefundstellen erfassen.
- Akzeptanzkriterien:
  - Je Befund vorhandene Funktion, Lücke und reproduzierbaren Prüfschritt angeben. Ungetestetes kennzeichnen.

### B-345: Steam – Windows-Technik auswählen helfen
- Status: offen
- Aufwand: M
- Nacht: ja
- Bearbeiter: codex
- Idee: In docs/STEAM.md Electron und mindestens eine Alternative für das bestehende Canvas-Spiel vergleichen.
- Akzeptanzkriterien:
  - Offline-Start, Browser-Parität, Build auf Mac/Windows, Updates, Steam-Anbindung und neue Abhängigkeiten mit Quellen dokumentieren. Entscheidungsvorlage ohne Installation.

### B-346: Steam – Spielstände absichern helfen
- Status: offen
- Aufwand: M
- Nacht: ja
- Bearbeiter: codex
- Idee: In docs/STEAM-SAVES.md Speicherorte, Schlüssel und Fehlerfälle von Fortschritt, Kosmetik und Einstellungen erfassen.
- Akzeptanzkriterien:
  - Testfälle für Neustart, Update, beschädigte Daten, Sicherung und Cloud-Konflikt angeben. Keine echten Speicherstände ändern.

### B-347: Steam – Weg zur Demo planen
- Status: offen
- Aufwand: M
- Nacht: ja
- Bearbeiter: codex
- Idee: In docs/STEAM-ROADMAP.md die folgenden Etappen über B-Nummern verknüpfen, auch wenn sie bereits archiviert sind.
- Akzeptanzkriterien:
  - Für Windows-Demo, Steam-Test und Veröffentlichung jeweils Voraussetzungen, Abnahmekriterien und Entscheidungen des Menschen nennen.

### B-348: Steam – Erste Spielrunde prüfen
- Status: offen
- Aufwand: M
- Nacht: ja
- Bearbeiter: codex
- Idee: In docs/STEAM-PLAYTEST.md den Weg vom frischen Profil über die Wiese bis zur nächsten Karte dokumentieren.
- Akzeptanzkriterien:
  - Tutorial, Menüs, Fortschritt, Gegner- und Turmtexte, Lesbarkeit und Barrieren prüfen. Beobachtungen von offenen menschlichen Spieltests trennen.

### B-349: Steam – Englisch vorbereiten
- Status: offen
- Aufwand: M
- Nacht: ja
- Bearbeiter: codex
- Idee: Für B-338 in docs/STEAM-TEXTE.md sichtbare Texte nach Modul und Bildschirm inventarisieren.
- Akzeptanzkriterien:
  - Dynamische Texte, Platzhalter und mögliche Überläufe mit Beispielen und Testgrößen aufführen. Übersetzungsumfang bleibt offen.

### B-350: Steam – Rechtenachweise sammeln
- Status: offen
- Aufwand: M
- Nacht: ja
- Bearbeiter: codex
- Idee: In docs/STEAM-ASSETS.md Bilder, Musik, Sounds und Schriften mit vorhandenen Herkunftsbelegen erfassen.
- Akzeptanzkriterien:
  - Unbekannte Rechte, KI-Anteile sowie offene Bild- und Markenrecherche markieren. Keine Freigaben vermuten oder Dateien hochladen.

### B-351: Steam – Store und Release vorbereiten
- Status: offen
- Aufwand: M
- Nacht: ja
- Bearbeiter: codex
- Idee: In docs/STEAM-RELEASE.md anhand aktueller Steamworks-Quellen eine Checkliste mit Prüfdatum erstellen.
- Akzeptanzkriterien:
  - Konto, Inhaltsfragebogen inklusive KI, Demo, Store-Grafiken, Trailer, Screenshots, Systemanforderungen, Build und beide Reviews abdecken. Keine Einreichung.

### B-352: Steam – Offline-Windows-Build
- Status: blockiert
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach menschlicher Technikwahl und Freigabe der Abhängigkeiten aus B-345 ein reproduzierbares Paket bauen.
- Akzeptanzkriterien:
  - Start auf sauberem Windows ohne Entwicklungsumgebung und Internet nachweisen. Testseite und interne Werkzeuge ausschließen, Browser-Version prüfen.

### B-353: Steam – Desktop-Bedienung
- Status: blockiert
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-352 Fenster, Vollbild, Auflösung, Grafikoptionen, Pause, Fortsetzen und Beenden gegen den Bestand prüfen und Lücken einzeln umsetzen.
- Akzeptanzkriterien:
  - Wechsel während einer Partie, Fokusverlust und Neustart mit gespeicherten Einstellungen testen.

### B-354: Steam – Lokale Spielstände
- Status: blockiert
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-346 und B-352 Speicherformat und Migration abstimmen, Sicherung und Wiederherstellung einbauen.
- Akzeptanzkriterien:
  - Fortschritt nach Update und Wiederherstellung anhand von Testprofilen belegen.

### B-355: Steam – Demo abnehmen
- Status: blockiert
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-348 und B-352 bis B-354 Demo-Umfang festlegen und Befunde einzeln abarbeiten. Englisch über B-338 nach /grillme.
- Akzeptanzkriterien:
  - Externen Erstspieltest und Leistung bei großen Wellen mit Hardwareangaben dokumentieren. Blockierende Fehler vor Demo-Freigabe beheben.

### B-356: Steam – Steam-Start und Overlay
- Status: blockiert
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach Demo-Abnahme, App-ID und Freigabe der Integration einen privaten Testbuild vorbereiten.
- Akzeptanzkriterien:
  - Installation, Start, Overlay, Offline-Verhalten und Update über Steam protokollieren.

### B-357: Steam – Steam Cloud
- Status: blockiert
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-354 und B-356 synchronisierte Dateien und Konfliktverhalten abstimmen.
- Akzeptanzkriterien:
  - Zwei Geräte, Offline-Fortschritt und Konflikt mit gesicherten Testprofilen prüfen.

### B-358: Steam – Erfolge und Langzeitziele
- Status: blockiert
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach /grillme Herausforderungen, Meisterschaftsziele, Geheimnisse, Belohnungen und besondere Modi priorisieren. B-336, B-342 und B-343 einbeziehen.
- Akzeptanzkriterien:
  - Optionale Ideen getrennt festhalten. Für gewählte Steam-Erfolge Auslöser und einmalige Vergabe definieren, Umsetzung separat freigeben.

### B-359: Steam – Controller und Steam Deck
- Status: blockiert
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-356 Zielgeräte festlegen und Bedienung prüfen.
- Akzeptanzkriterien:
  - Menüs, Turmplatzierung, Fähigkeiten, Pause und Lesbarkeit auf Zielgerät dokumentieren. Ranglisten und Workshop separat als spätere Optionen bewerten.

### B-360: Steam – Store-Auftritt
- Status: blockiert
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-350 und B-351 Name und Positionierung abstimmen, Texte DE/EN, Icon, Kapselgrafiken, Spielszenen und Trailer vorbereiten.
- Akzeptanzkriterien:
  - Nur belegte Funktionen zeigen, Material und Rechte vom Menschen abnehmen lassen. Gestaltung nach Brief.

### B-361: Steam – Veröffentlichung
- Status: blockiert
- Aufwand: L
- Nacht: nein
- Bearbeiter: codex
- Idee: Nach B-355, B-356 und B-360 die Checkliste B-351 mit dem Menschen durchgehen.
- Akzeptanzkriterien:
  - Systemanforderungen durch Messungen belegen, zugesagte Funktionen prüfen, Store- und Build-Freigabe dokumentieren. Preis, Konto und Veröffentlichung entscheidet der Mensch.

### B-338a: Englisch, Teil 1: Text-Schicht und Sprachschalter (Nachtlauf, Mensch 19.12.)
- Status: offen
- Nacht: ja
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
- Status: offen (erst nach B-338a auf main)
- Nacht: ja
- Bearbeiter: codex
- Aufwand: M
- Idee: Texte aus `src/alva-talk.js`, `src/story-talk.js`, `src/tutorial.js`, `src/tutorial-view.js` (Einstieg, Erststart-Hinweise, Gegner-Erklärungen) nach `texts.js` (`de`/`en`). Englischer Ton: warm, kurz, Alva bleibt die Erzählerin; Ihr/Euch wird "you". Keine Logik ändern.
- Akzeptanzkriterien:
  - Schlüsselgleichheit `de`/`en` (Test), Rückfall Deutsch; deutsche Texte unverändert.
  - Bestehende Einstieg- und Tutorial-Tests grün, unverändert.
  - Englische Sprechblasen auf 667x375 nicht abgeschnitten (e2e nur bei Layoutänderung).

### B-338c: Englisch, Teil 3: Karten, Gegner und Menüs (Nachtlauf, nach B-338b)
- Status: offen (erst nach B-338b auf main)
- Nacht: ja
- Bearbeiter: codex
- Aufwand: M
- Idee: Kartennamen, Gegner- und Turm-Beschreibungen, Fähigkeiten (`ABILITIES`), Wellen-Hinweise (`TIP`), Siegel-/Niederlage-Texte, Kartenbuch und Startbildschirm in `src/screens.js` nach `texts.js`. Namen aus `config.js` über Schlüssel statt fester Strings; Werte und Balancing bleiben unberührt.
- Akzeptanzkriterien:
  - Schlüsselgleichheit `de`/`en`; Wächter-Test: keine neuen deutschen Literale in `screens.js` und `config.js`-Namen.
  - `npm test` grün, keine Tests abgeschwächt; Kartenbuch bei 667x375 nicht abgeschnitten.

### B-338d: Englisch, Teil 4: Story-Tafeln Akt I und II, Weltkarte (Nachtlauf, nach B-338c)
- Status: offen (erst nach B-338c auf main)
- Nacht: ja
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

### B-363: Tagesbelohnung mit Serie (Idee aus Realm Rewind, Mensch 19.12.)
- Status: offen
- Aufwand: S
- Bearbeiter: claude
- Freigabe: Mensch 19.12.
- Idee: Wer das Spiel an einem neuen Tag öffnet, kann einmal "abholen" und erhöht seine Tagesserie. Pro Kalenderwoche wird ein verpasster Tag verziehen (Schutz), eine längere Lücke setzt auf Tag 1 zurück. Meilensteine bei 3, 7, 14 und 30 Tagen als Abzeichen. Bewusst **ohne Spielvorteil** (kein Gold, keine Sterne): reine Sammel- und Rückkehr-Belohnung, damit nichts am Balancing hängt. Vorlage zum Nachlesen: Repo `towerdefence-two`, `sim/meta/daily_rewards.gd` und `docs/DECISIONS.md` ("Daily return loop").
- Hinweise für den Bau: reine Logik in neuer Datei `src/daily.js` (kein DOM), Datum als UTC-Tag `YYYY-MM-DD` hineinreichen (testbar), Speicherung als neues Feld in `progress.js`. Anzeige schlicht: kleine Karte beim Start der Startseite, einmal pro Sitzung, in `screens.js`.
- Akzeptanzkriterien:
  - Abholen zahlt nur, wenn Heute > letzter Tag (Uhr zurückstellen bringt nichts); Test.
  - Serie: +1 am Folgetag, ein verpasster Tag je Woche verziehen, längere Lücke setzt zurück; Tests.
  - Alte Spielstände laden (fehlendes Feld = keine Serie); Test Speichern/Laden.
  - Karte lesbar bei Desktop und 667x375, ohne Scrollen.

### B-364: Tagesquests (Idee aus Realm Rewind, Mensch 19.12.)
- Status: offen
- Aufwand: S
- Bearbeiter: claude
- Freigabe: Mensch 19.12. (nach B-363, nutzt dessen Datums-Logik)
- Idee: Je Tag drei kleine Ziele aus einer festen Liste (z. B. "Gewinne eine Karte", "Wirf 5-mal Meteor", "Erreiche Welle 10"). Auswahl deterministisch aus dem Datum. Fortschritt zählt aus vorhandenen Spielereignissen. Belohnung ohne Spielvorteil: ein Tagessiegel je Tag, an dem alle drei erfüllt sind, mit Zähler. Nur Ziele, die ohne Endlos-Modus (gesperrt) und ohne Spiel-Logik-Änderung erreichbar sind.
- Hinweise für den Bau: Liste `DAILY_QUESTS` in `src/config.js` (nur dieser Eintrag am Balancing-Ort, keine Spielwerte ändern), Zähl-Logik in `src/daily.js`, Ereignisse nur lesen. Keine Änderung an `game.js`; fehlt ein Ereignis, das Ziel weglassen.
- Akzeptanzkriterien:
  - Gleiche Datum gleiche Quests, anderes Datum andere; Test.
  - Fortschritt je Datum gespeichert, am neuen Tag zurückgesetzt; Test Speichern/Laden.
  - Anzeige der drei Ziele auf derselben Karte wie B-363; lesbar bei Desktop und 667x375.

### B-336: Gegner-Buch (Bestiarium) im Menü (aus IDEEN, Mensch 19.12.)
- Status: offen
- Aufwand: M
- Nacht: ja
- Bearbeiter: codex
- Freigabe: Mensch 19.12.
- Idee: Ein Buchrücken im Menü zeigt jeden schon getroffenen Gegner als gemaltes Kärtchen mit Namen, Schwäche und Tipp; nicht gesehene als Schattenriss. Nachschlagen plus Sammelspaß, ohne Schwierigkeitsänderung. Vorbild: Bestiary in `towerdefence-two` (`game/ui/bestiary.gd`).
- Hinweise für den Bau: `progress.seenEnemies` gibt es schon (B-329b), also kein neues Feld. Gegnerzeichnung aus vorhandenen Skins/`render-enemies.js` wiederverwenden. Texte aus den Erklärungen von Alva (`alva-talk.js`).
- Akzeptanzkriterien:
  - Liste aus `ENEMY_TYPES` und Texten, neue Gegner erscheinen ohne weiteren Code; Test.
  - Desktop und 667x375 ohne Scrollen und Abschneiden (e2e).
  - Alte Spielstände bleiben gültig (fehlendes Feld = leer).
