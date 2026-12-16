# APP-016 — Rider app — pickup scanning

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 4 |
| **Pick order** | 65 of 94 |
| **Size** | M |
| **Depends on** | APP-014, BE-020, BE-031 |
| **Blocks** | — |
| **Requirements** | DEL-1, DEL-3, DEL-6 |
| **Decisions** | — |

## Story
As **a rider**, I want to scan boxes as I collect them, so that the right food goes to the right person and boxes are tracked.

## Why this exists
The pickup scan does double duty — it is the PICKED_UP timestamp for attribution and the box movement record for DEL-3.

## Acceptance criteria
**AC1**
- **Given** a rider at a kitchen
- **When** they scan each box
- **Then** the box is linked to its meal order and PICKED_UP is recorded locally

**AC2**
- **Given** a box scanned that is not on this route
- **When** the scan happens
- **Then** it is rejected with a clear message

**AC3**
- **Given** a kitchen with fewer boxes ready than expected
- **When** the rider records it
- **Then** the shortfall is captured rather than discovered at the drop

## Technical notes
- Scanning must work offline and in poor light; kitchens are not studios
- Manual entry fallback for a damaged code, flagged for ops review
- Box code must be durable — this is why BE-031 and attribution share a mechanism

## Done when
- [ ] Scan capture offline
- [ ] Mismatch rejection
- [ ] Shortfall recording
- [ ] Manual fallback

## Not in this story
- Box registry management (BE-031)
