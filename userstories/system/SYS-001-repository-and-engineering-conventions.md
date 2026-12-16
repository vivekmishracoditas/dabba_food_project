# SYS-001 — Repository and engineering conventions

|  |  |
|---|---|
| **Track** | System |
| **Wave** | 0 |
| **Pick order** | 1 of 94 |
| **Size** | S |
| **Depends on** | — |
| **Blocks** | SYS-002, SYS-003 |
| **Requirements** | — |
| **Decisions** | — |

## Story
As **a developer joining the project**, I want a repository with agreed structure, branching and code conventions, so that everyone writes code the same way from the first commit.

## Why this exists
Nothing exists yet — no repo, no conventions. This is the first thing any other story needs.

## Acceptance criteria
**AC1**
- **Given** a new developer with repo access
- **When** they clone and read the README
- **Then** they can run the project and know where each module from architecture.md §1.2 lives

**AC2**
- **Given** a change is ready
- **When** a branch is pushed
- **Then** naming, commit format and PR template are enforced by configuration, not by memory

## Technical notes
- Module folders mirror architecture.md §1.2 exactly — identity, catalog, subscription, capacity, fulfilment, delivery, marketplace, ledger, payments, notifications, ops
- Enforce the dependency rule in lint: `ledger` must import no other domain module
- Money must never be a float — add a lint rule banning float types in ledger code

## Done when
- [ ] Repository created with module skeleton
- [ ] README explains layout and local setup
- [ ] Lint and format config committed and enforced
- [ ] Dependency rule for `ledger` enforced automatically

## Not in this story
- CI pipeline (SYS-003)
- Any business logic
