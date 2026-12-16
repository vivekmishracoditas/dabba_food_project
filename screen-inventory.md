# Dabba — Screen Inventory and Flows (DES-001)

Date: 2026-12-16 · Satisfies DES-001

Every screen in the four apps, traced to the requirements it serves. A screen
with no requirement is scope nobody asked for; a requirement with no screen is
a gap. Both are flagged.

**63 screens.** 🔒 marks a screen blocked by an open question.

---

## 1. Subscriber app — 23 screens

| # | Screen | Requirements | Story | Note |
|---|---|---|---|---|
| S1 | Splash and auth gate | — | APP-001 | |
| S2 | Phone entry and OTP | CUST-2, MON-6 | APP-001 | |
| S3 | **Home — your cook today** | CUST-1 | APP-002 | D-23. Not a browser: the cook, their menu, today's status |
| S4 | Cook browse and detail | CUST-1, COOK-1 | APP-002 | D-23. Signup-time discovery and surplus boxes; sets a *preference* |
| S5 | Subscription builder — box count | CUST-9, CUST-18 | APP-002 | |
| S6 | Dietary profile per box | CUST-8, CUST-17 | APP-003 | Safety-critical, not a preference picker |
| S7 | Address entry and delivery type | CUST-5, DEL-4 | APP-002 | Reception flag captured here |
| S8 | Plan summary and payment | CUST-2, MON-8 | APP-002 | |
| S9 | Waitlist position | CUST-15, CUST-16 | APP-008 | |
| S10 | Schedule calendar | CUST-3, CUST-4 | APP-004 | |
| S11 | Skip confirmation | CUST-3, CUST-6 | APP-004 | Pre and post cut-off variants |
| S12 | Pause date range | CUST-4 | APP-004 | |
| S13 | Redirect address picker | CUST-5 | APP-004 | Per box, per D-17 |
| S14 | Today's meal detail | COOK-1, D-24 | APP-004 | What is coming, from whom, and by 13:00 |
| S15 | Wallet and balance | CUST-7, MON-2 | APP-005 | |
| S16 | Billing history | CUST-7 | APP-005 | Must trace per meal |
| S17 | Raise a complaint | CUST-14 | APP-006 | Closes the CUST-14 gap |
| S18 | Complaint status | CUST-10, CUST-20 | APP-006 | |
| S19 | Renewal and price-change notice | CUST-19, MON-13 | APP-007 | Decline as findable as accept |
| S20 | Cancel subscription | CUST-13 | APP-007 | 🔒 **item 12** — pause billing rule |
| S21 | Surplus box offers | MKT-1 | APP-008 | |
| S22 | Notification inbox | OPS-2 | APP-007 | |
| S23 | Profile and settings | CUST-8 | APP-003 | |

**Main flow:** S1 → S2 → S3 → S5 → S6 → S7 → S8 → S10
**Gated flow:** S1 → S2 → S3 → S9 (waitlist) → S21 (one-off while waiting)

---

## 2. Cook app — 12 screens

| # | Screen | Requirements | Story | Note |
|---|---|---|---|---|
| C1 | Auth | COOK-9 | APP-009 | D-25. Designed against `literacy-charter.md` |
| C2 | **Today dashboard** | COOK-10 | APP-012 | Count first — they are about to shop |
| C3 | Weekly menu plan | COOK-1 | APP-010 | A plan; does not bill |
| C4 | Daily menu lock | COOK-10 | APP-010 | Immutable once locked |
| C5 | Ingredients and allergens | COOK-13, CUST-17 | APP-010 | Makes the allergy guarantee real |
| C6 | Capacity declaration | COOK-2, COOK-3 | APP-011 | Must read as an unbreakable ceiling |
| C7 | Mark unavailable | COOK-6 | APP-011 | Two taps, no punitive framing |
| C8 | Order list with dietary flags | CUST-17 | APP-012 | Cook is the last line of defence |
| C9 | Mark ready | DEL-6, MON-5, D-24 | APP-012 | Shows that cook's `ready_by`; one of three attribution timestamps |
| C10 | Earnings summary | COOK-5 | APP-013 | |
| C11 | Weekly statement | MON-3, D-2 | APP-013 | Absorbed cancellations shown explicitly |
| C12 | Price setting | COOK-4, MON-13 | APP-010 | 🔒 **item 21** — how D-9's constraint is presented |

**Daily flow:** C1 → C2 → C8 → C9
**Weekly flow:** C3 → C4 → C5, and C6 whenever capacity changes

