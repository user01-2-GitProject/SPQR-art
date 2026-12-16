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

## Entry 002 — Worker identity must not become product structure

**Date:** December 16, 2026
**Area:** Canvas filesystem and construction protocol
**Status:** Decision accepted; Canvas implementation remains empty

### What reality showed us

The prepared Canvas lived under `I-CANVAS/`, which encoded an earlier room shape
rather than the repository's newer rule: worker identity belongs in `MOVE/`, while
permanent product structure names responsibilities.

### What changed

The useful room cards and proof-of-life contract were moved into the sole
canonical `CAN/` room and renamed to the documented responsibility folders:
`SUR-surface/`, `COM-compositor/`, `SOC-sockets/`, `ART-visuals/`, `MOT-motion/`,
and `EVD-evidence/`. No product source or donor architecture was imported.

### The construction lesson

A migration is complete only when the filesystem, links, manifest, evidence, and
handoff protocol tell the same story. Empty implementation areas are an honest
state and should remain empty until a bounded admission task is accepted.
