# BE-008 — Service calendar and working days

|  |  |
|---|---|
| **Track** | Backend |
| **Wave** | 1 |
| **Pick order** | 22 of 94 |
| **Size** | S |
| **Depends on** | SYS-002 |
| **Blocks** | BE-009, BE-012 |
| **Requirements** | CUST-4 |
| **Decisions** | — |

## Story
As **the system**, I want an authoritative definition of which dates are service days, so that the guarantee of lunch every working day means something specific.

## Why this exists
'Every working day' is on the poster and has never been defined. Monday to Friday? Which public holidays? The engine needs an exact answer.

## Acceptance criteria
**AC1**
- **Given** a date
- **When** the calendar is consulted
- **Then** it says definitively whether it is a service day

**AC2**
- **Given** a public holiday is added
- **When** the calendar is updated
- **Then** no allocation runs for that date and subscribers are not charged

## Technical notes
- Needs the operating city before the holiday set can be filled (readiness item 3)
- Cooks may observe different festivals; consider per-cook calendar overrides rather than one national list
- Ops must be able to edit the calendar without a deploy

## Done when
- [ ] Calendar model
- [ ] Default working week configured
- [ ] Holiday management available to ops
- [ ] Engine consumes it

## Not in this story
- Per-cook festival handling unless confirmed in scope
