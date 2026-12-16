# BE-033 — Proof upload channel

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 4 |
| **Pick order** | 54 of 94 |
| **Size** | M |
| **Depends on** | BE-020 |
| **Blocks** | APP-017 |
| **Requirements** | DEL-4, MON-5 |
| **Decisions** | — |

## Story
As **a rider**, I want proof photos to upload on their own schedule, so that a photo taken in a basement never blocks my deliveries.

## Why this exists
architecture.md §5.5 — coupling a multi-hundred-kilobyte upload to the event queue means one bad-signal photo stalls every delivery behind it.

## Acceptance criteria
**AC1**
- **Given** a delivery event with a proof photo
- **When** the event is synced
- **Then** the event syncs immediately and references a proof that may arrive later

**AC2**
- **Given** a proof upload interrupted by signal loss
- **When** connectivity returns
- **Then** the upload resumes rather than restarting

**AC3**
- **Given** a delivery to a reception-type address
- **When** it is completed
- **Then** the required proof is captured and eventually attached

## Technical notes
- Separate resumable upload channel, decoupled from event sync
- Proof reference on the event; the event is valid before the file arrives
- Compress on device; rider data plans are not ours to spend

## Done when
- [ ] Resumable upload implemented
- [ ] Event decoupled from file
- [ ] Reception-type proof enforced
- [ ] Compression applied

## Not in this story
- Long-term media archival policy
