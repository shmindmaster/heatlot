# Plans

Work spanning more than one sitting gets a short plan here, written before the
first commit and deleted when it is finished. Git keeps the history; a plan is
not an archive.

## When a plan is worth writing

- A decision-scope change — those touch `schemas/`, `policy/policy.json`,
  `evals/cases/` and `docs/ARCHITECTURE.md` together.
- Anything that changes what the effect broker permits.
- Work someone else might pick up mid-way.

A single pull request fixing one defect does not need one.

## Shape

```markdown
# <what is being changed>

Outcome: the state of the world when this is done.
Not doing: what is deliberately excluded.
Steps: ordered, each with how it is verified.
Risks: what breaks if this is wrong, and how it would be noticed.
```

Delete the file in the pull request that completes it.
