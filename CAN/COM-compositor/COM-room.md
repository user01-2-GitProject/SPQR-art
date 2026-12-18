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

## Moving a window

Drag the dotted grip or title text to move a window. Tab to the title and
use arrow keys for 10-pixel steps or Shift + arrows for one pixel. The
text field keeps its usual cursor keys. Stow and Close have separate targets.

[Movement](COM-move.js) captures the active pointer and tracks its offset
from the window origin. Release, cancellation or loss of capture ends the
drag. The host clamps the entire rectangle to the visible viewport. Stow
keeps the position in memory. Restore rechecks available space. Closing or
reloading discards the position along with the draft.

## Stacking

Open Draft, then Counter. Press an exposed area of Draft to raise it, or
Tab into the covered window. Selecting a slot also raises its window.
Stowing the front window reveals the one underneath. Restore brings it
forward again.

[Stacking](COM-stack.js) ranks visible windows by CSS z-index. Each raise
preserves the relative order of the others and assigns consecutive ranks.
DOM order stays fixed so Tab follows mount order and a drag can continue
through a change in stacking.
