# CAN manifest

Structural task: DONE; merged. Product implementation: two fixtures verified, Canvas incomplete.

`CAN/` is the sole current Canvas room. Read [CAN-room.md](CAN-room.md) for
the full product acceptance gate. Worker scratch material belongs in `MOVE/`.

| Folder | Present | Missing | State |
| --- | --- | --- | --- |
| `SUR-surface/` | [Viewport host](SUR-surface/SUR-room.md) | Environmental layer host, authored scene, device safe-area evidence | Partial |
| `COM-compositor/` | [Sizing, movement, stacking, snapping and saved layout](COM-compositor/COM-room.md) | Display-change evidence on physical monitors | Partial |
| `SOC-sockets/` | [First fixture contract](SOC-sockets/SOC-fixture-contract.md) | Compatibility and capability checks | Draft and Counter verified |
| `ART-visuals/` | Art acceptance criteria | Approved empty scene and provenance | Prepared |
| `MOT-motion/` | Motion card and proof-of-life specification | Playback and interaction implementation | Prepared |
| `EVD-evidence/` | Structural receipt and [fixture cases](EVD-evidence/SOC-fixture-acceptance.md) | Full Canvas views and performance | Partial |

See [NEXT.md](../NEXT.md) for the current task.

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
