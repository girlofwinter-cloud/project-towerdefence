import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Nur bekannte Werkzeugunterschiede ausnehmen. Inhaltliche Änderungen in beiden Dateien pflegen.
function sharedRules(file) {
  return readFileSync(new URL('../' + file, import.meta.url), 'utf8')
    .replace('Claude Code.', 'Codex.')
    .replaceAll('.claude/skills/', '.agents/skills/')
    .replaceAll('.claude/settings.json', '.codex/config.toml')
    .replaceAll('.claude/', '.codex/')
    .replaceAll('CLAUDE.md', 'AGENTS.md')
    .replace(/^Codex-Hooks aus .*\n\n/m, '');
}

test('Claude und Codex haben dieselben gemeinsamen Projektregeln', () => {
  assert.equal(sharedRules('AGENTS.md'), sharedRules('CLAUDE.md'));
});
