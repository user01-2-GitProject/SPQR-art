# Fixture acceptance

The acceptance cases use [SOC-fixture.html](../SOC-sockets/SOC-fixture.html) and
[SOC-runtime.cjs](SOC-runtime.cjs). The runner drives Chromium through Playwright.

## 2026-12-16 first mount and six cases

[Chromium run 49788931906](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/49788931906)
passed for the first mount. The cases cover open, repeated slot press, focus,
stow and close, keyboard reach and the broken adapter.

## 2026-12-17 manual sizing

[Chromium run 50217712186](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50217712186)
passed all eight resize directions, keyboard sizing and limits.

## 2026-12-17 movement

[Chromium run 50222714264](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50222714264)
passed drag, keyboard movement, bounds and focus retention.

## 2026-12-17 second adapter

[Chromium run 50226653880](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50226653880)
passed the Counter plus Draft cases and slot replacement.

## 2026-12-18 stacking

[Chromium run 50233312042](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50233312042)
passed pointer and keyboard raising, Tab order and drag continuity.

## 2026-12-18 snapping

[Chromium run 50236315773](https://github.com/user01-2-GitProject/SPQR-art/actions/runs/50236315773)
passed all four edges, preview removal, drag-away and Escape.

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
