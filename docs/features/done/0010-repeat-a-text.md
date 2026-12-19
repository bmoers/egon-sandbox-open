---
id: "0010"
title: A text repeated
origin: owner
depends_on: []
touches: [src/repeat.js, test/repeat.test.js]
new_dependencies: {}
ready_by: bmoers
---

# A text repeated

## Goal

A small function, so that egon's live check of FR 0028 has an FR that one instance holds while
another looks at the queue.

## Context

The test bed of egon: `verify` reads `.env`, which git ignores, and runs `bun test`; the tests use
`node:test`, which Bun runs. `src/shout.js` and `test/shout.test.js` show the form.

## Scope

- `repeat(text, times)` in `src/repeat.js`, with tests in `test/repeat.test.js`.

## Out of scope

- Any other file.

## Requirements

### R1: The function

`repeat(text, times)` returns the text `times` times in a row.

#### R1.1: Twice

- **WHEN** `repeat('ab', 2)` is called
- **THEN** it returns `'abab'`

#### R1.2: Never

- **WHEN** `repeat('ab', 0)` is called
- **THEN** it returns `''`

## Stop conditions

None beyond the general ones.

## Owner checklist

None.

## Implementation notes

```metrics
duration_minutes: 0
fix_rounds: 0
tokens: 189842
cost_usd: 0.17
session_seconds: 27
stopped: 0
```
