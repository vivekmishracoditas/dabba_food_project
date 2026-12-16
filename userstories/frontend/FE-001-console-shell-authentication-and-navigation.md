# FE-001 — Console shell, authentication and navigation

|  |  |
|---|---|
| **Track** | Frontend |
| **Wave** | 3 |
| **Pick order** | 42 of 94 |
| **Size** | M |
| **Depends on** | DES-009, BE-003 |
| **Blocks** | FE-002, FE-003 |
| **Requirements** | OPS-1, APP-4 |
| **Decisions** | — |

## Story
As **Rahul's team**, I want a single console I sign into to run the day, so that three people can operate the whole service from one place.

## Why this exists
OPS-1 — today operations run on WhatsApp groups. This is the container that replaces them.

## Acceptance criteria
**AC1**
- **Given** an ops user
- **When** they sign in
- **Then** they reach a console scoped to their role, with ops and finance areas separated

**AC2**
- **Given** a finance-only user
- **When** they navigate
- **Then** they can reach reconciliation but not customer PII beyond what finance requires

## Technical notes
- Desktop-first and dense; this is a tool used all day, not a marketing site
- No language or literacy constraint here, so this track is not blocked by readiness items 6 and 7
- Role separation between ops and finance matters for PII scoping

## Done when
- [ ] Shell and navigation built
- [ ] Auth integrated
- [ ] Role-based areas enforced
- [ ] Responsive enough for a laptop

## Not in this story
- Any individual screen's content
