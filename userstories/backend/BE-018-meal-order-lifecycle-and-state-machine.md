# BE-018 — Meal order lifecycle and state machine

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 2 |
| **Pick order** | 35 of 94 |
| **Size** | L |
| **Depends on** | BE-012, BE-006, BE-004 |
| **Blocks** | BE-019, BE-020, BE-022, BE-026 |
| **Requirements** | CUST-7, MON-11 |
| **Decisions** | D-17 |

## Story
As **the platform**, I want one record per box per day moving through defined states, so that fulfilment and money always agree about what happened.

## Why this exists
architecture.md §2.3 — the meal order is the spine. Price and diet are snapshotted onto it so later edits cannot rewrite history.

## Acceptance criteria
**AC1**
- **Given** a meal order is created by allocation
- **When** it is inspected
- **Then** it carries snapshots of price and dietary requirements, not live references

**AC2**
- **Given** an invalid transition such as DELIVERED without PICKED_UP
- **When** it is attempted
- **Then** it is rejected and raised as an exception

**AC3**
- **Given** a cancellation arriving after the cook marked READY
- **When** it is processed
- **Then** the order moves to CANCELLED_CHARGED per architecture.md §4.6.4

## Technical notes
- States per architecture.md §2.3 including RESALE_OFFERED, COOK_ABSORBED and CANCELLED_CHARGED
- Snapshots are the mechanism that stops an 11pm profile edit changing what a cook already shopped for
- Every transition is logged with actor and timestamp

## Done when
- [ ] State machine implemented
- [ ] Invalid transitions rejected
- [ ] Snapshots captured at creation
- [ ] Transition audit log in place

## Not in this story
- Handoff capture (BE-020)
