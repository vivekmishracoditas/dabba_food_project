# FE-008 — Finance — trial balance and drill-down

|  |  |
|---|---|
| **Track** | Frontend |
| **Wave** | 6 |
| **Pick order** | 86 of 94 |
| **Size** | XL |
| **Depends on** | FE-001, BE-030 |
| **Blocks** | — |
| **Requirements** | MON-7 |
| **Decisions** | — |

## Story
As **Shatakshi**, I want a trial balance I can drill into to the individual meal, so that I can close the month and explain every rupee.

## Why this exists
She was materially out last month and could not find why. This screen is the direct answer to that.

## Acceptance criteria
**AC1**
- **Given** any point in time
- **When** she opens finance
- **Then** the trial balance is shown and assets equal liabilities plus equity

**AC2**
- **Given** a balance she does not recognise
- **When** she clicks it
- **Then** she reaches the journal entries, then the meal orders behind them

**AC3**
- **Given** month end
- **When** she runs the close
- **Then** customer advance matches the sum of per-customer balances and every rider's cash is settled

## Technical notes
- Drill-down is the entire value of this screen — a balance that cannot be explained is the problem we are solving
- Export for the accountant; she does not live in our console
- Show absorbed-cancellation totals separately, since they carry no postings (architecture.md §4.6)

## Done when
- [ ] Trial balance view
- [ ] Full drill-down to meal order
- [ ] Month-end close checks
- [ ] Export
- [ ] Absorbed totals surfaced

## Not in this story
- Statutory filing
