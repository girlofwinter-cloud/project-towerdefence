# PR vom Mac aus erstellen

Auf einem frischen agent/-Branch mit aktuellem main die gewünschten Dateien einzeln mit git add vormerken, den Diff prüfen und die Pipeline-Tests ausführen. Für einen neuen PR im Projektstamm:

```sh
node scripts/pr.mjs "Titel" "Beschreibung und Testergebnis"
```

Der Befehl erzeugt Commit, Push und PR. Der PR bleibt offen. Bei einem Fehler nach dem Commit den Stand prüfen und den fehlenden Schritt separat nachholen.

Nur für bereits zum Merge freigegebene, reine Markdown-Änderungen unter docs/ kann man ausdrücklich `--doku-merge` anhängen. Alle Freigaberegeln der Pipeline gelten weiterhin. Nie für automatisch freigegebene Nachtaufgaben oder PRs mit menschlicher Abnahme verwenden.

Der lokale Prozess muss bis zum Merge weiterlaufen. Er fragt bis zu 60 Mal den CI-Lauf und die PR-Checks ab. Bei geändertem main oder PR-Stand, Konflikten oder ausbleibendem Erfolg bleibt der Merge zur Prüfung offen. Der Befehl wechselt danach nicht den Branch. GitHub Auto-Merge und Repository-Einstellungen bleiben unverändert.
