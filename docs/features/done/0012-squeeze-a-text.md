---
id: "0012"
title: A text without doubled spaces
origin: owner
depends_on: []
touches: [src/squeeze.js, test/squeeze.test.js]
new_dependencies: {}
ready_by: bmoers
---

# A text without doubled spaces

## Goal

A small function in files of its own, so that egon's live check of FR 0028 has an FR that is free
while another waits.

## Context

The test bed of egon: `verify` reads `.env`, which git ignores, and runs `bun test`; the tests use
`node:test`, which Bun runs. `src/shout.js` and `test/shout.test.js` show the form.

## Scope

- `squeeze(text)` in `src/squeeze.js`, with tests in `test/squeeze.test.js`.

## Out of scope

- Any other file.

## Requirements

### R1: The function

`squeeze(text)` returns the text with every run of spaces as one space.

#### R1.1: A run

- **WHEN** `squeeze('a   b')` is called
- **THEN** it returns `'a b'`

#### R1.2: Nothing to do

- **WHEN** `squeeze('a b')` is called
- **THEN** it returns `'a b'`

## Stop conditions

None beyond the general ones.

## Owner checklist

None.

## Implementation notes

```metrics
duration_minutes: 0
fix_rounds: 0
tokens: 125922
cost_usd: 0.13
session_seconds: 19
stopped: 0
```
