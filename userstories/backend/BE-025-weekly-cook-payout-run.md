# BE-025 — Weekly cook payout run

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 5 |
| **Pick order** | 71 of 94 |
| **Size** | L |
| **Depends on** | BE-022 |
| **Blocks** | FE-009, APP-013 |
| **Requirements** | COOK-5, MON-3 |
| **Decisions** | — |

## Story
As **a cook**, I want to be paid every week, accurately, so that I can run my kitchen without chasing anyone.

## Why this exists
COOK-5 — cooks are paid weekly. The payout is where every posting to cook payable comes due, so errors here are visible and damaging.

## Acceptance criteria
**AC1**
- **Given** the weekly payout run
- **When** it executes
- **Then** each cook is paid the balance of their cook-payable account and that account clears

**AC2**
- **Given** a payout run
- **When** it is re-executed by accident
- **Then** no cook is paid twice, because the run is idempotent

**AC3**
- **Given** a cook's payout
- **When** they inspect the statement
- **Then** every line traces to a meal order, a compensation charge or an absorbed cancellation

## Technical notes
- Idempotent on the payout period — a double-run must be harmless
- Statement must be explainable line by line; an unexplained deduction is how cooks are lost
- Include absorbed-cancellation memo lines from BE-026 even though no money moved

## Done when
- [ ] Payout run implemented
- [ ] Idempotent
- [ ] Statement generation with full traceability
- [ ] Cook-payable clears to zero after payout

## Not in this story
- Bank transfer execution if handled outside the system
