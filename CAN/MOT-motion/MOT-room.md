# CAN motion

## Accepts

Summon, move, resize, snap, layer, stow, reversal, interruption, and reduced-
motion behavior. Motion connects a component to its place in the world.

## Rejects

Decorative animation with no state transition or feature-specific choreography.

## Done when

The full cycle feels physically connected, the latest user intent always wins,
rapid reversals produce no ghost state, and reduced motion preserves meaning.

The launch-specific motion follows [MOT-proof-of-life.md](MOT-proof-of-life.md): one bounded
proof-of-life pulse that glazes into the workspace. Its duration is selected by
visual review rather than inferred from the source asset's length.

## Present

[MOT-window.js](MOT-window.js) moves a window between its slot and its place in
220 ms. The window changes state at once and only a frame outline travels on
stow, so a reversal starts from the outline's current position. Pressing a
pointer or key in the window ends its movement. Reduced motion skips both.

## Missing

The launch pulse, movement on snap and arrange, and Jimmy's approval of the feel.
