# DES-004 — Subscriber app — onboarding and subscribe flow

|  |  |
|---|---|
| **Track** | Design |
| **Wave** | 1 |
| **Pick order** | 10 of 94 |
| **Size** | L |
| **Depends on** | DES-001, DES-002 |
| **Blocks** | APP-002 |
| **Requirements** | CUST-1, CUST-2, CUST-11, CUST-15, CUST-16, CUST-17, CUST-18 |
| **Decisions** | D-1, D-6 |

## Story
As **an office worker**, I want to find food near me and start a subscription in a few minutes, so that signing up is not the reason someone gives up.

## Why this exists
This is where the unresolved choice-or-assignment question (readiness item 10) lands hardest — whether the home screen is a cook browser or a signup flow.

## Acceptance criteria
**AC1**
- **Given** a new user in a served area
- **When** they complete signup
- **Then** they have a subscription with the right number of boxes, each with a dietary profile, and have paid the advance

**AC2**
- **Given** a new user in an area at capacity
- **When** they attempt signup
- **Then** they are offered the waitlist with an honest position rather than a subscription that cannot be served

**AC3**
- **Given** a user declaring a peanut allergy
- **When** they proceed
- **Then** the allergy is captured as a hard requirement and the consequence is explained, not buried

## Technical notes
- Blocked on readiness item 10 — resolve choice-or-assignment before drawing the home screen
- Free trial mechanics are undecided (readiness item 11); design the flow so a trial variant can slot in
- Dietary capture is safety-critical, not a preference picker — treat it with matching weight

## Done when
- [ ] Flow designed end to end
- [ ] Waitlist path designed
- [ ] Per-box dietary capture designed
- [ ] Reviewed against CUST-15 gating rules

## Not in this story
- Free trial screens until mechanics are decided
- Referral (Phase 2)
