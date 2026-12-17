# CAN manifest

Structural task: DONE; ready for review. Product implementation: NOT STARTED.

`CAN/` is the sole current Canvas room. Read [CAN-room.md](CAN-room.md) for
the full product acceptance gate. Worker scratch material belongs in `MOVE/`.

| Folder | Present | Missing | State |
| --- | --- | --- | --- |
| `SUR-surface/` | Surface room card | Viewport implementation and tests | Prepared |
| `COM-compositor/` | Compositor room card | Geometry, focus, persistence and recovery | Prepared |
| `SOC-sockets/` | Socket responsibilities | First concrete socket contract and checks | Prepared |
| `ART-visuals/` | Art acceptance criteria | Approved empty scene and provenance | Prepared |
| `MOT-motion/` | Motion card and proof-of-life specification | Playback and interaction implementation | Prepared |
| `EVD-evidence/` | Structural verification receipt | Product behavior captures and tests | Structure verified |

Next task: define the first Canvas socket contract and its acceptance cases for
a generic fixture. Incoming components must fit the Canvas-owned contract.
Review this structure before beginning implementation.

Verification: [EVD-structure-verification.md](EVD-evidence/EVD-structure-verification.md).

Existing evidence located during planning:

- Old motion asset: `apps/desktop/src/plugins/spqr/assets/colosseum-animated.mp4`
  — 7.93-second ambient take; candidate reference, not yet copied. The app does
  not wait for the clip to finish.
- Old splash implementation: `apps/desktop/src/components/spqr-launch-splash.tsx`
  — 3.22-second minimum choreography; candidate behavior reference, not yet copied.
- Old splash tests: `apps/desktop/src/components/spqr-launch-splash.test.tsx`
  — candidate timing/fallback evidence, not yet copied.

| Original path | New path | Purpose | Confidence | Dependencies | License | Status |
|---|---|---|---|---|---|---|

Allowed statuses: `candidate`, `copied`, `installed`, `verified`, `rejected`,
or `deferred`.
