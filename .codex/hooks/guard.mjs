#!/usr/bin/env node
// GUARDRAIL (PreToolUse): blockiert riskante Shell-Befehle und Änderungen an geschützten Projektregeln.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
const tool = input.tool_name;
const args = input.tool_input || {};
const rootResult = spawnSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' });
const root = rootResult.status === 0 ? rootResult.stdout.trim() : process.cwd();
const protectedPaths = [
  /^\.claude\/settings(?:\.|$)/, /^\.claude\/hooks\//,
  /^\.codex\/config\.toml$/, /^\.codex\/hooks\//,
  /^\.github\/workflows\//, /^AGENTS\.md$/, /^\.env(?:\.|$)/,
];
const badCommands = [
  [/git\s+push\b[^|;&]*(--force|-f\b|--force-with-lease)/, 'Force-Push ist verboten'],
  [/git\s+push\b[^|;&]*\b(origin\s+)?(HEAD:)?(main|master)\b/, 'Direkt auf main pushen ist verboten - nutze einen Branch agent/<name>'],
  [/git\s+reset\s+--hard/, 'git reset --hard vernichtet Arbeit'],
  [/rm\s+-[a-z]*r[a-z]*f?\s+(\/|~|\$HOME|\.\.?\s|\.\.?$|\*)/, 'Gefährliches rekursives Löschen'],
  [/(curl|wget)[^|]*\|\s*(ba)?sh/, 'Skripte aus dem Netz direkt ausführen ist verboten'],
  [/npm\s+(install|i|add)\s+(?!--no-save\s+playwright)\S/, 'Neue Abhängigkeiten nur nach Rückfrage'],
  [/(sed|tee|cp|mv|rm)\b[^|;&]*(\.codex\/(config\.toml|hooks)|\.claude\/(settings|hooks)|\.github\/workflows|AGENTS\.md)/, 'Geschützte Projektdateien dürfen nicht per Shell geändert werden'],
];
function deny(reason) { console.error(`GUARDRAIL: ${reason}`); process.exit(2); }

if (tool === 'Bash') {
  const command = args.command || '';
  for (const [pattern, reason] of badCommands) if (pattern.test(command)) deny(reason);
}
if (tool === 'apply_patch') {
  const patch = String(args.command || '');
  const paths = [...patch.matchAll(/^\*\*\* (?:Update|Add|Delete) File:\s*(.+)$/gm)].map((m) => m[1].trim());
  for (const rel of paths) if (protectedPaths.some((pattern) => pattern.test(rel))) deny(`${rel} ist geschützt und darf nur ein Mensch ändern.`);
  if (!paths.length && /(^|\/)\.env(?:\.|$)/m.test(patch)) deny('.env-Dateien dürfen nicht angefasst werden.');
}
process.exit(0);
