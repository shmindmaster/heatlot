# Current state

What is true of Heatlot now. The authoritative behaviour inventory is the gate:
`npm run verify:all`, `npm run gate` and `npm run gate:drill` prove what the system
does, and [TESTING.md](./TESTING.md) describes what each one covers. This page
summarises and names the gaps; when it disagrees with the gate, the gate wins.

Last reviewed 2026-11-28.

## Works

- Extraction from supplier certificates and mill test reports, with every field
  cited back to the page and line it came from.
- Deterministic specification rules deciding acceptance; the model drafts and
  never decides.
- Single-use release authorization with signed receipts.
- A read-only data boundary for the foundry dataset, and identical effect
  boundaries over HTTP and MCP.
- Fail-closed publishing: `hooks/publish-gate.mjs` blocks writes to `data/`,
  `references/` and `schemas/`.
- Mutation coverage for every guard, under `evals/mutations/`.

## Partial

- The example company (Kestrel Castings) is the only dataset; there is no
  importer for a real supplier's paperwork format yet.
- The console is for review of a run, not for day-to-day receiving operations.

## Not built

- Multi-tenant deployment. This is a single-facility reference implementation.
- Any integration with a live ERP or QMS. The MCP servers are the boundary a
  real one would sit behind.

## Known limits

A certificate that is internally consistent but false is not detected: the
system checks paperwork against the specification and the record, not whether
the steel exists.
