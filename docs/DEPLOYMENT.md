# Deployment

There is no hosted application. Release procedure is a `v<version>` tag on a
reviewed commit on `main`; the workflow triggers on any pushed `v*` tag and does
not itself check ancestry. `.github/workflows/release.yml` runs the Compose
checks (without CI's fuzz, smoke and OpenAPI breaking-change steps), publishes the GitHub release with `docs/TESTING.md` and
`reports/eval-gate/report.json`, and publishes the npm package only when the
repository variable `NPM_TRUSTED_PUBLISHING` is `true`.

Tag the current head of `main`. The conformance step compares its baselines with `main` as it is
when the workflow runs, so an older commit fails if `main` has since removed a baseline entry.

The npm job uses trusted publishing with a provenance attestation. No npm token is
stored. Trusted publishing is set up and has published since v0.4.3. If it ever has to be set up
again, only the npm account owner can do it:

1. On npm (package `heatlot`, Settings, Trusted Publisher), add: GitHub Actions, user
   `shmindmaster`, repository `heatlot`, workflow filename `release.yml`, no environment.
2. Set the repository variable `NPM_TRUSTED_PUBLISHING` to `true`.

To release, bump `version` in `package.json`, `package-lock.json` and `docs/api/openapi.json`,
update the supported version in `SECURITY.md`, date the changelog entry, merge, and tag
`git tag -a vX.Y.Z -m "Heatlot X.Y.Z"`. The published check is
`npx heatlot@X.Y.Z demo`, which exits 3 and names the missing tensile test.

`docs/api/openapi.json` is the contract compared against the last tag that
contains it. A breaking change needs a major version.
