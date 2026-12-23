#!/usr/bin/env node
/**
 * npm run conformance:mcp — protocol conformance for the kestrel-foundry-data MCP server.
 *
 * Starts the server in its loopback HTTP mode and runs @modelcontextprotocol/conformance against
 * it twice: at revision 2026-07-28 and at 2025-11-25 (the dual-era path). Each run uses a committed
 * expected-failures baseline, mcp-servers/kestrel-foundry-data/conformance/<revision>.yml.
 *
 * The baseline may only shrink:
 *   - a failure not in the baseline fails the run (the conformance tool enforces this);
 *   - an entry the base branch did not list fails the run here, so a regression cannot be "fixed"
 *     by writing it into the baseline. The base is BASELINE_REF (default origin/main); a ref that
 *     cannot be read fails the run, because a comparison that did not happen is not a pass.
 *
 * The one exception is a scenario the base branch never ran, which only a new version of the
 * conformance tool can bring. mcp-servers/conformance-scenarios.json records the scenarios each
 * revision runs. It must match the actual run, and an entry may be added only for a scenario
 * missing from the base branch's copy. After a tool upgrade, rewrite it with --record-scenarios.
 *
 * Offline after npm install: the conformance tool is a pinned devDependency, not an npx download.
 * Exit 0 when both revisions pass against their baselines, 1 otherwise.
 */
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Every MCP server in the repo, each with its own committed baselines in <server>/conformance/.
const SERVERS = ['heatlot', 'kestrel-foundry-data'];
const serverPath = (name) => path.join(REPO_ROOT, 'mcp-servers', name, 'src', 'server.mjs');
const baselineDir = (name) => path.join(REPO_ROOT, 'mcp-servers', name, 'conformance');
const CONFORMANCE = path.join(REPO_ROOT, 'node_modules', '@modelcontextprotocol', 'conformance', 'dist', 'index.js');
const REVISIONS = ['2026-07-28', '2025-11-25'];
const BASELINE_REF = process.env.BASELINE_REF ?? 'origin/main';
const SCENARIOS_PATH = 'mcp-servers/conformance-scenarios.json';

/** Scenario ids listed in a baseline YAML (a flat list under any key, or a top-level list). */
export function baselineEntries(text) {
  return text.split('\n')
    .map((line) => line.match(/^\s*-\s*["']?([^"'#\s]+)["']?\s*(#.*)?$/))
    .filter(Boolean)
    .map((m) => m[1])
    .sort();
}

/**
 * Entries in `current` that `base` did not list: a growing baseline. Empty when it only shrank.
 * With `baseScenarios` (the scenarios the base branch ran), a single-check entry for a scenario
 * outside that list is not growth. A whole-scenario entry always is: it would excuse every check.
 */
export function grownEntries(currentText, baseText, baseScenarios = null) {
  const before = new Set(baselineEntries(baseText));
  const isNew = (id) => baseScenarios !== null && id.includes(':') && !baseScenarios.includes(id.split(':')[0]);
  return baselineEntries(currentText).filter((id) => !before.has(id) && !isNew(id));
}

/** Differences between the recorded scenarios and the ones that ran, as readable lines. */
export function scenarioDrift(recorded, ran) {
  return [
    ...ran.filter((s) => !recorded.includes(s)).map((s) => `${s} ran but is not recorded`),
    ...recorded.filter((s) => !ran.includes(s)).map((s) => `${s} is recorded but did not run`),
  ];
}

/**
 * A file's text at `ref`, or null when that ref does not contain the file. Throws when the ref
 * itself cannot be read. safe.directory is set because in Docker the checkout belongs to the host
 * user, and git otherwise refuses to read it.
 */
export function fileAtRef(ref, rel, root = REPO_ROOT) {
  const git = (...args) => execFileSync('git', ['-c', `safe.directory=${root.replaceAll('\\', '/')}`, '-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  try {
    git('rev-parse', '--verify', '--quiet', `${ref}^{commit}`);
  } catch (err) {
    throw new Error(`cannot read ${ref} to compare baselines (${String(err.stderr ?? '').trim() || 'ref not found'}); fetch it or set BASELINE_REF`);
  }
  if (!git('ls-tree', '--name-only', ref, '--', rel).trim()) return null;
  return git('show', `${ref}:${rel}`);
}

function startServer(name) {
  const proc = spawn(process.execPath, [serverPath(name), '--http', '0'], { stdio: ['ignore', 'pipe', 'inherit'], windowsHide: true });
  const url = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('MCP HTTP server did not start within 15 s')), 15000);
    proc.stdout.on('data', (chunk) => {
      const m = String(chunk).match(/listening on (http:\/\/127\.0\.0\.1:\d+\/mcp)/);
      if (m) { clearTimeout(timer); resolve(m[1]); }
    });
    proc.on('exit', (code) => { clearTimeout(timer); reject(new Error(`MCP HTTP server exited with ${code}`)); });
  });
  return { proc, url };
}

