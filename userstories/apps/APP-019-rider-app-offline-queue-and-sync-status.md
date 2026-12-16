# APP-019 — Rider app — offline queue and sync status

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 4 |
| **Pick order** | 67 of 94 |
| **Size** | L |
| **Depends on** | APP-014, BE-020 |
| **Blocks** | — |
| **Requirements** | DEL-5 |
| **Decisions** | — |

## Story
As **a rider**, I want to always know what has been sent and what is waiting, so that I never redo a delivery or lose one.

## Why this exists
The precise failure described in the call: 'rider does not know if it got marked or not.'

## Acceptance criteria
**AC1**
- **Given** a rider with unsynced events
- **When** they open the app
- **Then** a clear count of what is pending is visible without hunting

**AC2**
- **Given** connectivity returns
- **When** sync runs
- **Then** queued events are sent in batches and the count drops visibly

**AC3**
- **Given** the same event synced twice after a retry
- **When** the server receives it
- **Then** it is applied once, and the rider sees no duplicate

## Technical notes
- Client-generated idempotency keys; retry forever is safe by design
- Visible pending count is the whole point of this story — ambiguity is the failure we are fixing
- Never discard a queued event, even on logout; surface it instead

## Done when
- [ ] Outbox implemented
- [ ] Visible pending count
- [ ] Batch sync on reconnect
- [ ] Duplicate-safe
- [ ] Events never silently dropped

## Not in this story
- Server ingestion (BE-020)
