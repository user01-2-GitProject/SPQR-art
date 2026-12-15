# Canonical work and session handoff protocol

Copy this document into any project. Replace the example workers and canonical
rooms with that project's names. The operating rules do not depend on a
particular agent, model, vendor, or programming language.

## Filesystem

Keep one canonical folder for each product area. That folder always contains
the current intended implementation.

Give each worker a temporary scratch lane:

```text
MOVE/
├── AGENT-GREEN/
│   └── SESSION/
├── AGENT-BLUE/
│   └── SESSION/
└── AGENT-ORANGE/
    └── SESSION/
```

Product work happens directly in the canonical product folder. Scratch notes,
inventories, experiments, uncertain material, temporary copies, and session
records belong in `MOVE/<worker>/`.

Never create competing product implementations in worker lanes. Worker names
must not appear in permanent product folder or product file names.

```mermaid
flowchart LR
    A["Agent scratch lane"] -->|"accepted changes"| C["One canonical room"]
    A -->|"handoff record"| N["Next available agent"]
    N -->|"continues"| C
    C -->|"verified result"| E["Evidence and permanent docs"]
```

## Session naming

End every work period with:

```text
MOVE/<worker>/SESSION/SES-YY-MM-DD-topic-sequence.md
```

The sequence belongs to the topic, not the worker. It continues across workers
and dates.

```text
MOVE/AGENT-GREEN/SESSION/SES-26-12-15-library-01.md
MOVE/AGENT-BLUE/SESSION/SES-26-12-16-library-02.md
```

Before starting or continuing a topic:

1. Search every worker lane for that topic.
2. Find the highest session number.
3. Read that record.
4. Inspect the canonical product folder and its manifest.
5. Continue the same implementation.

Before stopping:

1. Create the next task-wide session number in your own lane.
2. Link the previous session when one exists.
3. Record why work is stopping or changing hands.
4. Answer all nine handoff questions.

## Session template

```markdown
---
date: YYYY-MM-DD
topic: short-lowercase-topic
session: 1
worker: AGENT-GREEN
status: active | blocked | review | complete | accepted
canonical-room: PATH/TO/CANONICAL/FOLDER/
continued-from: path/to/previous/session.md | none
handoff-reason: session-ended | rate-blocked | reassigned | review-requested | complete | none
---

# Session handoff

## 1. What were you assigned?

Answer.

## 2. What did you complete?

Answer.

## 3. What remains unfinished?

Answer.

## 4. What files did you add, change, move, or delete?

List exact paths and actions.

## 5. What decisions did you make, and why?

Answer.

## 6. How did you verify the work?

List tests, builds, screenshots, inspections, or other evidence.

## 7. What problems, risks, or unknowns did you find?

Answer.

## 8. What should the next worker do?

Give the single best next action, followed by any additional steps.

## 9. What belongs in the permanent construction journal?

Record only durable decisions, useful failures, important constraints, and
lessons another builder should inherit.
```

Use `None` when a question has no answer. Never omit a question.

## Completion rule

A task or session without a handoff record is incomplete.

When the project is accepted, move durable lessons into permanent project
documentation, confirm all accepted work is in canonical folders, and delete
`MOVE/`. Preserve the blueprint; discard the sawdust.
