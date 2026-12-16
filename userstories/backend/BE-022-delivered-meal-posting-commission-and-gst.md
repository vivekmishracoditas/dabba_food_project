# BE-022 — Delivered-meal posting, commission and GST

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 5 |
| **Pick order** | 69 of 94 |
| **Size** | L |
| **Depends on** | BE-002, BE-018, BE-007, BE-006 |
| **Blocks** | BE-025, BE-030 |
| **Requirements** | MON-1, MON-2, MON-10 |
| **Decisions** | D-5, D-14, D-20 |

## Story
As **Shatakshi**, I want revenue recognised one meal at a time as it is delivered, so that the books reflect what was actually served, not what was collected in advance.

## Why this exists
architecture.md §4.1 — the single idea that fixes the pilot's reconciliation failure. Advance money is a liability until the meal exists.

## Acceptance criteria
**AC1**
- **Given** a meal reaches DELIVERED
- **When** the posting is made
- **Then** customer advance is debited and cook payable plus commission revenue are credited, summing to zero

**AC2**
- **Given** a skip inside the cut-off
- **When** the day passes
- **Then** no posting is made at all, because nothing was consumed — CUST-7 satisfied structurally

**AC3**
- **Given** commission at 15% on an odd amount
- **When** the split is computed
- **Then** every paisa is accounted for with the remainder allocated by the documented rule

## Technical notes
- Commission rate from BE-007 price context, per-cook override (MON-10, D-20 default 15%)
- GST on commission posted as a separate line to GST payable
- Idempotent on the meal order id — a replayed delivery event must not double-post

## Done when
- [ ] Delivered posting implemented
- [ ] Skip produces no posting, proven by test
- [ ] Commission and GST split correctly
- [ ] Idempotency verified

## Not in this story
- Payout execution (BE-025)
