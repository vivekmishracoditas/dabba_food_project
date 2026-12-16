# Dabba — Decisions Log

Decisions taken 2026-12-16 in response to the blocker list.
Each entry records the decision, and what it adds to the build.

---

## D-1 Scale
**Decided:** Target 2,000 subscribers. Launch with 15 cooks.

**Reading:** 2,000 is the design target, not the launch number. Fifteen cooks
support roughly 300–450 boxes a day, so subscriber growth is gated by cook
onboarding.

**Creates:**
- Capacity-gated signup — the system must refuse or waitlist new subscribers
  once committed demand approaches available capacity. Without this the
  guarantee breaks on the first busy week.
- Waitlist with automatic release as cooks onboard.
- Architecture sized for 2,000 from the start; no rewrite at scale.

---

## D-2 Cut-off and late cancellation
**Decided:** Cancel inside the window — free. Outside it, try to resell the box
to another customer. If it cannot be resold, the customer pays. The first 5
such cancellations are absorbed by the cook.

**Creates:**
- **Surplus box marketplace** — a one-off / spot order channel so orphaned
  boxes can be sold same-day. This is new scope and not trivial; without
  buyers, resale never happens and the fallback is always "customer pays".
- Late-cancellation counter per customer, with the first 5 charged to the cook.
- Cost-attribution posting per late cancellation (cook / customer / resold).

**Open:** the actual cut-off time is still not set. And "first 5" — per
customer lifetime, per month, or per cook? Note the risk: the pilot lost two
cooks over unfairness, and charging cooks for customer cancellations is the
same shape of problem.

---

## D-3 Shared subscription
**Decided:** Cook customises the menu 1–2 days ahead; the customer chooses how
many boxes they want.

**Creates:**
- Quantity on the subscription rather than multiple eater profiles.
- Menu lock 1–2 days before service; weekly menu becomes a plan, the locked
  menu is what bills.

**Open:** conflicts with D-6. If three flatmates share one subscription and one
is Jain, quantity alone cannot express that. Either all boxes on a subscription
are identical, or diet moves to the box. Recommend per-box diet.

---

## D-4 Reserve capacity
**Decided:** Cooks carry the idle capacity. Platform gives 1 month of support
while they learn the business.

**Creates:**
- Utilisation ceiling — allocate only a configurable fraction of declared
  capacity (start ~80%) so a cook dropout can be absorbed the same morning.
- First-month cook support scheme — needs a definition and a funding line.

---

## D-5 Commission
**Decided:** Standard rate, customisable later.

**Creates:** configurable commission per cook, platform default. Build it as a
parameter, set the number before go-live.

---

## D-6 Allergies
**Decided:** Every customer declares allergies and foods they will not eat.

**Creates:**
- Mandatory dietary profile at signup.
- Hard exclusion in matching — a cook whose locked menu contains an allergen
  is never matched to a customer allergic to it.
- Cook attestation on ingredients per menu.

**Note:** mandatory + enforced makes this a safety guarantee, not a filter.
That carries liability. Covered by D-13 standard guidelines, but worth naming.

---

## D-7 Failure remedy
**Decided:** One complimentary box on the next delivery.

**Creates:** credit issuance on failure, redeemed against a future meal.

**Open:** who funds the complimentary box — cook, rider or platform? Should
follow fault attribution.

---

## D-8 Payments
**Decided:** UPI or cash.

**Creates:** UPI collection and mandates; cash collection by rider, rider
float, daily cash settlement and reconciliation.

**Note:** cash is the main risk to month-end tally. Recommend UPI for the
monthly advance, cash only for one-off boxes.

---

## D-9 Price changes
**Decided:** Price fixed for the month. Next month's price announced one week
in advance.

**Creates:**
- Price locked at subscription period, versioned.
- Renewal notice one week out, with the customer able to decline and cancel
  before the new price takes effect.

---

## D-10 Referrals
**Decided:** Phase 2. No Phase 1 scope.

---

## D-11 Service area
**Decided:** Each cook sets their own radius in kilometres.

**Creates:** per-cook serviceable radius; discovery matches customer address
inside it; rider routing bounded by it.

---

## D-12 FSSAI · D-13 Food-safety liability · D-14 GST
**Decided:** Handled separately. Treat as done. Standard guidelines apply.

**Recorded as assumptions, not verified.** Cook onboarding will carry a licence
field so it is captured when the paperwork lands.

---

