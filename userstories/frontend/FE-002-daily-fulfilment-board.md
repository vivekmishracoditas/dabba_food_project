# FE-002 — Daily fulfilment board

|  |  |
|---|---|
| **Track** | Frontend |
| **Wave** | 3 |
| **Pick order** | 43 of 94 |
| **Size** | L |
| **Depends on** | FE-001, BE-015 |
| **Blocks** | — |
| **Requirements** | OPS-1, OPS-2 |
| **Decisions** | — |

## Story
As **Rahul**, I want one view of every box today and where it has got to, so that I know the state of the service without asking anyone.

## Why this exists
The replacement for a WhatsApp group. If this screen is right, most of the day needs no other screen.

## Acceptance criteria
**AC1**
- **Given** today's service
- **When** ops opens the board
- **Then** every box, its cook, its rider and its current state are visible in one view

**AC2**
- **Given** a box that has not progressed as expected
- **When** ops scans the board
- **Then** it stands out without being hunted for

**AC3**
- **Given** a specific customer or cook
- **When** ops searches
- **Then** their boxes for today are filtered immediately

## Technical notes
- Status at a glance beats detail — colour and grouping over tables of text
- Live updates as handoff events arrive; a stale board is worse than none
- Shows allocation run output from BE-015 including which run produced each assignment

## Done when
- [ ] Board renders all of today's boxes
- [ ] Live state updates
- [ ] Search and filter
- [ ] Exceptions visually distinct

## Not in this story
- Exception resolution (FE-003)
