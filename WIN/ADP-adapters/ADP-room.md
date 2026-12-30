# WIN adapters

## Accepts

One male adapter per tool. Each declares identity, title, summary and size
limits, and returns the callbacks required by the
[socket contract](../../CAN/SOC-sockets/SOC-fixture-contract.md).

## Rejects

Changes to the Canvas made to suit one tool.

## Add a tool

Write a `create…(projects)` function that returns an adapter, load it in
[WIN-workspace.html](../WIN-workspace.html), and add it to the list given to
`createRack`. The chooser, slot and window follow from that.
