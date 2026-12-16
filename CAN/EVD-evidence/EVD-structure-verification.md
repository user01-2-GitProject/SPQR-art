# CAN structural verification

**Date:** December 16, 2026
**Scope:** Canonical-room construction only

## Verified facts

- `CAN/` is the only permanent Canvas room in the repository.
- The former `I-CANVAS/` tree has been moved into the documented `CAN/` room
  shape; no competing Canvas was created.
- Canonical folder names follow `SYS-session-handoff-protocol.md`:
  `SUR-surface/`, `COM-compositor/`, `SOC-sockets/`, `ART-visuals/`,
  `MOT-motion/`, and `EVD-evidence/`.
- Worker identity remains in `MOVE/II-OPENCODE/SESSION/` and does not appear in
  permanent Canvas paths.
- No product source code or donor architecture was copied.
- The Canvas manifest records prepared rooms, empty areas, preserved references,
  and the single best next task.

## Commands and results

- `find I-CANVAS -type f -o -type d | sort` — inventoried the complete legacy
  tree before migration.
- Read `AGENTS.md`, `README.md`, `DOC/SYS-session-handoff-protocol.md`, the
  documentation manifest, the Canvas manifest, and every legacy Canvas room card
  before moving files.
- `git diff --check` — passed after the structural edits.
- `git grep -n 'I-CANVAS' -- README.md AGENTS.md DOC/DOC-MANIFEST.md DOC/SYS-session-handoff-protocol.md CAN` — no current instructions, links, or canonical Canvas files still identify `I-CANVAS/` as the Canvas room.
- `git status --short` and `git diff --stat` — reviewed before commit.

## Boundary

This receipt proves the repository structure and documentation alignment only. It
is not evidence that Canvas behavior, rendering, motion, sockets, or production
builds are implemented.
