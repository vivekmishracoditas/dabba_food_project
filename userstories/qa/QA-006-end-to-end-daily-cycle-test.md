# QA-006 — End-to-end daily cycle test

|  |  |
|---|---|
| **Track** | QA |
| **Wave** | 5 |
| **Pick order** | 79 of 94 |
| **Size** | L |
| **Depends on** | BE-022, BE-020, BE-019 |
| **Blocks** | — |
| **Requirements** | OPS-3, DEL-2, MON-2 |
| **Decisions** | D-15 |

## Story
As **the team**, I want one automated test covering a full day from cut-off to delivery, so that a regression anywhere in the chain is caught before release.

## Why this exists
The daily cycle crosses every module. Unit tests will not catch a break between allocation and the ledger.

## Acceptance criteria
**AC1**
- **Given** a seeded day with subscribers, cooks and riders
- **When** the full cycle runs
- **Then** allocation, routing, pickup, delivery and postings all complete and reconcile

**AC2**
- **Given** a cook dropping out mid-cycle
- **When** the cycle runs
- **Then** reallocation occurs and the day still completes

**AC3**
- **Given** the cycle
- **When** it completes
- **Then** every delivered meal has a posting and every posting has a meal

## Technical notes
- Time travel is required — the test must cross the 22:00 cut-off deterministically
- Assert the fulfilment-and-money agreement explicitly; that correspondence is the system's core claim
- Include at least one failure and one late cancellation in the scenario

## Done when
- [ ] Happy-path cycle automated
- [ ] Dropout scenario automated
- [ ] Money and fulfilment correspondence asserted
- [ ] Runs in CI nightly

## Not in this story
- Load testing (QA-010)
