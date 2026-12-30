---
type: Reference
title: "MCP servers"
description: "The two MCP servers, their tools and transports."
tags: [mcp, api]
---

# MCP servers

Registered in [.mcp.json](../../.mcp.json). Both use stdio by default and `--http [port]` for Streamable HTTP at `/mcp` on 127.0.0.1 with Host and Origin checks. Full schemas: [docs/API.md](../../docs/API.md) (generated).

## heatlot

[server.mjs](../../mcp-servers/heatlot/src/server.mjs) calls the HTTP routes in process. Tests: [heatlot-mcp](../../tests/heatlot-mcp.test.mjs).

`packets.list`, `documents.lines`, `receipts.verify` (read only) and `packets.inspect` (writes receipts, inspection record and NCR). No approve or release tool.

## kestrel-foundry-data

[server.mjs](../../mcp-servers/kestrel-foundry-data/src/server.mjs), read only over the foundry dataset (`KESTREL_DATA_ROOT` overrides `data/`). `get_document` serves only indexed paths and re-checks sha256. It is not in the root npm package.

`get_audit_scope`, `get_document`, `get_heat_lot`, `get_ncr`, `get_purchase_order`, `get_scrap_records`, `get_test_record`, `list_cert_requirements`, `list_ncrs`, `search_documents`.

Catalogs and conformance baselines sit beside each server; see [conformance-mcp.mjs](../../scripts/conformance-mcp.mjs) and [smoke-mcp.mjs](../../scripts/smoke-mcp.mjs). The baseline may only shrink ([test](../../tests/conformance-baseline.test.mjs)).
