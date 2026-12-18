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


### B-338a: Englisch, Teil 1: Text-Schicht und Sprachschalter (Nachtlauf, Mensch 19.12.)
- Status: offen
- Nacht: ja
- Aufwand: M
- Idee: Erster Schnitt von B-338 (Steam-Grundlage 1). Neue `src/texts.js` mit `de`/`en` und `t('key')` (Rückfall auf Deutsch), Sprache in `progress` gespeichert, Standard nach `navigator.language`, Schalter im Menü. Übersetzt wird nur Schicht 1: HUD, Turm-Panel, Ringmenü (`TARGET_MODE_NAMES`, Turmnamen aus `TOWER_TYPES`), Pausen- und Hauptmenü. Alva-Sätze, Story-Tafeln, Gegner-Erklärungen, Karten-Texte folgen als B-338b ff. (nicht Teil dieses Eintrags). Keine Spiel-Logik, kein Balancing; nur Text-Aufrufe ersetzen.
- Akzeptanzkriterien:
  - `de` und `en` haben dieselben Schlüssel (Test in `tests/`); fehlt ein Schlüssel, Rückfall auf Deutsch.
  - Sprachschalter gespeichert, Wechsel ohne Neuladen; alte Spielstände laden.
  - Deutsche Texte unverändert (bestehende Tests grün, nichts abgeschwächt).
  - Neue Texte nur in `texts.js`; Kommentare bleiben Deutsch, Bezeichner Englisch.
  - `npm test` grün; e2e nur wenn UI-Layout berührt, englische Texte auf 667x375 nicht abgeschnitten.
  - Nie selbst mergen, wenn Einstellungen oder Menü-Layout sich sichtbar ändern (PR zeigen).
