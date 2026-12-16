# FE-003 — Exception queue and resolution

|  |  |
|---|---|
| **Track** | Frontend |
| **Wave** | 3 |
| **Pick order** | 44 of 94 |
| **Size** | L |
| **Depends on** | FE-001, BE-017 |
| **Blocks** | — |
| **Requirements** | OPS-2, OPS-3, OPS-4 |
| **Decisions** | — |

## Story
As **Rahul's team**, I want a queue of everything that needs a human, so that we find out before the customer calls.

## Why this exists
OPS-2 stated as a goal in the discovery call. The queue is where BE-017's unplaceable boxes and every other anomaly land.

## Acceptance criteria
**AC1**
- **Given** an unplaceable box raised at 22:05
- **When** ops opens the queue
- **Then** the exception shows the cause — no capacity, no compatible menu, or out of radius — with suggested remedies

**AC2**
- **Given** an exception is resolved
- **When** ops acts
- **Then** the action taken and the person who took it are recorded

**AC3**
- **Given** an exception left untouched past a threshold
- **When** time passes
- **Then** it escalates rather than ageing silently

## Technical notes
- Cause matters more than the fact — capacity, diet and geography need different remedies
- Every resolution is audited; this is the record of how the guarantee was kept
- Includes clock-skew flags from BE-020 and impossible-transition exceptions from BE-018

## Done when
- [ ] Queue with cause and context
- [ ] Resolution actions available
- [ ] Audit of who did what
- [ ] Escalation on age

## Not in this story
- Automated remediation
