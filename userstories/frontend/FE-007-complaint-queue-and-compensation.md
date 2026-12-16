# FE-007 — Complaint queue and compensation

|  |  |
|---|---|
| **Track** | Frontend |
| **Wave** | 6 |
| **Pick order** | 85 of 94 |
| **Size** | L |
| **Depends on** | FE-001, BE-027 |
| **Blocks** | — |
| **Requirements** | CUST-10, CUST-14, MON-4 |
| **Decisions** | D-7, D-18 |

## Story
As **Rahul's team**, I want complaints in a queue with the fault evidence attached, so that compensation is fair and fast and nobody argues.

## Why this exists
CUST-14 was a gap — compensation was discussed with no intake channel. This is where the complaint meets the timestamps.

## Acceptance criteria
**AC1**
- **Given** a complaint about a late delivery
- **When** ops opens it
- **Then** the three handoff timestamps and the system's fault attribution are shown alongside

**AC2**
- **Given** ops agrees with the attribution
- **When** they approve
- **Then** the complimentary-box credit is issued and funded per D-18

**AC3**
- **Given** ops disagrees
- **When** they override the attribution
- **Then** the override and its reason are recorded

## Technical notes
- The evidence is the point — this screen is why Mitul's argument stops happening
- Attribution can be overridden but never silently; the record matters for cook and rider trust
- Complaint intake channel is undecided (readiness item 14); build the queue to accept from multiple sources

## Done when
- [ ] Complaint queue
- [ ] Evidence and attribution shown
- [ ] Credit issuance
- [ ] Override with reason

## Not in this story
- Customer-facing complaint UI (APP-006)
