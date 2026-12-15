# Product visuals

## Why they belong in the documentation

SPQR is a living painting that happens to be useful. Raw code cannot explain
the whole project. A human reader should be able to see what an area looks like,
how it moves, what changed, and what "done" means before reading its source.

The documentation therefore uses four kinds of visuals:

| Kind | Shows | Best use |
| --- | --- | --- |
| Mermaid diagram | Relationships and flow | Architecture, handoffs, ownership, lifecycle |
| Screenshot | One exact state | Layout, visual review, before/after evidence |
| GIF | One short interaction | Window movement, snapping, stowing, transitions |
| Video | Longer or higher-fidelity behavior | Guided tours, sound, complete demonstrations |

## Permanent media home

Documentation media belongs under:

```text
DOC/
└── MEDIA/
    ├── GIF/
    ├── IMG/
    └── VID/
```

Product-room test captures may remain in that room's `EVD-evidence/` folder.
Only the clearest, durable examples are promoted into `DOC/MEDIA/` for human
readers. This prevents documentation from becoming a dump of every test run.

## Filenames

```text
<kind>-<room>-<subject>-<view-or-action>-<number>.<extension>
```

Examples:

```text
GIF-CAN-windows-snap-and-stow-01.gif
GIF-CAN-intro-proof-of-life-01.gif
IMG-LIB-graph-linked-notes-01.webp
IMG-COL-group-chat-active-01.webp
VID-SPQR-complete-workspace-tour-01.webm
```

The filename describes what the reader will see. It never includes the agent
that captured it.

## Placement in a document

Place a visual directly after the paragraph it explains. Give it meaningful alt
text and a one-sentence caption.

```markdown
![Windows snapping back into their workspace slots](MEDIA/GIF/GIF-CAN-windows-snap-and-stow-01.gif)

*Windows may be arranged freely, snapped home, or stowed without losing state.*
```

Do not create a gallery at the bottom that forces readers to guess which image
belongs to which claim.

## Capture rules

1. Show the product, not the recording tools or desktop clutter.
2. Begin and end in readable states; avoid cutting mid-action.
3. Demonstrate one idea per GIF.
4. Keep text large enough to read at the embedded documentation width.
5. Prefer a short loop that proves behavior over a long cinematic recording.
6. Use a still image when motion adds no information.
7. Preserve a higher-quality WebM when a GIF damages the artwork noticeably.
8. Never use a polished visual to claim functionality that has not been tested.
9. Add the source room and verification context in the surrounding prose.

## Drafts and repository weight

Do not permanently commit every draft capture. Keep experiments and rough
recordings in the current worker's `MOVE/` lane. Promote only an approved visual
to `DOC/MEDIA/`.

Large or long demonstrations should use an optimized preview in the repository
and link to the higher-fidelity video. This keeps cloning SPQR reasonable while
still letting the documentation look like the art it describes.

## Visual definition of done

A feature that changes what a human sees or does is not fully documented until
its permanent documentation contains:

- one clear description of the intended experience;
- a diagram when relationships or sequence are otherwise difficult to follow;
- a screenshot for an important final state;
- a GIF or video when movement is part of the feature;
- alt text and a caption explaining what the visual proves.

Visuals are not decoration. They are product explanation and verification.
