# Dabba — Solution Architecture (v0.1)

Date: 2026-12-16
Traces to: `requirements.md` (CUST / COOK / DEL / MON / OPS / APP / MKT ids)
and `decisions.md` (D-1..D-21).

**Status: design only. No code written — held pending go-ahead.**

Every section references the requirement ids it implements, so the build can
be checked back against what was actually asked for.

---

## 0. The shape of the problem

Dabba looks like a food-delivery app. It is not one. Stripped down it is:

1. **A constrained daily assignment problem** — put every box with a cook who
   has capacity, can cook what that eater can eat, and is near enough to reach
   them, and do it again from scratch when a cook falls ill at 6am.
2. **A ledger** — money arrives before the service is rendered, and is
   consumed meal by meal. Getting this wrong is what broke the pilot.
3. **An event-capture problem at the edge** — three handoffs per box, recorded
   by people on phones, sometimes with no network.

Everything else is ordinary CRUD. The architecture below spends its complexity
budget on those three things and deliberately stays boring everywhere else.

**Sizing note that governs every choice below.** At the D-1 target of 2,000
subscribers averaging ~1.3 boxes, the system handles roughly 2,600 boxes a day
and ~8,000 handoff events. That is a rounding error for a single PostgreSQL
instance. There is no scale problem here. There is a **correctness** problem.
Engineering effort goes into invariants, not throughput.

---

## 1. System context and components

```mermaid
flowchart TD
    SUB["Subscriber app<br/>APP-1"]
    COOKAPP["Cook app<br/>APP-2"]
    RIDER["Rider app<br/>APP-3 offline-first"]
    OPS["Ops and Finance console<br/>APP-4 APP-5"]

    API["Dabba backend<br/>modular monolith"]
    DB[("PostgreSQL<br/>single source of truth")]
    JOBS["Scheduled jobs<br/>nightly allocation, payouts"]

    UPI["UPI payment gateway"]
    MAPS["Geocoding and distance"]
    PUSH["Push, SMS, WhatsApp"]

    SUB --> API
    COOKAPP --> API
    RIDER --> API
    OPS --> API
    API --> DB
    JOBS --> DB
    API --> UPI
    API --> MAPS
    API --> PUSH
```

*Text fallback: four client apps — subscriber, cook, rider, ops/finance — all
talk to one backend. The backend owns a single PostgreSQL database. A
scheduled-job runner shares that database. The backend integrates outward to a
UPI gateway, a geocoding service, and notification channels.*

### 1.1 Why a modular monolith, not microservices

At 2,600 boxes a day, splitting into services buys nothing and costs a great
deal: the allocation engine, the ledger and the meal-order lifecycle would need
distributed transactions to stay consistent, and the one thing this system
cannot tolerate is money and fulfilment disagreeing. One deployable, one
database, strict module boundaries enforced in code. If a module ever genuinely
needs to scale alone, the boundaries are already there to cut along.

### 1.2 Modules

| Module | Owns | Key requirements |
|---|---|---|
| `identity` | Customers, cooks, riders, ops users, auth | COOK-9 |
| `catalog` | Weekly plans, daily menus, ingredients, allergens | COOK-1, COOK-10, COOK-13 |
| `subscription` | Subscriptions, boxes, dietary profiles, schedule exceptions, price periods, waitlist | CUST-2..5, CUST-15..19, MON-13 |
| `capacity` | Capacity declarations, unavailability, ceiling, headroom | COOK-2, COOK-3, COOK-6, OPS-5 |
| `fulfilment` | Allocation engine, meal orders, reallocation, exceptions | OPS-3, COOK-3, CUST-17 |
| `delivery` | Routes, stops, handoff events, boxes, offline sync | DEL-1..6 |
| `marketplace` | Surplus box offers | MKT-1 |
| `ledger` | Accounts, journal, postings, payouts, settlement, reconciliation | MON-2..7, MON-10..13 |
| `payments` | UPI adapter, mandates, cash settlement | MON-8, MON-12 |
| `notifications` | Push, SMS, WhatsApp | OPS-2 |
| `ops` | Exception queue, overrides, dashboards | OPS-1, OPS-2, OPS-4 |

**Dependency rule:** `ledger` depends on no other domain module. Everything
posts into it through one narrow interface. Money code stays isolated and
testable.

---

## 2. Domain model

### 2.1 The central decision: the box is the unit, not the subscription

D-17 puts the dietary profile on the box. That decision propagates further than
it first appears, and the model takes it to its conclusion: **the box is the
unit of everything** — diet, address, price, delivery, billing, compensation.

A subscription is a billing container holding one or more boxes. Three
flatmates on one subscription are three `SubscriptionBox` rows: one Jain, one
with a peanut allergy, one with neither, and — if they want — one of them
delivered to a different office on a given day.

