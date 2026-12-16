# Dabba — paused 16 December 2026

Pausing here: the weekly Claude usage limit has been reached. Everything
below is on disk at `~/Desktop/AIAssignment/` and nothing is half-written.

---

## Where it stands

**Discovery and design are complete.** 61 requirements, 25 decisions, a full
architecture document, 94 user stories in dependency order, a screen
inventory of 63 screens, a test strategy and a literacy charter.

**The riskiest code is built and tested.** Not the first stories in pick
order — the two subsystems that carry the real risk, plus the two decisions
that were blocking everything else.

| | | Tests |
|---|---|---|
| BE-001 | Money — integer paise, no float can enter | 14 |
| BE-002 | Ledger — append-only double entry, idempotent, reversible | 11 |
| BE-012/13 | Allocation — min-cost max-flow, incl. cook preference | 13 |
| BE-019/20 | Delivery promise and three-way fault attribution | 16 |
| BE-021 | Message contract — codes, never prose | 5 |
| SYS-001/3 | Monorepo, three CI guards, pipeline | — |
| QA-001, DES-001 | Test strategy, screen inventory | — |

**66 tests green. Three architectural guards passing**, each negative-tested
to prove it actually fails when violated.

## Four blockers cleared this week

| | |
|---|---|
| **D-22** | TypeScript end to end |
| **D-23** | Choice or assignment — assignment is the contract, choice is a weighted preference |
| **D-24** | Delivery promise 13:00, with three derived deadlines and a three-way fault split |
| **D-25** | Language and literacy are two decisions; only one needed the city |

Blocked screens went from **24 to 2**.

## What is deliberately not done

- **Nothing is committed.** The repository is initialised; the first commit
  is yours to make.
- **Docker is not installed on this machine**, so the ledger's SQL schema is
  written but **has never been executed**. It must be run against a real
  Postgres before anyone relies on it.
- **No apps exist yet.** No React Native, no React, no NestJS. The structure
  is ready for them; installing a framework before there is anything to serve
  would be dependency without purpose.
- **81 of 94 stories remain**, which is the expected shape — the hard,
  ambiguous parts are the ones now settled.

## The two blockers left

1. **S20 — the pause-billing rule.** What happens to money when a customer
   pauses mid-month. Small, but it is a product call.
2. **C12 — how D-9's price constraint is shown to cooks.** A design question.

## Worth chasing while paused — all free

- **Pilot data.** Real cancellation rates, cook dropout frequency, box loss.
  It calibrates the D-21 allocation ceiling, the D-24 grace band, and prices
  the §4.6 cook reimbursement. Highest-value outstanding item by some margin;
  every number in those three places is currently an estimate.
- **Ask the 15 cooks which languages they read.** One conversation. It fills
  a string file rather than blocking anything, but it should be asked before
  the first cook screen is built.
- **The launch city**, which decides the third language.
- **Cloud, payment and maps accounts**, none of which exist yet.

## Picking it back up

Read `conversations/20.txt` for the last exchange, then
`userstories/README.md` for pick order and `userstories/BLOCKERS.md` for what
each open question holds up. `dabba/README.md` lists what is built, what the
guards enforce, and the known gaps.

```bash
cd ~/Desktop/AIAssignment/dabba && corepack pnpm install && corepack pnpm verify
```

That one command runs lint, all three guards, four builds, typecheck and 66
tests. If it is green, the tree is exactly as it was left.
