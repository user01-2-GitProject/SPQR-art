# SPQR-art

## 1. Here is what it is

SPQR-art is the clean construction repository for SPQR: a living painting that
holds real tools, projects, people, and agents. The empty canvas must already be
a complete artwork. Tools enter through contracts owned by SPQR rather than
bringing their source project's architecture with them.

The sole canonical Canvas room is `CAN/`. Its room card and manifest define the
boundary; its subrooms hold only Canvas responsibilities.

```mermaid
flowchart TD
    H["Human defines done"] --> A["Agents build in canonical rooms"]
    A --> E["Evidence proves the work"]
    E --> P["SPQR becomes the living artwork"]
    P --> H
```

This repository is meant to be read by people as well as agents. Diagrams
explain the systems; screenshots show exact states; short GIFs show how the
artwork moves and feels. Product media follows `DOC/MED-product-visuals.md`.

### Early windows proof of concept

[![SPQR Roman workspace with the Praetorium window open](DOC/MEDIA/IMG/IMG-CAN-workspace-windows-poc-01.webp)](DOC/MEDIA/VID/VID-CAN-workspace-windows-poc-01.mp4)

*Click the image for the 101-second proof of concept. It shows staggered window
strips, full tools opening and resizing, windows collapsing back into their
slots, and the workspace clearing to its Roman canvas. This is evidence of the
direction, not the final Canvas presentation.*

## 2. Here is how to read it

- Roman work lane first: `I` Codex with Jimmy, `II` OpenCode, `III` Hermes.
- Room second: `CAN` canvas, with later rooms added only when prepared.
- Role follows: `DOC`, `MANIFEST`, and eventually source classes.
- Every folder begins with a small room card. A room card alone means the room
  is prepared but not started.

## 3. Here is where we are

The new house is empty by design. `CAN/` is prepared with room cards, a manifest,
and an evidence boundary; its implementation areas remain empty until admission
rules and verification gates are satisfied. No code has been copied from the old
repository.

## 4. Here is what you can do

Inspect the prepared rooms, approve their boundaries, then assign one packing
ticket at a time. Packing copies files; it never deletes or renovates the source.

## 5. Don't you ever do this

- Do not copy an entire donor directory because one useful file lives there.
- Do not modify the old repository during packing.
- Do not install a component without a socket owned by SPQR.
- Do not call a folder complete because it contains many files.
- Do not bring Forum, Library, Colosseum, agents, or editor code into Canvas.
- Do not erase provenance, licenses, failed attempts, or verification evidence.
