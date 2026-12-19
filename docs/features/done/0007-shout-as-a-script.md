---
id: "0007"
title: The shout as a script of the package
origin: owner
depends_on: []
touches: [package.json, src/shout.js, test/shout.test.js]
new_dependencies: {}
---

# The shout as a script of the package

## Goal

`bun run shout <text>` prints the text shouted. First built in a person's conversation with
`/egon:implement` (ADR-012 of egon), after an `egon run` stopped it because `package.json` was not
in `touches`.

## Context

The test bed of egon. `src/shout.js` has `shout(text)` (FR 0006). `package.json` has the
project's scripts; this FR adds one, so it is in `touches`.

## Scope

- A line `"shout": "bun src/shout.js"` in the `scripts` of `package.json`.
- `src/shout.js` prints `shout` of its arguments when it is run as a script.

## Out of scope

- Any other file.

## Requirements

### R1: The script

`package.json` has the script `shout`, and `bun run shout egon stops` prints `EGON STOPS!`.

#### R1.1: Run through the package

- **WHEN** `bun run shout egon stops` is run in the repository
- **THEN** it prints `EGON STOPS!` and ends with 0

## Stop conditions

None beyond the general ones.

## Owner checklist

None.

## Implementation notes

```metrics
build: conversation
duration_minutes: 1
fix_rounds: 0
stopped: 0
```
