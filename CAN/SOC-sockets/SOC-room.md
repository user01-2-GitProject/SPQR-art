# CAN sockets

## Construction rule

The canvas owns the female end. Every incoming component supplies a male adapter.
The adapter translates the component into the socket; the canvas does not warp
itself around the component's private interface.

## First socket responsibilities

- Stable component and view identity
- Mount, suspend, resume, and dispose lifecycle
- Minimum, preferred, and maximum geometry
- Focus entry and restoration target
- State-preserving stow and restore
- Capability declaration without implementation leakage
- Theme surface and accessibility requirements
- Version and compatibility negotiation
- Error boundary and honest unavailable state

## Done when

Two unrelated fixture components fit the same socket through separate adapters,
retain state through stow/restore, and can be replaced without changing Canvas.
