---
id: "0003"
title: A text in title case
origin: owner
depends_on: []
touches: [src/case.js, test/case.test.js]
new_dependencies: {}
---

# A text in title case

## Goal

A function writes a text in title case, so that egon merges a second change of code alone on a
base without protection, after its review of FR 0019.

## Context

The test bed of FR 0019 of egon: no path of CODEOWNERS and no agent configuration, so with
`merge: auto-unprotected` egon merges it once the check `ci` is green, and `post_merge` waits
for `ci` on `main` after the merge.

## Scope

- `titleCase(text)` in `src/case.js`, with tests in `test/case.test.js`.

## Out of scope

- Any other file.

## Requirements

### R1: A text in title case

`titleCase(text)` returns the text with the first letter of each word in upper case and the
rest in lower case, words split at whitespace, which it keeps.

#### R1.1: Two words

- **WHEN** `titleCase('hello WORLD')` is called
- **THEN** it returns `'Hello World'`

#### R1.2: An empty text

- **WHEN** `titleCase('')` is called
- **THEN** it returns `''`

## Stop conditions

None beyond the general ones.

## Owner checklist

None.

## Implementation notes

```metrics
duration_minutes: 0
fix_rounds: 0
tokens: 133378
cost_usd: 0.08
session_seconds: 18
stopped: 0
```