This resolves CUST-9, CUST-18, CUST-5 and CUST-17 with a single idea, and makes
the simple one-person case cost nothing extra.

```mermaid
flowchart TD
    C["Customer"] --> S["Subscription<br/>status, period, price version"]
    S --> SB["SubscriptionBox<br/>one per eater"]
    SB --> DP["DietaryProfile<br/>allergens, exclusions, diet type"]
    SB --> ADDR["Address<br/>default drop, delivery type"]
    SB --> SE["ScheduleException<br/>skip, pause, redirect"]
    SB --> MO["MealOrder<br/>one per box per service date"]
    COOK["Cook<br/>radius, commission, status"] --> CAP["CookCapacity<br/>per date, declared max"]
    COOK --> DM["DailyMenu<br/>draft then locked"]
    DM --> MI["MenuItem with ingredients<br/>and allergen attestation"]
    MO --> COOK
    MO --> HE["HandoffEvent<br/>ready, pickup, delivered"]
    MO --> JE["JournalEntry<br/>ledger postings"]
    BOX["TiffinBox<br/>physical asset"] --> HE
```

*Text fallback: a customer holds subscriptions; each subscription holds one or
more subscription boxes; each box has a dietary profile, a default address, and
schedule exceptions. Each box produces one meal order per service date. A meal
order references a cook, generates handoff events and ledger journal entries,
and is carried in a physical tiffin box. Cooks have per-date capacity and daily
menus whose items carry ingredient and allergen attestations.*

### 2.2 Entities worth spelling out

**`SubscriptionBox`** — `id, subscription_id, label, dietary_profile_id,
default_address_id, status`. Quantity on a subscription is simply the row count
(CUST-18).

**`DietaryProfile`** — `diet_type` (NONE / VEG / JAIN / NO_ONION_GARLIC),
`allergens[]`, `excluded_ingredients[]`. Mandatory at signup (CUST-17).

**`Address`** — includes `delivery_type`: TO_PERSON or TO_RECEPTION (DEL-4),
plus access notes. Reception handoff is a property of the address, not a
surprise the rider discovers at the door.

**`ScheduleException`** — `subscription_box_id, date_from, date_to, type`
(SKIP / PAUSE / REDIRECT), `redirect_address_id`, `created_at`,
`was_within_cutoff`. That last flag is stamped at write time against D-15 and
is what the ledger later keys off. Never recompute it afterwards — the cut-off
rule may change, and history must not move.

**`CookCapacity`** — `cook_id, service_date, declared_max, allocated_count`.
Carries a database-level check that `allocated_count <= declared_max`. COOK-3
is a hard invariant; it is enforced by the database, not by hope.

**`MealOrder`** — the spine. `subscription_box_id, service_date, cook_id,
address_id, dietary_snapshot, price_snapshot, promised_by, status`.

Note the two snapshots. Price and dietary requirements are **copied onto the
order** at allocation, never read live. A customer editing their allergy profile
at 11pm must not silently change what a cook already shopped for, and a price
change must not rewrite an order already billed (MON-13, D-9).

**`TiffinBox`** — `box_code, status, holder_type, holder_id`, with a
`BoxMovement` history (DEL-3).

### 2.3 Meal order lifecycle

```mermaid
stateDiagram-v2
    [*] --> PLANNED
    PLANNED --> CONFIRMED
    PLANNED --> CANCELLED_FREE
    CONFIRMED --> READY
    CONFIRMED --> RESALE_OFFERED
    CONFIRMED --> CANCELLED_CHARGED
    CONFIRMED --> COOK_ABSORBED
    RESALE_OFFERED --> RESOLD
    RESALE_OFFERED --> CANCELLED_CHARGED
    RESALE_OFFERED --> COOK_ABSORBED
    RESOLD --> READY
    READY --> PICKED_UP
    READY --> CANCELLED_CHARGED
    PICKED_UP --> DELIVERED
    PICKED_UP --> FAILED
    READY --> FAILED
    DELIVERED --> [*]
    FAILED --> [*]
    CANCELLED_FREE --> [*]
    CANCELLED_CHARGED --> [*]
    COOK_ABSORBED --> [*]
```

*Text fallback: an order is planned by the nightly run, then confirmed. Before
the cut-off it can be cancelled free. After the cut-off it goes to resale; if
resold it rejoins the normal flow, otherwise it ends as absorbed by the cook
(within their monthly allowance) or charged to the customer. A confirmed order
is marked ready by the cook, picked up by the rider, then delivered or failed.
A cancellation arriving after the cook has marked it ready always charges the
customer — see §4.6.4.*

---

## 3. Fulfilment engine

The core of the product. Implements COOK-3, CUST-17, COOK-11, OPS-3, OPS-5.

### 3.1 Inputs for service date D

- Every `SubscriptionBox` due on D — active subscription, D is a working day in
  the `ServiceCalendar`, no SKIP or PAUSE covering D
