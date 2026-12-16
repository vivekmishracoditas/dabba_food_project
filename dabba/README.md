# Dabba

Daily home-cooked lunch, from home cooks to office workers, on a monthly
subscription with a guarantee of lunch every working day.

This is the implementation. The thinking behind it lives one level up:

| Document | What it holds |
|---|---|
| `../requirements.md` | 61 requirements, tagged by source |
| `../decisions.md` | D-1..D-22, every decision taken |
| `../architecture.md` | How the system works and why |
| `../techstack.md` | The confirmed stack (D-22) |
| `../readiness.md` | What is still open |
| `../userstories/` | 94 stories in one pick order |

## Layout

```
packages/domain      entities, money type, state machines      (BE-001 onward)
packages/contracts   schemas shared by API and clients         (BE-003 onward)
packages/config      typed environment access                   done
apps/api             backend, one folder per module            (see its README)
tools/               architectural guards that run in CI
```

The module folders under `apps/api/src/modules` mirror `architecture.md` §1.2
exactly. The folder structure *is* the architecture.

## Getting started

```bash
corepack pnpm install     # or: sudo corepack enable pnpm, then pnpm install
cp .env.example .env
corepack pnpm verify      # lint, guards, build, typecheck, test
corepack pnpm dev         # health endpoint on :3000
```

`verify` is the single command CI runs, so local and CI cannot drift.

**On pnpm:** `corepack enable pnpm` needs write access to `/usr/local/bin` and
may ask for your password. `corepack pnpm <command>` works without it, and
root scripts go through `tools/pm.mjs` so they work either way.

**No Turborepo.** It was in the original stack proposal and has been dropped:
at four small packages it earned nothing, and it requires `pnpm` on PATH, which
broke the build on a machine where corepack could not symlink it. `pnpm -r`
covers the same ground. Revisit if build times ever justify caching.

**On Postgres:** `pnpm db:up` needs Docker, which is not yet a prerequisite
anyone has installed. See "Known gaps" below.

## The two rules the tooling enforces

1. **`ledger` imports no other domain module.** Money code stays isolated.
2. **No floating-point arithmetic in `ledger`.** Money is integer paise.

Both are checked by `tools/check-boundaries.mjs`, run in CI on every pull
request. Neither depends on anyone remembering.

## Known gaps at Wave 0

- **Docker is not installed on this machine**, so `docker-compose.yml` is
  written but unverified. Nothing that needs a database can run locally until
  Docker Desktop (or a local PostgreSQL) is installed.
- **Seed data (SYS-002) is not written.** It cannot be — the schema arrives
  with BE-002. The environment is ready; its contents are not.
- **No cloud, payment or maps accounts exist** (readiness item 4), so SYS-004
  is complete only for local development.
- **NestJS is not installed.** The structure is Nest-compatible; the wiring
  lands with BE-003, the first story with real endpoints. Installing a
  framework two waves before there is anything to serve would be dependency
  without purpose.

## What is built

| Story | | Tests |
|---|---|---|
| SYS-001 | monorepo, guards, conventions | — |
| SYS-003 | CI running one `verify` command | — |
| QA-001 | test strategy (`docs/testing-strategy.md`) | — |
| DES-001 | screen inventory (`../screen-inventory.md`) | — |
| **BE-001** | money primitives — integer paise, rational rates | 14 |
| **BE-002** | ledger — accounts, journal, idempotency, reversal, trial balance | 11 |
| **BE-012** | min-cost max-flow solver | — |
| **BE-013** | nightly box allocation, incl. D-23 cook preference | 13 |
| **BE-019** | delivery promise and derived deadlines (D-24) | 16 |
| **BE-020** | fault attribution — three-way arithmetic split | included above |
| **BE-021** | message contract — codes, not prose (D-25) | 5 |
| QA-002 | ledger invariant properties | included above |
| QA-003 | allocation invariant properties | included above |

13 of 94 stories. They are not the first ten in pick order — they are the two
subsystems that carry the project's real risk, and both are fully specified
with no open question blocking them. `apps/api/src/modules/ledger/sql/001_ledger.sql`
is written but **never executed**, because Docker is not installed here.

## What the property tests found

Three defects, none of which an example-based test would have reached:

1. **A meal priced at 1 paisa** makes a 15% commission round to zero, and a
   zero posting records no movement. The ledger rejected the entry outright.
   Now the zero posting is dropped and the entry stands.
2. **Attribution ignored a timestamp it captured.** `pickedUpAt` was taken
   and never read, so every delay the cook did not cause was billed to the
   rider — including a route the platform under-budgeted. Found while writing
   the tests, not by them: the `PLATFORM` fault value was unreachable, which
   is what gave it away. Now a three-way split.
3. **Negating zero gives `-0`**, which is not `0` under `Object.is`, so a
   reversed entry left a balance that compared unequal to zero. `amount()`
   now normalises it.
4. **The boundary guard missed relative imports** — the form a developer
   actually writes by accident. Caught by deliberately planting one.

Two more came from the compiler and linter rather than the tests: an
`exactOptionalPropertyTypes` mismatch the test runner could not see, and dead
code left in a test.

## Verified on this machine

Node 24.22.1, pnpm 12.29.0 via corepack. `pnpm verify` passes: lint clean,
all three architectural guards pass, 4 packages build and typecheck, 66 tests green.
The guards were negative-tested — a deliberately bad file in `ledger` importing
another module and using a decimal literal was correctly rejected with 3
violations, and the first version of the boundary check missed the relative
import, which is why it is now tested both ways.
