# QA-003 — Allocation engine invariant tests

|  |  |
|---|---|
| **Track** | QA |
| **Wave** | 2 |
| **Pick order** | 36 of 94 |
| **Size** | L |
| **Depends on** | BE-012, QA-001 |
| **Blocks** | — |
| **Requirements** | COOK-3, CUST-17, COOK-11 |
| **Decisions** | D-21 |

## Story
As **a cook**, I want proof that I will never be allocated beyond my declared capacity, so that the promise that lost two cooks in the pilot is now mechanically guaranteed.

## Why this exists
COOK-3 is the hard invariant of this system. A test suite is the only thing that keeps it true as the engine evolves.

## Acceptance criteria
**AC1**
- **Given** any randomly generated set of cooks, capacities, boxes and constraints
- **When** allocation runs
- **Then** no cook is ever assigned beyond their allocatable figure

**AC2**
- **Given** boxes with allergens and cooks with matching menus
- **When** allocation runs
- **Then** no allergen violation is ever produced, across thousands of generated cases

**AC3**
- **Given** a box outside every cook's radius
- **When** allocation runs
- **Then** it is reported unplaceable rather than force-fitted

## Technical notes
- Property-based generation across capacity, diet and geography simultaneously — the interactions are where bugs hide
- Assert the dietary invariant as hard safety, since a violation is a hospitalisation
- Include the reallocation path; same-day placement must respect the same ceilings

## Done when
- [ ] Property suite for capacity
- [ ] Property suite for dietary exclusion
- [ ] Radius respected
- [ ] Reallocation covered
- [ ] Runs in CI

## Not in this story
- Objective-function quality — that is tuning, not correctness
