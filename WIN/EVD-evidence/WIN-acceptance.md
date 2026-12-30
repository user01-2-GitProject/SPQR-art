# Workspace acceptance

## 2026-12-29 local run

[WIN-runtime.cjs](WIN-runtime.cjs) passed in local Chromium 159.0.8154.112,
opened from disk. From the repository root run
`npm install --no-save --package-lock=false playwright@1.62.1`,
`npx playwright install chromium`, then `node WIN/EVD-evidence/WIN-runtime.cjs`.

| Check | Observed result |
| --- | --- |
| First open | Scene loads with no tools, no windows and no arrange buttons |
| Choose five tools | Five slots in a fixed order |
| Each tool: drag, resize, snap left, Escape, Stow, restore | Exact bounds at every step |
| Tile and Stagger | No tiled windows overlap; five staggered positions |
| Build a page | Heading, text, button, list, divider and picture reach the preview; reorder, remove and undo work |
| Unsafe input | Typed HTML shows as text; a `javascript:` link is refused with a message |
| Bad picture or project file | Named in a message; nothing changes |
| Export and save | HTML and project files download; the project file opens as a copy |
| Switch and delete projects | Page and notes follow the project; Delete asks once more |
| Reload | Tools, open windows, bounds, order and project return; closed and stowed windows stay away |
| Remove a tool | Its window closes, its slot goes, and it stays gone after a reload |
| Six quick stow and restore cycles | Window visible, no leftover ghost |
| 390 × 700 screen | Every window and control stays on screen |
| Reduced motion | No animation runs |
| Storage full | A message says the change was not saved |

A separate manual script also passed: an edit in one tab reached a second tab,
and a window grabbed during its opening movement followed the pointer.

![The empty Canvas, a Roman market street before the Colosseum](IMG-WIN-empty-01.webp)

*The workspace on first open, with no tools chosen.*

![Five tool windows staggered over the dimmed market](IMG-WIN-five-windows-staggered-01.webp)

*All five tools after Stagger.*

![Five tool windows tiled while a page is being built](IMG-WIN-page-build-tiled-01.webp)

*Builder, Preview, Notes, Tasks and Projects sharing one project after Tile.*

Not tested: touch, pen, physical monitor removal, Firefox, Safari and a
performance budget. Jimmy has not yet approved the artwork or the feel of motion.

## 2026-12-29 launch, preview and Colosseum

[WIN-runtime.cjs](WIN-runtime.cjs) passed again in the same Chromium with six
tools. The table and captures above show the earlier five-tool run.

| Check | Observed result |
| --- | --- |
| First open | The market video advances, then the launch leaves by itself |
| Colosseum window | Same move, resize, snap, stow and restore checks as the others |
| Preview with no blocks | Says what to do; Open in a new tab is disabled |
| Phone size | The page is 375 pixels wide |
| Open in a new tab | The same page opens |

Map results are in [COL-acceptance.md](../../COL/EVD-evidence/COL-acceptance.md).
