# DES-005 — Subscriber app — schedule and dietary management

|  |  |
|---|---|
| **Track** | Design |
| **Wave** | 1 |
| **Pick order** | 11 of 94 |
| **Size** | M |
| **Depends on** | DES-001, DES-002 |
| **Blocks** | APP-004 |
| **Requirements** | CUST-3, CUST-4, CUST-5, CUST-6, CUST-8, CUST-17 |
| **Decisions** | D-15, D-17 |

## Story
As **a subscriber**, I want to skip a day, pause for a holiday or send today's box elsewhere, so that life happening does not mean wasting money or abandoning the subscription.

## Why this exists
Aniruddha's core worry — people will leave if the service is rigid. These three actions are the ones he named.

## Acceptance criteria
**AC1**
- **Given** a subscriber before 22:00
- **When** they skip tomorrow
- **Then** it is free and the screen says so plainly

**AC2**
- **Given** a subscriber after 22:00
- **When** they try to cancel tomorrow
- **Then** the consequence is shown before they confirm — resale will be attempted, and who pays if it fails

**AC3**
- **Given** a three-box subscription
- **When** the subscriber opens the schedule
- **Then** they can act on one box without affecting the other two

## Technical notes
- The cut-off is the most important thing on these screens; make time remaining visible, not discoverable
- Per-box actions follow D-17 — diet and address both attach to the box
- Post-cut-off consequences must be shown before the action, not after

## Done when
- [ ] Skip, pause and redirect flows designed
- [ ] Cut-off state clearly expressed
- [ ] Per-box selection designed
- [ ] Post-cut-off warning designed

## Not in this story
- Billing display (DES-006)
