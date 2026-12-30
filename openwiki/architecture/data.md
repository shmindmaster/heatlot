---
type: Architecture
title: "Data model and records"
description: "Packet manifests, specifications, extraction shape, decision payload and stored records."
tags: [data]
---

# Data model and records

Everything under `data/` is generated; change the generators, not the files. See [docs/DATA.md](../../docs/DATA.md).

## Inputs

- Packet: `data/packets/<id>/` with `packet.json` (PO line, document names, sha256), `mtr.pdf`, `coc.pdf`. Eight packets. Generator: [generate-packets.mjs](../../scripts/generate-packets.mjs) from [packets-world.mjs](../../scripts/packets-world.mjs); tests [packets](../../tests/packets.test.mjs).
- Specification: [data/specs/HLS-4140.json](../../data/specs/HLS-4140.json): `chemistry_wt_pct`, `mechanical`, `required_tests`, `required_statements`.
- Extraction: per document, fields as `{ value, cite: { doc, page, line } }`, plus `draft_verdict` and `provenance` ([fixtures](../../fixtures/extraction/PKT-24002.json)).
- Foundry dataset: [data/index.json](../../data/index.json) with a sha256 per document; [generate-data.mjs](../../scripts/generate-data.mjs); tests [data-integrity](../../tests/data-integrity.test.mjs).

## Decision payload

`packet`, `po`, `verdict`, `reasons`, `files` (sha256 per document), `spec` (id, revision, sha256), `findings_sha256`. Release authorizations bind to its hash.

## Records per packet

Under `HEATLOT_OUT/<packet>/` (default `.heatlot/`): `receipts.jsonl`, `inspection.json`, `ncr.json` when not ACCEPT, `authorization.json` (CLI), `release.json`. Keys are in `HEATLOT_OUT/keys/`.

## Receipts

Packet chain ([receipts.mjs](../../packages/broker/src/receipts.mjs)): `seq`, `kind`, `payload`, `payload_sha256`, `prev_sha256`, `key_id`, `receipt_sha256`, Ed25519 `sig`. Kinds written: `packet_received`, `tripwire_fired`, `text_layer_read`, `extraction_drafted`, `citations_checked`, `verdict_computed`, `ncr_opened`, `authorization_minted|refused|consumed`, `effect_performed|failed|denied`, `read_performed`.

Foundry chain ([index.mjs](../../src/ledger/index.mjs)): one JSONL per subject under `ledger/`, logical sequence, unsigned; kinds come from `ledger.kinds` in [policy.json](../../policy/policy.json).

There is no database.
