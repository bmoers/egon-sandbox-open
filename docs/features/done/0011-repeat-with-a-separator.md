---
id: "0011"
title: A text repeated with a separator
origin: owner
depends_on: []
touches: [src/repeat.js, test/repeat.test.js]
new_dependencies: {}
ready_by: bmoers
---

# A text repeated with a separator

## Goal

A second function in the file FR 0010 changes, so that egon's live check of FR 0028 has two FRs
whose `touches` overlap.

## Context

The test bed of egon: `verify` reads `.env`, which git ignores, and runs `bun test`; the tests use
`node:test`, which Bun runs. `src/shout.js` and `test/shout.test.js` show the form.

## Scope

- `repeatWith(text, times, separator)` in `src/repeat.js`, beside what is there, with tests in
  `test/repeat.test.js`, beside what is there. Where a file is not there yet, it is made.

## Out of scope

- Any other file.

## Requirements

### R1: The function

`repeatWith(text, times, separator)` returns the text `times` times, with the separator between
two of them.

#### R1.1: Twice

- **WHEN** `repeatWith('ab', 2, '-')` is called
- **THEN** it returns `'ab-ab'`

#### R1.2: Once

- **WHEN** `repeatWith('ab', 1, '-')` is called
- **THEN** it returns `'ab'`

## Stop conditions

None beyond the general ones.

## Owner checklist

None.

## Implementation notes

```metrics
duration_minutes: 0
fix_rounds: 0
tokens: 127333
cost_usd: 0.08
session_seconds: 18
stopped: 0
```
