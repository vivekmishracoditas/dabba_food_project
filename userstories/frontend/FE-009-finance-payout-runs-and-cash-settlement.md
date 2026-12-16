# FE-009 — Finance — payout runs and cash settlement

|  |  |
|---|---|
| **Track** | Frontend |
| **Wave** | 6 |
| **Pick order** | 87 of 94 |
| **Size** | L |
| **Depends on** | FE-001, BE-025, BE-024 |
| **Blocks** | — |
| **Requirements** | MON-3, MON-12, COOK-5 |
| **Decisions** | D-19 |

## Story
As **Shatakshi**, I want to run weekly payouts and clear rider cash daily, so that cooks are paid on time and cash never goes missing.

## Why this exists
Cash is the main threat to the month-end tally. Daily settlement is the control that keeps it bounded.

## Acceptance criteria
**AC1**
- **Given** the weekly payout
- **When** she runs it
- **Then** each cook's payable balance is paid and the statement is traceable line by line

**AC2**
- **Given** end of day
- **When** she opens cash settlement
- **Then** every rider's outstanding cash is shown and a non-zero balance is flagged

**AC3**
- **Given** a payout run
- **When** it is triggered twice by accident
- **Then** no cook is paid twice

## Technical notes
- Statement traceability is what protects the cook relationship — unexplained deductions lose cooks
- Per-rider cash balances, never aggregated
- Idempotent payout triggering, with clear feedback that a run already happened

## Done when
- [ ] Payout run UI
- [ ] Statement preview
- [ ] Cash settlement view
- [ ] Non-zero float flagged
- [ ] Double-run protected

## Not in this story
- Bank transfer execution if external
