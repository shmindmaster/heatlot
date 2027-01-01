---
type: guide
title: Source and test index
description: Tracked implementation, checks and operating documentation by area.
---

# Source and test index

[Wiki home](index.md)

Use the area and test links together. Categories follow path names. Fingerprints cover all matched Git blobs in each row, including files beyond the examples. They identify changes, not passing tests or deployed state.

## .cursor

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Project files | 1 | [`.cursor/Dockerfile`](../.cursor/Dockerfile) | `0019fbe46f11960b` |

## .github

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Delivery | 5 | [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) · [`.github/workflows/codeql.yml`](../.github/workflows/codeql.yml) · [`.github/workflows/release.yml`](../.github/workflows/release.yml) · [`.github/workflows/openwiki-index.yml`](../.github/workflows/openwiki-index.yml) · [`.github/workflows/copilot-setup-steps.yml`](../.github/workflows/copilot-setup-steps.yml) | `5fc8b3c38e156aa7` |
| Documentation | 1 | [`.github/pull_request_template.md`](../.github/pull_request_template.md) | `59e31fd9f43928c7` |
| Implementation | 1 | [`.github/openwiki_index.py`](../.github/openwiki_index.py) | `d1e63ef75600a2ea` |

## Root

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Documentation | 6 | [`ROADMAP.md`](../ROADMAP.md) · [`SECURITY.md`](../SECURITY.md) · [`CHANGELOG.md`](../CHANGELOG.md) · [`GOVERNANCE.md`](../GOVERNANCE.md) · [`CONTRIBUTING.md`](../CONTRIBUTING.md) | `db5688db5b8ac60c` |
| Project files | 4 | [`README.md`](../README.md) · [`package.json`](../package.json) · [`AGENTS.md`](../AGENTS.md) · [`CLAUDE.md`](../CLAUDE.md) | `012b79cd690cd555` |

## bin

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Implementation | 1 | [`bin/heatlot.mjs`](../bin/heatlot.mjs) | `05208472f83547c0` |

## console

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Implementation | 5 | [`console/app.js`](../console/app.js) · [`console/index.html`](../console/index.html) · [`console/words.js`](../console/words.js) · [`console/pdfview.js`](../console/pdfview.js) · [`console/styles.css`](../console/styles.css) | `cec83dc30a61607e` |

## context

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Documentation | 5 | [`context/audit-prep.memory.md`](../context/audit-prep.memory.md) · [`context/ncr-triage.memory.md`](../context/ncr-triage.memory.md) · [`context/quality-lead.memory.md`](../context/quality-lead.memory.md) · [`context/scrap-rollup.memory.md`](../context/scrap-rollup.memory.md) · [`context/coc-assembler.memory.md`](../context/coc-assembler.memory.md) | `ab70d0a5d3b5fa0d` |

## docs

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Documentation | 16 | [`docs/API.md`](../docs/API.md) · [`docs/DATA.md`](../docs/DATA.md) · [`docs/PRODUCT.md`](../docs/PRODUCT.md) · [`docs/TESTING.md`](../docs/TESTING.md) · [`docs/SECURITY.md`](../docs/SECURITY.md) | `980fe335a0177cd2` |
| Operations | 2 | [`docs/DEPLOYMENT.md`](../docs/DEPLOYMENT.md) · [`docs/runbooks/false-refusal.md`](../docs/runbooks/false-refusal.md) | `3df0922bbf5587b8` |
| Project files | 6 | [`docs/README.md`](../docs/README.md) · [`docs/product/README.md`](../docs/product/README.md) · [`docs/runbooks/README.md`](../docs/runbooks/README.md) · [`docs/development/README.md`](../docs/development/README.md) · [`docs/architecture/README.md`](../docs/architecture/README.md) | `cd04ef645139716e` |

## evals

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Project files | 1 | [`evals/README.md`](../evals/README.md) | `32ec2d70b7cf9800` |

