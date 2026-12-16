# SYS-004 — Environments and secrets management

|  |  |
|---|---|
| **Track** | System |
| **Wave** | 0 |
| **Pick order** | 4 of 94 |
| **Size** | M |
| **Depends on** | SYS-001 |
| **Blocks** | BE-023 |
| **Requirements** | — |
| **Decisions** | — |

## Story
As **the team**, I want separate environments with secrets held outside the repository, so that payment and map credentials are never committed and staging never touches real money.

## Why this exists
Readiness item 4 — no cloud account, payment gateway account or maps key exists yet. Obtaining these is usually slower than expected, so start early.

## Acceptance criteria
**AC1**
- **Given** a developer inspects the repository
- **When** they search for credentials
- **Then** no API key, gateway secret or database password is present

**AC2**
- **Given** the staging environment
- **When** a payment is attempted
- **Then** it uses the gateway's test mode and cannot move real money

## Technical notes
- At minimum: local, staging, production
- Payment keys must be clearly separated test vs live; a live key in staging is a production incident
- Rotation procedure documented from day one

## Done when
- [ ] Environments provisioned
- [ ] Secrets stored in a managed secret store
- [ ] Test-mode isolation verified
- [ ] Rotation documented

## Not in this story
- CD pipeline (SYS-009)
