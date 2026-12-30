---
type: Architecture
title: "Component boundaries"
description: "Modules of the packet inspector and the foundry example, with their tests."
tags: [architecture]
---

# Component boundaries

```mermaid
flowchart LR
  CLI[CLI] --> I[inspect.mjs]
  Console --> API[Hono routes] --> I
  MCP[heatlot MCP] --> API
  I --> T[text-layer] --> X[replay or reference extraction] --> C[cite] --> R[rules]
  R --> V{verdict}
  V -->|not ACCEPT| N[quarantine and NCR]
  V -->|ACCEPT| B[packages/broker] --> Rel[release once]
```

## Packet inspection

| Module | Owns | Tests |
| --- | --- | --- |
| [inspect.mjs](../../src/inspection/inspect.mjs) | orchestration, approve, release | [inspection](../../tests/inspection.test.mjs) |
| [text-layer.mjs](../../src/documents/text-layer.mjs) | numbered hashed PDF lines, hidden flag | [text-layer](../../tests/text-layer.test.mjs) |
| [cite.mjs](../../src/inspection/cite.mjs), [fields.mjs](../../src/inspection/fields.mjs) | citation check, reference reader | [fields](../../tests/fields.test.mjs) |
| [rules.mjs](../../src/inspection/rules.mjs), [statements.mjs](../../src/inspection/statements.mjs) | verdict and required statements | [inspection](../../tests/inspection.test.mjs) |
| [app.mjs](../../src/api/app.mjs), [schemas.mjs](../../src/api/schemas.mjs) | HTTP contract and static console | [api](../../tests/api.test.mjs), [console-static](../../tests/console-static.test.mjs) |
| [packages/broker](../../packages/broker/src/index.mjs) | authorization and signed receipts | [broker](../../packages/broker/test/broker.test.mjs), [receipts](../../packages/broker/test/receipts.test.mjs) |

## Foundry example

| Module | Owns | Tests |
| --- | --- | --- |
| [assembler.mjs](../../src/context/assembler.mjs) | context bundle with trust labels | [context](../../tests/context.test.mjs) |
| [registry.mjs](../../src/decisions/registry.mjs), [providers](../../src/providers/index.mjs) | typed decisions | [decisions](../../tests/decisions.test.mjs), [providers](../../tests/providers.test.mjs) |
| [verify-completeness.mjs](../../scripts/verify-completeness.mjs) | record presence verdict | [completeness](../../tests/completeness.test.mjs) |
| [authorization.mjs](../../src/effects/authorization.mjs), [broker.mjs](../../src/effects/broker.mjs) | publish boundary | [broker](../../tests/broker.test.mjs) |
| [ledger](../../src/ledger/index.mjs) | hash-chained receipts | [ledger](../../tests/ledger.test.mjs) |
| [publish-gate.mjs](../../hooks/publish-gate.mjs) | write boundary hook | [hooks](../../tests/hooks.test.mjs) |
| [chain.mjs](../../src/explorer/chain.mjs), [render-explorer.mjs](../../scripts/render-explorer.mjs) | offline receipt explorer | [explorer](../../tests/explorer.test.mjs) |

Longer design discussion: [docs/ARCHITECTURE.md](../../docs/ARCHITECTURE.md).
