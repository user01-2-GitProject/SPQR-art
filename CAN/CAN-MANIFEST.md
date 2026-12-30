# CAN manifest

Structural task: DONE; merged. Product implementation: MVP running in the [workspace](../WIN/WIN-room.md); owner approval pending.

`CAN/` is the sole current Canvas room. Read [CAN-room.md](CAN-room.md) for
the full product acceptance gate. Worker scratch material belongs in `MOVE/`.

| Folder | Present | Missing | State |
| --- | --- | --- | --- |
| `SUR-surface/` | [Viewport host and scene layer](SUR-surface/SUR-room.md) | Device safe-area evidence | Partial |
| `COM-compositor/` | [Sizing, movement, stacking, snapping, arranging and saved layout](COM-compositor/COM-room.md) | Display-change evidence on physical monitors | Partial |
| `SOC-sockets/` | [Fixture contract and tool chooser](SOC-sockets/SOC-fixture-contract.md) | Compatibility and capability checks | Draft, Counter and five tools verified |
| `ART-visuals/` | [Candidate scene and theme](ART-visuals/ART-room.md) | Sound | Scene made by Jimmy |
| `MOT-motion/` | [Launch, summon and stow motion](MOT-motion/MOT-room.md) | Snap motion, owner approval of timing | Partial |
| `EVD-evidence/` | Structural receipt and [fixture cases](EVD-evidence/SOC-fixture-acceptance.md) | Performance budget, touch | Partial |

See [NEXT.md](../NEXT.md) for the current task.

Verification: [EVD-structure-verification.md](EVD-evidence/EVD-structure-verification.md).

Existing evidence located during planning:

- Old motion asset: `apps/desktop/src/plugins/spqr/assets/colosseum-animated.mp4`
  — 7.93-second ambient take; now installed. The app does
  not wait for the clip to finish.
- Old splash implementation: `apps/desktop/src/components/spqr-launch-splash.tsx`
  — 3.22-second minimum choreography; candidate behavior reference, not yet copied.
- Old splash tests: `apps/desktop/src/components/spqr-launch-splash.test.tsx`
  — candidate timing/fallback evidence, not yet copied.

| Original path | New path | Purpose | Confidence | Dependencies | License | Status |
|---|---|---|---|---|---|---|
| `apps/desktop/src/plugins/spqr/assets/colosseum.webp` (spqr-desktop) | [ART-market.webp](ART-visuals/ART-market.webp) | Empty scene still | Owner's work | None | Owner's work | `installed` |
| `apps/desktop/src/plugins/spqr/assets/colosseum-animated.mp4` (spqr-desktop) | [ART-market-pulse.mp4](ART-visuals/ART-market-pulse.mp4) | Launch movement | Owner's work | None | Owner's work | `installed` |

Allowed statuses: `candidate`, `copied`, `installed`, `verified`, `rejected`,
or `deferred`.
