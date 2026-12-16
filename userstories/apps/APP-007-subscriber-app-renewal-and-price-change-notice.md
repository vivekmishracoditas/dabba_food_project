# APP-007 — Subscriber app — renewal and price-change notice

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 5 |
| **Pick order** | 75 of 94 |
| **Size** | M |
| **Depends on** | APP-001, BE-007, BE-032 |
| **Blocks** | — |
| **Requirements** | CUST-19, MON-13 |
| **Decisions** | D-9 |

## Story
As **a subscriber**, I want a week's warning before my price changes, so that I am never surprised by a charge.

## Why this exists
D-9 promises a week's notice with the right to decline. The decline path must be as findable as the accept path.

## Acceptance criteria
**AC1**
- **Given** a price change for next month
- **When** it is announced
- **Then** the subscriber is notified at least a week before it applies

**AC2**
- **Given** a subscriber who does not want the new price
- **When** they decline
- **Then** the subscription ends cleanly without the new price being charged

**AC3**
- **Given** the renewal date
- **When** it arrives
- **Then** the subscriber already knew the price and the amount matches what they were told

## Technical notes
- Decline must not be hidden; a hidden decline is a complaint later
- Show old and new price side by side
- Depends on BE-032 for delivery of the notice

## Done when
- [ ] Price-change notice
- [ ] Accept and decline paths
- [ ] Renewal summary
- [ ] Notice timing verified

## Not in this story
- Negotiating price with the cook
