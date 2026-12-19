// Nur nach Diff-Prüfung und Freigabe gemäß Pipeline aufrufen.
import { execFileSync } from 'node:child_process';
import { setTimeout as wait } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

const run = (file, ...args) => execFileSync(file, args, { encoding: 'utf8' }).trim();
const git = (...args) => run('git', ...args);
const gh = (...args) => run('/opt/homebrew/bin/gh', ...args);

export function canMerge(branch, paths, title) {
  return branch.startsWith('agent/') && !branch.startsWith('agent/auto-') &&
    !/^Auto\b/i.test(title) && paths.length > 0 &&
    paths.every(path => /^docs\/[\w./-]+\.md$/.test(path));
}

export function ready(runs, checks) {
  const latest = runs[0];
  return latest?.conclusion === 'success' &&
    ['changes', 'unit', 'Cloudflare Pages'].every(name =>
      checks.some(check => check.name === name && check.conclusion === 'SUCCESS')) &&
    checks.every(check => ['SUCCESS', 'SKIPPED'].includes(check.conclusion));
}

async function main([title, body, mode]) {
  if (!title || !body || (mode && mode !== '--doku-merge') || process.argv.length > 5)
    throw Error('node scripts/pr.mjs "Titel" "PR-Text" [--doku-merge]');
  const branch = git('branch', '--show-current');
  if (!branch.startsWith('agent/')) throw Error('Nur auf agent/-Branches.');
  git('fetch', 'origin', 'main');
  const base = git('rev-parse', 'FETCH_HEAD');
  git('merge-base', '--is-ancestor', base, 'HEAD');
  const staged = git('diff', '--cached', '--name-only', '-z');
  if (!staged) throw Error('Keine vorgemerkten Dateien.');
  git('diff', '--cached', '--check');
  const paths = git('diff', '--cached', '--no-renames', '--name-only', '-z', base).split('\0').filter(Boolean);
  if (mode && !canMerge(branch, paths, title)) throw Error('Nur freigegebene Markdown-Dokumentation.');
  git('commit', '-m', title);
  const sha = git('rev-parse', 'HEAD');
  git('push', '-u', 'origin', branch);
  const url = gh('pr', 'create', '--base', 'main', '--head', branch, '--title', title, '--body', body);
  console.log(url);
  if (!mode) return;
  const files = git('diff', '--no-renames', '--name-only', '-z', base, sha).split('\0').filter(Boolean);
  if (!canMerge(branch, files, title)) throw Error('Commit prüfen.');
  for (let attempt = 0; attempt < 60; attempt++) {
    await wait(5000);
    const pr = JSON.parse(gh('pr', 'view', url, '--json', 'headRefOid,baseRefOid,baseRefName,state,isDraft,mergeable,statusCheckRollup'));
    if (pr.headRefOid !== sha || pr.baseRefOid !== base || pr.baseRefName !== 'main' ||
        pr.state !== 'OPEN' || pr.isDraft || pr.mergeable === 'CONFLICTING') break;
    const runs = JSON.parse(gh('run', 'list', '--workflow', 'ci.yml', '--event', 'pull_request',
      '--branch', branch, '--commit', sha, '--limit', '1', '--json', 'conclusion'));
    if (runs[0]?.conclusion && runs[0].conclusion !== 'success') break;
    if (pr.mergeable === 'MERGEABLE' && ready(runs, pr.statusCheckRollup)) {
      gh('pr', 'merge', url, '--merge', '--match-head-commit', sha);
      console.log('Merge ausgeführt.');
      return;
    }
  }
  throw Error('Kein Merge. PR und Prüfungen kontrollieren.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await main(process.argv.slice(2));
