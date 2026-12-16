# APP-008 — Subscriber app — waitlist and one-off surplus box

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 6 |
| **Pick order** | 89 of 94 |
| **Size** | L |
| **Depends on** | APP-001, BE-021, BE-029 |
| **Blocks** | — |
| **Requirements** | CUST-16, MKT-1 |
| **Decisions** | D-2, D-19 |

## Story
As **someone on the waitlist**, I want to buy a single box today while I wait, so that I get to try the food and the cook is not left with waste.

## Why this exists
architecture.md §7.2 — the waitlist is the demand pool that makes the surplus marketplace viable at launch rather than empty.

## Acceptance criteria
**AC1**
- **Given** a waitlisted user
- **When** they open the app
- **Then** they see their position and any boxes available today near them

**AC2**
- **Given** an orphaned box compatible with their diet and route
- **When** it is offered
- **Then** they can buy it by UPI or choose cash

**AC3**
- **Given** a one-off box bought
- **When** it is delivered
- **Then** it joins the existing route and the cook is paid in full

## Technical notes
- This is the conversion funnel as well as the liquidity source — treat it as both
- Only show boxes that are genuinely route-feasible (architecture.md §7.3), or we promise deliveries we cannot make
- Cash permitted for one-offs per D-19

## Done when
- [ ] Waitlist position view
- [ ] Available surplus boxes
- [ ] Purchase by UPI or cash
- [ ] Delivery confirmation

## Not in this story
- Open public marketplace beyond the app