## examples

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Documentation | 6 | [`examples/steel-cert-autoclaw/00-brief.md`](../examples/steel-cert-autoclaw/00-brief.md) · [`examples/steel-cert-autoclaw/CONSOLIDATED.md`](../examples/steel-cert-autoclaw/CONSOLIDATED.md) · [`examples/steel-cert-autoclaw/check/scorecard.md`](../examples/steel-cert-autoclaw/check/scorecard.md) · [`examples/steel-cert-autoclaw/autoclaw-output/04-notes.md`](../examples/steel-cert-autoclaw/autoclaw-output/04-notes.md) · [`examples/steel-cert-autoclaw/autoclaw-output/01-inspection-report.md`](../examples/steel-cert-autoclaw/autoclaw-output/01-inspection-report.md) | `95f374c644e9b0e3` |
| Implementation | 2 | [`examples/steel-cert-autoclaw/generator/gen.mjs`](../examples/steel-cert-autoclaw/generator/gen.mjs) · [`examples/steel-cert-autoclaw/generator/world.mjs`](../examples/steel-cert-autoclaw/generator/world.mjs) | `6df2d1ec7875c1bc` |
| Project files | 2 | [`examples/steel-cert-autoclaw/README.md`](../examples/steel-cert-autoclaw/README.md) · [`examples/steel-cert-autoclaw/generator/package.json`](../examples/steel-cert-autoclaw/generator/package.json) | `140f05e7a9c81214` |

## hooks

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Implementation | 1 | [`hooks/publish-gate.mjs`](../hooks/publish-gate.mjs) | `df061394ef9a848c` |

## infra

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Operations | 1 | [`infra/docker/fuzz.sh`](../infra/docker/fuzz.sh) | `c008482841c261c7` |
| Project files | 2 | [`infra/AGENTS.md`](../infra/AGENTS.md) · [`infra/docker/Dockerfile`](../infra/docker/Dockerfile) | `0338ecff59178f7d` |

## mcp-servers

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Implementation | 2 | [`mcp-servers/heatlot/src/server.mjs`](../mcp-servers/heatlot/src/server.mjs) · [`mcp-servers/kestrel-foundry-data/src/server.mjs`](../mcp-servers/kestrel-foundry-data/src/server.mjs) | `05ca57cc3d212353` |
| Project files | 2 | [`mcp-servers/heatlot/package.json`](../mcp-servers/heatlot/package.json) · [`mcp-servers/kestrel-foundry-data/package.json`](../mcp-servers/kestrel-foundry-data/package.json) | `7aa4089424c13532` |

## packages/broker

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Implementation | 5 | [`packages/broker/src/index.mjs`](../packages/broker/src/index.mjs) · [`packages/broker/bin/broker.mjs`](../packages/broker/bin/broker.mjs) · [`packages/broker/src/broker.mjs`](../packages/broker/src/broker.mjs) · [`packages/broker/src/receipts.mjs`](../packages/broker/src/receipts.mjs) · [`packages/broker/src/mcp-proxy.mjs`](../packages/broker/src/mcp-proxy.mjs) | `e9709a02269c11d3` |
| Project files | 2 | [`packages/broker/README.md`](../packages/broker/README.md) · [`packages/broker/package.json`](../packages/broker/package.json) | `8790da3eafc9a051` |
| Tests | 4 | [`packages/broker/test/cli.test.mjs`](../packages/broker/test/cli.test.mjs) · [`packages/broker/test/broker.test.mjs`](../packages/broker/test/broker.test.mjs) · [`packages/broker/test/receipts.test.mjs`](../packages/broker/test/receipts.test.mjs) · [`packages/broker/test/mcp-proxy.test.mjs`](../packages/broker/test/mcp-proxy.test.mjs) | `faed5e455a8d2054` |

