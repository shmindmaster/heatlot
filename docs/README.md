# Documentation

Start with the [README](../README.md) — what Heatlot does and why the model never
decides. Everything below assumes you have read that once.

## Using it

- [API.md](./API.md) — the HTTP surface and the MCP tools
- [INTEGRATIONS.md](./INTEGRATIONS.md) — connecting a foundry system or a client
- [DATA.md](./DATA.md) — the packet, spec and dataset format
- [api/](./api/) — generated reference for individual routes

## Working on it

- [ARCHITECTURE.md](./ARCHITECTURE.md) — the decision path; read before changing
  how a release is authorised
- [DEVELOPMENT.md](./DEVELOPMENT.md) — the container workflow and local setup
- [TESTING.md](./TESTING.md) — the gate, the evals and mutation coverage
- [OPERATIONS.md](./OPERATIONS.md) — running it, and what it writes where
- [DEPLOYMENT.md](./DEPLOYMENT.md) — publishing and environment

## Project

- [PRODUCT.md](./PRODUCT.md) — what it is for, and what it refuses to do
- [current-state.md](./current-state.md) — what works today, and what does not
- [SECURITY.md](./SECURITY.md) — reporting, and the threat model of an inspection
  record
- [../ROADMAP.md](../ROADMAP.md) · [../GOVERNANCE.md](../GOVERNANCE.md) ·
  [../CODE_OF_CONDUCT.md](../CODE_OF_CONDUCT.md) · [../CONTRIBUTING.md](../CONTRIBUTING.md)

## Conventions

Upper-case documents describe the system and are referenced from code comments.
Lower-case guides are read once while doing something. A new document gets an
entry here in the same pull request; a link that points nowhere fails the
repository standard check.
