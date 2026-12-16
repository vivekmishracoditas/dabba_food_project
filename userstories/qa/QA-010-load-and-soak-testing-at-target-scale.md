# QA-010 — Load and soak testing at target scale

|  |  |
|---|---|
| **Track** | QA |
| **Wave** | 7 |
| **Pick order** | 93 of 94 |
| **Size** | M |
| **Depends on** | QA-006 |
| **Blocks** | — |
| **Requirements** | — |
| **Decisions** | D-1 |

## Story
As **the team**, I want confidence that the system holds at 2,000 subscribers, so that growth does not require an emergency rewrite.

## Why this exists
architecture.md §10.1 — scale is not expected to be a risk here. This story exists to confirm that cheaply and stop anyone over-engineering on a guess.

## Acceptance criteria
**AC1**
- **Given** a simulated 2,600 boxes per day
- **When** the nightly allocation runs
- **Then** it completes well within the window

**AC2**
- **Given** a morning with all riders syncing at once
- **When** the load is applied
- **Then** response times stay acceptable

**AC3**
- **Given** a week of continuous simulated operation
- **When** the soak runs
- **Then** no resource leak or degradation appears

## Technical notes
- Confirm the architecture's claim that a single Postgres instance is ample — then stop optimising
- The nightly batch and the morning sync peak are the only interesting load profiles
- A negative result here would be genuinely surprising and worth investigating properly

## Done when
- [ ] Target-scale load tested
- [ ] Batch timing confirmed
- [ ] Morning peak tested
- [ ] Soak clean

## Not in this story
- Scaling beyond the D-1 target
