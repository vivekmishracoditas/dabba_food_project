# SYS-008 — Backup, restore and data retention

|  |  |
|---|---|
| **Track** | System |
| **Wave** | 6 |
| **Pick order** | 81 of 94 |
| **Size** | S |
| **Depends on** | SYS-005 |
| **Blocks** | — |
| **Requirements** | MON-7 |
| **Decisions** | D-14 |

## Story
As **Shatakshi**, I want the ledger and handoff history to be recoverable and retained for the statutory period, so that the books survive a failure and satisfy an audit.

## Why this exists
architecture.md §10.3 — the ledger is immutable and retained indefinitely; handoff events are retained for the tax period.

## Acceptance criteria
**AC1**
- **Given** a backup exists
- **When** a restore is performed into a scratch environment
- **Then** the ledger reconciles to zero after restore, proving nothing was lost

**AC2**
- **Given** location trace data older than the retention period
- **When** the retention job runs
- **Then** it is removed while ledger and handoff records are preserved

## Technical notes
- A backup that has never been restored is not a backup — test the restore
- Retention differs by data class: ledger indefinite, handoff statutory, location minimised

## Done when
- [ ] Automated backups running
- [ ] Restore rehearsed and timed
- [ ] Retention policy implemented per data class

## Not in this story
- Disaster recovery for a full region loss
