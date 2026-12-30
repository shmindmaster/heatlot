---
type: Security
title: "Access controls and trust boundaries"
description: "Authentication, write boundaries, trust labels and known gaps."
tags: [security]
---

# Access controls and trust boundaries

## Identity

No authentication or user directory. `by` on approval is a supplied label. `heatlot serve` binds `127.0.0.1`; the HTTP API does not check `Host` or `Origin` (the MCP HTTP transports do). Do not expose it.

## Effects

- Release: only [release](../../src/inspection/inspect.mjs) through [packages/broker](broker.md). No override flag, no MCP tool.
- Foundry publish: only [src/effects/broker.mjs](../../src/effects/broker.mjs).

## Write boundary

[policy.json](../../policy/policy.json) allows `reports/drafts/`, guards `reports/published/` and denies `data/`, `schemas/`, `policy/`, `hooks/`, `evals/`, `ledger/`, `.git/`; anything else is denied, including `references/`. [publish-gate.mjs](../../hooks/publish-gate.mjs) enforces it when run as a pre-tool-use hook and fails closed on a bad policy. The repository does not register the hook with any harness, and a shell write bypasses it.

The `tripwires.output` rule in the policy is only printed by [policy-explain](../../scripts/policy-explain.mjs); nothing enforces it.

## Untrusted content

Supplier text is data. Hidden and instruction-shaped lines are labelled, kept visible in records and block approval.

## Secrets

The signing key is generated at `HEATLOT_OUT/keys/key.pem` (mode 0600 requested). No rotation or retention workflow. Provider keys are read from the environment only.

## Limits

No external anchor for either chain; the key holder can rewrite signed history; concurrent brokers on one ledger are not serialised; text in images and tampered font maps are not detected. Full threat model: [docs/SECURITY.md](../../docs/SECURITY.md).
