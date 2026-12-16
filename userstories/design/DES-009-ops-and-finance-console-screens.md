# DES-009 — Ops and finance console screens

|  |  |
|---|---|
| **Track** | Design |
| **Wave** | 1 |
| **Pick order** | 14 of 94 |
| **Size** | L |
| **Depends on** | DES-001, DES-002 |
| **Blocks** | FE-001 |
| **Requirements** | OPS-1, OPS-2, OPS-3, OPS-4, MON-7, APP-5 |
| **Decisions** | — |

## Story
As **Rahul's team of three, and Shatakshi**, I want one place showing today's state, what is going wrong, and whether the books balance, so that three people can run the service, and finance can close the month.

## Why this exists
Ops runs on WhatsApp groups today. Shatakshi was materially out last month and could not find why. This console replaces both.

## Acceptance criteria
**AC1**
- **Given** the day's service
- **When** ops opens the board
- **Then** every box, its cook, its rider and its current state are visible in one view

**AC2**
- **Given** a cook marks unavailable
- **When** ops opens the exception queue
- **Then** the affected boxes and the proposed reallocation are shown with a manual override available

**AC3**
- **Given** month end
- **When** Shatakshi opens finance
- **Then** she sees a trial balance and can drill from any balance to its journal entries to the individual meal orders

## Technical notes
- This console has no language or literacy constraint, so it can be designed before readiness items 6 and 7 are answered — start design here
- Density over beauty; this is a working tool used all day
- The drill-down is the whole point of the finance view — 'off by X' must become a query

## Done when
- [ ] Daily board designed
- [ ] Exception queue designed
- [ ] Finance trial balance and drill-down designed
- [ ] Override flows designed

## Not in this story
- Reporting and analytics beyond reconciliation
