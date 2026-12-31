/**
 * Every refusal rule the release path can record has plain wording in the console, and every
 * citation rejection the API can return is in the schema and has wording too.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { REFUSAL, REJECTION } from '../console/words.js';
import { Rejection } from '../src/api/schemas.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(path.join(ROOT, rel), 'utf8');
const quoted = (source, re) => [...source.matchAll(re)].map((m) => m[1]);

test('console: every refusal rule thrown by inspect.mjs and the broker package has wording', () => {
  const rules = new Set();
  for (const rel of ['src/inspection/inspect.mjs', 'packages/broker/src/broker.mjs']) {
    const source = read(rel);
    for (const rule of [...quoted(source, /\brule:\s*'([a-z-]+)'/g), ...quoted(source, /BrokerRefusal\(\s*'([a-z-]+)'/g)]) rules.add(rule);
  }
  assert.ok(rules.size >= 10, `expected to find the refusal rules, found ${[...rules]}`);
  for (const rule of rules) assert.ok(REFUSAL[rule], `no console wording for refusal rule ${rule}`);
});

test('console: every citation rejection reason is in the API schema and has wording', () => {
  const reasons = quoted(read('src/inspection/cite.mjs'), /reason:\s*'([a-z-]+)'/g);
  assert.ok(reasons.includes('cross-document-citation'));
  const schemaReasons = Rejection.shape.reason.options;
  for (const reason of new Set(reasons)) {
    assert.ok(schemaReasons.includes(reason), `${reason} is missing from the Rejection schema`);
    assert.ok(REJECTION[reason], `no console wording for rejection ${reason}`);
  }
});
