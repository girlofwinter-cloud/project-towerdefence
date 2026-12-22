#!/bin/bash
# Codex-Bau-Schicht des Nachtlaufs (Mac, launchd 5:15, siehe docs/NACHT.md und .agents/skills/nachtlauf/SKILL.md).
# Eigener Klon (nicht der Arbeitsordner des Menschen): ~/td-codex-bau. Harte Obergrenze 150 Minuten (Ende vor 8:00).
# Aufruf von Hand zum Testen: scripts/nachtlauf-codex.sh
set -u
CLONE="$HOME/td-codex-bau"
LOG="$HOME/Library/Logs/td-nachtlauf-codex.log"
LOCK="/tmp/td-nachtlauf-codex.lock"
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"

mkdir -p "$(dirname "$LOG")"
exec >>"$LOG" 2>&1
echo "=== $(date '+%F %T') Start"

# nie zwei Läufe gleichzeitig
if ! mkdir "$LOCK" 2>/dev/null; then echo "Sperre da, Abbruch"; exit 0; fi
trap 'rmdir "$LOCK"' EXIT

cd "$CLONE" || { echo "Klon fehlt: $CLONE"; exit 1; }
git fetch -q origin || { echo "fetch fehlgeschlagen (kein Netz?)"; exit 1; }
git checkout -q -f main && git reset -q --hard origin/main && git clean -qfd -e node_modules || exit 1
# Solange der Nachtlauf-PR nicht auf main ist: Skill und Übergabe vom Branch holen
if [ ! -f .agents/skills/nachtlauf/SKILL.md ]; then
  git checkout -q origin/agent/nachtlauf -- .agents/skills/nachtlauf docs/NACHT.md tools/raster-weg.mjs 2>/dev/null \
    || { echo "Skill nicht gefunden"; exit 1; }
fi
[ -e node_modules ] || ln -s "$HOME/project-towerdefence/node_modules" node_modules

# aus: schnell beenden, ohne Codex zu starten (spart Kontingent)
if grep -q '^Nachtlauf: aus' docs/NACHT.md; then echo "Nachtlauf: aus"; exit 0; fi

# Vorprüfung ohne KI (spart Kontingent): gibt es unter der Linie --- einen Eintrag mit Status offen UND Nacht: ja (nicht Bearbeiter: claude)?
if ! awk 'function chk(){ if(st&&na&&!bc) f=1 } /^---$/{on=1;next} !on{next} /^### B-/{chk();st=0;na=0;bc=0} /^- Status: offen/{st=1} /^- Nacht: ja/{na=1} /^- Bearbeiter: claude/{bc=1} END{chk();exit !f}' docs/BACKLOG.md; then
  echo "kein Eintrag mit Nacht: ja und offen, Ende ohne Codex"; exit 0
fi

PROMPT='Du bist die Codex-Bau-Schicht des Nachtlaufs (unbeaufsichtigt, niemand beantwortet Rückfragen). Lies .agents/skills/nachtlauf/SKILL.md und AGENTS.md. Führe NUR die Schicht Bau aus (Codex-Lauf). Quelle der Arbeit: Backlog-Einträge unterhalb der Linie --- mit Status offen UND Nacht: ja, ohne Bearbeiter: claude. Auto-freigegebene PRs heißen Auto B-<nr>: <Titel> (Branch agent/auto-<kurzname>). Gibt es keine, beende sofort mit einem Satz, ohne PR und ohne Ledger-Eintrag. Pipeline-Regeln aus .agents/skills/pipeline/SKILL.md gelten, aber nie selbst mergen: nur PR. GitHub: /opt/homebrew/bin/gh funktioniert. Arbeite nur in diesem Ordner.'

# auto_review: .git ist in der Sandbox gesperrt; eine automatische Prüfung entscheidet über Freigaben (ohne Mensch würde alles abgelehnt)
# macOS hat kein timeout; perl-Alarm als Obergrenze (150 Minuten)
perl -e 'alarm 9000; exec @ARGV' codex exec --trust --sandbox workspace-write \
  -c sandbox_workspace_write.network_access=true \
  -c 'approvals_reviewer="auto_review"' \
  -o "$HOME/Library/Logs/td-nachtlauf-codex-letzte.txt" "$PROMPT"
echo "=== $(date '+%F %T') Ende (Exit $?)"