function runConformance(name, url, revision) {
  const baseline = path.join(baselineDir(name), `${revision}.yml`);
  const outputDir = path.join(REPO_ROOT, 'reports', 'conformance', name, revision);
  const results = () => (existsSync(outputDir) ? readdirSync(outputDir) : []);
  const earlier = new Set(results());
  const args = [CONFORMANCE, 'server', '--url', url, '--spec-version', revision, '--output-dir', outputDir];
  if (existsSync(baseline)) args.push('--expected-failures', baseline);
  return new Promise((resolve) => {
    const child = spawn(process.execPath, args, { stdio: 'inherit', windowsHide: true });
    child.on('exit', (code) => resolve({
      code: code ?? 1,
      // The tool writes each result to server-<scenario>-<ISO timestamp>.
      ran: results().filter((dir) => !earlier.has(dir)).map((dir) => dir.replace(/^server-/, '').replace(/-\d{4}-\d{2}-\d{2}T.*$/, '')).sort(),
    }));
  });
}

async function main() {
  // @modelcontextprotocol/conformance 0.2.0-alpha.12 imports fs.globSync (Node 22+). The server
  // under test supports Node 20; only this harness needs 22.
  if (Number(process.versions.node.split('.')[0]) < 22) {
    console.error(`conformance:mcp needs Node 22 or newer (the conformance tool imports fs.globSync); this is Node ${process.versions.node}`);
    process.exit(1);
  }
  if (!existsSync(CONFORMANCE)) {
    console.error('conformance tool not installed: run npm install (it is a devDependency)');
    process.exit(1);
  }
  const record = process.argv.includes('--record-scenarios');
  const scenariosFile = path.join(REPO_ROOT, SCENARIOS_PATH);
  const recorded = existsSync(scenariosFile) ? JSON.parse(readFileSync(scenariosFile, 'utf8')) : {};
  let baseScenarios;
  try {
    baseScenarios = JSON.parse(fileAtRef(BASELINE_REF, SCENARIOS_PATH) ?? '{}');
  } catch (err) {
    console.error(`FAIL  ${err.message}`);
    process.exit(1);
  }
  let failed = false;
  for (const name of SERVERS) {
    for (const revision of REVISIONS) {
      const file = path.join(baselineDir(name), `${revision}.yml`);
      const current = existsSync(file) ? readFileSync(file, 'utf8') : '';
      const base = fileAtRef(BASELINE_REF, path.posix.join('mcp-servers', name, 'conformance', `${revision}.yml`));
      if (base === null) {
        console.log(`note  ${name} ${revision}: no baseline on ${BASELINE_REF} to compare against`);
      } else {
        const added = grownEntries(current, base, baseScenarios[revision] ?? null);
        if (added.length) {
          console.error(`FAIL  ${name} ${revision}: baseline grew (${added.join(', ')}); a baseline may only shrink`);
          failed = true;
        } else {
          console.log(`ok    ${name} ${revision}: baseline has not grown since ${BASELINE_REF}`);
        }
      }
    }
    const { proc, url } = startServer(name);
    try {
      const endpoint = await url;
      for (const revision of REVISIONS) {
        console.log(`
=== ${name}: conformance ${revision} against ${endpoint}`);
        const { code, ran } = await runConformance(name, endpoint, revision);
        if (record) recorded[revision] = ran;
        const drift = scenarioDrift(recorded[revision] ?? [], ran);
        if (drift.length) {
          console.error(`FAIL  ${name} ${revision}: ${SCENARIOS_PATH} is out of date: ${drift.join('; ')}`);
          failed = true;
        }
        console.log(`${code === 0 ? 'PASS' : 'FAIL'}  ${name} conformance ${revision} (exit ${code})`);
        if (code !== 0) failed = true;
      }
    } finally {
      proc.kill();
    }
  }
  if (record) writeFileSync(scenariosFile, `${JSON.stringify(recorded, null, 2)}\n`);
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