## references

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Documentation | 5 | [`references/02-cause-codes.md`](../references/02-cause-codes.md) · [`references/01-defect-taxonomy.md`](../references/01-defect-taxonomy.md) · [`references/00-quality-system-overview.md`](../references/00-quality-system-overview.md) · [`references/04-audit-evidence-standards.md`](../references/04-audit-evidence-standards.md) · [`references/03-cert-requirements-by-customer.md`](../references/03-cert-requirements-by-customer.md) | `83bdb4ef1ca0687d` |

## scripts

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Access | 1 | [`scripts/author-extraction-fixtures.mjs`](../scripts/author-extraction-fixtures.mjs) | `fd168ff14157287d` |
| Implementation | 23 | [`scripts/audit.mjs`](../scripts/audit.mjs) · [`scripts/demo-run.mjs`](../scripts/demo-run.mjs) · [`scripts/smoke-mcp.mjs`](../scripts/smoke-mcp.mjs) · [`scripts/gate-drill.mjs`](../scripts/gate-drill.mjs) · [`scripts/verify-all.mjs`](../scripts/verify-all.mjs) | `90ed9a6b1a603f82` |
| Storage | 2 | [`scripts/schemas-report.mjs`](../scripts/schemas-report.mjs) · [`scripts/validate-schemas.mjs`](../scripts/validate-schemas.mjs) | `bc866b00c25f0c9d` |
| Tests | 2 | [`scripts/eval-gate.mjs`](../scripts/eval-gate.mjs) · [`scripts/run-evals.mjs`](../scripts/run-evals.mjs) | `03f6d4f576e56024` |

## src

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Access | 1 | [`src/effects/authorization.mjs`](../src/effects/authorization.mjs) | `cc58b27bdf165992` |
| Implementation | 15 | [`src/ledger/index.mjs`](../src/ledger/index.mjs) · [`src/providers/index.mjs`](../src/providers/index.mjs) · [`src/effects/broker.mjs`](../src/effects/broker.mjs) · [`src/explorer/chain.mjs`](../src/explorer/chain.mjs) · [`src/inspection/cite.mjs`](../src/inspection/cite.mjs) | `2a10bee057dc8944` |
| Interfaces | 1 | [`src/api/app.mjs`](../src/api/app.mjs) | `f69df9504d98d8de` |
| Models | 4 | [`src/providers/openai.mjs`](../src/providers/openai.mjs) · [`src/providers/anthropic.mjs`](../src/providers/anthropic.mjs) · [`src/providers/openai-live.mjs`](../src/providers/openai-live.mjs) · [`src/providers/anthropic-live.mjs`](../src/providers/anthropic-live.mjs) | `7d543cdfbe689456` |
| Project files | 1 | [`src/AGENTS.md`](../src/AGENTS.md) | `691fe4b27b26d374` |
| Storage | 1 | [`src/api/schemas.mjs`](../src/api/schemas.mjs) | `a649dc5a1beefe1d` |

## tests

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Tests | 25 | [`tests/api.test.mjs`](../tests/api.test.mjs) · [`tests/hooks.test.mjs`](../tests/hooks.test.mjs) · [`tests/broker.test.mjs`](../tests/broker.test.mjs) · [`tests/fields.test.mjs`](../tests/fields.test.mjs) · [`tests/ledger.test.mjs`](../tests/ledger.test.mjs) | `c70872befa68b564` |

## tests-browser

| Area | Files | Entry points | Fingerprint |
|---|---:|---|---|
| Tests | 2 | [`tests-browser/console-in-browser.mjs`](../tests-browser/console-in-browser.mjs) · [`tests-browser/explorer-in-browser.mjs`](../tests-browser/explorer-in-browser.mjs) | `b6c5236de48b858e` |

## Maintenance

Run `python3 .github/openwiki_index.py` after committing source changes. Use `--check` to detect drift. Review the affected narrative pages against the implementation and tests when a fingerprint changes. This index covers tracked source, tests, docs and delivery files. It excludes datasets, generated assets and private evidence.
