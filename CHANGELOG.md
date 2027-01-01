# Changelog

All notable changes to Heatlot are documented here. The format is based on
Keep a Changelog (https://keepachangelog.com/en/1.1.0/), and this project
adheres to Semantic Versioning (https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.4.5] - 2026-12-31

### Changed
- The console words every refusal and every citation rejection in plain language, including
  `cross-document-citation`, `already-released` and `packet-changed`. The receipts note now
  says what approval and release check: the stored inspection against the signed receipts, and
  for release also the packet file hashes. It no longer says they recompute the verdict.
- API: the citation rejection `reason` is declared as an extensible string. The server already
  returned `cross-document-citation`, which the released contract did not list. Clients must
  tolerate a reason they do not know. The MCP catalog follows.
- Runtime dependencies updated: `hono` 5.0.6, `@hono/node-server` 2.2.0 and
  `@hono/zod-openapi` 1.7.0.

### Fixed
- Approval and release now require the stored inspection to match the signed receipts of the last
  inspection (new refusal rule `record-mismatch`), and release refuses a record with no packet folder.

## [0.4.4] - 2026-12-23

### Changed
- Runtime dependencies updated, including hono 5, subtext-scan 0.2, `@modelcontextprotocol/server`
  2.5 and `@anthropic-ai/sdk` 1.23.
- The bundled example packets, the README and the package description are reworded. The packet
  PDFs were regenerated, so their hashes differ from 0.4.3.
- MCP conformance runs on `@modelcontextprotocol/conformance` 0.2.0, which adds 17 scenarios at
  revision 2026-07-28.
- Both MCP servers declare `tools.listChanged: false`. Their tool lists are fixed for a release and
  they never send change notifications.

### Fixed
- The shrink-only check on the MCP conformance baselines runs in CI again. In Docker, git refused
  to read the checkout and the check passed without comparing anything. A base that cannot be
  read now fails the run.

## [0.4.3] - 2026-12-10

### Changed
- The npm README opens with the COMPLETE vs INCOMPLETE result, links prompt-safeguards in the
  `shmindmaster/faultplane` repository, and describes the example data plainly as generated
  examples. No behavior change.
- The npm release job skips a version already on npm when its contents are identical and
  fails when they differ. The author field links to https://saroshhussain.com.

## [0.4.2] - 2026-12-08

### Fixed
- The README on npm linked to the removed CrewScore, GitPin and subtext-scan
  repositories. Every link now resolves, and subtext-scan points at its npm page.

## [0.4.1] - 2026-11-28

### Fixed
- subtext-scan is resolved from the npm registry instead of a GitHub release
  tarball in a repository that no longer exists. `npm ci` failed with a 404 for
  every clean install, including the container the release gate builds.

## [0.4.0] - 2026-11-18

First release published to npm as heatlot. Run the hero packet with no clone
and no API key: npx heatlot demo (exits 3, INCOMPLETE, naming the missing
tensile test).

### Added
- Cited extraction: every field proposes a value with its document, page and
  line, and a hash of that line. A value not on a visible cited line is rejected.
- Specification rules as data: chemistry and mechanical ranges, required tests,
  revision match, heat traceability and required statements compute the verdict
  (ACCEPT, INCOMPLETE, NONCONFORMING).
- Single-use release authorization bound to the hash of the exact decision,
  enforced by the effect broker; quarantine and a nonconformance record otherwise.
- Ed25519-signed, hash-chained receipts that verify offline.
- Supplier packets (CoC and MTR PDFs), including a hidden-text attack.
- HTTP API with a generated OpenAPI 3.1 document and Scalar reference; heatlot
  MCP server; conformance across both protocol eras with a shrink-only baseline.
- Browser inspection console: queue, PDF with cited highlights, rule-by-rule
  verdict, release and receipt chain, with an axe WCAG 2.2 AA scan.
- Mutation harness: 30 mutations, each removing a guard, all required to be caught.
- npm-ready package with a standalone install-and-run smoke test in CI.

### Changed
- Rebranded from Assay to Heatlot; Node.js 22.13 or newer.
- Hidden-text detection now uses subtext-scan: colour against background, cover,
  clip, render mode, opacity and layer, in addition to tiny type.
- Guard-coverage release floor raised to 30 mutations, all caught.
- The broker is extracted as packages/broker, a zero-dependency library.

### Fixed
- Hidden-text grouping, cross-document citations and MCP batch rejection
  (verified review findings).
- Accessible names for console document tabs; citations contain their visible labels.

### Security
- The fail-closed effect broker is the only code path that can release material;
  there is no override flag. A release that depended on untrusted text is refused.

## [0.3.0] - 2026-10-15

Released as Assay. Earlier reference implementation of the same deterministic
control layer on the Kestrel Castings foundry dataset.

## [0.2.0] - 2026-09-16

Released as Assay. Deterministic control layer reference.

[0.4.5]: https://github.com/shmindmaster/heatlot/releases/tag/v0.4.5
[0.4.4]: https://github.com/shmindmaster/heatlot/releases/tag/v0.4.4
[0.4.3]: https://github.com/shmindmaster/heatlot/releases/tag/v0.4.3
[0.4.2]: https://github.com/shmindmaster/heatlot/releases/tag/v0.4.2
[0.4.1]: https://github.com/shmindmaster/heatlot/releases/tag/v0.4.1
[0.4.0]: https://github.com/shmindmaster/heatlot/releases/tag/v0.4.0
[0.3.0]: https://github.com/shmindmaster/heatlot/releases/tag/v0.3.0
[0.2.0]: https://github.com/shmindmaster/heatlot/releases/tag/v0.2.0
