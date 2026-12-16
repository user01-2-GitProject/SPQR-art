---
date: 2026-12-16
topic: canonical-canvas
session: 1
worker: OpenCode
status: review
canonical-room: CAN/
continued-from: none
handoff-reason: review-requested
---

# Session handoff

## 1. What were you assigned?

Establish `CAN/` as the sole canonical Canvas room, reconcile the useful
`I-CANVAS/` documentation with the repository's documented filesystem and naming
rules, and open a pull request without importing product source code.

## 2. What did you complete?

Moved the complete legacy Canvas blueprint into the documented `CAN/` room shape,
renamed responsibility folders and room cards, removed the competing
`I-CANVAS/` tree, updated repository-facing documentation, added a structural
evidence receipt, and made the manifest explicit about present, empty, and next
states.

## 3. What remains unfinished?

Canvas implementation, socket contracts, rendering, motion behavior, and product
behavior evidence remain intentionally empty. The pull request still needs normal
review; it must not be merged in this session.

## 4. What files did you add, change, move, or delete?

- Added `CAN/` and its six documented subrooms.
- Moved and renamed all useful files from `I-CANVAS/` into `CAN/`.
- Replaced `CAN/CAN-MANIFEST.md` with the current structural manifest.
- Added `CAN/EVD-evidence/EVD-structure-verification.md`.
- Changed `README.md`, `DOC/DOC-MANIFEST.md`, and
  `DOC/MIG-construction-journal.md`.
- Added this handoff at
  `MOVE/II-OPENCODE/SESSION/SES-26-12-16-canonical-canvas-01.md`.
- Deleted the obsolete `I-CANVAS/` directory by moving its contents; no old
  source repository was modified.

## 5. What decisions did you make, and why?

Used `CAN/` with `SUR-surface/`, `COM-compositor/`, `SOC-sockets/`,
`ART-visuals/`, `MOT-motion/`, and `EVD-evidence/` because that exact shape is
specified by the session-handoff protocol. Kept implementation areas empty and
left old repository paths as candidate references because the task is structural
only and the repository explicitly forbids donor import without an accepted
socket and evidence gate.

## 6. How did you verify the work?

Read the repository instructions, README, session protocol, documentation
manifest, legacy Canvas manifest, every legacy room card, and the visual-media
rules before editing. Inventoried the full legacy tree, ran `git diff --check`,
checked permanent files for stale `I-CANVAS/` references, reviewed the diff and
status, and recorded the results in `CAN/EVD-evidence/EVD-structure-verification.md`.

## 7. What problems, risks, or unknowns did you find?

The repository's earlier README and `I-CANVAS/` layout contradicted the newer
canonical-room protocol. Historical session records still mention that earlier
layout as provenance; they were preserved rather than rewritten. No product
behavior can be claimed from this structural migration.

## 8. What should the next worker do?

Review this branch and PR against the repository protocol, then, if accepted,
define and verify the first SPQR-owned Canvas socket for one generic fixture
without importing the fixture implementation.

## 9. What belongs in the permanent construction journal?

The durable lesson is that worker identity belongs in `MOVE/`, while permanent
Canvas paths name responsibilities. A canonical-room migration is complete only
when filesystem shape, links, manifest, evidence, and handoff records agree.
