# First socket acceptance

Contract review checks: **DONE — PASS** for responsibility coverage,
lifecycle, focus fallback, failure isolation, and local links.

| Runtime case | Pass condition | Status |
| --- | --- | --- |
| Summon twice | One live instance with reachable controls | PASS |
| Resize on a smaller display | Window controls remain reachable | PASS |
| Edit, stow, restore | Draft survives, hidden controls leave the tab order, and focus returns to the fixture | PASS |
| Restore after removing a display | Saved bounds are adjusted onto the remaining display | PASS |
| Close | Resources are disposed once and keyboard focus returns to the slot | PASS |
| Fail during mount | The window reports it is unavailable and Canvas remains usable | PASS |

These cases cover the first generic fixture. The two-window test below
tests a second unrelated fixture as specified in [SOC-room.md](../SOC-sockets/SOC-room.md).

## 2026-12-17 browser receipt

[Chromium run 50181160330](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50181160330)
passed at `0f80735`. The [runner](SOC-runtime.cjs) checks each row in one
session. From the repository root run `npm install --no-save --package-lock=false playwright@1.62.1`,
`npx playwright install chromium`, then `node CAN/EVD-evidence/SOC-runtime.cjs`.

- Two summons mounted once and focused one field.
- A 1 × 1 request clamped to 310 pixels wide. At 260 × 160 both controls
  remained inside the viewport and passed actionability checks.
- Stow returned focus to the slot. Tab skipped the hidden panel. Restore
  focused the field containing “Rome”.
- Shrinking 1920 × 900 to 360 × 300 while hidden brought the entire
  panel back into view. This simulates monitor loss at the viewport boundary.
- Close disposed once, focused the slot and allowed a fresh blank draft.
- A throwing mount produced an alert and focused Stow. The original draft
  remained editable with no uncaught page errors.

Local Chromium startup failed on sandbox socket permissions. A local jsdom
smoke test covered lifecycle and style changes. GitHub Actions supplied
the browser geometry and keyboard evidence. Physical monitors remain untested.

## 2026-12-17 manual resizing

[Chromium run 50183261899](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50183261899)
passed at `09fd439` with the same runner and installation steps above.

| Check | Observed result |
| --- | --- |
| Drag each edge and corner out 20 pixels and back | Opposite edges stayed fixed and the original rectangle returned |
| Overshoot the Draft limits | Size stopped at 800 × 600 and 310 × 180 |
| Right arrow then Shift + Down on the grip | Width increased by 10 and height by 1 |
| Stow and restore | 320 × 181, “Rome” and field focus survived |
| Original six cases | All passed |

The local DOM check simulated geometry and capture. Chromium exercised mouse
input and keyboard navigation. Physical touchscreen behavior remains untested.

## 2026-12-17 window movement

[Chromium run 50222714264](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50222714264)
passed at `cd504f5`. Use the same runner and setup above.

| Check | Observed result |
| --- | --- |
| Drag the 320 × 181 window across a 1920 × 900 viewport | Origin stopped at (0, 0) and (1600, 719) with both controls reachable |
| Grab 21 pixels from the origin and release at (621, 221) | Origin remained at (600, 200) after moving the mouse away |
| Left then Shift + Down on the title | Origin moved to (590, 201) |
| Left in the field, then stow and restore | Same rectangle, “Rome” intact and field focused |
| Shrink while hidden, resize and lifecycle regression suite | Passed |

A local DOM check simulated cancellation with mocked geometry and capture.
Physical touch and pen input remain unverified.

## 2026-12-17 two-window acceptance

[Chromium run 50226653880](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50226653880)
passed at `e11c503` using the runner above. A local DOM smoke test also
passed for focus, independent content, disposal and slot replacement.

| Check | Observed result |
| --- | --- |
| Move and resize Counter with both mounted | Counter reached (290, 56) at 340 × 230. Draft bounds stayed unchanged. |
| Stow Counter, move and resize Draft, then restore both | Draft retained “Independent” and its new bounds. Counter retained 2 and its bounds. Each recovered focus. |
| Close one window | The other retained its count or draft in both directions. |
| Reconnect the closed Counter slot to Draft and back | Fresh blank field, then fresh zero count. No changes to SOC-host.js. |

This trial raised windows through their slots. See the stacking trial below for direct interaction.

## 2026-12-18 stacking

[Chromium run 50233312042](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50233312042)
passed at `4d440c5` using the existing runner. At 900 × 600 the test
queried the browser hit target at (450, 150) inside both windows.

