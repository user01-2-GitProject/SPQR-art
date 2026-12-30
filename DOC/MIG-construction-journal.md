# SPQR construction journal

This is the human-readable story of how SPQR moves from chaos to order. Git
records every changed line. This journal records what we thought, what reality
taught us, what changed, and what another builder can learn from it.

Routine edits do not belong here. Keep the moments that changed the plan.

---

## Entry 001 — The first product visual was too long for its job

**Date:** December 15, 2026  
**Area:** Documentation and Canvas presentation  
**Status:** Decision accepted; replacement capture pending

### What we wanted

Give human readers something visual immediately, so SPQR could be understood as
a living workspace instead of a pile of raw code and architecture documents.

### What we tried

We promoted the existing 101-second windows walkthrough as an MP4 and placed a
clickable poster near the top of the README. The source GIF was approximately
15 MB; the MP4 preserved the Roman gradients better at approximately 4.4 MB.

### What reality showed us

The MP4 was technically smaller and visually better, but GitHub did not present
it as immediate inline motion. It behaved like a file the reader had to open or
download. The format solved storage and fidelity while failing the actual job:
showing the idea at a glance.

### What changed

The full MP4 remains useful as historical evidence of the early workspace. It
will not be the primary introduction. The README needs a short optimized GIF
showing one complete idea:

1. the clean Roman Canvas;
2. the grapevine or Bridge interface appearing;
3. a brief readable hold;
4. the interface collapsing into its slot;
5. the clean Canvas returning as the loop point.

The polished Canvas-only recording will become the fuller artistic introduction.

### The construction lesson

Choosing the technically better file is not the same as choosing the right
experience. Documentation media must be tested where readers will encounter it.
A long video documents a feature; a short loop communicates an idea.

### Definition of done

- The short loop plays directly inside the README.
- It demonstrates only appearance, usefulness, and disappearance.
- Text is readable at documentation width.
- The Roman Canvas is visible at both ends of the loop.
- The file is optimized enough that opening the README does not feel heavy.
- The long walkthrough remains clearly labeled as historical POC evidence.

---

## Entry 002 — Make the next task easy to find

During the first Canvas migration, agents encountered two versions of the
folder rules. The accepted migration established `CAN/` as the canonical room
and preserved the original blueprint. A later agent explained the system
correctly on its first read but pointed out that finding the active task meant
searching through session records.

