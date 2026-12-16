# Dabba — Technology Stack

Date: 2026-12-16
Status: **CONFIRMED 2026-12-16 — see D-22.** TypeScript end to end.

The stack was never discussed in discovery. It was proposed with reasons and
confirmed by Vivek on 2026-12-16, closing readiness item 1.

Note on how it was decided: the proposal argued that *who maintains this after
handover* (readiness item 2) should be the tiebreaker between TypeScript and
Django. That question is still unanswered, and the stack was confirmed without
it. Item 2 therefore becomes a handover consideration rather than a stack
input — if the team that inherits this is Python-first, that is a conversation
about training and support, not about rebuilding.

**No version numbers are given.** They could not be verified in this session
(the Context7 documentation service is unauthenticated here), and quoting
versions I have not checked would be worse than quoting none. Pin versions at
the time of setup against current documentation.

---

## 1. The principle behind the picks

One small team is building four clients and a backend where the hard parts are
a constrained allocation problem and a ledger. That points at two things:

1. **One language end to end**, so domain types and validation are written once
   and shared between server and clients. For money and dietary rules, a
   server/client mismatch is an accounting bug or a safety bug.
2. **Boring, managed infrastructure.** There is no scale problem here
   (architecture.md §10.1). Every hour spent on infrastructure is an hour not
   spent on the ledger invariants, which is where the real risk sits.

---

## 2. Shared foundation

| Concern | Choice | Why |
|---|---|---|
| Language | TypeScript, strict mode | One language across backend, web and mobile |
| Monorepo | pnpm workspaces + Turborepo | Shared packages are the whole argument for TS everywhere |
| Shared schema | Zod | One schema validates on the server and in every client; types derive from it |
| Lint and format | Biome, or ESLint + Prettier | Biome is one fast tool; ESLint has the larger plugin ecosystem. Either is fine — pick one and enforce in CI |
| Package manager | pnpm | Workspace support, disk efficiency |

**Shared packages:** `@dabba/domain` (entities, money type, state machines),
`@dabba/contracts` (Zod schemas and API types), `@dabba/config`.

---

## 3. Backend

