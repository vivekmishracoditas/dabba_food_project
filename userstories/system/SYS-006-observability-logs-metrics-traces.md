# SYS-006 — Observability — logs, metrics, traces

|  |  |
|---|---|
| **Track** | System |
| **Wave** | 3 |
| **Pick order** | 38 of 94 |
| **Size** | M |
| **Depends on** | BE-018 |
| **Blocks** | SYS-007 |
| **Requirements** | OPS-2 |
| **Decisions** | — |

## Story
As **Rahul's ops team**, I want the system to report its own health and daily progress, so that problems are found before a customer calls.

## Why this exists
OPS-2 — today everything runs on WhatsApp groups and the team learns about failures from customers.

## Acceptance criteria
**AC1**
- **Given** the nightly allocation run completes
- **When** ops opens the dashboard
- **Then** they see boxes planned, unplaceable boxes, and capacity utilisation per area

**AC2**
- **Given** an error occurs in any money path
- **When** it is logged
- **Then** the log carries the journal entry id and the meal order id, never raw PII

## Technical notes
- Structured logging with correlation ids across the request and the nightly batch
- Business metrics matter more than system metrics here: boxes planned, unplaceable count, late deliveries, absorbed cancellations, rider cash outstanding
- Never log customer phone numbers or addresses

## Done when
- [ ] Structured logs shipping
- [ ] Business metric dashboard live
- [ ] PII exclusion verified

## Not in this story
- Alerting rules (SYS-007)
