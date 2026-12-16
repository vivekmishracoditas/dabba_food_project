# Testing Strategy — QA-001

Date: 2026-12-16 · Satisfies QA-001 · Stack per D-22

## The posture

Test-after, per the project default, with one exception: **the ledger and the
allocation engine are tested first and by property.** Their invariants are
universal claims — "the books never go out of balance", "no cook is ever
over-allocated" — and example-based tests cannot establish a universal claim.
These two subsystems are where the pilot broke, so they get the strongest tool
available.

Everything else is conventional: implement the layer, then write and run that
layer's tests.

## Levels

| Level | Tool | Applies to | Runs |
|---|---|---|---|
| Unit | Vitest | Every package | Every PR |
| **Property** | fast-check | `ledger`, `fulfilment` | Every PR |
| Database integration | Testcontainers | Anything touching schema constraints | Every PR |
| API contract | Shared schemas | Every endpoint | Every PR |
| End-to-end, web | Playwright | Ops console | Nightly and pre-release |
| End-to-end, mobile | Maestro | Three apps | Pre-release |
| Network chaos | Custom harness | Rider sync | Pre-release (QA-005) |
| Load | k6 | Nightly batch, morning sync peak | Pre-release (QA-010) |

## Coverage floors

Per the project testing posture, with scope floors additive:

- **80% line coverage** across the codebase, enforced in CI
- **`ledger` and `fulfilment`: 95%**, because a gap there is money or safety
- Every requirement with an id has at least one test naming that id
- Happy path plus **at least two error or edge cases** per module

**Floors may not be lowered to make a build pass.** If a floor is genuinely
wrong, change it in a pull request that argues for it, not in the one that
trips it.

## The invariants that must never break

These are asserted continuously, not sampled. Each maps to a story.

| Invariant | Where | Story |
|---|---|---|
| Postings in a journal entry sum to zero | Database constraint + property test | QA-002 |
| No posting is ever updated or deleted | Database permission + test | QA-002 |
| Money is never floating point | `tools/check-boundaries.mjs` | SYS-001 |
| `ledger` imports no other module | `tools/check-boundaries.mjs` | SYS-001 |
| No cook allocated beyond declared capacity | Graph structure + property test | QA-003 |
| No allergen violation is reachable | Arc elimination + property test | QA-003 |
| Replayed rider events apply exactly once | Idempotency key + chaos test | QA-005 |

## What the guards already enforce

Two architectural rules run on every pull request and are **negative-tested** —
a deliberately bad file is rejected, and the test proves the guard fires, not
merely that it exists:

1. `ledger` imports no other domain module
2. No float literals, `parseFloat` or `toFixed` in ledger source

A guard nobody has watched fail is a guard nobody should trust.

## Environments

| Environment | Database | Purpose |
|---|---|---|
| Local | Docker Postgres | Development. **Needs Docker — not yet installed** |
| CI | Testcontainers Postgres | Every PR |
| Staging | Managed Postgres | Payment test mode only; never real money |
| Production | Managed Postgres | — |

The nightly allocation run crosses the 22:00 cut-off, so tests that exercise it
need deterministic time control. Test code injects a clock; it never reads the
system clock directly.

## What is not tested automatically

Stated plainly so nobody assumes otherwise:

- **Whether a cook can actually use the cook app.** That is QA-009, with real
  cooks, and no amount of automation substitutes for it.
- **Whether the allocation ceiling is set correctly.** 80% is an estimate
  (D-21). Only pilot data settles it — QA-004.
- **Whether the guarantee holds in reality.** That is QA-011, a real week.
