---
type: Testing
title: "Verification and release gate"
description: "Compose checks, mutation harness, gate floors and CI."
tags: [testing, ci]
---

# Verification and release gate

```text
docker compose run --build --rm verify
docker compose run --rm gate
docker compose run --rm drill
```

Services: [compose.yaml](../../compose.yaml), image [Dockerfile](../../infra/docker/Dockerfile).

- `verify` ([verify-all.mjs](../../scripts/verify-all.mjs)): regenerate data and packets, tests, schemas, evals, mutations, MCP smoke, packet verifies at exit 0, 3 and 4, certificate checks, tamper and injection demos. Runs with `HEATLOT_LIVE` removed.
- `gate` ([eval-gate.mjs](../../scripts/eval-gate.mjs), [gate.json](../../evals/gate.json)): at least 9 checks and 36 mutations, all caught; refusal, replay determinism and audit replay. Rewrites [docs/TESTING.md](../../docs/TESTING.md).
- `drill` ([gate-drill.mjs](../../scripts/gate-drill.mjs)): each [regression](../../evals/regressions/delete-a-mutation.json) must be blocked.
- Mutations: [run-mutations.mjs](../../scripts/run-mutations.mjs), patches in [evals/mutations](../../evals/mutations/inspect-approve-any-verdict.json). A new guard needs one ([evals/README](../../evals/README.md)).

## CI

[ci.yml](../../.github/workflows/ci.yml): the above plus reference, openapi, lint, audit, oasdiff against the last tag, Schemathesis fuzz ([fuzz.sh](../../infra/docker/fuzz.sh)), package smoke, MCP conformance, explorer and console browser tests. It fails if `data/` or `docs/TESTING.md` drift. [codeql.yml](../../.github/workflows/codeql.yml) runs CodeQL.
