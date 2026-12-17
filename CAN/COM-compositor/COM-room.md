# CAN compositor

## Accepts

Geometry, viewport bounds, z-order, focus order, overlap, tiling, snapping,
staggering, saved compositions, and recovery from unreachable positions.

## Rejects

Feature content and assumptions about what an installed component does.

## Done when

Generic fixtures can move, resize, layer, snap, persist, restore, and recover
across display changes without the compositor knowing their implementation.

## Manual sizing

Open [Draft](../SOC-sockets/SOC-fixture.html) and drag any window border or
corner. The striped lower-right grip also accepts arrow keys when focused.
Each press moves the right or bottom edge by 10 CSS pixels. Hold Shift for
one pixel. Tab moves on to the next control.

[Resize handling](COM-resize.js) measures from the original pointer position
and keeps the opposite edge fixed. The host receives the new origin and size
together, then sends one bounds update to the adapter. The viewport takes
priority over the declared minimum on small screens. Stow retains the live
bounds. Close or reload starts a new window at the preferred size.
