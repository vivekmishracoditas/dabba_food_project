# BE-027 — Compensation credits and fault attribution

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 6 |
| **Pick order** | 83 of 94 |
| **Size** | L |
| **Depends on** | BE-002, BE-020 |
| **Blocks** | FE-007 |
| **Requirements** | CUST-10, CUST-20, MON-4, MON-5 |
| **Decisions** | D-7, D-18 |

## Story
As **Rahul**, I want fault decided by timestamps rather than argument, so that the rider and the kitchen stop blaming each other.

## Why this exists
Mitul: 'rider will say kitchen gave late, kitchen will say rider came late.' architecture.md §6.2 turns this into arithmetic over three timestamps.

## Acceptance criteria
**AC1**
- **Given** a delivery later than promised_by with ready_at after the cook's deadline
- **When** attribution runs
- **Then** the cook is at fault and funds the remedy from cook payable

**AC2**
- **Given** a delivery where the cook was on time but transit far exceeded expectation
- **When** attribution runs
- **Then** the rider is at fault

**AC3**
- **Given** a late delivery with every timestamp inside tolerance
- **When** attribution runs
- **Then** it is unattributable and the platform funds the remedy

## Technical notes
- Requires promised_by from BE-019, which requires the lunch deadline clock time (readiness item 8). Without it 'late' is undefined and this story cannot run
- Remedy is one complimentary box (D-7), issued as a customer-credit liability and redeemed against a future meal
- Rider deduction may not be lawful depending on engagement model (architecture.md §6.3) — confirm before enabling that path

## Done when
- [ ] Attribution rules implemented
- [ ] Credits issued and redeemable
- [ ] Funding follows fault per D-18
- [ ] Unattributable path defaults to platform

## Not in this story
- Rider payroll deduction until legality confirmed
