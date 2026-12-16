# APP-005 — Subscriber app — wallet and billing history

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 5 |
| **Pick order** | 74 of 94 |
| **Size** | M |
| **Depends on** | APP-001, BE-022, DES-006 |
| **Blocks** | — |
| **Requirements** | CUST-7, MON-2 |
| **Decisions** | — |

## Story
As **a subscriber**, I want to see what I paid, what I used and what is left, so that I trust that I am only charged for what I got.

## Why this exists
CUST-7 is the promise Aniruddha called 'our whole thing'. This screen is where the customer verifies it.

## Acceptance criteria
**AC1**
- **Given** a subscriber who skipped four days
- **When** they open the wallet
- **Then** the balance reflects only meals consumed

**AC2**
- **Given** any charge
- **When** they inspect it
- **Then** it traces to a specific meal on a specific date

**AC3**
- **Given** a complimentary credit
- **When** it is held
- **Then** it is visible and its expiry, if any, is stated

## Technical notes
- This is the customer-facing half of the ledger; it must agree with it exactly
- Line-by-line explainability — an unexplained balance destroys the CUST-7 promise
- Pause billing rule undecided (readiness item 12) may change how balance is presented

## Done when
- [ ] Wallet balance
- [ ] Transaction history
- [ ] Per-meal traceability
- [ ] Credits visible

## Not in this story
- Refund mechanics until pause rule decided
