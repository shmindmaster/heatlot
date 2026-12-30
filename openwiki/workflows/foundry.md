---
type: Workflow
title: "Foundry example: context, decisions, publish"
description: "The earlier certificate-of-conformance control layer that remains executable."
tags: [foundry, broker]
---

# Foundry example

Publishing a certificate of conformance for a purchase order.

1. [assemble](../../src/context/assembler.mjs): blocks with source, sha256, priority and trust, within `contextBudgetTokens` (4 characters per token); drops are recorded. Input tripwire patterns in [policy.json](../../policy/policy.json) mark blocks untrusted.
2. Typed decision against a [schema](../../schemas/coc-report.schema.json) (see [AI flows](ai-flows.md)).
3. [verifyCompleteness](../../scripts/verify-completeness.mjs): exit 0 complete, 3 incomplete.
4. [createVerdictRecord and mintAuthorization](../../src/effects/authorization.mjs): refused if any context block is untrusted; bound to payload and input hashes.
5. [perform](../../src/effects/broker.mjs): checks policy, chain, binding and single use, then writes once under `reports/published/`.

Policy also declares the agents `quality-lead`, `ncr-triage`, `coc-assembler`, `scrap-rollup` and `audit-prep`, with memory in [context](../../context/quality-lead.memory.md) and vocabulary in [references](../../references/00-quality-system-overview.md). No agent router ships.

Demos: [demo-run](../../scripts/demo-run.mjs), [demo-injection](../../scripts/demo-injection.mjs), [demo-denied](../../scripts/demo-denied.mjs), [audit](../../scripts/audit.mjs).
