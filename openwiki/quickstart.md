---
type: overview
title: "heatlot repository map"
description: "What Heatlot is, the applications in this repository and where each behaviour lives."
tags: [architecture]
---

# heatlot repository map

Heatlot is receiving inspection for supplier certificates of conformance and mill test reports. A model (or an authored replay of one) proposes cited values; code admits only what a visible line says; specification rules compute ACCEPT, INCOMPLETE or NONCONFORMING; release needs a single-use authorization. It runs locally. There is no hosted service.

## Applications

| Application | Entry point |
| --- | --- |
| CLI `heatlot` (npm) | [bin/heatlot.mjs](../bin/heatlot.mjs) |
| HTTP API and inspection console | [src/api/app.mjs](../src/api/app.mjs), [console](../console/index.html) |
| `heatlot` MCP server | [mcp-servers/heatlot](../mcp-servers/heatlot/src/server.mjs) |
| `kestrel-foundry-data` MCP server (read only) | [mcp-servers/kestrel-foundry-data](../mcp-servers/kestrel-foundry-data/src/server.mjs) |
| Effect broker and `heatlot-broker` CLI | [packages/broker](../packages/broker/src/broker.mjs) |
| Foundry control-layer example (the earlier product) | [src/effects](../src/effects/broker.mjs), [src/context](../src/context/assembler.mjs), [src/providers](../src/providers/index.mjs) |
| Worked example packet set | [examples/steel-cert-autoclaw](../examples/steel-cert-autoclaw/README.md) |

Two separate stacks share this repository. Packet inspection uses `packages/broker` and signed receipts under `.heatlot/`. The foundry example uses `src/effects`, `policy/policy.json` and an unsigned hash chain under `ledger/`.

## Start here

1. [Packet inspection and release](workflows/inspection.md)
2. [Access controls](security/access-controls.md)
3. [Verification](operations/verification.md)

[README](../README.md) · [AGENTS](../AGENTS.md) · [docs index](../docs/README.md) · [source and test index](source-index.md)