- Per box: effective address (redirect if present, else default), dietary
  profile, price
- Cooks eligible on D — not marked unavailable (COOK-6), `DailyMenu` LOCKED for
  D (COOK-10), capacity declared, status active
- `allocatable(cook, D) = floor(declared_max × ceiling)` where ceiling is D-21,
  0.80
- Per-cook radius in km (COOK-11)

### 3.2 Constraints

**Hard — a violation is a bug, not a preference:**

- A cook is never allocated beyond `allocatable` in the nightly run, and never
  beyond `declared_max` under any circumstance (COOK-3)
- A box is never assigned to a cook whose locked menu for D contains an
  allergen in that box's profile, or violates its diet type (CUST-17, COOK-13)
- The box's address must fall inside the cook's radius (COOK-11)

**Soft — the objective function:**

- Continuity: prefer the cook who served this box yesterday. Customers like a
  familiar cook; cooks like predictable counts.
- Proximity: shorter cook-to-drop distance, so routes stay tight (DEL-1, DEL-2)
- Rating, smoothed (COOK-7)
- New-cook floor: a reserved share of allocations for cooks with little history
  (COOK-8). The hook exists from day one; the weighting is Phase 2.

### 3.3 Algorithm

Model the night run as **min-cost max-flow**: a source feeding one node per
box, arcs from each box to each eligible cook, cook nodes to a sink with arc
capacity equal to `allocatable`.

The reason to prefer this over a greedy pass is not elegance, it is safety:
**capacity becomes a structural property of the graph rather than a check that
code has to remember to perform.** COOK-3 cannot be violated by the solver, and
COOK-3 is the rule that cost the pilot two cooks.

At 2,600 boxes and up to 70 cooks the graph is tiny; the run is sub-second.

**Same-day reallocation** (OPS-3) uses a greedy incremental pass instead —
orphaned boxes sorted by scarcity, placed into whatever reserve remains. It
must finish in seconds while Rahul is on the phone, and the optimality gap at
this size is irrelevant.

### 3.4 Why the 80% ceiling exists, in numbers

Fifteen cooks declaring 30 meals each is 450 declared capacity. At the D-21
ceiling, 360 is allocatable and **90 is held in reserve**. One cook dropping
out at 6am orphans ~30 boxes; the reserve absorbs it comfortably. Three cooks
dropping orphans ~90 — exactly at the limit, with nothing to spare.

So the ceiling is not a round number chosen for neatness. It is a bet on how
many cooks fail on a bad morning. **That bet should be settled with the pilot's
real dropout frequency** (open item 6), not with my estimate. If cooks drop out
more often than 1-in-15 on a bad day, 80% is too generous and the guarantee
will break in month one.

### 3.5 Failure modes — the important part

An allocation run that cannot place a box must never drop it silently.

| Failure | Cause | Handling |
|---|---|---|
| Unplaceable box, nightly run | No cook in radius with compatible menu and free capacity | `UnfulfilledBox` exception raised to ops **at 22:05**, giving Rahul the whole evening and morning to fix it. This is OPS-2 made concrete. |
| Unplaceable box, same-day | Cook dropout exceeded reserve | Ops exception, customer notified early, D-7 complimentary credit issued automatically |
| Cook menu not locked by cut-off | Cook inactive on the app | Cook excluded from the run, flagged; their regulars reallocated |
| Dietary profile edited after allocation | Customer changes allergens late | Order keeps its snapshot; a re-check runs and flags a mismatch to ops rather than silently re-cooking |
| Whole-area shortfall | Growth outran cook onboarding | Should have been prevented upstream by CUST-15 capacity gating; if it fires, it is a signal the gate is miscalibrated |

### 3.6 Determinism and re-runs

Every run writes an `AllocationRun` row with its input hash, parameters
(ceiling, weights) and outputs. Re-running the same date with unchanged inputs
produces the same plan. Ops overrides (OPS-4) are recorded as explicit
amendments on top of a run, never as edits to it — so "why did this box go to
that cook" is always answerable.

### 3.7 Daily timeline

```mermaid
sequenceDiagram
    participant Cook
    participant System
    participant Ops
    participant Rider
    Cook->>System: Lock menu for D, 1 to 2 days ahead
    System->>System: 22:00 cut-off for D
    System->>System: 22:05 allocation run for D
    System->>Cook: Confirmed counts before market
    System->>Ops: Unplaceable boxes, if any
    Cook->>System: 06:00 unavailable, if it happens
    System->>System: Same-day reallocation into reserve
    System->>Rider: Route published
    Rider->>System: Pickup, delivery, box collection events
```