| Concern | Choice | Why |
|---|---|---|
| Runtime | Node.js LTS | Mature, matches the language decision |
| Framework | NestJS | Its module system maps directly onto architecture.md §1.2, and enforces the boundaries we want |
| Database | **PostgreSQL** | Not negotiable. The ledger needs ACID, check constraints, triggers for append-only, and integer money |
| DB access | Drizzle ORM, or Kysely | SQL-first and typed. Deliberately **not** a heavy ORM — the ledger needs raw constraints, triggers and exact SQL, and an ORM that abstracts those away fights us |
| Migrations | Drizzle Kit (or the chosen builder's tool) | Versioned, reversible, in the same toolchain |
| Jobs and scheduling | pg-boss | Postgres-backed, so the nightly allocation run is transactional with its own data. Avoids adding Redis for a workload this small |
| API style | REST + OpenAPI | GraphQL is overkill. The rider's batch sync wants simple, explicit endpoints |
| Validation | Zod, shared | Same schemas as the clients |
| Auth | OTP over SMS, server-issued tokens | Phone identity suits the market and supports MON-6 dedupe |
| Allocation solver | **Hand-written min-cost max-flow** | ~200 lines, fully testable, no dependency risk. It is the core IP of the product and the place COOK-3 is structurally guaranteed — not somewhere to inherit a black box |

**Note on the solver.** Libraries exist, but at 2,600 boxes and 70 cooks the
graph is tiny, the algorithm is well understood, and we need to assert
invariants over it with property tests (QA-003). Owning it is cheaper than
auditing someone else's.

---

## 4. Frontend — ops and finance console

| Concern | Choice | Why |
|---|---|---|
| Framework | React + TypeScript | Shares types and validation with the backend |
| Build | Vite | Fast, simple |
| Routing | TanStack Router or React Router | Either; TanStack is more type-safe |
| Server state | TanStack Query | Caching, refetch and live-ish updates for the daily board |
| Tables | TanStack Table | The finance drill-down and daily board are dense tables. This is the workhorse of the console |
| UI components | Mantine, **or** Tailwind + shadcn/ui | Mantine ships dense data components and is faster for an internal tool. Tailwind + shadcn gives more control. For a 3-person ops team, favour speed — Mantine |
| Charts | Recharts, if needed at all | Reconciliation is tables, not charts. Do not over-build |

This track has **no language or literacy constraint**, which is why it can be
designed and built before readiness items 6 and 7 are answered.

---

## 5. Mobile — subscriber, cook and rider apps

| Concern | Choice | Why |
|---|---|---|
| Framework | React Native + Expo | Three apps from one toolchain and language; Android-first |
| Navigation | Expo Router or React Navigation | Standard |
| Local database (rider) | SQLite via expo-sqlite | The rider app's source of truth is local; the network is an optimisation |
| Offline sync | **Hand-written outbox**, not a sync framework | See note below |
| Client state | Zustand, plus SQLite as the source of truth on rider | Keep it small |
| Barcode scanning | expo-camera | Pickup scan (APP-016) and box collection (APP-018) |
| Push | Expo Notifications over FCM | Android-first |
| Connectivity | NetInfo | Drives sync triggering and the pending-count UI |

**Why not a sync framework.** PowerSync, ElectricSQL and WatermelonDB's sync
all solve bidirectional replication with conflict resolution. We do not have
that problem. Our sync is a one-way queue of append-only, idempotent facts —
architecture.md §5.4 notes there are no true conflicts, only ordering. A
hand-written outbox is perhaps 300 lines, has semantics we fully control, and
avoids betting the most failure-prone part of the product on a dependency.

---

## 6. Infrastructure

| Concern | Choice | Why |
|---|---|---|
| Hosting | Managed PaaS — Render, Railway or Fly.io — **or** AWS ECS Fargate | A small team with no scale problem should not run Kubernetes. If the org is already on AWS, use it; otherwise PaaS saves real time |
| Region | Nearest the operating city | Latency and likely data-residency expectations. Needs readiness item 3 |
| Database | Managed PostgreSQL | Backups, point-in-time recovery and patching are not our problem |
| Containers | Docker | Parity between local and deployed |
| IaC | Terraform | Reproducible environments. CDK is reasonable if AWS and TypeScript |
| CI/CD | GitHub Actions | Ubiquitous, adequate |
| Secrets | The platform's secret manager, or Doppler | Never in the repository (SYS-004) |
| Error tracking | Sentry | Backend and all three mobile apps |
| Metrics and logs | Grafana Cloud, Axiom or Better Stack | Managed. The metrics that matter are business ones (SYS-006), not CPU |

**AWS note:** the AWS MCP servers failed to connect in this session
(`uvx` not on PATH), so no pricing or service-specific checks were made.

---

## 7. External integrations

| Need | Candidates | Status |
|---|---|---|
| UPI collection and mandates | Razorpay, Cashfree, PhonePe | **UNVERIFIED.** Mandate limits, autopay caps, settlement timing and fees must be checked against current provider documentation before costing or committing (architecture.md §9.1) |
| SMS and OTP | MSG91, Twilio, or the payment provider's own | Needs the operating country confirmed |
| WhatsApp | WhatsApp Business API via a BSP — Gupshup, Interakt, Twilio | Template approval has lead time; start early if chosen (readiness item 17) |
| Maps and geocoding | Google Maps Platform, or Mappls (MapmyIndia) | Mappls is often stronger on Indian addressing; evaluate both against real addresses from the pilot |
| Push | Firebase Cloud Messaging | Android-first |

Every integration sits behind a port in the backend (architecture.md §9.1), so
any of these can be swapped without touching domain or ledger code.

---

## 8. Testing

| Level | Tool | Why |
|---|---|---|
| Unit and integration | Vitest | Fast, shares the TS toolchain |
| **Property-based** | fast-check | **The most important entry in this table.** QA-002 and QA-003 assert universal claims — the ledger never goes out of balance, no cook is ever over-allocated. Those need generated cases, not hand-picked ones |
| Database integration | Testcontainers | Test against real PostgreSQL, since our invariants live in the database |
| Web end-to-end | Playwright | Ops console |
| Mobile end-to-end | Maestro | Simpler than Detox for React Native |
| Network chaos | Toxiproxy, plus a custom harness | QA-005 — latency, loss and mid-request failure |
| Load | k6 | QA-010, confirming the no-scale-problem claim cheaply |

---

## 9. Design

| Concern | Choice |
|---|---|
| Design tool | Figma |
| Tokens | Figma variables exported via Style Dictionary or Tokens Studio |
| Handoff | Figma, with tokens consumed directly by the component library |

---

## 10. The credible alternative — Python and Django

If the team that inherits this is Python-first, this is a real contender and
should not be dismissed:

| Layer | Equivalent |
|---|---|
| Backend | Django + Django REST Framework |
| Ops console | **Django admin** — covers a meaningful slice of OPS-1 almost free |
| Jobs | Celery + Redis, or Django-Q |
| Property tests | pytest + Hypothesis |
| Database | PostgreSQL, unchanged |
| Mobile | React Native regardless — there is no Python mobile story |

**The trade:** Django's admin is a genuine schedule advantage for the ops
console at this size. The cost is losing shared types and validation between
server and the React Native clients, which is the main safety argument for
TypeScript everywhere.

**This is why readiness item 2 decides item 1.** A team that will maintain this
in Python should be handed Python, whatever I would prefer.

---

## 11. What is fixed regardless of the above

Three choices should not change whichever stack wins:

1. **PostgreSQL.** The ledger's integrity lives in database constraints.
2. **Integer minor units for money.** Never floating point, in any language.
3. **Property-based testing for the ledger and the allocation engine.** The
   invariants are universal claims and example tests cannot establish them.
