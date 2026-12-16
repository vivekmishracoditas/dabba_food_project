# SYS-002 — Local development environment and seed data

|  |  |
|---|---|
| **Track** | System |
| **Wave** | 0 |
| **Pick order** | 2 of 94 |
| **Size** | M |
| **Depends on** | SYS-001 |
| **Blocks** | BE-001 |
| **Requirements** | — |
| **Decisions** | — |

## Story
As **a developer**, I want one command that brings up the full stack with realistic seed data, so that work and testing start in minutes instead of hours.

## Why this exists
The allocation engine and ledger cannot be developed or demonstrated without a populated database — cooks, capacity, menus, subscribers with varied diets.

## Acceptance criteria
**AC1**
- **Given** a clean machine with the repo cloned
- **When** the developer runs the documented start command
- **Then** database, API and job runner come up and the seed data loads

**AC2**
- **Given** the seeded environment
- **When** a developer inspects it
- **Then** there are cooks with differing capacity and radius, subscribers with Jain, peanut-allergy and unrestricted boxes, and a locked menu for tomorrow

## Technical notes
- Seed must include the awkward cases, not just the happy path — a cook at capacity, a subscriber mid-pause, a post-cut-off cancellation
- Seed data is the substrate for QA-004's pilot replay; keep its shape compatible
- Deterministic seed so tests and demos reproduce

## Done when
- [ ] Single-command startup documented and working
- [ ] Seed covers diets, capacity edges and schedule exceptions
- [ ] Reset-to-clean command available

## Not in this story
- Real pilot data (QA-004)
- Production provisioning (SYS-004)
