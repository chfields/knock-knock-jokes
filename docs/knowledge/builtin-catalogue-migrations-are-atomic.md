---
type: invariant
title: Built-in catalogue migrations record success atomically
description: PostgreSQL records a built-in migration only in the transaction that inserts its jokes, so a failed migration is retried rather than silently skipped.
tags: [jokes, postgres, migration, deployment]
status: stable
generated: { by: knockknock-architect/gpt-5.6-terra, at: 2026-11-30T06:04:12Z }
sources:
  - { id: migration, resource: "https://github.com/chfields/knock-knock-jokes/blob/163e30946ad01bef01eeb963b578a42b81787c75/knockknock/joke_store.py#L128-L153" }
wardby:
  schema: 1
  roles: [builder, reviewer, planner]
  affects: ["knockknock/joke_store.py", "knockknock/jokes.py", "tests/test_web.py"]
  citations:
    - { id: migration, repo: github:chfields/knock-knock-jokes, path: knockknock/joke_store.py, lines: [128, 153], symbol: PostgresJokeStore._apply_builtin_joke_migrations, sha: 163e30946ad01bef01eeb963b578a42b81787c75, spanHash: sha256:b777770160fe5d62ae06bcaaf61cd1bf9c84e1728474437af415475e1960a00e }
  confidence: high
---

`_apply_builtin_joke_migrations()` inserts each migration marker with
`RETURNING` and inserts its referenced jokes in the same database transaction.[^migration]
If a referenced joke is absent or an insertion fails, the transaction rolls back,
including its marker. A later startup can therefore retry the migration instead
of treating an incomplete catalogue update as applied.

**What to do:** keep the marker write and every migration insertion in one
transaction. Do not record a migration before its catalogue changes have
successfully committed.

[^migration]: knockknock/joke_store.py, PostgresJokeStore._apply_builtin_joke_migrations
