---
type: pitfall
title: PostgreSQL ID prefixes consume otherwise free base IDs
description: PostgresJokeStore treats every ID beginning with a new joke's base ID as a collision, while MemoryJokeStore checks exact IDs only.
tags: [jokes, postgres, identifiers]
status: stable
generated: { by: knockknock-architect/gpt-5.6-terra, at: 2026-12-21T06:04:35Z }
sources:
  - { id: memory, resource: "https://github.com/chfields/knock-knock-jokes/blob/163e30946ad01bef01eeb963b578a42b81787c75/knockknock/joke_store.py#L54-L70" }
  - { id: postgres, resource: "https://github.com/chfields/knock-knock-jokes/blob/163e30946ad01bef01eeb963b578a42b81787c75/knockknock/joke_store.py#L168-L181" }
wardby:
  schema: 1
  roles: [builder, reviewer]
  affects: ["knockknock/joke_store.py", "knockknock/web.py", "tests/test_web.py"]
  citations:
    - { id: memory, repo: github:chfields/knock-knock-jokes, path: knockknock/joke_store.py, lines: [54, 70], symbol: MemoryJokeStore.create, sha: 163e30946ad01bef01eeb963b578a42b81787c75, spanHash: sha256:132173a992525ef4c09711fd76fcb5976a2aa801e6d0a6d080b0b6785199e1e2 }
    - { id: postgres, repo: github:chfields/knock-knock-jokes, path: knockknock/joke_store.py, lines: [168, 181], symbol: PostgresJokeStore.create, sha: 163e30946ad01bef01eeb963b578a42b81787c75, spanHash: sha256:8deedec10dde11c77c70d647ae9705f5fd7467fc4544c8b4a5e85f8986908a18 }
  confidence: high
---

`MemoryJokeStore.create()` only increments an ID when that exact key already
exists.[^memory] `PostgresJokeStore.create()` instead fetches every ID matching
`base_id + "%"` before choosing a suffix.[^postgres] Thus an existing `catnip`
causes a new `Cat` joke to receive `cat-2` in PostgreSQL even when `cat` is
available; the memory store assigns `cat`.

**What to do:** do not assume generated IDs match between local and PostgreSQL
catalogues when one ID is a prefix of another. Use exact base-ID matching (and
explicit suffix matching) if parity is required.

[^memory]: knockknock/joke_store.py, MemoryJokeStore.create
[^postgres]: knockknock/joke_store.py, PostgresJokeStore.create
