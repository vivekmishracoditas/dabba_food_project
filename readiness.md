# Dabba — Readiness Check

Date: 2026-12-16
Question: is everything ready to start code and screen design?

**Short answer: backend Phase 0 is ready once the stack is confirmed. Screen
design is not, and the blocker is not styling — two structural questions are
still open.**

---

## 1. Ready to build now

| Area | State |
|---|---|
| Domain model | Specified — `architecture.md` §2 |
| Fulfilment engine | Specified — §3, including failure modes and the ceiling rationale |
| Ledger | Specified — §4, all flows, invariants and reconciliation |
| Offline rider sync | Specified — §5 |
| Handoff and fault attribution | Specified — §6, pending a clock time |
| Surplus marketplace | Specified — §7 |
| Capacity gating | Specified — §8 |

61 requirements carry ids, 21 decisions are recorded, and the architecture
traces to both. Phase 0 — domain model, engine, ledger, headless — could start
the day the stack is confirmed.

---

## 2. Blocks writing code

| # | Item | Why it blocks |
|---|---|---|
| 1 | ~~Tech stack confirmation~~ | **RESOLVED 2026-12-16 (D-22)** — TypeScript end to end |
| 2 | Who maintains it after handover | No longer blocks the stack, which was confirmed without it. Now a handover and training question |
| 3 | **Pilot data** | Phase 0 is meant to be validated against real history. Without it we prove the code self-consistent and nothing more. It also sets the D-21 ceiling and prices §4.6 Layer 3 |
| 4 | **Accounts and access** | No repository, cloud account, payment-gateway account or maps key exists yet. Practical, and usually slower to obtain than expected |
| 5 | **Timeline and budget** | Decides what gets cut. Never given — Aniruddha dropped off mid-question |

---

## 3. Blocks screen design

These are not polish items. Each one changes layout and structure, so
designing before they are answered means designing twice.

| # | Item | Why it is structural |
|---|---|---|
| 6 | **App language** | Devanagari runs longer than Latin text. You cannot design in English and translate afterwards without reflowing every screen |
| 7 | **Cook and rider literacy model** | Rahul described aunties and retired people. If the cook app must be icon-led, voice-prompted and nearly text-free, that is a different app, not a theme |
| 8 | **Devices and Android floor** | Cheap Android handsets mean small screens and weak GPUs. Sets the design budget |
| 9 | **Brand assets** | Never discussed. A poster already exists — the call mentions the guarantee is printed on it — so something exists to work from |
| 10 | **Does the customer choose their cook, or does the system assign one?** | See §4. The single biggest open question for the subscriber app |

---

## 4. Choice or assignment — RESOLVED 2026-12-16, see D-23

**Assignment is the contract; choice is a weighted preference.** The platform
assigns every box nightly. A customer may name a preferred cook, which the
engine honours wherever capacity, diet and radius allow, and overrides rather
than let the guarantee fail.

The deciding reading: CUST-1 says the customer **finds** a cook near them, not
that they bind themselves to one. Finding is discovery. A hard choice and
"guaranteed lunch every working day" cannot both hold while COOK-6 is true —
the first morning a chosen cook falls ill, either the choice was never real or
the guarantee breaks.

Implemented: `preferredCookId` carries an arc cost of −800 against continuity's
−500, both dominating distance. Covered by five tests in
`dabba/apps/api/src/modules/fulfilment/allocation.test.ts`, including the one
that matters — when the named cook is unavailable, the customer is still fed,
and the override is flagged so it can be explained rather than hidden.

**Unblocked:** DES-004, APP-002, BE-014, and screens S3 and S4.
**Still open:** whether to offer a later "named cook, no delivery guarantee"
tier. Not at launch.

---

## 5. Product decisions still open that become screens

| # | Item | Requirement | Screen impact |
|---|---|---|---|
| 11 | **Free trial mechanics** — duration, box count, identity dedupe | CUST-11, MON-6 | A whole signup variant, plus abuse checks. Never decided; missed in the original blocker list |
| 12 | **Pause billing rule** — does unused balance roll over, expire, or extend the period | CUST-4, CUST-13 | Wallet display, cancellation flow, refund screen |
| 13 | **Box deposit** | DEL-3 | A charge at signup, a refund at cancellation, a balance to display |
| 14 | **Complaint intake channel** — in-app, phone, or WhatsApp | CUST-14 | Compensation (D-7) has no trigger without it. Ops queue design depends on it |
| 15 | **Cook onboarding — self-serve or ops-led** | COOK-9 | At 15 cooks this is probably an ops console screen, not a cook app flow. Changes which app gets built first |
| 16 | **Menu photography — who produces it** | COOK-1 | Food marketplaces live on images. If cooks shoot on their own phones, the subscriber app must be designed for inconsistent photos |
| 17 | **Notification channels** | OPS-2, CUST-19 | WhatsApp Business templates need approval lead time; worth starting early if chosen |

---

## 6. Awaiting sign-off, not discovery

| # | Item | Where |
|---|---|---|
| 18 | §4.6 Layers 3 and 4 — reimbursing cooks and curbing chronic cancellers | Changes D-2 / D-16 |
| 19 | Post-READY cancellations always charge the customer | §4.6.4 |
| 20 | Per-box delivery address follows per-box diet | §2.1, follows D-17 |
| 21 | D-9 constrains COOK-4 — how the cook app presents it | §13 item 7 |
| 22 | Delivery window clock time | Open item 8, now load-bearing for §6.2 |

---

## 7. Legal, outstanding

| # | Item |
|---|---|
| 23 | Rider fault deduction — lawful or not, depends on engagement model |
| 24 | FSSAI, food-safety liability, GST — marked done in D-12/13/14 but recorded as assumptions, never verified |
| 25 | The guarantee's remedy in the terms of service — D-7 gives one box; the poster promises more than that |

---

## 8. What I would do next, in order

1. ~~**Answer #10** — choice or assignment.~~ **Done — D-23.**
2. ~~**Answer #2**~~ **Done — D-22, TypeScript.** Phase 0 code has started.
3. **Chase #3, the pilot data** — it is free evidence that calibrates the
   ceiling and prices the cook reimbursement.
4. ~~**Answer #6 and #7** — language and literacy.~~ **Done — D-25 and
   `literacy-charter.md`.** All 24 cook and rider screens are released.
5. **Produce a screen inventory and user flows per app** — this is the actual
   next design deliverable and nothing above blocks starting it for the ops
   console, which has no language or literacy constraint.

Items 11–17 can be answered in parallel while Phase 0 is being built; none of
them touch the engine or the ledger.
