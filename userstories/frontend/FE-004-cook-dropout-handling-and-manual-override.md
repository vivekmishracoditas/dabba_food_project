# FE-004 — Cook dropout handling and manual override

|  |  |
|---|---|
| **Track** | Frontend |
| **Wave** | 3 |
| **Pick order** | 45 of 94 |
| **Size** | M |
| **Depends on** | FE-003, BE-016, BE-015 |
| **Blocks** | — |
| **Requirements** | OPS-3, OPS-4 |
| **Decisions** | D-21 |

## Story
As **Rahul**, I want to see and adjust what the system did when a cook dropped out, so that I keep control of my own operation.

## Why this exists
In the pilot this was manual phone calls. The system now proposes; Rahul disposes.

## Acceptance criteria
**AC1**
- **Given** a cook marks unavailable
- **When** ops opens the console
- **Then** the affected boxes and the proposed reallocation are shown together

**AC2**
- **Given** ops disagrees with a reassignment
- **When** they override it
- **Then** the change is applied and recorded as an amendment, never as an edit to the run

**AC3**
- **Given** an override that would breach a cook's declared capacity
- **When** it is attempted
- **Then** it is refused — OPS-4 does not outrank COOK-3

## Technical notes
- Show the reserve position so ops can see how much absorbing capacity is left
- Overrides are amendments on top of the run (BE-015)
- Capacity invariant holds even here; this is the rule that cost two cooks

## Done when
- [ ] Dropout view
- [ ] Proposed reallocation shown
- [ ] Override available and audited
- [ ] Capacity breach refused

## Not in this story
- Notifying customers (BE-032)
