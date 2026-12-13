---
base: main
paths:
  features: docs/features
  builds: off
  reviews: off
  specs: off
  design: off
test_env: none
commands:
  setup: bun install --frozen-lockfile
  verify: grep -q '^GREETING=hello' .env && bun test
merge: auto-unprotected
required_checks: [ci]
local_env: [.env]
identity: app
language: en
permission_mode: auto
sessions:
  pick: { model: sonnet, effort: low }
  build: { model: sonnet, effort: medium }
  review: { model: sonnet, effort: medium }
limits:
  fix_rounds: 2
  session_minutes: 30
  command_minutes: 5
  ci_minutes: 15
  post_merge_minutes: 15
  answer_hours: 24
---

A test bed of egon for a base without protection (FR 0019), run on Bun (FR 0022): `bun test`
runs the tests, which use `node:test`; the one dependency is `@types/bun`.
Keep every change as small as the FR allows.
