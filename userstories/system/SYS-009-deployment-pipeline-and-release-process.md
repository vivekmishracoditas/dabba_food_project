# SYS-009 — Deployment pipeline and release process

|  |  |
|---|---|
| **Track** | System |
| **Wave** | 3 |
| **Pick order** | 39 of 94 |
| **Size** | M |
| **Depends on** | SYS-003, SYS-004 |
| **Blocks** | — |
| **Requirements** | — |
| **Decisions** | — |

## Story
As **the team**, I want a repeatable deploy with a documented rollback, so that releases do not risk the lunch window.

## Why this exists
Deploys must never land inside 22:00–13:00 without a deliberate decision.

## Acceptance criteria
**AC1**
- **Given** a merge to the main branch
- **When** the pipeline runs
- **Then** it deploys to staging automatically and waits for approval before production

**AC2**
- **Given** a bad release reaches production
- **When** rollback is triggered
- **Then** the previous version is restored and the steps are documented

## Technical notes
- Migrations must be backward compatible so rollback does not strand the schema
- Add a deploy window guard: production deploys inside the critical window require explicit override

## Done when
- [ ] Staging auto-deploys
- [ ] Production gated on approval
- [ ] Rollback tested
- [ ] Deploy window guard in place

## Not in this story
- Mobile distribution (SYS-010)
