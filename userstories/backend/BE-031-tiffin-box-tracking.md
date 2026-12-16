# BE-031 — Tiffin box tracking

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 4 |
| **Pick order** | 52 of 94 |
| **Size** | M |
| **Depends on** | BE-020 |
| **Blocks** | APP-018 |
| **Requirements** | DEL-3 |
| **Decisions** | — |

## Story
As **Mitul**, I want to know where every steel box is, so that we stop losing boxes without noticing.

## Why this exists
DEL-3 — boxes are being lost at a rate that worries him, and nothing currently makes losing one cost anybody anything.

## Acceptance criteria
**AC1**
- **Given** a box scanned at pickup
- **When** the event syncs
- **Then** the box's holder changes and the movement is recorded

**AC2**
- **Given** a box not returned after the expected collection
- **When** the day closes
- **Then** it is flagged as outstanding against that customer

**AC3**
- **Given** a customer's box balance
- **When** it is queried
- **Then** issued and returned counts are available per customer

## Technical notes
- The pickup scan from BE-020 does double duty here — one mechanism, two requirements, which is why box codes must be durable and machine-readable
- Box deposit has no mechanism yet (readiness item 13); the ledger account exists, the policy does not
- Track per-customer balance even before a deposit exists, so the data is there when the policy lands

## Done when
- [ ] Box registry
- [ ] Movement history
- [ ] Outstanding detection
- [ ] Per-customer balance

## Not in this story
- Deposit charging until policy decided
