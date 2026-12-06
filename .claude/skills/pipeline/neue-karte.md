# Neue Karte (Checkliste)
Nach `/grillme`-Brief, grauem Weg und Freigabe (siehe CLAUDE.md). Vor dem Bauen und vor dem PR abhaken:
- [ ] **Musik vorab:** Titel vom Menschen laden lassen (CC0), Lizenz in `assets/sounds/LIZENZ.md` eintragen.
- [ ] **Menü-Vorschau** und **Regal-Eintrag** (`MAP_BOOKS` in `config.js`).
- [ ] **Karten-Flags** in `config.js` (Kommentar über `MAPS`): `balanceSkip`/`balanceLike`, `noNightmare`, `noEndless`. Bauplatzzahl der Karte in `tests/painted.test.js` ergänzen.
- [ ] **Balancing-Ausnahmen** nur über Flags, nie Einzelkarten-Annahmen in Tests (B-292: Tests laufen über `MAPS`, eine neue Karte hängt sich ein, ohne alte Tests anzufassen). `npm run test:balance`.
- [ ] **Turmlicht und Reichweitenringe** auf dem Untergrund prüfen (Schnee, Dunkel: bleiben sie lesbar?).
- [ ] **Außenrand** bei 844, 1280, 1920 und 2560 Breite prüfen: `node tools/kontaktbogen.mjs <karte> --out <Ordner>` (Normal und Albtraum, Bogen als HTML; Standard-Ordner `kontaktbogen/`, ignoriert von git).
- [ ] Ledger, Backlog, PR.
