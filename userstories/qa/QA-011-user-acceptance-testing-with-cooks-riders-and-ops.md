# QA-011 — User acceptance testing with cooks, riders and ops

|  |  |
|---|---|
| **Track** | QA |
| **Wave** | 7 |
| **Pick order** | 94 of 94 |
| **Size** | L |
| **Depends on** | QA-009, QA-006, FE-002 |
| **Blocks** | — |
| **Requirements** | OPS-1, COOK-2, DEL-5 |
| **Decisions** | — |

## Story
As **Rahul**, I want to run a real week before we promise anyone a guaranteed lunch, so that we find what we got wrong while it is still cheap.

## Why this exists
The pilot failed in ways nobody predicted from a requirements document. A controlled real week is the only honest test of the guarantee.

## Acceptance criteria
**AC1**
- **Given** a small real cohort of cooks, riders and subscribers
- **When** a full week runs
- **Then** the daily cycle completes each day and the books reconcile at the end

**AC2**
- **Given** a real cook dropping out unexpectedly
- **When** the week continues
- **Then** reallocation handles it and no subscriber misses lunch

**AC3**
- **Given** the week
- **When** it concludes
- **Then** Rahul's team can operate the console without engineering assistance

## Technical notes
- Run it before the guarantee is advertised, not after
- Measure the things the pilot got wrong: cook retention, box loss, late cancellations, reconciliation accuracy
- Ops operating unaided is the real exit criterion — if they need a developer daily, it is not ready

## Done when
- [ ] Cohort recruited
- [ ] Full week completed
- [ ] Reconciliation verified
- [ ] Ops unaided
- [ ] Findings triaged before launch

## Not in this story
- Full launch
