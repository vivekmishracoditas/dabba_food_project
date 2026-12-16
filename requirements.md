# Dabba — Requirements (v0.1, from discovery call)

Source: discovery call transcript, auto-generated, 2026-12-16
Attendees: Aniruddha (founder), Rahul (operations), Mitul (delivery),
Shatakshi (finance), Vandith (discovery lead)
Status: DRAFT v0.2 — blockers answered 2026-12-16, see decisions.md.
Timeline still never stated.

Tags used below:
  [S] Stated explicitly in the call
  [I] Inferred — follows from what was said, needs confirmation
  [G] Gap — not mentioned by anyone, but will block or break us

---

## 1. What Dabba is

A two-sided marketplace for daily home-cooked lunch. Home cooks (aunties,
retired people) sell a monthly subscription; office workers and students buy
it and receive a tiffin every working day. Dabba handles discovery, the daily
matching of eater to cook, delivery by its own riders, the money, and the
guarantee that lunch turns up.

The business promise, in Aniruddha's words and reportedly printed on the
marketing poster: **every subscriber is guaranteed lunch every working day.**

---

## 2. Actors

| Actor | Who | Needs |
|---|---|---|
| Subscriber | Office worker, student, flatmate group, family | Reliable daily lunch, control over their schedule, fair billing |
| Cook | Home cook, 15 at launch | Predictable orders within declared capacity, weekly payout, own pricing |
| Rider | Delivery staff | A workable route, an app that works without network |
| Ops | Rahul + 2 people | To see trouble before the customer calls |
| Finance | Shatakshi | Books that tally to the rupee at month end |

---

## 3. Requirements

### 3.1 Subscriber

- **CUST-1** [S] Find cooks near them. Discovery is geographic.
- **CUST-2** [S] Subscribe monthly. Payment is taken in advance.
- **CUST-3** [S] Skip a single day.
- **CUST-4** [S] Pause for a date range (holidays).
- **CUST-5** [S] Redirect a single day's delivery to a different address
  ("today send it to my other office").
- **CUST-6** [S] CUST-3/4/5 are allowed only before a daily cut-off.
- **CUST-7** [S] Pay only for meals actually received. Skipped and undelivered
  meals must not be charged.
- **CUST-8** [S] Declare dietary constraints: allergies (peanut named) and
  Jain / no-onion-no-garlic.
- **CUST-9** [S] One subscription may cover several eaters — flatmates
  splitting one, or a family.
- **CUST-10** [S] Receive compensation when a meal is late, wrong, or absent.
- **CUST-11** [S] New customers get a free trial.
- **CUST-12** [S] Referral reward — mechanism undecided.
- **CUST-13** [I] Cancel the subscription and recover unused advance balance.
- **CUST-14** [G] Raise a complaint. Compensation was discussed with no intake
  channel to trigger it.

### 3.2 Cook

- **COOK-1** [S] Publish a menu for the week.
- **COOK-2** [S] Declare maximum meals per day.
- **COOK-3** [S] **The system must never allocate beyond declared capacity.**
  Rahul: "bilkul nahi" — two cooks were lost in the pilot over exactly this.
  Treat as a hard invariant, not a preference.
- **COOK-4** [S] Set and change their own prices.
- **COOK-5** [S] Be paid weekly.
- **COOK-6** [S] Declare unavailability for a day (illness, gas cylinder,
  festival). Rahul says this happens often.
- **COOK-7** [S] Be rated. Good cooks get more orders.
- **COOK-8** [S] New cooks must still receive orders despite having no
  rating history, or nobody new will ever join.
- **COOK-9** [G] Onboarding and verification — identity, kitchen check,
  food-safety licence. See §6.

### 3.3 Delivery

- **DEL-1** [S] Riders collect from multiple kitchens on one route.
- **DEL-2** [S] All deliveries land before lunch.
- **DEL-3** [S] Meals travel in steel boxes that must come back. Boxes are
  being lost at a rate that worries Mitul.
- **DEL-4** [S] Some offices stop riders at reception. Handoff is to a desk,
  not the eater.
- **DEL-5** [S] **The rider app must work with no network.** The IT park
  basement has none; today the app hangs and the rider cannot tell whether
  the delivery was recorded. Offline-first with idempotent sync is a hard
  requirement, not a nice-to-have.
- **DEL-6** [I] Every handoff must be timestamped and evidenced — see MON-5.

### 3.4 Money

- **MON-1** [S] Dabba takes a commission on every meal. Rate not stated.
- **MON-2** [S] Advance subscription money must be held against meals not yet
  delivered, and drawn down only as meals are delivered. This is the direct
  consequence of CUST-7.
- **MON-3** [S] Weekly cook payouts.
- **MON-4** [S] Compensation to the customer must be funded by whoever caused
  the failure — "whoever did the mistake should bear the cost."
- **MON-5** [S] Fault must be determined from evidence, not argument. Today
  the rider blames the kitchen and the kitchen blames the rider, and there is
  no record to settle it.
