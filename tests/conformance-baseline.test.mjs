import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { baselineEntries, fileAtRef, grownEntries, scenarioDrift } from '../scripts/conformance-mcp.mjs';

const BASE = [
  '# expected failures',
  'server:',
  '  - prompts-list:prompts-list # failure: capability not offered',
  '  - resources-list:resources-list # failure: capability not offered',
  '',
].join('\n');

test('baselineEntries reads scenario:check ids and ignores comments', () => {
  assert.deepEqual(baselineEntries(BASE), ['prompts-list:prompts-list', 'resources-list:resources-list']);
});

test('a baseline that shrinks passes the shrink-only rule', () => {
  const shrunk = BASE.replace(/.*resources-list.*\n/, '');
  assert.deepEqual(grownEntries(shrunk, BASE), []);
});

test('a baseline that grows is caught, naming the added entry', () => {
  const grown = `${BASE}  - tools-list:tools-list # hiding a regression\n`;
  assert.deepEqual(grownEntries(grown, BASE), ['tools-list:tools-list']);
});

test('an entry may be added only for a scenario the base branch never ran', () => {
  const ran = ['prompts-list', 'resources-list', 'tools-list'];
  const grown = `${BASE}  - tools-list:tools-list # regression\n  - caching:prompts-hint # new scenario\n  - brand-new # whole scenario\n`;
  assert.deepEqual(grownEntries(grown, BASE, ran), ['brand-new', 'tools-list:tools-list']);
  assert.deepEqual(grownEntries(grown, BASE), ['brand-new', 'caching:prompts-hint', 'tools-list:tools-list'], 'no record on the base branch: nothing may be added');
});

test('scenarioDrift names scenarios missing from the record and from the run', () => {
  assert.deepEqual(scenarioDrift(['ping'], ['ping']), []);
  assert.deepEqual(scenarioDrift(['ping', 'gone'], ['ping', 'caching']), ['caching ran but is not recorded', 'gone is recorded but did not run']);
});

test('the base is read from a checkout owned by another user, and an unreadable ref throws', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'heatlot-baseline-'));
  const saved = { ...process.env };
  try {
    const git = (...args) => execFileSync('git', ['-C', root, '-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', ...args], { stdio: 'pipe' });
    git('init', '-q');
    writeFileSync(path.join(root, 'base.yml'), BASE);
    git('add', '.');
    git('commit', '-qm', 'base');
    // What git sees in Docker: a checkout owned by the host user and no safe.directory setting.
    const empty = path.join(root, 'empty.gitconfig');
    writeFileSync(empty, '');
    Object.assign(process.env, { GIT_TEST_ASSUME_DIFFERENT_OWNER: '1', GIT_CONFIG_GLOBAL: empty, GIT_CONFIG_NOSYSTEM: '1' });
    assert.throws(() => git('show', 'HEAD:base.yml'), /dubious ownership/);
    assert.equal(fileAtRef('HEAD', 'base.yml', root), BASE);
    assert.equal(fileAtRef('HEAD', 'absent.yml', root), null);
    assert.throws(() => fileAtRef('origin/missing', 'base.yml', root), /cannot read origin\/missing/);
  } finally {
    for (const key of ['GIT_TEST_ASSUME_DIFFERENT_OWNER', 'GIT_CONFIG_GLOBAL', 'GIT_CONFIG_NOSYSTEM']) {
      if (saved[key] === undefined) delete process.env[key]; else process.env[key] = saved[key];
    }
    rmSync(root, { recursive: true, force: true });
  }
});

test('every baselined scenario is in the recorded scenario list', () => {
  const recorded = JSON.parse(readFileSync(new URL('../mcp-servers/conformance-scenarios.json', import.meta.url), 'utf8'));
  for (const server of ['heatlot', 'kestrel-foundry-data']) {
    for (const rev of ['2026-07-28', '2025-11-25']) {
      const entries = baselineEntries(readFileSync(new URL(`../mcp-servers/${server}/conformance/${rev}.yml`, import.meta.url), 'utf8'));
      assert.deepEqual(entries.filter((id) => !recorded[rev].includes(id.split(':')[0])), [], `${server} ${rev}`);
    }
  }
});

test('the committed baselines only list features the server does not offer', () => {
  for (const [server, rev] of ['heatlot', 'kestrel-foundry-data'].flatMap((s) => ['2026-07-28', '2025-11-25'].map((r) => [s, r]))) {
    const text = readFileSync(new URL(`../mcp-servers/${server}/conformance/${rev}.yml`, import.meta.url), 'utf8');
    const lines = text.split('\n').filter((l) => l.startsWith('  - '));
    assert.ok(lines.length > 0, `${rev} baseline is empty`);
    for (const line of lines) {
      assert.match(line, /# (failure|warning): /, `${rev}: every entry carries a reason: ${line}`);
      assert.doesNotMatch(line, /^ {2}- tools-list:|dns-rebinding|server-initialize|ping:/, `${rev}: a core check must never be baselined: ${line}`);
    }
  }
});
