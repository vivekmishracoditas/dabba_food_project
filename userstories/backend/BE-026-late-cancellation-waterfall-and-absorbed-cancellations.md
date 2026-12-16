# BE-026 — Late-cancellation waterfall and absorbed cancellations

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 6 |
| **Pick order** | 82 of 94 |
| **Size** | XL |
| **Depends on** | BE-002, BE-009, BE-018, BE-029 |
| **Blocks** | BE-030 |
| **Requirements** | MON-11, CUST-7 |
| **Decisions** | D-2, D-15, D-16 |

## Story
As **a cook**, I want the cost of a customer's late cancellation to be visible and bounded, so that I am not quietly paying for other people's choices.

## Why this exists
architecture.md §4.6 — the cook's loss is ingredients, which never enter our books, so there is nothing to post. Point 3 of that section: the party causing the loss is insulated and the party bearing it had no part in the decision. That is the pilot failure rehearsing itself.

## Acceptance criteria
**AC1**
- **Given** a cancellation after the cut-off, resale attempted and failed, cook's monthly allowance not exhausted
- **When** it resolves
- **Then** the order is COOK_ABSORBED, a CancellationEvent is recorded with notional value and estimated ingredient cost, and no money moves

**AC2**
- **Given** the same customer's sixth late cancellation in a calendar month
- **When** it resolves
- **Then** the customer is charged in full, per D-16

**AC3**
- **Given** a cancellation arriving after the cook marked READY
- **When** it resolves
- **Then** the customer is charged regardless of remaining allowance, because the box exists

## Technical notes
- CancellationEvent is deliberately NOT a financial posting — inventing an entry for money that never moved is what makes books untrustworthy (architecture.md §4.6.2 Layer 1)
- Allowance counter is per customer per calendar month (D-16)
- ingredient_cost_ratio is global config with per-cook override, suggested 0.40
- Layers 3 and 4 of §4.6 — platform reimbursement and chronic-canceller curbs — are policy changes awaiting sign-off; build Layers 1 and 2 now and leave the hook

## Done when
- [ ] Waterfall implemented per architecture.md §4.6.5
- [ ] CancellationEvent recorded for every outcome
- [ ] Allowance counter correct across month boundaries
- [ ] Post-READY rule enforced
- [ ] Absorbed totals reportable per cook

## Not in this story
- Layer 3 reimbursement until signed off
- Layer 4 chronic-canceller rules until signed off
