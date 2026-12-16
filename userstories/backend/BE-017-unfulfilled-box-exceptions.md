# BE-017 — Unfulfilled box exceptions

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 2 |
| **Pick order** | 34 of 94 |
| **Size** | M |
| **Depends on** | BE-012, BE-010 |
| **Blocks** | FE-003 |
| **Requirements** | OPS-2, OPS-3 |
| **Decisions** | — |

## Story
As **Rahul's team**, I want to be told the night before when a box cannot be placed, so that we fix it before the customer discovers it.

## Why this exists
OPS-2 made concrete — architecture.md §3.5. The nightly run finishes at 22:05, giving the whole evening and morning to act.

## Acceptance criteria
**AC1**
- **Given** the nightly run cannot place a box
- **When** the run completes
- **Then** an exception is raised immediately with the reason — no capacity, no compatible menu, or out of radius

**AC2**
- **Given** an exception is raised
- **When** ops views it
- **Then** the affected customer, box, date and suggested remedies are shown

**AC3**
- **Given** a box is unplaceable
- **When** the system acts
- **Then** it is never silently dropped and never marked as planned

## Technical notes
- Distinguish causes — capacity, diet and geography need different remedies
- Raise at 22:05 so there is a full working morning to resolve
- Feeds the exception queue in FE-003

## Done when
- [ ] Exception types defined
- [ ] Raised with cause and context
- [ ] Never silently dropped, proven by test
- [ ] Visible to ops

## Not in this story
- Console presentation (FE-003)
