# BE-023 — UPI collection, mandates and webhooks

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 4 |
| **Pick order** | 51 of 94 |
| **Size** | XL |
| **Depends on** | BE-002, SYS-004 |
| **Blocks** | BE-028, APP-002 |
| **Requirements** | MON-2, MON-8 |
| **Decisions** | D-8, D-19 |

## Story
As **a subscriber**, I want to pay my monthly advance by UPI, so that paying is one tap and recurs without me thinking about it.

## Why this exists
D-19 — UPI for the monthly advance, cash only for one-off boxes. Provider specifics are unverified; architecture.md §9.1 records that gap.

## Acceptance criteria
**AC1**
- **Given** a subscriber starting a subscription
- **When** they pay
- **Then** the advance is collected and posted as a liability, never as revenue

**AC2**
- **Given** a recurring mandate
- **When** the next period falls due
- **Then** collection happens without the subscriber re-authorising

**AC3**
- **Given** a gateway webhook
- **When** it is delivered twice
- **Then** the ledger entry is created once, keyed on the provider transaction id

## Technical notes
- Payment state changes enter the ledger ONLY via webhook, never from a client callback — a client saying 'payment succeeded' is a claim, not a fact
- Isolate behind a PaymentGateway port so the provider can be swapped without touching ledger code
- Provider choice, mandate limits and settlement timing are unverified (architecture.md §9.1) — confirm against current provider documentation before committing
- Staging must use test mode only (SYS-004)

## Done when
- [ ] Collection working
- [ ] Recurring mandate working
- [ ] Webhook ingestion idempotent
- [ ] Advance posted as liability
- [ ] Provider specifics verified against live documentation

## Not in this story
- Cash handling (BE-024)
- Refunds (BE-028)
