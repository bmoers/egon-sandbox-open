---
id: "0009"
title: A text mirrored
origin: owner
depends_on: []
touches: [src/mirror.js, test/mirror.test.js]
new_dependencies: {}
ready_by: someone-else
---

# A text mirrored

## Goal

A small function, so that egon's live check of FR 0026 has two FRs in `ready/`: one its person
moved there, and one handed to someone else.

## Context

The test bed of egon: `verify` reads `.env`, which git ignores, and runs `bun test`; the tests use
`node:test`, which Bun runs. `src/shout.js` and `test/shout.test.js` show the form.

## Scope

- `mirror(text)` in `src/mirror.js`, with tests in `test/mirror.test.js`.

## Out of scope

- Any other file.

## Requirements

### R1: The function

`mirror(text)` returns the text in its characters in reverse order, then the text itself.

#### R1.1: A text

- **WHEN** `mirror('ab')` is called
- **THEN** it returns `'baab'`

#### R1.2: Nothing

- **WHEN** `mirror('')` is called
- **THEN** it returns `''`

## Stop conditions

None beyond the general ones.

## Owner checklist

None.

## Implementation notes

```metrics
duration_minutes: 0
fix_rounds: 0
tokens: 124709
cost_usd: 0.07
session_seconds: 18
stopped: 0
```
