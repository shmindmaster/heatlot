# Roadmap

Heatlot is an early public reference implementation. The immediate goal is to
make the deterministic-control pattern easier to test, port, and evaluate
without turning the repository into a hosted product.

## Now

- Keep the offline replay path, full verification suite, mutation harness, and
  generated sample corpus green on supported Node.js versions.
- Maintain the published v0.4.0 npm package, CLI, HTTP API, MCP tools and inspection console.
- Add more adversarial cases around policy parsing, authorization binding, and
  provider-schema differences.
- Keep the release gate's floors (`evals/gate.json`) rising with the suite; the
  benchmark it writes is `docs/TESTING.md`.

## Next

- Evolve the extracted `heatlot/broker` API without weakening the executable
  reference implementation; keep the workspace package private until a separate release is justified.
- Add live PDF extraction with recorded provenance; inspection currently uses
  authored replay or a deterministic reference reader, not the live typed-decision adapters.
- Add a second example domain port that demonstrates which parts are reusable
  and which must remain domain-owned.
- Add an optional external ledger anchor and measure the guarantees it adds.

## Not promised

Heatlot is not currently a hosted service, compliance certification, generalized
agent framework, or production security boundary. Those labels will not be used
until the corresponding implementation and evidence exist.
