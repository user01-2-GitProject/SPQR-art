# First Canvas fixture socket

Status: DONE for contract review. Runtime verification is pending.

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
