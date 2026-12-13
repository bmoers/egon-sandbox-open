---
id: "0005"
title: The words of a text counted
origin: owner
depends_on: []
touches: [src/words.js, test/words.test.js]
new_dependencies: {}
---

# The words of a text counted

## Goal

A function counts the words of a text, so that egon builds an FR in a project that runs on Bun
(FR 0022 of egon): its `setup` is `bun install`, its `verify` `bun test`.

## Context

The test bed of egon: `verify` reads `.env`, which git ignores, and runs `bun test`; the tests use
`node:test`, which Bun runs.

## Scope

- `countWords(text)` in `src/words.js`, with tests in `test/words.test.js`.

## Out of scope

- Any other file.

## Requirements

### R1: The words counted

`countWords(text)` returns how many words the text has: runs of characters between whitespace.

#### R1.1: Words

- **WHEN** `countWords('egon runs on Bun')` is called
- **THEN** it returns `4`

#### R1.2: Only whitespace

- **WHEN** `countWords('  ')` or `countWords('')` is called
- **THEN** it returns `0`

## Stop conditions

None beyond the general ones.

## Owner checklist

None.

## Implementation notes

```metrics
duration_minutes: 0
fix_rounds: 0
tokens: 133130
cost_usd: 0.13
session_seconds: 21
stopped: 0
```
