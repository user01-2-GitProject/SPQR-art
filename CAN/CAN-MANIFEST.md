# CAN manifest

Room cards copied from `I-CANVAS/` (worker-prefixed `I-DOC-` → canonical `DOC-`). No source files have been packed yet.

Existing evidence located during planning (from old repository, not yet copied):

- Old motion asset: `apps/desktop/src/plugins/spqr/assets/colosseum-animated.mp4`
  — 7.93-second ambient take; candidate reference, not yet copied. The app does
  not wait for the clip to finish.
- Old splash implementation: `apps/desktop/src/components/spqr-launch-splash.tsx`
  — 3.22-second minimum choreography; candidate behavior reference, not yet copied.
- Old splash tests: `apps/desktop/src/components/spqr-launch-splash.test.tsx`
  — candidate timing/fallback evidence, not yet copied.

| Original path | New path | Purpose | Confidence | Dependencies | License | Status |
|---|---|---|---|---|---|---|
| `I-CANVAS/CAN-surface/I-DOC-CAN-surface-room.md` | `CAN/CAN-surface/DOC-CAN-surface-room.md` | Surface room card | High | — | — | copied |
| `I-CANVAS/CAN-compositor/I-DOC-CAN-compositor-room.md` | `CAN/CAN-compositor/DOC-CAN-compositor-room.md` | Compositor room card | High | — | — | copied |
| `I-CANVAS/CAN-sockets/I-DOC-CAN-sockets-room.md` | `CAN/CAN-sockets/DOC-CAN-sockets-room.md` | Sockets room card | High | — | — | copied |
| `I-CANVAS/CAN-art/I-DOC-CAN-art-room.md` | `CAN/CAN-art/DOC-CAN-art-room.md` | Art room card | High | — | — | copied |
| `I-CANVAS/CAN-motion/I-DOC-CAN-motion-room.md` | `CAN/CAN-motion/DOC-CAN-motion-room.md` | Motion room card | High | — | — | copied |
| `I-CANVAS/CAN-motion/I-DOC-CAN-proof-of-life.md` | `CAN/CAN-motion/DOC-CAN-proof-of-life.md` | Proof-of-life spec | High | — | — | copied |
| `I-CANVAS/CAN-evidence/I-DOC-CAN-evidence-room.md` | `CAN/CAN-evidence/DOC-CAN-evidence-room.md` | Evidence room card | High | — | — | copied |
| `I-CANVAS/I-DOC-CAN-room.md` | `CAN/DOC-CAN-room.md` | Canvas room card | High | — | — | copied |
| `apps/desktop/src/plugins/spqr/assets/colosseum-animated.mp4` | `CAN/CAN-motion/colosseum-animated.mp4` | Ambient motion reference | Medium | — | — | candidate |
| `apps/desktop/src/components/spqr-launch-splash.tsx` | `CAN/CAN-motion/spqr-launch-splash.tsx` | Launch choreography reference | Medium | — | — | candidate |
| `apps/desktop/src/components/spqr-launch-splash.test.tsx` | `CAN/CAN-motion/spqr-launch-splash.test.tsx` | Timing/fallback tests reference | Medium | — | — | candidate |

Allowed statuses: `candidate`, `copied`, `installed`, `verified`, `rejected`,
or `deferred`.

## Room inventory

| Subroom | Room card | State |
|---|---|---|
| `CAN-surface/` | `DOC-CAN-surface-room.md` | Prepared |
| `CAN-compositor/` | `DOC-CAN-compositor-room.md` | Prepared |
| `CAN-sockets/` | `DOC-CAN-sockets-room.md` | Prepared |
| `CAN-art/` | `DOC-CAN-art-room.md` | Prepared |
| `CAN-motion/` | `DOC-CAN-motion-room.md`, `DOC-CAN-proof-of-life.md` | Prepared |
| `CAN-evidence/` | `DOC-CAN-evidence-room.md` | Prepared |

## Next actions

1. Pack candidate source files from old repository into appropriate subrooms (when packing tickets are assigned).
2. Update all repository references from `I-CANVAS/` to `CAN/`.
3. Verify `CAN/` is the sole canonical Canvas room.
4. Delete `I-CANVAS/` after verification.