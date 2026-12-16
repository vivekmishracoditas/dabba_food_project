# FE-006 — Customer and subscription management

|  |  |
|---|---|
| **Track** | Frontend |
| **Wave** | 4 |
| **Pick order** | 56 of 94 |
| **Size** | L |
| **Depends on** | FE-001, BE-006 |
| **Blocks** | — |
| **Requirements** | CUST-13, CUST-9, OPS-4 |
| **Decisions** | D-17 |

## Story
As **Rahul's team**, I want to see and adjust a customer's subscription when they call, so that we can help someone without a developer.

## Why this exists
Support calls will happen. Without this screen every one becomes an engineering request.

## Acceptance criteria
**AC1**
- **Given** a customer calls
- **When** ops searches for them
- **Then** their subscription, boxes, dietary profiles, addresses and schedule are visible

**AC2**
- **Given** a customer wants a change they cannot make themselves
- **When** ops acts
- **Then** the change is applied and audited

**AC3**
- **Given** a three-box subscription
- **When** ops views it
- **Then** each box's own diet and address are shown separately per D-17

## Technical notes
- Respect PII scoping — ops sees what support requires, no more
- Every ops-initiated change is audited; customers dispute these later
- Cancellation from here must settle balances properly via BE-028

## Done when
- [ ] Customer search
- [ ] Subscription and per-box detail
- [ ] Ops-initiated changes audited
- [ ] Cancellation path

## Not in this story
- Billing adjustments outside the ledger