*Text fallback: cooks lock menus one to two days ahead. At 22:00 the cut-off
passes; at 22:05 the allocation run produces confirmed counts, which reach
cooks before they go to market, and any unplaceable boxes go to ops the same
evening. If a cook reports unavailable in the morning, same-day reallocation
draws on the reserve. Routes are then published to riders, who send back
pickup, delivery and box-collection events.*

---

## 4. The ledger

Implements MON-2..MON-7, MON-10..MON-13, D-18, D-19, D-20.

### 4.1 The single idea that fixes Shatakshi's problem

**Advance subscription money is a liability, not revenue.** It becomes revenue
one meal at a time, as each meal is delivered.

A subscription business that books the 1st-of-the-month collection as income
will be wrong every month, and the error grows with every skip, pause, refund
and compensation — which is exactly the pattern described in the call. This is
almost certainly the whole of the discrepancy.

### 4.2 Structure

Double-entry, append-only.

- `LedgerAccount` — typed, optionally owned by a party
- `JournalEntry` — immutable, carries `occurred_at`, `type`, a reference to the
  business object, and an idempotency key
- `Posting` — `(journal_entry_id, account_id, amount_minor, direction)`

**Invariants enforced in the database:**

- Postings within an entry sum to zero
- No UPDATE, no DELETE on either table. Corrections are reversing entries.
- Money stored as integer minor units (paise). Never floating point.
- Every entry carries an idempotency key, so a retried webhook or a replayed
  rider event cannot double-post.

### 4.3 Accounts

| Account | Type |
|---|---|
| Bank | Asset |
| Cash in transit — per rider | Asset |
| Customer advance — per customer | Liability |
| Customer credit — per customer | Liability |
| Cook payable — per cook | Liability |
| Box deposit held | Liability |
| GST payable | Liability |
| Commission revenue | Revenue |
| Compensation expense | Expense |
| Cook support expense | Expense |

### 4.4 The flows

Using P = box price, c = commission rate (D-20, 15% default, per-cook override
MON-10).

| Event | Debit | Credit |
|---|---|---|
| Advance collected by UPI (MON-2) | Bank P×n | Customer advance P×n |
| **Meal delivered** (MON-1) | Customer advance P | Cook payable P×(1−c); Commission revenue P×c |
| Skip inside cut-off (CUST-3, CUST-7) | — no entry — | — no entry — |
| Late cancel, resold (MKT-1) | Buyer pays via their own delivered-meal entry | Original customer untouched |
| Late cancel, within cook's 5/month (D-16) | — no entry — see 4.6 | |
| Late cancel, beyond 5 (MON-11) | Customer advance P | Cook payable P×(1−c); Commission revenue P×c |
| Failed delivery, cook at fault (D-18) | Cook payable | Customer credit |
| Failed delivery, rider at fault | Rider recoverable | Customer credit |
| Failed delivery, unattributable | Compensation expense | Customer credit |
| Complimentary box redeemed (CUST-20) | Customer credit P | Cook payable P×(1−c); Commission revenue P×c |
| Weekly cook payout (COOK-5) | Cook payable | Bank |
| Cash collected for one-off (MON-12) | Cash in transit, rider | Customer advance / sale |
| Rider deposits cash | Bank | Cash in transit, rider |
| Refund on cancellation (CUST-13) | Customer advance | Bank |
| GST on commission (D-14) | Commission revenue | GST payable |

Two things worth noticing.

**Skips cost nothing to process.** CUST-7 — "only pay for what you actually
get" — is satisfied structurally: no delivery, no draw-down. There is no
refund to calculate, because nothing was charged. This is why the advance must
be a liability rather than revenue; the alternative is a monthly refund
reconciliation that nobody will ever get right.

**The complimentary box still pays the cook.** The cook cooked it. D-18 makes
the party at fault fund it, which is the cook only when the cook caused the
original failure.

### 4.5 Reconciliation (MON-7)

Because postings always sum to zero, a trial balance is always available:

`Bank + Cash in transit + Receivables = Customer advance + Customer credit +
Cook payable + Box deposits + GST payable + (Revenue − Expenses)`

Shatakshi's console gives her what she has never had: a trial balance that she
can drill from any balance, to the journal entries behind it, to the individual
meal orders behind those. "Off by X" stops being a mystery and becomes a
query.

Daily controls:
- Every rider's cash-in-transit must be zero at end of day. Non-zero means a
  rider is holding cash — an ops exception, same day, not a month-end surprise.
- Customer advance balance must equal the sum of per-customer balances.

### 4.6 Absorbed cancellations — the one cost the ledger cannot see

D-2 and D-16 say the cook absorbs the customer's first five late cancellations
each calendar month. Designing the postings for it exposes a hole.

**Nothing moves.** What the cook loses is the ingredients they already bought.
That money never passes through Dabba — the platform collects nothing, pays
nothing, and therefore has nothing to post. The cook's weekly payout is simply
smaller than they expected, with no line item explaining why.

Three consequences, in rising order of seriousness:

1. The cook cannot see the cost, only feel it.
2. Finance cannot report it. "What did cooks absorb this month?" has no answer,
   and that number is the leading indicator of cook churn.
3. **The incentive is inverted.** The allowance is counted per customer; the
   cost lands on whichever cook was allocated that day. The person who causes
   the loss is insulated from it, and the person who bears it had no part in
   the decision.

Point 3 is the pilot failure rehearsing itself. Two cooks were lost to being
pushed past what felt fair; this arrangement charges cooks for other people's
choices and hides the evidence.

#### 4.6.1 How big is the exposure

Per-customer, per-month (D-16) is looser than it sounds. A single-box customer
on a 22-working-day month may cancel late five times every month, for ever,
without paying a rupee — 23% of their meals, every one of them at a cook's
expense.

#### 4.6.2 Recommended design

Four layers. The first two are necessary whatever the policy; the third and
fourth are policy changes that need Aniruddha's sign-off.

**Layer 1 — record the fact (mandatory).** Every post-cut-off cancellation
writes a `CancellationEvent`, whatever its outcome:

```
meal_order_id, customer_id, cook_id, service_date, cancelled_at,
outcome          RESOLD | COOK_ABSORBED | CUSTOMER_CHARGED,
notional_value   P,
ingredient_cost  I  = P × ingredient_cost_ratio,
allowance_used_before, allowance_used_after
```

Not a financial posting — an invented posting for money that never moved is
exactly what makes books untrustworthy. This is a first-class fact, queryable
and auditable, sitting alongside the ledger rather than inside it.

`ingredient_cost_ratio` starts as a global configuration value (suggest 0.40)
with a per-cook override. Deriving it from real ingredient prices would need
cooks to enter costs, which is friction they will not accept.

**Layer 2 — surface it to all three parties (mandatory).**

- *Cook statement:* an explicit line — "3 cancellations absorbed, estimated
  ₹120" — even though no money moved. The cook sees that the platform knows.
- *Ops dashboard:* absorbed cost per cook per month, with an alert when a cook
  crosses a threshold. This is the cook-churn early warning the pilot lacked.
- *Customer, at the moment of cancelling:* "This is your 3rd of 5 this month.
  Your cook absorbs the cost." Making the externality visible to the person
  causing it is the cheapest intervention available and probably the most
  effective one.

**Layer 3 — pay the ingredient cost (recommended policy change).** The platform
reimburses the cook:

```
Dr Cook support expense   I
Cr Cook payable           I
```

The cost now exists in the ledger, appears on the payout, and is fully
reportable. The grievance largely disappears, and exposure is already bounded
by the five-per-month cap.

**Layer 4 — close the loop on chronic cancellers.** Track each customer's
late-cancellation rate. Repeatedly exhausting the allowance earns a warning,
then a reduced allowance, then charging from the first cancellation. Without
this, Layer 3 simply moves the cost from cooks to the platform and leaves the
behaviour untouched.

#### 4.6.3 What Layer 3 costs

Reimbursement cost as a fraction of commission revenue reduces to one
expression, independent of scale and of the box price:

```
cost / commission revenue = (I/P) × L × (1 − R) / c
```

where L is the late-cancellation rate, R the resale success rate (MKT-1), and
c the commission rate (D-20, 0.15). With an ingredient ratio of 0.40 that is
`2.67 × L × (1 − R)`:

| Late-cancel rate L | Resale success R | Cost as % of commission revenue |
|---|---|---|
| 2% | 50% | 2.7% |
| 5% | 50% | 6.7% |
| 5% | 20% | 10.7% |
| 10% | 20% | 21.3% |

At the low end this is cheap insurance against cook churn. At the high end it
is unaffordable. **The decision turns entirely on two numbers the pilot already
measured and we do not have** — how often customers cancel late, and how often
a box can be resold. This is the clearest case yet for open item 6.

#### 4.6.4 A rule the handoff data gives us for free

The allowance should not apply once the box physically exists.

The READY event (§6.1) tells us exactly when the cook finished cooking. The
normal sequence is: 22:00 cut-off, resale window to ~08:00, cook cooks,
READY ~10:00. So absorbed cancellations are normally settled before READY. A
cancellation arriving *after* READY is a different thing entirely — the meal
has been made, and the loss is the whole box rather than the ingredients.

**Recommendation: a cancellation after the cook has marked READY always charges
the customer, regardless of remaining allowance.** It is defensible, trivial to
explain — "once your cook has made it, it's yours" — and uses a timestamp we
already capture for other reasons. It protects cooks from the worst case at no
cost to the platform.

#### 4.6.5 Resulting cancellation waterfall

