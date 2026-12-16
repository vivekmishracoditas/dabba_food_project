# BE-012 — Allocation engine core

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 2 |
| **Pick order** | 29 of 94 |
| **Size** | XL |
| **Depends on** | BE-009, BE-010, BE-008 |
| **Blocks** | BE-013, BE-014, BE-016, BE-018 |
| **Requirements** | COOK-3, OPS-5 |
| **Decisions** | D-21 |

## Story
As **the platform**, I want every box assigned to a cook each night without ever exceeding declared capacity, so that the guarantee holds and no cook is pushed past what they agreed.

## Why this exists
architecture.md §3.3 — modelled as min-cost max-flow so capacity becomes a structural property of the graph rather than a check code must remember. COOK-3 is the rule that cost the pilot two cooks.

## Acceptance criteria
**AC1**
- **Given** a set of boxes and cooks with declared capacity
- **When** the run executes
- **Then** every cook's assignment count is at or below their allocatable figure, with no exception

**AC2**
- **Given** 2,600 boxes and 70 cooks
- **When** the run executes
- **Then** it completes in under a second

**AC3**
- **Given** capacity insufficient for all boxes
- **When** the run executes
- **Then** it assigns as many as possible and reports the remainder rather than silently dropping them

## Technical notes
- Min-cost max-flow — arc capacity to the sink equals allocatable, so over-allocation is not expressible
- Nightly run at 22:05, after the D-15 cut-off
- Keep the solver pure and side-effect free so it can be tested and replayed

## Done when
- [ ] Solver implemented
- [ ] Capacity invariant proven by property test (QA-003)
- [ ] Performance verified at target scale
- [ ] Unassignable boxes reported, never dropped

## Not in this story
- Constraints (BE-013) and objective weights (BE-014)
