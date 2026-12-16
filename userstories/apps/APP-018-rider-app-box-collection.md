# APP-018 — Rider app — box collection

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 5 |
| **Pick order** | 77 of 94 |
| **Size** | M |
| **Depends on** | APP-014, BE-031 |
| **Blocks** | — |
| **Requirements** | DEL-3 |
| **Decisions** | — |

## Story
As **Mitul**, I want riders to record boxes coming back, so that we stop losing steel boxes without noticing.

## Why this exists
DEL-3 — boxes are being lost at a rate that worries him, and today nothing records their return.

## Acceptance criteria
**AC1**
- **Given** a rider collecting yesterday's box
- **When** they scan it
- **Then** the return is recorded and the customer's box balance updates

**AC2**
- **Given** a customer with no box to return
- **When** the rider records it
- **Then** the outstanding box is flagged against that customer

**AC3**
- **Given** collection
- **When** it happens offline
- **Then** it queues like any other event

## Technical notes
- Collection usually happens on the next day's delivery — design it as part of that stop, not a separate trip
- Outstanding balance per customer, ready for a deposit policy if one is ever decided (readiness item 13)

## Done when
- [ ] Collection scanning
- [ ] Outstanding flagging
- [ ] Offline capable
- [ ] Customer balance updated

## Not in this story
- Deposit charging until policy exists
