---
id: "0002"
title: A slug with a limit on its length
origin: owner
depends_on: []
touches: [src/slug.js, test/slug.test.js, contracts/api.md]
new_dependencies: {}
---

# A slug with a limit on its length

## Goal

`slugify` takes a limit on the slug's length, and the contract says so, so that egon has a
change of a path under CODEOWNERS that waits for a person on a base without protection.

## Context

The test bed of FR 0019 of egon: `contracts/` has an owner in `.github/CODEOWNERS`, so with
`merge: auto-unprotected` the pull request waits for a person's merge (Waiting for Approval).

## Scope

- `slugify(title, max)` in `src/slug.js`, with tests in `test/slug.test.js`.
- The contract in `contracts/api.md`: version 2, which names the limit.

## Out of scope

- Any other file.

## Requirements

### R1: A limit on the slug's length

`slugify(title, max)` returns the slug of the title cut to at most `max` characters, with no
hyphen at its end; without `max` the slug is as long as it is today.

#### R1.1: A cut slug

- **WHEN** `slugify('Hello Wide World', 11)` is called
- **THEN** it returns `'hello-wide'`

#### R1.2: No limit

- **WHEN** `slugify('Hello World')` is called
- **THEN** it returns `'hello-world'`

### R2: The contract names the limit

`contracts/api.md` says version 2 and that `slugify(title, max)` cuts the slug to at most `max`
characters.

## Stop conditions

None beyond the general ones.

## Owner checklist

None.

## Implementation notes

```metrics
duration_minutes: 0
fix_rounds: 0
tokens: 133372
cost_usd: 0.08
session_seconds: 20
stopped: 0
```
