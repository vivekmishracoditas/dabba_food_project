# APP-004 — Subscriber app — skip, pause and redirect

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 4 |
| **Pick order** | 60 of 94 |
| **Size** | L |
| **Depends on** | APP-001, BE-009, DES-005 |
| **Blocks** | — |
| **Requirements** | CUST-3, CUST-4, CUST-5, CUST-6 |
| **Decisions** | D-15, D-17 |

## Story
As **a subscriber**, I want to skip a day, pause for a holiday or send today's box elsewhere, so that life happening does not waste my money.

## Why this exists
Aniruddha's three named actions, and his stated fear: be too rigid and people leave.

## Acceptance criteria
**AC1**
- **Given** a subscriber before 22:00
- **When** they skip tomorrow
- **Then** it is free, confirmed instantly, and the screen said so before they acted

**AC2**
- **Given** a subscriber after 22:00
- **When** they attempt to cancel tomorrow
- **Then** the consequence is shown before confirmation — resale attempted, then who pays

**AC3**
- **Given** a three-box subscription
- **When** one box is skipped
- **Then** the other two are unaffected

## Technical notes
- Time remaining before cut-off must be visible, not discoverable
- Post-cut-off consequences shown before the action, never after — this is where trust is won or lost
- Per-box actions per D-17

## Done when
- [ ] Skip, pause and redirect flows
- [ ] Cut-off state prominent
- [ ] Per-box selection
- [ ] Pre-confirmation consequence warning

## Not in this story
- Charging logic (BE-026)
