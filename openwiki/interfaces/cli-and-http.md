---
type: Reference
title: "CLI, HTTP API and console"
description: "Commands, exit codes, routes and the browser console."
tags: [api, cli]
---

# CLI, HTTP API and console

## CLI

[bin/heatlot.mjs](../../bin/heatlot.mjs).

| Command | Does |
| --- | --- |
| `demo` | inspect bundled PKT-24002 |
| `verify <dir>` | inspect; `--provider replay|reference`, `--json`, `--out` |
| `approve <dir> --by` | authorization for the last inspection (inspects first if none) |
| `release <dir>` | release with the saved authorization |
| `receipts <dir>` | verify the signed chain |
| `serve` | API on `127.0.0.1:4140`; `--port`, `--packets`, `--out` |

Exit codes: 0 ACCEPT or success, 3 INCOMPLETE, 4 NONCONFORMING, 5 broker refusal, 2 usage or error; `receipts` returns 1 on a broken chain.

## HTTP routes

[app.mjs](../../src/api/app.mjs); contract [openapi.json](../../docs/api/openapi.json) (generated); tests [api](../../tests/api.test.mjs).

| Route | Purpose |
| --- | --- |
| `GET /api/health`, `GET /api/packets` | health, receiving queue |
| `GET /api/packets/{packet}` | PO line and status |
| `GET .../documents/{doc}/lines`, `/pdf` | `doc` is `mtr` or `coc` |
| `POST .../inspect`, `GET .../inspection` | run or read an inspection |
| `POST .../approve` `{by}`, `POST .../release` `{authorization}` | release |
| `GET .../receipts` | chain and verification |
| `GET /openapi.json`, `GET /docs/api` | document and Scalar UI |

Errors: `{error:{code,message,rule?}}`; refusals 409, wrong method 405. A non-ACCEPT inspection is HTTP 200. Status values: `received`, `quarantined`, `awaiting-release`, `released`.

## Console

Static files in [console](../../console/app.js), no build step, served at `/` with a self-only Content Security Policy and local pdf.js. Browser tests: [console-in-browser.mjs](../../tests-browser/console-in-browser.mjs).
