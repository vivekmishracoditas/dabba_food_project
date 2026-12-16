# APP-017 — Rider app — delivery confirmation and reception handoff

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 4 |
| **Pick order** | 66 of 94 |
| **Size** | L |
| **Depends on** | APP-014, BE-020, BE-033 |
| **Blocks** | — |
| **Requirements** | DEL-2, DEL-4, DEL-6 |
| **Decisions** | — |

## Story
As **a rider**, I want to confirm a delivery instantly and capture proof where needed, so that I am never blamed for a delivery I made.

## Why this exists
DEL-4 — some offices stop riders at reception. The rider must know before the door, and the proof protects them afterwards.

## Acceptance criteria
**AC1**
- **Given** a delivery completed
- **When** the rider confirms
- **Then** it is recorded locally and instantly, with no network wait

**AC2**
- **Given** a reception-type address
- **When** the rider approaches
- **Then** the app told them before arrival and asks for the required proof

**AC3**
- **Given** a proof photo taken underground
- **When** the event syncs
- **Then** the event goes immediately and the photo follows separately

## Technical notes
- Photo upload is decoupled per architecture.md §5.5 — one basement photo must never stall the queue
- Delivery type surfaced on approach, not at the door
- Failure path must be as easy as success, or riders will mark things delivered that were not

## Done when
- [ ] Instant local confirmation
- [ ] Reception proof capture
- [ ] Decoupled photo upload
- [ ] Clear failure path

## Not in this story
- Masked calling (Phase 2)
