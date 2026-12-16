# SYS-003 — CI pipeline

|  |  |
|---|---|
| **Track** | System |
| **Wave** | 0 |
| **Pick order** | 3 of 94 |
| **Size** | S |
| **Depends on** | SYS-001 |
| **Blocks** | — |
| **Requirements** | — |
| **Decisions** | — |

## Story
As **the team**, I want every push checked automatically for lint, types and tests, so that broken code never reaches a branch anyone else builds on.

## Why this exists
Correctness is the whole risk on this project. The ledger and allocation invariants must be guarded by something that never forgets to run.

## Acceptance criteria
**AC1**
- **Given** a pull request with failing tests
- **When** CI runs
- **Then** the PR is blocked from merging and the failure is visible

**AC2**
- **Given** a pull request touching ledger code
- **When** CI runs
- **Then** ledger invariant tests from QA-002 run and must pass

## Technical notes
- Fail the build on type errors, not just test failures
- Cache dependencies so feedback stays under a few minutes
- Coverage floor per the project testing posture; do not weaken it to make a build pass

## Done when
- [ ] Lint, typecheck and test run on every PR
- [ ] Merge blocked on failure
- [ ] Build time acceptable to the team

## Not in this story
- Deployment (SYS-009)
