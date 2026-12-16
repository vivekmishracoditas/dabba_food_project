# BE-029 — Surplus box marketplace

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 5 |
| **Pick order** | 73 of 94 |
| **Size** | XL |
| **Depends on** | BE-018, BE-021, BE-019 |
| **Blocks** | BE-026, APP-008 |
| **Requirements** | MKT-1 |
| **Decisions** | D-2 |

## Story
As **a cook**, I want a cancelled box sold to someone else rather than wasted, so that I am paid for food I already made.

## Why this exists
architecture.md §7 — the precondition for D-2. Without buyers, resale never fires and every late cancellation falls to the cook then the customer.

## Acceptance criteria
**AC1**
- **Given** a post-cut-off cancellation on a confirmed order
- **When** it is processed
- **Then** the box is offered for resale with a deadline early enough to tell the cook before they cook

**AC2**
- **Given** an orphaned box
- **When** candidates are selected
- **Then** the waitlist for that area is offered first, filtered by compatible diet and by route feasibility

**AC3**
- **Given** a box sold before the deadline
- **When** the sale completes
- **Then** the original customer is not charged and the cook is paid in full by the buyer

## Technical notes
- The waitlist is the demand pool — architecture.md §7.2. Capacity gating creates a queue of exactly the right people in exactly the right areas
- Candidates must be route-feasible, not merely inside the radius (§7.3) — the rider's route is already built
- Payment may be UPI or cash for one-offs, per D-19
- Unsold at deadline hands off to the BE-026 waterfall

## Done when
- [ ] Resale offer flow
- [ ] Waitlist-first candidate selection
- [ ] Route-feasibility filter
- [ ] Sale completes and pays the cook
- [ ] Unsold path hands to BE-026

## Not in this story
- Open public listing beyond the app
