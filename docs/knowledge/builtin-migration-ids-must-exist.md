---
type: invariant
title: Built-in migration IDs must remain in JOKES
description: Every ID named by BUILTIN_JOKE_MIGRATIONS must resolve in the current built-in catalogue or PostgreSQL app initialization raises KeyError.
tags: [jokes, postgres, deployment, migrations]
status: stable
generated: { by: knockknock-architect/gpt-5.6-terra, at: 2026-12-28T06:03:39Z }
sources:
  - { id: registry, resource: "https://github.com/chfields/knock-knock-jokes/blob/163e30946ad01bef01eeb963b578a42b81787c75/knockknock/joke_store.py#L5-L8" }
  - { id: apply, resource: "https://github.com/chfields/knock-knock-jokes/blob/163e30946ad01bef01eeb963b578a42b81787c75/knockknock/joke_store.py#L128-L153" }
wardby:
  schema: 1
  roles: [builder, reviewer, planner]
  affects: ["knockknock/jokes.py", "knockknock/joke_store.py", "tests/**"]
  citations:
    - { id: registry, repo: github:chfields/knock-knock-jokes, path: knockknock/joke_store.py, lines: [5, 8], symbol: BUILTIN_JOKE_MIGRATIONS, sha: 163e30946ad01bef01eeb963b578a42b81787c75, spanHash: sha256:a5855b120c32f2e6cdf321353c13987e7f6b861d955eb512e45503a9afc650b4 }
    - { id: apply, repo: github:chfields/knock-knock-jokes, path: knockknock/joke_store.py, lines: [128, 153], symbol: PostgresJokeStore._apply_builtin_joke_migrations, sha: 163e30946ad01bef01eeb963b578a42b81787c75, spanHash: sha256:b777770160fe5d62ae06bcaaf61cd1bf9c84e1728474437af415475e1960a00e }
  confidence: high
---

`BUILTIN_JOKE_MIGRATIONS` stores built-in IDs as strings,[^registry] but the
migration runner constructs its lookup from the supplied `JOKES` iterable and
indexes it directly for each recorded ID.[^apply] A stale migration ID therefore
raises `KeyError` while `PostgresJokeStore` initializes, preventing a database-
backed web application from starting.

**What to do:** add the `JOKES` entry and its migration ID together, and do not
remove or rename a built-in ID while any migration registry entry still names it.
Cover each registry entry with PostgreSQL-backed initialization tests.

[^registry]: knockknock/joke_store.py, BUILTIN_JOKE_MIGRATIONS
[^apply]: knockknock/joke_store.py, PostgresJokeStore._apply_builtin_joke_migrations
