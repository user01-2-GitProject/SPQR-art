# COL manifest

Status: First work map built and browser tested. Awaiting Jimmy's review.

| Folder | Present | Missing | State |
| --- | --- | --- | --- |
| `MAP-map/` | [Work map](MAP-map/MAP-room.md) | Live agents, schedules, costs, audience figures, more than one production | Partial |
| `EVD-evidence/` | [Acceptance](EVD-evidence/COL-acceptance.md) | Touch, Firefox and Safari | Partial |

[COL-room.md](COL-room.md) has the purpose and the meaning of each place.

## Blender foundation

[Architectural foundation](COL-foundation.blend) · [Original production render](EVD-evidence/IMG-COL-foundation-01.png)

Copied from the November 19 historical-colosseum prototype, historical-colosseum-prototype.blend and renders/production.png. Blender 5.3 opened the byte-identical scene with eight collections and ProductionCamera. The southeast 120° cutaway hides 234 objects tagged cutaway_hidden.

## District model

[Editable scene](COL-districts.blend) · [Overview](EVD-evidence/IMG-COL-overview-01.png) · [District gallery](EVD-evidence/IMG-COL-districts-01.png)

The southeast cutaway exposes five collections from left to right in the gallery. Scriptorium has writing desks, Officina has easels, Tabularium has archive drawers, Curia has a council table and Mercatus has striped stalls. These are schematic furnishings for review. Runtime integration remains open.

## Circulation

[Inside the vaulted passage](EVD-evidence/IMG-COL-passage-01.png)

In COL-districts.blend, Vaulted ambulacrum follows the five districts. South stair and East stair each rise from the 2.6 m district floor to the 15.7 m upper walkway in four flights of 18 steps. Three smaller steps descend to the 2 m lower walkway at each end. These are modelled routes. Agent navigation and collision clearance remain untested.

## Hypogeum

[Editable lift study](COL-hypogeum.blend) · [Underground layout](EVD-evidence/IMG-COL-hypogeum-01.png) · [Hoist detail](EVD-evidence/IMG-COL-hoist-01.png) · [Motion test](EVD-evidence/VID-COL-hoist-01.mp4)

The isolated scene uses the 14 lateral corridors from district revision ccd751a. Eight staggered hoists carry sample chests. Play frames 1–144 at 24 fps. Hoist 03 starts at −4.79 m and reaches arena height (+0.82 m) on frame 73. The 12 fps video samples every other frame.

The motion is keyed. It demonstrates a proposed automation metaphor. There is no live job data, load simulation, deck opening or navigation integration.

## Ideas under discussion

[Arena encounters, campaign finales and decorations](COL-room.md#arena-and-campaign-ideas) are proposals. The work map and Blender studies do not implement them.
