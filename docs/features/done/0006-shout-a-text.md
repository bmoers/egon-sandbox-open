---
id: "0006"
title: A text shouted
origin: owner
depends_on: []
touches: [src/shout.js, test/shout.test.js]
new_dependencies: {}
---

# A text shouted

## Goal

A function turns a text into a shout, so that egon builds an FR whose reservation is a commit
(FR 0024 of egon): the branch starts at `chore(fr): reserve 0006`, and the tests come after it.

## Context

The test bed of egon: `verify` reads `.env`, which git ignores, and runs `bun test`; the tests use
`node:test`, which Bun runs. `src/words.js` and `test/words.test.js` show the form.

## Scope

- `shout(text)` in `src/shout.js`, with tests in `test/shout.test.js`.

## Out of scope

- Any other file.

## Requirements

### R1: The text shouted

`shout(text)` returns the text in upper case, trimmed, with one `!` at its end.

#### R1.1: A text

- **WHEN** `shout('egon reserves')` is called
- **THEN** it returns `'EGON RESERVES!'`

#### R1.2: Already shouted

- **WHEN** `shout('  done!  ')` is called
- **THEN** it returns `'DONE!'`

#### R1.3: Nothing to shout

- **WHEN** `shout('')` or `shout('   ')` is called
- **THEN** it returns `''`

## Stop conditions

None beyond the general ones.

## Owner checklist

None.

## Implementation notes

```metrics
duration_minutes: 0
fix_rounds: 0
tokens: 127978
cost_usd: 0.13
session_seconds: 20
stopped: 0
```
