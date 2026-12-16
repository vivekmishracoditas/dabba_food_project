# APP-015 — Rider app — route and stop view

|  |  |
|---|---|
| **Track** | Apps |
| **Wave** | 4 |
| **Pick order** | 64 of 94 |
| **Size** | L |
| **Depends on** | APP-014, BE-019 |
| **Blocks** | — |
| **Requirements** | DEL-1, DEL-2 |
| **Decisions** | — |

## Story
As **a rider**, I want a clear ordered list of kitchens and drops, so that I finish before lunch without working it out myself.

## Why this exists
DEL-1 and DEL-2 — multiple kitchen pickups then drops, all before lunch.

## Acceptance criteria
**AC1**
- **Given** the day's route
- **When** the rider opens it
- **Then** pickups and drops are shown in order with addresses and contact details

**AC2**
- **Given** a stop is completed
- **When** the rider proceeds
- **Then** the next stop is obvious without navigating menus

**AC3**
- **Given** the route
- **When** the rider checks progress
- **Then** how much remains and whether they are on time is visible

## Technical notes
- Next action always visible; a rider on a bike should not hunt
- Contact details are time-limited per architecture.md §10.3
- Show promised_by so the rider knows what on-time means

## Done when
- [ ] Ordered route view
- [ ] Stop detail
- [ ] Progress and timing
- [ ] Navigation handoff to a maps app

## Not in this story
- Live re-routing
