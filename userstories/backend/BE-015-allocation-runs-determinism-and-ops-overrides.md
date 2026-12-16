# BE-015 — Allocation runs, determinism and ops overrides

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 2 |
| **Pick order** | 32 of 94 |
| **Size** | M |
| **Depends on** | BE-012 |
| **Blocks** | FE-002, FE-004 |
| **Requirements** | OPS-4 |
| **Decisions** | — |

## Story
As **Rahul**, I want to see why a box went to a particular cook, and to change it, so that the engine is accountable and I am never locked out of my own operation.

## Why this exists
architecture.md §3.6 — 'why did this box go to that cook' must always be answerable, and overrides must not corrupt the record.

## Acceptance criteria
**AC1**
- **Given** a completed run
- **When** it is re-executed with unchanged inputs
- **Then** it produces the same plan

**AC2**
- **Given** an ops override
- **When** it is applied
- **Then** it is recorded as an amendment on top of the run, never as an edit to it

**AC3**
- **Given** any assignment
- **When** ops inspects it
- **Then** the run, its parameters and the reason for that assignment are visible

## Technical notes
- Store input hash, parameters and outputs per run
- Overrides are append-only amendments — the original plan stays intact for audit
- An override that breaches capacity must still be refused; OPS-4 does not outrank COOK-3

## Done when
- [ ] Run records persisted
- [ ] Determinism proven by test
- [ ] Override mechanism implemented
- [ ] Capacity invariant holds even under override

## Not in this story
- Console UI (FE-002)