---

## 3. Rider app — 12 screens

Every screen must work offline, and every screen follows `literacy-charter.md` (D-25).

| # | Screen | Requirements | Story | Note |
|---|---|---|---|---|
| R1 | Auth and route bootstrap | DEL-5 | APP-014 | Warn if route not downloaded |
| R2 | Route overview | DEL-1, DEL-2 | APP-015 | Progress and timing visible |
| R3 | Pickup stop detail | DEL-1 | APP-015 | |
| R4 | Scan box | DEL-3, DEL-6 | APP-016 | Doubles as box tracking |
| R5 | Kitchen shortfall report | OPS-2 | APP-016 | Caught at the kitchen, not the door |
| R6 | Drop stop detail | DEL-2, DEL-4, D-24 | APP-015 | Reception flag on approach; shows the stop's own deadline |
| R7 | Delivery confirmation | DEL-6 | APP-017 | Instant, local, never blocking |
| R8 | Proof capture | DEL-4 | APP-017 | Uploads on a separate channel |
| R9 | Report a failure | CUST-10, MON-5 | APP-017 | As easy as success, or riders mislabel |
| R10 | Box collection | DEL-3 | APP-018 | |
| R11 | Cash collection and float | MON-12 | APP-020 | One-off boxes only, per D-19 |
| R12 | **Sync status and pending queue** | DEL-5 | APP-019 | The fix for "did it get marked?" |

**Flow:** R1 → R2 → R3 → R4 → R6 → R7 → R8 → R10, with R12 reachable throughout

---

## 4. Ops and finance console — 16 screens

No language or literacy constraint, so **this is the only track that can be
designed and built today without waiting on anything.**

| # | Screen | Requirements | Story |
|---|---|---|---|
| O1 | Login | OPS-1 | FE-001 |
| O2 | **Daily fulfilment board** | OPS-1, OPS-2 | FE-002 |
| O3 | Exception queue | OPS-2 | FE-003 |
| O4 | Exception detail and resolve | OPS-2, OPS-4 | FE-003 |
| O5 | Cook dropout and reallocation | OPS-3 | FE-004 |
| O6 | Allocation run inspector | OPS-4 | FE-004 |
| O7 | Cook list | COOK-2 | FE-005 |
| O8 | Cook detail | COOK-7, D-2 | FE-005 |
| O9 | Cook onboarding | COOK-9, D-12 | FE-005 |
| O10 | Customer search | OPS-4 | FE-006 |
| O11 | Customer and subscription detail | CUST-9, CUST-13 | FE-006 |
| O12 | Complaint queue and detail | CUST-14, MON-4 | FE-007 |
| O13 | Waitlist by area | CUST-15, CUST-16 | FE-010 |
| O14 | **Finance — trial balance** | MON-7 | FE-008 |
| O15 | Finance — drill-down | MON-7 | FE-008 |
| O16 | Finance — payouts and cash settlement | MON-3, MON-12 | FE-009 |

---

## 5. Traceability check

**Every requirement maps to a screen**, except these, which are correctly
server-side or deferred and have no UI:

| Requirement | Why no screen |
|---|---|
| COOK-3, OPS-5 | Engine invariants, surfaced only through C6's wording |
| MON-1, MON-5, MON-9..11 | Server-side rules; their effects appear on C11, O14 and S16 |
| DEL-5 | A property of every rider screen, not a screen |
| CUST-11, MON-6 | Free trial — 🔒 **item 11**, mechanics never specified |
| CUST-12 | Referral — Phase 2 by D-10 |
| COOK-8 | Rating fairness — Phase 2 |

**No screen exists without a requirement.**

---

## 6. Screens blocked, and by what

| Blocker | Screens held |
|---|---|
| Item 11 — free trial mechanics | A signup variant of S5–S8 |
| Item 12 — pause billing rule | S20 |
| Item 21 — D-9 presentation to cooks | C12 |

**2 of 63 screens are blocked**, — S20, on the pause-billing rule, and C12,
on how D-9's constraint is shown to cooks. Both are small.

D-25 released all 24 cook and rider screens by separating language from
literacy: the charter's rules are city- and language-independent, so the
screens can be drawn now and the string file filled in later. D-23 released
the subscriber home screen before that.

One screen gains a requirement from D-23: when a named cook is overridden, S3
must say so and why. A silent swap is the thing the decision explicitly rules
out.
