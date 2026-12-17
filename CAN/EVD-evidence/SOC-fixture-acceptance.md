# First socket acceptance

Contract review checks: **DONE — PASS** for responsibility coverage,
lifecycle, focus fallback, failure isolation, and local links.

| Runtime case | Pass condition | Status |
| --- | --- | --- |
| Summon twice | One live instance with reachable controls | Pending implementation |
| Resize on a smaller display | Window controls remain reachable | Pending implementation |
| Edit, stow, restore | Draft survives, hidden controls leave the tab order, and focus returns to the fixture | Pending implementation |
| Restore after removing a display | Saved bounds are adjusted onto the remaining display | Pending implementation |
| Close | Resources are disposed once and keyboard focus returns to the slot | Pending implementation |
| Fail during mount | The window reports it is unavailable and Canvas remains usable | Pending implementation |

These cases cover the first generic fixture. Final socket acceptance also
requires a second unrelated fixture as specified in [SOC-room.md](../SOC-sockets/SOC-room.md).
