# Contributing to Heatlot

Heatlot welcomes focused bug reports, adversarial fixtures, mutations, and small
changes that strengthen its core claim: software owns hard guarantees while the
model supplies judgment. If Heatlot saves you time, a star helps other developers find it.

## Before opening a change

Open an issue first for a new control surface, a changed policy contract, or a
large port. Small fixes may go directly to a pull request. Keep fixtures
generated and never commit secrets, customer data, or proprietary prompts.

## Local verification

Git, Docker, and an editor are enough.

```bash
docker compose run --build --rm verify
docker compose run --rm gate
docker compose run --rm drill
```

The suite runs without an API key or a network call. It exercises both
successful and refused outcomes; the wrapper checks each expected exit code.

If you change generated data, edit `scripts/generate-data.mjs` and regenerate it.
Do not hand-edit files under `data/`. If you add or weaken a guard, add a mutation
that proves the suite detects the corresponding failure.

Supplier PDF packets use `scripts/packets-world.mjs` and `generate:packets`,
not the foundry generator. [Development](docs/DEVELOPMENT.md) covers guard and
mutation authoring, documentation checks and the no-checkout-dependencies rule;
[Data](docs/DATA.md) explains both generated corpora. Keep `HEATLOT_LIVE` unset.

## Pull requests

A reviewable pull request should explain the invariant being changed, include a
test for the positive and refusal paths where relevant, update the threat model
or architecture record if the boundary changes, and leave `docker compose run --rm verify`
green. Keep unrelated refactors out of the same change.

By contributing, you agree that your contribution is licensed under Apache-2.0
and that you will follow the [Code of Conduct](CODE_OF_CONDUCT.md).
