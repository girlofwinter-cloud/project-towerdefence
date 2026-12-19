import test from 'node:test';
import assert from 'node:assert/strict';
import { canMerge, ready } from '../scripts/pr.mjs';

test('Nur manuell freigegebene Doku-Branches kommen für den Merge infrage', () => {
  const docs = ['docs/BACKLOG.md'];
  assert.ok(canMerge('agent/docs', docs, 'Plan'));
  for (const branch of ['main', 'agent/auto-plan'])
    assert.equal(canMerge(branch, docs, 'Plan'), false);
  for (const path of ['src/main.js', '.github/workflows/ci.yml', 'docs/test.html'])
    assert.equal(canMerge('agent/docs', [...docs, path], 'Plan'), false);
  assert.equal(canMerge('agent/docs', docs, 'Auto B-1'), false);
});

test('Vollständiger CI-Lauf und Pflichtprüfungen müssen erfolgreich sein', () => {
  const checks = ['changes', 'unit', 'Cloudflare Pages'].map(name => ({ name, conclusion: 'SUCCESS' }));
  const runs = [{ conclusion: 'success' }];
  assert.ok(ready(runs, [...checks, { name: 'e2e', conclusion: 'SKIPPED' }]));
  assert.equal(ready([], checks), false);
  assert.equal(ready([{ conclusion: 'failure' }], checks), false);
  assert.equal(ready(runs, checks.slice(1)), false);
  for (const conclusion of ['FAILURE', null, 'CANCELLED'])
    assert.equal(ready(runs, [...checks, { name: 'e2e (1)', conclusion }]), false);
});
