# BE-021 — Capacity headroom, signup gating and waitlist

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 3 |
| **Pick order** | 41 of 94 |
| **Size** | L |
| **Depends on** | BE-010, BE-006 |
| **Blocks** | APP-002, APP-008, FE-010 |
| **Requirements** | CUST-15, CUST-16 |
| **Decisions** | D-1, D-21 |

## Story
As **the platform**, I want to refuse subscriptions we cannot actually serve, so that the guaranteed-lunch promise is never oversold.

## Why this exists
architecture.md §8 — D-1 targets 2,000 subscribers but launches on 15 cooks. Growth must be throttled by cook onboarding or the guarantee breaks in the first busy week.

## Acceptance criteria
**AC1**
- **Given** an applicant in an area with sufficient headroom on every working day of the first period
- **When** they sign up
- **Then** the subscription is accepted

**AC2**
- **Given** an applicant in an area at capacity
- **When** they sign up
- **Then** they join the waitlist with a position instead of receiving a subscription that cannot be served

**AC3**
- **Given** a new cook onboards in that area
- **When** capacity increases
- **Then** waitlisted applicants are released automatically in order

## Technical notes
- Headroom is computed per serviceable area, never globally — spare capacity across town is useless to this applicant
- Check every working day of the first billing period, not just today
- Ops override allowed but recorded; an override deliberately risks the guarantee and must be visible later

## Done when
- [ ] Headroom calculation per area
- [ ] Signup gating enforced
- [ ] Waitlist with ordering
- [ ] Automatic release on capacity increase
- [ ] Overrides recorded

## Not in this story
- Waitlist UI (APP-008)
