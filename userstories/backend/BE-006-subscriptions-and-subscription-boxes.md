# BE-006 — Subscriptions and subscription boxes

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 1 |
| **Pick order** | 20 of 94 |
| **Size** | L |
| **Depends on** | BE-003, BE-004, BE-005 |
| **Blocks** | BE-009, BE-016, BE-022 |
| **Requirements** | CUST-2, CUST-9, CUST-18, CUST-13 |
| **Decisions** | D-3, D-17 |

## Story
As **a subscriber**, I want one subscription covering however many boxes my household needs, so that flatmates and families can share a single arrangement.

## Why this exists
architecture.md §2.1 — the box is the unit of everything. This model carries diet, address, price, delivery, billing and compensation.

## Acceptance criteria
**AC1**
- **Given** a subscription with three boxes
- **When** it is inspected
- **Then** quantity is the count of box rows, each with its own profile and address

**AC2**
- **Given** a subscription
- **When** it is cancelled
- **Then** unused advance balance is recoverable per CUST-13 and the ledger reflects it

## Technical notes
- SubscriptionBox is the central entity — see architecture.md §2.2
- Lifecycle states must cover pending-payment, active, paused, cancelled and expired
- Pause billing rule is undecided (readiness item 12) — model it so rollover, expiry or extension can all be implemented without migration

## Done when
- [ ] Subscription and box model
- [ ] Lifecycle transitions
- [ ] Cancellation with balance recovery
- [ ] Supports 1..n boxes cleanly

## Not in this story
- Pricing (BE-007)
- Payment collection (BE-023)
