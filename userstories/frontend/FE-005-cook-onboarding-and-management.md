# FE-005 — Cook onboarding and management

|  |  |
|---|---|
| **Track** | Frontend |
| **Wave** | 4 |
| **Pick order** | 55 of 94 |
| **Size** | L |
| **Depends on** | FE-001, BE-010 |
| **Blocks** | — |
| **Requirements** | COOK-9, COOK-2, COOK-4, COOK-12 |
| **Decisions** | D-12, D-21 |

## Story
As **Rahul**, I want to onboard and manage cooks from the console, so that 15 cooks can be set up properly without building them a signup app.

## Why this exists
Readiness item 15 — at 15 cooks, onboarding is almost certainly ops-led rather than self-serve. That decision changes which app gets built first.

## Acceptance criteria
**AC1**
- **Given** a new cook
- **When** ops onboards them
- **Then** identity, kitchen details, licence field, radius, capacity, price and commission are captured

**AC2**
- **Given** a cook's licence paperwork is outstanding
- **When** the record is viewed
- **Then** it is visible as outstanding rather than assumed complete

**AC3**
- **Given** a cook
- **When** ops views them
- **Then** their capacity, utilisation, ratings and absorbed cancellations are visible in one place

## Technical notes
- Licence field exists from day one per D-12, even though the paperwork is handled separately
- Absorbed-cancellation totals surface here — this is the cook-churn early warning (architecture.md §4.6.2)
- Per-cook commission override lives here (MON-10)

## Done when
- [ ] Onboarding form
- [ ] Cook list and detail
- [ ] Licence tracking
- [ ] Capacity and absorbed-cancellation visibility

## Not in this story
- Cook self-serve signup unless scope changes
