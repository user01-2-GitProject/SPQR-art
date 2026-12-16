# CAN manifest

`CAN/` is the sole canonical Canvas room. It contains the current Canvas
blueprint and evidence boundary; worker identity appears only in `MOVE/`, session
records, and Git history. This session's handoff is in
`MOVE/III-HERMES/SESSION/SES-26-12-16-canonical-canvas-01.md`.

## Current state

| Path | Responsibility | State | Next |
|---|---|---|---|
| `CAN-room.md` | Canvas boundary, admission rule, and definition of done | Exists; documentation only | Keep as the room gate |
| `SUR-surface/` | Root viewport and empty authored world host | Prepared; empty | Define the first surface contract |
| `COM-compositor/` | Geometry, focus, z-order, snapping, and recovery | Prepared; empty | Define compositor state and recovery evidence |
| `SOC-sockets/` | SPQR-owned female contracts for incoming components | Prepared; empty | Specify the first socket and adapter boundary |
| `ART-visuals/` | Scene, materials, light, typography, and sound identity | Prepared; empty | Approve the empty Canvas art direction |
| `MOT-motion/` | Summon, arrange, snap, stow, interruption, and reduced motion | Prepared; design contract only | Select and verify one bounded proof-of-life motion |
| `EVD-evidence/` | Verification records, captures, receipts, and decisions | Structural receipt only | Add evidence for the first accepted Canvas behavior |

No product source code, donor architecture, or worker-specific implementation has
been imported into this room.

## Preserved planning evidence

These references remain outside `CAN/` because they are source-repository
candidates, not accepted Canvas files:

- `apps/desktop/src/plugins/spqr/assets/colosseum-animated.mp4` — candidate
  ambient motion reference, recorded as a 7.93-second take; the app does not
  wait for the clip to finish.
- `apps/desktop/src/components/spqr-launch-splash.tsx` — candidate choreography
  reference, recorded as approximately 3.22 seconds minimum.
- `apps/desktop/src/components/spqr-launch-splash.test.tsx` — candidate timing
  and fallback evidence.
- `DOC/MEDIA/IMG/IMG-CAN-workspace-windows-poc-01.webp` and
  `DOC/MEDIA/VID/VID-CAN-workspace-windows-poc-01.mp4` — historical proof of
  direction, not proof that the canonical Canvas is implemented.

## Status vocabulary

Use `candidate`, `copied`, `installed`, `verified`, `rejected`, or `deferred` for
future source-admission rows. A row must name its original path, canonical path,
purpose, confidence, dependencies, license, and status before anything is
copied into `CAN/`.

## Single best next task

Define and verify the first SPQR-owned Canvas socket for one generic fixture,
keeping the fixture implementation out of this repository until the socket and
its evidence gate are accepted.
