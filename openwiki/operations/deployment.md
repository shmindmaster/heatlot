---
type: Operations
title: "Configuration, deployment and rollback"
description: "Configuration names, the tag-driven release, operations and rollback."
tags: [deployment, operations]
---

# Configuration, deployment and rollback

## Configuration names

`HEATLOT_OUT`, `HEATLOT_LIVE`, `HEATLOT_PROVIDER`, `HEATLOT_ANTHROPIC_MODEL`, `HEATLOT_ANTHROPIC_EFFORT`, `HEATLOT_OPENAI_MODEL`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `KESTREL_DATA_ROOT`, `BASELINE_REF` (conformance), `NO_COLOR`. Repository variable: `NPM_TRUSTED_PUBLISHING`. Defaults: [docs/INTEGRATIONS.md](../../docs/INTEGRATIONS.md).

## Release

Pushing a `v*` tag runs [release.yml](../../.github/workflows/release.yml): verify, audit, gate, drill, reference, openapi, lint, conformance, browser, console; then a GitHub release with [TESTING.md](../../docs/TESTING.md) and the gate report; then npm publish with provenance when `NPM_TRUSTED_PUBLISHING` is `true`. It does not run fuzz, the OpenAPI breaking-change check or the Compose smoke service; those are in CI. An identical published version is skipped, a differing one fails. Steps: [docs/DEPLOYMENT.md](../../docs/DEPLOYMENT.md). Package contents: `files` in [package.json](../../package.json).

## Operations

Keep packet ledgers: they hold consumption and release history. Use the same `HEATLOT_OUT` for verify, approve, release and receipts. Back up `keys/` with the records. [docs/OPERATIONS.md](../../docs/OPERATIONS.md).

## Rollback

Revert on `main`. npm versions are immutable: publish a higher patch or pin `npx heatlot@<version>`. A release of material has no undo in the software.

## Wiki upkeep

[openwiki-index.yml](../../.github/workflows/openwiki-index.yml) regenerates `source-index.md` on `main` with [openwiki_index.py](../../.github/openwiki_index.py). Narrative pages are edited by hand.
