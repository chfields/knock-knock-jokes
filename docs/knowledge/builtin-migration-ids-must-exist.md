---
type: invariant
title: Built-in migration IDs must exist in the catalogue
description: Every ID in a pending built-in migration must resolve in JOKES or PostgreSQL application startup fails before the catalogue is available.
tags: [jokes, postgres, migrations, deployment]
status: stable
generated: { by: knockknock-architect/gpt-5.6-terra, at: 2026-12-07T06:04:06Z }
sources:
  - { id: registry, resource: "https://github.com/chfields/knock-knock-jokes/blob/163e30946ad01bef01eeb963b578a42b81787c75/knockknock/joke_store.py#L9-L12" }
  - { id: apply, resource: "https://github.com/chfields/knock-knock-jokes/blob/163e30946ad01bef01eeb963b578a42b81787c75/knockknock/joke_store.py#L128-L153" }
wardby:
  schema: 1
  roles: [builder, reviewer, planner]
  affects: ["knockknock/jokes.py", "knockknock/joke_store.py", "tests/test_web.py"]
  citations:
    - { id: registry, repo: github:chfields/knock-knock-jokes, path: knockknock/joke_store.py, lines: [9, 12], symbol: BUILTIN_JOKE_MIGRATIONS, sha: 163e30946ad01bef01eeb963b578a42b81787c75, spanHash: sha256:fae53c831ec6fad6d0e1bbb8dbeb2e05abc29024e20c6ce96b2d28363609f5d7 }
    - { id: apply, repo: github:chfields/knock-knock-jokes, path: knockknock/joke_store.py, lines: [128, 153], symbol: PostgresJokeStore._apply_builtin_joke_migrations, sha: 163e30946ad01bef01eeb963b578a42b81787c75, spanHash: sha256:b777770160fe5d62ae06bcaaf61cd1bf9c84e1728474437af415475e1960a00e }
  confidence: high
---

`BUILTIN_JOKE_MIGRATIONS` names catalogue IDs rather than carrying a copy of
their joke data.[^registry] After it claims a pending migration, the PostgreSQL
store looks up every named ID in a dictionary built from `JOKES` with direct
indexing.[^apply] A removed or misspelled ID therefore raises `KeyError` during
application construction, preventing the PostgreSQL-backed catalogue from
starting.

**What to do:** add the `JOKES` entry and its migration ID together, and retain
the migration entry for deployments that have not applied it yet. Test a fresh
and an existing PostgreSQL catalogue when changing either list.

[^registry]: knockknock/joke_store.py, BUILTIN_JOKE_MIGRATIONS
[^apply]: knockknock/joke_store.py, PostgresJokeStore._apply_builtin_joke_migrations
