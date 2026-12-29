---
type: overview
title: "heatlot repository map"
description: "Source navigation, workflow boundaries and checks for heatlot."
tags: [architecture, operations]
---

# heatlot repository map

## From supplier report to lot verdict

Trace each required test from the incoming certificate through extraction to the applicable rule. Keep the extracted value, unit and source location together so the verdict can be reproduced without a drafting model.

### How to verify the change

Check a missing measurement, a conflicting unit and hidden text. Inspect the rule result before reading the explanation. A draft cannot waive a missing required test.

[Implementation and test locations](source-index.md)

Follow a supplier document from extraction through rule evaluation to a lot verdict. Verify how the engine treats missing tests and hidden text. The drafting agent cannot waive a required check.

## Source guide

[README](../README.md) · [Engineering instructions](../AGENTS.md)

- [What it does](../README.md#L35)
- [What it checks](../README.md#L57)
- [Try it](../README.md#L82)
- [Why the verdict can be trusted](../README.md#L155)
- [The agent drafts. Software decides.](../README.md#L173)
- [Status](../README.md#L206)
- [Background research](../README.md#L235)
- [Limits](../README.md#L243)
- [Verification](../README.md#L266)
- [Contributing, security and license](../README.md#L283)

## Root scripts

[package.json](../package.json) defines `test`. Check the script definitions and prerequisites before running them.

## Evidence

Mapped on 2026-12-29 from README blob `a16399dfb6b3a58cfd1f8702b7a052f64e6c0fe9` and package manifest blob `189fc3046d0fd64a768a576562b950f7e15129c7`. This guide describes repository documentation. Verify implementation and deployment separately.
