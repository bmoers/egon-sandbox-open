---
id: "0001"
title: The initials of a name
origin: owner
depends_on: []
touches: [src/names.js, test/names.test.js]
new_dependencies: {}
---

# The initials of a name

## Goal

A function gives the initials of a name, so that egon has a change of code alone to merge on a
base without protection.

## Context

The test bed of FR 0019 of egon: this FR touches no path of CODEOWNERS and no agent
configuration, so with `merge: auto-unprotected` egon merges it by its own gate once the check
`ci` is green.

## Scope

- `initials(name)` in `src/names.js`, with tests in `test/names.test.js`.

## Out of scope

- Any other file.

## Requirements

### R1: The initials of a name

`initials(name)` returns the first letter of each word of the name in upper case, words split
at whitespace; an empty or blank name gives an empty string.

#### R1.1: Two words

- **WHEN** `initials('ada lovelace')` is called
- **THEN** it returns `'AL'`

#### R1.2: A blank name

- **WHEN** `initials('   ')` is called
- **THEN** it returns `''`

## Stop conditions

None beyond the general ones.

## Owner checklist

None.

## Implementation notes

```metrics
duration_minutes: 0
fix_rounds: 0
tokens: 227421
cost_usd: 0.24
session_seconds: 31
stopped: 0
```