| When the cancellation arrives | Outcome |
|---|---|
| Before the 22:00 cut-off (D-15) | `CANCELLED_FREE` — no posting, nothing consumed |
| After cut-off, before the resale deadline | Offered to the surplus marketplace (§7) |
| → resold | Original customer not charged; buyer's delivery pays the cook in full |
| → unsold, allowance remaining | `COOK_ABSORBED` — Layers 1–3 above |
| → unsold, allowance exhausted | `CUSTOMER_CHARGED` — full draw-down at P |
| After the resale deadline, before READY | No resale possible; allowance rules as above |
| **After READY** | `CUSTOMER_CHARGED` always — the box exists |

## 5. Offline-first rider sync

Implements DEL-5, the requirement that today's app fails at.

### 5.1 Principle

**The rider app never blocks on the network.** Every action commits locally and
returns instantly. Sync is a background concern the rider never waits for. The
IT-park basement stops being a failure case and becomes an ordinary one.

### 5.2 Outbox pattern

- The app holds the day's route and meal orders in local SQLite, downloaded
  before the rider leaves.
- Every action — pickup scan, delivery confirmation, failure, box collection —
  writes a local event row with a **client-generated UUID idempotency key**, a
  device timestamp, and status `pending`.
- The UI reads local state, so it is always correct and always instant. The
  rider always knows what has been recorded, which is precisely what fails
  today.
- A background worker drains the outbox in batches whenever connectivity
  returns.
- The server applies each event with `INSERT ... ON CONFLICT (idempotency_key)
  DO NOTHING` and returns canonical state. Replays are free and harmless, so
  the client can retry forever without fear.

### 5.3 Clocks, and why two timestamps

Each event stores `occurred_at` (device clock, when it really happened) and
`recorded_at` (server clock, when it arrived). Fault attribution uses
`occurred_at` — otherwise a rider in a basement would be blamed for the
basement.

Device clocks can be wrong, and because these timestamps decide who pays
(D-18), they are worth money and therefore worth gaming. At sync the client
reports device uptime and the server estimates skew; implausible values are
flagged to ops rather than silently trusted. The system does not need to be
tamper-proof, it needs to be tamper-evident.

### 5.4 Ordering, not conflicts

Handoff events are append-only facts, so there are no write conflicts — only
late arrivals. The server orders events per meal order by `occurred_at` and
validates them against the lifecycle. An impossible sequence — DELIVERED with
no PICKUP — becomes an ops exception, never a crash and never a silent accept.

### 5.5 Photos do not block the queue

Reception-handoff proof (DEL-4) can be several hundred kilobytes. Binary
uploads go on a **separate resumable channel**; the event syncs immediately and
references a proof that may arrive later. Coupling them would mean one basement
photo stalls every delivery event behind it.

---

## 6. Handoff events and fault attribution

Implements DEL-6, MON-4, MON-5, D-18.

### 6.1 Three timestamps

| Event | Actor | Captured by |
|---|---|---|
| READY | Cook | Cook app |
| PICKED_UP | Rider | Scan of the box code at the kitchen |
| DELIVERED | Rider | Confirmation, plus proof where the address is reception-type |

The pickup scan is also what tracks the physical box (DEL-3) — one mechanism
serving two requirements, which is why box codes need to be durable and
machine-readable rather than hand-written.

### 6.2 Attribution becomes arithmetic

A delivery is late when `delivered_at > promised_by`. Given the three
timestamps, the cause follows mechanically:

| Condition | Fault | Funds the remedy (D-18) |
|---|---|---|
| `ready_at` later than the cook's ready deadline | Cook | Cook payable |
| Cook ready on time, but pickup much later | Rider or routing | Rider, or platform if routing |
| Pickup on time, transit far over expectation | Rider | Rider recoverable |
| All within tolerance, still late | Platform | Compensation expense |

This is the direct answer to Mitul's "rider will say kitchen gave late, kitchen
will say rider came late". Nobody argues; the data already settled it.

**It depends on one thing we do not yet have:** `promised_by` needs a real
clock time. "Before lunch" (open item 8) is not a time. Without it, "late" is
undefined and none of the above can run. This item was treated as cosmetic in
the discovery notes; designing against it shows it is load-bearing.

### 6.3 Rider recoverable — a caveat

Charging a rider for a failure implies deducting from their pay. Whether that
is permissible depends on how riders are engaged — employees or contractors —
and on local employment law. Flagged for the same conversation as D-12/D-13.

---

## 7. Surplus box marketplace (MKT-1)

The precondition for D-2. Without buyers, resale never fires and every late
cancellation falls straight to the cook's allowance and then the customer.

### 7.1 Flow

1. A customer cancels after the 22:00 cut-off on a confirmed order.
2. The order moves to `RESALE_OFFERED`, with a deadline early enough to tell
   the cook before they cook — a configurable offset, suggested 08:00.
3. The box is offered, in order, to:
   - **The waitlist** (CUST-16) — people in that area already queued for a
     subscription, filtered by compatible diet
   - Past one-off buyers in the area
   - Open in-app listing
