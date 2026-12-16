# BE-028 — Refunds and subscription cancellation

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 5 |
| **Pick order** | 72 of 94 |
| **Size** | M |
| **Depends on** | BE-023, BE-006 |
| **Blocks** | — |
| **Requirements** | CUST-13, CUST-4 |
| **Decisions** | D-9 |

## Story
As **a subscriber**, I want to cancel and get back what I have not used, so that leaving is fair, so staying is a choice rather than a trap.

## Why this exists
CUST-13. Also where the undecided pause billing rule surfaces — readiness item 12.

## Acceptance criteria
**AC1**
- **Given** a subscriber with unused advance
- **When** they cancel
- **Then** the remaining balance is refunded and customer advance clears to zero

**AC2**
- **Given** a subscriber who declines a price change
- **When** the period ends
- **Then** the subscription closes without the new price being charged

**AC3**
- **Given** a refund
- **When** it is issued
- **Then** it is posted as a ledger entry and reconciles like any other movement

## Technical notes
- Blocked in part on readiness item 12 — whether unused balance rolls over, expires or extends the period
- Refund through the original payment path where possible
- Cancellation must settle outstanding compensation credits explicitly, not silently void them

## Done when
- [ ] Cancellation flow
- [ ] Refund posting
- [ ] Balance clears to zero
- [ ] Credits settled explicitly

## Not in this story
- Pause expiry rules until decided
