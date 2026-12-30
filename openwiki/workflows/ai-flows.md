---
type: Workflow
title: "Models, prompts and guardrails"
description: "Providers, models, prompts and the limits placed on model output."
tags: [ai]
---

# Models, prompts and guardrails

## Packet inspection makes no model call

`replay` uses authored extraction fixtures; `reference` is a deterministic reader. A live extraction adapter does not exist.

## Foundry typed decisions

Decisions: `coc-report`, `ncr-triage`, `scrap-rollup`, `audit-gap-list`, `compose-digest` ([registry](../../src/decisions/registry.mjs), [schemas](../../schemas/coc-report.schema.json)).

| Provider | Model (override) | Mechanism |
| --- | --- | --- |
| `replay` (default) | fixtures in `fixtures/provider/`, keyed by decision and prompt hash | Ajv, at most 2 repair retries ([repair.mjs](../../src/providers/repair.mjs)) |
| `anthropic` | `claude-sonnet-5-5` (`HEATLOT_ANTHROPIC_MODEL`), effort `medium` | official SDK, strict tool, `tool_choice` auto, server-side fallbacks, no retries ([adapter](../../src/providers/anthropic-live.mjs)) |
| `openai` | `gpt-6.1-sol` (`HEATLOT_OPENAI_MODEL`) | Chat Completions strict `json_schema`, fixed endpoint ([adapter](../../src/providers/openai-live.mjs)) |

Live calls need `HEATLOT_LIVE=1` ([liveFetch](../../src/providers/index.mjs)) and run only through [verify-live.mjs](../../scripts/verify-live.mjs). Outputs are re-validated against the canonical schema; refusals and failures carry provenance. Tests: [providers](../../tests/providers.test.mjs), [live Anthropic](../../tests/live-provider.test.mjs), [live OpenAI](../../tests/live-provider-openai.test.mjs) (stubbed transport). Recorded runs: [Anthropic](../../evidence/live-run-2026-10-14/PO-AER-5519.anthropic.summary.json), [OpenAI](../../evidence/live-run-2026-10-15-openai/PO-AER-5519.openai.summary.json). Model names are adapter defaults, not fresh verification.

## Prompts

- System prompt (Anthropic only): draft a typed decision, call the named tool once, report only what the records support.
- `verify:live` user prompt: the task plus each context block as a `<record>` element with source and sha256. It does not tell the model to distrust anything.

## Guardrails

The model has no authority over effects. Verdicts come from code; flagged input blocks authorization. Instruction detection uses regular expressions and subtext-scan and will miss phrasings.
