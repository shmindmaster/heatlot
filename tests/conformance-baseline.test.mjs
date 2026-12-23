import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { baselineEntries, compareBaseline, fileAtRef, grownEntries, runProblems } from '../scripts/conformance-mcp.mjs';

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

test('a run fails on a tool failure and on a scenario record that does not match', () => {
  assert.deepEqual(runProblems({ code: 0, ran: ['ping'], recorded: ['ping'] }), []);
  assert.deepEqual(runProblems({ code: 1, ran: ['ping'], recorded: ['ping'] }), ['the conformance tool exited with 1']);
  const drift = runProblems({ code: 0, ran: ['ping', 'caching'], recorded: ['ping', 'gone'] });
  assert.equal(drift.length, 1);
  assert.match(drift[0], /caching ran but is not recorded; gone is recorded but did not run/);
});

test('a baseline line the check cannot read is refused, not skipped', () => {
  assert.deepEqual(baselineEntries(BASE.replaceAll('\n', '\r\n')), baselineEntries(BASE));
  for (const line of ['  - !!str tools-list:tools-list # x', '  -\n    tools-list:tools-list', 'server: [tools-list:tools-list]', '  - "tools-list:tools-list"', '- tools-list:tools-list', '  - &a tools-list']) {
    assert.throws(() => baselineEntries(`${BASE}${line}\n`), /unsupported baseline line/, line);
  }
});

test('compareBaseline judges growth by the scenarios the base branch recorded', () => {
  const base = {
    'mcp-servers/demo/src/server.mjs': '',
    'mcp-servers/demo/conformance/r1.yml': BASE,
    'mcp-servers/conformance-scenarios.json': JSON.stringify({ r1: ['prompts-list', 'resources-list', 'tools-list'] }),
  };
  const compare = (current, files = base, revision = 'r1') => compareBaseline({ name: 'demo', revision, current, readBase: (rel) => files[rel] ?? null });
  const check = (...args) => compare(...args).problem;
  const regression = `${BASE}  - tools-list:tools-list # regression\n`;
  assert.equal(check(BASE), null);
  assert.equal(check(`${BASE}  - caching:prompts-hint # new scenario\n`), null);
  assert.match(check(regression), /baseline grew \(tools-list:tools-list\)/);
  const { 'mcp-servers/demo/conformance/r1.yml': _, ...withoutBaseline } = base;
  assert.match(check(regression, withoutBaseline), /baseline grew/, 'a deleted baseline cannot come back with old scenarios');
  const { 'mcp-servers/conformance-scenarios.json': __, ...withoutRecord } = base;
  assert.match(check(`${BASE}  - caching:prompts-hint # x\n`, withoutRecord), /baseline grew/, 'no record on the base branch: nothing may be added');
  assert.deepEqual(compare(regression, base, 'r2'), { compared: true, problem: null }, 'a protocol revision new to the base branch starts its own baseline');
  assert.match(check('server:\n  - tools-list # whole scenario\n', base, 'r2'), /baseline grew/, 'even then, only single checks may be listed');
  assert.match(check(regression, { ...base, 'mcp-servers/conformance-scenarios.json': '{}' }), /baseline grew/, 'a revision with a baseline is not new, even if its record is gone');
  assert.deepEqual(compare(regression, {}), { compared: false, problem: null }, 'a new server is reported as not compared');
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
