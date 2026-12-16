# FE-010 — Waitlist management

|  |  |
|---|---|
| **Track** | Frontend |
| **Wave** | 4 |
| **Pick order** | 57 of 94 |
| **Size** | M |
| **Depends on** | FE-001, BE-021 |
| **Blocks** | — |
| **Requirements** | CUST-15, CUST-16 |
| **Decisions** | D-1 |

## Story
As **Rahul**, I want to see who is waiting and where capacity is short, so that I know exactly how many cooks to recruit and where.

## Why this exists
The waitlist is both a gate on the guarantee and the demand pool for the surplus marketplace. It is also the clearest signal of where to recruit.

## Acceptance criteria
**AC1**
- **Given** waitlisted applicants
- **When** ops opens the view
- **Then** they are listed by area with position and wait time

**AC2**
- **Given** an area with a long waitlist
- **When** ops reviews
- **Then** the capacity shortfall for that area is quantified

**AC3**
- **Given** ops decides to admit someone despite the gate
- **When** they override
- **Then** the subscription is created and the override is recorded as a deliberate risk to the guarantee

## Technical notes
- Grouping by area is what makes this actionable for recruitment
- Overrides must be visible later, when the guarantee breaks and someone asks why
- Feeds BE-029 — these are the people offered orphaned boxes

## Done when
- [ ] Waitlist by area
- [ ] Shortfall quantified
- [ ] Manual admit with recorded override
- [ ] Release visibility

## Not in this story
- Recruitment workflow
