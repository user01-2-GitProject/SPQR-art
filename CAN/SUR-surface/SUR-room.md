# CAN surface

## Accepts

The root viewport, environmental layer host, safe-area measurements, display
changes, and the minimum shell required to render the empty authored world.

## Rejects

Tool windows, feature navigation, chats, files, projects, and feature-specific
state.

## Done when

The canvas fills every supported display, survives resize and display removal,
and remains useful and visually complete with zero components installed.

## Present

[SUR-surface.js](SUR-surface.js) marks one root host and reports each size
change from a ResizeObserver to the compositor's viewport handler.
[SUR-surface.css](SUR-surface.css) fixes that host to the viewport and stacks
the slot row above the workspace inside the safe area. The fixture page wraps
its slot row and window root in that one host with `viewport-fit=cover`.

The [workspace page](../../WIN/WIN-workspace.html) adds one scene layer behind the
slot row and windows, drawn by [ART-theme.css](../ART-visuals/ART-theme.css).

## Missing

Evidence of the safe area on a physical device. Physical display removal remains
untested.