We added a root task pointer and an ordered onboarding checklist. The pointer
names the topic and next action. The room manifest holds the room status, and
the numbered session records hold the work history. [PR #6](https://github.com/user01-2-GitProject/SPQR-art/pull/6)

The old `I-CANVAS/` path was already absent from GitHub, but six empty
subfolders were still present in the local checkout. Git tracks files, so
the tracked tree and the local directory listing told different stories.
We removed the empty local directories with `rmdir` and added a migration
step to verify the destination, inspect the exact retired path, and preserve
any files still there. [PR #7](https://github.com/user01-2-GitProject/SPQR-art/pull/7)

The next onboarding trial can start with only the repo. Check whether the
agent finds the first Canvas fixture, its acceptance cases, and its handoff
lane before editing.

---

## Entry 003 — Keep the draft alive while the window is away

The first [socket trial](../CAN/SOC-sockets/SOC-fixture.html) separates
window lifetime from visibility. Stow keeps the field mounted and puts focus
back on its slot. Restore checks the available space again before returning
focus. Close ends the instance, so summoning the same identity starts fresh.

A window centered on a 1920-pixel surface can be entirely outside a 360-pixel
replacement. The [browser cases](../CAN/EVD-evidence/SOC-fixture-acceptance.md)
change the viewport while the draft is hidden. This gives the compositor a
repeatable recovery test. Physical display changes still need desktop evidence.
[PR #9](https://github.com/user01-2-GitProject/SPQR-art/pull/9)

---

## Entry 004 — Give the window a grip

Jimmy tried Draft and found that resizing the browser was the only way to
change the window size with a mouse. We moved manual resizing ahead of the
second adapter. The gold corner marks where to start, and the other seven
edges and corners work too.

Dragging a left or top edge changes the origin as well as the dimensions.
The compositor sends both together so the opposite side stays put and the
draft remains mounted. [PR #11](https://github.com/user01-2-GitProject/SPQR-art/pull/11)

---

## Entry 005 — Move the frame without taking over the draft

The dotted title grip now moves Draft. The corner grip still resizes it.
Keeping movement on the title leaves the field available for selecting text
and the two window buttons available for Stow and Close.

The compositor tracks where the pointer grabbed the frame. The host applies
the same bounds check during movement and restore, so a smaller viewport can
recover a window placed at the far edge. [PR #12](https://github.com/user01-2-GitProject/SPQR-art/pull/12)

---

## Entry 006 — Test a second kind of state

Draft keeps text in a field. Counter keeps a number in its adapter and
renders the result. Giving them the same instance name tests whether the
Canvas uses the full identity pair. Each window must keep its own position,
size, focus target and content as the other changes.

We kept the host unchanged and exercised replacement at the slot after close.
[PR #13](https://github.com/user01-2-GitProject/SPQR-art/pull/13)

---

## Entry 007 — Keep keyboard order stable as windows overlap

Draft can cover Counter completely. A person using Tab needs to reach
Counter without guessing how many times the windows have traded places.
We now change the visual order while leaving the controls in mount order.
The browser test checks which window owns a point in the overlap and
whether the selected draft text survives dragging the frame.
[PR #14](https://github.com/user01-2-GitProject/SPQR-art/pull/14)

---

## Entry 008 — Remember the edge and the free rectangle

Snapping has two separate promises. A right-hand window should stay on the
right when the display changes. Pulling it away should recover the size the
person chose before snapping. The compositor retains the edge and the last
free rectangle independently. Preview and release share the same calculation
so a fixture's size limits are visible before the user lets go.
[PR #15](https://github.com/user01-2-GitProject/SPQR-art/pull/15)

---

## Entry 009 — Save the window, not the words

A window that moves back to its old place after a reload is useful. Draft text
that survives a reload is a different promise, and this trial does not make it.
The compositor now saves only geometry, keyed by component and instance, and
ignores any stored value that is not a valid rectangle or edge.

A snapped window is stored as an edge, so a smaller display recomputes it.
A free window is stored as a rectangle and clamped back into view. Stowed
windows keep their entry. Close deletes it, because Close ends the instance.

---

## Entry 010 — Save on purpose

Saving during restore looked harmless and cost two things. A free window opened
on a small screen saved its clamped size, so the original was lost. Every
pointer move also wrote to storage. Now the host saves only on user actions:
move, resize, snap, release and Escape. Restore and viewport changes still fit
the window to the screen without changing the saved rectangle.

Storage access also sits inside a guard now. A browser that blocks storage
returns no layout instead of stopping the Canvas from starting. Stored data
remains numbers and one of four edge names, so tampered storage can only move
a window on its own browser.


---

## Entry 011 — One host owns the viewport

The slot row and the windows used to share the page body, and the host watched
window resize directly. Now one surface host sits between the page and both.
It fills the viewport, keeps the slot row above the workspace inside the safe
area, and reports each size change from a ResizeObserver to the compositor's
viewport handler. The host no longer listens for window resize itself.

A fixed host equal to the viewport keeps the earlier coordinates valid. Window
bounds still clamp to the viewport, so a smaller display pulls open windows back
into reach. A stowed window is fitted when it returns. The safe area is wired
through `env()` and `viewport-fit=cover`; a physical device has not confirmed it.

---

## Entry 012 — Tools live next door

The Canvas had two fixtures and nothing a person would use. The first real tools
now live in their own room, `WIN/`, and enter through the same socket. The
Canvas gained general abilities only: choosing tools, arranging windows,
reopening the last layout and moving windows to and from their slots.

Project work belongs to a shared project record, not to a window. Closing a tool
or removing it from the row therefore loses nothing.

Animating the real window made its measured position wrong while it moved.
Now the window changes state at once and a separate outline does the travelling.
Touching a window ends its movement first, so a drag starts from the true place.

Free windows could cover the slot row and hide the way back to other tools.
They now stop below it whenever they fit.

---

## Entry 013 — The map shows only what is true

The Colosseum could have been filled with busy figures. Each figure is instead
one task from the project, and each lamp in the hypogeum is one real check on
the page. No agents are connected yet, and the map says so. When they arrive
they should enter through the same project record.

The launch keeps the timing already used in SPQR Desktop. The video never holds
the workspace: a timer ends the launch whether or not the video plays.
