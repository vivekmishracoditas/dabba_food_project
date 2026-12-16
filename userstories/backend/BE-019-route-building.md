# BE-019 — Route building

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 4 |
| **Pick order** | 49 of 94 |
| **Size** | L |
| **Depends on** | BE-018, BE-004 |
| **Blocks** | BE-029, APP-015 |
| **Requirements** | DEL-1, DEL-2 |
| **Decisions** | — |

## Story
As **a rider**, I want a sensible route covering several kitchens and all my drops, so that everything arrives before lunch.

## Why this exists
DEL-1 and DEL-2 — riders collect from multiple kitchens and must deliver before lunch. The promised time also feeds fault attribution.

## Acceptance criteria
**AC1**
- **Given** the day's confirmed orders
- **When** routes are built
- **Then** each route has an ordered sequence of kitchen pickups followed by drops, and every order carries a promised delivery time

**AC2**
- **Given** a route
- **When** it is evaluated
- **Then** its estimated completion is before the agreed lunch deadline, or it is flagged as infeasible

**AC3**
- **Given** rider count or capacity is insufficient
- **When** routes are built
- **Then** the shortfall is raised to ops rather than producing an undeliverable plan

## Technical notes
- Blocked on readiness item 8 — the lunch deadline needs a clock time, and item 9 — rider count
- promised_by on each order is what BE-027 uses to decide 'late'; without it fault attribution cannot run
- Keep sequencing simple at launch volumes; optimisation is premature

## Done when
- [ ] Routes generated per day
- [ ] promised_by set on every order
- [ ] Infeasible routes flagged
- [ ] Rider shortfall escalated

## Not in this story
- Live re-routing during the day
