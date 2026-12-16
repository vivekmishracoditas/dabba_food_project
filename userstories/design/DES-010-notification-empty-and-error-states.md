# DES-010 — Notification, empty and error states

|  |  |
|---|---|
| **Track** | Design |
| **Wave** | 2 |
| **Pick order** | 28 of 94 |
| **Size** | M |
| **Depends on** | DES-002 |
| **Blocks** | — |
| **Requirements** | OPS-2, CUST-19, CUST-10 |
| **Decisions** | D-7 |

## Story
As **every user**, I want to be told what happened and what to do next, so that failure is survivable rather than confusing.

## Why this exists
The guarantee will occasionally break. How that is communicated decides whether the customer stays.

## Acceptance criteria
**AC1**
- **Given** a delivery will be late or will not arrive
- **When** the subscriber is notified
- **Then** they are told early, told what they get (D-7), and not left to discover it at lunchtime

**AC2**
- **Given** a cook has no orders tomorrow
- **When** they open the app
- **Then** the empty state explains why rather than showing a blank screen

## Technical notes
- Notification channel is undecided (readiness item 17); WhatsApp Business templates need approval lead time if chosen
- Tell the customer before lunchtime, not after — this is the difference between a problem and a betrayal
- Every empty state must explain the cause, especially for cooks whose income depends on understanding it

## Done when
- [ ] Notification copy and channels designed per event
- [ ] Empty states designed for every list
- [ ] Error states designed
- [ ] Early-warning failure notification designed

## Not in this story
- Marketing and promotional messaging
