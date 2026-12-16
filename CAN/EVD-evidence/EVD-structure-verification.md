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
- Worker identity remains in `MOVE/III-HERMES/SESSION/` for this session and does not appear in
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
- `git grep -n 'I-CANVAS' -- README.md AGENTS.md DOC/DOC-MANIFEST.md DOC/SYS-session-handoff-protocol.md DOC/TPL-agent-session-handoff.md CAN ':!CAN/EVD-evidence/EVD-structure-verification.md'` — no current instructions, links, or canonical Canvas files identify `I-CANVAS/` as the Canvas room; the construction journal, historical session records, and this receipt retain the old path only as provenance.
- `git status --short` and `git diff --stat` — reviewed before commit.

## Documentation ambiguity recorded

Before migration, `README.md` §1 and §2 named `I-CANVAS/` as the first
construction room, while `DOC/SYS-session-handoff-protocol.md` §1 defined `CAN/`
as the permanent Canvas room and gave the responsibility names
`SUR-surface/`, `COM-compositor/`, `SOC-sockets/`, `ART-visuals/`, `MOT-motion/`,
and `EVD-evidence/`. The legacy room card used the older `CAN-*` folder names.
This migration adopted the protocol's canonical `CAN/` shape, preserved the
legacy room-card content, and retained old path mentions only in historical
session/evidence records.

## Boundary

This receipt proves the repository structure and documentation alignment only. It
is not evidence that Canvas behavior, rendering, motion, sockets, or production
builds are implemented.
