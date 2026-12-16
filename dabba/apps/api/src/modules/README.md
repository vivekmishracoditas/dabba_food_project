# Backend modules

One folder per module in `architecture.md` §1.2. The folder structure is the
architecture — if a module needs to reach into another, that is a design
question, not an import.

| Module | Owns | First story |
|---|---|---|
| `identity` | Customers, cooks, riders, ops users, auth | BE-003 |
| `catalog` | Weekly plans, daily menus, ingredients, allergens | BE-011 |
| `subscription` | Subscriptions, boxes, dietary profiles, exceptions, prices, waitlist | BE-006 |
| `capacity` | Capacity declarations, unavailability, ceiling, headroom | BE-010 |
| `fulfilment` | Allocation engine, meal orders, reallocation, exceptions | BE-012 |
| `delivery` | Routes, stops, handoff events, boxes, offline sync | BE-019 |
| `marketplace` | Surplus box offers | BE-029 |
| `ledger` | Accounts, journal, postings, payouts, reconciliation | BE-002 |
| `payments` | UPI adapter, mandates, cash settlement | BE-023 |
| `notifications` | Push, SMS, WhatsApp | BE-032 |
| `ops` | Exception queue, overrides, dashboards | BE-017 |

## The one hard rule

**`ledger` imports no other domain module.** Everything posts into it through a
narrow interface. Money code stays isolated and testable.

Enforced by `tools/check-boundaries.mjs`, which runs in CI. It is not a
convention anyone has to remember.

## The money rule

No floating-point arithmetic anywhere in `ledger`. Money is integer minor
units (paise). The same checker rejects float literals, `parseFloat` and
`toFixed` in ledger source — see `architecture.md` §4.2 and story BE-001.
