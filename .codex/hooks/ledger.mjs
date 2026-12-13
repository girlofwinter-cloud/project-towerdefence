#!/usr/bin/env node
// AUDIT-LOG: protokolliert Codex-Aktionen knapp unter .codex/ledger/.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
const result = spawnSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' });
const root = result.status === 0 ? result.stdout.trim() : process.cwd();
const dir = path.join(root, '.codex', 'ledger');
fs.mkdirSync(dir, { recursive: true });
const args = input.tool_input || {};
const entry = {
  ts: new Date().toISOString(),
  event: input.hook_event_name,
  session: input.session_id,
  agent: input.agent_type || 'main',
  tool: input.tool_name,
  target: args.file_path || (args.command ? String(args.command).slice(0, 200) : undefined),
};
fs.appendFileSync(path.join(dir, 'audit.jsonl'), JSON.stringify(entry) + '\n');
