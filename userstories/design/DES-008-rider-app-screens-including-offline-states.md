# DES-008 — Rider app screens including offline states

|  |  |
|---|---|
| **Track** | Design |
| **Wave** | 1 |
| **Pick order** | 13 of 94 |
| **Size** | L |
| **Depends on** | DES-002, DES-003 |
| **Blocks** | APP-014 |
| **Requirements** | DEL-1, DEL-2, DEL-3, DEL-4, DEL-5, DEL-6 |
| **Decisions** | — |

## Story
As **a rider**, I want to always know what I have done and what is left, even with no signal, so that I never redo a delivery or lose one because the app was unsure.

## Why this exists
Mitul's basement problem — today the app hangs and the rider cannot tell whether a delivery was recorded. The offline state is the primary design problem, not an edge case.

## Acceptance criteria
**AC1**
- **Given** a rider with no network
- **When** they mark a delivery
- **Then** the screen confirms instantly and shows the item as recorded locally, pending sync

**AC2**
- **Given** a rider with pending unsynced events
- **When** they open the app
- **Then** a clear count of what is waiting to sync is visible without hunting for it

**AC3**
- **Given** an address marked reception-only
- **When** the rider arrives
- **Then** the screen tells them before they reach the door, and asks for the proof that address requires

## Technical notes
- Offline is the default state to design for, not an error state
- Never show a spinner that can hang — every action resolves locally and immediately
- Reception handoff (DEL-4) is a property of the address and must be surfaced on approach, not at the door

## Done when
- [ ] Route and stop screens designed
- [ ] Pickup scan designed
- [ ] Delivery with proof designed
- [ ] Offline and sync-pending states designed throughout
- [ ] Box collection designed

## Not in this story
- Cash handling screens until D-19 scope is confirmed
