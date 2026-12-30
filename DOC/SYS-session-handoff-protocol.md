# SPQR session and handoff protocol

## Purpose

SPQR must always have one obvious current version of every product area, while
allowing any worker to stop, become rate-blocked, or hand the task to another
worker without losing the thread.

The filesystem answers three different questions:

- Product rooms answer: **What is true now?**
- `MOVE/` answers: **Who is working, and where may they make a mess?**
- Session records answer: **What happened, and where should work resume?**

```mermaid
flowchart TD
    M["MOVE scratch lane"] -->|"accepted work"| C["Canonical product room"]
    C -->|"tests and captures"| E["Evidence"]
    M -->|"session handoff"| S["Next worker"]
    S -->|"continues directly"| C
    E -->|"accepted lesson"| D["Permanent documentation"]
```

The arrows are the rule: scratch may feed the product, but it never becomes a
second product. A new worker continues in the same canonical room.

## 1. One canonical product room

Every product area has exactly one permanent room. Work on that product happens
there directly.

```text
CAN/
├── CAN-MANIFEST.md
├── SUR-surface/
├── COM-compositor/
├── SOC-sockets/
├── ART-visuals/
├── MOT-motion/
└── EVD-evidence/
```

`CAN/` is always the current Canvas. There is no Codex Canvas, OpenCode Canvas,
or Hermes Canvas. The same rule applies to `LIB/`, `COL/`, `WIN/`, and every
other product room.

Permanent product folders and filenames describe responsibilities, never the
agent, model, vendor, or temporary worker that touched them.

## 2. MOVE is the scratch yard

```text
MOVE/
├── I-CODEX/
│   └── SESSION/
├── II-OPENCODE/
│   └── SESSION/
├── III-HERMES/
│   └── SESSION/
├── IV-FREEBUFF/
│   └── SESSION/
└── V-CLAUDE/
    └── SESSION/
```

A worker may keep the following in its own lane:

- inventories and file maps;
- rough notes and proposed renames;
- migration scripts;
- temporary copies;
- rejected, uncertain, or unclassified material;
- session and handoff records.

`MOVE/` must never contain a competing implementation of a canonical product
room. Nothing in `MOVE/` is part of the product, build, or release.

When construction is accepted, preserve useful lessons in `DOC/`, verify that
all accepted work lives in canonical rooms, and delete `MOVE/`. The scaffolding
disappears; the finished product remains clean.

## 3. Session filenames

Every work period ends with a Markdown record in the worker's `SESSION/`
folder.

```text
SES-YY-MM-DD-topic-sequence.md
```

Examples:

```text
MOVE/II-OPENCODE/SESSION/SES-26-12-15-library-01.md
MOVE/II-OPENCODE/SESSION/SES-26-12-15-graph-01.md
MOVE/III-HERMES/SESSION/SES-26-12-16-library-02.md
```

Rules:

1. Use a short, stable, lowercase topic name.
2. The date is the date the session record is written.
3. The final number belongs to the topic, not the worker.
4. Continue the number across workers and across dates.
5. Before starting, search every lane for the highest number for that topic.
6. Read that record before touching the canonical room.
7. Write the next number in your own lane before stopping.

## 4. Worker changes and rate blocks

Any available worker may continue a task. Product files do not move between
worker lanes because the real work already lives in the canonical room.

```text
MOVE/II-OPENCODE/SESSION/SES-26-12-15-library-01.md  BLOCKED
MOVE/III-HERMES/SESSION/SES-26-12-16-library-02.md   COMPLETE
```

```mermaid
sequenceDiagram
    participant O as OpenCode
    participant L as Canonical LIB
    participant H as Hermes
    O->>L: Begin library task
    O-->>H: Write library-01 (blocked)
    H->>L: Read current work and continue
    H-->>H: Write library-02 (complete)
```

The continuing worker must:

1. read the latest session record;
2. inspect the canonical product room and its manifest;
3. continue the existing task instead of starting a parallel version;
4. record the previous session path and handoff reason;
5. write the next task-wide session number in its own lane.

## 5. Required session header

Begin each session record with:

```yaml
---
date: 2026-12-16
topic: library
session: 2
worker: Hermes
status: complete
canonical-room: LIB/
continued-from: ../../II-OPENCODE/SESSION/SES-26-12-15-library-01.md
handoff-reason: rate-blocked
---
```

Allowed status values:

```text
active | blocked | review | complete | accepted
```

Common handoff reasons:

```text
session-ended | rate-blocked | reassigned | review-requested | complete | none
```

## 6. The nine required handoff questions

Every session record must answer all nine. Use `None` when a question truly has
no answer; do not omit it.

1. What were you assigned?
2. What did you complete?
3. What remains unfinished?
4. What files did you add, change, move, or delete?
5. What decisions did you make, and why?
6. How did you verify the work?
7. What problems, risks, or unknowns did you find?
8. What should the next worker do?
9. What belongs in the permanent construction journal?

Question 9 filters meaningful history from ordinary sawdust. Accepted lessons,
failed assumptions, important constraints, and durable decisions move into the
permanent documents under `DOC/`.

## 7. Definition of done

A task is not done merely because code exists. It is done when:

- accepted work is in the one canonical product room;
- the room manifest reflects its current state;
- verification evidence exists in that room's evidence area;
- the final session record answers all nine questions;
- the next action is explicit, or the record states that none remains;
- durable lessons have been identified for the construction journal.

## 8. Never do this

- Never create worker-named folders inside a permanent product room.
- Never keep the only working implementation in `MOVE/`.
- Never restart a topic without reading its highest-numbered session.
- Never reuse or reset a topic's sequence when another worker takes over.
- Never claim completion without verification and a session record.
- Never delete `MOVE/` until accepted work and durable history are preserved.
