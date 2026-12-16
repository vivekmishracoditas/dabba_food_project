# BE-002 — Ledger core — accounts, journal, postings

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 1 |
| **Pick order** | 16 of 94 |
| **Size** | XL |
| **Depends on** | BE-001, SYS-005 |
| **Blocks** | BE-022, BE-024, BE-026, BE-027 |
| **Requirements** | MON-2, MON-7 |
| **Decisions** | D-20 |

## Story
As **Shatakshi**, I want every rupee recorded as immutable double-entry postings, so that the books reconcile exactly at month end.

## Why this exists
architecture.md §4 — this is where the pilot broke. Advance money booked as revenue makes a subscription business wrong every month, with the error compounding through skips, refunds and compensation.

## Acceptance criteria
**AC1**
- **Given** a journal entry is written
- **When** its postings are summed
- **Then** they sum to zero, enforced by the database, not by application code

**AC2**
- **Given** an existing posting
- **When** an UPDATE or DELETE is attempted
- **Then** the database refuses it; corrections happen only as reversing entries

**AC3**
- **Given** the same idempotency key
- **When** an entry is submitted twice
- **Then** only one entry exists and the second call is a no-op

## Technical notes
- Accounts per architecture.md §4.3 — bank, cash in transit per rider, customer advance, customer credit, cook payable, box deposit, GST payable, commission revenue, compensation expense, cook support expense
- Customer advance is a LIABILITY. This single fact is the fix for the pilot's reconciliation failure
- Idempotency key is mandatory on every entry — webhooks and rider replays both depend on it
- Module must import no other domain module (SYS-001 dependency rule)

## Done when
- [ ] Schema with zero-sum and append-only enforced in the database
- [ ] Posting API with mandatory idempotency
- [ ] Reversing-entry support
- [ ] Account chart seeded
- [ ] QA-002 invariant tests passing

## Not in this story
- Any business flow that posts to the ledger — those are separate stories
