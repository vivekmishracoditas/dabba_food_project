# BE-016 — Same-day reallocation on cook dropout

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 2 |
| **Pick order** | 33 of 94 |
| **Size** | L |
| **Depends on** | BE-012, BE-010 |
| **Blocks** | FE-004 |
| **Requirements** | OPS-3, COOK-6 |
| **Decisions** | D-21 |

## Story
As **Rahul**, I want orphaned boxes rehomed automatically when a cook cannot cook, so that I stop making phone calls at 6am and customers still eat.

## Why this exists
Rahul: happens a lot — sick, gas cylinder finished, a festival. In the pilot this was manual calling.

## Acceptance criteria
**AC1**
- **Given** a cook marks unavailable at 06:00 with 30 boxes assigned
- **When** reallocation runs
- **Then** those boxes are placed into the reserve held back by D-21, within seconds

**AC2**
- **Given** more boxes orphaned than the reserve can absorb
- **When** reallocation runs
- **Then** the remainder is raised as an ops exception and affected customers are notified early with a D-7 credit

**AC3**
- **Given** reallocation completes
- **When** the affected cooks are checked
- **Then** no receiving cook has been pushed beyond their declared maximum

## Technical notes
- Greedy incremental placement, not a full re-solve — must finish while Rahul is on the phone
- Order orphans by scarcity: restrictive diets first, since they have fewest eligible cooks
- The reserve exists precisely for this; see architecture.md §3.4 for the arithmetic

## Done when
- [ ] Incremental reallocation implemented
- [ ] Completes in seconds
- [ ] Capacity invariant preserved
- [ ] Unplaceable remainder escalated, not dropped

## Not in this story
- Notification delivery (BE-032)