## D-15..D-21 Defaults accepted 2026-12-16

Proposed by Claude, accepted by Vivek. All are configuration, changeable
without rework.

| # | Item | Setting |
|---|---|---|
| D-15 | Cut-off for free skip / pause / redirect | 22:00 the night before |
| D-16 | Scope of the "first 5" late cancellations charged to the cook | per customer, per calendar month |
| D-17 | Diet on a shared subscription | per box, not per subscription |
| D-18 | Who funds the complimentary box | the party at fault; platform if unattributable |
| D-19 | Cash | UPI for the monthly advance; cash only for one-off boxes |
| D-20 | Commission | 15%, configurable per cook |
| D-21 | Allocation ceiling | 80% of declared capacity |

**D-17 resolves the D-3 / D-6 conflict.** Diet attaches to the box, which is
the superset — a subscription of 3 boxes can carry 3 different dietary
profiles, and the simple case where all three match costs nothing extra.

**D-15 note.** 22:00 the night before is early enough for cooks to shop in the
morning. It does not cover Aniruddha's "someone wakes up with fever" case —
that is a post-cut-off cancellation and falls to D-2: resale first, then the
cook's monthly allowance of 5, then the customer pays.

---

## D-22 Technology stack

**Decided 2026-12-16:** TypeScript end to end.

- Backend: Node + NestJS, PostgreSQL, SQL-first data access, pg-boss for jobs
- Ops console: React + Vite
- Mobile: React Native + Expo, Android-first
- Shared: pnpm monorepo, Zod schemas shared between server and clients

Full detail in `techstack.md`.

**Why:** one small team building four clients, where the hard parts are a
constrained allocation problem and a ledger. One language end to end means
domain types and validation are written once — and for money and dietary
rules, a server/client mismatch is an accounting bug or a safety bug.

**Note on the decision:** the proposal held that readiness item 2 — who
maintains this after handover — should be the tiebreaker against Django, whose
admin would have covered part of the ops console for free. Item 2 is still
unanswered and the stack was confirmed anyway. That makes item 2 a handover
and training question rather than an architectural one.

**Unchanged regardless of stack:** PostgreSQL, integer minor units for money,
and property-based testing for the ledger and allocation engine.

**Unblocks:** SYS-001, SYS-002, SYS-003 and therefore all Wave 0 code.

---

## D-23 — Choice or assignment: assignment is the contract, choice is a weighted preference

**Date:** 2026-12-16 · **Resolves:** readiness item 10 · **Affects:** CUST-1,
CUST-15, COOK-8, DES-004, APP-002, BE-014

### The decision

The platform **assigns** each box to a cook every night. A customer may
**name a preferred cook**, and the engine honours that preference wherever
capacity, diet and radius allow — but the preference is a cost in the
allocation graph, never a hard constraint.

**The guarantee is made by the platform, not by any cook.** This is stated in
those words to the customer at signup.

### Why

Three facts force it.

1. **CUST-1 says "find", not "bind".** The founders' words were "they find a
   cook near them and subscribe". Finding is discovery. Every operational
   decision taken since — the nightly engine, the capacity ceiling, the
   waitlist — has assumed the platform places people, and nobody objected.

2. **A hard choice and the guarantee cannot both hold.** If a customer is
   contractually bound to cook K, then COOK-6 (cooks drop out, often) breaks
   the promise for every one of K's subscribers the first morning K is ill.
   The D-21 reserve does not help: headroom in cook B is unreachable if the
   customer chose cook A. Either we substitute — in which case the choice was
   never real — or the guarantee fails. The guarantee is the product.

3. **At 15 cooks, hard choice destroys the pool.** Popular cooks fill in
   hours while others sit idle, and the min-cost max-flow engine's entire
   value — pooling capacity so the promise is holdable — disappears.

### What the customer actually wants

Not the legal person "Cook A" over "Cook B". They want **cuisine and region,
spice level, consistency, and knowing who cooks their food.** All four survive
assignment. Only the fourth needs the cook surfaced, and assignment surfaces
it just as well as selection does.

### What the cook gets

Cooks are not made fungible. A named preference and a high continuity weight
mean a cook who is liked keeps their customers, which is what lets them build
a following — and cook supply is the binding constraint, so cook retention
matters more than customer selection does. COOK-8 (new cooks must still
receive orders) is served by the same mechanism: an unchosen cook still gets
allocated, which a pure marketplace would never do.

### How it is implemented

