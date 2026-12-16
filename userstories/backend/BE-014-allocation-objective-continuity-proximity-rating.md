# BE-014 — Allocation objective — continuity, proximity, rating

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 2 |
| **Pick order** | 31 of 94 |
| **Size** | M |
| **Depends on** | BE-012 |
| **Blocks** | — |
| **Requirements** | COOK-7, COOK-8, DEL-1 |
| **Decisions** | — |

## Story
As **a subscriber**, I want the same cook most days, so that the food is familiar and the cook's counts are predictable.

## Why this exists
architecture.md §3.2 soft constraints. Also where COOK-8 lives — new cooks need orders or nobody new will ever join.

## Acceptance criteria
**AC1**
- **Given** a box served by a cook yesterday who is available today
- **When** allocation runs
- **Then** that cook is strongly preferred

**AC2**
- **Given** a new cook with no rating history
- **When** allocation runs
- **Then** they receive a floor share of allocations rather than being starved by better-rated cooks

**AC3**
- **Given** two otherwise equal cooks
- **When** allocation runs
- **Then** the nearer one is preferred, keeping routes tight

## Technical notes
- Weights must be configurable and recorded on the run, so a change in behaviour is explainable afterwards
- Ratings themselves are Phase 2; this story builds the hook and a neutral default
- Continuity conflicts with the unresolved choice-or-assignment question (readiness item 10) — if customers pick their cook, continuity becomes a hard constraint instead of a weight

## Done when
- [ ] Objective function implemented
- [ ] Weights configurable and recorded per run
- [ ] New-cook floor implemented
- [ ] Behaviour documented for ops

## Not in this story
- Rating computation (Phase 2)
