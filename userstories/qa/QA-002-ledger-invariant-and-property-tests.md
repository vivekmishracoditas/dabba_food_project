# QA-002 — Ledger invariant and property tests

|  |  |
|---|---|
| **Track** | QA |
| **Wave** | 1 |
| **Pick order** | 26 of 94 |
| **Size** | L |
| **Depends on** | BE-002, QA-001 |
| **Blocks** | — |
| **Requirements** | MON-7, MON-2 |
| **Decisions** | — |

## Story
As **Shatakshi**, I want proof that the ledger cannot go out of balance, so that the month-end tally is guaranteed by construction, not by hope.

## Why this exists
She was materially out last month. These tests are the mechanism that stops it recurring silently.

## Acceptance criteria
**AC1**
- **Given** any sequence of valid operations
- **When** it is applied
- **Then** the sum of all postings is zero after every single operation

**AC2**
- **Given** a random sequence of advances, deliveries, skips, refunds and compensations
- **When** it is applied
- **Then** the trial balance reconciles and no money is created or destroyed

**AC3**
- **Given** an attempt to update or delete a posting
- **When** it is made
- **Then** it fails

## Technical notes
- Property-based testing is the right tool — generate thousands of random operation sequences rather than hand-picking cases
- Assert conservation of money as a universal property, not per-case
- Include the awkward paths: partial refunds, compensation funded by three different parties, commission remainders

## Done when
- [ ] Property suite generating random sequences
- [ ] Zero-sum asserted after every operation
- [ ] Immutability proven
- [ ] Runs in CI on every ledger change

## Not in this story
- Business-rule correctness beyond conservation
