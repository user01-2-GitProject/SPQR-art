# CAN · Canvas room

## Purpose

Build the big screen everything enters: a complete authored world when empty,
a spatial compositor when occupied, and a host of stable female sockets for
components arriving later.

## Admission rule

This room accepts only code, art, motion, contracts, tests, and evidence required
for the canvas itself. It does not accept Library, Forum, Colosseum, research,
agent, Bridge, or editor implementations.

## Subrooms

| Subroom | Responsibility |
|---|---|
| `SUR-surface/` | Full-screen host, viewport, environmental layers |
| `COM-compositor/` | Position, size, z-order, focus, bounds, composition |
| `SOC-sockets/` | SPQR-owned female contracts for incoming components |
| `ART-visuals/` | Scenes, materials, light, typography, sound identity |
| `MOT-motion/` | Summon, arrange, snap, stow, interruption, reduced motion |
| `EVD-evidence/` | Tests, screenshots, clips, performance and approval receipts |

## Definition of done

- The application opens to a full-screen canvas with no installed tools.
- The empty canvas is a complete, coherent artwork rather than a blank shell.
- A fixture component can plug into a documented socket without modifying the
  canvas or the fixture's source implementation.
- The fixture can be summoned, moved, resized, layered, snapped, and stowed.
- Stowing changes presentation without destroying fixture state.
- Motion can be interrupted and has a reduced-motion path.
- Text, focus, controls, and resize targets remain crisp and accessible.
- Evidence includes empty, occupied, busy, error, and reduced-motion states.
- Production build, focused behavior tests, and performance budget pass.
- Jimmy approves the empty artwork and the physical feeling of one full cycle.

Many files do not make this room complete. This gate does.