- **MON-6** [S] Free-trial abuse must be prevented. One person claimed the
  trial four times during the pilot.
- **MON-7** [S] Month-end books must reconcile exactly — advance money,
  refunds, cook payouts, commission. Shatakshi was materially out last month.
- **MON-8** [G] Payment rails unspecified. UPI, cards, autopay mandates, cash?
- **MON-9** [G] What happens to a live subscription when a cook raises their
  price mid-month (COOK-4)? Honour the old price, or re-quote?

### 3.5 Operations

- **OPS-1** [S] One console for Rahul's team of three.
- **OPS-2** [S] Detect and surface problems before the customer calls. The
  current system is WhatsApp groups.
- **OPS-3** [S] When a cook drops out, reassign their subscribers
  automatically. This was manual phone calls in the pilot.
- **OPS-4** [I] Manual override on everything the engine decides.

### 3.6 Clients to build

- **APP-1** [S] Subscriber app
- **APP-2** [S] Cook app
- **APP-3** [S] Rider app
- **APP-4** [S] Ops console (Rahul's team)
- **APP-5** [I] Finance module — Shatakshi has hard requirements and was not
  given an app. Folding it into APP-4 is the obvious call.

---

## 4. The three constraints that actually shape the design

**4.1 The guarantee, the capacity ceiling, and cook dropout are one problem.**

"Guaranteed lunch every working day" (CUST/promise) + "never exceed declared
capacity" (COOK-3) + "cooks drop out often" (COOK-6) cannot all hold unless
the platform deliberately keeps spare capacity in reserve. If every cook is
allocated to their ceiling, the first cook who falls ill breaks the guarantee
for all of their subscribers, and there is nowhere to put them.

Design consequence: the allocator must cap total allocation at some fraction
of total declared capacity, and that reserve has a cost. Someone has to decide
who pays for carrying it.

**4.2 Advance money is a liability, not revenue.**

CUST-2 (pay in advance) against CUST-7 (pay only for what you get) means the
money collected on the 1st is not income — it is a balance owed back to the
customer in meals or cash. Recognise it as revenue only as each meal is
delivered.

This is almost certainly why Shatakshi's books do not tally. A subscription
business that books advances as income will be out every single month, and
the error compounds with every skip, pause, refund and compensation. The fix
is a proper double-entry ledger where every rupee movement is an immutable
posting — not balance fields updated in place.

**4.3 Fault attribution needs evidence captured at the moment of handoff.**

MON-4 says the party at fault pays. MON-5 says there is currently no way to
tell who that is. The only fix is three timestamped events per meal — cook
marks ready, rider confirms pickup, rider confirms delivery — captured at the
point of handoff and surviving a dead network (DEL-5). Without those, the
compensation policy is unenforceable and will be argued case by case forever.

---

## 5. Blocking contradictions — must be resolved before build

**5.1 Launch scale: 2,000 subscribers or 50?**

Aniruddha said "fifteen cooks, two thousand subscribers." Rahul said "fifty."
Aniruddha replied "that's what I said." These are not the same number and the
difference is 40x.

The arithmetic favours Rahul. A home cook realistically produces 20–50 meals
a day. Fifteen cooks is therefore roughly 300–750 meals a day at absolute
maximum. Two thousand daily subscribers would need every cook producing ~133
meals — that is a commercial kitchen, not a home kitchen — and it violates
COOK-3, the one rule the team called non-negotiable.

So one of these must give: the subscriber number, the cook count (~70 cooks
needed for 2,000), or the guarantee. This changes the architecture, the cost
model and the timeline, and nothing should be designed until it is settled.

**5.2 The cut-off time, and who absorbs a late cancellation.**

Rahul needs a cut-off because cooks shop early. Aniruddha resists a strict one
because customers with a morning fever will leave. Rahul then asked the
question that was never answered: "then who pays for the sabzi?"

The cut-off is not merely a UX deadline — it is the line at which cost
transfers. Before it, a skip is free. After it, the ingredients are bought and
someone is out of pocket: the customer, the cook, or Dabba. Needs a specific
time and a specific policy on each side of it.

**5.3 Unresolved, smaller**

- Commission rate (MON-1) — never discussed
- Referral reward (CUST-12) — "we haven't decided"
- Shared-subscription semantics (CUST-9) — one payer and many eaters? separate
  boxes? different dietary needs per person? different drop addresses?
- Whether an allergy declaration (CUST-8) is a search filter or a
  safety-critical guarantee. Peanut allergy is the latter, and carries real
  liability.
- Definition of "working day" — Mon–Fri? Which public holidays?
- Serviceable area and maximum rider route radius
- Timeline — Aniruddha dropped off mid-question and never gave one

---

## 6. Not raised by anyone, and likely to bite

- **FSSAI registration.** Selling cooked food commercially in India is a
  licensed activity. Fifteen unlicensed home kitchens is a regulatory
  exposure, and the platform is the visible party. Needs a lawyer, not an
  engineer — but it belongs in cook onboarding (COOK-9) from day one.
- **Food-safety liability.** If a subscriber is hospitalised, who is liable —
  the cook or Dabba? Affects insurance, terms of service and the cook contract.
- **GST** on marketplace commission and on cook payouts.
- **Box deposit.** DEL-3 says boxes are being lost, but nothing makes losing
  one cost anybody anything. A refundable deposit per box, tracked per
  subscriber, turns a loss into an accounting entry.
- **The guarantee has no stated remedy.** "Guaranteed lunch" is printed on a
  poster. If Dabba fails to deliver, what does the customer actually get?
  Until that is written down, CUST-10's "fairly" is undefined.

---

## 7. What we should build

### Phase 0 — prove the hard part before building any app

Two services, headless, exercised against real pilot data:

1. **Fulfilment engine.** For a given day, assign every active subscriber to a
   cook, respecting capacity ceilings, dietary constraints, geography and the
   reserve buffer. Re-run it when a cook drops out and reassign only those
   affected. This is the heart of the product and the only genuinely hard
   algorithmic piece.
2. **Ledger.** Double-entry, immutable postings, covering advance balances,
   per-meal draw-down, skips, refunds, compensations, commission and cook
   payouts. Must reconcile to zero on demand.

If these two are right, the rest is ordinary application work. If they are
wrong, no amount of good UI saves the business — this is exactly where the
pilot broke.

### Phase 1 — MVP for the real launch number

- **Subscriber app** — discovery, dietary profile, subscribe and pay, skip,
  pause, redirect a day, see the schedule, raise a complaint, wallet balance
- **Cook app** — weekly menu, daily capacity, tomorrow's confirmed count, mark
  unavailable, mark meals ready, weekly earnings
- **Rider app** — offline-first. Route for the day, multi-kitchen pickup scan,
  delivery confirmation with reception handoff and proof, box collection,
  queued sync with idempotency keys so a dead network never double-posts or
  loses an event
- **Ops console** — the day's board, live exceptions, cook-dropout handling
  with manual override, complaint queue, and the finance module: reconciliation
  view, payout runs, compensation attribution

### Phase 2

Ratings with cold-start fairness for new cooks (COOK-7/8), referrals, automated
compensation and fault chargeback, box deposit accounting, demand forecasting
to help cooks set capacity.

### Cross-cutting, from day one

Offline-tolerant event capture, immutable audit trail on every money movement
and every allocation decision, idempotency on all write paths, proactive
alerting into the ops console rather than WhatsApp.

---

## 8. Next steps

1. Get answers to §5.1 and §5.2 — these block design.
2. Finish the call that was cut short: pricing, commission, timeline.
3. Confirm requirements marked [I] and decide on the gaps marked [G].
4. Legal conversation on FSSAI and food-safety liability.


---

## 9. Requirements added by the decisions (2026-12-16)

See `decisions.md` for the reasoning behind each.

- **CUST-15** Capacity-gated signup. New subscriptions are refused or
  waitlisted once committed demand approaches available cook capacity. (D-1)
- **CUST-16** Waitlist, released automatically as cooks onboard. (D-1)
- **CUST-17** Mandatory dietary profile at signup — allergies and foods the
  customer will not eat — enforced as a hard exclusion in matching. (D-6)
- **CUST-18** Subscription carries a box quantity. (D-3)
- **CUST-19** Renewal notice one week before a price change, with the option
  to decline and cancel before it takes effect. (D-9)
- **CUST-20** Complimentary-box credit issued on a failed delivery, redeemed
  against a future meal. (D-7)
- **COOK-10** Menu locks 1–2 days before service. The weekly menu is a plan;
  the locked menu is what bills. (D-3)
- **COOK-11** Per-cook serviceable radius in kilometres. (D-11)
- **COOK-12** First-month cook support scheme. (D-4)
- **COOK-13** Ingredient attestation per locked menu, to support CUST-17. (D-6)
- **MON-10** Configurable commission rate per cook with a platform default. (D-5)
- **MON-11** Late-cancellation handling — free inside the window; outside it,
  attempt resale, then charge the cook for the customer's first 5, then charge
  the customer. Each outcome is a distinct ledger posting. (D-2)
- **MON-12** Cash collection by rider — float, daily settlement, reconciliation
  into the same ledger as UPI. (D-8)
- **MON-13** Price versioned and locked per subscription period. (D-9)
- **OPS-5** Utilisation ceiling — allocate only a configurable fraction of
  declared capacity (start ~80%) so a same-day cook dropout can be absorbed. (D-4)
- **MKT-1** **Surplus box marketplace.** A same-day one-off order channel so
  boxes orphaned by late cancellations can be resold. New scope, and the
  precondition for D-2 working at all — with no buyers, resale never happens
  and the fallback is always "customer pays".
