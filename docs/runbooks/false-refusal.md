# A certificate is refused that should have been accepted

The decision came back refused, the paperwork looks compliant, and the receiving
inspector disagrees with the system. Establish which of three things happened
before changing a rule, because two of the three are not rule problems.

## 1. Extraction: the field is wrong or missing

Look at the citation for the field that failed. Every field points at the page
and line it came from, so this is the fastest check: open that page, read the
line, compare.

- **Field read wrong** — a lookalike character, a unit written differently, a
  table split across a page break. Reproduce with the same packet under `evals/`
  and add it as a case before touching the extractor.
- **Field absent from the citation** — the extractor did not find it. Check
  whether the packet actually contains it; a certificate that omits the required
  field should be refused, so this may be correct behaviour.

## 2. Rules: the specification requires something the supplier cannot meet

Compare the failing rule against the generated spec under `data/specs/`, not
against the supplier's own claim. A refusal that is correct against the spec is
correct even when it is commercially inconvenient.

If the spec itself is wrong, that is a decision-scope change: `schemas/`,
`policy/policy.json`, `evals/cases/` and `docs/ARCHITECTURE.md` move together,
and the change needs a plan.

## 3. The gate: something upstream failed closed

If the run refused before a rule was evaluated, the cause is upstream of the
decision rather than in it. `npm run gate` reports which release-gate check fell
below its floor. A blocked write to `data/`, `references/` or `schemas/` is
`hooks/publish-gate.mjs` refusing the tool call and printing `BLOCKED by
publish-gate: <reason>`; that is the write boundary, not a rule.

## Do not

Do not add an override, and do not relax the rule to unblock a shipment. The
release path is designed to fail closed with no override; a change that adds one
is a security change and goes through review as one. If a shipment is genuinely
blocked, the answer is a corrected certificate or an authorised specification
change, recorded in the audit trail.
