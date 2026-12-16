# QA-001 — Test strategy and environments

|  |  |
|---|---|
| **Track** | QA |
| **Wave** | 0 |
| **Pick order** | 9 of 94 |
| **Size** | M |
| **Depends on** | SYS-003 |
| **Blocks** | QA-002, QA-003 |
| **Requirements** | — |
| **Decisions** | — |

## Story
As **the team**, I want an agreed definition of what we test and where, so that quality is designed in rather than argued about later.

## Why this exists
The project's testing posture requires coverage floors and CI execution before merge. Agreeing it once prevents the floor being lowered to make a build pass.

## Acceptance criteria
**AC1**
- **Given** a new module
- **When** tests are written
- **Then** the expected test types and coverage floor for that module are already defined

**AC2**
- **Given** a failing coverage floor
- **When** a merge is attempted
- **Then** the merge is blocked and the floor is not weakened to permit it

## Technical notes
- Ledger and allocation need property-based tests, not just examples — their invariants are universal claims
- Define which environments run which suites; the nightly batch needs a time-travel capable environment
- Coverage floors per the project testing posture; they may not be weakened to make a step pass

## Done when
- [ ] Strategy documented
- [ ] Test types per module agreed
- [ ] Coverage floors configured in CI
- [ ] Environments defined

## Not in this story
- Writing the tests themselves
