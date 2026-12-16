# BE-009 — Schedule exceptions — skip, pause, redirect

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 1 |
| **Pick order** | 23 of 94 |
| **Size** | L |
| **Depends on** | BE-006, BE-008 |
| **Blocks** | BE-012, BE-026 |
| **Requirements** | CUST-3, CUST-4, CUST-5, CUST-6, CUST-7 |
| **Decisions** | D-15, D-17 |

## Story
As **a subscriber**, I want to skip a day, pause for holidays or redirect a box, so that life happening does not cost me money or my subscription.

## Why this exists
The three actions Aniruddha named. The cut-off stamp written here is what the ledger later keys off, so it must be recorded at write time.

## Acceptance criteria
**AC1**
- **Given** a skip submitted before 22:00 the night before
- **When** it is saved
- **Then** it is stamped as within cut-off and the meal is never charged

**AC2**
- **Given** a skip submitted at 22:30
- **When** it is saved
- **Then** it is stamped as outside cut-off and enters the late-cancellation waterfall

**AC3**
- **Given** the cut-off policy is later changed
- **When** historical exceptions are read
- **Then** their original stamps are unchanged, because history must not move

## Technical notes
- was_within_cutoff is stamped at write time and never recomputed — architecture.md §2.2
- Pause is a date range; skip and redirect are single dates
- All three operate per box, following D-17

## Done when
- [ ] Skip, pause and redirect implemented
- [ ] Cut-off stamping at write time
- [ ] Per-box scope
- [ ] Immutable historical stamps proven by test

## Not in this story
- Charging logic (BE-026)