4. Sold before the deadline → the original customer is not charged, the cook is
   paid in full by the buyer.
5. Unsold at the deadline → D-2 waterfall: the cook's 5-per-month allowance
   (D-16), then the customer pays.

### 7.2 The waitlist is the demand pool

This is the part that makes MKT-1 viable at launch rather than an empty
marketplace. CUST-15 gates signups on capacity, which means there will be a
queue of people in exactly the right neighbourhoods who want exactly this food
and cannot get a subscription yet. Offering them today's orphaned box is both
the obvious liquidity source and a decent conversion funnel.

Two requirements that looked unrelated turn out to solve each other's problem.

### 7.3 Resale candidates must be route-feasible, not merely nearby

A buyer inside the cook's radius may still be unreachable — the rider's route
is already built, and adding a drop across the area breaks the pre-lunch
window. Candidate filtering therefore runs against **route feasibility**, not
just the radius. This narrows the pool materially and is worth knowing before
anyone forecasts resale rates optimistically.

---

## 8. Capacity-gated signup and waitlist

Implements CUST-15, CUST-16, and protects the "guaranteed lunch" promise.

### 8.1 Headroom is local, not global

```
allocatable(D)      = Σ over eligible cooks of floor(declared_max × 0.80)
committed(D)        = active boxes expected on D
headroom(D)         = allocatable(D) − committed(D)
```

Computed **per serviceable area**, never globally. Spare capacity in one
neighbourhood does nothing for an applicant across town, and a global number
would cheerfully oversell a specific area into breaking the guarantee.

### 8.2 Rule

A signup is accepted only if headroom is sufficient on **every working day of
the first billing period**, among the set of cooks who can actually reach that
address. Otherwise the customer joins the waitlist with a position and an
honest expectation.

The waitlist drains automatically when a cook onboards, a cook raises declared
capacity, or a subscription ends. Ops can override (OPS-4) — with the override
recorded, because an override is a deliberate decision to put the guarantee at
risk and should be visible when it later goes wrong.

---

## 9. Integration points

### 9.1 UPI and payments (MON-8, D-19)

Needed: one-time collection, **recurring mandates** for the monthly advance,
refunds, webhook callbacks, settlement reports.

The architecture isolates all of this behind a `PaymentGateway` port with one
adapter, so the provider can be swapped without touching the ledger. Candidate
providers to evaluate — Razorpay, Cashfree, PhonePe.

**Not verified.** I could not reach documentation for any provider in this
session (the Context7 service is not authenticated here), so mandate limits,
autopay caps, settlement timing and fee structure are all **unconfirmed** and
must be checked against current provider documentation before this is costed or
committed to. Treat the provider list as a starting point, not a
recommendation.

What the architecture does assert, independent of provider: payment events
enter the ledger **only** through idempotent, webhook-driven journal entries
keyed on the provider's transaction id. Never from a client callback — a client
saying "payment succeeded" is a claim, not a fact.

### 9.2 Geocoding and distance

Address → coordinates at save time, cached. Distance for radius checks
(COOK-11) and route building (DEL-1). Straight-line distance is adequate for
radius filtering; route sequencing wants road distance.

### 9.3 Notifications

Push for app-installed users, SMS fallback, WhatsApp worth evaluating given
that is where the team and customers already are. Required for: allocation
confirmation to cooks, delivery notifications, resale offers (time-critical),
price-change notice (CUST-19), and ops alerts (OPS-2).

---

## 10. Non-functional

### 10.1 Load

| Measure | At D-1 target, 2,000 subscribers | At launch, 15 cooks |
|---|---|---|
| Boxes per day | ~2,600 | 300–360 |
| Handoff events per day | ~8,000 | ~1,000 |
| Allocation run | sub-second | trivial |
| Concurrent riders | tens | a handful |

A single managed PostgreSQL instance and one application instance carry this
with enormous headroom. **Scaling is not a risk on this project.** Saying so
plainly matters, because effort spent on horizontal scale is effort not spent
on the ledger and the allocation invariants, which are where the real risk is.

### 10.2 Availability

The system has a sharp daily critical window: **22:00–13:00**. Within it,
downtime stops cooks from cooking or riders from delivering. Outside it,
downtime is nearly free. Target 99.5% overall with monitoring and on-call
weighted entirely to that window; do not pay for four nines across a day that
does not need it.

### 10.3 Data

- Ledger: immutable, retained indefinitely
- Handoff events: retained for the statutory tax period
- Location traces: minimised — enough for attribution, not continuous tracking
- Customer PII: cooks see first name, box count and dietary flags only. Riders
  see the drop address and a contact number, time-limited to the delivery
  window. Masked calling is worth adding in Phase 2.
- Dietary and allergen data is health-adjacent and treated as sensitive.

