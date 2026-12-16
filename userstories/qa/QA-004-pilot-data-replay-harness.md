# QA-004 — Pilot data replay harness

|  |  |
|---|---|
| **Track** | QA |
| **Wave** | 2 |
| **Pick order** | 37 of 94 |
| **Size** | L |
| **Depends on** | BE-012, BE-002 |
| **Blocks** | — |
| **Requirements** | MON-7, COOK-3 |
| **Decisions** | D-21 |

## Story
As **the team**, I want to replay the pilot's real history through the engine and ledger, so that we find out whether this works before launch rather than after.

## Why this exists
architecture.md §12 — Phase 0 is meant to be validated against real history. Without it we prove the code self-consistent and nothing more. Readiness item 6.

## Acceptance criteria
**AC1**
- **Given** the pilot's real subscriber, cook and cancellation history
- **When** it is replayed
- **Then** the allocation never breaches COOK-3 and the ledger reconciles to zero

**AC2**
- **Given** the replay
- **When** its output is examined
- **Then** the observed cook dropout frequency is reported, so the D-21 ceiling can be tuned to reality

**AC3**
- **Given** the replay
- **When** its output is examined
- **Then** the real late-cancellation and resale rates are reported, pricing architecture.md §4.6.3 Layer 3

## Technical notes
- BLOCKED on obtaining the pilot data — readiness item 6, the highest-value outstanding ask
- The data is probably in spreadsheets and WhatsApp history; expect to clean it
- This harness answers two live questions: whether 80% is the right ceiling, and what reimbursing cooks would cost

## Done when
- [ ] Importer for pilot data
- [ ] Replay run producing invariant results
- [ ] Dropout frequency reported
- [ ] Cancellation and resale rates reported

## Not in this story
- Production data migration