| Action | Observed result |
| --- | --- |
| Click the exposed Draft field | Draft took focus and covered Counter |
| Tab through the resize grip to the Counter title | Counter came forward |
| Grab the exposed Draft title and drag 30 pixels right and 20 down | Draft came forward on press, moved to (240, 76) and retained selection [0, 11] |
| Stow and restore Counter | Draft surfaced, then Counter returned with count 2 and the same bounds |

A local jsdom smoke test alternated pointer and focus events for 100 cycles.
The two ranks stayed at 1 and 2 and the first mounted window stayed first
in the DOM. Physical touch and pen input remain unverified.

## 2026-12-18 edge snapping

[Chromium run 50236315773](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50236315773)
passed at `9427a36` with the existing runner. Edge drops now snap, replacing
the earlier free-movement corner expectations.

| Action | Observed result |
| --- | --- |
| Drop Draft at opposite corners of 1920 × 900 | Left and right snapped at x=0 and 1120, capped at 800 × 600 |
| Escape after switching sides | Original 320 × 181 rectangle restored |
| Ctrl + Up then Down | 800 × 424 at y=52 then 476 |
| Drag away | Free size returned at (600, 200) |
| Stow right, restore at 360 × 300 | 310 × 248 at (50, 52), draft and focus retained |
| Snap Counter right at 900 × 600 and press Escape | 450 × 400 at (450, 52), then previous bounds |

Local simulated geometry also passed all four keyboard directions and restore.
The browser suite checks preview removal. Visual feel and physical touch remain unreviewed.

## 2026-12-19 saved layout

[Chromium run 50580588045](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50580588045)
passed at `6c1453d` with the existing runner.

| Check | Observed result |
| --- | --- |
| Move left and resize right at 900 × 600, reload, open Draft | 490 × 320 at (200, 56), empty draft field |
| Snap right, reload at 900 × 600 | 450 × 548 at (450, 52) |
| Reload the same edge at 360 × 300 | 310 × 248 at (50, 52), controls reachable |
| Escape on the restored edge at 900 × 600 | Saved free rectangle at (200, 56), 490 × 320 |
| Bad JSON, empty store, bad edge or rectangle | Preferred 480 × 320 at (210, 56) |
| Close Draft, open Counter, reload | Draft at preferred bounds, Counter at its saved bounds |
| Original cases | All passed with no page errors |

The local jsdom smoke test also passed with simulated geometry for the same
cases. Physical monitors and touch remain untested.

## 2026-12-20 saved layout tightening

[Chromium run 50682363289](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50682363289)
passed at `e2af0f9` with the existing runner.

| Check | Observed result |
| --- | --- |
| Free window at 490 × 320 opened on a 360 × 300 screen | Clamped to 360 × 300 at (0, 0) |
| Same window reopened at 900 × 600 | Saved 490 × 320 at (200, 56) returned |
| Earlier saved layout and fixture cases | All passed with no page errors |

Local simulated checks also passed for the clamped restore, a missing storage
object and a blocked storage lookup.

## 2026-12-22 full-screen surface

[Chromium run 51078965388](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/51078965388)
passed at `f4834d3` for both runners.

| Check | Observed result |
| --- | --- |
| `SUR-runtime.cjs` at 900 × 600 and 360 × 300 | The surface filled the viewport and the slot row stayed inside it |
| Resize to 360 × 300 with Draft open at (200, 56) | Draft clamped to 360 × 300 at (0, 0) |
| Stow at 900 × 600, resize to 360 × 300, restore | Draft returned clamped to 360 × 300 with focus in the field |
| `SOC-runtime.cjs` | Earlier fixture and saved layout cases passed with no page errors |

The first two runs failed on the new check: the test clicked the slot through an
open window and then read the window before it was clamped. The final runner
checks the slot row bounds and waits for the clamped width.

Local jsdom smoke tests also passed for the fill, open resize, stowed resize and
the earlier layout cases. Safe area on a physical device and physical display
removal remain untested.

## 2026-12-29 slot row stays clear

`SOC-runtime.cjs` and `SUR-runtime.cjs` passed in local Chromium 159.0.8154.112.

| Check | Observed result |
| --- | --- |
| Drag the top edge of Draft 60 pixels up from y=86 | Stopped at y=52, the bottom of the slot row; the lower edge stayed fixed |
| Earlier fixture, layout and surface cases | All passed with no page errors |

The edge checks now start 30 pixels lower, because a window can no longer be
stretched over the slot row. Workspace results are in
[WIN-acceptance.md](../../WIN/EVD-evidence/WIN-acceptance.md).
