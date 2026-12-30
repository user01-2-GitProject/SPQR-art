# SPQR-art agent rules

Before acting:

1. Read [README.md](README.md).
2. Find the current task and topic in [NEXT.md](NEXT.md).
3. Read the [session protocol](DOC/SYS-session-handoff-protocol.md) and the
   highest-numbered session for that topic across all worker lanes.
4. Read the destination room card and manifest.
5. Work in the assigned room.
6. After a folder migration, verify the intended files are present at the
   destination and inspect the exact retired path, including hidden files.
   Remove verified empty directories with `rmdir`, deepest first. If any
   files remain, preserve them and record the path in the handoff. Keep
   intentionally empty folders that still serve a purpose.
7. Record the handoff in your own lane.

Temporary scratch lanes:

- `MOVE/I-CODEX/`
- `MOVE/II-OPENCODE/`
- `MOVE/III-HERMES/`
- `MOVE/IV-FREEBUFF/`
- `MOVE/V-CLAUDE/`

Agent names belong only in `MOVE/`, session records, and Git history. They do
not belong in permanent product folder or product file names.

Product work happens in its one canonical room, such as `CAN/` or `LIB/`.
Scratch work, inventories, uncertain material, temporary copies, and handoff
records belong in the worker's `MOVE/` lane. Never create a competing product
implementation in `MOVE/`.

Before continuing a topic, find and read its highest-numbered `SES` record
across every `MOVE/*/SESSION/` folder. Before stopping, create the next
task-wide session number in your own lane and answer all nine handoff questions.
A task or session without its handoff record is incomplete.

The destination folder is the task boundary. Copy only. Do not delete or modify
the source repository during packing. Do not broaden a room, create a parallel
truth, or import a donor subsystem to satisfy one dependency. Record missing
dependencies in the room manifest and stop.

The canvas owns female socket contracts. Incoming components provide male
adapters that fit those contracts. This construction terminology means the host
defines the receptacle and the component supplies the plug. Never reshape the
host around an arbitrary component interface.