`preferredCookId` on the box demand, carrying a larger negative arc cost than
continuity. Both are dwarfed by neither — see the weights below — and both
dominate distance, because breaking a cook relationship costs more in churn
than a few extra kilometres cost in fuel.

| Signal | Default weight | Meaning |
|---|---|---|
| Preferred cook | −800 | An explicit ask outranks incidental history |
| Yesterday's cook | −500 | Continuity, unless something better is asked for |
| Distance | +10 per km | Breaks ties between strangers only |

These are **estimates and deliberately tunable.** Pilot data (readiness item
3) is what calibrates them.

### Consequences

- **The subscriber home screen is "your cook today"**, not a cook browser.
  Browse exists, but as a signup-time and surplus-box surface.
- **A broken continuity is always explained**, never silent: "Sunita is unwell
  today — Priya is cooking for you."
- **One segment is not served:** a customer who insists on exactly one cook
  and refuses any substitute cannot be given the guarantee. A later
  "named cook, no delivery guarantee" tier could serve them. **Not at
  launch** — it doubles the fulfilment rules for an unmeasured demand.

### Alternatives rejected

- **Hard choice with substitution on dropout.** This is the status quo
  ambiguity dressed as a decision. It promises something it breaks roughly as
  often as cooks fall ill, and customers experience each break as a lie.
- **Pure assignment, cook hidden.** Holds the guarantee perfectly and kills
  the proposition. "Home-cooked food from a home cook" becomes a canteen, and
  cooks lose every reason to stay.


## D-24 — The delivery promise: one customer-facing time, three internal deadlines

**Date:** 2026-12-16 · **Resolves:** readiness item 22 · **Affects:** CUST-10,
DEL-6, MON-4, MON-5, D-18, APP-015, APP-017, BE-019, BE-020

### The decision

| | Value | Who sees it |
|---|---|---|
| **Promise** | **delivered by 13:00 local** | The customer. The only time they are told |
| **Grace** | 15 minutes | Internal. Past 13:15 a box is *late* |
| **Abandonment** | 45 minutes | Past 13:45 a box is *not delivered*, not late |
| `picked_up_by` | derived per stop | The rider |
| `ready_by` | derived per cook, per day | The cook |

13:00 fits the Indian office lunch hour and leaves a morning long enough for a
home cook to shop and cook. **The founders may move this number; nothing in
the design depends on 13:00 in particular.** What the design depends on is
that there *is* one, and that the other two deadlines are derived from it.

### Why three deadlines and not one

This is the part that has been blocking D-18.

MON-5 requires fault be determined from evidence rather than argument. With a
single deadline, the evidence only shows that *the chain* was late — never who
made it late. Three deadlines make the question arithmetic:

```
ready_by      = picked_up_by − kitchen slack
picked_up_by  = delivered_by − the route leg from that kitchen
delivered_by  = 13:00
```

`ready_by` is therefore **per cook, per day**: a kitchen at the end of a route
is legitimately allowed to finish later than one at the start. It is computed
backward from the route after allocation, not fixed in advance.

### Fault is assigned by who consumed the slack

Not by who was last to touch the box — that rule would blame a rider who
inherited a 40-minute delay and clawed back 20 of it.

```
cook overrun     = max(0, READY     − ready_by)
pickup overrun   = max(0, PICKED_UP − picked_up_by)
lateness         = max(0, DELIVERED − delivered_by)

cook     = min(cook overrun, lateness)
rider    = min(max(0, pickup overrun − cook overrun), lateness − cook)
platform = lateness − cook − rider
```

**Three shares, not two.** Each party is charged only for delay it added: the
cook for finishing late, the rider for collecting later than the cook's
overrun forced them to, and the platform for whatever is left. That remainder
is the case where the kitchen was ready, the rider collected on schedule, and
the box still arrived late — the route was under-budgeted or the traffic was
not what was planned for. The platform planned it, so the platform wears it,
and a rider who did everything asked of them is not charged for it.

The three shares always sum to the lateness the customer actually
experienced, so the split can be shown to any party and argued with on the
numbers. Fault goes to the largest share; a tie falls to the platform per
D-18.

This is why DEL-6 captures three timestamps rather than two. An earlier draft
of this design used only READY and DELIVERED, and it silently billed every
routing error to the rider.

### A late cook is not automatically a fault

