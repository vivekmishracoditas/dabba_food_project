# BE-030 — Reconciliation and trial balance reporting

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 6 |
| **Pick order** | 84 of 94 |
| **Size** | L |
| **Depends on** | BE-022, BE-024, BE-026 |
| **Blocks** | FE-008 |
| **Requirements** | MON-7 |
| **Decisions** | — |

## Story
As **Shatakshi**, I want a trial balance I can drill into, so that 'off by X' becomes a query instead of a mystery.

## Why this exists
architecture.md §4.5 — she was materially out last month and had no way to find why. This is the deliverable that answers her directly.

## Acceptance criteria
**AC1**
- **Given** any point in time
- **When** the trial balance is produced
- **Then** assets equal liabilities plus equity, because postings always sum to zero

**AC2**
- **Given** any balance on the trial balance
- **When** she drills in
- **Then** she reaches the journal entries behind it and then the individual meal orders

**AC3**
- **Given** month end
- **When** the close report is produced
- **Then** customer advance equals the sum of per-customer balances and every rider's cash-in-transit is zero

## Technical notes
- Reconciliation is a read over the ledger, never a recomputation — if it needs recomputing, the ledger is wrong
- Drill-down is the entire point; a balance you cannot explain is the problem we are fixing
- Include the absorbed-cancellation totals from BE-026 even though they carry no postings

## Done when
- [ ] Trial balance report
- [ ] Drill-down to journal and meal order
- [ ] Month-end close checks
- [ ] Absorbed totals reported separately

## Not in this story
- Statutory filing formats
