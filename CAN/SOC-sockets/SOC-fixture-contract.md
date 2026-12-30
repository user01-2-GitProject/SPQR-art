# First Canvas fixture socket

Status: First fixture passed six browser cases. Counter and slot replacement passed browser verification.

The Canvas owns window identity, bounds, focus, and visibility. The fixture
owns its content and working state. A fixture adapter declares a stable
component ID, an instance ID, an accessible title, and its minimum, preferred,
and maximum dimensions. The Canvas keeps one live instance per identity pair.

| Action | Canvas | Fixture |
| --- | --- | --- |
| Summon | Allocate reachable bounds, mount once, and move focus to the fixture or its window control | Render content and expose an optional initial focus target |
| Resize | Clamp bounds to the declared limits and reachable viewport, keeping window controls accessible on smaller displays | Adapt to the allocated space |
| Stow | Hide the window from view and keyboard navigation, preserve its bounds and instance, and return focus to its slot | Preserve working state and pause optional background activity |
| Restore | Reveal the same instance, clamp saved bounds to the current display, and restore focus with a window-control fallback | Resume activity and keep working state |
| Close | Release the live instance and return focus to its slot | Dispose resources |
| Mount fails | Keep Canvas usable and show an accessible unavailable state | Report the failure through the adapter |

The first fixture is a generic panel with one editable field. Its draft
exists in memory for one mounted instance. Closing ends that lifetime.
The fixture receives bounds and lifecycle events through the socket.

Acceptance cases are in [SOC-fixture-acceptance.md](../EVD-evidence/SOC-fixture-acceptance.md).

## Running the trial

Open [SOC-fixture.html](SOC-fixture.html) directly and select Draft. Type,
stow, resize the browser and reopen Draft. Close ends the draft.

[SOC-host.js](SOC-host.js) binds a button with `connect(slot, adapter)`.
[SOC-draft.js](SOC-draft.js) supplies the string pair `component` and
`instance`, a title and three [width, height] pairs in CSS pixels.
Synchronous `mount(body)` returns an optional focus target and required
resize, suspend, resume and dispose callbacks. Mount may throw. The host
replaces partial content with an alert and leaves Stow and Close available.
Adapters own cleanup of external allocations made before a thrown mount.

The host's `resize(component, instance, width, height)` and viewport changes
deliver {x, y, width, height}. The viewport takes precedence over minima.
This trial uses browser coordinates and [manual sizing and movement](../COM-compositor/COM-room.md).
The compositor saves each window's geometry in browser storage and recovers it
on the next open or reload; Close clears it. Only geometry is saved. Physical
monitor discovery remains outside this trial.

## Two windows

Open Draft and Counter from the top row. Drag one title aside to see both.
The [Counter adapter](SOC-counter.js) stores an integer in its mounted closure.
Plus and minus adjust it and Reset returns it to zero. Stow keeps the count.
Close releases it. Both adapters use instance `first`, with different component
IDs. Selecting a slot brings its window forward.

To replace a fixture, close its live instance first and call
`canvas.connect(slot, replacement)` on the same button. The test swaps
Counter for Draft and back. Rebinding a live instance is outside this contract.

## Choosing tools

[SOC-rack.js](SOC-rack.js) lists adapters as checkboxes, using each adapter's
`title` and `summary`. Ticking one adds its slot and connects it. Clearing one
calls `canvas.disconnect(component, instance)`, which closes its window, and
removes the slot. The choice is saved in browser storage. A slot carries
`data-state` of `open` or `stowed` while its window is live.