If the cook overruns and the route absorbs it — the box still arrives by 13:15
— the outcome is **on time, no compensation, and the overrun is still
recorded** against the cook. It predicts tomorrow's failure without charging
anyone for today's non-event.

### Why there is a grace band at all

§4.6's arithmetic applies here unchanged: a compensation box costs roughly
2.67 × the commission on the box it replaces. Compensating every delivery that
misses 13:00 by two minutes would, at a 10% miss rate, consume about **27% of
commission revenue**. The grace band is what keeps CUST-10 affordable, and
accurate attribution is what keeps it fair.

### Why 45 minutes ends it

A lunch that arrives at 13:45 is still lunch. One that arrives at 14:30 is
not — the office has gone back to work. Past the abandonment threshold the box
is treated as **never delivered**: not charged at all under CUST-7, plus the
CUST-10 remedy. Calling that "late" would charge the customer for food they
had no use for.

### Open

- **Per-customer delivery windows.** Offices lunching at 12:00 are poorly
  served by a 13:00 promise. Deferred: per-customer windows turn routing into
  a time-windowed vehicle routing problem, which is a different and much
  harder piece of software. Flag the mismatch at signup instead.
- **The three numbers are estimates.** Pilot data (readiness item 3) is what
  calibrates grace, abandonment, and the kitchen slack.


## D-25 — Language and literacy are two decisions, and only one of them needs the city

**Date:** 2026-12-16 · **Resolves:** readiness items 6 and 7 · **Affects:**
DES-002, DES-003, APP-009..APP-020, all 22 blocked cook and rider screens

### The reframe

These have been tracked as one blocker and they are not.

- **Language** is *which words*. It needs a fact nobody has yet — which
  languages the 15 cooks and the riders actually read — and that fact depends
  on the city, which is itself undecided.
- **Literacy** is *whether words work at all*. It needs no fact. It is an
  interface decision, and it can be made today.

Treating them as one blocker has held 22 screens hostage to a question only
one of them asks.

### Decision 1 — literacy: the cook and rider apps are designed to work without reading

Not "with large text". Not "with simple words". **Without reading**, as the
default path, with text as a supporting channel. The rules are written up as
`literacy-charter.md` and are binding on DES-002, DES-003 and every cook and
rider screen.

This holds whatever the language turns out to be, so **design work starts
now.**

### Decision 2 — language: English plus Hindi at launch, city language named when the city is

- **Hindi** has the widest reach across Indian cities and is the safest single
  Indic default before the city is known.
- **English** for the ops console, which is staffed by the platform.
- **The launch city's state language** is added the day the city is chosen.
  This is a content task, not a build task, *provided* the next point holds.

### What makes the third language cheap

**Every user-facing string is externalised from the first screen written, and
no API response ever carries display prose.**

The server sends a **code and its data** — `BOX_LATE` with `{ minutesLate }` —
and the client renders it. The server never sends "Your lunch is running 20
minutes late", because a sentence composed on the server is a sentence that
cannot be translated, cannot be replaced by an icon, and cannot be read aloud
in a language the server did not know about.

This is enforced by a CI guard (`tools/check-boundaries.mjs`), not by review:
a string literal in `@dabba/contracts` that looks like prose fails the build.
Retrofitting this costs weeks; having it from the first commit costs nothing.

### What is still unknown, and what it blocks

| Unknown | Blocks | Needed by |
|---|---|---|
| Which languages the cooks read | The string catalogue's *contents* | First cook pilot |
| Whether cooks and riders have Android phones | Device targeting | Before APP-009 |
| The launch city | The third language | Before launch |

**None of these block design or the app shells.** They block filling in a
file.

### Rejected

- **English-only at launch, translate later.** Every screen would be designed
  around English sentence lengths, and the retrofit would be a redesign. It
  also silently selects for the most literate cooks, which is the opposite of
  COOK-9's intent.
- **Waiting for the city before designing.** The literacy rules are
  city-independent, and they are the part that actually changes the screens.


## Open — not blocking Phase 0

Needed before Phase 1 app work begins:

1. Tech stack and platform
2. Who maintains the system after handover
3. City
4. App language — English will not serve many home cooks
5. Devices — do all cooks and riders have Android smartphones
6. **Pilot data** — real cancellation rates, cook dropout frequency, box loss
   numbers. Needed to validate the engine's reserve buffer against reality
   rather than invented figures. Highest value of the six.
7. Timeline and budget
8. Delivery window — an actual clock time for "before lunch"
9. Rider count and route size
