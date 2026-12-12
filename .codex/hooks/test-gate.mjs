#!/usr/bin/env node
// QUALITÄTS-GATE (Stop): führt npm test nach relevanten Projektänderungen aus.
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
if (input.stop_hook_active) process.exit(0);
const result = spawnSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' });
const root = result.status === 0 ? result.stdout.trim() : process.cwd();
const status = spawnSync('git', ['status', '--porcelain', '--', 'src', 'tests', 'index.html', 'style.css'], { cwd: root, encoding: 'utf8' });
if (status.status === 0 && !status.stdout.trim()) process.exit(0);
const test = spawnSync('npm', ['test', '--silent'], { cwd: root, encoding: 'utf8' });
if (test.status !== 0) {
  console.error('TEST-GATE: npm test schlägt fehl. Behebe das, bevor du abschließt.\n' + (test.stdout || '').slice(-1500));
  process.exit(2);
}
process.exit(0);
