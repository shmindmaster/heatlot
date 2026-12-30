---
type: Security
title: "The effect broker package"
description: "Authorization rules, receipt verification and the MCP proxy in packages/broker."
tags: [security, broker, mcp]
---

# Effect broker

[packages/broker](../../packages/broker/README.md), private, shipped inside the npm package as `heatlot/broker`.

## Rules

[broker.mjs](../../packages/broker/src/broker.mjs): `approve(tool, payload, {by, inputs})` refuses any untrusted input. `check` verifies the whole chain first, then refuses with `ledger-broken`, `no-authorization`, `never-minted`, `mint-mismatch`, `wrong-tool`, `payload-changed` or `already-used`. `guard(tool, fn)` consumes before running and records the outcome.

## CLI

[broker.mjs](../../packages/broker/bin/broker.mjs): `keygen`, `approve`, `verify`, `mcp-proxy -- <command>`.

## MCP proxy

[mcp-proxy.mjs](../../packages/broker/src/mcp-proxy.mjs): tools listed with `readOnlyHint: true` pass with a receipt; every other `tools/call` needs an authorization in `params._meta["heatlot/authorization"]`. Batches are refused.

Tests: [broker](../../packages/broker/test/broker.test.mjs), [cli](../../packages/broker/test/cli.test.mjs), [proxy](../../packages/broker/test/mcp-proxy.test.mjs), [receipts](../../packages/broker/test/receipts.test.mjs).
