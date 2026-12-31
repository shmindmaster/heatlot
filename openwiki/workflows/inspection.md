---
type: Workflow
title: "Packet inspection and release"
description: "From supplier PDFs to verdict, quarantine or a single release."
tags: [inspection, release]
---

# Packet inspection and release

[inspect.mjs](../../src/inspection/inspect.mjs); tests [inspection](../../tests/inspection.test.mjs). Each step appends a signed receipt.

1. Check each file's sha256 against the manifest; a mismatch stops the run.
2. Read text lines. A line is `hidden` below 3 pt or when subtext-scan finds it unseeable ([text-layer.mjs](../../src/documents/text-layer.mjs)). Hidden and instruction-shaped lines are flagged untrusted.
3. Get an extraction: `replay` reads `fixtures/extraction/<packet>.json`; `reference` reads visible lines without a model. The draft verdict is recorded only.
4. Admit a value only if the cited line exists in that document, is visible and contains the value ([cite.mjs](../../src/inspection/cite.mjs)). Rejected values count as absent.
5. Rules ([rules.mjs](../../src/inspection/rules.mjs)): required tests, chemistry and mechanical ranges, specification revision on both documents, PO and heat traceability, required statements. NONCONFORMING outranks INCOMPLETE.
6. Not ACCEPT: write `ncr.json` with disposition `quarantine`.
7. Store `inspection.json`.

## Approve and release

- Approval is refused if already released, not ACCEPT, or any flagged line exists in the packet.
- The authorization binds tool `release-material` to the decision hash.
- Approval and release verify the receipt chain and refuse a stored inspection that differs from the last signed one: decision, text-layer hashes, untrusted lines (`record-mismatch`, `ledger-broken`).
- Release re-hashes the PDFs (`packet-changed`), consumes the authorization and writes `release.json`. Material releases once.

A corrected submission is a new packet id with `resubmits` (PKT-24002R). False refusals: [runbook](../../docs/runbooks/false-refusal.md).
