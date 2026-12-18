---
id: "0008"
title: A text whispered
origin: owner
depends_on: []
touches: [src/whisper.js, test/whisper.test.js]
new_dependencies: {}
ready_by: bmoers
---

# A text whispered

## Goal

A small function, so that egon's live check of FR 0026 has two FRs in `ready/`: one its person
moved there, and one handed to someone else.

## Context

The test bed of egon: `verify` reads `.env`, which git ignores, and runs `bun test`; the tests use
`node:test`, which Bun runs. `src/shout.js` and `test/shout.test.js` show the form.

## Scope

- `whisper(text)` in `src/whisper.js`, with tests in `test/whisper.test.js`.

## Out of scope

- Any other file.

## Requirements

### R1: The function

`whisper(text)` returns the text in lower case, trimmed, with `...` at its end.

#### R1.1: A text

- **WHEN** `whisper('EGON Takes')` is called
- **THEN** it returns `'egon takes...'`

#### R1.2: Nothing

- **WHEN** `whisper('  ')` is called
- **THEN** it returns `''`

## Stop conditions

None beyond the general ones.

## Owner checklist

None.

## Implementation notes

```metrics
duration_minutes: 0
fix_rounds: 0
tokens: 123494
cost_usd: 0.07
session_seconds: 16
stopped: 0
```
