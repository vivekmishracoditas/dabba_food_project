# SYS-007 — Alerting for the 22:00–13:00 critical window

|  |  |
|---|---|
| **Track** | System |
| **Wave** | 6 |
| **Pick order** | 80 of 94 |
| **Size** | S |
| **Depends on** | SYS-006 |
| **Blocks** | — |
| **Requirements** | OPS-2 |
| **Decisions** | — |

## Story
As **Rahul's ops team**, I want to be paged only for things that break lunch, so that three people can run the service without watching dashboards all day.

## Why this exists
architecture.md §10.2 — the system has a sharp daily critical window. Outside it downtime is nearly free; inside it, cooks cannot cook and riders cannot deliver.

## Acceptance criteria
**AC1**
- **Given** the allocation run fails or does not complete by 22:30
- **When** the alert fires
- **Then** on-call is notified immediately, because cooks shop in the morning

**AC2**
- **Given** a non-critical error occurs at 16:00
- **When** it is recorded
- **Then** no page is sent; it appears in the morning summary

## Technical notes
- Alert on business outcomes, not CPU: allocation incomplete, unplaceable boxes above threshold, deliveries not marked by the promised time, rider cash outstanding overnight
- Weight on-call entirely to the critical window; do not pay for alertness the business does not need

## Done when
- [ ] Critical-window alerts defined and tested
- [ ] Escalation path documented
- [ ] Alert fatigue reviewed after first week

## Not in this story
- Incident runbooks
