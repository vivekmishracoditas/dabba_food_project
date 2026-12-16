# APP-002 — Subscriber app — discovery and subscribe

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 4 |
| **Pick order** | 58 of 94 |
| **Size** | XL |
| **Depends on** | APP-001, DES-004, BE-021, BE-023 |
| **Blocks** | — |
| **Requirements** | CUST-1, CUST-2, CUST-15, CUST-18 |
| **Decisions** | D-1, D-17 |

## Story
As **an office worker**, I want to find food near me and subscribe in a few minutes, so that I get ghar ka khana without thinking about it daily.

## Why this exists
Aniruddha's core pitch. This is also where readiness item 10 — choice or assignment — decides what the home screen even is.

## Acceptance criteria
**AC1**
- **Given** a user in a served area
- **When** they complete subscription
- **Then** boxes are created with profiles and the advance is paid by UPI

**AC2**
- **Given** a user in an area at capacity
- **When** they attempt to subscribe
- **Then** they are offered the waitlist rather than a subscription that cannot be served

**AC3**
- **Given** a subscription for three flatmates
- **When** it is created
- **Then** three boxes exist, each configurable independently

## Technical notes
- BLOCKED on readiness item 10 — whether this screen is a cook browser or a signup flow
- Capacity gating from BE-021 must be checked before payment is taken, never after
- Box quantity per CUST-18 and D-17

## Done when
- [ ] Discovery screen
- [ ] Subscription creation with n boxes
- [ ] UPI payment
- [ ] Waitlist path when gated

## Not in this story
- Free trial variant
- Referral (Phase 2)
