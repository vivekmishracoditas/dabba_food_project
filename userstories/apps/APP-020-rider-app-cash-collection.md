# APP-020 — Rider app — cash collection

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 5 |
| **Pick order** | 78 of 94 |
| **Size** | M |
| **Depends on** | APP-014, BE-024 |
| **Blocks** | — |
| **Requirements** | MON-12 |
| **Decisions** | D-19 |

## Story
As **a rider**, I want to record cash I take for one-off boxes, so that my float is right at the end of the day and nobody doubts it.

## Why this exists
D-19 limits cash to one-off boxes, which bounds the reconciliation risk. The rider's record is the first control.

## Acceptance criteria
**AC1**
- **Given** a one-off box paid in cash
- **When** the rider records it
- **Then** their cash-in-transit increases and the sale is captured

**AC2**
- **Given** end of shift
- **When** the rider checks
- **Then** the app shows exactly how much cash they should be holding

**AC3**
- **Given** cash deposited
- **When** it is recorded
- **Then** the rider's balance clears and the deposit is evidenced

## Technical notes
- Rider-visible running total protects the rider as much as the business
- Cash is for one-offs only per D-19; the app should not offer it for subscription advances
- Offline capable like every other rider action

## Done when
- [ ] Cash capture
- [ ] Running float visible
- [ ] Deposit recording
- [ ] One-off restriction enforced

## Not in this story
- Payroll or incentive handling
