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
bounds. Close clears the saved geometry, so the next open starts at the
preferred size.

## Moving a window

Drag the dotted grip or title text to move a window. Tab to the title and
use arrow keys for 10-pixel steps or Shift + arrows for one pixel. The
text field keeps its usual cursor keys. Stow and Close have separate targets.

[Movement](COM-move.js) captures the active pointer and tracks its offset
from the window origin. Release, cancellation or loss of capture ends the
drag. The host clamps the entire rectangle to the visible viewport and keeps it
below the slot row when the window fits there. Stow
keeps the position. Restore rechecks available space. Close discards the
position along with the draft; reload keeps the geometry and starts a fresh
draft.

## Stacking

Open Draft, then Counter. Press an exposed area of Draft to raise it, or
Tab into the covered window. Selecting a slot also raises its window.
Stowing the front window reveals the one underneath. Restore brings it
forward again.

[Stacking](COM-stack.js) ranks visible windows by CSS z-index. Each raise
preserves the relative order of the others and assigns consecutive ranks.
DOM order stays fixed so Tab follows mount order and a drag can continue
through a change in stacking.

## Edge snapping

Drag the title until the pointer is within 16 CSS pixels of an edge.
The dashed gold outline previews the target. Release to snap. Left and
right win at corners. Drag away to regain the previous size under the
pointer. With the title focused, Ctrl + arrow snaps and Escape restores
the last free rectangle. Ordinary arrow movement or manual sizing makes
the current rectangle free again.

[Snap geometry](COM-snap.js) targets half the available area along the
chosen axis. It keeps the slot row clear when space permits and respects
each adapter's limits. Two halves can overlap on narrow displays or leave
a gap on wide ones. A snapped window remembers the edge through stow and
recomputes its bounds on restore or viewport change.

## Saved layout

Opening a window again, or reloading the page and opening it, returns the
position and size it had. A snapped window returns its edge and is recomputed
for the current viewport. A free window is clamped back into view without
overwriting its saved rectangle. Only user actions save. Stowed windows keep
their saved geometry. Close removes it, so the next open starts at the preferred
size.

[Layout storage](COM-store.js) keeps one versioned entry per component and
instance pair in browser storage: the free rectangle and, when snapped, the
edge. Bad, missing or unreadable data is ignored and the preferred bounds are
used. Fixture content stays in memory and is not saved. Browsers block storage
for some file URLs; the window then works without saved geometry.

The same entry list records which windows were open, back to front. A page that
calls `canvas.reopen()` after connecting its slots gets them back in that order.
Stowed windows stay stowed. The fixture page does not call it.

## Arranging

`canvas.arrange(layout)` places every open window at once and saves the result.
[Arrangements](COM-arrange.js) supplies `tile`, a grid that fills the space below
the slot row, and `stagger`, a stepped overlap with every title in reach.
A window's minimum size wins, so tiles can overlap on a small screen.
`canvas.stowAll()` stows every open window.
