---
id: "0004"
title: A text reversed
origin: owner
depends_on: []
touches: [src/reverse.js, test/reverse.test.js]
new_dependencies: {}
---

# A text reversed

## Goal

A function reverses a text, so that egon builds an FR in a project whose check reads a `.env`
the clone gets from `local_env` (FR 0021 of egon).

## Context

The test bed of egon: `verify` reads `.env`, which git ignores; only the core's copy brings it
into each clone.

## Scope

- `reverse(text)` in `src/reverse.js`, with tests in `test/reverse.test.js`.

## Out of scope

- Any other file.

## Requirements

### R1: A text reversed

`reverse(text)` returns the characters of the text in the opposite order.

#### R1.1: A word

- **WHEN** `reverse('egon')` is called
- **THEN** it returns `'noge'`

#### R1.2: An empty text

- **WHEN** `reverse('')` is called
- **THEN** it returns `''`

## Stop conditions

None beyond the general ones.

## Owner checklist

None.
