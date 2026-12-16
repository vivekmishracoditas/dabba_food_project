# BE-007 — Price periods and versioning

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 1 |
| **Pick order** | 21 of 94 |
| **Size** | M |
| **Depends on** | BE-006 |
| **Blocks** | BE-022 |
| **Requirements** | COOK-4, MON-9, MON-13, CUST-19 |
| **Decisions** | D-9 |

## Story
As **a cook**, I want to set my price and change it for next month with notice, so that it stays my business while customers are not surprised mid-month.

## Why this exists
D-9 fixes price for a month with a week's notice. That quietly constrains COOK-4, where Aniruddha said cooks would not be controlled — so the rule must at least be implemented exactly as promised.

## Acceptance criteria
**AC1**
- **Given** a cook changes their price
- **When** the change is saved
- **Then** it takes effect from the next billing period, never the current one

**AC2**
- **Given** a price change for next month
- **When** the notice period is checked
- **Then** subscribers are notified at least one week before it applies

**AC3**
- **Given** a subscriber who declines the new price
- **When** they act before the period starts
- **Then** the subscription ends without the new price ever being charged

## Technical notes
- Price is versioned and snapshotted onto the meal order at allocation — never read live
- A price change inside the notice window must be rejected or deferred, not silently applied
- Expose to the cook app clearly; this is a constraint cooks were not told about in the call

## Done when
- [ ] Versioned price periods
- [ ] Notice-window enforcement
- [ ] Snapshot on order
- [ ] Decline-before-renewal supported

## Not in this story
- Notification delivery (BE-029)
