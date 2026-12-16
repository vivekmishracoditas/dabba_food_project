# BE-010 — Cook capacity and unavailability

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 1 |
| **Pick order** | 24 of 94 |
| **Size** | M |
| **Depends on** | BE-003 |
| **Blocks** | BE-012, BE-017, BE-021 |
| **Requirements** | COOK-2, COOK-3, COOK-6, OPS-5 |
| **Decisions** | D-4, D-21 |

## Story
As **a cook**, I want to say how many meals I can make, and to be believed, so that I am never pushed past what I can cook.

## Why this exists
Rahul: 'bilkul nahi' — two cooks were lost in the pilot to exactly this. COOK-3 is a hard invariant, not a preference.

## Acceptance criteria
**AC1**
- **Given** a cook declares capacity of 30
- **When** the allocatable figure is computed
- **Then** it is 24 at the D-21 ceiling of 80%, leaving 6 in reserve for same-day reallocation

**AC2**
- **Given** any attempt to allocate beyond declared capacity
- **When** it reaches the database
- **Then** the database constraint rejects it

**AC3**
- **Given** a cook marks unavailable for tomorrow
- **When** the mark is saved
- **Then** they are excluded from that date's allocation and their existing boxes are flagged for reallocation

## Technical notes
- The 20% reserve is for reallocation, not for planned growth — architecture.md §3.4
- Database check constraint on allocated_count <= declared_max; do not rely on application code alone
- The ceiling is configurable and should be re-tuned once real dropout frequency is known

## Done when
- [ ] Capacity declaration per date
- [ ] Ceiling applied
- [ ] Database invariant enforced
- [ ] Unavailability flow working

## Not in this story
- The allocation algorithm itself (BE-012)
