# DES-006 — Subscriber app — wallet, billing and support

|  |  |
|---|---|
| **Track** | Design |
| **Wave** | 2 |
| **Pick order** | 27 of 94 |
| **Size** | M |
| **Depends on** | DES-001, DES-002 |
| **Blocks** | APP-005, APP-006 |
| **Requirements** | CUST-7, CUST-10, CUST-13, CUST-14, CUST-19, CUST-20 |
| **Decisions** | D-7, D-9, D-18 |

## Story
As **a subscriber**, I want to see what I paid for, what I have left and to report a problem, so that trust survives the first time something goes wrong.

## Why this exists
CUST-14 is a gap — compensation was discussed with no way for a customer to report anything. D-7 gives a complimentary box but nothing triggers it.

## Acceptance criteria
**AC1**
- **Given** a subscriber who skipped four days
- **When** they open their wallet
- **Then** the balance reflects only meals actually consumed, matching CUST-7

**AC2**
- **Given** a subscriber whose lunch never arrived
- **When** they report it
- **Then** a complaint is raised and the complimentary-box remedy is explained

**AC3**
- **Given** a price change for next month
- **When** the subscriber opens the app
- **Then** they see the new price with at least a week's notice and can decline before it applies

## Technical notes
- Balance must be explainable line by line — this is the customer-facing half of the ledger
- Complaint intake channel is undecided (readiness item 14); design for in-app and leave room for a phone path
- Renewal decline must be as easy to find as renewal acceptance

## Done when
- [ ] Wallet and statement designed
- [ ] Complaint flow designed
- [ ] Renewal and price-change notice designed
- [ ] Cancellation with balance recovery designed

## Not in this story
- Refund mechanics until pause billing rule is decided (readiness item 12)
