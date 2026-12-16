# BE-032 — Notifications service

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 4 |
| **Pick order** | 53 of 94 |
| **Size** | L |
| **Depends on** | BE-018 |
| **Blocks** | BE-016, APP-007 |
| **Requirements** | OPS-2, CUST-19, CUST-10 |
| **Decisions** | D-7, D-9 |

## Story
As **a subscriber**, I want to be told early when something affects my lunch, so that I can make other plans instead of waiting for food that is not coming.

## Why this exists
Telling the customer before lunchtime rather than after is the difference between a problem and a betrayal.

## Acceptance criteria
**AC1**
- **Given** a reallocation or failure affecting a box
- **When** it is confirmed
- **Then** the subscriber is notified well before the delivery window, not after it

**AC2**
- **Given** a price change for next month
- **When** it is scheduled
- **Then** notice is sent at least one week ahead per D-9

**AC3**
- **Given** a notification send fails
- **When** the failure occurs
- **Then** it is retried and logged, and a persistent failure raises an ops exception

## Technical notes
- Channel undecided (readiness item 17) — WhatsApp Business templates need approval lead time if chosen
- Abstract behind a channel port so push, SMS and WhatsApp can coexist
- Resale offers are time-critical and need the fastest available channel

## Done when
- [ ] Notification service with channel abstraction
- [ ] Templates for each event type
- [ ] Retry and failure escalation
- [ ] Delivery logged

## Not in this story
- Marketing messaging
