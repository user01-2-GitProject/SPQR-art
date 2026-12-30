# SPQR-art

## 1. Here is what it is

SPQR-art is the clean construction repository for SPQR: a living painting that
holds real tools, projects, people, and agents. The empty canvas must already be
a complete artwork. Tools enter through contracts owned by SPQR rather than
bringing their source project's architecture with them.

The canonical Canvas room is [CAN/](CAN/CAN-MANIFEST.md). The tools and the assembled
workspace are in [WIN/](WIN/WIN-MANIFEST.md). The Colosseum work map is in
[COL/](COL/COL-MANIFEST.md).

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

![The Praetorium grapevine window collapses, revealing the Roman Canvas](DOC/MEDIA/GIF/GIF-CAN-praetorium-collapse-01.gif)

*Early proof of concept showing the Praetorium grapevine window collapsing
into its strip and revealing the Roman Canvas.*

[Full 101-second MP4 walkthrough](DOC/MEDIA/VID/VID-CAN-workspace-windows-poc-01.mp4)

## 2. Here is how to read it

- Product rooms name responsibilities: `CAN` means Canvas, `WIN` means Windows,
  `COL` means Colosseum.
- Subfolders name their responsibility: `SUR-surface`, `COM-compositor`,
  `SOC-sockets`, `ART-visuals`, `MOT-motion`, and `EVD-evidence`.
- Files begin with their room or responsibility code, followed by their purpose.
- Worker lanes belong under `MOVE/` only: `I-CODEX`, `II-OPENCODE`, `III-HERMES`, `IV-FREEBUFF`,
  `V-CLAUDE`.
- Every folder begins with a small room card. A room card alone means the room
  is prepared but not started.

## 3. Here is where we are

Open the [workspace](WIN/WIN-workspace.html) in a browser. Choose tools, arrange
their windows and build a web page without code. Nothing needs installing.

![Five tool windows tiled over the Roman market while a page is being built](WIN/EVD-evidence/IMG-WIN-page-build-tiled-01.webp)

*Builder, Preview, Notes, Tasks and Projects working on one project.*

See the [Canvas manifest](CAN/CAN-MANIFEST.md) and
[Windows manifest](WIN/WIN-MANIFEST.md) for what remains.

## 4. Here is what you can do

Start at [NEXT.md](NEXT.md) for the active task. Assign one packing
ticket at a time. Packing copies files; it never deletes or renovates the source.

## 5. Don't you ever do this

- Do not copy an entire donor directory because one useful file lives there.
- Do not modify the old repository during packing.
- Do not install a component without a socket owned by SPQR.
- Do not call a folder complete because it contains many files.
- Do not bring Forum, Library, Colosseum, agents, or editor code into Canvas.
- Do not erase provenance, licenses, failed attempts, or verification evidence.
