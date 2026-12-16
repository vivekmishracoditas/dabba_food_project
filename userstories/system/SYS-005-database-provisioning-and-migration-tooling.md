# SYS-005 — Database provisioning and migration tooling

|  |  |
|---|---|
| **Track** | System |
| **Wave** | 0 |
| **Pick order** | 5 of 94 |
| **Size** | M |
| **Depends on** | SYS-004 |
| **Blocks** | BE-001, BE-002 |
| **Requirements** | MON-7 |
| **Decisions** | — |

## Story
As **the team**, I want managed PostgreSQL with versioned, reversible migrations, so that schema changes are auditable and the ledger's constraints are enforced by the database.

## Why this exists
The ledger's integrity depends on database-level constraints — zero-sum postings, append-only tables, integer money. Those are schema, not application code.

## Acceptance criteria
**AC1**
- **Given** a migration is written
- **When** it is applied to staging
- **Then** it runs forward cleanly and its rollback is tested

**AC2**
- **Given** the ledger tables exist
- **When** an UPDATE or DELETE is attempted on a posting
- **Then** the database refuses it

## Technical notes
- PostgreSQL — chosen for ACID, check constraints and exclusion constraints (architecture.md §11)
- Append-only enforced by revoking UPDATE/DELETE and using triggers, not convention
- Money columns are bigint minor units; add a check that no money column is floating point

## Done when
- [ ] Managed Postgres provisioned per environment
- [ ] Migration tool chosen and documented
- [ ] Forward and rollback tested
- [ ] Append-only enforcement proven by a failing-write test

## Not in this story
- Ledger schema itself (BE-002)
