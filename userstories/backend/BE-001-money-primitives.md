# BE-001 — Money primitives

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 1 |
| **Pick order** | 15 of 94 |
| **Size** | S |
| **Depends on** | SYS-005 |
| **Blocks** | BE-002 |
| **Requirements** | MON-7 |
| **Decisions** | — |

## Story
As **the team**, I want a money type that cannot be misused, so that rounding errors never become reconciliation errors.

## Why this exists
Shatakshi was materially out last month. Float arithmetic is one of the classic causes and it is trivially preventable.

## Acceptance criteria
**AC1**
- **Given** any money value in the system
- **When** it is stored or computed
- **Then** it is an integer in minor units with an explicit currency, never a float

**AC2**
- **Given** a split with a remainder, such as 15% commission on an odd amount
- **When** the split is computed
- **Then** every paisa is accounted for and the remainder is allocated by a documented rule, not lost

## Technical notes
- Integer paise throughout; a float anywhere in money code is a bug
- Define the rounding rule once and apply it everywhere — commission splits will produce remainders daily
- Lint rule from SYS-001 enforces this

## Done when
- [ ] Money type implemented
- [ ] Rounding rule documented and tested
- [ ] Property test proves splits conserve total

## Not in this story
- Multi-currency
