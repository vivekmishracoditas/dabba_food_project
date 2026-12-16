# QA-007 — Money reconciliation test suite

|  |  |
|---|---|
| **Track** | QA |
| **Wave** | 6 |
| **Pick order** | 90 of 94 |
| **Size** | L |
| **Depends on** | BE-030, QA-002 |
| **Blocks** | — |
| **Requirements** | MON-7, MON-11, MON-12 |
| **Decisions** | D-18, D-19 |

## Story
As **Shatakshi**, I want tests covering every way money can move, so that month end closes without a hunt.

## Why this exists
Every flow in architecture.md §4.4 is a chance to be wrong by a rupee. The suite is what makes closing the month boring.

## Acceptance criteria
**AC1**
- **Given** each flow in architecture.md §4.4
- **When** it is exercised
- **Then** the resulting postings match the documented table exactly

**AC2**
- **Given** a month of mixed activity including cash, refunds and all three compensation funding paths
- **When** the close runs
- **Then** every control passes and the trial balance reconciles

**AC3**
- **Given** a rider holding cash overnight
- **When** the close runs
- **Then** it is detected and raised

## Technical notes
- Test the table in architecture.md §4.4 flow by flow — it is the specification
- Cash paths deserve the most attention; they are the main reconciliation risk
- Include absorbed cancellations, which produce no postings but must appear in reports

## Done when
- [ ] Every §4.4 flow covered
- [ ] Month-end close scenario
- [ ] Cash controls tested
- [ ] Absorbed-cancellation reporting verified

## Not in this story
- Statutory audit
