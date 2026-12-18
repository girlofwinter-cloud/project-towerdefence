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


### B-341: Karte Jahrmarkt "Das Fest der letzten Lichter": grauer Weg (Nachtlauf, Mensch 19.12.)
- Status: offen
- Nacht: ja
- Aufwand: M
- Idee: Teil A nach Brief `docs/design/briefs/jahrmarkt.md`: Weg als Schleife um die Mitte (Riesenrad), im Raster, Hindernisse für Zelte/Karussell, mindestens ca. 150 Bauplätze, grauer Weg ohne Optik. Checkliste `.claude/skills/pipeline/neue-karte.md`. Danach Freigabe durch den Menschen, dann designer (nicht Teil dieses Eintrags). Kein Balancing, kein e2e.
- Akzeptanzkriterien:
  - Karte in `config.js` (`MAPS`), Weg zusammenhängend, Start und Ziel am Rand, Weg nur waagerecht/senkrecht, nie ein Symbol.
  - Bauplätze = 280 minus Weg- und Hinderniskacheln, nicht unter ca. 150 (Test).
  - `npm test` grün; nur Testserver, nie selbst mergen.