### 10.4 Auditability

Every allocation decision, every ops override, every money movement is
reconstructable after the fact. This is not gold-plating — the business runs on
disputes about who was late and who owes what, and an architecture that cannot
answer those questions pushes them back onto Rahul's WhatsApp groups, which is
the situation we are replacing.

---

## 11. Technology stack — **confirmed**

Confirmed 2026-12-16 (D-22): TypeScript end to end. Full detail, including the
testing, infrastructure and integration choices, is in `techstack.md`.

| Layer | Recommendation | Why |
|---|---|---|
| Language | TypeScript across backend and clients | One small team, one language; domain types and validation shared between server and apps, which matters most for money and dietary rules where a mismatch is a safety or accounting bug |
| Backend | NestJS, modular monolith | Module boundaries match §1.2; one deployable |
| Database | **PostgreSQL** | Not negotiable for the ledger: ACID, check constraints, integer money, advisory locks for the nightly run |
| Jobs | A Postgres-backed queue | Keeps the nightly run and payouts transactional with the data; avoids adding Redis for a workload this small |
| Mobile | React Native, Android-first | Three apps from one codebase; Android-first reflects the likely device reality — **pending open item 5** |
| Rider offline | SQLite plus the outbox of §5 | The one client that genuinely needs it |
| Ops console | React web | Dense tables and exception queues suit a desktop |
| Hosting | Single managed region, nearest the operating city | No scale problem; keep operations boring |

**Credible alternative:** Python with Django, if the team is Python-first.
Django's admin would cover a meaningful slice of the ops console (OPS-1) almost
free, which at this size is a real schedule argument. It costs the shared-types
benefit. The honest tiebreaker is **open item 2 — who maintains this after
handover** — which nobody has answered, and which should decide this rather
than my preference.

---

## 12. Build sequence

**Phase 0 — headless, validated against pilot data**

The domain model, the fulfilment engine and the ledger, with no UI. Replay the
pilot's real history through both and check that the allocation never breaches
COOK-3 and that the ledger reconciles to zero. These are the two things that
broke; prove them before building four apps on top.

This phase has a dependency that is not technical: **it needs the pilot data**
(open item 6). Without it, Phase 0 validates against invented numbers, which
proves the code self-consistent and nothing more.

**Phase 1 — the four clients**

Subscriber, cook, rider and ops/finance apps over the Phase 0 core, plus the
surplus marketplace, capacity gating, UPI integration and cash settlement.

**Phase 2**

Ratings with cold-start fairness (COOK-7, COOK-8), referrals (CUST-12, D-10),
automated fault chargeback, box deposits, demand forecasting to help cooks set
capacity, masked calling.

---

## 13. What designing against the requirements exposed

Items that were not visible until the architecture was drawn.

1. **D-2's cook allowance cannot be posted to the ledger** (§4.6). The cook's
   loss is ingredients, which never enter our books. **Now designed** — a
   four-layer answer in §4.6: record the fact outside the ledger, surface it to
   cook, ops and the cancelling customer, optionally reimburse the ingredient
   cost, and curb chronic cancellers. Layers 3 and 4 are policy changes needing
   sign-off; §4.6.3 prices Layer 3 and §4.6.4 adds a post-READY rule that
   protects cooks at no cost.
2. **"Before lunch" is load-bearing, not cosmetic** (§6.2). Fault attribution
   needs `promised_by` as a clock time. Open item 8 should be promoted.
3. **Resale needs route feasibility, not just radius** (§7.3). The sellable
   pool is smaller than the radius implies.
4. **Free trial mechanics were never specified.** CUST-11 and MON-6 are in the
   requirements, MON-6 demands abuse prevention after the pilot's four-trials
   incident, but no decision covers how long a trial lasts, how many boxes it
   is, or what identity is deduplicated. This was missed in the blocker list.
5. **Pause has no billing rule.** CUST-4 pauses consumption, and the ledger
   handles it naturally as a liability that simply is not drawn down. But
   nobody has said whether unused balance rolls forward indefinitely, expires,
   or extends the subscription period. The accounting works either way; the
   product rule is undefined.
6. **Per-box address follows from D-17.** If diet is per box, so should the
   delivery address be — otherwise CUST-5 cannot redirect one flatmate's box.
   Designed that way; worth confirming it was intended.
7. **D-9 quietly overrides COOK-4.** Aniruddha said cooks control their own
   prices and "we are not going to control". D-9 fixes price for a month with a
   week's notice. That is the right call operationally, but it is a constraint
   on cooks that the cook app should present honestly rather than discover.
8. **Box deposit still has no mechanism.** DEL-3 says boxes are being lost;
   nothing makes losing one cost anybody anything. The ledger has the account
   ready; the policy does not exist.
9. **Rider fault funding may not be lawful to deduct** (§6.3), depending on how
   riders are engaged.
