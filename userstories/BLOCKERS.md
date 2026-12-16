# Blockers — open questions mapped to the stories they hold up

The 25 items from `../readiness.md`, against the stories that cannot be
finished until each is answered. Ordered by how much they hold up.

A story can usually be *started* while its blocker is open — what it cannot be
is finished, because the blocker decides something structural.

---

## Answer these first — they hold up whole waves

| # | Question | Blocks | Earliest wave held |
|---|---|---|---|
| 10 | **Does the customer choose their cook, or does the system assign one?** | DES-004, APP-002, BE-014 | 1 |
| 6 | App language | DES-003, DES-007, DES-008, APP-009, APP-014 | 0 |
| 7 | Cook and rider literacy model | DES-003, DES-007, DES-008, APP-009, APP-011 | 0 |
| 3 | **Pilot data** | QA-004, and the tuning of D-21 in BE-010, and pricing §4.6 Layer 3 in BE-026 | 2 |

Item 10 is the single highest-value answer: it decides what the subscriber
app's home screen *is*, and whether continuity in BE-014 is a soft weight or a
hard constraint. One conversation settles it.

Item 3 is the highest-value *ask*: the pilot already measured cook dropout
frequency, late-cancellation rate and resale potential. Those three numbers
calibrate the capacity ceiling and price the cook reimbursement. We are
currently guessing at all three.

---

## Hold up specific stories

| # | Question | Blocks |
|---|---|---|
| 22 | Delivery window clock time | BE-019, BE-027 — **without it "late" is undefined and fault attribution cannot run at all** |
| 4 | Accounts and access — cloud, payment gateway, maps | SYS-004, BE-023 |
| 8 | Devices and Android floor | SYS-010, QA-008 |
| 9 | Brand assets | DES-002 |
| 11 | Free trial mechanics | APP-001, APP-002, BE-003 |
| 12 | Pause billing rule — rollover, expiry or extension | BE-028, APP-005 |
| 13 | Box deposit policy | BE-031, APP-018 |
| 14 | Complaint intake channel | APP-006, FE-007 |
| 15 | Cook onboarding — self-serve or ops-led | FE-005, APP-009 |
| 16 | Menu photography | APP-010, DES-004 |
| 17 | Notification channels | BE-032, DES-010 |
| 5 | Timeline and budget | Decides what is cut, not what is built |

Item 22 is listed here but behaves like a wave blocker. It was treated as
cosmetic during discovery; designing against it showed it is load-bearing.

---

## Awaiting sign-off, not discovery

These are decided in design and need Aniruddha's agreement, not research.

| # | Item | Blocks |
|---|---|---|
| 18 | §4.6 Layers 3 and 4 — reimburse cooks, curb chronic cancellers | BE-026 (Layers 1 and 2 proceed regardless) |
| 19 | Post-READY cancellations always charge the customer | BE-018, BE-026 |
| 20 | Per-box delivery address follows per-box diet | BE-004, BE-006 |
| 21 | How the cook app presents D-9 constraining COOK-4 | DES-007, APP-010 |

---

## Legal

| # | Item | Blocks |
|---|---|---|
| 23 | Rider fault deduction — lawful under the engagement model? | BE-027's rider-funded path |
| 24 | FSSAI, food-safety liability, GST | FE-005 licence handling, BE-022 GST posting |
| 25 | The guarantee's remedy in the terms of service | BE-027, DES-010 — the poster promises more than one complimentary box |

---

## What is not blocked

Worth saying plainly, because it means work can start today:

- **Items 6 and 7 are RESOLVED** (D-25, 2026-12-16): language and literacy
  were one blocker holding 22 screens hostage to a question only one of them
  asked. `literacy-charter.md` is binding and city-independent, so DES-002,
  DES-003 and APP-009..APP-020 are released.
- **Item 22 is RESOLVED** (D-24): 13:00 promise, three derived deadlines,
  three-way fault split. BE-019 and BE-020 are **built and tested**.
- **Item 10 is RESOLVED** (D-23, 2026-12-16): assignment is the contract,
  choice is a weighted preference. DES-004, APP-002 and BE-014 are released,
  and the subscriber home screen can be drawn.
- The **ops console** design track (DES-009, FE-001..FE-004) has no language or
  literacy constraint.
- The **ledger** (BE-001, BE-002) — **built and tested.**
- The **allocation engine** (BE-012, BE-013) — **built and tested**, including
  D-23 preferences; only its weight *tuning* waits on pilot data.
- **QA-001** test strategy — **written.**
